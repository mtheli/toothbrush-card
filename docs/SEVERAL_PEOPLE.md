# Several people, one toothbrush

Where everybody has a brush head of their own, each can have a card of their own: one card per person, all for the same device, each with its `person`.

It needs `philips_sonicare_ble` 0.43.0 or later with the option **Record the brush head of each session** switched on, and heads with a chip the handle can read.

## Setup

1. Switch on **Record the brush head of each session** in the options of the Philips Sonicare integration.
2. Add one card per person, all for the same device:

   ```yaml
   type: custom:toothbrush-card
   device_id: <your device>
   person: person.alex
   ```

3. Open the list behind the brush head in the header and add each head to its person.

## How it behaves

- The brush head in the header is blue while the head on the handle is that person's, and grey while it is not. It opens the list of that person's heads. A **+** on it says that there is a head nobody has been named for, on the handle or used in the last 30 days: add it to the person, or say it is not theirs. Of more than four heads it shows the one on the handle and the last used, the rest with **Show all**. Without the header, a line above the card says so.
- Wear and type of the brush head are those of the person's own head: the one on the handle if it is theirs, else, drawn paler, the one they brushed with last.
- Assigning a head also settles the sessions already brushed with it.
- Sessions whose head was not recognised, or is not assigned yet, appear on every person's card as **?**. They do not count towards goal, average or streak, and do not break a streak either.
- After the option is switched on, the heads of the sessions already held are fetched once, up to a few minutes for several hundred. Meanwhile a line on the card counts them, or asks to wake the brush, and the sessions stand as **?**.
- While somebody brushes with another person's head, the card stays on its week, day or teeth.

<a href="../screenshots/PersonFetching.png"><img src="../screenshots/PersonFetching.png" alt="Fetching the brush heads of the sessions already held" width="500"></a>
