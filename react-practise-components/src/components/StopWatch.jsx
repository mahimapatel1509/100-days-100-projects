import React, { useRef, useState } from 'react'

export default function StopWatch() {
    const [time,setTime] = useState(0)
    const intervalId = useRef(null)

    

    const handleStart = ()=>{
        if(intervalId.current != null){
            return
        }

intervalId.current =  setInterval(()=>{
    setTime(prev => prev+1)
},1000)
    }

    const stopTime = ()=>{
    clearInterval(intervalId.current)
}

const restartTime = ()=>{
     clearInterval(intervalId.current)
    setTime(0)
}

  return (
    <>
      <h1>{time}</h1>
     <div className='flex gap-4'>
         <button className='bg-blue-500 px-2 py-2 rounded' onClick={handleStart}>Start</button>
      <button className='bg-red-500 px-2 py-2 rounded' onClick={stopTime} >Stop</button>
      <button className='bg-green-500 px-2 py-2 rounded' onClick={restartTime} >Restart</button>
     </div>
    </>
  )
}
