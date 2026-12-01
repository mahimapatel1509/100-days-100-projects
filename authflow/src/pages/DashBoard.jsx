import React from 'react'
import {  useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashBoard() {
    const {user,LogOut} = useAuth();
    const navigate = useNavigate()

const handleLogout = () =>{
    LogOut();
    navigate("/login")
}

  return (
    <>
   <div>
     <h1>DashBoard</h1>
      <h3>welcome {user?.firstName}</h3>
<h4>username {user?.username}</h4>
<button onClick={handleLogout}>Logout</button>
   </div>
    </>
  )
}
