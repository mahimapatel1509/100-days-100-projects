import React from 'react'
import { NavLink } from "react-router";

export default function SideBar() {
  return (
    <>
        
      <nav className='flex justify-start gap-4 '>
        <NavLink to="/Overview">Overview</NavLink>
        <NavLink to="/Users">Users</NavLink>
        <NavLink to="/Settings">Settings</NavLink>
        
      </nav>
    </>
  )
}
