# ⭐ Star Class Rewards – ESL Reward Board

A colourful, interactive reward board for online English classes.
Click a reward → it pops up **big** in the middle of the screen with confetti, sparkles and a
"CONGRATULATIONS!"-style banner, then flies over and **stamps itself onto the student's board**.

![Reward board](tests/screenshots/desktop-board.png)

| Celebration | Milestone | Phone |
|---|---|---|
| ![](tests/screenshots/desktop-celebrate.png) | ![](tests/screenshots/desktop-milestone.png) | ![](tests/screenshots/mobile.png) |

- No login, no backend, no API keys, no subscriptions.
- Plain HTML + CSS + JavaScript – **no build step**, so it runs straight from GitHub Pages
  (or by double-clicking `index.html`).

## Features

| Feature | How to use it |
|---|---|
| 15 rewards (Star, Ice Cream, Cake, Cookies, Heart, Candy, Lollipop, Gift, Trophy, Rainbow, Butterfly, Teddy Bear, Flower, Cute Cat, Cute Dog) | Click a card in **Choose a Reward** |
| Celebration | Big reward pop-up, random phrase (AMAZING JOB!, YOU DID IT!, SUPERSTAR! …), "You earned a STAR!", "Great job, Emily!", confetti, sparkles, sound |
| Reward board | Each reward type keeps its own count (⭐ x3, 🍬 x1 …) plus a little row of stamps |
| Fast clicking | Every click is saved instantly; a new click replaces the celebration and the earlier reward still lands on the board |
| Milestones | Bigger celebration at exactly 5, 10, 15, 20 (and 25, 30, 40, 50) rewards, once each |
| Student name | Click the name (or ✏️) to edit; press Enter to save |
| Avatar | Click the round avatar to change it |
| New Student | Top bar → **New Student** → type a name → fresh board |
| Undo | Top bar → **Undo** (or Ctrl+Z) removes the last reward |
| Clear All | Bottom of the sidebar; asks for confirmation first |
| Custom rewards | **Add Custom Reward** → name + emoji, or upload a picture. Remove with the pink ✕ on the card |
| Sound | Top bar → **Sound On / Off** (sounds are generated in the browser, no audio files) |
| Fullscreen | Top bar → **Fullscreen** – good for screen sharing |
| Auto-save | The board is saved in the browser (localStorage), so a refresh does not lose rewards |

## Run it on your computer

Just double-click **`index.html`** – it opens in your browser and works offline
(the rounded "Fredoka" font needs internet; without it a similar system font is used).

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `esl-reward-board`). It must be **public**
   for free GitHub Pages.
2. Upload the project. From this folder in a terminal:
   ```
   git remote add origin https://github.com/<your-username>/esl-reward-board.git
   git branch -M main
   git push -u origin main
   ```
   (Or on github.com use **Add file → Upload files** and drag in everything, including the
   hidden `.github` folder.)
3. On GitHub open the repository → **Settings → Pages** → under **Build and deployment**
   set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" workflow runs on each push
   (or click **Run workflow** to start it). After about a minute it turns green.
5. Your board is live at:
   `https://<your-username>.github.io/esl-reward-board/`

All file paths are relative (`css/…`, `js/…`, `assets/…`), so the app works under any
repository name without changing settings.

## Tests

- `tests/run-tests.ps1` – opens the app in headless Microsoft Edge and clicks through every
  feature (60 checks: rewards, rapid clicking, undo, milestones, names, custom rewards, image
  upload, save/restore, sound, Clear All, New Student, layout).
  Run: `powershell -ExecutionPolicy Bypass -File tests\run-tests.ps1`
- `tests/screenshots.ps1` – saves screenshots of the main screens to `tests/screenshots/`.
- Or open `tests/test.html` in any browser to see the results on the page.

Tests are not published to the live site.

## Project structure

```
esl-reward-board/
├── index.html                 Page shell + script list
├── css/styles.css             All styling and animations
├── js/
│   ├── util.js                Helpers (escaping, toast, reward picture)
│   ├── icons.js               Lucide icons (inlined)
│   ├── store.js               Rewards list, milestones, state + localStorage
│   ├── sound.js               Celebration sounds (Web Audio)
│   ├── confetti.js            Confetti engine (canvas)
│   ├── app.js                 Main application: layout + actions
│   └── components/
│       ├── rewardCard.js      Reward Card
│       ├── sidebar.js         Reward Sidebar
│       ├── studentHeader.js   Student Header (name, avatar)
│       ├── board.js           Reward Collection Board + fly-to-board stamp
│       ├── celebration.js     Celebration Overlay + Milestone celebration
│       ├── modals.js          Custom Reward, New Student, confirmation dialogs
│       └── controls.js        Undo, Sound, Fullscreen, New Student, Clear All
├── assets/favicon.svg
├── tests/                     Automated browser tests + screenshot tools
└── .github/workflows/deploy.yml   Automatic GitHub Pages deployment
```

### Easy changes

- **Default rewards / milestones:** edit the lists at the top of `js/store.js`.
- **Celebration phrases:** `PHRASES` and `PRAISE` at the top of `js/components/celebration.js`.
- **Colours:** CSS variables at the top of `css/styles.css`.

## Limitations

- Data is stored in **this browser on this device**. Another computer or browser starts empty,
  and clearing browser data erases the board.
- One active student board at a time (New Student starts fresh; old boards are not kept).
- Uploaded pictures are shrunk to 160 px so they fit in browser storage (~5 MB total).
- iPhone Safari does not allow fullscreen for web pages, so the Fullscreen button is hidden there.
- Emoji look slightly different on Windows, Mac, Android and iPhone.

Icons: [Lucide](https://lucide.dev) (ISC License).
