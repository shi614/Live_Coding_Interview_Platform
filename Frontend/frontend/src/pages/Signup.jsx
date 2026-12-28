import { useState } from "react";
import { useNavigate } from "react-router";

const Signup = () => {
  const[email,setEmail]=useState("");
  const[name,setName]=useState("");
  const[password,setPassword]=useState("");
  const[error,setError]=useState();
  const navigate=useNavigate();
  
  const handleSubmit= async(e)=>{
        e.preventDefault();
        setError("");
        try {
            const res=await fetch("/api/auth/signup",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({email,name,password})
            });
            const data=await res.json();
            if(!res.ok) return setError(data.message);
            navigate("/login");
        } catch (error) {
            setError("An error occurred while signing up");
        }
  }
  return (
    <form onSubmit={handleSubmit}>
        <h1>Signup</h1>
        <input type="text" placeholder="Name" value={name}
            onChange={(e)=>setName(e.target.value)}/>
        <input type="email" placeholder="Email" value={email}
          onChange={(e)=>setEmail(e.target.value)}/>
        <input type="password" placeholder="Password" value={password}
        onChange={(e)=>setPassword(e.target.value)}/>      
        {error && <p>{error}</p>}
        <button type="submit">Signup</button>
        <p>Already have an account? <button type="button" onClick={() => navigate("/login")}>Login</button></p>
    </form>
  )
}
export default Signup;