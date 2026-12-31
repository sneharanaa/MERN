import { useState } from 'react'

import './App.css'
import BOOK from './component/BOOK'
// import Display from './component/Display'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BOOK/>
      {/* <hr />
      <Display/> */}
    </>
  )
}

export default App
