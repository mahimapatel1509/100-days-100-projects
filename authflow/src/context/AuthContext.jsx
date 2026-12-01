import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken"))
  const [loading, setLoading] = useState(true);

//   login

  const login = async (username, password) => {
    const response = await fetch("https://dummyjson.com/auth/login", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }
    localStorage.setItem("accessToken", data.accessToken);
    setAccessToken(data.accessToken);
    setUser(data);

    return data;
  };

//   get single user

useEffect(()=>{
    const getCurrentUser = async ()=>{
        const token = localStorage.getItem("accessToken")
        if(!token){
            setLoading(false)
            return;
        }
        try {
          const response = await fetch( "https://dummyjson.com/auth/me",
           {
             headers:{
              Authorization: `Bearer ${token},`
            }
           }
          )

           if(!response.ok){
            throw new Error("Invalid or expired token")
           }
           const data = await response.json()
           setUser(data)
           setAccessToken(token)
        
        } catch (error) {
          localStorage.removeItem("accessToken")
          setUser(null)
          setAccessToken(null)
        }finally{
          setLoading(false)
        }
    }


    getCurrentUser()
},[])

// logout

const LogOut = ()=>{
  localStorage.removeItem("accessToken")
  setUser(null)
  setAccessToken(null)
}
//  SHARE AUTH DATA
  const value = { user, accessToken, loading, login, LogOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
