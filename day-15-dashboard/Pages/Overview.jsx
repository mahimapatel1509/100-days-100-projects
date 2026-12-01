import React from 'react'
import UserData from '../data/User'
import users from '../data/User'

export default function Overview() {
  return (
    <>
     <h1 className='text-2xl text-center m-5'>Overview</h1> 
     
     
         <div className='text-center'>
          
          <div className='flex gap-5 justify-center '>
            <div className='border   px-9 py-5 rounded'>
              <h1>{users.length}</h1>
              <p>Total users</p>
            </div>
            <div className='border  px-9 py-5 rounded '>
                 <h1>4 Pages</h1>
              <p>Pages</p>
            </div>
          </div>
    
      
      <p className='m-5'>Welcome to your dashboard.</p>
     </div>
    </>
  )
}
