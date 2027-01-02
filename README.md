# Toothbrush Card

[![Home Assistant Marketplace](https://img.shields.io/badge/Marketplace-listed-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![GitHub Release](https://img.shields.io/github/v/release/mtheli/toothbrush-card)](https://github.com/mtheli/toothbrush-card/releases)
[![License: MIT](https://img.shields.io/github/license/mtheli/toothbrush-card)](LICENSE)
[![nixpkgs](https://img.shields.io/badge/nixpkgs-packaged-5277C3?logo=nixos&logoColor=white)](https://search.nixos.org/packages?channel=unstable&query=toothbrush-card)

A **Custom Lovelace Card** for [Home Assistant](https://www.home-assistant.io/) designed to visualize **electric toothbrushes** via Bluetooth LE integrations.

<p align="center">
  <a href="https://www.home-assistant.io/integrations/oralb/"><img src="images/integrations/oralb.png" alt="Oral-B (oralb)" width="64"></a>&nbsp;&nbsp;
  <a href="https://github.com/thomasgregg/oralb-ha"><img src="images/integrations/oralb_live.png" alt="Oral-B Live (oralb_live)" width="64"></a>&nbsp;&nbsp;
  <a href="https://github.com/mtheli/philips_sonicare_ble"><img src="images/integrations/philips_sonicare_ble.png" alt="Philips Sonicare (philips_sonicare_ble)" width="64"></a>&nbsp;&nbsp;
  <a href="https://www.home-assistant.io/integrations/xiaomi_ble/"><img src="images/integrations/xiaomi_ble.png" alt="Xiaomi (xiaomi_ble)" width="64"></a>&nbsp;&nbsp;
  <a href="https://github.com/UrbanTechIO/Laifen"><img src="images/integrations/laifen_ble.png" alt="Laifen (laifen_ble)" width="64"></a>&nbsp;&nbsp;
  <a href="https://github.com/ciaran-png/ha-quip-ble"><img src="images/integrations/quip_ble.png" alt="quip (quip_ble)" width="64"></a>&nbsp;&nbsp;
  <a href="https://github.com/deniskie/ha-oclean-integration"><img src="images/integrations/oclean_ble.png" alt="Oclean (oclean_ble)" width="64"></a>&nbsp;&nbsp;
  <a href="https://github.com/scomans/playbrush-ha"><img src="images/integrations/gum.png" alt="GUM Playbrush (gum)" width="64"></a>
</p>

## Table of Contents

- [Toothbrush Integrations](#toothbrush-integrations)
- [Overview](#overview)
- [What the Symbols Mean](#what-the-symbols-mean)
- [Screenshots](#screenshots)
  - [All states of the tile](#all-states-of-the-tile)
- [One Card per Person](#one-card-per-person)
- [Supported Languages](#supported-languages)
- [Features](#features)
- [Community](#community)<!-- ha-marketplace:exclude-start -->
- [Installation](#installation)<!-- ha-marketplace:exclude-end -->
- [Configuration](#configuration)
  - [Device](#device)
  - [Header](#header)
  - [Visualization](#visualization)
  - [Sectors](#sectors)
  - [Layout](#layout)
  - [Session recap](#session-recap)
  - [Misc](#misc)
  - [YAML Example](#yaml-example)
- [Known Issues](#known-issues)
- [Development](#development)
- [Credits](#credits)

### Toothbrush Integrations

| Brand | Integration | Status |
| :--- | :--- | :---: |
| Oral-B | [`oralb`](https://www.home-assistant.io/integrations/oralb/) (built into HA Core) | ✅ |
| Oral-B | [`oralb_live`](https://github.com/thomasgregg/oralb-ha) (custom component) | ✅ |
| Philips Sonicare | [`philips_sonicare_ble`](https://github.com/mtheli/philips_sonicare_ble) (custom component) | ✅ |
| Xiaomi | [`xiaomi_ble`](https://www.home-assistant.io/integrations/xiaomi_ble/) (built into HA Core) | ✅ |
| Laifen | [`laifen_ble`](https://github.com/UrbanTechIO/Laifen) (custom component) | ✅ |
| quip | [`quip_ble`](https://github.com/ciaran-png/ha-quip-ble) (custom component) | ✅ |
| Oclean | [`oclean_ble`](https://github.com/deniskie/ha-oclean-integration) (custom component) | ✅ |
| GUM Playbrush | [`gum`](https://github.com/scomans/playbrush-ha) (custom component) | 🧪 |

✅ supported · 🧪 supported, not yet tested with a real brush

What the card can show depends on what each integration provides:

| | Oral-B<br>`oralb` | Oral-B<br>`oralb_live` ⁵ | Sonicare | Xiaomi | Laifen | quip ⁸ | Oclean ⁹ | Playbrush<br>`gum` ¹⁴ |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **While brushing** | | | | | | | | |
| Live timer | ✓ | ✓ | ✓ | ○ ¹ | ✓ | — | — | ○ ¹⁴ |
| Sectors | device-reported | device-reported | integration-derived ⁴ | time-based ¹ | time-based ² | time-based | time-based | time-based |
| Pressure | ✓ | ✓ | ✓ | — | ✓ ³ | — | — | ✓ ¹⁴ |
| Intensity | — | — | ✓ | — | ✓ | — | — | — |
| Mode | ✓ | ✓ | ✓ + select | — | ✓ + select | — | last session | — |
| **Sessions and history** | | | | | | | | |
| Week view from | recorder | stored sessions + recorder ⁵ | stored sessions | recorder | recorder | stored sessions | stored sessions | recorder |
| Catches up on sessions brushed out of range | — | — | ✓ | — | — | ✓ | ✓ | — |
| One card per person | by time or order ¹¹ | by time or order ¹¹ | by brush head ¹⁰, For Kids by time or order ¹¹ | by time or order ¹¹ | by time or order ¹¹ | by time or order ¹¹ | by time or order ¹¹ | by time or order ¹¹ |
| Score or face from the handle | — | ✓ face | — | ✓ score | — | — | ✓ score | — |
| **Brush and handle** | | | | | | | | |
| Battery | ✓ | ✓ + time left | ✓ | ✓ | ✓ | ✓ | ✓ + charging | ✓ estimated + charging |
| Brush head | — | days · brushing hours left ⁷ | wear · type · sessions, For Kids reset ¹³ | wear | — | — | days left · reset ¹² | — |
| Ring color | — | ✓ ⁶ | — | — | — | — | — | — |
| Connection | ✓ | ✓ | ✓ + ESP bridge / MQTT gateway | ✓ | ✓ | ✓ | ✓ | ✓ |

¹ the Xiaomi broadcast has no live timer/sectors — the card synthesizes a session timer with time-based zones, and reads the sessions from the recorded history of the Toothbrush sensor. A session whose end Home Assistant did not hear is left out, and another one within about a quarter of an hour can be missing too, or run together with it\
² aligned with the handle's 30s pacer when enabled; the routine length comes from the Brushing Duration sensor (Wave Pro; Wave with laifen_ble 3.0.5+), on older Wave releases from the number entity (3.0.3+)\
³ pressure warning, Wave Pro only (needs laifen_ble 3.0.2+)\
⁴ anatomical sectors provided by the integration's sector sensor, including revisit modes (e.g. White+); the card falls back to its own time-based calculation if the sensor is absent. Where the integration also publishes how the routine paces itself, the progress bar is divided into one segment per pacing step rather than per zone — a mode that revisits takes more steps than it has zones (Gum Health: ten over six), so a segment per zone would put every boundary in the wrong place\
⁵ mirrors the entities of the built-in `oralb`, so the card reads those identically. From 0.7.51 on it also hands over the sessions it kept since that update, which the week merges with the recorder; a session it did not see itself is not among them. Its smiley sensor is shown in the done badge as the handle's own verdict on the finished session ([icon reference](docs/ICONS.md#done-badge)); values that are not decoded yet display their raw name so they can be reported in [#20](https://github.com/mtheli/toothbrush-card/issues/20). Its battery time remaining can be placed as `battery_time` (see [Layout](#layout)): it is converted from the unit the sensor reports, hidden while the sensor is unknown or unavailable, and greyed while the integration marks it as assumed (after a restart, and while the brush sleeps between sessions), as the last known value\
⁶ `oralb_live` 0.7.22+ only — the color the handle's own light ring is set to; the card paints it as the accent when no accent color is configured (see [Header](#header))\
⁷ `oralb_live` only — the handle counts a brush head down rather than up, in days and in brushing hours, and reports no lifetime total behind either, so the card shows the remainder itself instead of deriving a wear percentage from it ([icon reference](docs/ICONS.md#chips-and-corner-markers))\
⁸ the quip Rev Smart reports a session only after it ends, so there is nothing live to show: the card shows the week and the last session, read from the handle's own record and only from there, so `device_recap: false` leaves it without a recap. The week needs a `quip_ble` release with the `get_sessions` service. Without one the week view keeps the teeth. The 20 seconds of `summary_duration` count from the moment the record arrives; `idle_view: teeth` keeps the recap longer. The zones of a recap are time-based, in step with the handle's own 30-second pulses; the integration's zone times are left out: they are orientation buckets from an accelerometer, not places in the mouth\
⁹ an Oclean handle hands over a session only after it ends, on the integration's next poll (every five minutes by default), so as with quip the card shows the last session and the week, and nothing live. The recap comes from the Last Session and Duration sensors (the duration is read in whatever unit Home Assistant shows it in), measured against the programme length the Duration sensor carries. The week comes from the `get_sessions` action of `oclean_ble` 1.8.1 or later (1.8.0 does not load on Home Assistant 2026.8 and later). It holds the sessions read since that update, up to 30 days, so right after the update the days before it stay empty. With an older release the week is read from the long-term statistics the integration writes for every session: each one is filed under the hour of its timestamp, so the week knows the hour rather than the minute, and of two sessions in the same hour only the one filed last remains. The Bluetooth icon lights for two minutes after each poll, and while the card waits for a session. It waits when the brush was heard again after a longer silence and has not been read since, which takes the integration's signal strength sensor; the 20 seconds of `summary_duration` count from the moment the session arrives. The zones of the last session are the brush's own rating: the outer and inner side of each quadrant with `oclean_ble` 1.9.0 or later, the seconds per quadrant of an Oclean One with 1.11.0 or later, a quadrant counting from 20 seconds. Older sessions, a session with touch-ups and models that rate no zones keep the time-based ones\
¹⁰ needs `philips_sonicare_ble` 0.43.0 or later with **Record the brush head of each session** switched on, and a brush head of their own for each person, with a chip the handle can read; a Sonicare for Kids reads no head and goes by time or order instead ([setup](docs/SEVERAL_PEOPLE.md#by-the-brush-head))\
¹¹ an estimate from the time of day or the order people brush in, set once per handle; needs Home Assistant 2025.12 or later ([setup](docs/SEVERAL_PEOPLE.md#by-time-or-by-order))\
¹² what is left of the three months [Oclean recommends](https://www.oclean.com/pages/warranty-support) for a brush head, counted from the last reset: a recommendation, not a measurement. The brush does not notice a new head by itself. Tap the reading (**▾**) and choose **New brush head**; the brush has to be in reach and answer. By default the reading sits beside the teeth, which the tooth symbol in the line of the last session opens; as a chip it is there in every view ([Layout](#layout))\
¹³ a Sonicare for Kids cannot read its head. The integration reckons the wear from the sessions since the head was changed, which needs `philips_sonicare_ble` 0.48.0 or later. Tap the reading (**▾**): until the day of the last change is known the card asks for it by itself (**Enter date**, or **Just changed**), later the reading offers **New brush head**, and the day can be tapped to correct it. The brush can be asleep
\
¹⁴ tested with an emulated brush only, so [reports](https://github.com/mtheli/toothbrush-card/issues) are welcome. The integration was written for the adult model PBAv3.4.0; other models, such as those for children, may not work with it yet. Two people need more than a minute between them: the integration adds up what follows sooner. There is no live timer: the card counts from the start the integration works out, and the zones go by the time. Of the pressure levels only "hard" counts as too hard, the thresholds come from a single brush. The position (left or right) is not shown: it is how the handle is turned, not where in the mouth it is. A session brushed out of range of Home Assistant is lost

📖 **[Property table](docs/INTEGRATION_PROPERTIES.md)**: everything each integration provides, and what the card does not use yet.

**Tested devices**

| | Brand | Models |
| :---: | :--- | :--- |
| <img src="images/integrations/oralb.png" alt="Oral-B" width="40"> | Oral-B | iO Series 6 · iO 7/8/9 (Type 3758) · iO 10 · Pro Series D601 |
| <img src="images/integrations/philips_sonicare_ble.png" alt="Philips Sonicare" width="40"> | Philips Sonicare | DiamondClean Prestige 9900 (HX999x) · DiamondClean Smart (HX992x, HX993x) · DiamondClean 9000 (HX991x) · ExpertClean 7300 (HX960x) · Series 7100 (HX742x) · Series 6500 (HX741x) · Sonicare for Kids (HX6340, HX6600) |
| <img src="images/integrations/xiaomi_ble.png" alt="Xiaomi" width="40"> | Xiaomi | T700<br>T500 uses the same integration and is expected to work — test reports welcome! |
| <img src="images/integrations/laifen_ble.png" alt="Laifen" width="40"> | Laifen | Wave · Wave Pro<br>Supported, but no report from a real handle yet — test reports welcome! |
| <img src="images/integrations/quip_ble.png" alt="quip" width="40"> | quip | Rev Smart (firmware 2.6.4.0) |
| <img src="images/integrations/oclean_ble.png" alt="Oclean" width="40"> | Oclean | Supported, but no report from a real handle yet — test reports welcome! |
| <img src="images/integrations/gum.png" alt="GUM Playbrush" width="40"> | GUM Playbrush | The integration was written for the adult model PBAv3.4.0<br>Supported, but no report from a real handle yet — test reports welcome! |

Want support for another brush? [Open an issue](https://github.com/mtheli/toothbrush-card/issues) — an integration with a live brushing state, or one that hands over the sessions the brush stored (a `get_sessions` service, as `philips_sonicare_ble` and `quip_ble` offer), is what the card needs.

## Overview

While brushing, while nobody brushes, and the compact view (`tooth_style: none`):

| Brushing | Last seven days | Compact |
| :---: | :---: | :---: |
| <a href="screenshots/SonicareBrushing.png"><img src="screenshots/SonicareBrushing.png" alt="Brushing" width="270"></a> | <a href="screenshots/WeekView.png"><img src="screenshots/WeekView.png" alt="The last seven days" width="270"></a> | <a href="screenshots/CompactRunning.png"><img src="screenshots/CompactRunning.png" alt="Compact while brushing" width="270"></a> |

Three smaller views of the same card, for a dashboard with less room or next to the full card: the [tile](#tile-one-row), a single row that opens into the full card, and [today](#today-todays-sessions-only) or the [week](#week-the-last-seven-days-only) on their own. Both are also part of the full card, see [the difference](#today-and-the-week-in-the-full-card-or-on-their-own):

| | At rest | Brushing |
| :---: | :---: | :---: |
| **Tile** | <a href="screenshots/Tile.png"><img src="screenshots/Tile.png" alt="The tile at rest" width="400"></a> | <a href="screenshots/TileBrushing.png"><img src="screenshots/TileBrushing.png" alt="The tile while brushing" width="400"></a> |
| **Today** | <a href="screenshots/TodayCard.png"><img src="screenshots/TodayCard.png" alt="The today card at rest" width="400"></a> | <a href="screenshots/TodayCardBrushing.png"><img src="screenshots/TodayCardBrushing.png" alt="The today card while brushing, with the ring of this morning filling up" width="400"></a> |
| **Week** | <a href="screenshots/WeekCard.png"><img src="screenshots/WeekCard.png" alt="The week card at rest" width="400"></a> | <a href="screenshots/WeekCardBrushing.png"><img src="screenshots/WeekCardBrushing.png" alt="The week card while brushing, with a brush in the place of this morning" width="400"></a> |

The full card, the compact one, the tile, today and the week each have an entry of their own in Home Assistant's card list, and all five are suggested when you pick an entity of the brush.

The tile also shows connecting, too much pressure, the result, charging, a low battery and a worn brush head: [all states of the tile](#all-states-of-the-tile). More pictures are under [Screenshots](#screenshots).

## What the Symbols Mean

**The connection**, as badges on the toothbrush icon

| | | | |
| :---: | :--- | :---: | :--- |
| <img src="docs/icons/bluetooth.svg" alt="blue Bluetooth badge" width="28"> | the brush is connected | <img src="docs/icons/bluetooth_off.svg" alt="grey crossed-out Bluetooth badge" width="28"> | not connected, normal between sessions |
| <img src="docs/icons/bluetooth_near.svg" alt="blue badge with radio waves" width="28"> | in reach, but not connected: the card shows what the brush sends out | | |
| <img src="docs/icons/bridge.svg" alt="blue badge with a screen on a network line" width="28"> | reached through the ESP bridge | <img src="docs/icons/gateway.svg" alt="blue badge with a router" width="28"> | reached through the MQTT gateway |
| <img src="docs/icons/bridge_off.svg" alt="grey crossed-out bridge badge" width="28"> | the bridge is offline; the gateway is crossed out the same way | <img src="docs/icons/charger.svg" alt="blue badge with a plug" width="28"> | Oral-B Live: reached through the charging station |

**The brush**

| | | | |
| :---: | :--- | :---: | :--- |
| <img src="docs/icons/pressure_ok.svg" alt="two green bars" width="28"> | pressure is right | <img src="docs/icons/pressure_high.svg" alt="four red bars" width="28"> | pressing too hard |
| <img src="docs/icons/head.svg" alt="brush head" width="20"> | wear of the brush head | <img src="docs/icons/head_person.svg" alt="blue brush head" width="28"> | with a `person`: their own head is on the handle |
| <img src="docs/icons/battery.svg" alt="battery" width="28"> | battery, green over amber to red | | |

**The week**, a morning and an evening place per day

| | | | |
| :---: | :--- | :---: | :--- |
| <img src="docs/icons/place_complete.svg" alt="full green pill" width="48"> | brushed to the end | <img src="docs/icons/place_stopped.svg" alt="red pill" width="48"> | stopped early |
| <img src="docs/icons/place_firm.svg" alt="pill with a dot" width="48"> | a little too firm | <img src="docs/icons/place_hard.svg" alt="pill with a bar" width="48"> | much too hard |
| <img src="docs/icons/place_missed.svg" alt="grey pill" width="48"> | not brushed | <img src="docs/icons/place_open.svg" alt="dashed pill" width="48"> | still to come |
| <img src="docs/icons/place_unknown.svg" alt="dashed pill with a question mark" width="48"> | with a `person`: not clear whose session it was | <img src="docs/icons/streak.svg" alt="flame" width="28"> | days in a row with morning and evening brushed |

**The finished session**

| | | | |
| :---: | :--- | :---: | :--- |
| <img src="docs/icons/face_excellent.svg" alt="star eyes" width="28"> | full routine, brushed gently | <img src="docs/icons/face_good.svg" alt="smile" width="28"> | full routine, a little firm or pressure unknown |
| <img src="docs/icons/face_fair.svg" alt="neutral face" width="28"> | not quite finished, or pressed too hard for long | <img src="docs/icons/face_poor.svg" alt="sad face" width="28"> | less than half the routine |
| <img src="docs/icons/score.svg" alt="star" width="28"> | Xiaomi and Oclean: a score of 85 or more | <img src="docs/icons/score_half.svg" alt="half star" width="28"> | a score from 60 to 84; below that an outline |

The card works the faces out from time and pressure; with `oralb_live` they are the ones the Oral-B handle showed itself. A Xiaomi or an Oclean reports a score instead, so its recap carries the star.

The same colour always means the same thing: green is fine, amber deserves a look, red is a warning or a session stopped early.

📖 **[Icon & colour reference](docs/ICONS.md)**: every icon the card can show, with its condition and colour.

## Screenshots

During a session — sectors fill in as you brush, and the pressure chip turns red when you press too hard:

| Brushing | Too much pressure | Compact |
| :---: | :---: | :---: |
| <a href="screenshots/Sonicare.png"><img src="screenshots/Sonicare.png" alt="Sonicare" width="270"></a> | <a href="screenshots/SonicarePressureHigh.png"><img src="screenshots/SonicarePressureHigh.png" alt="Pressure high" width="270"></a> | <a href="screenshots/Compact.png"><img src="screenshots/Compact.png" alt="Compact" width="270"></a> |

Connecting, syncing and charging — the card waits while the brush connects and while it hands over the sessions it stored, and shows the battery filling up while the brush charges:

| Connecting | Syncing | Charging |
| :---: | :---: | :---: |
| <a href="screenshots/StateConnecting.png"><img src="screenshots/StateConnecting.png" alt="Connecting" width="270"></a> | <a href="screenshots/SonicareSyncing.png"><img src="screenshots/SonicareSyncing.png" alt="Syncing the stored sessions" width="270"></a> | <a href="screenshots/SonicareCharging.png"><img src="screenshots/SonicareCharging.png" alt="Charging" width="270"></a> |

After a session — the [recap](#session-recap) banner, green for a full routine and red when brushing stopped early:

| Complete | Stopped early |
| :---: | :---: |
| <a href="screenshots/RecapComplete.png"><img src="screenshots/RecapComplete.png" alt="Recap after a complete session" width="270"></a> | <a href="screenshots/RecapAborted.png"><img src="screenshots/RecapAborted.png" alt="Recap after a session that stopped early" width="270"></a> |

An Oclean rates the zones itself, most models the outer and the inner side of the teeth apart. The recap then shows what was brushed too briefly or not at all, where for other brushes it goes by the time:

| Waiting for the session | Outer and inner sides | Oclean One |
| :---: | :---: | :---: |
| <a href="screenshots/OcleanWaiting.png"><img src="screenshots/OcleanWaiting.png" alt="The brush is awake and its session still to be read" width="270"></a> | <a href="screenshots/OcleanZones.png"><img src="screenshots/OcleanZones.png" alt="Recap with the zones an Oclean rated" width="270"></a> | <a href="screenshots/OcleanOne.png"><img src="screenshots/OcleanOne.png" alt="Recap with the seconds per quadrant of an Oclean One" width="270"></a> |

It also counts the days since its brush head was changed. The card shows what is left of the recommended three months, and sets the counter back when a new head is on. A session picked in the week shows the score the brush gave it:

| Days left of the brush head | A new brush head | Score of an older session |
| :---: | :---: | :---: |
| <a href="screenshots/OcleanHead.png"><img src="screenshots/OcleanHead.png" alt="The panel of the brush head with the days left" width="270"></a> | <a href="screenshots/OcleanHeadAsk.png"><img src="screenshots/OcleanHeadAsk.png" alt="The question before the counter is set back" width="270"></a> | <a href="screenshots/OcleanScore.png"><img src="screenshots/OcleanScore.png" alt="An older session of the week with its own score" width="270"></a> |

A Sonicare for Kids cannot read its brush head, so the card asks since when it is in use and shows its wear from then on:

| No date yet | With a date |
| :---: | :---: |
| <a href="screenshots/KidsHeadDate.png"><img src="screenshots/KidsHeadDate.png" alt="The card asks since when the brush head is in use" width="270"></a> | <a href="screenshots/KidsHead.png"><img src="screenshots/KidsHead.png" alt="Sessions left and the button for a new brush head" width="270"></a> |

While nobody brushes — a tap on a weekday of the [week](#while-nobody-brushes) shows all of its sessions, and `idle_view: today` draws today's sessions as rings:

| One day | Today |
| :---: | :---: |
| <a href="screenshots/DayDetail.png"><img src="screenshots/DayDetail.png" alt="All sessions of one day" width="270"></a> | <a href="screenshots/TodayView.png"><img src="screenshots/TodayView.png" alt="Today as rings" width="270"></a> |

### All states of the tile

The [tile](#tile-one-row) is one row that changes with the state of the brush. A tap expands it to the full card.

| At rest | Connecting |
| :---: | :---: |
| <a href="screenshots/Tile.png"><img src="screenshots/Tile.png" alt="The tile at rest" width="400"></a> | <a href="screenshots/TileConnecting.png"><img src="screenshots/TileConnecting.png" alt="The tile while the brush is being connected" width="400"></a> |
| **Brushing** | **Brushing too hard** |
| <a href="screenshots/TileBrushing.png"><img src="screenshots/TileBrushing.png" alt="The tile while brushing" width="400"></a> | <a href="screenshots/TilePressureHigh.png"><img src="screenshots/TilePressureHigh.png" alt="The tile while the brush is pressed too hard" width="400"></a> |
| **Just finished** | **Charging** |
| <a href="screenshots/TileDone.png"><img src="screenshots/TileDone.png" alt="The tile right after a session" width="400"></a> | <a href="screenshots/TileCharging.png"><img src="screenshots/TileCharging.png" alt="The tile while charging" width="400"></a> |
| **Battery almost empty** | **Brush head worn** |
| <a href="screenshots/TileBatteryLow.png"><img src="screenshots/TileBatteryLow.png" alt="The tile with a nearly empty battery" width="400"></a> | <a href="screenshots/TileHeadWorn.png"><img src="screenshots/TileHeadWorn.png" alt="The tile with a worn brush head" width="400"></a> |

### Themes and integrations

Theme — the card follows Home Assistant's light and dark theme, and the header takes the configured [`accent_color`](#header):

| Dark theme | Dark theme, week | Accent colour |
| :---: | :---: | :---: |
| <a href="screenshots/SonicareDark.png"><img src="screenshots/SonicareDark.png" alt="Dark theme while brushing" width="270"></a> | <a href="screenshots/WeekViewDark.png"><img src="screenshots/WeekViewDark.png" alt="The week in the dark theme" width="270"></a> | <a href="screenshots/ThemeAccentColor.png"><img src="screenshots/ThemeAccentColor.png" alt="Header in a configured accent colour" width="270"></a> |

With each [integration](#toothbrush-integrations) — the chips follow what the brush reports; a quip or an Oclean reports a session only after it ends, so it shows the week:

| Oral-B | Philips Sonicare | Xiaomi |
| :---: | :---: | :---: |
| <a href="screenshots/IntegrationOralB.png"><img src="screenshots/IntegrationOralB.png" alt="Oral-B iO while brushing" width="270"></a> | <a href="screenshots/IntegrationSonicare.png"><img src="screenshots/IntegrationSonicare.png" alt="Philips Sonicare while brushing" width="270"></a> | <a href="screenshots/IntegrationXiaomi.png"><img src="screenshots/IntegrationXiaomi.png" alt="Xiaomi T700 while brushing" width="270"></a> |

| Laifen | quip | Oclean |
| :---: | :---: | :---: |
| <a href="screenshots/IntegrationLaifen.png"><img src="screenshots/IntegrationLaifen.png" alt="Laifen Wave Pro while brushing" width="270"></a> | <a href="screenshots/IntegrationQuip.png"><img src="screenshots/IntegrationQuip.png" alt="quip Rev Smart" width="270"></a> | <a href="screenshots/IntegrationOclean.png"><img src="screenshots/IntegrationOclean.png" alt="Oclean X Pro Elite" width="270"></a> |

| GUM Playbrush |
| :---: |
| <a href="screenshots/IntegrationPlaybrush.png"><img src="screenshots/IntegrationPlaybrush.png" alt="GUM Playbrush while brushing" width="270"></a> |

On an Oral-B with `oralb_live` — the face in the recap is the one the handle showed on its own display, where for a Philips Sonicare or a quip the card works it out from time and pressure. The header takes the colour of the handle's light ring:

| Recap | Ring colour |
| :---: | :---: |
| <a href="screenshots/RecapOralB.png"><img src="screenshots/RecapOralB.png" alt="Recap on an Oral-B brush" width="270"></a> | <a href="screenshots/ThemeRingColor.png"><img src="screenshots/ThemeRingColor.png" alt="Header in the colour of the Oral-B light ring" width="270"></a> |

## One Card per Person

Two people, one handle? Give each of them a card of their own. The card tells the sessions apart by the brush head, so each shows that person's own week, average, streak and brush head wear:

| Alex | Sam | A new brush head |
| :---: | :---: | :---: |
| <a href="screenshots/PersonAlex.png"><img src="screenshots/PersonAlex.png" alt="The week of one person" width="270"></a> | <a href="screenshots/PersonSam.png"><img src="screenshots/PersonSam.png" alt="The week of another person on the same handle" width="270"></a> | <a href="screenshots/PersonNewHead.png"><img src="screenshots/PersonNewHead.png" alt="The list of brush heads with a new one to add" width="270"></a> |

Set `person` on each card and assign the brush heads right there: a **+** on the card points out a new one. Sessions already brushed with that head are sorted in as well.

This works with a Philips Sonicare whose brush heads carry a chip, and needs `philips_sonicare_ble` 0.43.0 or later.

On other brushes, such as an Oral-B or a Sonicare for Kids, the card can go by the time each of you brushes, or by the order you brush in: set it once in the card editor, under **Shared brush**. That is an estimate, and what it does not settle is marked **?**. Where the integration has the `assign_session` action, as Oral-B Live 0.11.0 and `philips_sonicare_ble` 0.46.0 do, you can [put a session right](docs/SEVERAL_PEOPLE.md#putting-a-session-right) on the card.

| Alex | Sam | Whose session was it? |
| :---: | :---: | :---: |
| <a href="screenshots/SharedBrushAlex.png"><img src="screenshots/SharedBrushAlex.png" alt="The week of the first person on a shared iO 9" width="270"></a> | <a href="screenshots/SharedBrushSam.png"><img src="screenshots/SharedBrushSam.png" alt="The week of the second person on the same handle" width="270"></a> | <a href="screenshots/SharedBrushChange.png"><img src="screenshots/SharedBrushChange.png" alt="The list to say whose session it was" width="270"></a> |

👥 **[Several people, one toothbrush](docs/SEVERAL_PEOPLE.md)**: how to set it up, and what happens to heads and sessions nobody is named for.

## Supported Languages

| Language | Code | Comment |
|----------|------|---------|
| English     | en | |
| Български   | bg | |
| Dansk       | da | |
| Deutsch     | de | |
| Ελληνικά    | el | |
| Español     | es | |
| Italiano    | it | |
| 日本語      | ja | |
| Nederlands  | nl | |
| Русский     | ru | |
| Slovenščina | sl | |
| 简体中文    | zh | |

The card automatically detects the language configured in your Home Assistant instance (per-user profile setting). A specific language can also be forced per card with the `language` YAML option. If your language is not yet supported, it falls back to English. Contributions for additional languages are welcome — just add a new JSON file in `src/locales/`.

---

## Features

### While brushing

- **Live tooth ring**<br>The teeth fill up zone by zone, in 4 or 6 sectors.
- **Zone tracking**<br>The zone comes from the brush (Oral-B), from the integration (Sonicare) or from the time (Xiaomi, Laifen, Playbrush). The order can be changed.
- **Progress bar**<br>One segment per zone, measured against the routine length of the brush where it reports one.
- **Pressure warning**<br>The card warns you in red while you press too hard, on brushes that report the pressure.

### After brushing

- **Session recap**<br>A banner says whether the session was complete or stopped early. It works on every browser and device.
- **Brushed zones**<br>An Oclean names the zones that were brushed too briefly or not at all, outer and inner sides apart.
- **Verdict**<br>The face of the Oral-B display, the score of the brush, or a rating by the card from duration and pressure ([icon reference](docs/ICONS.md#done-badge)).
- **The last seven days**<br>A morning and an evening place per day, with a mark for too much pressure. The arrows page further back.
- **Today's sessions**<br>A ring per session, instead of the week.
- **Sessions from the brush**<br>Philips Sonicare, quip and Oclean hand over their stored sessions, so days out of Bluetooth range fill in later. Otherwise the history of Home Assistant is used.

### Readings and status

- **Readings**<br>Battery, pressure, intensity, mode, score and brush head, each as a chip, as a corner marker or hidden.
- **Icons that change**<br>Their shape and color change with the value ([icon and color reference](docs/ICONS.md)).
- **Connection**<br>Badges on the toothbrush icon show whether the brush is connected, and through which bridge, gateway or charging station ([icon reference](docs/ICONS.md#header)).
- **Charging view**<br>A battery fills up while the brush charges and stays connected, up to a level you can set.

### Cards and look

- **Five cards**<br>The full card, a compact one for small wall panels, a [one-row tile](#tile-one-row) that expands to the full card with a tap, and [today or the week](#today-and-the-week-in-the-full-card-or-on-their-own) on their own.
- **One card per person**<br>Several people share one handle, and each sees only their own sessions. The brush head tells them apart ([Philips Sonicare](#one-card-per-person)).
- **Easy setup**<br>Pick the brush, and the card finds its entities. Everything common is set in the editor, without YAML.
- **Colors**<br>Teeth, zones and accent can be set. Without an accent color, the card takes the one of the light ring on the brush, if it reports it.
- **Fits your theme**<br>Follows light, dark and custom themes, and can be used with the keyboard and with reduced motion.
- **Fits your dashboard**<br>Adapts to narrow columns, and can be resized in a sections view.
- **Many languages**<br>Follows the language of Home Assistant ([supported languages](#supported-languages)).

## Community

### Videos

[<img src="https://img.youtube.com/vi/ROI91x2Swv8/maxresdefault.jpg" alt="Smartes Badezimmer? So hilft dir ein Shelly Wall Display beim Zähneputzen & Rasieren!" width="480">](https://www.youtube.com/watch?v=ROI91x2Swv8)

[Smartes Badezimmer? So hilft dir ein Shelly Wall Display beim Zähneputzen & Rasieren!](https://www.youtube.com/watch?v=ROI91x2Swv8) — Video by [@smartmatic](https://github.com/smartmatic) showing the card on a Shelly Wall Display alongside the Philips Shaver integration (German)

### Articles

[Oral-B Zahnbürste in Home Assistant mit Toothbrush Card](https://smart-live.net/oral-b-zahnbuerste-in-home-assistant-mit-toothbrush-card/) — step-by-step guide on smart-live.net for setting up the card with the built-in Oral-B integration (German)

### Blueprints and recipes

[Toothbrushing Notification System (Morning/Evening)](https://community.home-assistant.io/t/adhd-friendly-toothbrushing-notification-system-morning-evening/1017326) — a blueprint by [@CoatsyJnr](https://github.com/CoatsyJnr) that reminds you to brush morning and evening, at deliberately unpredictable times so the reminder does not fade into background noise. It triggers on the same live brushing state this card visualizes, so the two go well together: the blueprint reminds, the card shows what is going on. On the Sonicare side, any of the live sensors works: **Handle State**, **Activity**, **Brushing State** or the **Brushing** binary sensor.

[Oral-B: Kids' Brushing Check](https://selorahomes.com/recipes/bathroom/kids-brushing-check/) — a [Selora AI](https://github.com/SeloraHomes/ha-selora-ai) recipe that checks whether the kids brushed and installs this card to show the session.

### Other displays

[tessera-toothbrush](https://github.com/Heronimonimo/tessera-toothbrush) by [@Heronimonimo](https://github.com/Heronimonimo) brings the card's brushing ring to [Tessera](https://github.com/MaxGramser/homeassistant_espscreen) touch screens on ESP32 panels, for example a small display in the bathroom. It supports the same integrations as this card.

<!-- ha-marketplace:exclude-start -->
## Installation

### Marketplace (recommended)

This card is listed in the Home Assistant **Marketplace**. Click the button below, or go to **Settings → Marketplace** and search for "Toothbrush Card". After installing, refresh your dashboard.

[![Open in the Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mtheli&repository=toothbrush-card&category=plugin)

On Home Assistant before 2026.11, the button opens the repository in [HACS](https://hacs.xyz/docs/use/) instead.

<details>
<summary>Manual installation</summary>

1. Download `dist/toothbrush-card.js` from the [latest release](https://github.com/mtheli/toothbrush-card/releases)
2. Copy it to `/config/www/community/toothbrush-card/`
3. Add as a Lovelace resource:
```yaml
resources:
  - url: /local/community/toothbrush-card/toothbrush-card.js
    type: module
```

</details>

<details>
<summary>NixOS</summary>

The card is packaged in nixpkgs as `home-assistant-custom-lovelace-modules.toothbrush-card` (maintained by the nixpkgs community, so the version there can lag behind the latest release):

```nix
services.home-assistant.customLovelaceModules = [
  pkgs.home-assistant-custom-lovelace-modules.toothbrush-card
];
```

</details>
<!-- ha-marketplace:exclude-end -->

## Configuration

The card is configured via the UI — just add it and select your toothbrush device. The options below are grouped the same way as in the card editor.

### Device

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| device_id     | string   | —       | **(required)** Toothbrush device to use      |
| person        | string   | —       | Show only this person's sessions, e.g. `person.alex`, told apart by brush head on `philips_sonicare_ble`, by time or brushing order elsewhere and on a Sonicare for Kids (see [Several people, one toothbrush](docs/SEVERAL_PEOPLE.md)) |
| view          | `card` \| `tile` \| `today` \| `week` | `card` | `tile` shows the brush in a single row that opens into the full card, see [Tile](#tile-one-row); `today` shows today's sessions only, also while brushing, see [Today](#today-todays-sessions-only); `week` shows the last seven days only, also while brushing, see [Week](#week-the-last-seven-days-only) |

### Header

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| show_header   | boolean  | true    | `false` hides the whole card header (title, connection badge, menu) — useful for compact wall-panel dashboards |
| title         | string   | —       | Custom title (default: manufacturer)         |
| show_subtitle | boolean  | true    | Show device name as subtitle                 |
| accent_color  | string   | —       | Header color (hex, e.g. `#0085FF`). Left unset, the card follows the brush's own light-ring color where the device reports one (see below) |
| accent_style  | `header` \| `icon` | `header` | Where the accent color shows: `header` tints the whole header, `icon` draws a ring around the header icon |

Some handles carry a light ring whose color can be set on the device, and some
integrations read that color back — today that is `oralb_live` (0.7.22+) on
Oral-B iO handles. Where a color is reported, an accent color left unset follows
it: the card on the wall takes the color of the handle in the bathroom,
and a household with several brushes tells them apart without configuring
anything. Picking a color in the editor overrides it again; the Reset button
next to the swatches clears the choice and hands the accent back to the brush.
Where no color is reported — or while the sensor reads `unknown` or
`unavailable` — the card stays with its own default.

What an Oral-B handle stores is not a screen color but the drive level of the
three LEDs behind its ring, and they are not equally bright per unit of drive —
which is why the handle's own "white" reads as `#44CF63`. The card converts
before it paints, scaling each channel by what white says it is worth. The
factors come from white alone, and they put the handle's yellow at hue 60° and
its orange at hue 32°, exactly where those names belong; the values were read
off two handles by stepping through the colour menu one name at a time. Values
from an integration that reports an ordinary screen color are painted
unchanged.

**For integration authors:** the ring color is picked up through its
`translation_key` (`ring_color`) on the toothbrush device, and its state must be
a six-digit hex color with the leading `#` (`#0F5BCC`). Anything else is
ignored. The entity has to be enabled by default to be visible to the card at
all; `entity_category: diagnostic` is fine. Report what the device stores — the
card owns the conversion to a screen color, so a value corrected on the
integration side would be corrected twice.

### Visualization

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| tooth_style   | `teeth` \| `none` | `teeth` | `none` hides the tooth ring and shows a large standalone timer instead; the segmented progress bar still shows where you are |
| tooth_color   | string   | divider color | Idle tooth color (hex). Set this if the teeth are invisible against your theme background |
| active_color  | string   | theme primary color (tinted) | Color of the currently-brushing sector (hex) |
| done_color    | string   | theme primary color (`--success-color` once complete) | Color of completed sectors (hex) |
| progress_size | string   | `slim`  | Height of the progress bar: `slim` (4 px), `bold` (8 px) or `xl` (12 px) — the bigger sizes keep the bar readable from a distance on wall panels. |
| scale         | number   | `1.0`   | Scales the visual area — tooth ring, timer, zone, corner markers, and progress bar — between `0.8` and `2.0` for at-a-distance readability. Header and reading tiles keep their size. |

### Sectors

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| num_sectors   | 4 \| 6   | auto    | Override sector count. Auto-detected from the integration (Oral-B and Sonicare both expose it); manual override only needed as a fallback (e.g. unknown model or the diagnostic entity disabled) |
| sector_order  | string[] | —       | Custom sector order (drag & drop in UI)      |

### Layout

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| head_display  | string   | `remaining` | What the brush-head reading shows: `remaining` (% left), `used` (% worn), or `sessions` (estimated sessions left — needs the integration's Sessions Left sensor, falls back to `remaining` without it). |
| layout        | object   | —       | Place the readings (`battery`, `pressure`, `intensity`, `mode`, `score`, `brush_head`, `head_time`, `head_type`, `battery_time`) freely: up to four reading tiles in a row (`layout.chips`) and four corner markers (`layout.corners.top_left` … `bottom_right`). Each reading can be used once; omitting `layout` keeps the classic arrangement. Editable in the UI. |
| chips_position | `top` \| `bottom` | `top` | Where the row of reading tiles sits: above the teeth or at the bottom of the card |

In the editor, the position of the row is picked from two pictures, and the lists for the corner markers stand in the corners they fill:

<a href="screenshots/EditorLayout.png"><img src="screenshots/EditorLayout.png" alt="The layout section of the editor, with pictures for the position of the chips and a list in each corner" width="394"></a>

### While nobody brushes

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| idle_view     | string   | `week`  | What replaces the teeth while nobody brushes: `week` (the last seven days, a morning and an evening place per day, and a midday one with `daily_sessions: 3`), `today` (a ring per session today) or `teeth` (the teeth, with the recap banner below). Morning is 03:00–14:00, evening 14:00–03:00 — a session after midnight counts for the evening before. |
| summary_duration | number | 20     | With `week` or `today`: how long the finished session's teeth stay, in seconds, before the view takes over. The banner below then stays, for the newest session, in its colour. |
| pressure_limit | number  | 10      | (YAML only) The share of a session, in percent, brushed too hard above which it is marked — for the week's marks, the line and the recap's verdict alike. There are two steps: above this share a little firm (an amber dot under the pill), above 40 % too hard (an amber bar). |
| merge_touch_ups | boolean | true   | With `week` or `today`: a run that starts within 5 minutes after the previous one, in the same part of the day, counts as part of it — shown as `2:05 + 0:15` and judged by the total. `false` keeps every run a session of its own. Runs shorter than 10 seconds are never counted. |
| show_legend | boolean | true | With `week` or `today`: an ⓘ beside the heading opens a legend over the view, saying what the pills, rings and frames mean. `false` leaves the ⓘ out. Tapping a session explains it in the line below either way. |
| streak_min | number | 3 | (YAML only) With `week`: from how many days in a row with every place brushed the line under the heading shows the streak (🔥 12 days). `0` leaves it out. The card loads four weeks before the shown one for it; a streak that reaches back further is shown as "35+ days". |
| daily_sessions | number  | 2       | How many sessions a day count. `2` is a morning and an evening; `3` adds midday between them, in the week, today's rings, the tile and the streak. Another number (YAML only) draws that many rings for today in the order brushed and leaves the week at two places a day. Cards of a shared brush whose sessions are told apart by order need the same value, and the same midday hours. Where they are told apart by time, a person's times are still one for the morning and one for the evening: midday is due for whoever's time reaches into it, and two people cannot both have one of their own there. |
| midday_from | number | 11 | With `daily_sessions: 3`: the full hour midday begins and the morning ends, after 3. Hours that do not fit leave both at their defaults. |
| evening_from | number | 17 | With `daily_sessions: 3`: the full hour the evening begins and midday ends, up to 23. |
| show_charging | boolean | true    | While the brush charges and stays connected, a battery filling up takes the place of the teeth or the view, with the level under it, up to `charging_until`. A tap puts it away until the brush next starts charging. `false` leaves it out. |
| charging_until | number | 80      | Up to which battery level, in percent, the battery shows. Above it the teeth or the view stay, so a brush that is always put back on its charger does not hide them. `100` shows it until the brush is full, and then as fully charged. |

The week reads the sessions the brush itself keeps where the integration answers for them (`philips_sonicare_ble`'s and `quip_ble`'s `get_sessions`), so days out of Bluetooth range fill in once the brush is back. `oralb_live` answers too from v0.7.51b2, with the sessions it kept from that update on, merged with the recorder; every other brush is rebuilt from the recorder, which only knows what Home Assistant saw — the note under the week says so. A quip is the exception: its readings cannot be split into sessions, so without its integration's list it keeps the teeth. Places older than the data (the recorder keeps 10 days by default) are drawn as a faint dotted outline rather than grey: unknown, not missed. Both views page back with ‹ › - the week seven days, today a day at a time - and return by themselves after 30 seconds untouched. A session stopped early is red, a complete one carries a ✓ and one stopped early a dash, so the two do not tell apart by colour alone. A dot under a pill marks a session brushed a little firmly (over 10 %), a bar one brushed too hard (over 40 %). Today's column is framed, and the date stands under each weekday. While the current week is shown, the line under the heading adds how many days in a row both places were brushed, from `streak_min` days on. A tap on a weekday or its "+N" shows every session of that day, and ‹ › there page from day to day. Below both views stands the same banner as after brushing, for the newest session; a tap on a pill or a ring shows that session there instead (marked by a soft ground, back to the newest on a second tap or after 30 seconds), and the tooth in the banner opens it with its teeth; the calendar in its place leads back. While nobody brushes, the status line under them is left out unless it says something out of the ordinary (unavailable, connecting, transport mode).

### Session recap

With `idle_view: teeth`, after a session ends the card keeps showing it as a banner: green "Brushing complete!" for a (nearly) full routine, red "Brushing stopped early — x of y zones finished" for an aborted one; a session brushed too hard says so, with its share. The × on the banner dismisses it in the current browser until the next session.

Where the recap comes from, in that order: the handle's own record of its last session, if the integration exposes one (a Last Session sensor) — it is the device's own account, it survives a Home Assistant restart, and it covers a session brushed while Home Assistant was off; otherwise a rebuild from recorder history, which works on any browser or device; otherwise the session the card watched end. Hovering the banner title says which one it was.

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| hold_duration | number   | 0.5     | With `idle_view: teeth`: how long to keep showing the recap banner, in hours: `0.25`–`24`, or `0` = until the next brushing session starts. The week and today views use `summary_duration` instead. |
| hold_completed | boolean | true    | Whether the summary is shown at all: `false` turns the banner off, and with it everything below. |
| device_recap  | boolean  | true    | Use the handle's own record of the session, where the integration exposes one (a Last Session sensor). `false` ignores it and leaves the card with what it watched or can rebuild. |
| history_recap | boolean | true    | Rebuild the summary from recorder history when the card loads with nothing else to show (fresh browser or other device, sensor values already cleared by the brush). Uses one history query for the duration sensor, or for the brushing sensor of a Xiaomi or a Playbrush; `false` disables it. Independent of `device_recap`: turning the reconstruction off does not refuse the handle's own account of itself. |
| show_verdict  | boolean  | true    | Show the verdict on the badge — the Oral-B display face (`oralb_live`), read from the session record where it carries one and otherwise from the live display, or the Xiaomi score, whichever the device reports. On a handle that reports neither but records its own sessions, the card works one out instead, from how much of its routine the session ran and — where the record carries it — how much of it was brushed too hard; hovering that face says so. The best of the four faces needs the pressure figure: without it a full session reads one step below, since "ran its course" and "ran its course and was brushed gently" are different sessions and only that reading tells them apart. `false` keeps the banner and drops only the glyph. It is one switch rather than a choice because no handle offers more than one of them. |

**For integration authors:** a Last Session sensor is picked up through its
`translation_key` (`last_session`). Its **state is the time the session began** —
that is what handles stamp on their own records — with `duration_seconds` as an
attribute or as a second entity (`last_session_duration`); the card works the
ending out from the two. `target_duration_seconds`, `session_id`, `superseded`,
`time_source`, `display_face` and `source` are used where present — `source`
because a record read from the handle's own store (`retained_session`) and one
the integration added up itself both arrive through this reading, and the badge
says which of the two it is showing.

`display_face` is the verdict the handle's display showed when the session
ended, in the same values as a live face reading. It is worth filing: the
display sleeps about a minute later, so a dashboard opened after that — or one
loaded after a restart — has no other way to the result. The card reads a
missing attribute and an empty one differently, so please leave it empty rather
than filling it in: absent means the integration does not report faces at all,
and a face the card watched the display show still stands; empty means this
session was recorded and no verdict was captured for it, and nothing is put in
its place. A face that only arrives a moment after the record is picked up when
it does.

### Misc

| Option        | Type     | Default | Description                                  |
|---------------|----------|---------|----------------------------------------------|
| routine_length | number  | auto    | Override the routine length in seconds (YAML only). Normally read from the device; mainly for brushes without one (e.g. Xiaomi, default `120`) whose session timer is synthesized. Also the way out when a device *has* a routine-length reading but cannot fill it in: the card declines to judge a session against a guess, so the summary stays away until this is set. |
| language      | string   | auto    | Force the card language (YAML only): `en`, `bg`, `da`, `de`, `el`, `es`, `it`, `ja`, `nl`, `ru`, `sl` or `zh`. Defaults to your Home Assistant profile language. Useful for shared wall panels or trying out a translation without changing your profile. |

### YAML Example
```yaml
type: custom:toothbrush-card
device_id: 1234567890abcdef
title: My Toothbrush
show_subtitle: true
accent_color: "#0085FF"
tooth_color: "#d1d5db"
active_color: "#93c5fd"
done_color: "#bbf7d0"
```

### Compact example (small wall panels)

Two of these fit side by side on a 480×480 panel (e.g. NSPanel Pro) —
no header, no tooth ring, large timer, with battery and mode flanking
it:

```yaml
type: custom:toothbrush-card
device_id: 1234567890abcdef
show_header: false
tooth_style: none
layout:
  chips: []
  corners:
    bottom_left: battery
    bottom_right: mode
```

A screenshot of the compact view is in the [Overview](#overview) at the top.

### Tile (one row)

```yaml
type: custom:toothbrush-card
device_id: 1234567890abcdef
view: tile
```

One row of a sections view, half a section wide by default. While brushing it shows the zone, the time and the progress bar; right after, the verdict; otherwise how today stands. A nearly empty battery, a worn brush head or a brush not heard from for two days take the line instead. The badges on the icon show the [connection](#what-the-symbols-mean), as in the header of the full card; they step aside while the verdict is shown in place of the icon.

**Tap the tile to expand it to the full card**, with readings, week and everything else. The arrow at the top right, or a click anywhere else, folds it up again.

| Tile | After a tap |
| :---: | :---: |
| <a href="screenshots/Tile.png"><img src="screenshots/Tile.png" alt="The tile" width="400"></a> | <a href="screenshots/TileOpen.png"><img src="screenshots/TileOpen.png" alt="The tile expanded to the full card, with an arrow to fold it up" width="400"></a> |

The card needs room to grow: with a fixed number of rows (`grid_options`) a tap shows the entity's details instead.

What it shows while connecting, brushing, charging and so on: [all states of the tile](#all-states-of-the-tile).

### Today and the week: in the full card or on their own

You can see today's sessions and the last seven days in two ways:

| | In the full card | As a card of its own |
| --- | --- | --- |
| **How to get it** | `idle_view: week` (the default) or `idle_view: today` | `view: week` or `view: today`, or the entry in the card list |
| **While nobody brushes** | shown below the readings | shown alone, without readings |
| **While you brush** | the teeth take its place, and it comes back after the session | it stays, and shows the current session as it runs |
| **Good for** | one card for everything | a dashboard with little room, or next to a full card that keeps its teeth (`idle_view: teeth`) |

### Today (today's sessions only)

```yaml
type: custom:toothbrush-card
device_id: 1234567890abcdef
view: today
```

Today's sessions as rings, one for the morning and one for the evening (and one for midday with `daily_sessions: 3`), and they stay on screen: while the brush runs, the ring of now fills up towards the routine with the time in it, and the result takes its place as the session ends. A second time the same morning gets a ring of its own. The arrows page to earlier days, and any other `daily_sessions` sets that number of rings.

As with the week below, `show_header: false` leaves out the name, and options for teeth, sectors, readings and charging have no effect.

### Week (the last seven days only)

```yaml
type: custom:toothbrush-card
device_id: 1234567890abcdef
view: week
```

The week without readings and teeth, and it stays on screen: while the brush runs, a small brush moves in the place of this morning or evening, and the result takes its place as the session ends. A tap on a place shows that session, a tap on a weekday the whole day, as in the full card.

It goes well next to a full card that keeps its teeth (`idle_view: teeth`), in the section beside it or below, so that both are in view while brushing. `show_header: false` leaves out the name there.

Options for teeth, sectors, readings and charging have no effect on it; the editor leaves them out.

## Known Issues

Known problems and their workarounds are listed in [docs/KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md), such as six-sector Oral-B iO brushes on older Home Assistant versions, or an iO Sense charger that keeps the brush from Home Assistant.

## Development

```bash
git clone https://github.com/mtheli/toothbrush-card.git
cd toothbrush-card
npm install
npm run build
npm test
```

`npm test` replays a real captured brushing session through the built card and
checks what it renders, so it runs after `npm run build`. It needs no
dependencies beyond Node itself — see [`test/`](test/).

Contributing a BLE capture for a protocol issue? See [`scripts/oralb/`](scripts/oralb/).
Cutting a release? See [`docs/RELEASING.md`](docs/RELEASING.md).

## Credits

**Ideas**

- The tooth ring: the thread [Oral-B progress card](https://community.home-assistant.io/t/oral-b-progress-card/893969) by [@marcokreeft87](https://community.home-assistant.io/u/marcokreeft87) in the Home Assistant community
- The session rings in the day views: [oralb-toothbrush](https://github.com/iamdabe/iamdabe-home-assistant/tree/main/button-card-templates/oralb-toothbrush) by [@iamdabe](https://github.com/iamdabe)

**Design and code**

- [@fabioscarparo](https://github.com/fabioscarparo): the design in the style of Home Assistant's own cards
- [@ciaran-png](https://github.com/ciaran-png): support for the quip Rev Smart
- [@thomasgregg](https://github.com/thomasgregg): fixes, and the work on Oral-B Live together with this card
- [@deniskie](https://github.com/deniskie): the stored sessions of Oclean brushes
- [@rudizl](https://github.com/rudizl): a readable legend on transparent themes

**Translations:** [@rudizl](https://github.com/rudizl) (Bulgarian), [@shaoyou11](https://github.com/shaoyou11) (Chinese), [@BalooDK](https://github.com/BalooDK) (Danish, review), [@mhoogenbosch](https://github.com/mhoogenbosch) (Dutch), [@gchrisak](https://github.com/gchrisak) (Greek), [@antonio-pier](https://github.com/antonio-pier) (Italian, mode names), [@rogervokma-stack](https://github.com/rogervokma-stack) (Japanese), [@dengi76](https://github.com/dengi76) (Russian, review), [@JonyBCN](https://github.com/JonyBCN) (Spanish)

Thank you, and thanks to everyone who reported problems, sent captures of their brush or tested a beta!

## Disclaimer

This is an independent community project and is not affiliated with, endorsed by, or sponsored by Philips, Oral-B or quip. All product names, trademarks, and registered trademarks are property of their respective owners.

## License

MIT License — see [LICENSE](LICENSE)
