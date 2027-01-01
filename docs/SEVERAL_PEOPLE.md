# Several people, one toothbrush

One card per person, all for the same device, each with its `person`. Whose session it was is told

- [by the brush head](#by-the-brush-head) on a Philips Sonicare, except the Sonicare for Kids, or
- [by the time of day, or by the order you brush in](#by-time-or-by-order) on the Sonicare for Kids and on every other brush. That is an estimate.

## By the brush head

Everybody needs a brush head of their own. It needs `philips_sonicare_ble` 0.43.0 or later with the option **Record the brush head of each session** switched on, and heads with a chip the handle can read.

### Setup

1. Switch on **Record the brush head of each session** in the options of the Philips Sonicare integration.
2. Add one card per person, all for the same device:

   ```yaml
   type: custom:toothbrush-card
   device_id: <your device>
   person: person.alex
   ```

3. Open the list behind the brush head in the header and add each head to its person.

### How it behaves

- The brush head in the header is blue while the head on the handle is that person's, and grey while it is not. It opens the list of that person's heads. A **+** on it says that there is a head nobody has been named for, on the handle or used in the last 30 days: add it to the person, or say it is not theirs. Of more than four heads it shows the one on the handle and the last used, the rest with **Show all**. Without the header, a line above the card says so.
- Wear and type of the brush head are those of the person's own head: the one on the handle if it is theirs, else, drawn paler, the one they brushed with last.
- Assigning a head also settles the sessions already brushed with it.
- Sessions whose head was not recognised, or is not assigned yet, appear on every person's card as **?**. They do not count towards goal, average or streak, and do not break a streak either.
- After the option is switched on, the heads of the sessions already held are fetched once, up to a few minutes for several hundred. Meanwhile a line on the card counts them, or asks to wake the brush, and the sessions stand as **?**.
- While somebody brushes with another person's head, the card stays on its week, day or teeth.

<a href="../screenshots/PersonFetching.png"><img src="../screenshots/PersonFetching.png" alt="Fetching the brush heads of the sessions already held" width="500"></a>

## By time or by order

For handles that do not tell their brush heads apart, such as an Oral-B or a Sonicare for Kids. It needs Home Assistant 2025.12 or later.

### Setup

1. Add one card per person, all for the same device, each with its `person`.
2. In the editor of one of them, open **Shared brush** and choose:
   - **By time**, if everybody brushes at a time of their own. Give each person a time for the morning, the evening or both.
   - **By order**, if you always brush one after the other in the same order. Put everybody in that order.
3. Look at the preview: it tries the setting out on the last sessions, up to 14 days back, and says which stay unclear and why. With the view of today or the teeth the card holds only about a week.
4. Press **Save for all cards**. The save button of the dialog itself does not save this. This is kept once per handle in Home Assistant, not in the card, and only an administrator can change it.

The people symbol in the header of each card shows what is set.

### By time

- The start of a session decides. Outside everybody's times it is marked **?**.
- Somebody skipping a session, or the integration missing one, does not affect the others.
- A time left empty means that the person does not use this brush then: the place shows a dash, does not count towards the goal and does not break a streak.
- Times of two people cannot overlap. If you brush right after one another, a few minutes' delay is enough for the wrong person; **By order** may suit you better.
- A pause of up to five minutes is still the same session. A touch-up of less than a minute counts for the session before it, also just past the end of a time, but not from the morning into the evening or the other way round.
- The morning goes from 3:00 to 14:00, the evening from 14:00 to 3:00.
- A session known only to the hour counts if the whole hour is one person's.

### By order

| Sessions in one morning or evening | Counted for |
| :--- | :--- |
| as many as there are people | each in turn, in your order |
| fewer | nobody (**?**), unless you say who it was under **When not everybody brushed** |
| more | nobody, all of them are **?** |

- The same order applies to mornings and evenings. A swapped order goes unnoticed: the first session is always the first person's.
- While the morning or evening is not over, a session counted for whoever you named, because not everybody has brushed yet, has a dashed outline: it may still change hands. It counts already. One more session than there are people turns all of them to **?**.
- A run of less than a minute, within five minutes of the last one, is a touch-up by the same person. A longer one is the next person, so whoever pauses and then goes on for a minute or more counts as two people, and so does a short false start before the full run.
- A session the integration missed shifts the others.
- Sessions known only to the hour have no order and stay **?**.

### Both

- On a Playbrush, leave more than a minute between two people. Its integration adds up what follows sooner, so both would count as one session.
- Until something is set, every session is marked **?** on a card with a `person`.
- Sessions marked **?** appear on every person's card. They do not count towards goal, average or streak, and do not break a streak either.
- Changing the setting sorts the sessions already brushed again.

### Putting a session right

With an integration that has the `assign_session` action, you can say whose session it was. That is Oral-B Live from 0.11.0 on and, for the Sonicare for Kids, `philips_sonicare_ble` from 0.46.0 on. This does not need an administrator.

1. Tap the session in the week or the day. A **?** works the same way.
2. Tap the person symbol in the line below. It is blue where nobody is known.
3. Choose the person. **Automatic** goes back to the estimate.

<a href="../screenshots/SharedBrushChange.png"><img src="../screenshots/SharedBrushChange.png" alt="The list to say whose session it was" width="400"></a>

- What you choose is kept with the session in the integration and goes before the estimate, on every card.
- **By order**, the other sessions of that morning or evening are sorted again: if two of you swapped, putting one right puts both right.
- A session given to somebody else leaves the card. **Undo** brings it back for half a minute, later you can change it on the other person's card.
- Other integrations cannot keep this yet, so the symbol does not appear there. Nor does it on a session the integration has not read from the brush, only seen running.
- While somebody brushes, every card shows it.
