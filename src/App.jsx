import { useState } from 'react'
import './App.css'
import AddDonor from './components/AddDonor'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewDonor from './components/ViewDonor'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <BrowserRouter>
    <Routes>
  <Route index element={<AddDonor />} />
  <Route path="/" element={<AddDonor />} />
  {/* <Route path="search" element={<Searchreg />} />
  <Route path="delete" element={<Deletereg />} /> */}
  <Route path="view" element={<ViewDonor />} />
</Routes>
     </BrowserRouter>
    </>
   
  )
}

export default App
