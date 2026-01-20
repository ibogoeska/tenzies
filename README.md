# 🎲 Tenzies Game (React)

A modern React implementation of the classic **Tenzies** dice game, featuring a timer, roll counter, keyboard controls, persistent best scores, and responsive design.

---

## 🚀 Live Demo

👉 _https://tenziegamie.netlify.app/_

---

## 🕹️ How to Play

1. Click **Start** to begin the game
2. Roll the dice until all dice show the same value
3. Click individual dice to **hold** them between rolls
4. Try to win in the **fewest rolls** and **shortest time**

---

## ✨ Features

- 🎲 Dice roll & hold mechanics
- ⏱️ Game timer (pauses on tab inactivity)
- 🔢 Roll counter
- 🏆 Best time & best rolls saved in **localStorage**
- ⌨️ Keyboard shortcuts
  - `Space` → Roll / Start
  - `Enter` → New game (after win)

- 🎉 Confetti animation on win
- 📱 Fully responsive (mobile-friendly)
- ♿ Accessible (ARIA attributes, keyboard support)

---

## 🧠 Tech Stack

- **React**
- Custom React Hooks
  - `useDice`
  - `useTimer`
  - `useBestScore`
  - `useWindowSize`

- CSS for animations & layout
- Local Storage for persistence

---

## 🗂️ Project Structure

```
src/
│
├── components/
│   ├── Die.jsx
│   └── DiceFace.jsx
│
├── hooks/
│   ├── useDice.js
│   ├── useTimer.js
│   ├── useBestScore.js
│   └── useWindowSize.js
│
├── App.jsx
└── index.css
```

---

## ⚙️ Setup & Run Locally

```bash
git clone https://github.com/ibogoeska/tenzies.git
npm install
npm run dev
```

---

## 📌 Future Improvements

- Dice roll animations
- Sound effects / haptic feedback
- Difficulty modes
- Leaderboard or session stats
- PWA support

---

Built with ❤️ using React
