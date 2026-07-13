import { useState } from 'react'
import './App.css'
import AddDonor from './components/AddDonor'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddDonor/>
    </>
  )
}

export default App
