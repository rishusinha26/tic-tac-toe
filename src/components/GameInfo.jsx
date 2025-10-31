import { motion } from 'framer-motion'

function GameInfo({ xIsNext, winner, isDraw }) {
  const getStatusMessage = () => {
    if (winner) {
      return `Winner: ${winner}`
    }
    if (isDraw) {
      return "It's a Draw!"
    }
    return `Next Player: ${xIsNext ? 'X' : 'O'}`
  }

  const getStatusColor = () => {
    if (winner) return 'text-green-600 dark:text-green-400'
    if (isDraw) return 'text-yellow-600 dark:text-yellow-400'
    return xIsNext 
      ? 'text-blue-600 dark:text-blue-400' 
      : 'text-purple-600 dark:text-purple-400'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-6"
    >
      <motion.h2
        key={getStatusMessage()}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className={`text-2xl sm:text-3xl font-bold ${getStatusColor()}`}
      >
        {getStatusMessage()}
      </motion.h2>
      
      {!winner && !isDraw && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-3 flex items-center justify-center gap-2"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xl
              ${xIsNext 
                ? 'bg-blue-500 text-white' 
                : 'bg-purple-500 text-white'
              }`}
          >
            {xIsNext ? 'X' : 'O'}
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default GameInfo
