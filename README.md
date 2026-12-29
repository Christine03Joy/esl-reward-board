# ⭐ Star Class – ESL Reward Board & Flashcard Classroom

One app, two teaching tools for online English lessons:

1. **Reward Board** – click a reward, it pops up big with confetti and a "CONGRATULATIONS!"
   banner, then stamps itself onto the student's board.
2. **Flashcard Classroom** – 301 illustrated vocabulary cards in 15 categories, with
   pronunciation, spelling, flip-cards, five learning games, custom cards and a fullscreen
   teaching mode for screen sharing.

![Reward board](tests/screenshots/desktop-board.png)

| Flashcard Classroom | Flashcard | Action words |
|---|---|---|
| ![](tests/screenshots/learn-home.png) | ![](tests/screenshots/learn-card.png) | ![](tests/screenshots/learn-actions.png) |
| **Card back** | **Find the Match game** | **Celebration** |
| ![](tests/screenshots/learn-back.png) | ![](tests/screenshots/learn-game.png) | ![](tests/screenshots/desktop-celebrate.png) |

No login, no backend, no API keys, no subscriptions. Plain HTML + CSS + JavaScript with
**no build step**, so it runs straight from GitHub Pages or by double-clicking `index.html`.

## Switching between the two tools

Use the two big tabs at the top: **Reward Board** and **Flashcard Classroom**. Switching is
instant, nothing is lost, and the student's name and stars stay the same. While on the
flashcards, the chip at the top right shows the student and their star count. The **🏆 Reward**
button on every flashcard and game gives a reward *without leaving the flashcards*; it appears
on the Reward Board straight away.

The browser Back button works too (e.g. Back from a card returns to the categories).

## Reward Board

| Feature | How to use it |
|---|---|
| 15 rewards | Click a card in **Choose a Reward** |
| Celebration | Big reward, random phrase, "You earned a STAR!", "Great job, Emily!", confetti, sound |
| Reward board | Each reward type keeps its own count (⭐ x3, 🍬 x1 …) plus a row of stamps |
| Milestones | Bigger celebration at exactly 5, 10, 15, 20 (and 25, 30, 40, 50) rewards |
| Student | Click the name to edit · click the avatar to change it · **New Student** for a fresh board |
| Undo / Clear All | **Undo** (or Ctrl+Z) · **Clear All** asks first |
| Custom rewards | **Add Custom Reward** (emoji or picture) · remove with the pink ✕ |
| Sound / Fullscreen | Buttons in the top bar |

## Flashcard Classroom

**Categories:** Animals (30), Transportation (18), Places Around the World (24), Beverages (12),
Food and Snacks (21), Colors (13), Alphabet A–Z (26), Shapes (13), Numbers 0–20 + tens to 100 (29),
Weather (12), Feelings and Emotions (15), Body Parts (18), Clothing (16), Family (12),
Action Words (42). Plus **My Favorites**, **Random Mix** and **My Cards**.

**Every card has:** a picture, the word, spelling tiles (D - O - G), pronunciation, a simple
definition, an example sentence and (for animals) the animal sound. Click a card to **flip** it.

**Pictures:**
- Most objects use Microsoft's Fluent Emoji artwork (MIT license), stored inside the project
  so they look the same on every device and need no internet.
- Hand-drawn illustrations for landmarks (Eiffel Tower, Great Wall, Pyramids, Taj Mahal),
  submarine, hot air balloon, drinks, hot chocolate, skirt, sweater and xylophone.
- Generated pictures: paint-splash **colors**, cute **shapes** with faces, counting pictures
  for **numbers**, letter blocks for the **alphabet**.
- A cartoon kid who really **performs all 42 actions** (claps, jumps, waves, runs…), and the
  same kid with the named part glowing for **body parts**.
- Animated weather: rain, snow, wind, lightning, fog, sunshine.

**Teacher controls** (bottom bar; turn **Teacher Mode** off for a simpler bar):

| Button | What it does |
|---|---|
| ◀ ▶ (big arrows) | Previous / next card (slides) |
| 🔊 Listen · 🐢 Slow | Says the word (normal / slow) |
| 🔤 Spell | Says each letter while it lights up. Tap any single letter to hear it |
| 🔄 Flip | Shows the back: definition, sound, example sentence |
| 👁️ Word · 🅰️ Spelling · 💬 Sentence | Show / hide these on the front |
| 🔀 Shuffle · 🎲 Random | Mix the order / jump to random cards |
| ⭐ Favorite | Save to **My Favorites** |
| 📺 Fullscreen | Teaching mode: hides everything except the big card – ideal for Zoom / Meet. **Exit fullscreen** button or Esc to leave |
| 🎮 Games · 🏆 Reward | Learning games for this category · give a reward |
| ✏️ Edit · 🗑️ Delete | Only on your own cards |

Keyboard: ← → change card · Space flip · S say · F fullscreen · Esc exit.

**⚙️ Settings:** voice on/off, choose the voice (the best natural English voice on the device is
picked automatically), slow voice by default, say each word automatically on Next, CAPITAL letters.

**Learning games** (🎮 on any category):
1. **Guess the Word** – picture only, "What is this?", reveal the answer.
2. **Spell the Word** – blanks for each letter, hint button, reveal letter by letter.
3. **What Do You See?** – simple questions about the picture ("What color is the car?"…).
4. **Find the Match** – pick the right word out of four.
5. **Listen and Guess** – hear the word, tap the right picture out of four.

Each game has a ⭐ score, **✅ Correct!** (confetti) and **🏆 Reward** buttons.

**Your own cards:** **Create a Card** on the homepage (or ✏️ Edit on a card). Enter the word,
category (or make a new category), an emoji or uploaded picture, what the voice should say,
spelling, definition and example sentence. Saved in the browser, available every time you open
the app on that browser.

## Run it on your computer

Double-click **`index.html`**. Everything works offline from the file, except the rounded
"Fredoka" font, which needs internet (a similar font is used without it).

To test exactly like GitHub Pages (needs Node.js):
```
node tools/serve.mjs
```
then open http://localhost:8123/esl-reward-board/

## Put it on GitHub Pages

1. Create a **public** repository on GitHub, e.g. `esl-reward-board`.
2. Upload the project (from this folder):
   ```
   git remote add origin https://github.com/<your-username>/esl-reward-board.git
   git branch -M main
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab. "Deploy to GitHub Pages" runs on every push (or click
   **Run workflow**). When it is green, the app is at
   `https://<your-username>.github.io/esl-reward-board/`

All paths are relative, so any repository name works. On the live site the app also works
**offline** after the first visit (a service worker keeps a copy), and it can be installed
like an app from the browser menu.

## Adding vocabulary

Each category is a file in `js/learn/data/`. Add a line to its `cards` list:

```js
['Word', '🐶', 'Definition line 1.|Line 2.|Line 3.', 'Example sentence.', { sound: 'Woof!' }],
```

- The second item is the picture: an emoji, or `{ e: '🐶', badge: '🦴' }`, `{ shape: 'star', color: '#FFD23F' }`,
  `{ color: '#E53935', obj: '🍎' }`, `{ pose: 'jump' }`, `{ svg: 'eiffel' }`, …
- To add a whole new category, copy any data file, change `id`, `name`, `icon`, `theme` and
  the cards, and add a `<script>` line for it in `index.html` and `tests/load.js`.
- If you use a **new emoji**, run `node tools/build-emoji.mjs <path-to-fluentui-emoji>` to copy
  its artwork (otherwise the device's own emoji is shown – it still works).

## Tests

- `powershell -ExecutionPolicy Bypass -File tests\run-tests.ps1` – opens the app in headless
  Microsoft Edge and clicks through everything (144 checks: rewards, celebrations, undo,
  milestones, every flashcard category, every illustration, pronunciation, spelling, flip,
  toggles, shuffle/random, favorites, teacher & fullscreen mode, keyboard, custom cards and
  categories, picture upload, all five games, the reward picker and switching sections).
- `tests\screenshots.ps1` – saves screenshots to `tests/screenshots/`.
- `tests/gallery.html?cat=actions` (or `?cat=all`) – shows every illustration of a category.

## Project structure

```
esl-reward-board/
├── index.html                 Page + script list
├── sw.js, manifest.webmanifest  Offline support / install as app
├── css/styles.css             Reward Board + shared styles
├── css/learn.css              Navigation + Flashcard Classroom styles
├── js/
│   ├── emoji-assets.js        List of bundled pictures (generated)
│   ├── util.js, icons.js      Helpers, Lucide icons
│   ├── store.js               Reward Board data + saving
│   ├── sound.js, confetti.js  Sounds and confetti
│   ├── app.js                 Main app: layout, navigation between sections
│   ├── components/            Reward Board parts (sidebar, board, celebration, …)
│   └── learn/
│       ├── vocab.js           Vocabulary library registry
│       ├── data/*.js          One file per category (the vocabulary)
│       ├── learnStore.js      Custom cards, favorites, settings
│       ├── speech.js          Pronunciation (Web Speech API)
│       ├── art.js             Illustrations
│       ├── poses.js           Cartoon kid for actions and body parts
│       ├── classroom.js       Category page + flashcard viewer + teacher mode
│       ├── games.js           The five learning games
│       └── learnModals.js     Card editor, settings, reward picker
├── assets/emoji/              Fluent Emoji artwork (MIT, see LICENSE.txt there)
├── tools/                     build-emoji.mjs, serve.mjs (developer tools, not published)
├── tests/                     Automated tests, screenshots, gallery
└── .github/workflows/deploy.yml   Automatic GitHub Pages deployment
```

## Limitations

- **Voices come from the device.** Windows/Edge and Chrome have good natural voices; some
  phones only have robotic ones. Pick a voice in ⚙️ Settings. A few very old browsers can't speak.
- Data (rewards, custom cards, favorites, settings) is stored **in this browser on this device**.
  Another computer starts empty; clearing browser data erases it.
- Uploaded pictures are shrunk (rewards 160 px, flashcards 360 px). Browser storage holds about
  5 MB, roughly 150–250 custom picture cards.
- iPhone Safari doesn't allow true fullscreen for websites; the teaching mode still hides
  everything else on the page.
- Offline use works on the published site after one online visit (not when opening the file directly,
  where it already works without internet).
- Microsoft Fluent Emoji has no family-group pictures, so **Parents** and **Family** are shown as
  separate people side by side.

Artwork: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT) ·
Icons: [Lucide](https://lucide.dev) (ISC).
