// The turning arrows in the banner while the integration fetches the record of
// the last session from the handle, which brings its pressure.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

const NOW = new Date(2026, 11, 9, 8, 0);
const SIGN = /class="done-reading"/;

const stored = (id, day, hour) => ({
    session_id: id, duration: 120, routine_length: 120,
    started_at: new Date(2026, 11, day, hour, 0).toISOString(),
});

async function card(t, { config = {}, sessions = [] } = {}) {
    t.mock.timers.enable({ apis: ['Date'], now: NOW });
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    const platform = 'philips_sonicare_ble';
    const ent = (id, key) => ({ entity_id: id, device_id: 'dev1', platform, translation_key: key });
    const hass = (state, seconds, attributes = {}) => {
        const now = new Date().toISOString();
        const st = (value, attrs = {}) => ({ state: value, attributes: attrs, last_changed: now, last_updated: now });
        return {
            language: 'en',
            locale: { language: 'en', time_format: '24' },
            devices: { dev1: { id: 'dev1', name: 'Prestige', manufacturer: 'Philips', config_entries: ['ce1'] } },
            entities: {
                'sensor.b_state': ent('sensor.b_state', 'handle_state'),
                'sensor.b_time': ent('sensor.b_time', 'brushing_time'),
                'sensor.b_history': ent('sensor.b_history', 'session_history'),
            },
            states: {
                'sensor.b_state': st(state),
                'sensor.b_time': st(String(seconds), { device_class: 'duration' }),
                'sensor.b_history': st('5', attributes),
            },
            services: { [platform]: { get_sessions: {} } },
            callWS: async (msg) => (msg.type === 'call_service'
                ? { context: {}, response: { status: 'ok', sessions } } : {}),
        };
    };
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false,
        streak_min: 0, ...config });
    const show = async (...args) => {
        el.hass = hass(...args);
        el.render();
        for (let i = 0; i < 3; i++) await new Promise((r) => setImmediate(r));
        return markup(el.render());
    };
    return { el, show };
}

describe('the banner while the last session is fetched', () => {
    test('after brushing: there while the record is fetched, gone with it', async (t) => {
        const { show } = await card(t, { config: { idle_view: 'teeth' } });
        await show('run', 120);
        // In the second line, where the pressure is about to be.
        assert.match(await show('standby', 0, { fetching: true }),
            /quadrants finished ·\s*<svg class="done-reading"/);
        const html = await show('standby', 0, { fetching: false, syncing: false });
        assert.match(html, /Brushing complete/);
        assert.doesNotMatch(html, SIGN);
    });

    test('not for brush heads being fetched', async (t) => {
        const { show } = await card(t, { config: { idle_view: 'teeth' } });
        await show('run', 120);
        assert.doesNotMatch(await show('standby', 0, { brushheads_done: 0, brushheads_total: 1 }), SIGN);
    });

    test('under the week, for the newest session but not an older one picked', async (t) => {
        const { el, show } = await card(t, { config: { idle_view: 'week' },
            sessions: [stored(1, 8, 7), stored(2, 9, 7)] });
        assert.doesNotMatch(await show('off', 0), SIGN);
        assert.match(await show('off', 0, { fetching: true }), SIGN);
        const older = el._dailySessionList()[0];
        el._pick = { at: older.endedAt, t: Date.now() };
        assert.doesNotMatch(markup(el.render()), SIGN);
    });

    test('under the week before anybody has brushed today', async (t) => {
        const { show } = await card(t, { config: { idle_view: 'week' }, sessions: [stored(1, 8, 7)] });
        const html = await show('off', 0, { fetching: true });
        assert.match(html, /class="done-badge show day quiet"/);
        assert.match(html, SIGN);
    });
});
