import React from 'react'
import ComingSoon from './Components/ComingSoon'
import Navbar from './Components/Navbar'

const App = () => {
  return (
    <div className="min-h-screen w-screen bg-gradient-to-b from-[#f04855] via-[#0a0a0a] to-black flex flex-col">
      <Navbar />
      <ComingSoon />
    </div>
  )
}

export default App
