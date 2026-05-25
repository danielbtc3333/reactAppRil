import React from 'react'

const UserCard = ({user}) => {
  //javascript logic


  return (
    <div>

        //embed javascript html 
      <h1> {user.name} </h1>
      <p> {user.age} years old </p>

      {user.isAdmin && <p>admin priviledges </p>}
    </div>
  )
}

export default UserCard
