import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { UserDataContext } from '../context/UserData'


const UserDetailsPage = () => {
    const {userId}=useParams()
    const {userData}=useContext(UserDataContext)
    console.log(userData);
    console.log(userId);

    const user= userData.find((u)=>(
         u.id==Number(userId)
    ))
    console.log("id--->",user);
    
    
  return (
    <div>
        <div>
      <h2>User Details</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
        </div>
    </div>
  )
}

export default UserDetailsPage