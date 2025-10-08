"use client";
import React from 'react'
import { useRouter } from 'next/navigation'

const Welcome = () => {
  const router = useRouter();

  return (
    <div className='flex flex-col items-center '>
      <div className='flex  '>
        <h1 className='text-white font-bold text-8xl p-2'>Cv Analyzer By kalhara</h1>
      </div>
      <div className='flex p-5'>
        <button
          type="button"
          onClick={() => router.push('/analyze')}
          className='bg-emerald-500 text-white font-bold text-3xl p-7 rounded-2xl cursor-pointer'
        >
          Get Started
        </button>
      </div>
    </div>
  )
}

export default Welcome