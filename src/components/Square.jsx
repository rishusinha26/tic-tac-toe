import { motion } from 'framer-motion'

function Square({ value, onClick, isWinning }) {
  return (
    <motion.button
      whileHover={{ scale: value ? 1 : 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        aspect-square w-full rounded-2xl font-bold text-5xl sm:text-6xl
        transition-all duration-300 shadow-lg
        ${isWinning 
          ? 'bg-gradient-to-br from-green-400 to-emerald-500 dark:from-green-500 dark:to-emerald-600 animate-glow' 
          : 'bg-white/80 dark:bg-gray-700/80 hover:bg-white dark:hover:bg-gray-700'
        }
        ${value === 'X' ? 'text-blue-600 dark:text-blue-400' : 'text-purple-600 dark:text-purple-400'}
        backdrop-blur-sm border-2 
        ${isWinning 
          ? 'border-green-300 dark:border-green-400' 
          : 'border-white/50 dark:border-gray-600/50'
        }
      `}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 260,
        damping: 20 
      }}
    >
      {value && (
        <motion.span
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 300,
            damping: 15 
          }}
        >
          {value}
        </motion.span>
      )}
    </motion.button>
  )
}

export default Square
