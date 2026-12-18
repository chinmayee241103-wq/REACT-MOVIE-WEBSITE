import React from 'react'
import Home from './Home'
import Selectedmovie from './Selectedmovie'
import Error from './Error'
import { Routes, Route } from 'react-router-dom'
import './App.css' 

const App = () => {
  return (
    <div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='movie/:id' element={<Selectedmovie />} />
          <Route path='*' element={<Error />} />
        </Routes>
    </div>
  )
}

export default App
