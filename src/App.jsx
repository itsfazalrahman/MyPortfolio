
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navebar from './components/Navebar'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navebar />
      <Routes>
        <Route path='/' element={<Home/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
