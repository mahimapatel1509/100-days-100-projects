import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");
     const [loading, setLoading] = useState(false);

const {login} = useAuth();
const navigate = useNavigate();

const handleSubmit = async(e)=>{
    e.preventDefault();
    setLoading(true);
    setError("")
    try {
        await login(username,password);
        navigate("/dashboard");
    } catch (error) {
        setError(error.message || "Login failed");
    }finally{
        setLoading(false);
    }
}

  return (
    <>
    <div>
        <h1>Login</h1>

  <form onSubmit={handleSubmit}>
<input type="text" name="username" id="username" value={username} onChange={(e) => setUsername(e.target.value)} /> <br />

<input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} /> <br />

<button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          {error && <p style={{color:"red"}}>{error}</p>}
      </form>

    </div>
    
    </>
  )
}
