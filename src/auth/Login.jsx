import React, { useContext, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import Home from '../components/Home'

const Login = () => {
    const [input ,setInput]=useState("")
    const user=useContext(UserContext)
    const navigate=useNavigate()
    console.log(user);
    
    const handleSubmit=(e)=>{
        e.preventDefault()
        user.login(input)
        navigate("/home")
        setInput("")

    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name="userName" id="userNAme" placeholder='Enter User Name' value={input} onChange={(e)=>setInput(e.target.value)} />
            <button >submit</button>
        </form>
    </div>
  )
}

export default Login