import React from 'react'
import {useState} from 'react'
const Button = () => {
const [name , setName] = useState()

    const handleClick = () => {
        console.log("button clicked")
    }

    const handleChange = (e) => {
    setName(e.target.value);
    }


  return (
    <div>
      <button onClick={handleClick}> click me  </button>


      <input type="text" value={name} onChange={handleChange}/>
      <p>Hello {name}!</p>
    </div>

 
  )
}

export default Button
