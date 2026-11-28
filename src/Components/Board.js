import { useState } from 'react';
import { calculateWinner } from '../utils/calculateWinner';
import Square from './Square';

export function Board({xIsNext , squares , onPlay}) {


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
          onSquareClick={() => handleClick(index)}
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



  return(
    <>
    <div className="status">{status}</div>
    {/* <div className="board-row">
     <Square  value={squares[0]} onSquareClick={ () => handleClick(0)}/>
     <Square value={squares[1]}  onSquareClick={ () => handleClick(1)}/>
     <Square value={squares[2]}  onSquareClick={ () => handleClick(2)}/>

    </div>
  <div className="board-row">
     <Square value={squares[3]}  onSquareClick={ () => handleClick(3)}/>
     <Square value={squares[4]}  onSquareClick={ () => handleClick(4)}/>
     <Square value={squares[5]}  onSquareClick={ () => handleClick(5)}/>
    </div>
    <div className="board-row">
     <Square value={squares[6]}  onSquareClick={ () => handleClick(6)}/>
     <Square value={squares[7]}  onSquareClick={ () => handleClick(7)}/>
     <Square value={squares[8]}  onSquareClick={ () => handleClick(8)}/>
    </div> */}
    {rows}
  </>
  );
}