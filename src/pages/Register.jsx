import React, {useState} from "react";
import API from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const navigate = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    try{
      const res = await API.post("/auth/register", { name, email, password });
      localStorage.setItem("token", res.token);
      navigate("/");
    }catch(err){ alert("Register failed"); }
  };
  return (
    <div style={{maxWidth:420}}>
      <h2>Register</h2>
      <form className="form" onSubmit={submit}>
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} style={{width:"100%",padding:8,marginTop:6}} />
        <label style={{marginTop:8}}>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",padding:8,marginTop:6}} />
        <label style={{marginTop:8}}>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%",padding:8,marginTop:6}} />
        <div style={{marginTop:10,textAlign:"right"}}>
          <button className="btn" type="submit">Create</button>
        </div>
      </form>
    </div>
  );
}