// What the card makes of the entities quip_ble publishes.
//
// The quip Rev Smart reports a session only after it ends, so the card has to
// work from the handle's record alone: the main entity is that record, the
// duration is the last session's, and nothing may be taken for a live
// reading. The trap is the generic fallback, which takes the first duration
// sensor it meets as the timer - quip publishes six of them.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { quipHass } from './helpers/quip-integration.mjs';
import { findDeviceEntities, isMainStateEntity, handleIsPresent } from '../src/toothbrush-card.js';
import { SESSION_SERVICES, sessionsFromService } from '../src/week-history.js';

const LAST_SESSION = 'sensor.quip_rev_smart_last_session';
const LAST_DURATION = 'sensor.quip_rev_smart_last_session_duration';

describe('quip_ble entity mapping', () => {
    test('the Last session record is the main entity', () => {
        const hass = quipHass();
        const ids = findDeviceEntities(hass, 'dev1');
        assert.equal(ids.base_entity, LAST_SESSION);
        assert.equal(ids.last_session, LAST_SESSION);
        assert.equal(ids.integration, 'quip_ble');
        const main = Object.values(hass.entities).filter(isMainStateEntity)
            .map((e) => e.entity_id);
        assert.deepEqual(main, [LAST_SESSION]);
    });

    test('the duration is the last session, even with a zone time seen first', () => {
        for (const order of ['registry', 'zones-first']) {
            const ids = findDeviceEntities(quipHass({ order }), 'dev1');
            assert.equal(ids.duration, LAST_DURATION, order);
            assert.equal(ids.last_session_duration, LAST_DURATION, order);
        }
    });

    test('zones, pressure-or-idle and intensity are left unmapped', () => {
        const ids = findDeviceEntities(quipHass(), 'dev1');
        // Orientation buckets, not places in the mouth.
        assert.equal(ids.sector, null);
        // Pressure and idle time in one figure: not a pressure reading.
        assert.equal(ids.pressure, null);
        assert.equal(ids.pressure_state, null);
        // 1 to 4, which the gauge would grade on a 1-10 scale.
        assert.equal(ids.intensity, null);
        assert.equal(ids.battery, 'sensor.quip_rev_smart_battery');
    });

    test('the session history sensor is picked up where the release has it', () => {
        assert.equal(findDeviceEntities(quipHass(), 'dev1').session_history, null);
        assert.equal(findDeviceEntities(quipHass({ history: true }), 'dev1').session_history,
            'sensor.quip_rev_smart_session_history');
    });
});

describe('quip_ble presence and sessions', () => {
    test('the handle counts as there only shortly after it was read', () => {
        const now = Date.parse('2026-12-10T15:05:00Z');
        const at = (seconds) => new Date(now - seconds * 1000).toISOString();
        assert.equal(handleIsPresent({ integration: 'quip_ble', status: 'idle',
            lastUpdated: at(30), now }), true);
        assert.equal(handleIsPresent({ integration: 'quip_ble', status: 'idle',
            lastUpdated: at(600), now }), false);
    });

    test('presence reads the last sync, not when a state was last written', async () => {
        const ids = findDeviceEntities(quipHass(), 'dev1');
        assert.equal(ids.last_sync, 'sensor.quip_rev_smart_last_sync');

        // A Home Assistant restart writes every state anew; the last sync
        // keeps its value. Only a sync in the last two minutes lights the icon.
        const icon = async (syncedSecondsAgo) => {
            const hass = quipHass({ history: true });
            const now = new Date().toISOString();
            for (const st of Object.values(hass.states)) st.last_updated = now;
            hass.states[ids.last_sync].state =
                new Date(Date.now() - syncedSecondsAgo * 1000).toISOString();
            const Card = await loadCard();
            const el = new Card();
            el.requestUpdate = () => {};
            el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1' });
            el.hass = hass;
            const html = markup(el.render());
            return /conn-icon[^"]*disconnected/.test(html) ? 'gone' : 'there';
        };
        assert.equal(await icon(30), 'there');
        assert.equal(await icon(600), 'gone');
    });

    test('the week asks quip_ble for its sessions', () => {
        assert.equal(SESSION_SERVICES.quip_ble, 'get_sessions');
        const sessions = sessionsFromService({
            status: 'ok',
            sessions: [{ session_id: 7, started_at: '2026-12-10T15:00:24+00:00',
                duration: 131, routine_length: 120, intensity: 3 }],
        });
        assert.equal(sessions.length, 1);
        assert.equal(sessions[0].target, 120);
        // No pressure figure in the answer: unknown, not "never too hard".
        assert.equal(sessions[0].pressureSeconds, null);
    });
});

describe('quip_ble on the card', () => {
    async function rendered(options) {
        const Card = await loadCard();
        const el = new Card();
        el.requestUpdate = () => {};
        el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', idle_view: 'teeth' });
        el.hass = quipHass(options);
        // Twice: for a handle with no live state (`live: false`) the latch
        // builds its recap from the standing reading on every render, and the
        // record must survive that.
        el.render();
        el.render();
        return el;
    }

    test('the brush never reads as running, and the record becomes the recap', async () => {
        const el = await rendered({ duration: 131 });
        assert.equal(el._wasActiveSession, false);
        assert.equal(el._completed, true);
        assert.equal(el._completedSource, 'device');
        assert.equal(el._completedDuration, 131);
        assert.equal(el._completedIsFull, true);
    });

    test('a short session is a recap that stopped early', async () => {
        const el = await rendered({ duration: 31 });
        assert.equal(el._completed, true);
        assert.equal(el._completedIsFull, false);
    });
});
