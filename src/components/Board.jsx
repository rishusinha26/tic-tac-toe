import Square from './Square'

function Board({ squares, onClick, winningLine }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md mx-auto">
      {squares.map((square, i) => (
        <Square
          key={i}
          value={square}
          onClick={() => onClick(i)}
          isWinning={winningLine.includes(i)}
        />
      ))}
    </div>
  )
}

export default Board
