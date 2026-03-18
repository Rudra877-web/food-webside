import React, {useState} from "react";
import API from "../utils/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const navigate = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.token);
      navigate("/");
    }catch(err){ alert("Login failed"); }
  };
  return (
    <div style={{maxWidth:420}}>
      <h2>Login</h2>
      <form className="form" onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",padding:8,marginTop:6}} />
        <label style={{marginTop:8}}>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%",padding:8,marginTop:6}} />
        <div style={{marginTop:10,textAlign:"right"}}>
          <button className="btn" type="submit">Login</button>
        </div>
      </form>
      <div style={{marginTop:8}}>No account? <Link to="/register">Register</Link></div>
    </div>
  );
}