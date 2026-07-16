import React from 'react'
import Homepage from './pages/Homepage'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import { Routes,Router, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import productDetails from './pages/productDetails'
const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/Signup' element={<Signup/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/dash' element={<Dashboard/>}/>
      <Route path='/productDetails/:id' element={<productDetails/>}/>
    </Routes>
    </>
  )
}

export default App