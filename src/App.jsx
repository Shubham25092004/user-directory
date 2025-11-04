import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import UserDetails from './components/UserDetails'
import UserListt from './components/UserListt'

function App() {

  return (
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<UserListt />}></Route>
      <Route path='/:userId' element={<UserDetails />}></Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App
