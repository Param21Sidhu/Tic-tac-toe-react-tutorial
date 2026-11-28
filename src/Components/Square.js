export default function Square({value, onSquareClick, isWinning}){
  
  return <button className="square" onClick={onSquareClick} 
  style={{
        backgroundColor: isWinning ? "lightgreen" : "white"
      }}>{value}</button>;
}