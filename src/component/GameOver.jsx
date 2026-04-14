import React from "react";

const GameOver = ({ winner, onRestart }) => {
  return (
    <div className="text-white border-2 rounded border-amber-400 py-2 px-28 w-1/2">
      <h2 className="font-bold text-amber-400 text-3xl">Game Over!</h2>
      {winner && <p className="my-4 mx-12">{winner} won!</p>}
      {!winner && <p className="my-4 mx-12 text-2xl">It's Draw</p>}
      <p className=" ">
        <button
          onClick={onRestart}
          className="px-2 py-2 my-4 mx-12 text-amber-600 rounded cursor-pointer hover:bg-amber-300"
        >
          Rematch!
        </button>
      </p>
    </div>
  );
};

export default GameOver;
