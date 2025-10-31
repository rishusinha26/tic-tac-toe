# 🎮 Filterverse Games - Tic-Tac-Toe

A modern, responsive, and visually stunning Tic-Tac-Toe web application built with React, Tailwind CSS, and Framer Motion.

![Tic-Tac-Toe](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3.5-38bdf8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.4-ff0055)

## ✨ Features

### 🎯 Gameplay
- **Classic 3x3 Tic-Tac-Toe** - Two-player mode (X vs O)
- **Win Detection** - Automatic detection of winning combinations
- **Draw Detection** - Identifies when the game ends in a draw
- **Current Player Indicator** - Shows whose turn it is
- **Winning Animation** - Highlights winning squares with glow effect

### 📊 Scoreboard
- **Live Score Tracking** - Keeps track of wins for both players and draws
- **Match History** - Shows the last 5 games played
- **Total Games Counter** - Displays total number of games played
- **Reset Scores** - Clear all scores and start fresh

### 🎨 Design & UX
- **Light/Dark Mode** - Toggle between light and dark themes
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion animations throughout
- **Modern UI** - Clean, Apple-like aesthetic with gradient backgrounds
- **Hover Effects** - Interactive hover states on all clickable elements
- **Result Modal** - Beautiful modal with confetti animation for winners
- **Animated Logo** - Rotating, glowing Filterverse Games logo

### 🎭 Animations
- **Square Entrance** - Squares animate in with rotation
- **Player Symbol** - X and O appear with spring animation
- **Winning Glow** - Winning squares pulse with neon glow
- **Modal Transitions** - Smooth modal entrance/exit
- **Confetti Effect** - Celebratory confetti for winners
- **Theme Toggle** - Smooth color transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
tic-tac-toe/
├── src/
│   ├── components/
│   │   ├── Board.jsx          # Game board grid
│   │   ├── Square.jsx          # Individual square component
│   │   ├── GameInfo.jsx        # Current player/status display
│   │   ├── Scoreboard.jsx      # Score tracking and history
│   │   ├── ResultModal.jsx     # Win/draw modal
│   │   └── Logo.jsx            # Animated logo component
│   ├── App.jsx                 # Main app component with game logic
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles and Tailwind imports
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── vite.config.js              # Vite configuration
```

## 🎮 How to Play

1. **Start the Game** - Player X goes first
2. **Take Turns** - Click on any empty square to place your mark
3. **Win Condition** - Get three in a row (horizontal, vertical, or diagonal)
4. **Draw** - If all squares are filled with no winner, it's a draw
5. **Restart** - Click "Restart Game" to play again
6. **Reset Scores** - Click "Reset Scores" to clear all statistics

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```js
theme: {
  extend: {
    colors: {
      neon: {
        blue: '#00f0ff',
        pink: '#ff00ff',
        purple: '#9d00ff',
      }
    }
  }
}
```

### Animations
Modify animation timings in component files or add new animations in `tailwind.config.js`.

## 🛠️ Tech Stack

- **React 18.2** - UI framework
- **Vite 5.0** - Build tool and dev server
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Framer Motion 10.16** - Animation library
- **Lucide React** - Icon library
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 🌟 Key Features Breakdown

### Component Architecture
- **Functional Components** - All components use React hooks
- **Clean Separation** - Each component has a single responsibility
- **Reusable** - Components are designed to be modular

### State Management
- **useState** - Local state for game logic
- **useEffect** - Side effects for theme and game status
- **Prop Drilling** - Simple prop passing for small app

### Styling Approach
- **Tailwind Utilities** - Utility-first approach
- **Dark Mode** - Class-based dark mode
- **Responsive** - Mobile-first responsive design
- **Animations** - Framer Motion for complex animations

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎯 Future Enhancements

- [ ] Sound effects (click, win, draw)
- [ ] AI opponent mode
- [ ] Online multiplayer
- [ ] Custom player names
- [ ] Game timer
- [ ] Undo move feature
- [ ] Save game state to localStorage
- [ ] Tournament mode

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**Filterverse Games**

---

Made with ❤️ using React, Tailwind CSS, and Framer Motion
