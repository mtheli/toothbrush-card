// One handle, several people. The brush cannot tell who holds it, so `people`
// says it by rule: each run of a morning or an evening goes to the first
// person whose `match` fits it, otherwise to the first person without one.
//   match: { order: 1, min_runs: 2, part: 'morning' | 'evening' }

import { foldTouchUps, sessionStart, slotOf } from './week-history.js';

/** A run shorter than this, soon after another, is a touch-up - not the next person. */
export const PERSON_RUN_S = 60;

const valid = (people) => (Array.isArray(people) ? people.filter((p) => p?.name) : []);

export function peopleNames(people) {
    return valid(people).map((p) => String(p.name));
}

/** The sessions, oldest first, each with `person` (a name, or null). */
export function attribute(sessions, people) {
    const list = valid(people);
    const sorted = [...(sessions || [])].sort((a, b) => a.endedAt - b.endedAt);
    const slots = sorted.map((s) => slotOf(sessionStart(s)));
    const keys = slots.map(({ day, part }) => `${day}|${part}`);
    const fits = (match, i) => {
        const order = keys.slice(0, i + 1).filter((k) => k === keys[i]).length;
        const runs = keys.filter((k) => k === keys[i]).length;
        return (match.order === undefined || Number(match.order) === order)
            && (match.min_runs === undefined || runs >= Number(match.min_runs))
            && (match.part === undefined || match.part === slots[i].part);
    };
    const rest = list.find((p) => !p.match);
    return sorted.map((s, i) => {
        const found = list.find((p) => p.match && fits(p.match, i)) || rest;
        return { ...s, person: found ? String(found.name) : null };
    });
}

/** One person's sessions. Touch-ups are folded first, so they do not count as a run. */
export function sessionsForPerson(sessions, people, name, merge) {
    const runs = merge ? foldTouchUps(sessions, undefined, PERSON_RUN_S) : sessions;
    return attribute(runs, people).filter((s) => s.person === name);
}
