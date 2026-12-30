import { useEffect, useState } from "react"
import { Outlet, useNavigate } from "react-router";

const Layout=()=>{
    const[user,setUser]=useState(null);
    const[error,setError]=useState("");
    const navigate=useNavigate();
    useEffect(()=>{
        const loadUser=async()=>{
            try {
                const res=await fetch("/api/auth/me");
                if(res.status===401) return navigate("/login");
                const data=await res.json();
                if(!res.ok) return setError(data.message);
                setUser(data);
            } catch (error) {
                console.error("LAYOUT ERROR:", error);
                setError("Not Connected to server");
            }
        }
        loadUser();
    },[navigate]);
    
    const handleLogout=async()=>{
      try {
        const res=await fetch("/api/auth/logout",{method:"POST"});
        if(!res.ok) return setError("Logout failed");
        navigate("/login");
      } catch (error) {
        setError("Cannot be Connected to server");
      }
    }
    if(error) return <p>{error}</p>
    if(!user) return <p>Loading</p>
    return(
        <>
          <nav>
            <span>Hi {user.name}</span>
            <button type="button" onClick={handleLogout}>Logout</button>
          </nav>
          <Outlet/>
        </>

    )
}
export default Layout