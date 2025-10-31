import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, RotateCcw, Trophy } from 'lucide-react'
import Board from './components/Board'
import GameInfo from './components/GameInfo'
import Scoreboard from './components/Scoreboard'
import ResultModal from './components/ResultModal'
import Logo from './components/Logo'

function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState(true)
  
  // Game state
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [winner, setWinner] = useState(null)
  const [winningLine, setWinningLine] = useState([])
  const [isDraw, setIsDraw] = useState(false)
  
  // Score state
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })
  const [showModal, setShowModal] = useState(false)
  
  // Match history
  const [history, setHistory] = useState([])

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Check for winner or draw
  useEffect(() => {
    const result = calculateWinner(squares)
    if (result) {
      setWinner(result.winner)
      setWinningLine(result.line)
      setScores(prev => ({ ...prev, [result.winner]: prev[result.winner] + 1 }))
      setHistory(prev => [...prev, { winner: result.winner, timestamp: new Date() }])
      setTimeout(() => setShowModal(true), 500)
    } else if (squares.every(square => square !== null)) {
      setIsDraw(true)
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }))
      setHistory(prev => [...prev, { winner: 'Draw', timestamp: new Date() }])
      setTimeout(() => setShowModal(true), 500)
    }
  }, [squares])

  // Handle square click
  const handleClick = (i) => {
    if (squares[i] || winner || isDraw) return
    
    const newSquares = squares.slice()
    newSquares[i] = xIsNext ? 'X' : 'O'
    setSquares(newSquares)
    setXIsNext(!xIsNext)
  }

  // Reset current game
  const resetGame = () => {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
    setWinner(null)
    setWinningLine([])
    setIsDraw(false)
    setShowModal(false)
  }

  // Reset all scores
  const resetAllScores = () => {
    setScores({ X: 0, O: 0, draws: 0 })
    setHistory([])
    resetGame()
  }

  // Toggle theme
  const toggleTheme = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950 transition-all duration-500">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <Logo />
          
          <div className="flex items-center gap-3">
            {/* Reset All Scores Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetAllScores}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-500/20 dark:hover:bg-red-500/30 font-medium transition-all"
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">Reset Scores</span>
            </motion.button>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-3 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all shadow-lg"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-blue-600" />
              )}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Scoreboard */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Scoreboard scores={scores} history={history} />
            </motion.div>

            {/* Game Board */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
                <GameInfo 
                  xIsNext={xIsNext} 
                  winner={winner} 
                  isDraw={isDraw}
                />
                
                <Board 
                  squares={squares}
                  onClick={handleClick}
                  winningLine={winningLine}
                />

                {/* Restart Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetGame}
                  className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                  Restart Game
                </motion.button>
              </div>
            </motion.div>

            {/* Game Stats / Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/20 dark:border-gray-700/50">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                  How to Play
                </h3>
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 font-bold">•</span>
                    <span>Players take turns placing X or O</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 font-bold">•</span>
                    <span>Get 3 in a row to win (horizontal, vertical, or diagonal)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-500 font-bold">•</span>
                    <span>If all squares are filled with no winner, it's a draw</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 font-bold">•</span>
                    <span>Track your wins in the scoreboard</span>
                  </li>
                </ul>

                {/* Current Game Stats */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
                    CURRENT GAME
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-gray-300">Moves Made:</span>
                      <span className="font-bold text-gray-800 dark:text-white">
                        {squares.filter(s => s !== null).length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 dark:text-gray-300">Total Games:</span>
                      <span className="font-bold text-gray-800 dark:text-white">
                        {scores.X + scores.O + scores.draws}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Result Modal */}
      <ResultModal 
        show={showModal}
        winner={winner}
        isDraw={isDraw}
        onClose={() => setShowModal(false)}
        onRestart={resetGame}
      />
    </div>
  )
}

// Calculate winner helper function
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6], // Diagonal top-right to bottom-left
  ]

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] }
    }
  }
  return null
}

export default App
