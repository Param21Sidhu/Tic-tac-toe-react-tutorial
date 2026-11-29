import { useState } from 'react';
import Game from './Components/Game';
import MainScreen from './Components/MainScreen';
import { useEffect } from 'react';

export default function App(){
  const [playerSel, setPlayerSel] = useState(null);

  function handlePlayerSel(plaSel){
     setPlayerSel(plaSel);
  }


  return(
    <>
      {
        playerSel ? (
        <Game  gameType={playerSel}/> )
        : (
           <MainScreen handlePlayerSel={handlePlayerSel} />
        )
      }
     

    </>
  )
}