import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route ,Routes} from 'react-router-dom'
import Home from './components/Home'
import RegisterLogin from './components/Register-Login'
import ViewBook from './components/ViewBook'
import AddBook from './components/AddBook'
import Error from './components/Error'

function App() {
   return (
   <Routes>
     <Route path="/" element={<Home/>}></Route>
     <Route path="/Login" element={<RegisterLogin/>}></Route>
     <Route path="/ViewAllBook" element={<ViewBook />} ></Route>
     <Route path="/AddBook" element={<AddBook />}></Route>
     <Route path="*" element ={<Error/>}></Route>
   </Routes>
  )
}

export default App
