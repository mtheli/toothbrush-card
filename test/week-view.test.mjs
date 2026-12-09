// The week view: the last seven days in place of the teeth while nobody
// brushes (idle_view: week), from the integration's own sessions where it
// keeps them, otherwise rebuilt from the recorder.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

// Wednesday 9 December 2026, 18:00 local time.
const NOW = new Date(2026, 11, 9, 18, 0, 0);
const at = (d, h, m) => new Date(2026, 11, d, h, m, 0).getTime() / 1000;
const iso = (d, h, m) => new Date(2026, 11, d, h, m, 0).toISOString();
const ws = (state, epochSeconds) => ({ s: String(state), lu: epochSeconds });
const mountain = (end, peak) => [ws(0, end - peak - 30), ws(peak, end), ws(0, end + 11)];
const stored = (sid, started, extra = {}) => ({
    session_id: sid, started_at: started, time_source: 'handle_clock', duration: 120,
    routine_length: 120, brushing_mode: 'clean', intensity: 'low', ...extra,
});

/**
 * An idle brush. `platform` picks the integration; `service` is what
 * get_sessions answers (a function of the call, or an Error to throw), and
 * leaving it out leaves the service unregistered.
 */
async function weekCard(t, {
    platform = 'philips_sonicare_ble', service, rows = null, pressureRows = null,
    withPressure = false, config = {},
} = {}) {
    t.mock.timers.enable({ apis: ['Date'], now: NOW });
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    const ent = (id, key) => ({ entity_id: id, device_id: 'dev1', platform, translation_key: key });
    const entities = {
        'sensor.b_state': ent('sensor.b_state', 'handle_state'),
        'sensor.b_time': ent('sensor.b_time', 'brushing_time'),
        'sensor.b_history': ent('sensor.b_history', 'session_history'),
        ...(withPressure ? { 'sensor.b_pressure': ent('sensor.b_pressure', 'pressure_state') } : {}),
    };
    const now = NOW.toISOString();
    const st = (state, attributes = {}) => ({ state, attributes, last_changed: now, last_updated: now });
    const states = {
        'sensor.b_state': st('off'),
        'sensor.b_time': st('0', { device_class: 'duration' }),
        'sensor.b_history': st('5'),
        ...(withPressure ? { 'sensor.b_pressure': st('ok') } : {}),
    };
    const calls = [];
    const hass = {
        language: 'en',
        locale: { language: 'en', time_format: '24' },
        devices: { dev1: { id: 'dev1', name: 'Prestige', manufacturer: 'Philips', config_entries: ['ce1'] } },
        entities,
        states,
        services: service ? { [platform]: { get_sessions: {} } } : {},
        callWS: async (msg) => {
            calls.push(msg);
            if (msg.type === 'call_service') {
                const answer = typeof service === 'function' ? service(msg) : service;
                if (answer instanceof Error) throw answer;
                return { context: {}, response: answer };
            }
            const out = {};
            if (rows) out['sensor.b_time'] = rows;
            if (pressureRows) out['sensor.b_pressure'] = pressureRows;
            return out;
        },
    };
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false,
        idle_view: 'week', ...config });
    el.hass = hass;
    return { el, hass, calls };
}

async function settle(el) {
    el.render();
    for (let i = 0; i < 3; i++) await new Promise((r) => setImmediate(r));
    return markup(el.render());
}

/** Elements whose class is exactly `cls` - 'week-session' is not 'week-session empty'. */
const count = (html, cls) => (html.match(new RegExp(`class="${cls}"`, 'g')) || []).length;

describe('the week view from the integration\'s sessions', () => {
    test('asks get_sessions for the last seven days, and the recorder beside it', async (t) => {
        const { el, calls } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(3, 7, 10)), stored(2, iso(5, 19, 0)), stored(3, iso(9, 7, 5)),
            ] },
        });
        const html = await settle(el);
        assert.ok(html.includes('week-panel'));
        assert.deepEqual(calls.map((c) => c.type), ['call_service', 'history/history_during_period']);
        assert.equal(calls[0].service_data.entity_id, 'sensor.b_history');
        // An hour before the first midnight: a session over it still counts.
        assert.equal(new Date(calls[0].service_data.start).getTime(),
            new Date(2026, 11, 2, 23, 0).getTime());
        assert.equal(new Date(calls[1].start_time).getDate(), 3);
        assert.equal(count(html, 'week-session'), 3);
        assert.equal((html.match(/class="week-day[ "]/g) || []).length, 7);
        assert.ok(html.includes('Brushed 3×'));
        // Kept by the integration: nothing missed while out of reach.
        assert.ok(!html.includes('May be incomplete'));
    });

    test('a dot for how hard each session was brushed, grey where unknown', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(8, 7, 0), { pressure_seconds: 31.7 }),
                stored(2, iso(8, 19, 0), { pressure_seconds: 0 }),
                stored(3, iso(9, 7, 0)),
            ] },
        });
        const html = await settle(el);
        assert.equal(count(html, 'week-mark high'), 1);
        assert.equal(count(html, 'week-mark normal'), 1);
        assert.equal(count(html, 'week-mark unknown'), 1);
    });

    test('the limit for too hard is a card option', async (t) => {
        const { el } = await weekCard(t, {
            config: { pressure_limit: 30 },
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 31.7 })] },
        });
        assert.equal(count(await settle(el), 'week-mark normal'), 1);
    });

    test('a session stopped early is amber against its own routine', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(9, 7, 0), { duration: 150, routine_length: 180 }),
            ] },
        });
        const html = await settle(el);
        assert.equal(count(html, 'week-bar stopped'), 1);
    });

    test('a session only the recorder saw is added, one both have counts once', async (t) => {
        // 8 Dec 07:00 stored and seen; 6 Dec 19:30 seen only (the store does
        // not reach back that far yet, or could not date it).
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 0 })] },
            rows: [...mountain(at(6, 19, 32), 124), ...mountain(at(8, 7, 2), 121)],
        });
        const html = await settle(el);
        assert.equal(count(html, 'week-session'), 2);
        assert.ok(!html.includes('May be incomplete'));
    });

    test('loads again when the integration adds a session', async (t) => {
        let sessions = [stored(1, iso(8, 7, 0))];
        const { el, hass, calls } = await weekCard(t, {
            service: () => ({ status: 'ok', sessions }),
        });
        assert.equal(count(await settle(el), 'week-session'), 1);
        // Read back from the handle later: no live session, only the count.
        sessions = [...sessions, stored(2, iso(8, 19, 0))];
        hass.states['sensor.b_history'] = { ...hass.states['sensor.b_history'], state: '6' };
        assert.equal(count(await settle(el), 'week-session'), 2);
        assert.equal(calls.length, 4);
        // Unchanged: no further question.
        await settle(el);
        assert.equal(calls.length, 4);
    });
});

describe('the week view from the recorder', () => {
    test('an integration without get_sessions is rebuilt from history', async (t) => {
        const { el, calls } = await weekCard(t, {
            platform: 'oralb',
            rows: [...mountain(at(4, 7, 12), 130), ...mountain(at(9, 7, 30), 124)],
        });
        const html = await settle(el);
        assert.equal(calls.length, 1);
        assert.equal(calls[0].type, 'history/history_during_period');
        assert.equal(new Date(calls[0].start_time).getDate(), 3);
        assert.equal(count(html, 'week-session'), 2);
        // A day without a session may be a day out of reach.
        assert.ok(html.includes('May be incomplete'));
    });

    test('an integration that cannot answer falls back without a fuss', async (t) => {
        const { el, calls } = await weekCard(t, {
            service: new Error('Service call requires responses but caller did not ask for responses'),
            rows: mountain(at(9, 7, 30), 124),
        });
        const html = await settle(el);
        assert.deepEqual(calls.map((c) => c.type), ['call_service', 'history/history_during_period']);
        assert.equal(count(html, 'week-session'), 1);
    });

    test('a brush without a history of its own falls back too', async (t) => {
        const { el, calls } = await weekCard(t, {
            service: { status: 'no_history', sessions: [] },
            rows: mountain(at(9, 7, 30), 124),
        });
        await settle(el);
        assert.equal(calls[1].type, 'history/history_during_period');
    });

    test('pressure from the recorder: too hard during the session, or not', async (t) => {
        const morning = at(9, 7, 30);
        const evening = at(8, 19, 0);
        const { el, calls } = await weekCard(t, {
            platform: 'oralb', withPressure: true,
            rows: [...mountain(evening, 124), ...mountain(morning, 124)],
            pressureRows: [ws('ok', evening - 200), ws('too_high', morning - 60), ws('ok', morning - 40)],
        });
        const html = await settle(el);
        assert.ok(calls[0].entity_ids.includes('sensor.b_pressure'));
        assert.equal(count(html, 'week-mark high'), 1);
        assert.equal(count(html, 'week-mark normal'), 1);
    });

    test('no dots for a brush that reads no pressure', async (t) => {
        const { el } = await weekCard(t, { platform: 'oralb', rows: mountain(at(9, 7, 30), 124) });
        const html = await settle(el);
        assert.ok(!html.includes('class="week-mark '));
        // The key leaves the pressure out too.
        assert.ok(html.includes('week-key'));
    });
});

describe('a session the card watched, folded into the week', () => {
    const latch = (el, endedAtMs, { source = 'device', duration = 120, pressure = null } = {}) => {
        el._completed = true;
        el._completedAt = endedAtMs;
        el._completedDuration = duration;
        el._completedTarget = 120;
        el._completedIsFull = true;
        el._completedSource = source;
        el._completedPressure = pressure;
        el._holdDismissed = true;
    };

    test('keeps the pressure the stored session knows', async (t) => {
        // The record the card latched has no pressure yet; the integration's
        // copy of the same session has 0 s too hard. Not "unknown".
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(9, 7, 0), { pressure_seconds: 0 })] },
        });
        latch(el, new Date(2026, 11, 9, 7, 2, 20).getTime());
        const html = await settle(el);
        assert.equal(count(html, 'week-session'), 1);
        assert.equal(count(html, 'week-mark normal'), 1);
        assert.equal(count(html, 'week-mark unknown'), 0);
    });

    test('keeps the verdict the recorder gave, and its note', async (t) => {
        const end = at(9, 7, 30);
        const { el } = await weekCard(t, {
            platform: 'oralb', withPressure: true,
            rows: mountain(end, 124),
            pressureRows: [ws('ok', end - 200), ws('too_high', end - 60), ws('ok', end - 40)],
        });
        latch(el, end * 1000 + 3000, { source: 'live', duration: 124 });
        const html = await settle(el);
        assert.equal(count(html, 'week-session'), 1);
        assert.equal(count(html, 'week-mark high'), 1);
        assert.ok(html.includes('May be incomplete'));
    });

    test('an earlier session watched on the same page stays', async (t) => {
        // Recorder only: no session history sensor to say a session was added.
        const morning = at(9, 7, 30);
        const evening = at(9, 17, 0); // past its half-hour recap by 18:00
        let rows = [];
        const { el, calls } = await weekCard(t, { platform: 'oralb', rows });
        el._daily.state = null;
        // The page was open before both; the recorder learns each in turn.
        const answer = (r) => { rows.splice(0, rows.length, ...r); };
        answer(mountain(morning, 124));
        latch(el, morning * 1000, { source: 'live' });
        await settle(el);
        answer([...mountain(morning, 124), ...mountain(evening, 124)]);
        latch(el, evening * 1000, { source: 'live' });
        const html = await settle(el);
        assert.equal(count(html, 'week-session'), 2);
        assert.ok(calls.length >= 2);
    });

    test('a session opened from its bar is judged by its own pressure', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 31.7 })] },
        });
        await settle(el);
        const [s] = el._daily.sessions;
        assert.equal(el._recFor(s, 4).pressure, 31.7);
    });
});

describe('one limit for too hard', () => {
    test('the recap of an opened session follows pressure_limit like the dot', async (t) => {
        const { el } = await weekCard(t, {
            config: { pressure_limit: 20 },
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 18 })] },
        });
        const html = await settle(el);
        // 15 %: under the configured 20 %.
        assert.equal(count(html, 'week-mark normal'), 1);
        el._openDailySession(el._daily.sessions[0]);
        const opened = markup(el.render());
        // The face agrees with the dot: green, not the amber "fair".
        assert.ok(opened.includes('done-smiley green'), 'green face');
        assert.ok(!opened.includes('done-smiley amber'));
    });

    test('over the limit, dot and recap both say so', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 18 })] },
        });
        assert.equal(count(await settle(el), 'week-mark high'), 1);
        el._openDailySession(el._daily.sessions[0]);
        assert.ok(markup(el.render()).includes('done-smiley amber'));
    });

    test('without the option it is ten percent', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [] } });
        assert.equal(el._pressureShare(), 0.1);
    });
});

describe('an empty week', () => {
    test('says so, without the goal line, and keeps its bottom line', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [] } });
        const html = await settle(el);
        assert.ok(html.includes('No brushing data yet'));
        assert.ok(html.includes('week-chart empty'));
        assert.ok(html.includes('daily-strip quiet'));
        assert.ok(html.includes('Not brushed yet today'));
    });
});
