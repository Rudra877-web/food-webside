import React, {useEffect, useState} from "react";
import { Link } from "react-router-dom";
import API from "../utils/api";

export default function Home(){
  const [dest, setDest] = useState([]);
  useEffect(()=>{
    API.get("/destinations").then(r=>setDest(r)).catch(()=>setDest([]));
  },[]);
  return (
    <div>
      <section className="hero">
        <div className="left">
          <h1>Explore The Earth</h1>
          <p>Discover new places and experience the beauty of nature.</p>
          <div style={{marginTop:16}}>
            <Link to="/destinations"><button className="btn">Get Started</button></Link>
          </div>
        </div>
        <div className="right">
          <img src="/src/placeholder-hero.jpg" alt="hero" style={{width:"100%",borderRadius:12,boxShadow:"0 8px 24px rgba(2,6,23,0.06)"}} />
        </div>
      </section>

      <h2 style={{marginTop:24}}>Popular Destinations</h2>
      <div className="card-grid">
        {dest.map(d=>(
          <div key={d.id} className="card">
            {d.imageUrl && <img src={"http://localhost:5000"+d.imageUrl} alt={d.title} />}
            <h3 style={{marginTop:8}}>{d.title}</h3>
            <p style={{color:"#6b7280"}}>{d.location}</p>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
              <div style={{fontWeight:700}}>₹{d.price}</div>
              <Link to={"/destinations/"+d.id}><button className="btn">View</button></Link>
            </div>
          </div>
        ))}
      </div>
      <div className="footer">Made with ❤️ — Travel Project demo</div>
    </div>
  );
}