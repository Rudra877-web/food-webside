import React, {useEffect, useState} from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";

export default function Destinations(){
  const [items, setItems] = useState([]);
  useEffect(()=>{ API.get("/destinations").then(r=>setItems(r)).catch(()=>setItems([])); },[]);
  return (
    <div>
      <h1>Destinations</h1>
      <div className="card-grid">
        {items.map(d=>(
          <div className="card" key={d.id}>
            {d.imageUrl && <img src={"http://localhost:5000"+d.imageUrl} alt={d.title} />}
            <h3>{d.title}</h3>
            <p style={{color:"#6b7280"}}>{d.location}</p>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
              <div style={{fontWeight:700}}>₹{d.price}</div>
              <Link to={"/destinations/"+d.id}><button className="btn">View</button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}