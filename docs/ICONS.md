# Icon & colour reference

Every state icon the card can show, with its trigger condition, MDI name and
colour. All colours use Home Assistant theme tokens, so the card adapts to
light, dark, and custom themes just like core cards. Battery, pressure, score
and brush head share one traffic-light palette (green `--success-color` · amber
`--warning-color` · red `--error-color` · gold `--amber-color`),
so the same tone always means the same thing. Intensity deliberately uses its
own non-alarming scale — a high intensity is a chosen setting, not a warning.
The head type stays neutral (theme text colour) for the same reason: it is
information, not a state.

Two readings are drawn rather than picked from MDI, because no icon set has
the resolution they need. Pressure is a four-bar staircase. Intensity is a
dial: a Laifen handle reports a level of 1–10, and 11–20 in the high-frequency
mode, where three speedometer variants could express almost none of it. The
needle carries the value; the ring behind it is the scale, held back enough
that the needle reads first but not so far that it disappears. Both drawn
readings look the same in the chip and in a corner marker, only at different
sizes, so where a reading is placed never changes what it looks like.

Also worth knowing: the screenshot has to be tall enough for the whole page.
Chrome captures exactly the window, so the height below grows with the
reference and a clipped last section means that number needs raising. The
quick check is whether the bottom strip of the PNG is nothing but background.
Erring high is free - a little background at the bottom costs nothing, a
missing section costs a reader the thing they came for.

All icons stay readable in the compact layout (card width ≤ 350 px, where chip
labels are hidden and values stack below their icons): the icon shape, colour,
and value remain legible at a glance.

Both this page and the generated overview are organised by **where on the card
an icon appears** — [header](#header), [chips and corner
markers](#chips-and-corner-markers), [done badge](#done-badge), [week and
today](#week-and-today) — because that
is the question a reader arrives with: they have seen something on their card
and want to know what it means. Grouping by reading instead would scatter the
header icons across the page and leave the badge looking like a chip,
which is exactly what it is not.

## Which integration provides what

Not every reading exists on every handle, and the card hides a chip whose
reading the device does not have rather than showing a placeholder. What is
listed here is what `findDeviceEntities` actually resolves, not what an
integration documents.

| Reading | oralb | oralb_live | philips_sonicare_ble | xiaomi_ble | laifen_ble | quip_ble | oclean_ble | gum |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Battery | ● | ● | ● | ● | ● | ● | ● + charging | ● estimated + charging |
| Battery time | — | ● | — | — | — | — | — | — |
| Pressure | ● | ● | ● | — | Wave Pro | — | — | ● |
| Intensity | — | — | ● | — | ● | — | — | — |
| Mode | ● | ● | ● settable | — | ● settable | — | ● last session | — |
| Score | — | — | — | ● | — | — | ● | — |
| Brush head | — | ● days left | ● sub-device | ● % left | — | — | ● days left | — |
| Head time | — | ● hours left | — | — | — | — | — | — |
| Head type | — | — | ● sub-device | — | — | — | — | — |
| Sector | reported | reported | derived | from time | from time | from time, recap only | rated by the brush, recap only; else from time | from time |
| ESP bridge as second badge | — | — | ● | — | — | — | — | — |
| MQTT gateway as second badge | — | — | ● | — | — | — | — | — |
| Charging station as second badge | — | ● | — | — | — | — | — | — |
| Display face | — | ● | — | — | — | — | — | — |
| Badge verdict | — | ● the face | ● card-formed | ● the score | — | ● card-formed | ● the score | ● card-formed |

Three entries are worth reading twice. Xiaomi reports the percentage **left**
on the brush head where every other integration reports wear, so the card
inverts it. Oral-B does neither: it counts a head **down**, in days and in
brushing hours, and reports no lifetime total behind either — so there is no
percentage to derive, and the head slot takes a second shape rather than a
made-up one. And a sector is only *reported* by the Oral-B integrations —
Sonicare derives it from elapsed time and the mode's visit sequence, while
Xiaomi, Laifen and Playbrush have none at all and the card spreads the routine over four
zones by time. A quip reports nothing while it runs, only the session once it
has ended, so it has no live reading at all; its zone times are orientation
buckets from an accelerometer rather than places in the mouth and are left
out, and its intensity is a setting from 1 to 4 that the dial would grade on
the wrong scale. An Oclean is the same kind of handle: the integration reads
each session on its next poll, so there is no live reading either; its raw
zone values mean different things on different models and are left out, but the
integration also rates them, and that rating is what the recap shows; its
pressure is an average of raw readings rather than time spent pressing too
hard, and it reports charging through a sensor of its own, which the battery
glyph shows.

![Icon overview](icon-overview.png)

An interactive HTML version is in
[icon-overview.html](icon-overview.html).

## Header

The round **toothbrush** at the left tells what the brush is doing: grey
(`--state-inactive-color`) while nobody brushes, `--primary-color` during a
session, `--error-color` while it is pressed too hard. The accent color - set as
`accent_color`, or read from the handle's light ring - does not replace it. It
tints the whole header, or draws a ring around the icon with
`accent_style: icon`.

The badge at its top right tells whether the brush is connected. It sits where
the tile card of Home Assistant shows its badge, but in a pale tint of its color
(18 %) with the icon in the full color, because it is a side note:

| Badge | Meaning |
| --- | --- |
| blue, Bluetooth | connected |
| blue, Bluetooth, with a faint ring leaving it | the brush is being connected (`view: tile`, `today` and `week`; the full card shows a screen of its own) |
| blue, arrows in a circle | connected, stored sessions are being read |
| blue, radio waves | in reach, not connected: the values come from the signals the brush sends out, or from a short visit to it |
| grey, Bluetooth crossed out | not connected - for most handles the normal state between sessions |

The radio waves are all that `oralb`, `xiaomi_ble`, `quip_ble` and `oclean_ble`
can show, for up to two minutes after the brush was last heard from: they never
hold a connection. An Oclean shows them as well while its session is awaited. `oralb_live` shows them in the mode **Charger/app
compatible**, and Bluetooth while it really is connected.

A second badge at the bottom right appears only where the brush is reached
through something else:

| Badge | Meaning |
| --- | --- |
| screen on a network line | the ESP bridge (`philips_sonicare_ble`) |
| router | the MQTT gateway (`philips_sonicare_ble`) |
| plug | the charging station of an Oral-B (`oralb_live`), once it reports a `charger_address` |

It is blue while the bridge or gateway is online, and grey and crossed out while
it is offline. That is not shown as a warning, because a bridge may well be
switched off for most of the day. A charging station is always blue. The tooltip
of each badge says the same in words, and whether live data is coming in.

The one-row tile (`view: tile`) shows the same badges on its icon. Only while the
verdict on the last session, a face or a star, stands in the icon's place do they
leave, so that it is not covered.

At the right is the way into the device page.

On `philips_sonicare_ble` a card with a `person` set adds a **brush head** at
the right. It is blue (`--primary-color`) while the head on the handle is that
person's and grey while it is not, so of several cards the one in use stands
out in every view. The handle reads a head when it is put on; asleep, the last
one read stands. It opens the list of that person's heads, where the same symbol
and colours mark the one on the handle, and carries a badge when there is something to do:

| Badge | Meaning |
| --- | --- |
| none | the card shows one person's sessions, nothing to do |
| **+** | there is a head nobody has been named for yet, on the handle or used in the last 30 days |
| **!** | the integration does not record the heads: switch the option on, or update it |

On other brushes a card with a `person` adds a **people symbol** instead, always
blue, once a time per person or a brushing order is set for the handle. It opens
what is set. It does not say who is brushing.

Where the integration can keep it (`oralb_live` with the `assign_session`
action), the line below the week and the day has a **person symbol** next to the
tooth. It opens the list to say whose session it was: blue on a round ground
while nobody is known, else in the secondary text colour. In the list the person
the session counts for has a check mark, with "by hand" or "estimated" beside
the name.

## Chips and corner markers

One reading each — battery, battery time, pressure, intensity, mode, score,
brush head, head time, head type. In the wide layout they sit in the tile row,
above the teeth or at the bottom, as icon + label + value. In the compact
layout, the label is hidden and the value stacks below the icon. Corner markers
on the tooth diagram display the same icon above its label and value.

The same icon serves both places, only the size changes, so where a reading is
placed never changes what it looks like. That is also why the two drawn
readings had to be drawn: a shape that has to survive being shrunk to a corner
marker cannot depend on a label beside it.

Battery time (`oralb_live` only) is the one reading whose icon never changes:
`mdi:battery-clock`, in the colour of the battery level. The estimate of
brushing time left has no maximum behind it, so a fill height would claim a
proportion the sensor does not report. The icon therefore indicates only that
the reading is available and reflects the battery tier, while the remaining
minutes appear in the value. While the integration marks the estimate as assumed
(after a restart, and while the brush sleeps between sessions) it turns grey:
the last known value, not a fresh one.

On a card with a `person`, brush head and head type are those of the person's
own head. While another head is on the handle they are drawn paler,
still in the colour of the wear, so a worn head shows either way.

## Done badge

The one exception to the chip grid. It holds a **verdict** on the session that
just finished, latched at its end and cleared at the next start — not a live
reading, which is why it is not a chip. There is a single slot for that
verdict, and exactly one of three things fills it, decided by the handle rather
than by a setting: no handle reports more than one.

**The Oral-B display face** (`FF0A`, exposed by `oralb_live` as
`sensor.*_smiley`). Between sessions the sensor reads `off`. During a session
the face is the handle's running assessment and climbs as the session goes on,
so only the value it settles on at the end is a verdict on the whole of it.
`session-state.js` holds that one as `completedFace`.

**The Xiaomi score**, same star and same tiers as the score chip. Xiaomi
reports a score only as the handle switches off (`obj0010` / `obj3003`), so it
describes the session that just ended — which is what the badge is for. The
Oclean score is the same kind of reading: it arrives with the session record.
`session-state.js` holds it as `completedScore`.

**The card's own reading of the session**, where the handle reports neither
but files a record of what it did — every Sonicare. Two things decide it, and
the second is optional:

| Session | Face | Tier |
| --- | --- | --- |
| ran its course, at most 10 % of it too hard | star eyes | `excellent` |
| ran its course, pressure unknown or a little firm (up to 40 %) | full smile | `good` |
| ran 50–90 % of its routine, **or** ran fully but more than 40 % too hard | neutral | `fair` |
| ran less than half its routine | sad | `poor` |

There are two pressure steps: up to 10 % great, up to 40 % good, above that
fair. `pressure_limit` moves the lower one; the week marks the same two steps
with an amber dot and an amber bar under the pill.

Measured against the routine **that session** was running, which the record
carries — measuring a three-minute session against whatever the handle is set
to now would judge the wrong routine.

The top tier is the one place the pressure figure is required. "Ran its course"
and "ran its course and was brushed gently" are different sessions, and only
that reading tells them apart, so a record without it reads one step below:
the best the data supports rather than the best there is. Everything under
`good` is decided on time alone, so a handle that cannot measure pressure at
all — a kids brush has no sensor — is still judged.

Hovering it says the card worked it out, because an opinion the card formed
must not read as something the handle reported.

All three are drawn at 32 px rather than the chips' 24 px — the star-eyes face
collapses into plain dots below that.

`show_verdict: false` empties the slot and keeps the banner. It is a plain
on/off rather than a choice between them, because on any given device there is
only ever one candidate: "show the face instead of the score" would be a
setting with nothing to switch.

The face's values:

| Value | Meaning | Icon | Colour |
| --- | --- | --- | --- |
| `special_11` | time **and** pressure fulfilled | `mdi:medal` | green `--success-color` |
| `special_10` | star eyes, full smile | card-own SVG | green `--success-color` |
| `special_6` | star eyes on an overtime run; after a Tongue Clean the full smile of `special_5` ⁽¹⁾ | card-own SVG | green `--success-color` |
| `special_5` | full smile, a completed run | `mdi:emoticon-happy-outline` | green `--success-color` |
| `special_4` | half smile | `mdi:emoticon-happy-outline` | green `--success-color` |
| `special_2`, `special_3` | the two neutral variants | `mdi:emoticon-neutral-outline` | amber `--warning-color` |
| `standard` | the frown, a session barely begun | `mdi:emoticon-sad-outline` | red `--error-color` |
| `special_9` | after a Tongue Clean: star eyes ⁽¹⁾; otherwise undecoded | card-own SVG | green `--success-color` |
| `special_7` … `special_9` | undecoded | `mdi:help-circle-outline` + raw value | muted `--disabled-text-color` |

⁽¹⁾ An iO 10 ended Tongue Clean runs of 22 to 29 s on `special_6` with an ordinary smile on its display, and a 30 s run on `special_9` with star eyes ([#29](https://github.com/mtheli/toothbrush-card/issues/29)). So a session whose record names the mode `tongue_clean` (or `tongue_cleaning`) shows the smile for `special_6` and the star eyes for `special_9`. This follows photographed observations rather than a decoding, uses no seconds, and applies only where the record carries the mode; a face the card only watched on the display keeps the general table, where `special_9` is undecoded.

Six notes on the table above:

**No gold in the face.** Gold belongs to the score, and a third accent colour
clashes with a badge that is already green (complete) or red (stopped early).
`special_11` and `special_10` therefore share green and are told apart by
shape, which carries at 32 px. The score does bring gold into the same slot,
but never alongside a face — one handle, one verdict.

**Only a numeric score fills the slot.** The chip can show a full gold star for
a value it cannot rank; the badge cannot, because the best possible star for an
unranked value would be a claim rather than a reading.

**A medal, not a podium or trophy.** `special_11` means a standard was met, not
a rank won — there is nobody to beat. A podium would also read as a bar chart
at this size, next to the progress bars directly above it.

**Undecoded values ask instead of judging.** Every MDI face has a mouth, and
every mouth is a verdict; a grey smile would claim a mildly positive result we
cannot back. So they render a question mark plus the raw sensor value, which
makes every installed card a reporter for
[#20](https://github.com/mtheli/toothbrush-card/issues/20). `standard` is
excluded from this: it is the handle's own name for a face, not a placeholder
like `special_N`.

**The values are an order, not a set of durations.** The face climbs within a
session and never steps back — one capture ran 0, 1, 2, 4, 5, 6 — but the same
value turns up at 70 s and at 81 s, and 70 s gives `special_2` on one handle
and `special_3` on the other, so the handle is weighing more than the clock.
The table above ranks them; it does not date them.

**The glyphs are MDI emoticons, not copies of the display.** The two
generations draw the same value differently, so tracing one would be wrong on
the other. Only the star-eyes face is card-drawn, because MDI has none.

`special_10` and `special_11` were identified by @hipp0o in that issue.
`special_2` … `special_6` were decoded in August 2026 from advertisement
captures photographed against the handle display, on an iO6 and an iO8 alike.
`standard` was decoded the same way in August 2026: sessions of 21–25 s on
both handles produced it with the display frowning, and it holds while the
display is lit and then goes to `off`, exactly as the other result faces do.
`special_7` … `special_9` are still open; `special_9` only outside Tongue Clean.

### Zones the brush rated

An Oclean rates the zones of its last session itself. The recap colours the
teeth and the bar under them by that rating instead of by the time, and names
what fell short:

| Colour | Rating |
| --- | --- |
| green `--success-color` | brushed |
| amber `--warning-color` | too short |
| grey, the track | not brushed |

A line through the teeth parts the outer from the inner side, and each of the
four segments of the bar has the outer side above the inner. An Oclean One
measures the quadrants only: whole teeth, with the seconds beside them. With
gaps the banner is at least amber, whatever the score, and a full session reads
"Brushed, with gaps".

While such a session is still to be read, a grey banner with the turning arrows
says that the brush is awake. It goes after six minutes at most.

## Week and today

What stands in place of the teeth while nobody brushes (`idle_view: week`, the
default, or `today`). Not icons in the MDI sense but marks, and they use the
same palette as everything above, so a colour means here what it means on a
chip: green done, red stopped early, amber pressure. Red means stopped early
and nothing else. Grey is never a verdict; it is the absence of one.

The week has a morning and an evening place per day. Each place is a pill,
filled as far as its session ran against the routine that session was running:

| Place | Drawn as | Colour |
| --- | --- | --- |
| complete | full pill | green `--success-color` at 20 % |
| stopped early | filled as far as it ran, the rest pale | red `--error-color`, rest at 20 % |
| not brushed | the empty track | `--disabled-color` at 55 % |
| still to come | dashed outline | secondary text, 70 % |
| no data that far back | dotted outline | secondary text, 50 % |
| not clear whose session it was (`person` only) | dashed outline with a **?** | secondary text |
| may still change hands (`person`, by order only) | dashed outline with its sign | green `--success-color`, stopped early red `--error-color` |

A complete pill carries a green ✓, one stopped early a red dash. The sign
says the same as the colour, for anybody who cannot tell red from green.

How hard it was brushed is a mark under the pill, so every pill keeps the
same size and nothing overlaps:

| Pressure | Mark |
| --- | --- |
| more than `pressure_limit` (10 %) of the session too hard | amber dot `--warning-color` |
| more than 40 % too hard | amber bar, most of the pill's width |
| at most the limit, or not measured | none |

Today's column (weekday, date, and both slots) is highlighted with a subtle
tint of `--primary-color`. A day with more sessions than its two places
shows `+N` beside its date.

The icons around the week:

| Icon | Meaning | Colour |
| --- | --- | --- |
| flame (`mdi:fire`) | the streak: how many days in a row both places were brushed, shown from `streak_min` days on | amber `--warning-color` |
| sun, moon (card-own SVG) | the morning and the evening places | secondary text |
| `mdi:information-outline` | opens the legend of the marks | secondary text |
| `mdi:tooth-outline` | in the banner: opens the session with its teeth | secondary text |
| `mdi:calendar-week-outline`, `mdi:calendar-today-outline` | in the same corner: back to the week or to today | secondary text |

The steps are the ones the [done badge](#done-badge) uses, so a week and the
verdict on its newest session never disagree. A handle without a pressure
sensor simply never gets a frame; there is no mark for "unknown", because a
mark there would read as a finding.

"Not brushed" and "no data" are different claims and are drawn apart on
purpose: the first says the brush was within reach and nothing happened, the
second that the card cannot know — older than the recorder keeps (10 days by
default), or before the brush's own record reaches.

The weekday and its date open the day with all its sessions, as rings.

`today` draws a ring per place instead: the arc is how far the session ran, in
the same green or red, and pressure is a thin or a thick amber circle
around the ring rather than a frame. The empty places follow the week: still
to come a dashed track, gone by unbrushed the empty track, no data a faint
dotted line.

A pill or ring that is tapped gets a soft grey ground (`rgba(127,127,127,.16)`)
and the banner below shows that session instead of the newest — a ground
rather than another frame, because frames already mean pressure. A second tap
or 30 seconds untouched returns it.

While a Sonicare hands over the record of the session that just ended, turning
arrows (`mdi:sync`, 13px, `--primary-color`) stand in the banner's second line,
where the pressure is about to be. The record done, they give way to it:
"pressure ok", or how hard it was. Driven by `fetching` on the session history
sensor (`philips_sonicare_ble` only).

The banner under both views carries two icons in its right corner: the
**tooth** opens the session it shows with its teeth, and the **calendar** in
the same place leads back to the week or the day. They swap rather than sit
side by side, so the corner always offers exactly the one way that leads
somewhere.

When the sessions come from the recorder rather than from the brush's own
record, a note under the week says "May be incomplete – only recorded while in
range": Home Assistant only saw what happened within Bluetooth reach.

## Regenerating

The overview is generated from `@mdi/js` and the card's own SVG paths:

```sh
node scripts/gen_icon_overview.mjs
chromium --headless --screenshot=docs/icon-overview.png \
  --window-size=1120,6400 --hide-scrollbars docs/icon-overview.html
```

The state conditions and palette in the script mirror the card logic in
`src/toothbrush-card.js` and must be kept in sync when that logic changes.
[RELEASING.md](RELEASING.md) makes that part of cutting a release: this page
and the overview travel with the icons they describe.
