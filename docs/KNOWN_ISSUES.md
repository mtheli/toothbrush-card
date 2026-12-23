# Known Issues

## 6-sector brushes (IO Series) on Home Assistant before 2026.8

Versions of the [oralb_ble library](https://github.com/Bluetooth-Devices/oralb-ble) up to 1.1.0 only map sectors 1–4, so 6-sector brushes see sectors 5/6 reported as sector 4 or as `unknown_sector_code_N`. This is fixed upstream ([oralb-ble#180](https://github.com/Bluetooth-Devices/oralb-ble/pull/180)) and ships with Home Assistant 2026.8, which bundles oralb-ble 1.1.3 — there the card uses the reported sector directly. On older installations the card falls back to its built-in workaround, which tracks brushing progress and auto-advances past duplicate sectors.

## iO Series 10 + iOsense charger

The iOsense smart charger pairs with the brush and holds its own Bluetooth connection to it whenever the charger is powered (that is how it shows real-time feedback on its LEDs). While that connection is active, the brush stops broadcasting the advertisements that the Home Assistant Oral-B integration listens for — so no entities update during brushing, regardless of how good your Bluetooth proxy or adapter is. Workaround: power the charger only when you actually want to charge (e.g. via a smart plug). See [#3](https://github.com/mtheli/toothbrush-card/issues/3) for details.
