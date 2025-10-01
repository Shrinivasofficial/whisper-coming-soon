import React from 'react'

const Navbar = () => {
  return (
    <nav className="w-full px-8 py-4 text-white">
      <div className="flex items-center justify-between relative pb-4">
        <h1 className="text-xl font-medium tracking-wide font-['DM_Serif_Display']">Whisper</h1>
        <button className="bg-white text-black px-4 py-2 rounded-full font-light hover:text-white hover:border border-white hover:bg-transparent transition duration-300 font-['Raleway]">
        In the Works
        </button>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white opacity-60"></div>
      </div>
    </nav>
  )
}

export default Navbar
