# What each integration provides, and what the card uses

Every property the supported integrations offer, set against what the card
reads. The table in the [README](../README.md#toothbrush-integrations) tells a
user what to expect; this one is for deciding what to build next, and for
seeing at a glance what is left out on purpose.

- **X**: provided, and the card uses it
- **O**: provided, but the card does not use it
- **–**: not provided

Read from the source of each integration, not tested on every handle. Some
properties exist on certain models only.

## Versions compared

Last checked: 2027-01-01, toothbrush-card 0.53.0

| Integration | Version |
|---|---|
| [`oralb`](https://github.com/home-assistant/core/tree/dev/homeassistant/components/oralb) | Home Assistant Core, `dev` on that day |
| [`oralb_live`](https://github.com/thomasgregg/oralb-ha) | 0.11.0 |
| [`philips_sonicare_ble`](https://github.com/mtheli/philips_sonicare_ble) | 0.48.0 |
| [`xiaomi_ble`](https://github.com/home-assistant/core/tree/dev/homeassistant/components/xiaomi_ble) | Home Assistant Core, `dev` on that day |
| [`laifen_ble`](https://github.com/UrbanTechIO/Laifen) | 3.0.6 |
| [`quip_ble`](https://github.com/ciaran-png/ha-quip-ble) | 0.4.1 |
| [`oclean_ble`](https://github.com/deniskie/ha-oclean-integration) | 1.11.0 |
| [`gum`](https://github.com/scomans/playbrush-ha) | 0.1.1 |

## While brushing

| Property | `oralb` | `oralb_live` | Sonicare | Xiaomi | Laifen | quip | Oclean | Playbrush |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| State, brushing or not | X | X | X | X | X | – | – | X |
| Elapsed time | X | X | X | – | X | – | – | – ¹¹ |
| Target duration | – | X | X | – | X | X | X | – |
| Sector and number of sectors ¹ | X | X | X | – | – | – | – | – |
| Sector timer | O | O | – | – | – | – | – | – |
| 30-second reminder | – | – | – | – | X | – | – | – |
| Pressure or pressure warning | X | X | X | – | X | – | – | X |
| Mode | X | X | X | – | X | – | X | – |
| Choosing the mode or program | – | – | X | – | X | – | O | – |
| Intensity | – | – | X | – | X | O ² | – | – |
| Setting the intensity | – | – | O | – | O | – | – | – |
| Oscillation range and speed | – | – | – | – | O | – | – | – |
| Motor angle, drive target | – | O | – | – | – | – | – | – |

## After brushing

| Property | `oralb` | `oralb_live` | Sonicare | Xiaomi | Laifen | quip | Oclean | Playbrush |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Last session and its duration | – | X | X | – | – | X | X | X |
| Stored sessions (`get_sessions`) | – | X | X | – | – | X | X | – |
| Seconds pressed too hard | – | X | X | – | – | O ³ | – | – |
| Average or maximum pressure | – | O | – | – | – | – | O | – |
| Score or face of the last session | – | X | – | X | – | – | X | – |
| Score of each older session | – | – | – | – | – | – | X | – |
| Measured zones | – | – | – | – | – | O ⁴ | X ⁵ | – |
| Pacer sectors reached ¹ | – | O | – | – | – | – | – | – |
| Coverage pictures | – | – | – | – | – | – | O | – |
| Sessions today ⁶ | – | O | – | – | – | O | – | – |
| Streak ⁶ | – | – | – | – | – | O | – | – |
| Counters (sessions, motor) | – | – | O | O | – | O | O | – |

## Brush head

| Property | `oralb` | `oralb_live` | Sonicare | Xiaomi | Laifen | quip | Oclean | Playbrush |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Wear or time left | – | X | X | X | – | – | X ⁹ | – |
| Setting the counter back | – | – | X ¹⁰ | – | – | – | X | – |
| Age, usage, limit | – | – | O | – | – | – | O | – |
| Type, serial number, person | – | – | X | – | – | – | – | – |
| Counterfeit warning | – | – | O | – | – | – | – | – |
| Production date, NFC data | – | – | O | – | – | – | – | – |

## Handle

| Property | `oralb` | `oralb_live` | Sonicare | Xiaomi | Laifen | quip | Oclean | Playbrush |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Battery | X | X | X | X | X | X | X | X |
| Brushing time left on the charge | – | X | – | – | – | – | – | – |
| Charging | X | X | X | – | – | – | X | X |
| Battery voltage | – | O | – | – | – | – | O | O |
| Battery current and temperature | – | O | – | – | – | – | – | – |
| Handle temperature | – | – | O | – | – | – | – | – |
| Ring color | – | X | – | – | – | – | – | – |
| Connection or last contact ⁷ | – | X | X | – | X | X | X | X |
| Signal strength | O | O | O | O | – | – | X ⁸ | – |
| Charging station paired | – | X | – | – | – | – | – | – |
| Charging station Wi-Fi, clock, light | – | O | – | – | – | – | – | – |
| Switches for handle settings | – | – | O | – | O | – | O | – |
| Firmware version | – | O | O | – | – | – | O | – |

## Notes

¹ A sector says whose turn it is by the clock, not where the brush is. Oral-B
counts them on the handle, Sonicare has the integration work them out from the
elapsed time. They must not be drawn as measured zones.

² A setting from 1 to 4. The dial grades on Laifen's scale of 1 to 10, so the
value would read wrong.

³ quip reports over-pressure and idle time as one figure, so it cannot be shown
as time pressed too hard.

⁴ Four buckets for the angle the handle was held at. The integration itself says
they are not places in the mouth.

⁵ Eight zones, or four quadrants on the Oclean One. The only integration that
measures where was brushed.

⁶ The card works this out from the sessions.

⁷ A reading of its own. For `oralb` and Xiaomi the card goes by whether the
entities are available.

⁸ Only used to tell that new data is about to arrive, never shown.

⁹ The days left of the three months Oclean recommends, from the days since the
last reset. The limit the integration offers is in minutes of brushing, and how
many of them are used up is not given.

¹⁰ Only on a Sonicare for Kids, which cannot read its head: the integration
reckons the wear from the sessions since the change, told by a button or a date.

¹¹ The time of the day runs while brushing and holds the start the integration
worked out, so the card's own timer takes that from there.

The Playbrush also reports a position (left, right, neutral). It is how the
handle is turned: the lower right reads as neutral. It is not used.

Left out of the tables: raw diagnostic values, details of the ESP bridge and the
Laifen hair dryer.

## Worth considering

- **Oclean program**: let it be chosen from the card, through `select.brush_scheme`.

Looked at and left out: the **Sonicare counterfeit warning**. It is raised when no
chip could be read while brushing, which a genuine head without a chip does too.

## Integrations the card does not support yet

- **[`laifen`](https://github.com/bzumik1/Laifen)** 0.5.0, for the Laifen Wave only and separate from `laifen_ble`. It has the elapsed time, the duration of the last session, mode, strength, brushing time and the 30-second reminder, but no state sensor: the card would have to tell from the elapsed time or the Brushing switch. It was proposed for Home Assistant Core, which no longer takes new integrations from outside ([core#194907](https://github.com/home-assistant/core/pull/194907)).

## Keeping this up to date

Update this page in the same commit when

- the card starts or stops reading a property: change **O** to **X** or back,
- an integration gains or drops a property: add or change the row and raise its version above,
- an integration is added: add a column, and take it off the list above.

The mapping lives in `findDeviceEntities` in `src/toothbrush-card.js`,
the zones in `src/zones.js`, the stored sessions in `src/week-history.js`. Before
a release, compare the versions above with the current ones, see
[RELEASING.md](RELEASING.md#the-property-table-travels-with-the-mapping).
