import React, { useState } from 'react'

function Score() {

    const[score,setScore]=useState(0);
    

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-400 to-pink-500'>
        <div className='bg-white p-10 rounded-2xl shadow-2xl shadow-green-700 text-center w-[350px]'>
            <h2 className='text-2xl font-bold text-gray-700 mb-2'>
                Cricket Score
            </h2>
            <p className='text-gray-500 mb-6'>State Example Using <br/>
                <span className='font-bold'>Usesate()</span>
            </p>
            <h1 className='text-7xl font-extrabold text-blue-600 mb-8'>{score}</h1>

            <button className='border-black border-2 px-8 py-2 rounded-3xl hover:bg-black hover:text-white active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)]' 
            onClick={()=>{
                setScore(score+1);
            }}>Increment</button>

            <button className='border-black border-2 px-8 py-2 rounded-3xl hover:bg-black hover:text-white active:scale-95 transition-all duration-200 shadow-[0_0_10px_rgba(0,0,0,1)]' 
            onClick={()=>{
                setScore(score-1);
            }}>Decrement</button>

        </div>
    </div>
  )
}

export default Score