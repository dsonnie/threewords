# ThreeWords

A daily word game. You get nine letters and lock in your three
best words against the clock.

A word scores its letter values added up, times its length, so
COACH (60) beats LOCATE (48).

**Status:** in development. Word scoring and spelling rules are
done. The puzzle generator is next.

## Run it

Requires Node 24 or later.

```
npm install
npm test
npm run check
```

## How it's organized

- `src/shared/`: game rules used by both the browser and the server
- `data/`: word list

## Design notes

- Node runs the TypeScript directly, so there's no build step.
  `npm run check` handles type checking.
- Code in `src/shared/` never touches files or the page, so the
  same scoring rules run everywhere.

## Word data

- Word list: an-array-of-english-words (MIT)
- Word frequencies: wordfreq by Robyn Speer (data licensed CC BY-SA 4.0)