import React, {useEffect, useState} from "react";
import API from "../utils/api";

export default function Dashboard(){
  const [bookings,setBookings] = useState([]);
  useEffect(()=>{
    const token = localStorage.getItem("token");
    if (!token) return;
    API.get("/bookings", token).then(r=>setBookings(r)).catch(()=>setBookings([]));
  },[]);
  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        <h3>Your Bookings</h3>
        {bookings.map(b=>(
          <div className="card" key={b.id} style={{marginBottom:8}}>
            <div><strong>{b.destination?.title || "Unknown"}</strong></div>
            <div>Date: {b.travelDate}</div>
            <div>Status: {b.status}</div>
          </div>
        ))}
        {bookings.length===0 && <div style={{color:"#6b7280"}}>No bookings yet.</div>}
      </div>
    </div>
  );
}