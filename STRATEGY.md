# Strategy — What Your Rice Cooker Has Been Waiting to Say

## Judge criteria (in order, from the kit)
1. The line is one a rice cooker would say after years of watching its
   person, in the machine's own voice rather than the owner's.
2. Earns a real laugh from a stranger reading it cold, the kind of line
   someone repeats to a friend the same day.
3. Turns on one small, specific detail of living with this person that a
   machine on the counter really would have noticed night after night.
4. Saves its turn for the last few words, so the line ambushes the reader
   instead of announcing the joke.
5. Reads cleanly aloud, with every word pulling weight and none of them
   there to pad it.

## Candidate bank (all original, written in this session)
Scored 1–5 on voice / laugh / specific detail / punch-at-end / tightness.

| # | Candidate | Voice | Laugh | Detail | Punch | Tight | Total |
|---|-----------|-------|-------|--------|-------|-------|-------|
| 1 | Seven years I've steamed your rice and you still lift the lid to check — I was not built for trust issues, I was built for rice. | 4 | 4 | 4 | 4 | 3 | 19 |
| 2 | You lift my lid mid-steam like I'm lying — in nine years I have never once lied, and your rice is still mushy. | 4 | 3 | 4 | 3 | 4 | 18 |
| 3 | I kept your rice warm for six hours while you forgot I exist — the least you could do is stop opening me to check I'm still working. | 4 | 3 | 3 | 2 | 3 | 15 |
| 4 | Every night you poke my rice like it owes you money — it doesn't, but the crust stuck to my bottom is still waiting for its apology. | 4 | 4 | 4 | 3 | 3 | 18 |
| 5 | Nine years you've owned me and you still measure the water with your finger — I came with a cup, and it is still in the box. | 5 | 5 | 5 | 5 | 4 | **24** |
| 6 | I click when I'm done and steam when I'm told, yet you lift the lid anyway — you don't trust a machine that has never burned your dinner. | 4 | 3 | 3 | 3 | 3 | 16 |
| 7 | You left the same rice in me on warm for three days — I am a cooker, not a museum, and that rice has seen things. | 4 | 4 | 4 | 4 | 4 | 20 |
| 8 | You cook noodles in me, steam buns in me, and once tried soup — I am a rice cooker, not your whole kitchen, and the soup still haunts me. | 4 | 4 | 4 | 4 | 3 | 19 |

Candidate 6 was also rejected on length: exactly 140 characters, no margin
against the gate.

## Winner: candidate 5
Why it wins: the specific detail is one only a rice cooker would notice —
measuring the water with a finger instead of the cup that shipped with the
machine. The voice is the patient's machine's ("I came with a cup"), the
laugh is the everyday truth of it, and the punch sits in the last four words.
It also reads cleanly aloud in one breath.

## Revisions
- **Rev 1 (voice + setting):** "Nine years you've owned me" →
  "Nine years on your counter" — the counter is where the machine lives, so
  the line opens in the machine's world instead of the owner's; "owned me"
  was owner-framed.
- **Rev 2 (sharpen the punch):** "it is still in the box" → "it has never
  left the box" — the final beat is now absolute, and the joke lands on the
  last four words, as criterion 4 wants.

## Final line (127 chars, one line)
> Nine years on your counter and you still measure the water with your
> finger — I came with a cup, and it has never left the box.

## Program
`main.ts` is a deterministic copier: `line.txt` → `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`), with the gate checks (1–140
characters counted as code points, non-blank, exactly one line) enforced
before writing. Node 22, stdlib only, no network. Output verified
byte-identical across two local runs.
