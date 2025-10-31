import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, X, RefreshCw } from 'lucide-react'

function ResultModal({ show, winner, isDraw, onClose, onRestart }) {
  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full p-8 relative border-2 border-white/20 dark:border-gray-700/50">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </button>

              {/* Content */}
              <div className="text-center">
                {/* Trophy Animation */}
                {!isDraw && (
                  <motion.div
                    animate={{ 
                      rotate: [0, -10, 10, -10, 10, 0],
                      scale: [1, 1.1, 1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 0.8,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                    className="inline-block mb-4"
                  >
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center
                      ${winner === 'X' 
                        ? 'bg-gradient-to-br from-blue-400 to-blue-600' 
                        : 'bg-gradient-to-br from-purple-400 to-purple-600'
                      } shadow-2xl`}
                    >
                      <Trophy className="w-12 h-12 text-white" />
                    </div>
                  </motion.div>
                )}

                {isDraw && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="inline-block mb-4"
                  >
                    <div className="w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-600 shadow-2xl">
                      <RefreshCw className="w-12 h-12 text-white" />
                    </div>
                  </motion.div>
                )}

                {/* Result Text */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`text-4xl font-bold mb-2 ${
                    isDraw 
                      ? 'text-gray-700 dark:text-gray-300'
                      : winner === 'X'
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-purple-600 dark:text-purple-400'
                  }`}
                >
                  {isDraw ? "It's a Draw!" : `${winner} Wins!`}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-600 dark:text-gray-400 mb-8"
                >
                  {isDraw 
                    ? 'Well played! Try again for a winner.'
                    : `Congratulations! Player ${winner} takes the victory!`
                  }
                </motion.p>

                {/* Confetti Effect */}
                {!isDraw && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ 
                          y: -20, 
                          x: Math.random() * 400,
                          opacity: 1,
                          scale: Math.random() * 0.5 + 0.5
                        }}
                        animate={{ 
                          y: 500,
                          rotate: Math.random() * 360,
                          opacity: 0
                        }}
                        transition={{ 
                          duration: Math.random() * 2 + 2,
                          repeat: Infinity,
                          delay: Math.random() * 2
                        }}
                        className={`absolute w-3 h-3 rounded-full ${
                          i % 3 === 0 
                            ? 'bg-blue-500' 
                            : i % 3 === 1 
                            ? 'bg-purple-500' 
                            : 'bg-pink-500'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onRestart}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    Play Again
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ResultModal
