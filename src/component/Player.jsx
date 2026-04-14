import { useState, useEffect } from "react";

const Player = ({ initialName, symbol, isActive, onChangeName }) => {
  const [isEdited, setIsEdited] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);

  useEffect(() => {
    setPlayerName(initialName);
  }, [initialName]);

  function handleEditClick() {
    if (isEdited) {
      onChangeName(symbol, playerName);
    }
    setIsEdited((editing) => !editing);
  }

  function handleChange(e) {
    setPlayerName(e.target.value);
  }

  let editablePlayerName = (
    <span className="font-serif text-gray-200">{playerName}</span>
  );

  if (isEdited) {
    editablePlayerName = (
      <input
        className="bg-gray-800 rounded text-center font-serif text-white px-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
        type="text"
        required
        value={playerName}
        onChange={handleChange}
      />
    );
  }

  return (
    <li
      className={`flex items-center space-x-4 text-xl font-medium px-4 py-2 rounded-lg transition 
      ${
        isActive
          ? "bg-amber-400 text-black shadow-lg scale-105"
          : "text-white bg-gray-800"
      }`}
    >
      {editablePlayerName}
      <span className="font-serif text-gray-400">{symbol}</span>
      <button
        onClick={handleEditClick}
        className="px-2 py-1 rounded border border-amber-300 text-amber-100 hover:bg-amber-300 hover:text-black transition"
      >
        {isEdited ? "Save" : "Edit"}
      </button>
    </li>
  );
};

export default Player;
