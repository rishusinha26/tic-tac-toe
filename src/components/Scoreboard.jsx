import { motion } from 'framer-motion'
import { Trophy, Award, Minus } from 'lucide-react'

function Scoreboard({ scores, history }) {
  const totalGames = scores.X + scores.O + scores.draws

  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/20 dark:border-gray-700/50">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-6 h-6 text-yellow-500" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Scoreboard
        </h2>
      </div>

      {/* Score Cards */}
      <div className="space-y-3 mb-6">
        {/* Player X */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center font-bold text-2xl text-blue-600">
                X
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium">Player X</p>
                <p className="text-white text-2xl font-bold">{scores.X}</p>
              </div>
            </div>
            <Award className="w-8 h-8 text-white/50" />
          </div>
        </motion.div>

        {/* Player O */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center font-bold text-2xl text-purple-600">
                O
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium">Player O</p>
                <p className="text-white text-2xl font-bold">{scores.O}</p>
              </div>
            </div>
            <Award className="w-8 h-8 text-white/50" />
          </div>
        </motion.div>

        {/* Draws */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl p-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <Minus className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium">Draws</p>
                <p className="text-white text-2xl font-bold">{scores.draws}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Match History */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
          RECENT MATCHES
        </h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {history.length === 0 ? (
            <p className="text-gray-400 dark:text-gray-500 text-sm text-center py-4">
              No games played yet
            </p>
          ) : (
            history.slice(-5).reverse().map((match, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between bg-gray-100 dark:bg-gray-700/50 rounded-lg px-3 py-2"
              >
                <span className={`font-semibold ${
                  match.winner === 'X' 
                    ? 'text-blue-600 dark:text-blue-400'
                    : match.winner === 'O'
                    ? 'text-purple-600 dark:text-purple-400'
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {match.winner === 'Draw' ? 'Draw' : `${match.winner} Won`}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Game {history.length - index}
                </span>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Total Games */}
      {totalGames > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-300 font-medium">
              Total Games
            </span>
            <span className="text-2xl font-bold text-gray-800 dark:text-white">
              {totalGames}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Scoreboard
