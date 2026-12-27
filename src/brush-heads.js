// Whose session it was, by the brush head on the handle.
//
// Several people can share a handle, each with a head of their own. The
// integration files the head's serial with every session and keeps, once for
// all cards, which Home Assistant person a head belongs to. A card with a
// `person` shows that person's sessions - and those nobody can be named for,
// marked as such, because one of them may be theirs.
//
// Plain data in and out, as in week-history.js.

/** Integrations that file the brush head with each session. */
const HEAD_INTEGRATIONS = new Set(['philips_sonicare_ble']);

// Their handles that read no brush head: every Sonicare for Kids. The older
// HX63xx, and the HX6600, which can also go by its Bluetooth name.
const HEADLESS_MODEL = /^(HX63|HX660|SONICARE4KIDS)/i;

/** Whether a device of the registry is a handle that cannot tell its heads apart. */
export function isHeadless(device) {
    return HEADLESS_MODEL.test(device?.model || '');
}

/** Whether the sessions of this handle say which brush head was on (`headless`: see findDeviceEntities). */
export function filesHeads(entityIds) {
    return HEAD_INTEGRATIONS.has(entityIds?.integration) && !entityIds.headless;
}

/** What a get_sessions response says about brush heads. */
export function headsFromService(response) {
    return {
        // false: switched off in the integration's options, or a version
        // that does not know the option yet.
        enabled: response?.fetches_brushheads === true,
        list: (Array.isArray(response?.brushheads) ? response.brushheads : [])
            .filter((h) => typeof h?.serial === 'string')
            .map((h) => ({
                serial: h.serial,
                person: h.person ?? null,
                not: Array.isArray(h.not_persons) ? h.not_persons : [],
                sessions: Number(h.sessions) || 0,
                lastUsed: Date.parse(h.last_used) || 0,
                // Its kind, and how used up it is in percent; null unknown.
                type: h.type ?? null,
                wear: Number.isFinite(h.wear) ? h.wear : null,
            })),
    };
}

/** The head the integration's select entity stands for, or null. */
export function headFromSelect(stateObj) {
    const a = stateObj?.attributes;
    if (typeof a?.brushhead_serial !== 'string' || !a.brushhead_serial) return null;
    return { serial: a.brushhead_serial, person: a.person ?? null,
        not: Array.isArray(a.not_persons) ? a.not_persons : [], sessions: 0, lastUsed: 0,
        type: null, wear: null };
}

/**
 * Every head known: those of the sessions, and the one on the handle, which
 * may not have a session yet. What the select says about it is newer than
 * the list, which is only loaded now and then.
 */
export function knownHeads(list, current) {
    const out = (list || []).map((h) => (h.serial === current?.serial
        ? { ...h, person: current.person, not: current.not,
            type: current.type ?? h.type, wear: current.wear ?? h.wear } : h));
    if (current && !out.some((h) => h.serial === current.serial)) out.unshift(current);
    return out;
}

/**
 * Whose a head is, seen from one person's card: 'mine', 'other', or 'open'
 * where nobody is known - no head was recognised, or it was not assigned
 * yet. One that was said not to be this person's is somebody else's.
 */
export function headOwner(serial, heads, person) {
    if (!serial) return 'open';
    const head = (heads || []).find((h) => h.serial === serial);
    if (!head) return 'open';
    if (head.person) return head.person === person ? 'mine' : 'other';
    return head.not.includes(person) ? 'other' : 'open';
}

/**
 * The head whose wear and kind one person's card shows: the one on the
 * handle if it is theirs, else the one they brushed with last, or null.
 */
export function ownHead(heads, person, current) {
    const mine = (heads || []).filter((h) => headOwner(h.serial, heads, person) === 'mine');
    return mine.find((h) => h.serial === current?.serial)
        || mine.sort((a, b) => b.lastUsed - a.lastUsed)[0] || null;
}

// A head nobody was named for asks for it this long after its last session.
const ASK_MS = 30 * 24 * 3600e3;

/**
 * Whether a head is worth asking about: on the handle or used lately. One
 * long thrown away, known from old sessions, only stands in the list.
 */
export function headAsks(head, current, now = Date.now()) {
    return head.serial === current?.serial || now - head.lastUsed < ASK_MS;
}

// A list of this many stands as it is, a longer one shows the first few.
const LIST_WHOLE = 4;
const LIST_FIRST = 3;

/** Heads in the order to list them: the one on the handle, then last used first. */
export function listedHeads(heads, current, all = false) {
    const on = (h) => (h.serial === current?.serial ? 1 : 0);
    const sorted = [...heads].sort((a, b) => on(b) - on(a) || b.lastUsed - a.lastUsed);
    return all || sorted.length <= LIST_WHOLE ? sorted : sorted.slice(0, LIST_FIRST);
}

/**
 * Whether two sessions may be one person's: the same head, or one that was
 * not asked for yet - which is no sign of another. That none was recognised
 * (null) is an answer, and so is that only one of them has an owner.
 */
export function sameHead(a, b) {
    if (!!a?.unsure !== !!b?.unsure) return false;
    return a?.head === undefined || b?.head === undefined || a.head === b.head;
}

/** The start of a serial: enough to tell a household's heads apart. */
export function shortSerial(serial) {
    const parts = String(serial).split(':');
    return parts.length > 4 ? `${parts.slice(0, 4).join(':')}…` : serial;
}

/** Why nobody can be named for a session, as a text key. */
export function unsureReason(session) {
    // Told apart by order instead (brush-order.js), which says it itself.
    if (session.why) return session.why;
    // Not asked for yet, which the next connection does, is not "none read".
    if (session.head === undefined) return 'head_pending';
    return session.head ? 'head_unassigned' : 'head_unread';
}

// From how many heads on their fetching is worth a line: after each session
// there is one, and that is over before anybody reads it.
const PENDING_MIN = 5;

/**
 * Heads still to fetch, from the history sensor's attributes: {done, total}
 * while they are, {waiting} while the brush sleeps, null for nothing to say.
 */
export function headsPending(attributes, connected) {
    const total = Number(attributes?.brushheads_total) || 0;
    if (total) {
        return total < PENDING_MIN ? null
            : { total, done: Math.min(total, Number(attributes.brushheads_done) || 0) };
    }
    const waiting = Number(attributes?.brushheads_waiting) || 0;
    // Connected, they are about to come or wait for the brushing to end.
    return connected || waiting < PENDING_MIN ? null : { waiting };
}

/** Changes when the sessions are worth asking for again on account of heads. */
export function headsMark(attributes) {
    const waiting = Number(attributes?.brushheads_waiting) || 0;
    // Every so often while hundreds are coming in, not with each few.
    return attributes?.brushheads_total ? `~${Math.ceil(waiting / 50)}`
        : `${attributes?.sessions_with_brushhead ?? ''}-${waiting}`;
}
