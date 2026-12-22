# Design

White, spacious and simple, with one thing to do at a time. Black, white and one light grey carry the page. Colour appears only when it means something, so a red box is impossible to miss.

## Colour

- Use the tokens in `app.css`, never a literal colour. Every colour token has a light and a dark value; set both.
- `--page` and `--tile` are the only two surfaces. `--node` is what sits on a tile: a box in a diagram, a selected choice, a small button.
- `--strain` and `--over` are for a box or a reading that is nearly full or full. `--good` and `--bad` mean right or wrong. Do not use any of them as decoration.
- `--a`, `--b` and `--c` tell series and requests apart, in that order. They were checked for colour blindness on `--tile` and `--node` in both themes. Check again if you change one.
- Never rely on colour alone. The state is also written in words with an icon, each box has a load meter, failed requests are crosses, missed questions are thinner.
- Text uses `--ink` or `--muted`. A reading in trouble may use `--strain` or `--over`, next to its icon. Keep contrast at 4.5 to 1 or better.

## Type and space

- One family, Instrument Sans. Size and weight make the hierarchy: 600 for headings, numbers and labels, 400 for the rest. The narrow widths are only for names inside small boxes.
- Use the `--step-*` sizes and the `--gap-*` spaces. Lines of text stay under `--measure`.
- Sentence case everywhere. No all-caps labels, no small label above a heading, no arrows in link text.
- Separate things with space first and a tile second. No shadows, gradients or outlines. The exceptions are the answer you picked and a box that is down.
- Buttons are pills. The black one is the thing to do now, so avoid showing two.

## Layout

- A topic has four parts, each with its own address: the experiments, the video, the summary and the questionnaire. Never show two at once.
- An experiment shows its text, only the controls it uses, the diagram and the readings. Everything else waits, closed, under "More controls" and "Behind the numbers".
- Going to the next experiment keeps the simulation running, because many build on the one before.
- On phones the order is the same, in one column.

## Behaviour

- Only the simulation moves by itself, and it can be paused. With reduced motion, no dots travel.
- Focus is always visible. Everything works with the keyboard.
- Diagrams flow left to right on wide screens and top to bottom on phones. `board.ts` handles this, so topics give positions along and across the flow, never pixels.
- Charts have one vertical axis. A limit is a dashed line with its name and value.
