// What the card makes of the entities oclean_ble publishes.
//
// An Oclean handle reports a session only after it ends, on the
// integration's next poll, so the card works from the record alone, as for
// quip: Last Session is the main entity, the duration is the last session's,
// nothing is live. Two things are new here: the duration arrives in minutes
// by default, and the week comes from get_sessions (v1.8.0 on) or, on older
// versions, from the long-term statistics the integration writes.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { resetStorage } from './helpers/dom-shim.mjs';
import { ocleanHass, DURATION_STATISTIC, MAC } from './helpers/oclean-integration.mjs';
import { findDeviceEntities, isMainStateEntity, durationSeconds, recordEndedAt }
    from '../src/toothbrush-card.js';
import { SESSION_SERVICES, SESSION_STATISTICS, sessionsFromStatistics, statisticSlug }
    from '../src/week-history.js';

const P = 'oclean_x_pro_elite';
const LAST = `sensor.${P}_last_session`;
const DUR = `sensor.${P}_duration`;
const iso = (ms) => new Date(ms).toISOString();
const settle = () => new Promise((r) => setTimeout(r, 20));
const HOUR = 3600000;
const statQueries = (asked) => asked.filter((m) => m.type === 'recorder/statistics_during_period');

async function card(hass, config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({ type: 'custom:toothbrush-card', device_id: 'dev1', ...config });
    el.hass = hass;
    return el;
}

describe('oclean_ble entity mapping', () => {
    test('Last Session is the main entity and the record', () => {
        const hass = ocleanHass();
        const ids = findDeviceEntities(hass, 'dev1');
        assert.equal(ids.integration, 'oclean_ble');
        assert.equal(ids.base_entity, LAST);
        assert.equal(ids.last_session, LAST);
        const main = Object.values(hass.entities).filter(isMainStateEntity)
            .map((e) => e.entity_id);
        assert.deepEqual(main, [LAST]);
    });

    test('the duration is the last session, even with zones and ratios seen first', () => {
        for (const order of ['registry', 'zones-first']) {
            const ids = findDeviceEntities(ocleanHass({ order }), 'dev1');
            assert.equal(ids.duration, DUR, order);
            assert.equal(ids.last_session_duration, DUR, order);
        }
    });

    test('score, battery, charging, last poll and address are picked up', () => {
        const ids = findDeviceEntities(ocleanHass(), 'dev1');
        assert.equal(ids.score, `sensor.${P}_score`);
        assert.equal(ids.battery, `sensor.${P}_battery`);
        assert.equal(ids.charging, `binary_sensor.${P}_charging`);
        assert.equal(ids.last_sync, `sensor.${P}_last_poll`);
        assert.equal(ids.mac_address, `sensor.${P}_mac_address`);
    });

    test('zones, raw pressure, mode and head counters are left unmapped', () => {
        const ids = findDeviceEntities(ocleanHass(), 'dev1');
        // Raw per-zone values whose meaning differs by model.
        assert.equal(ids.sector, null);
        assert.equal(ids.number_of_sectors, null);
        // An average of raw readings, not too-hard time.
        assert.equal(ids.pressure, null);
        assert.equal(ids.pressure_state, null);
        assert.equal(ids.intensity, null);
        // A programme name, not one of the card's modes.
        assert.equal(ids.mode, null);
        // Sessions and days since the reset, but no limit to wear against.
        assert.equal(ids.brushhead_wear, null);
        assert.equal(ids.brushhead_sessions, null);
    });
});

describe('durations in other units', () => {
    test('minutes, seconds and no unit', () => {
        assert.equal(durationSeconds({ state: '2.5', attributes: { unit_of_measurement: 'min' } }), 150);
        assert.equal(durationSeconds({ state: '150', attributes: { unit_of_measurement: 's' } }), 150);
        assert.equal(durationSeconds({ state: '131', attributes: {} }), 131);
        assert.equal(durationSeconds({ state: '0.05', attributes: { unit_of_measurement: 'h' } }), 180);
        assert.ok(Number.isNaN(durationSeconds({ state: 'unknown', attributes: {} })));
        assert.ok(Number.isNaN(durationSeconds(undefined)));
    });
});

describe('oclean_ble recap', () => {
    test('the stamp is read as the start, as for every other record', () => {
        const stamp = '2026-03-18T13:33:09Z';
        assert.equal(recordEndedAt(stamp, 120, 'oclean_ble'), Date.parse(stamp) + 120000);
        assert.equal(recordEndedAt(stamp, 120, 'quip_ble'), Date.parse(stamp) + 120000);
        assert.ok(Number.isNaN(recordEndedAt('unknown', 120, 'oclean_ble')));
    });

    test('the record becomes the recap, its duration read in seconds', async () => {
        resetStorage();
        const stamp = Date.now() - 10 * 60000;
        const el = await card(ocleanHass({ stamp: iso(stamp), duration: 150 }),
            { idle_view: 'teeth' });
        el.render(); el.render();
        assert.equal(el._wasActiveSession, false);
        assert.equal(el._completed, true);
        assert.equal(el._completedSource, 'device');
        assert.equal(el._completedDuration, 150);
        assert.equal(el._completedAt, stamp + 150000);
        assert.equal(el._completedIsFull, true);
    });

    test('an unrounded minute reading is the seconds it came from', async () => {
        resetStorage();
        const el = await card(ocleanHass({ duration: 131 }), { idle_view: 'teeth' });
        el.render(); el.render();
        assert.equal(el._completedDuration, 131);
    });

    test('the same in seconds where the user changed the unit', async () => {
        resetStorage();
        const el = await card(ocleanHass({ duration: 95, unit: 's' }), { idle_view: 'teeth' });
        el.render(); el.render();
        assert.equal(el._completedDuration, 95);
        assert.equal(el._completedIsFull, false);
    });
});

describe('oclean_ble charging', () => {
    async function icons(charging) {
        resetStorage();
        const el = await card(ocleanHass({ charging }), {});
        const html = markup(el.render());
        return {
            battery: /mdi:battery-charging/.test(html),
            transfer: /Live data over Bluetooth/.test(html),
        };
    }

    test('the charging sensor shows on the battery', async () => {
        assert.equal((await icons(true)).battery, true);
        assert.equal((await icons(false)).battery, false);
    });

    test('but does not claim a transfer on the Bluetooth badge', async () => {
        assert.equal((await icons(true)).transfer, false);
        // The badge is there to say so: the check above can fail.
        resetStorage();
        const el = await card(ocleanHass({ charging: true }), {});
        assert.match(markup(el.render()), /class="link-badge /);
    });
});

describe('oclean_ble sessions from long-term statistics', () => {
    test('get_sessions from v1.8.0, the statistic for older versions', () => {
        assert.equal(SESSION_SERVICES.oclean_ble, 'get_sessions');
        assert.equal(SESSION_STATISTICS.oclean_ble.duration(statisticSlug(MAC)), DURATION_STATISTIC);
    });

    test('with get_sessions the card asks the integration, by entity, not the statistic', async () => {
        resetStorage();
        const stamp = Date.now() - 10 * 60000;
        const hass = ocleanHass({ stamp: iso(stamp), duration: 150 });
        hass.services = { oclean_ble: { get_sessions: {} } };
        const asked = [];
        hass.callWS = async (msg) => {
            asked.push(msg);
            if (msg.type !== 'call_service') return {};
            return { response: { status: 'ok', sessions: [
                { started_at: iso(stamp - 24 * HOUR), duration: 128, duration_scheduled: 150,
                    routine_length: 150, score: 92 },
                { started_at: iso(stamp), duration: 150, duration_scheduled: 180, routine_length: 180 },
            ] } };
        };
        const el = await card(hass, {});
        el.render(); await settle(); el.render();
        const q = asked.find((m) => m.type === 'call_service');
        assert.equal(q?.domain, 'oclean_ble');
        assert.equal(q.service, 'get_sessions');
        assert.equal(q.return_response, true);
        assert.match(q.service_data.entity_id, /^sensor\.oclean_x_pro_elite_/);
        assert.equal(statQueries(asked).length, 0);
        assert.equal(el._daily.source, 'service');
        const list = el._dailySessionList();
        // Today's session is the record too: without a programme length on
        // the duration sensor it is measured against the default.
        assert.equal(list.filter((s) => s.endedAt > stamp).length, 1);
        // Yesterday's session comes from the list alone, with its programme length.
        const yesterday = list.find((s) => s.startedAt === stamp - 24 * HOUR);
        assert.equal(yesterday?.duration, 128);
        assert.equal(yesterday.target, 150);
    });

    test('the programme length on the duration sensor is the target of the last session', async () => {
        resetStorage();
        const stamp = Date.now() - 10 * 60000;
        const hass = ocleanHass({ stamp: iso(stamp), duration: 150 });
        hass.states[DUR].attributes = { ...hass.states[DUR].attributes, scheduled_duration_s: 180 };
        hass.services = { oclean_ble: { get_sessions: {} } };
        hass.callWS = async (msg) => (msg.type !== 'call_service' ? {} : { response: { status: 'ok', sessions: [
            { started_at: iso(stamp), duration: 150, duration_scheduled: 180, routine_length: 180 },
        ] } });
        const el = await card(hass, {});
        el.render(); await settle(); el.render();
        assert.equal(el._completedTarget, 180);
        const today = el._dailySessionList().filter((s) => s.endedAt > stamp);
        assert.equal(today.length, 1);
        assert.equal(today[0].target, 180);
        // 150 of 180 seconds: not a full session.
        assert.equal(el._completedIsFull, false);
    });

    test('addresses are spelt as the integration spells them', () => {
        assert.equal(statisticSlug('70:28:45:AB:CD:EF'), '70_28_45_ab_cd_ef');
        assert.equal(statisticSlug(' 70-28-45-ab-cd-ef '), '70_28_45_ab_cd_ef');
        assert.equal(statisticSlug('unknown'), null);
        assert.equal(statisticSlug(null), null);
    });

    test('one session per hour row, short runs dropped but counted', () => {
        const h = Date.parse('2026-12-12T06:00:00Z');
        const out = sessionsFromStatistics({ [DURATION_STATISTIC]: [
            { start: h, end: h + HOUR, state: 150, mean: 150 },
            { start: h + 13 * HOUR, end: h + 14 * HOUR, state: 6, mean: 6 },
            { start: iso(h + 14 * HOUR), end: iso(h + 15 * HOUR), state: 121, mean: 121 },
        ] }, DURATION_STATISTIC);
        assert.equal(out.length, 2);
        assert.deepEqual(out.map((s) => s.duration), [150, 121]);
        assert.equal(out[0].startedAt, h);
        assert.equal(out[0].endedAt, h + 150000);
        assert.equal(out[0].hourOnly, true);
        assert.equal(out[0].pressureSeconds, null);
        assert.deepEqual(out.answered, { count: 3, oldest: h });
    });

    test('the handle record gives its row the exact time back', () => {
        const h = Date.parse('2026-12-12T19:00:00Z');
        const exact = { stamp: h + 42 * 60000, duration: 150 };
        // As Home Assistant answers for a mean statistic: no state.
        const [s] = sessionsFromStatistics({ [DURATION_STATISTIC]: [
            { start: h, end: h + HOUR, mean: 150 },
        ] }, DURATION_STATISTIC, { exact });
        assert.equal(s.duration, 150);
        assert.equal(s.startedAt, exact.stamp);
        assert.equal(s.hourOnly, false);
        // An integration that stamps the end.
        const [u] = sessionsFromStatistics({ [DURATION_STATISTIC]: [
            { start: h, mean: 150 },
        ] }, DURATION_STATISTIC, { exact, stampedAt: 'end' });
        assert.equal(u.endedAt, exact.stamp);
        assert.equal(u.startedAt, exact.stamp - 150000);
        // A few seconds apart is still the record (a rounded reading).
        const [v] = sessionsFromStatistics({ [DURATION_STATISTIC]: [
            { start: h, mean: 147 },
        ] }, DURATION_STATISTIC, { exact });
        assert.equal(v.hourOnly, false);
        // Another duration in the same hour is another session.
        const [t] = sessionsFromStatistics({ [DURATION_STATISTIC]: [
            { start: h, mean: 60 },
        ] }, DURATION_STATISTIC, { exact });
        assert.equal(t.startedAt, h);
        assert.equal(t.hourOnly, true);
    });

    test('a short run filed after a session in the same hour leaves no session', () => {
        // One row per hour: the run filed last replaces the session, and a
        // run that short is not a session. What the README says.
        const h = Date.parse('2026-12-12T06:00:00Z');
        const out = sessionsFromStatistics({ [DURATION_STATISTIC]: [
            { start: h, mean: 8 },
        ] }, DURATION_STATISTIC);
        assert.equal(out.length, 0);
        assert.deepEqual(out.answered, { count: 1, oldest: h });
    });

    test('no list for the statistic is no answer', () => {
        assert.equal(sessionsFromStatistics({}, DURATION_STATISTIC), null);
        assert.equal(sessionsFromStatistics(null, DURATION_STATISTIC), null);
    });

    test('the card asks the recorder for the statistic named by the device', async () => {
        resetStorage();
        const now = Date.now();
        const stamp = now - 10 * 60000;
        const hass = ocleanHass({ stamp: iso(stamp), duration: 150 });
        const hour = Math.floor(stamp / HOUR) * HOUR;
        const asked = [];
        hass.callWS = async (msg) => {
            asked.push(msg);
            if (msg.type !== 'recorder/statistics_during_period') return {};
            return { [DURATION_STATISTIC]: [
                { start: hour - 24 * HOUR, end: hour - 23 * HOUR, mean: 130 },
                { start: hour, end: hour + HOUR, mean: 150 },
            ] };
        };
        const el = await card(hass, {});
        el.render(); await settle(); el.render();
        const q = asked.find((m) => m.type === 'recorder/statistics_during_period');
        assert.ok(q, 'statistics asked for');
        assert.deepEqual(q.statistic_ids, [DURATION_STATISTIC]);
        assert.equal(q.period, 'hour');
        // Never the recorder's state history: the duration never returns to 0.
        assert.equal(asked.some((m) => m.type === 'history/history_during_period'), false);
        const list = el._dailySessionList();
        assert.ok(list.length >= 1);
        // Today's session is the record, once, at its own time.
        const today = list.filter((s) => s.endedAt > hour);
        assert.equal(today.length, 1);
        assert.equal(today[0].endedAt, stamp + 150000);
    });

    test('without a device identifier the address sensor names it', async () => {
        resetStorage();
        const hass = ocleanHass();
        delete hass.devices.dev1.identifiers;
        const asked = [];
        hass.callWS = async (msg) => { asked.push(msg); return {}; };
        const el = await card(hass, {});
        el.render(); await settle();
        const q = asked.find((m) => m.type === 'recorder/statistics_during_period');
        assert.deepEqual(q?.statistic_ids, [DURATION_STATISTIC]);
    });

    test('a query that failed is asked again', async () => {
        resetStorage();
        const hass = ocleanHass();
        const asked = [];
        let fail = true;
        hass.callWS = async (msg) => {
            asked.push(msg);
            if (msg.type === 'recorder/statistics_during_period' && fail) throw new Error('connection lost');
            return {};
        };
        const el = await card(hass, {});
        el.render(); await settle(); el.render();
        assert.equal(statQueries(asked).length, 1);
        assert.ok(el._daily.retryAt > Date.now(), 'a retry is scheduled');
        fail = false;
        el._daily.retryAt = 0;
        el.render(); await settle(); el.render();
        assert.equal(statQueries(asked).length, 2);
        assert.equal(el._daily.state, 'done');
    });

    test('a new record loads the list again, also with the recap turned off', async () => {
        resetStorage();
        const stamp = Date.now() - 3 * HOUR;
        const hass = ocleanHass({ stamp: iso(stamp), duration: 150 });
        const asked = [];
        hass.callWS = async (msg) => { asked.push(msg); return {}; };
        const el = await card(hass, { device_recap: false });
        el.render(); await settle(); el.render();
        assert.equal(statQueries(asked).length, 1);
        // Unchanged: not asked again.
        el.render(); await settle(); el.render();
        assert.equal(statQueries(asked).length, 1);
        // The next poll brought a session.
        const last = `sensor.${P}_last_session`;
        hass.states[last] = { ...hass.states[last], state: iso(Date.now() - 5 * 60000) };
        el.hass = { ...hass };
        el.render(); await settle(); el.render();
        assert.equal(statQueries(asked).length, 2);
    });
});
