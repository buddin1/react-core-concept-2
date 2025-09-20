import { useState } from "react"

export default function Batsman(){
    const[run, setRun] = useState(0)
    const handleSingle=()=>{
        const updatedRun = run +1
        setRun(updatedRun)
    }
    const handleFour = () => {
        const updatedRun = run + 4
        setRun(updatedRun) 
    }
    const handleSix =()=>{
          const updatedRun = run +6
        setRun(updatedRun)
    }




     return(
        <div>
             <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
            <h2>player: Bangla Batsman</h2>
            <h1>player Score:{run} </h1>

        </div>
     )
}