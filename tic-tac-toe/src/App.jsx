import { useState } from "react";
import  Player  from "./components/Player"

function App() {
  return <main>
    <div id="game-container">
      <ol id="players">
        <Player Name="player 1" Symbol="X"></Player>
        
        <Player Name="player 2" Symbol="O"></Player>
      </ol>
      GAME BOARD
    </div>
    LOGS
  </main>
}

export default App;
