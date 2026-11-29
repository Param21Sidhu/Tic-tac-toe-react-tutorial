export default function ModeSelect({ handleDifficulty }) {
return (
    <div className="main-screen">
      <h1>TIC TAC TOE</h1>
      <h2>Select Difficulty</h2>

      <select
        className="difficulty-dropdown"
        defaultValue=""
        onChange={(e) => handleDifficulty(e.target.value)}
      >
        <option value="" disabled>Select Difficulty</option>
        <option value="easy">Easy Mode</option>
        <option value="hard">Hard Mode</option>
      </select>
    </div>
  );
}