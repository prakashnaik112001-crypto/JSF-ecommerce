import React,{useState} from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
const Signup = () => {
  const [Name,setName] = useState("")
  const[Email,setEmail] = useState("")
  const[Phone,setPhone] = useState("")
  const[Password,setPassword] = useState("")

  function Signup(e){
    e.preventDefault()
    const data = {Name,Email,Phone,Password}
    axios.post("http://localhost:3000/users",data)
    .then(()=>{
       toast.success("Signup done...")
       setName("")
       setEmail("")
       setPhone("")
       setPassword("")
    })
    .catch(err=>toast.error("Failed to Signup"))
  }
  return (
   <>
    
    <div className="form-container">
       <form onSubmit={Signup}>
        <h2>Signup</h2>
        <input type="text" placeholder='Enter Name' required value={Name} onChange={(e)=>setName(e.target.value)} />
        <br />
        <input type="text" placeholder='Enter Email' required value={Email} onChange={(e)=>setEmail(e.target.value)}/>
        <br />
        <input type="text" placeholder='Enter Phone No' required value={Phone} onChange={(e)=>setPhone(e.target.value)}/>
        <br />
        <input type="text" placeholder='Enter Password' required value={Password} onChange={(e)=>setPassword(e.target.value)}/>
        <br />
        <button>Signup</button>
        <p>Are you existing user?
            <Link to={'/Login'}>Login</Link>
        </p>
        </form> 
    </div>
   </>
  )
}

export default Signup