import { useState } from "react";

export default function Player({Name, Symbol}) {
    const [isEdit, setisEdit] = useState(false);
    
    function handleClick(){
        setisEdit(true)
        
    }
    
    return (
    <li>
          <span className="player">
          <span className="player-name">{Name}</span>
          <span className="player-symbol">{Symbol}</span>
          </span>
          {! ? setisEdit(true) : setisEdit(false) }
          {selectedTopic ? ()}
          <button onlick={handleClick}>EDIT</button>
    </li>
    )
}