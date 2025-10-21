import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
export default function GameBoard() {
  const [gameBoard, setGameBoard] = useState(initialGameBoard);

  function handleSetGameBoard(rowIndex,colIndex) {
    setGameBoard((prevGameBoard) => {
      let prevData = [...prevGameBoard.map((innerArray) => [...innerArray])];
      let val = prevData[rowIndex][colIndex] ==='X'? '0':'X'
      prevData[rowIndex][colIndex] = val;
      return prevData;
    })
  };
  return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => handleSetGameBoard(rowIndex, colIndex)}>
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
