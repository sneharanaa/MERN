import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Registration from './components/Registration'
import {BrowserRouter , Route , Routes , Link} from 'react-router-dom';
import Login from './components/Login'
import Doctor from './components/Doctor'
import Patient from './components/Patient'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <h1>hello</h1>
      <Link to='/register'>Register</Link><br />
      <Link to='/login'>Login</Link><br />
      <Link to='/doctor'>Doctor Dashboard</Link><br />
      <Link to='/patient'>Patient Dashboard</Link>
      
      <Routes>
        <Route path='/register' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/doctor' element={<Doctor/>}/>
        <Route path='/patient' element={<Patient/>}/>
      </Routes>
      
     </BrowserRouter>
    </>
  )
}

export default App
