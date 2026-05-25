import React from 'react'
import Button from './Button'
import {useState} from "react"
const Profile = () => {

    const [user, setuser] = useState({name:"john", age:26})

     const updateUser = () => {
        setuser({...user, name:"jane"})
     }

    const users = [
        {id:1, name:"john"},
        {id:2, name:"jane"},
        {id:3, name:"Bob"},
        {id:4, name:"dave"},
    ]


  return (
    <div>
      
    <ul>
{users.map(user => (
    <li key={user.id}>  {user.name} </li>
))}
        </ul>


        <Button/>

        <p>name   {user.name} </p>
        <p> age    {user.age}</p>
        <button onClick={updateUser}> changename </button>
    </div>

  )
}

export default Profile
