

export function easyMode(squares){
    const emptySquares = [];

     for (let i = 0; i < squares.length; i++) {
     if (squares[i] === null) {
      emptySquares.push(i);
     }
    }
      if (emptySquares.length === 0) {
    return null;
  }
    

  const randomIndex = Math.floor(
    Math.random() * emptySquares.length
  );

  return emptySquares[randomIndex];

  
}