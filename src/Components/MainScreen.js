
export default function MainScreen({handlePlayerSel}){
    return(
         <div className="main-screen">
      <h1>TIC TAC TOE</h1>
      <h2>Select Game Mode</h2>

      <button onClick={() => handlePlayerSel("pvc")}>
        Player vs AI
      </button>

      <button onClick={() => handlePlayerSel("pvp")}>
        Two Players
      </button>
    </div>
    )
}