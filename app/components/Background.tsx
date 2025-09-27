import React from 'react'
import Welcome from './Welcome' 

const Background = () => {
  return (
    <main className='min-h-screen flex bg-[#1F202A] overflow-hidden relative isolate items-center justify-center'>
      
        <span 
          aria-hidden = "true"
          className='absolute -top-10 -left-30 h-80 w-80 bg-gray-400 rounded-full'></span>
        <span 
          aria-hidden = "true"
          className='absolute -top-10 -right-30 h-80 w-80 bg-gray-400 rounded-full'></span>
        <div className='relative z-10 '>
            <Welcome />
        </div>
        <span 
        aria-hidden = "true"
        className='absolute top-150 left-150 h-80 w-80 bg-gray-400 rounded-full'></span>
      
    </main>
  )
}

export default Background