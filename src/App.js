import { useState } from 'react';
import Game from './Components/Game';
import MainScreen from './Components/MainScreen';
import SettingBtn from './Components/SettingBtn';

export default function App(){
  const [playerSel, setPlayerSel] = useState(null);

  function handlePlayerSel(plaSel){
     setPlayerSel(plaSel);
  }
 
  function handlePlayerSetting(){
    setPlayerSel(null);
  }

  return(
    <>
    {playerSel && <SettingBtn handleSetting={handlePlayerSetting}/>}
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