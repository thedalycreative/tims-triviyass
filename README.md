# Tim's Trivi-yass 💅

Kahoot-style party trivia. One big screen, everyone plays on their phone.

## How to play

1. Open the site on a TV or laptop.
2. Pick your topics, how many questions, and how long each question gets.
3. Click **Open the lobby**. Everyone scans the QR code (or types the 4-letter code) and enters a name.
4. Click **Start game**. Fastest right answers score the most: 1,000 points for being right, plus up to 1,000 for speed.
5. Leaderboard after every question, then the podium at the end.

## Topics

| Group | Topics |
|---|---|
| Pop & party mix | Pop Culture, Music, Movies, TV, Australiana, Food & Drink, General Knowledge |
| Queer culture | Queer Culture, Drag |
| Who Am I? | Guess the famous person from three clues |
| Nerdy & tech | Science, Tech, Gaming, Internet Culture |
| Seasonal | Christmas, Easter, Birthdays |

## Adding questions

Open `quiz-bank.js` and copy a line in the topic you want. **Put the right answer first.** The game shuffles the answers every time.

```js
q('Drag', 'Your question?', ['Right answer', 'Wrong', 'Wrong', 'Wrong'], 'A fun fact shown after the reveal.'),
```

To add a new topic, add it to `categoryGroups` at the top of the same file.

Run `npm test` to check every question still has four different answers.

## What's where

| Path | What it does |
|---|---|
| `index.html` | The page (styles for the game screens are inside) |
| `assets/trivia-page.js` | The big screen and the phone screens |
| `assets/trivia-logic.js` | Scoring, leaderboard and streak rules |
| `quiz-bank.js` | Every question |
| `activity-store.js` | Saving and live-syncing the game with Supabase |
| `assets/hub.css`, `assets/hub.js`, `assets/sound.js` | The glam look, shared helpers (QR codes, confetti), and sound effects made in the browser |

Live games are stored in the `tims-triviyass` Supabase project (tables `game_sessions`, `game_players`, `activity_items`). No logins, so anyone with the link can host. Nobody can delete data from the site.

Adapted from the Trivia Live game in the EQC Activities Hub.
