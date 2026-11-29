import { Settings } from "lucide-react"


export default function SettingBtn({handleSetting}){
    return(
         <button className="settings-btn" onClick={handleSetting}
      aria-label="Return to main menu">
      <Settings size={30} />
    </button>
    )
}