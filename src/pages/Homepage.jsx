import React from 'react'
import { useNavigate } from 'react-router-dom'
const Homepage = () => {
    const navigate = useNavigate()
  return (
   <>
   <div  className='container'>
   <button onClick={()=>{navigate("/Signup")}}><h2>Signup</h2></button>
   <button onClick={()=>{navigate("/Login")}}><h2>Login</h2></button>
   </div>
   </>
  )
}

export default Homepage