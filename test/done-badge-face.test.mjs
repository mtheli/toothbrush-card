// The Oral-B display face on its way into the done badge (issue #20).
//
// session-state.test.mjs proves the latch rule itself. This file proves the
// card wires it up: that the smiley sensor is found by its translation_key,
// that the face window is opened for the summary states the handle actually
// reports after a session, and that a device without the sensor is left
// exactly as it was.
//
// The registry is built inline, like xiaomi-render.test.mjs: there is no
// decoding to encode here, just three entities matched by translation_key.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { loadCard } from './helpers/replay.mjs';
import { markup } from './helpers/markup.mjs';
import { smileyTier, SMILEY_TIERS } from '../src/icons.js';
import { nextSessionState, initialSessionState } from '../src/session-state.js';

/**
 * An oralb_live registry and its states.
 *
 * `smiley` of null omits the sensor entirely - the handles that predate it,
 * and every other integration.
 */
function oralbHass({ status = 'idle', duration = '0', smiley = 'off', sector,
    lastSession, baseAttrs = {} } = {}) {
    const entity = (id, translation_key) => ({
        entity_id: id, device_id: 'dev1', platform: 'oralb_live', translation_key,
    });
    const entities = {
        'sensor.io_toothbrush_state': entity('sensor.io_toothbrush_state', 'toothbrush_state'),
        'sensor.io_brushing_time': entity('sensor.io_brushing_time', 'brushing_time'),
    };
    const states = {
        'sensor.io_toothbrush_state': { state: status, attributes: baseAttrs, last_changed: null },
        'sensor.io_brushing_time': { state: duration, attributes: {}, last_changed: null },
    };
    if (smiley !== null) {
        entities['sensor.io_smiley'] = entity('sensor.io_smiley', 'smiley');
        states['sensor.io_smiley'] = { state: smiley, attributes: {}, last_changed: null };
    }
    if (lastSession !== undefined) {
        entities['sensor.io_last_session'] = entity('sensor.io_last_session', 'last_session');
        states['sensor.io_last_session'] = {
            // A minute ago, so the recap is inside the default hold window
            // however long after this file was written the suite runs.
            state: lastSession.state
                ?? new Date(Date.now() - 194 * 1000).toISOString(),
            attributes: {
                duration_seconds: 134,
                source: 'direct_brush',
                ...lastSession.attributes,
            },
            last_changed: null,
        };
    }
    if (sector !== undefined) {
        entities['sensor.io_sector'] = entity('sensor.io_sector', 'sector');
        states['sensor.io_sector'] = {
            state: sector,
            attributes: {
                device_class: 'enum',
                options: ['no_sector', 'sector_1', 'sector_2', 'sector_3',
                    'sector_4', 'sector_5', 'sector_6'],
            },
            last_changed: null,
        };
    }
    return {
        language: 'en',
        locale: { language: 'en' },
        devices: { dev1: { id: 'dev1', name: 'Oral-B iO', manufacturer: 'Oral-B', config_entries: ['ce1'] } },
        entities,
        states,
        callWS: async () => ({}),
    };
}

async function oralbCard(config = {}) {
    const Card = await loadCard();
    const el = new Card();
    el.requestUpdate = () => {};
    el.setConfig({
        type: 'custom:toothbrush-card', device_id: 'dev1', history_recap: false, ...config,
    });
    return el;
}

/** Feed a sequence of readings through the card and return it. */
async function replay(readings, config = {}) {
    const el = await oralbCard(config);
    for (const reading of readings) {
        el.hass = oralbHass(reading);
        el.render();
    }
    return el;
}

describe('the badge tone against the face', () => {
    test('a friendly face does not paint an aborted session green', async () => {
        // The colour may only ever be harsher than what happened, never
        // kinder: what the badge says first is that the session was cut
        // short, and a smile on the handle does not change that.
        const el = await replay([
            { status: 'running', duration: '40', smiley: 'off' },
            { status: 'post_brushing_summary', duration: '40', smiley: 'special_5' },
        ]);
        const text = markup(el.render());
        assert.equal(el._completedFace, 'special_5', 'a real result face');
        // Stopped early is red, whatever the face.
        assert.match(text, /done-badge[^"]*severe/);
    });
});

describe('the face reaching the badge', () => {
    test('a face shown only in the summary state still lands', async () => {
        // The verdict is not on screen while the motor runs: the handle stops,
        // then switches to its summary state carrying the result. That state
        // is not "running", so it arrives after the recap has already latched.
        const el = await replay([
            { status: 'running', duration: '130', smiley: 'standard' },
            { status: 'post_brushing_summary', duration: '130', smiley: 'special_11' },
        ]);
        assert.equal(el._completed, true);
        assert.equal(el._completedFace, 'special_11');
    });

    test('session_summary opens the window too', async () => {
        const el = await replay([
            { status: 'running', duration: '130', smiley: 'standard' },
            { status: 'session_summary', duration: '130', smiley: 'special_10' },
        ]);
        assert.equal(el._completedFace, 'special_10');
    });

    test('an iO shows its face in plain idle, and that still lands', async () => {
        // Captured from the handle itself (2D64, 22.08.): the motor stops, the
        // state goes straight to `idle` - never to a summary state, which this
        // model does not use - and the face appears in that same reading. Only
        // `running` and the summary states used to open the window, so the one
        // face an iO ever shows was dropped in the render it arrived in.
        const el = await replay([
            { status: 'running', duration: '136', smiley: 'off' },
            { status: 'idle', duration: '140', smiley: 'special_5' },
        ]);
        assert.equal(el._completed, true);
        assert.equal(el._completedFace, 'special_5');
    });

    test('the face outlives the display going dark', async () => {
        // A minute later the handle wakes its menu and the display sleeps:
        // `off` must not take the verdict off the badge with it, or the recap
        // would lose its face while still on screen.
        const el = await replay([
            { status: 'running', duration: '136', smiley: 'off' },
            { status: 'idle', duration: '140', smiley: 'special_5' },
            { status: 'selection_menu', duration: '0', smiley: 'off' },
        ]);
        assert.equal(el._completedFace, 'special_5');
    });

    test('a fumble in idle is not given a face', async () => {
        // The window is open in `idle` now, so a face seen there must still
        // not turn a few seconds of buzzing into a verdict: the recap decides
        // that, and it declines below the floor.
        const el = await replay([
            { status: 'running', duration: '4', smiley: 'off' },
            { status: 'idle', duration: '4', smiley: 'special_5' },
        ]);
        assert.equal(el._completed, false, 'too short to be a session');
        assert.equal(el._completedFace, null);
    });

    test('a handle without the sensor leaves the badge alone', async () => {
        const el = await replay([
            { status: 'running', duration: '130', smiley: null },
            { status: 'idle', duration: '130', smiley: null },
        ]);
        assert.equal(el._completed, true, 'the recap itself is unaffected');
        assert.equal(el._completedFace, null);
    });

    test('a sleeping display is not a verdict', async () => {
        const el = await replay([
            { status: 'running', duration: '130', smiley: 'off' },
            { status: 'idle', duration: '130', smiley: 'off' },
        ]);
        assert.equal(el._completedFace, null);
    });

    test('the card still renders once a face is held', async () => {
        // Guards the badge markup: the face is drawn inside the recap, and a
        // template error there would only surface at render time.
        const el = await replay([
            { status: 'running', duration: '130', smiley: 'standard' },
            { status: 'post_brushing_summary', duration: '130', smiley: 'special_7' },
        ]);
        assert.doesNotThrow(() => el.render());
        assert.equal(el._completedFace, 'special_7');
    });
});

describe('switching the verdict off (show_verdict)', () => {
    const finished = [
        { status: 'running', duration: '130', smiley: 'standard' },
        { status: 'post_brushing_summary', duration: '130', smiley: 'special_11' },
    ];

    test('the face is drawn by default', async () => {
        const el = await replay(finished);
        assert.match(markup(el.render()), /done-smiley/,
            'the badge carries the verdict unless asked not to');
    });

    test('show_verdict: false leaves it out', async () => {
        const el = await replay(finished, { show_verdict: false });
        assert.doesNotMatch(markup(el.render()), /done-smiley/);
    });

    test('the recap itself stays', async () => {
        // Only the verdict glyph is configurable. Switching it off must not
        // take the finished session with it - the badge still says a session
        // ended, which is the part that is not a matter of taste.
        const el = await replay(finished, { show_verdict: false });
        assert.equal(el._completed, true);
        assert.equal(el._completedFace, 'special_11',
            'the latch keeps working, so switching the option back on needs no new session');
        assert.match(markup(el.render()), /done-badge/);
    });
});

describe('what a face value maps to', () => {
    test('the decoded result faces carry a tier', () => {
        assert.equal(smileyTier('special_11'), SMILEY_TIERS.perfect);
        assert.equal(smileyTier('special_10'), SMILEY_TIERS.excellent);
        assert.equal(smileyTier('special_5'), SMILEY_TIERS.good);
    });

    test('and so does the one that looks like a resting value', () => {
        // `standard` was read as the display's everyday face and dropped
        // before the latch. It is the bottom of the scale: measured on two
        // handles, it arrives in the second a short session ends and the
        // handle frowns, and an earlier capture shows the face climbing from
        // it with the brushing time.
        assert.equal(smileyTier('standard'), SMILEY_TIERS.poor);
        const next = nextSessionState(
            { ...initialSessionState(), wasActiveSession: true, peakDuration: 130 },
            {
                active: false, duration: 130, routineLength: 120, now: 1000,
                holdCompleted: true, faceWindow: true, displayFace: 'standard',
            },
        );
        assert.equal(next.state.completedFace, 'standard');
    });

    test('undecoded values ask instead of judging', () => {
        // The raw name travels with the tier so the badge can print it, which
        // is the whole point: a user can report what their handle showed.
        const tier = smileyTier('special_7');
        assert.equal(tier.code, 'special_7');
        assert.equal(tier.color, 'muted');
        assert.equal(tier.path, smileyTier('special_8').path,
            'every undecoded value uses the same question mark');
    });

    test('a value the integration has never reported still renders', () => {
        assert.equal(smileyTier('special_12').code, 'special_12');
    });

    test('nothing to show stays nothing', () => {
        assert.equal(smileyTier('off'), null);
        assert.equal(smileyTier(null), null);
        assert.equal(smileyTier(undefined), null);
    });

    test('no tier claims gold - that belongs to the score chip', () => {
        for (const [name, tier] of Object.entries(SMILEY_TIERS)) {
            assert.notEqual(tier.color, 'gold', `${name} must not use gold`);
        }
    });
});

describe('oralb_live sectors', () => {
    test('a repeated or lower reading is taken at face value, not advanced', async () => {
        // oralb_live decodes correctly on every release, so the pre-2026.8
        // workaround must never touch it: it would read a repeated or lower
        // sector after a reconnect as a wrap and advance past the real zone.
        const el = await oralbCard();
        const seen = [];
        const base = Object.getPrototypeOf(el)._getSectorData;
        el._getSectorData = function (sector, activeIndex, order, doneCount) {
            seen.push(activeIndex);
            return base.call(this, sector, activeIndex, order, doneCount);
        };
        for (const s of ['sector_2', 'sector_2', 'sector_1']) {
            el.hass = oralbHass({ status: 'running', duration: '45', sector: s });
            el.render();
        }
        assert.deepEqual(seen, [1, 1, 0], 'raw sectors rendered as-is');
    });
});

describe('the Bluetooth icon when the charger carries the data', () => {
    test('both icons tell the same story: brush -> charger -> home', async () => {
        // The handle's Bluetooth goes to the iO Sense, not to Home Assistant -
        // the same chain as brush -> ESP bridge, and the icons name it that
        // way: the BT icon points at the station, the station icon at us.
        const el = await replay([{
            status: 'charging',
            baseAttrs: { charger_address: 'AA:BB', data_source: 'charger_bridge' },
        }]);
        const text = markup(el.render());
        assert.match(text, /Live data over Bluetooth to the charging station/);
        assert.match(text, /Live data via the charging station/);
        assert.doesNotMatch(text, /Live data over Bluetooth</,
            'the HA-facing wording must not appear on the charger path');
    });
});

describe('the faces decoded from the August captures', () => {
    test('carry their tiers', () => {
        assert.equal(smileyTier('special_2'), SMILEY_TIERS.fair);
        assert.equal(smileyTier('special_3'), SMILEY_TIERS.fair,
            'the second neutral variant of the same tier');
        assert.equal(smileyTier('special_4'), SMILEY_TIERS.good);
        assert.equal(smileyTier('special_5'), SMILEY_TIERS.good);
        assert.equal(smileyTier('special_6'), SMILEY_TIERS.excellent,
            'the star-eyed face, same drawing the newest handles report as special_10');
    });

    test('special_6 after a Tongue Clean is an ordinary smile (#29)', () => {
        assert.equal(smileyTier('special_6', 'tongue_clean'), SMILEY_TIERS.good);
        assert.equal(smileyTier('special_6', 'tongue_cleaning'), SMILEY_TIERS.good,
            'the core integration names the mode tongue_cleaning');
        assert.equal(smileyTier('special_6', 'daily_clean'), SMILEY_TIERS.excellent);
        assert.equal(smileyTier('special_5', 'tongue_clean'), SMILEY_TIERS.good,
            'other faces keep their tier in that mode');
        assert.equal(smileyTier('special_7', 'tongue_clean').code, 'special_7',
            'and an undecoded one still asks to be reported');
    });

    test('special_9 after a Tongue Clean is the star eyes (#29)', () => {
        // An iO 10 at 30 s of Tongue Clean, photographed: star eyes.
        assert.equal(smileyTier('special_9', 'tongue_clean'), SMILEY_TIERS.excellent);
        assert.equal(smileyTier('special_9', 'tongue_cleaning'), SMILEY_TIERS.excellent);
        assert.equal(smileyTier('special_9', 'daily_clean').code, 'special_9',
            'in any other mode it stays undecoded');
        assert.equal(smileyTier('special_9').code, 'special_9',
            'and without a mode as well');
    });

    test('special_7 to 9 still ask to be reported', () => {
        for (const code of ['special_7', 'special_8', 'special_9']) {
            assert.equal(smileyTier(code).code, code, `${code} must stay undecoded`);
        }
    });
});

describe('the face the record remembers', () => {
    // The display is dark within about a minute of a session ending, and the
    // smiley sensor reads `off` again from then on. So a dashboard opened
    // afterwards, or one loaded after a restart, has no live face to latch -
    // which is why the integrations that keep a record of the session now
    // file the verdict alongside it (oralb-ha#18). The card had no way in
    // for that value, and every one of these sessions showed no verdict at
    // all or a computed stand-in.

    test('is used when the display has long gone dark', async () => {
        const el = await replay([{
            status: 'idle', duration: '0', smiley: 'off',
            lastSession: { attributes: { display_face: 'special_5' } },
        }]);
        assert.equal(el._completed, true);
        assert.equal(el._completedSource, 'device');
        assert.equal(el._completedFace, 'special_5',
            'the verdict the handle showed, read back from its record');
    });

    test('and reaches the badge as the handle\'s own verdict', async () => {
        const el = await replay([{
            status: 'idle', duration: '0', smiley: 'off',
            lastSession: { attributes: { display_face: 'special_11' } },
        }], { idle_view: 'teeth' });
        // Rendered twice: the record is adopted during the first render, so
        // the badge carries it from the second one onwards.
        el.render();
        const text = markup(el.render());
        assert.ok(text.includes(SMILEY_TIERS.perfect.path),
            'the medal glyph is drawn');
    });

    test('a record with no verdict of its own leaves the badge without one',
        async () => {
            // The integration files the field empty when the handle showed
            // nothing it could capture. That is a reading, and the card
            // neither invents a face for it nor keeps an older one.
            const el = await replay([{
                status: 'idle', duration: '0', smiley: 'off',
                lastSession: { attributes: { display_face: null } },
            }]);
            assert.equal(el._completed, true);
            assert.equal(el._completedFace, null);
        });

    test('a sleeping display and a placeholder are not faces', async () => {
        for (const face of ['off', 'unknown', 'unavailable']) {
            const el = await replay([{
                status: 'idle', duration: '0', smiley: 'off',
                lastSession: { attributes: { display_face: face } },
            }]);
            assert.equal(el._completedFace, null, `${face} is not a reading of a face`);
        }
    });

    test('but standard is - it is the bottom of the scale', async () => {
        // Measured on both handles: `standard` appears in the second a
        // session ends and the display frowns. It reads like a resting value
        // and was taken for one; it is the frown of a session barely begun.
        const el = await replay([{
            status: 'idle', duration: '0', smiley: 'off',
            lastSession: { attributes: { display_face: 'standard' } },
        }], { idle_view: 'teeth' });
        assert.equal(el._completedFace, 'standard');
        el.render();
        const text = markup(el.render());
        assert.ok(text.includes(SMILEY_TIERS.poor.path),
            'and it is drawn as the frown it is, not as a question mark');
    });

    test('the live display reports it the same way', async () => {
        // The other end of the same rule: one face, one meaning, whichever
        // reading carries it.
        const el = await replay([
            { status: 'running', duration: '25', smiley: 'off' },
            { status: 'idle', duration: '25', smiley: 'standard' },
        ]);
        assert.equal(el._completed, true);
        assert.equal(el._completedFace, 'standard');
    });

    test('a face filed after the record it belongs to still lands', async () => {
        // The handle is switched off before it shows its verdict, so the
        // integration writes the session down first and fills the face in
        // over the seconds that follow. The record is otherwise unchanged by
        // then, and the card used to have nothing left to notice.
        const started = new Date(Date.now() - 194 * 1000).toISOString();
        const el = await oralbCard();
        el.hass = oralbHass({
            lastSession: { state: started, attributes: { display_face: null } },
        });
        el.render();
        assert.equal(el._completedFace, null, 'nothing to show yet');
        el.hass = oralbHass({
            lastSession: { state: started, attributes: { display_face: 'special_3' } },
        });
        el.render();
        assert.equal(el._completedFace, 'special_3');
    });
});
