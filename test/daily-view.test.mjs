// The daily view: today's sessions in place of the teeth while nobody brushes
// (idle_view: today).

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';

// 18:00 local time: room for a morning and an afternoon session today.
const NOW = new Date(2026, 11, 1, 18, 0, 0);
const at = (h, m) => new Date(2026, 11, 1, h, m, 0).getTime() / 1000;
const ws = (state, epochSeconds) => ({ s: String(state), lu: epochSeconds });
/** A session of `peak` seconds ending at `end` (epoch seconds). */
const mountain = (end, peak) => [ws(0, end - peak - 30), ws(peak, end), ws(0, end + 11)];

async function idleCard(t, { config = {}, rows = null, routineRows = null, routine = '120' } = {}) {
    t.mock.timers.enable({ apis: ['Date'], now: NOW });
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    const entities = {
        'sensor.b_state': { entity_id: 'sensor.b_state', device_id: 'dev1', platform: 'sonicare', translation_key: 'toothbrush_state' },
        'sensor.b_time': { entity_id: 'sensor.b_time', device_id: 'dev1', platform: 'sonicare', translation_key: 'brushing_time' },
        'sensor.b_routine': { entity_id: 'sensor.b_routine', device_id: 'dev1', platform: 'sonicare', translation_key: 'routine_length' },
    };
    const iso = NOW.toISOString();
    const states = {
        'sensor.b_state': { state: 'idle', attributes: {}, last_changed: iso, last_updated: iso },
        'sensor.b_time': { state: '0', attributes: { device_class: 'duration' }, last_changed: iso, last_updated: iso },
        'sensor.b_routine': { state: routine, attributes: {}, last_changed: iso, last_updated: iso },
    };
    const calls = [];
    const hass = {
        language: 'en',
        locale: { language: 'en', time_format: '24' },
        devices: { dev1: { id: 'dev1', name: 'Prestige', manufacturer: 'Philips', config_entries: ['ce1'] } },
        entities,
        states,
        callWS: async (msg) => {
            calls.push(msg);
            const out = {};
            if (rows) out['sensor.b_time'] = rows;
            if (routineRows) out['sensor.b_routine'] = routineRows;
            return out;
        },
    };
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false, ...config });
    el.hass = hass;
    return { el, hass, calls };
}

/** Render, let the history query answer, render again. */
async function settle(el) {
    el.render();
    await new Promise((r) => setImmediate(r));
    return markup(el.render());
}

describe('the daily view', () => {
    test('is on by default, as the week', async (t) => {
        const { el } = await idleCard(t, { rows: [...mountain(at(7, 12), 130)] });
        const html = await settle(el);
        assert.ok(html.includes('week-panel'));
        assert.ok(!html.includes('tooth-wrap'));
    });

    test('idle_view: teeth keeps the teeth and queries nothing for it', async (t) => {
        const { el, calls } = await idleCard(t, {
            config: { idle_view: 'teeth' },
            rows: [...mountain(at(7, 12), 130)],
        });
        const html = await settle(el);
        assert.ok(html.includes('tooth-wrap'));
        assert.ok(!html.includes('daily-panel'));
        assert.equal(calls.length, 0);
    });

    test('replaces the teeth with a ring per session today', async (t) => {
        const { el, calls } = await idleCard(t, {
            config: { idle_view: 'today' },
            rows: [...mountain(at(7, 12), 130), ...mountain(at(17, 30), 124)],
        });
        const html = await settle(el);
        assert.ok(html.includes('daily-panel'));
        assert.ok(!html.includes('tooth-wrap'));
        assert.equal((html.match(/class="daily-slot"/g) || []).length, 2);
        assert.ok(html.includes('done-badge show day'), 'the banner below');
        // One query, for the week the day paging reaches and the day before
        // it: the last session of that day stands in the line.
        assert.equal(calls.length, 1);
        assert.equal(new Date(calls[0].start_time).getDate(), 24);
    });

    test('leaves out the corner markers', async (t) => {
        const { el } = await idleCard(t, {
            config: { idle_view: 'today', layout: { corners: { top_right: 'battery' } } },
            rows: [...mountain(at(7, 12), 130)],
        });
        const html = await settle(el);
        assert.ok(!html.includes('card-corner'));
    });

    test('the legend explains the empty places too', async (t) => {
        const yesterday = new Date(2026, 10, 30, 21, 40, 0).getTime() / 1000;
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(yesterday, 124) });
        await settle(el);
        el._toggleLegend(true);
        const html = markup(el.render());
        el._toggleLegend(false);
        assert.ok(html.includes('key-ring empty open') && html.includes('key-ring empty missed')
            && html.includes('key-ring empty unknown'));
    });

    test('keeps the teeth when the duration is not recorded at all', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: [] });
        const html = await settle(el);
        assert.ok(html.includes('tooth-wrap'));
        assert.ok(!html.includes('daily-panel'));
    });

    test('says nobody brushed yet today, with yesterday\'s last session', async (t) => {
        const yesterday = new Date(2026, 10, 30, 21, 40, 0).getTime() / 1000;
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(yesterday, 124) });
        const html = await settle(el);
        assert.ok(html.includes('daily-panel'));
        assert.ok(html.includes('Not brushed yet today'));
        assert.ok(html.includes('yesterday 21:40'));
    });

    test('measures a ring against the routine that session ran', async (t) => {
        // 2:27 of a three-minute routine stopped early, though it is longer
        // than the two-minute default.
        const { el } = await idleCard(t, {
            config: { idle_view: 'today' },
            rows: mountain(at(17, 30), 147),
            routineRows: [ws(180, at(6, 0))],
            routine: '180',
        });
        const html = await settle(el);
        assert.ok(html.includes('daily-ring stopped'));
        assert.ok(html.includes('Brushing stopped early'), 'the banner says so');
        assert.ok(html.includes('2:27 · 3 of 4 zones finished'), 'with how long and how far');
    });
});

describe('the recap and the daily view', () => {
    const latch = (el, minutesAgo, duration = 124) => {
        el._completed = true;
        el._completedAt = NOW.getTime() - minutesAgo * 60000;
        el._completedDuration = duration;
        el._completedTarget = 120;
        el._completedIsFull = duration >= 108;
        el._completedSource = 'live';
    };

    test('the teeth stay for the end screen, twenty seconds by default', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 50), 124) });
        latch(el, 19 / 60);
        const html = await settle(el);
        assert.ok(html.includes('tooth-wrap'));
        assert.ok(html.includes('done-badge show'));
        assert.ok(!html.includes('daily-panel'));
    });

    test('then the day takes over, and its line still carries the session', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 50), 124) });
        latch(el, 21 / 60);
        const html = await settle(el);
        assert.ok(html.includes('daily-panel'));
        assert.equal((html.match(/done-badge show/g) || []).length, 1, 'only the banner under the day');
        assert.match(html, /done-badge show day ?"/, 'coloured while its evening lasts');
        assert.ok(!html.includes('done-dismiss'), 'nothing to put away by hand');
    });

    test('summary_duration sets the end screen', async (t) => {
        const { el } = await idleCard(t, {
            config: { idle_view: 'today', summary_duration: 300 },
            rows: mountain(at(17, 50), 124),
        });
        latch(el, 4);
        const html = await settle(el);
        assert.ok(html.includes('tooth-wrap'));
    });

    test('a tap on the banner puts the recap away', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 50), 124) });
        latch(el, 5 / 60);
        await settle(el);
        el._closeDailySession();
        const html = markup(el.render());
        assert.ok(html.includes('daily-panel'));
    });

    test('a record of the same session, dated anew, does not start the end screen over', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 50), 124) });
        latch(el, 25 / 60);
        assert.ok((await settle(el)).includes('daily-panel'));
        // The handle's record arrives and works the ending out a little later.
        el._completedAt = NOW.getTime() - 5000;
        const html = markup(el.render());
        assert.ok(html.includes('daily-panel'), 'still the day');
        assert.equal((html.match(/done-badge show/g) || []).length, 1, 'only the banner under the day');
    });

    test('put away stays put away when the record shifts the ending', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 50), 124) });
        latch(el, 5 / 60);
        await settle(el);
        el._closeDailySession();
        el._completedAt += 3000;
        const html = markup(el.render());
        assert.ok(html.includes('daily-panel'));
    });

    test('hold_duration belongs to the teeth view and leaves the day views alone', async (t) => {
        for (const hold of [0, 4]) {
            const { el } = await idleCard(t, {
                config: { idle_view: 'today', hold_duration: hold },
                rows: mountain(at(17, 20), 124),
            });
            latch(el, 1);
            const html = await settle(el);
            assert.ok(html.includes('daily-panel'), `hold_duration ${hold}`);
            t.mock.timers.reset();
        }
    });

    test('with the teeth, "until the next session" still holds', async (t) => {
        const { el } = await idleCard(t, {
            config: { idle_view: 'teeth', hold_duration: 0 },
            rows: mountain(at(17, 20), 124),
        });
        latch(el, 600);
        const html = await settle(el);
        assert.ok(html.includes('done-badge show'));
    });

    test('the latched session is counted once, not twice', async (t) => {
        // History and the watched ending describe the same session.
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 19), 124) });
        latch(el, 40);
        const html = await settle(el);
        assert.equal((html.match(/class="daily-slot[ "]/g) || []).length, 2, 'a morning and an evening');
        assert.equal((html.match(/<button class="daily-slot"/g) || []).length, 1, 'one session');
        assert.ok(html.includes('1 of 2'));
    });

    test('morning and evening: a session goes where it was brushed', async (t) => {
        // Brushed only in the evening: the morning has gone by unbrushed. The
        // recorder reaches back past it (first row at the window's start).
        const { el } = await idleCard(t, { config: { idle_view: 'today' },
            rows: [ws(0, new Date(2026, 10, 25).getTime() / 1000), ...mountain(at(17, 19), 124)] });
        const html = await settle(el);
        assert.match(html, /class="daily-slot missed"/);
        assert.ok(html.includes('not brushed'));
        assert.equal((html.match(/class="daily-part"/g) || []).length, 2, 'a sun and a moon');
    });

    test('a session brushed too hard is framed red', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 19), 124) });
        await settle(el);
        el._daily.sessions[0].pressureSeconds = 60;
        const html = markup(el.render());
        assert.equal((html.match(/class="daily-high "/g) || []).length, 1);
    });

    test('a little firm is framed faintly', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 19), 124) });
        await settle(el);
        el._daily.sessions[0].pressureSeconds = 30;
        const html = markup(el.render());
        assert.equal((html.match(/class="daily-high firm"/g) || []).length, 1);
        assert.ok(html.includes('brushed a little firmly'));
    });

    test('another daily goal keeps the rings in the order brushed', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today', daily_sessions: 3 },
            rows: mountain(at(17, 19), 124) });
        const html = await settle(el);
        assert.ok(!html.includes('daily-part'));
        assert.ok(html.includes('1 of 3'));
    });
});

describe('two runs a minute apart', () => {
    test('a tap picks the one tapped, not both', async (t) => {
        const { el } = await idleCard(t, {
            // Kept apart: folded, they would be one session.
            config: { idle_view: 'today', merge_touch_ups: false },
            rows: [...mountain(at(17, 30), 20), ...mountain(at(17, 31), 40)],
        });
        await settle(el);
        const [first, second] = el._dailySessionList();
        assert.ok(Math.abs(second.endedAt - first.endedAt) <= el.constructor.RECORD_CLOCK_SLACK_MS);
        el._pickSession(second);
        assert.equal(el._isPicked(second), true);
        assert.equal(el._isPicked(first), false);
    });
});

describe('opening a session from the daily view', () => {
    test('shows its teeth and verdict, then goes back by itself', async (t) => {
        const { el } = await idleCard(t, {
            config: { idle_view: 'today' },
            rows: [...mountain(at(7, 12), 64), ...mountain(at(17, 30), 124)],
        });
        await settle(el);
        const morning = el._dailySessionList()[0];
        el._openDailySession(morning);
        let html = markup(el.render());
        assert.ok(html.includes('tooth-wrap'));
        assert.ok(html.includes('done-badge show severe'), 'a 1:04 session stopped early, in red');
        assert.match(html, /done-age[^>]*>\(07:1\d\)/, 'this morning by its time, not "10 h ago"');
        assert.ok(!html.includes(' h ago'));
        // An older session is not the latched one: no dismiss on it.
        assert.ok(!html.includes('done-dismiss'));
        t.mock.timers.tick(31_000);
        html = markup(el.render());
        assert.ok(html.includes('daily-panel'));
    });

    test('brushing takes over at once', async (t) => {
        const { el, hass } = await idleCard(t, {
            config: { idle_view: 'today' },
            rows: mountain(at(7, 12), 130),
        });
        await settle(el);
        el._openDailySession(el._dailySessionList()[0]);
        hass.states['sensor.b_state'] = { ...hass.states['sensor.b_state'], state: 'run' };
        hass.states['sensor.b_time'] = { ...hass.states['sensor.b_time'], state: '5' };
        el.hass = { ...hass };
        el.render();
        assert.equal(el._dailyOpen, null);
    });
});

describe('the line before anybody brushed today', () => {
    test('names an older last session by its date, not as yesterday', async (t) => {
        const threeDaysAgo = new Date(2026, 10, 28, 21, 40, 0).getTime() / 1000;
        const { el } = await idleCard(t, { rows: mountain(threeDaysAgo, 124) });
        // Outside the query window: the record of it comes from the latch.
        el._completed = true;
        el._completedAt = threeDaysAgo * 1000;
        el._completedDuration = 124;
        el._completedTarget = 120;
        el._completedIsFull = true;
        const html = await settle(el);
        assert.ok(!html.includes('yesterday'));
        assert.ok(html.includes('Nov'));
    });
});

describe('the banner under the day views', () => {
    test('only shows a hand where a tap does something', async () => {
        const Card = await loadCard();
        const pointers = Card.styles.cssText.match(/[^{}]+\{[^}]*cursor:\s*pointer/g).join();
        assert.ok(!/\.done-badge\.show/.test(pointers));
        assert.match(pointers, /\.done-body\.tap/);
        assert.match(pointers, /\.done-open/);
    });

    test('the same banner as after brushing, for the newest session', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 30), 124) });
        const html = await settle(el);
        assert.ok(html.includes('Brushing complete!'));
        assert.ok(html.includes('2:04 · All zones finished'));
        assert.ok(!html.includes('done-dismiss'), 'nothing to put away');
    });

    test('too hard is named, with how much', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(17, 30), 124) });
        await settle(el);
        el._daily.sessions = el._daily.sessions.map((s) => ({ ...s, pressureSeconds: 62 }));
        let html = markup(el.render());
        assert.match(html, /<span class="done-high">too hard \(50 %\)/);
        // Between the steps, as the manufacturer's app: a little firm.
        el._daily.sessions = el._daily.sessions.map((s) => ({ ...s, pressureSeconds: 32 }));
        html = markup(el.render());
        assert.match(html, /<span class="done-high">a little firm \(26 %\)/);
    });
});

describe('paging the today view', () => {
    const y = (h, m) => new Date(2026, 10, 30, h, m, 0).getTime() / 1000;
    const rows = () => [ws(0, new Date(2026, 10, 25).getTime() / 1000),
        ...mountain(y(7, 10), 125), ...mountain(at(7, 20), 124)];

    test('back a day shows yesterday, with no halo and a way back', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: rows() });
        await settle(el);
        el._pageDay(-1);
        const html = markup(el.render());
        assert.ok(html.includes('Yesterday'));
        const rings = html.slice(html.indexOf('daily-rings'), html.indexOf('done-badge show day'));
        assert.ok(rings.includes('2:05'), "yesterday's morning");
        assert.ok(!rings.includes('2:04'), "not today's - the line below still names it");
        assert.ok(!html.includes('daily-halo'));
        assert.match(html, /aria-label="Next day"/);
    });

    test('goes back to today by itself', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: rows() });
        await settle(el);
        el._pageDay(-1);
        t.mock.timers.tick(31_000);
        const html = markup(el.render());
        assert.ok(html.includes('Today'));
        assert.ok(html.includes('2:04'));
    });

    test('pages back past the day before yesterday', async (t) => {
        // The day view loads the days its paging reaches, not only
        // yesterday and today.
        const d = (day, h, m) => new Date(2026, 10, day, h, m, 0).getTime() / 1000;
        const { el } = await idleCard(t, { config: { idle_view: 'today' },
            rows: [ws(0, d(20, 0, 0)), ...mountain(d(27, 7, 10), 133), ...mountain(at(7, 20), 124)] });
        await settle(el);
        for (let i = 0; i < 4; i++) el._pageDay(-1);
        const html = await settle(el);
        assert.ok(html.includes('27.11') || html.includes('11/27') || html.includes('Nov 27') || html.includes('27 Nov'),
            'the day paged to');
        const rings = html.slice(html.indexOf('daily-rings'), html.indexOf('done-badge show day'));
        assert.ok(rings.includes('2:13'), 'its session');
        assert.ok(!/\?disabled=true[^>]*aria-label="Previous day"/.test(html), 'and further back still');
    });

    test('stops where the data starts', async (t) => {
        // The recorder's first row is today's session: nothing older is known.
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: mountain(at(7, 20), 124) });
        const html = await settle(el);
        assert.match(html, /<button class="week-arrow"[^>]*\?disabled=true[^>]*aria-label="Previous day"/);
    });
});

describe('an older session opened from the day', () => {
    test('is dated, not counted in hours', async (t) => {
        const y = (h, m) => new Date(2026, 10, 30, h, m, 0).getTime() / 1000;
        const { el } = await idleCard(t, { config: { idle_view: 'today' },
            rows: [ws(0, new Date(2026, 10, 25).getTime() / 1000), ...mountain(y(7, 10), 125)] });
        await settle(el);
        el._pageDay(-1);
        markup(el.render());
        el._openDailySession(el._dailySessionList()[0]);
        const html = markup(el.render());
        assert.match(html, /done-age[^>]*>\(yesterday 07:10\)/);
    });
});

describe('picking a session in the day', () => {
    const rows = () => [...mountain(at(7, 12), 64), ...mountain(at(17, 30), 124)];

    test('a tap changes the banner and marks the ring, without opening it', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: rows() });
        await settle(el);
        const [morning] = el._dailySessionList();
        el._pickSession(morning);
        const html = markup(el.render());
        assert.ok(html.includes('daily-panel'), 'the day stays');
        assert.equal(el._dailyOpen, null);
        assert.ok(html.includes('Brushing stopped early'), 'the banner is the morning\'s');
        assert.ok(html.includes('1:04 · 2 of 4 zones finished'));
        assert.equal((html.match(/daily-slot picked/g) || []).length, 1, 'one ring marked');
        assert.ok(html.includes('done-open'), 'the arrow opens it');
    });

    test('a second tap, or half a minute, goes back to the newest', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: rows() });
        await settle(el);
        const [morning] = el._dailySessionList();
        el._pickSession(morning);
        el._pickSession(morning);
        let html = markup(el.render());
        assert.ok(!html.includes('picked'));
        assert.ok(html.includes('Brushing complete!'));
        el._pickSession(morning);
        t.mock.timers.tick(31_000);
        html = markup(el.render());
        assert.ok(!html.includes('picked'));
    });

    test('the arrow opens the picked session', async (t) => {
        const { el } = await idleCard(t, { config: { idle_view: 'today' }, rows: rows() });
        await settle(el);
        const [morning] = el._dailySessionList();
        el._pickSession(morning);
        el._openDailySession(morning);
        assert.ok(markup(el.render()).includes('tooth-wrap'));
    });
});

describe('an older session opened from the day', () => {
    test('shows its own zones, not those of the newest', async (t) => {
        // The handle's last session was complete; a 0:20 from the morning
        // opened over it showed the whole ring green.
        const { el } = await idleCard(t, {
            config: { idle_view: 'today' },
            rows: [...mountain(at(7, 12), 20), ...mountain(at(17, 30), 124)],
        });
        await settle(el);
        el._completed = true;
        el._completedAt = el._dailySessionList()[1].endedAt;
        el._completedDuration = 124;
        el._completedTarget = 120;
        el._completedIsFull = true;
        el._completedSource = 'live';
        const seen = [];
        const orig = el._getSectorData.bind(el);
        el._getSectorData = (...a) => { seen.push(a); return orig(...a); };
        el._openDailySession(el._dailySessionList()[0]);
        const html = markup(el.render());
        const [sector, , , done] = seen.at(-1);
        assert.notEqual(sector, 'success');
        assert.equal(done, 0, 'none of four zones in 20 seconds');
        assert.ok(html.includes('done-badge show severe'));
        el._openDailySession(el._dailySessionList()[1]);
        markup(el.render());
        assert.equal(seen.at(-1)[3] ?? 4, 4, 'the newest still full');
    });
});

describe('a short run after a complete session in the same place', () => {
    test('does not undo it, as in the week', async (t) => {
        const { el } = await idleCard(t, {
            config: { idle_view: 'today' },
            rows: [...mountain(at(16, 0), 130), ...mountain(at(17, 30), 20)],
        });
        const html = await settle(el);
        assert.ok(html.includes('daily-ring full'));
        assert.ok(!html.includes('daily-ring stopped'));
        assert.ok(!html.includes('0 complete'));
    });
});
