import React from 'react'
import { useState } from "react";
const Counter = () => {
    const [count, setCount] = useState(0)
    const [isON, setisON] = useState(false)

  return (
    <div>
      <p>count :{count} </p>
       <button onClick={() => setCount(count + 4)}> count  </button>


       <button onClick={() => setisON(!isON)}> {isON ? "turn on" : "turn off"}  </button>

       <p>{isON ? "ON" : "OFF"} </p>
    </div>
  )
}

export default Counter
