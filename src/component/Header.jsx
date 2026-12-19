import React from 'react'

const Header = () => {
  return (
    <div className='pt-4 h-20 bg-amber-400'>
      <nav className='flex justify-center items-center gap-18 list-none w-auto p-3 ml-100 mr-100 rounded-full bg-white/30 transition duration-150'>
        <li className='text-black hover:font-bold'>Home</li>
        <li className='text-black hover:font-bold'>About</li>
        <li className='text-black hover:font-bold '>Contact</li>
      </nav>
    </div>
  )
}

export default Header
