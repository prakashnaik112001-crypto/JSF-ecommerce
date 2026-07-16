import React,{useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Navigate } from 'react-router-dom'
const Login = () => {
  const[Email,setEmail] = useState("")
  const[Password,setPassword] = useState("")
  const Navigate=useNavigate()
  function Login(e){
    e.preventDefault()
    axios.get("http://localhost:3000/users")
    .then(x=>{
      let a = x.data
      let result = a.find((x)=>{
        return (x.Email===Email && x.Password===Password)
      })

      if(result){
        toast.success("Login Success")
        localStorage.setItem("userID",result.id)
          localStorage.setItem("isLogged",true)
            localStorage.setItem("userName",result.Name)
            Navigate('/dash')
      }
      else{
        toast.error("Invalid credentials")
      }
    })
    .catch(err=>toast.error("Login Failed"))
  }

  return (
  <div className="form-container">
       <form onSubmit={Login}>
        <h2>Login</h2>
        <input type="text" placeholder='Enter Email' required value={Email} onChange={(e)=>setEmail(e.target.value)} />
        <br />
        <input type="text" placeholder='Enter Password' required  value={Password} onChange={(e)=>setPassword(e.target.value)}/>
        <br />
        <br />
        <button className='Log'>Login</button>
        <p>New user?
            <Link to={'/Signup'}>Signup</Link>
        </p>
        </form> 
    </div>
  )
}

export default Login