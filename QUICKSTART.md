# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

### 3️⃣ Open in Browser
The app will automatically open at `http://localhost:5173`

---

## 🎮 What You'll See

### Main Features:
- **🎯 Game Board** - 3x3 grid in the center
- **📊 Scoreboard** - Left panel showing wins/draws
- **💡 Instructions** - Right panel with game rules
- **🌓 Theme Toggle** - Top right corner (Sun/Moon icon)
- **🔄 Restart Button** - Below the game board
- **🏆 Reset Scores** - Top right, next to theme toggle

### Playing the Game:
1. **Player X** starts first (shown in blue)
2. Click any empty square to place your mark
3. **Player O** goes next (shown in purple)
4. First to get 3 in a row wins!
5. A modal pops up showing the winner with confetti 🎉

### Cool Animations:
- ✨ Squares rotate in when clicked
- 🌟 Winning squares glow with neon effect
- 🎊 Confetti animation for winners
- 🔄 Smooth theme transitions
- 💫 Animated logo in header

---

## 📱 Responsive Design

The app works perfectly on:
- 📱 **Mobile** - Touch-friendly squares
- 📱 **Tablet** - Optimized layout
- 💻 **Desktop** - Full experience

---

## 🎨 Themes

### Dark Mode (Default)
- Dark background with neon accents
- Perfect for night gaming

### Light Mode
- Clean, bright interface
- Easy on the eyes during day

**Toggle**: Click the Sun/Moon icon in the top right

---

## 🏆 Scoreboard Features

- **Player X Wins** - Blue gradient card
- **Player O Wins** - Purple gradient card
- **Draws** - Gray gradient card
- **Recent Matches** - Last 5 games shown
- **Total Games** - Counter at the bottom

---

## 🎯 Tips

1. **Reset Game** - Click "Restart Game" to play again (keeps scores)
2. **Reset Scores** - Click "Reset Scores" to clear all statistics
3. **Close Modal** - Click "X" or outside the modal to close
4. **Play Again** - Click "Play Again" in the modal for quick restart

---

## 🛠️ Build for Production

```bash
npm run build
```

Output will be in the `dist` folder, ready to deploy!

---

## 🌐 Deploy

You can deploy to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag & drop the `dist` folder
- **GitHub Pages** - Use GitHub Actions
- **Any static host** - Upload the `dist` folder

---

## ❓ Troubleshooting

### Port already in use?
```bash
# Kill the process on port 5173
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

### Dependencies not installing?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors?
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

---

## 🎉 Enjoy Playing!

Have fun with your modern Tic-Tac-Toe game! 🎮✨
