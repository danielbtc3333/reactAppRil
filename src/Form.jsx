import React from 'react'
import { useState } from "react";

const Form = () => {
     const [fname, setFname] = useState("")
     const [mname, setMname] = useState("")
     const [lname, setLname] = useState("")
     const [email, setEmail] = useState("")
     const [password, setPassword] = useState("")
     const [cpassword, setCpassword] = useState("")
     const [showPass, setShowPass] = useState(false)
     const [errors, setErrors] = useState({
        fname:"",
        lname:"",
        email:"",
        password:"",
        cpassword:"",
        general:"",
     })


     const handleSubmit = (e) => {
        e.preventDefault()

        let newErrors = {
            fname:"",
        lname:"",
        email:"",
        password:"",
        cpassword:"",
        general:"",
        }

        if (!fname || !lname || !email || !password || !cpassword) {
           newErrors.textContent = "please fill all required feilds" 
        }

        setErrors(newErrors)
     }



  return (
    <div>
        <form onSubmit={handleSubmit}>


           <button type="submit"> submit </button>

        <p>{errors.general} </p>  
        </form>
      
    </div>
  )
}

export default Form
