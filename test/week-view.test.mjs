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
        idle_view: 'week', streak_min: 0, ...config });
    el.hass = hass;
    return { el, hass, calls };
}

async function settle(el) {
    el.render();
    for (let i = 0; i < 3; i++) await new Promise((r) => setImmediate(r));
    return markup(el.render());
}

/** Elements whose class is exactly `cls` - 'week-pill high' is not 'week-key-pill full high'. */
const count = (html, cls) => (html.match(new RegExp(`class="${cls}"`, 'g')) || []).length;
/** Sessions by their pressure: framed red, or named in the place's title. */
const pressure = (html, kind) => kind === 'high' || kind === 'firm'
    ? (html.match(new RegExp(`class="week-pill(?: stopped)? ${kind}"`, 'g')) || []).length
    : (html.match(new RegExp(` · ${kind === 'normal' ? 'pressure fine' : 'no pressure data'}"`, 'g')) || []).length;
/** Places that hold a session (marked as new or not). */
const done = (html) => (html.match(/class="week-place done[ "]/g) || []).length;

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
        assert.equal(done(html), 3);
        assert.equal((html.match(/class="week-label[ "]/g) || []).length, 7);
        // Seven days of two places; this evening is still to come.
        assert.ok(html.includes('3 of 13'));
        // Kept by the integration: nothing missed while out of reach.
        assert.ok(!html.includes('May be incomplete'));
    });

    test('the heading counts the complete ones apart when some stopped early', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(3, 7, 10)), stored(2, iso(5, 19, 0), { duration: 60 }), stored(3, iso(9, 7, 5)),
            ] },
        });
        const html = await settle(el);
        assert.ok(html.includes('3 of 13 brushed'));
        assert.ok(html.includes(' · 2 complete'));
        assert.ok(!html.includes('week-progress'), 'no bar under the heading');
    });

    test('no "complete" count when every session was complete', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(3, 7, 10)), stored(2, iso(5, 19, 0))] },
        });
        const html = await settle(el);
        assert.ok(html.includes('2 of 13 brushed'));
        assert.ok(!/ · \d+ complete/.test(html));
    });

    test('the streak: from streak_min days in a row, loaded four weeks further back', async (t) => {
        // Both places on the 5th to the 8th, today (the 9th, 18:00) the morning.
        const sessions = [];
        let sid = 1;
        for (const d of [5, 6, 7, 8]) sessions.push(stored(sid++, iso(d, 7, 0)), stored(sid++, iso(d, 20, 0)));
        sessions.push(stored(sid++, iso(9, 7, 0)));
        const { el, calls } = await weekCard(t, { service: { status: 'ok', sessions }, config: { streak_min: 3 } });
        const html = await settle(el);
        assert.ok(html.includes('week-streak'));
        assert.ok(html.includes('4 days'));
        // Four weeks before this one: the 5th of November is the first day.
        assert.equal(new Date(calls[0].service_data.start).getTime(),
            new Date(2026, 10, 4, 23, 0).getTime());
    });

    test('no streak below streak_min, nor with streak_min 0', async (t) => {
        const sessions = [stored(1, iso(8, 7, 0)), stored(2, iso(8, 20, 0)), stored(3, iso(9, 7, 0))];
        const { el } = await weekCard(t, { service: { status: 'ok', sessions }, config: { streak_min: 3 } });
        assert.ok(!(await settle(el)).includes('week-streak'));
    });

    test('streak_min 0 leaves the streak out and loads only the week', async (t) => {
        const sessions = [stored(1, iso(8, 7, 0)), stored(2, iso(8, 20, 0)), stored(3, iso(9, 7, 0))];
        const { el, calls } = await weekCard(t, { service: { status: 'ok', sessions } });
        assert.ok(!(await settle(el)).includes('week-streak'));
        assert.equal(new Date(calls[0].service_data.start).getDate(), 2);
    });

    test('a dot for how hard each session was brushed, grey where unknown', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(8, 7, 0), { pressure_seconds: 61.7 }),
                stored(2, iso(8, 19, 0), { pressure_seconds: 0 }),
                stored(3, iso(9, 7, 0)),
                stored(4, iso(9, 19, 0), { pressure_seconds: 31.7 }),
            ] },
        });
        const html = await settle(el);
        assert.equal(pressure(html, 'high'), 1);
        assert.equal(pressure(html, 'firm'), 1);
        assert.equal(pressure(html, 'normal'), 1);
        assert.equal(pressure(html, 'unknown'), 1);
    });

    test('the limit for too hard is a card option', async (t) => {
        const { el } = await weekCard(t, {
            config: { pressure_limit: 30 },
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 31.7 })] },
        });
        assert.equal(pressure(await settle(el), 'normal'), 1);
    });

    test('a session stopped early is amber against its own routine', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(9, 7, 0), { duration: 150, routine_length: 180 }),
            ] },
        });
        const html = await settle(el);
        assert.equal(count(html, 'week-fill stopped'), 1);
    });

    test('a session only the recorder saw is added, one both have counts once', async (t) => {
        // 8 Dec 07:00 stored and seen; 6 Dec 19:30 seen only (the store does
        // not reach back that far yet, or could not date it).
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 0 })] },
            rows: [...mountain(at(6, 19, 32), 124), ...mountain(at(8, 7, 2), 121)],
        });
        const html = await settle(el);
        assert.equal(done(html), 2);
        assert.ok(!html.includes('May be incomplete'));
    });

    test('loads again when the integration adds a session', async (t) => {
        let sessions = [stored(1, iso(8, 7, 0))];
        const { el, hass, calls } = await weekCard(t, {
            service: () => ({ status: 'ok', sessions }),
        });
        assert.equal(done(await settle(el)), 1);
        // Read back from the handle later: no live session, only the count.
        sessions = [...sessions, stored(2, iso(8, 19, 0))];
        hass.states['sensor.b_history'] = { ...hass.states['sensor.b_history'], state: '6' };
        assert.equal(done(await settle(el)), 2);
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
            // The first row at the window's start: the recorder reaches back.
            rows: [ws(0, at(3, 0, 0)), ...mountain(at(4, 7, 12), 130), ...mountain(at(9, 7, 30), 124)],
        });
        const html = await settle(el);
        assert.equal(calls.length, 1);
        assert.equal(calls[0].type, 'history/history_during_period');
        assert.equal(new Date(calls[0].start_time).getDate(), 3);
        assert.equal(done(html), 2);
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
        assert.equal(done(html), 1);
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
        // 20 s of 124: a little firm.
        assert.equal(pressure(html, 'firm'), 1);
        assert.equal(pressure(html, 'normal'), 1);
    });

    test('no dots for a brush that reads no pressure', async (t) => {
        const { el } = await weekCard(t, { platform: 'oralb', rows: mountain(at(9, 7, 30), 124) });
        let html = await settle(el);
        assert.ok(!html.includes('week-pill high') && !html.includes('pressure fine'));
        // The legend leaves the pressure out too.
        el._toggleLegend(true);
        html = markup(el.render());
        assert.ok(html.includes('legend-sheet'));
        assert.ok(!html.includes('key-ring-frame'));
        el._toggleLegend(false);
    });

    test('the legend: behind the ⓘ, over the view, closed by paging; none with show_legend false', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0))] } });
        let html = await settle(el);
        assert.ok(html.includes('legend-btn'));
        assert.ok(!html.includes('legend-sheet') && !html.includes('class="week-key"'), 'no key below the week');
        el._toggleLegend(true);
        html = markup(el.render());
        assert.ok(html.includes('legend-sheet') && html.includes('legend-backdrop'));
        assert.ok(html.includes('week-key-pill') && !html.includes('key-ring'), 'the week explains its pills only');
        el._pageWeek(-1);
        assert.ok(!markup(el.render()).includes('legend-sheet'), 'paging closes it');
        el._toggleLegend(true);
        el._toggleLegend(false);
        assert.ok(!markup(el.render()).includes('legend-sheet'));
        el.setConfig({ ...el.config, show_legend: false });
        el._toggleLegend(true);
        html = markup(el.render());
        assert.ok(!html.includes('legend-btn') && !html.includes('legend-sheet'));
        clearTimeout(el._legendTimer);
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
        assert.equal(done(html), 1);
        assert.equal(pressure(html, 'normal'), 1);
        assert.equal(pressure(html, 'unknown'), 0);
    });

    test('keeps the verdict the recorder gave, and its note', async (t) => {
        const end = at(9, 7, 30);
        const { el } = await weekCard(t, {
            platform: 'oralb', withPressure: true,
            rows: [ws(0, at(3, 0, 0)), ...mountain(end, 124)],
            pressureRows: [ws('ok', end - 200), ws('too_high', end - 60), ws('ok', end - 40)],
        });
        latch(el, end * 1000 + 3000, { source: 'live', duration: 124 });
        const html = await settle(el);
        assert.equal(done(html), 1);
        assert.equal(pressure(html, 'firm'), 1);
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
        assert.equal(done(html), 2);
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
        assert.equal(pressure(html, 'normal'), 1);
        el._openDailySession(el._daily.sessions[0]);
        const opened = markup(el.render());
        // The face agrees with the dot: green, not the amber "fair".
        assert.ok(opened.includes('done-smiley green'), 'green face');
        assert.ok(!opened.includes('done-smiley amber'));
    });

    test('over the limit, dot and recap both say so', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0), { pressure_seconds: 60 })] },
        });
        assert.equal(pressure(await settle(el), 'high'), 1);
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
        assert.equal(count(html, 'week-place missed'), 0, 'nothing says anybody missed anything');
        assert.ok(html.includes('done-badge show day quiet'));
        assert.ok(html.includes('Not brushed yet today'));
    });
});

describe('morning and evening', () => {
    test('a missed place is hatched, this evening is still open', async (t) => {
        const { el } = await weekCard(t, {
            platform: 'oralb',
            rows: [ws(0, at(1, 0, 0)), ...mountain(at(8, 7, 2), 121), ...mountain(at(9, 7, 30), 124)],
        });
        const html = await settle(el);
        assert.equal(done(html), 2);
        // Today's places carry today's frame as well.
        assert.equal((html.match(/class="week-place open[ "]/g) || []).length, 1);
        assert.equal((html.match(/class="week-place missed[ "]/g) || []).length, 11);
    });

    test('where the recorder stops, the places say no data', async (t) => {
        // The first row comes after the window's start: older rows are gone.
        const { el } = await weekCard(t, {
            platform: 'oralb',
            rows: [ws(0, at(6, 20, 0)), ...mountain(at(8, 7, 2), 121)],
        });
        const html = await settle(el);
        // Thu-Sat and Sunday morning and evening began before the data.
        assert.equal(count(html, 'week-place unknown'), 8);
        assert.ok(html.includes('no data that far back'), 'and the note explains it');
    });

    test('a third session of a day is counted beneath it', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(8, 7, 0)), stored(2, iso(8, 12, 0), { duration: 45 }), stored(3, iso(8, 21, 0)),
            ] },
        });
        const html = await settle(el);
        assert.equal(done(html), 2);
        assert.ok(html.includes('>+1<'));
    });

    test('the line is coloured while the session\'s place lasts', async (t) => {
        // 18:00: this evening's session is the current place's.
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(9, 7, 0)), stored(2, iso(9, 17, 0))] },
        });
        const html = await settle(el);
        assert.match(html, /done-badge show day ?"/);
    });

    test('a morning session keeps its colour after the morning', async (t) => {
        // The same banner as after brushing: it does not turn grey with the
        // hour. Grey is only "not brushed yet today".
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0)), stored(2, iso(9, 7, 0))] },
        });
        const html = await settle(el);
        assert.match(html, /done-badge show day ?"/);
        assert.ok(!html.includes('done-dismiss'));
    });
});

describe('paging', () => {
    test('back seven days, loading as far as needed, and forward again', async (t) => {
        const { el, calls } = await weekCard(t, {
            service: (msg) => ({ status: 'ok', sessions: [stored(1, iso(1, 7, 0)), stored(2, iso(9, 7, 0))] }),
        });
        await settle(el);
        assert.ok(markup(el.render()).includes('Last 7 days'));
        el._pageWeek(-1);
        const html = await settle(el);
        assert.match(html, /Nov 26|26 Nov/, 'the range names the page');
        assert.equal(new Date(calls.at(-1).start_time).getDate(), 26, 'loaded back to its first day');
        assert.equal(done(html), 1, '1 Dec');
        el._pageWeek(1);
        assert.ok(markup(el.render()).includes('Last 7 days'));
    });

    test('goes back by itself after half a minute untouched', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [stored(1, iso(1, 7, 0))] } });
        await settle(el);
        el._pageWeek(-1);
        t.mock.timers.tick(31_000);
        assert.ok(markup(el.render()).includes('Last 7 days'));
    });

    test('stops where the data does', async (t) => {
        const { el } = await weekCard(t, {
            platform: 'oralb',
            rows: [ws(0, at(6, 20, 0)), ...mountain(at(8, 7, 2), 121)],
        });
        const html = await settle(el);
        assert.match(html, /class="week-arrow" \?disabled=true aria-label="Previous/, 'no older page to go to');
    });
});

describe('how far the handle answers', () => {
    test('a handle that holds older sessions covers the whole week', async (t) => {
        // The counter says 5 sessions, the week holds 2: there are older ones.
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(4, iso(8, 7, 0)), stored(5, iso(9, 7, 0))] },
        });
        const html = await settle(el);
        assert.equal(count(html, 'week-place unknown'), 0);
    });

    test('a new handle answers from its first session on', async (t) => {
        const { el, hass } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(0, iso(8, 7, 0)), stored(1, iso(9, 7, 0))] },
        });
        hass.states['sensor.b_history'] = { ...hass.states['sensor.b_history'], state: '2' };
        const html = await settle(el);
        assert.equal(count(html, 'week-place unknown'), 10, 'Thursday to Monday');
    });
});

describe('paging back', () => {
    const prev = (html) => {
        const m = html.match(/<button class="week-arrow"([^>]*)aria-label="Previous/);
        assert.ok(m, 'the arrow is there');
        return /\?disabled=true/.test(m[1]) ? 'true' : 'false';
    };

    test('is open where the data reaches the start of the week', async (t) => {
        // The handle answers only for the window it is asked about, and holds
        // more than that: older days may well be there.
        const all = [stored(1, iso(1, 7, 0)), stored(2, iso(2, 7, 0)), stored(4, iso(8, 7, 0)), stored(5, iso(9, 7, 0))];
        const { el } = await weekCard(t, { service: (msg) => ({ status: 'ok',
            sessions: all.filter((s) => s.started_at >= new Date(msg.service_data.start).toISOString()) }) });
        assert.equal(prev(await settle(el)), 'false');
    });

    test('is open where the recorder keeps the whole window', async (t) => {
        const { el } = await weekCard(t, { platform: 'oralb',
            rows: [ws(0, at(3, 0, 0)), ...mountain(at(8, 7, 2), 121)] });
        assert.equal(prev(await settle(el)), 'false');
    });

    test('is closed where the data starts inside the week', async (t) => {
        const { el, hass } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(0, iso(8, 7, 0)), stored(1, iso(9, 7, 0))] },
        });
        hass.states['sensor.b_history'] = { ...hass.states['sensor.b_history'], state: '2' };
        assert.equal(prev(await settle(el)), 'true');
    });
});

/** Extract the header state text. */
const headerState = (html) => html.match(/class="header-state">([^<]*)</)?.[1];

describe('the status in the header', () => {
    test('a brush at rest is not announced', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [stored(1, iso(9, 7, 0))] } });
        assert.match(headerState(await settle(el)), /^Today · \d of 2 brushed$/, 'daily brushing progress summary');
    });

    test('what is out of the ordinary still shows', async (t) => {
        const { el, hass } = await weekCard(t, { service: { status: 'ok', sessions: [stored(1, iso(9, 7, 0))] } });
        hass.states['sensor.b_state'] = { ...hass.states['sensor.b_state'], state: 'transport' };
        assert.equal(headerState(await settle(el)), 'Transport');
    });

    test('the teeth view keeps it', async (t) => {
        const { el } = await weekCard(t, { config: { idle_view: 'teeth' } });
        assert.ok(headerState(await settle(el)));
    });
});

describe('a day with all its sessions', () => {
    test('a tap on "+N" or the weekday shows every session of that day', async (t) => {
        const { el } = await weekCard(t, {
            service: { status: 'ok', sessions: [
                stored(1, iso(8, 7, 0)),
                stored(2, iso(8, 7, 15), { duration: 40 }),
                stored(3, iso(8, 19, 0)),
                stored(4, iso(8, 19, 10), { duration: 30 }),
            ] },
        });
        let html = await settle(el);
        assert.ok(html.includes('<span class="week-extra">+2</span>'));
        const day = el._daily.sessions.length && new Date(2026, 11, 8).getTime();
        el._showDayAll(day);
        html = markup(el.render());
        assert.ok(html.includes('day-all'));
        assert.ok(html.includes('4 sessions'));
        assert.equal((html.match(/class="daily-slot"/g) || []).length, 4);
        assert.ok(html.includes('daily-rings many'), 'smaller rings for many');
        el._closeDayAll();
        html = markup(el.render());
        assert.ok(!html.includes('day-all'));
        assert.ok(html.includes('week-grid'));
    });

    test('pages a day at a time, not past today nor before the data', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [
            stored(1, iso(7, 7, 0)), stored(2, iso(8, 7, 0), { duration: 40 }), stored(3, iso(9, 7, 0)),
        ] } });
        await settle(el);
        const day = (d) => new Date(2026, 11, d).getTime();
        el._showDayAll(day(8));
        let html = markup(el.render());
        assert.ok(html.includes('day-all-prev') && html.includes('day-all-next'));
        assert.ok(html.includes('0:40'));
        assert.ok(html.includes('1 session ·'), 'one session, not "1 sessions"');
        // The rings are explained behind the ⓘ, not below them.
        assert.ok(html.includes('legend-btn') && !html.includes('legend-sheet'));
        el._toggleLegend(true);
        html = markup(el.render());
        assert.ok(html.includes('legend-sheet') && html.includes('key-ring stopped'));
        assert.ok(!html.includes('week-key-pill') && html.includes('legend-touchup'), 'the day its rings only');
        el._toggleLegend(false);
        el._pageDayAll(-1);
        assert.equal(el._dayAll.day, day(7));
        html = markup(el.render());
        // The handle's memory begins on the 7th: nothing to page back to.
        assert.match(html, /day-all-prev"[^>]*disabled/);
        el._pageDayAll(1);
        el._pageDayAll(1);
        assert.equal(el._dayAll.day, day(9));
        html = markup(el.render());
        assert.match(html, /day-all-next"[^>]*disabled/);
        el._pageDayAll(1);
        assert.equal(el._dayAll.day, day(9), 'never past today');
    });

    test('paging back loads the weeks it reaches, and closing lets them go', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0))] } });
        await settle(el);
        el._showDayAll(new Date(2026, 11, 3).getTime());
        el._pageDayAll(-1);
        assert.equal(el._dayAll.day, new Date(2026, 11, 2).getTime());
        assert.equal(el._weekReach, -1, 'seven days back is the week before');
        el._closeDayAll();
        assert.equal(el._weekReach, 0);
    });

    test('paging keeps it open', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0))] } });
        await settle(el);
        el._showDayAll(new Date(2026, 11, 8).getTime());
        t.mock.timers.tick(20_000);
        el._pageDayAll(-1);
        t.mock.timers.tick(20_000);
        el.render();
        assert.ok(el._dayAll, 'the page restarted its clock');
        t.mock.timers.tick(11_000);
        el.render();
        assert.equal(el._dayAll, null);
    });

    test('goes back to the week by itself', async (t) => {
        const { el } = await weekCard(t, { service: { status: 'ok', sessions: [stored(1, iso(8, 7, 0))] } });
        await settle(el);
        el._showDayAll(new Date(2026, 11, 8).getTime());
        t.mock.timers.tick(31_000);
        el.render();
        assert.equal(el._dayAll, null);
    });
});

describe('a reading left standing after a restart', () => {
    test('is the stored session, not a second one at the restart', async (t) => {
        // Brushed 07:41-07:44 for 2:40; HA restarted at 10:10, which restores
        // the timer's 160 and stamps it with that moment.
        const { el, hass } = await weekCard(t, {
            service: { status: 'ok', sessions: [stored(1, iso(9, 7, 41), { duration: 160 })] },
        });
        const restart = new Date(2026, 11, 9, 10, 10, 47).toISOString();
        hass.states['sensor.b_time'] = { state: '160', attributes: { device_class: 'duration' },
            last_changed: restart, last_updated: restart };
        el.hass = { ...hass };
        await settle(el);
        const today = el._dailySessionList().filter((x) => x.endedAt > new Date(2026, 11, 9, 0, 0).getTime());
        assert.equal(today.length, 1, 'one session, not two');
        assert.equal(el._completedAt, new Date(2026, 11, 9, 7, 43, 40).getTime(), 'dated as stored');
    });
});

describe('oralb_live with get_sessions (from v0.7.51b2)', () => {
    test('asks oralb_live and merges the answer with the recorder', async (t) => {
        const { el, calls } = await weekCard(t, {
            platform: 'oralb_live',
            service: { status: 'ok', sessions: [stored(1, iso(5, 19, 0))] },
            rows: mountain(at(9, 7, 30), 124),
        });
        const html = await settle(el);
        assert.deepEqual(calls.map((c) => c.type), ['call_service', 'history/history_during_period']);
        assert.equal(calls[0].domain, 'oralb_live');
        assert.equal(calls[0].service, 'get_sessions');
        // One the integration holds, one only the recorder saw.
        assert.equal(done(html), 2);
    });

    test('an older release without the action keeps the recorder alone', async (t) => {
        const { el, calls } = await weekCard(t, {
            platform: 'oralb_live',
            rows: mountain(at(9, 7, 30), 124),
        });
        const html = await settle(el);
        assert.deepEqual(calls.map((c) => c.type), ['history/history_during_period']);
        assert.equal(done(html), 1);
    });

    test('a correction stamped in updated_at loads the week again', async (t) => {
        const { el, hass, calls } = await weekCard(t, {
            platform: 'oralb_live',
            service: { status: 'ok', sessions: [stored(1, iso(5, 19, 0))] },
        });
        await settle(el);
        const before = calls.filter((c) => c.type === 'call_service').length;
        hass.states['sensor.b_history'] = {
            ...hass.states['sensor.b_history'],
            attributes: { updated_at: '2026-12-09T08:00:00+01:00' },
        };
        el.hass = { ...hass };
        await settle(el);
        assert.equal(calls.filter((c) => c.type === 'call_service').length, before + 1,
            'same count, new stamp: asked again');
    });
});
