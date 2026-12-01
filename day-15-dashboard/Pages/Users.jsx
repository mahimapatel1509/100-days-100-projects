import React from 'react'
import users from '../data/User'

export default function Users() {
  return (
    <>
      <div className='flex gap-5 justify-center'>
        {users.map((item)=>{
          return <div key={item.id} className='h-60 w-60  text-center rounded border py-8 px-5'>
            <h1 className='text-2xl'>{item.name}</h1>
            <p className='my-3'>{item.email}</p>
            <p className='font-bold'>{item.role}</p>
            <button className='border py-2 px-3 rounded mt-3'>View {item.name}</button>
          </div>
        })}
      </div>
    </>
  )
}
