import { useEffect, useState } from 'react';
import { calculateWinner } from '../utils/calculateWinner';
import Square from './Square';
import { easyMode } from '../utils/easyMode';
import ModeSelect from './ModeSelect';
import { hardMode } from '../utils/hardMode';

export function Board({xIsNext , squares , onPlay , gameType , currentMove}) {

  const [gameMode, setgameMode] = useState(null);
  
   useEffect(() => {
  if (currentMove % 2 !== 0 && gameType === "pvc") {
      
     
    //easy Mode
    if(gameMode === "easy")
    {
    
     const timer = setTimeout(() => {
      const randInd = easyMode(squares);
      handleClick(randInd);
    }, 400);
     return () => clearTimeout(timer);
    
    }

    else if(gameMode === "hard")
    {
      const timer = setTimeout(() => {
      const randInd = hardMode(squares);
      handleClick(randInd);
    }, 400);
     return () => clearTimeout(timer);


    }
    else
    {
      
    }



     //
  }
}, [currentMove, gameType , squares , gameMode]);




  function handleClick(i) {

    if (squares[i] || calculateWinner(squares)) {
    return;
  }

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
   
  }
  

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner.player;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  const rows = [];

  for(let i = 0 ; i < 3 ; i++)
  {
    const cols = [];

    for(let j = 0 ; j < 3 ; j++)
    {
      const index = i * 3 + j;

      cols.push(
        <Square
          key={index}
          value={squares[index]}
          onSquareClick={() => {
             if (gameType === "pvc" && (!gameMode || !xIsNext)) {
               return; }
               
            handleClick(index)}}
          isWinning ={winner && winner.indices.includes(index)}
        /> 
      );
    }

    rows.push(
      <div className="board-row" key={i}>
      {cols}
     </div>
    );
  }



  return (
  <div className="board-container">

    <div className="board-header">
      <h1>TIC TAC TOE</h1>

      <p>
        {gameType === "pvc"
          ? "Player vs Computer"
          : "Player vs Player"}
      </p>
    </div>

    {gameType === "pvc" && (
      <div className="difficulty-container">
        <label>Difficulty</label>
        <ModeSelect handleDifficulty={setgameMode} />
      </div>
    )}

    <div className="status">
      {gameType === "pvc" && !gameMode
        ? "Please choose the difficulty"
        : status}
    </div>

    <div className="board-grid">
      {rows}
    </div>

    <div className="player-info">
      <span className="player-x">
        X — Player 1
      </span>

      <span className="player-o">
        O — {gameType === "pvc" ? "Computer" : "Player 2"}
      </span>
    </div>

  </div>
);
}