import React from 'react'
import { useEffect, useState } from "react";

const Effect = () => {
   const [message, setmessage] = useState("loading...")
   const [count, setCount] = useState(0)

   const [pageName , setPageName ] = useState("home")

   useEffect(() => {
    setTimeout(() => {
       setmessage("welcome to this page") 
    }, 2000);
   
    
   }, [])


   useEffect(() => {
    

    document.getElementById("tab-title").textcontent =`count ${count}`;
   }, [count])
   
   

   useEffect(() => {
   document.title = `  you are on ${pageName}`;

   console.log(`title updated to ${pageName}`)
   }, [pageName])
   

  return (
    <div>
     {message} 

     <h1 id="tab-title"> {count} </h1>
     <button onClick={() => setCount(count + 1)}> add  </button>



     <h2> you are on {pageName}  </h2>
     <button onClick={() => setPageName('Home')}> Home  </button>
     <button onClick={() => setPageName('about')}> about  </button>
    </div>
  )
}

export default Effect



 