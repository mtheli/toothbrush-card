# Several people, one toothbrush

One card per person, all for the same device, each with its `person`. Whose session it was is told

- [by the brush head](#by-the-brush-head) on a Philips Sonicare, or
- [by the order you brush in](#by-the-order-you-brush-in) on other brushes that report how long you brushed, which a Xiaomi does not. That is an estimate.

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

## By the order you brush in

For handles that do not tell their brush heads apart, such as an Oral-B. It needs Home Assistant 2025.12 or later.

### Setup

1. Add one card per person, all for the same device, each with its `person`.
2. In the editor of one of them, under **Shared brush**, put everybody in the order you brush in.
3. Say whose session it was when not everybody brushed, or leave it **Unclear**.
4. Press **Save for all cards**. This is kept once per handle in Home Assistant, not in the card, and only an administrator can change it.

### How it behaves

| Sessions in one morning or evening | Counted for |
| :--- | :--- |
| as many as there are people | each in turn, in your order |
| fewer | whoever you named for that number, else **?** |
| more | nobody, all of them are **?** |

- The people symbol in the header shows the order that applies, and who it was when not everybody brushed.
- A swapped order goes unnoticed: the first session is always the first person's.
- While the morning or evening is not over, a session that may still change hands has a dashed outline. It counts already.
- A run of less than a minute, within five minutes of the last one, is a touch-up by the same person. A longer one is the next person.
- Sessions marked **?** appear on every person's card. They do not count towards goal, average or streak, and do not break a streak either.
- Changing the order sorts the sessions already brushed again.
  So whoever pauses and then goes on for a minute or more counts as two people, and so does a short false start before the full run.
- A session the integration missed shifts the others.
- Sessions known only to the hour have no order and stay **?**.
- While somebody brushes, every card shows it.
