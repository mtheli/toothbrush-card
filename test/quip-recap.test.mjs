// The quip recap comes from the handle's record alone.
//
// quip_ble writes every value when it reads the handle, and again whenever
// Home Assistant starts: the duration reading then changes - or is at least
// stamped anew - hours after the session it describes. A recap worked out
// from that reading, as the card does for brushes whose values stand after a
// session, was dated by the write and showed an old session as brushed just
// now, with a second pill for it in the week.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { quipHass } from './helpers/quip-integration.mjs';
import { resetStorage } from './helpers/dom-shim.mjs';
import { findDeviceEntities } from '../src/toothbrush-card.js';

const LAST = 'sensor.quip_rev_smart_last_session';
const DUR = 'sensor.quip_rev_smart_last_session_duration';
const iso = (ms) => new Date(ms).toISOString();
const settle = () => new Promise((r) => setTimeout(r, 20));

async function card(hass, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', ...config });
    el.hass = hass;
    return el;
}

// Home Assistant restarted: every state written anew.
function restartedAt(hass, at) {
    for (const s of Object.values(hass.states)) {
        s.last_changed = at;
        s.last_updated = at;
    }
}

function withService(hass, sessions) {
    hass.services = { quip_ble: { get_sessions: {} } };
    hass.callWS = async (msg) => (msg.type === 'call_service'
        ? { response: { status: 'ok', sessions } } : {});
    return hass;
}

// The handle reads a newer session: record and duration replaced.
function nextSession(hass, startedAt, duration, syncedAt) {
    hass.states[LAST] = { ...hass.states[LAST], state: iso(startedAt),
        attributes: { ...hass.states[LAST].attributes, duration_seconds: duration },
        last_changed: iso(syncedAt), last_updated: iso(syncedAt) };
    hass.states[DUR] = { ...hass.states[DUR], state: String(duration),
        last_changed: iso(syncedAt), last_updated: iso(syncedAt) };
}

describe('quip recap', () => {
    test('a restart hours after the session keeps the session where it was', async () => {
        resetStorage();
        const now = Date.now();
        const startedAt = now - 8 * 3600000;
        const hass = quipHass({ startedAt: iso(startedAt), duration: 131 });
        restartedAt(hass, iso(now - 5000));
        const el = await card(hass, { idle_view: 'teeth' });
        el.render(); el.render();
        assert.equal(el._completedSource, 'device');
        assert.equal(el._completedAt, startedAt + 131000);
    });

    test('and adds no second session to the week', async () => {
        resetStorage();
        const now = Date.now();
        const startedAt = now - 8 * 3600000;
        const hass = withService(quipHass({ startedAt: iso(startedAt), duration: 131, history: true }),
            [{ session_id: 7, started_at: iso(startedAt), duration: 131, routine_length: 120 }]);
        restartedAt(hass, iso(now - 5000));
        const el = await card(hass, {});
        el.render(); await settle(); el.render();
        assert.equal(el._dailySessionList().length, 1);
    });

    test('a session read two days late is dated by the handle, not the read', async () => {
        resetStorage();
        const now = Date.now();
        const startedAt = now - 2 * 86400000;
        const hass = withService(quipHass({ startedAt: iso(startedAt), duration: 97, history: true }),
            [{ session_id: 7, started_at: iso(startedAt), duration: 97, routine_length: 120 }]);
        hass.states[DUR].last_changed = iso(now - 3000);
        hass.states[LAST].last_changed = iso(now - 3000);
        const el = await card(hass, {});
        el.render(); await settle(); el.render();
        assert.equal(el._completedAt, startedAt + 97000);
        assert.equal(el._dailySessionList().length, 1);
    });

    test('a run the handle could not date leaves no recap', async () => {
        resetStorage();
        const now = Date.now();
        const hass = quipHass({ duration: 120 });
        hass.states[LAST].state = 'unknown';
        restartedAt(hass, iso(now - 5000));
        const el = await card(hass, { idle_view: 'teeth' });
        el.render(); el.render();
        assert.equal(el._completed, false);
    });

    test('device_recap: false leaves no recap at all', async () => {
        resetStorage();
        const hass = quipHass({ startedAt: iso(Date.now() - 600000), duration: 120 });
        const el = await card(hass, { idle_view: 'teeth', device_recap: false });
        el.render(); el.render();
        assert.equal(el._completed, false);
    });

    test('a newer session of the same length replaces the recap', async () => {
        resetStorage();
        const now = Date.now();
        const hass = quipHass({ startedAt: iso(now - 12 * 3600000), duration: 120 });
        const el = await card(hass, { idle_view: 'teeth' });
        el.render();
        const later = now - 200000;
        nextSession(hass, later, 120, now - 40000);
        el.hass = { ...hass };
        el.render();
        assert.equal(el._completedAt, later + 120000);
    });

    test('a dismissal stands until a later record arrives', async () => {
        resetStorage();
        const now = Date.now();
        const first = now - 600000;
        const hass = quipHass({ startedAt: iso(first), duration: 120 });
        const el = await card(hass, { idle_view: 'teeth' });
        el.render();
        assert.equal(el._completed, true);
        el._dismissHold();
        el.render(); el.render();
        assert.equal(el._completed, false, 'the same record does not bring it back');

        const fresh = await card(hass, { idle_view: 'teeth' });
        fresh.render();
        assert.equal(fresh._completed, false, 'nor does a card built fresh');

        const later = now - 200000;
        nextSession(hass, later, 125, now - 40000);
        fresh.hass = { ...hass };
        fresh.render();
        assert.equal(fresh._completed, true, 'a later session does');
        assert.equal(fresh._completedAt, later + 125000);
        assert.equal(fresh._holdDismissed, false);
    });

    test('a list the integration did not hand over is asked for again', async (t) => {
        resetStorage();
        const hass = quipHass({ startedAt: iso(Date.now() - 3600000), duration: 131, history: true });
        hass.services = { quip_ble: { get_sessions: {} } };
        let calls = 0;
        hass.callWS = async () => { calls++; throw new Error('not ready'); };
        const debug = console.debug;
        console.debug = () => {};
        t.after(() => { console.debug = debug; });
        const el = await card(hass, {});
        el.render(); await settle();
        assert.equal(calls, 1);
        assert.equal(el._daily.state, null);
        assert.ok(el._daily.retryAt > Date.now());
        el._daily.retryAt = 0;
        el.render(); await settle();
        assert.equal(calls, 2);
    });

    test('another integration\'s entity on the device does not hide the quip', () => {
        const hass = quipHass();
        hass.entities = { 'sensor.bermuda_quip_distance': { entity_id: 'sensor.bermuda_quip_distance',
            device_id: 'dev1', platform: 'bermuda' }, ...hass.entities };
        hass.states['sensor.bermuda_quip_distance'] = { state: '2.1', attributes: {} };
        assert.equal(findDeviceEntities(hass, 'dev1').integration, 'quip_ble');
    });
});
