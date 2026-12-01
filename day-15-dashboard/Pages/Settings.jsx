import React, { useState } from 'react'

export default function Settings() {
    const [notifications, setNotifications] = useState(true);
  return (
    <>
      <section className='mt-10 text-center '>
        <h1 className='text-2xl '>Settings</h1>
        
        <label className='mt-10' >
          <input type="checkbox" onChange={(e)=>{setNotifications(e.target.checked)}} checked={notifications}  />
          Enable Notifications
        </label>
            <p>
        Notifications are {notifications ? "ON" : "OFF"}
      </p>
     
      </section>
    </>
  )
}
