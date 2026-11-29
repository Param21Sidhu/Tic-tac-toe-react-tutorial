export default function Square({
  value,
  onSquareClick,
  isWinning
}) {
  return (
    <button
      className={`square ${value === "X" ? "x" : ""}
        ${value === "O" ? "o" : ""}
        ${isWinning ? "winning" : ""}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}