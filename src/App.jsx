import GameBoard from "./GameBoard"
import Player from "./Player"

function App() {
  
  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <Player initialName="Ronald" symbol="X" />
          <Player initialName="Harry" symbol="X" />
        </ol>
        <GameBoard />
      </div>
    </main>
  );
}

export default App
