const GameBoard = ({ onSelectSquare, board }) => {
  return (
    <div className="flex items-center justify-center mt-10">
      <ol className="space-y-2">
        {board.map((row, rowIndex) => (
          <li key={rowIndex}>
            <ol className="flex space-x-2">
              {row.map((playerSymbol, colIndex) => (
                <li key={colIndex}>
                  <button
                    onClick={() => onSelectSquare(rowIndex, colIndex)}
                    className="w-16 h-16 bg-gray-300 text-2xl font-bold border border-gray-400 rounded"
                    disabled={playerSymbol !== null}
                  >
                    {playerSymbol}
                  </button>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default GameBoard;
