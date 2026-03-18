import React, {useEffect, useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../utils/api";

export default function DestinationDetail(){
  const { id } = useParams();
  const [dest, setDest] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const navigate = useNavigate();

  useEffect(()=>{
    API.get("/destinations/"+id).then(r=>setDest(r)).catch(()=>setDest(null));
    API.get("/reviews/"+id).then(r=>setReviews(r)).catch(()=>setReviews([]));
  },[id]);

  const book = async ()=>{
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    try{
      await API.post("/bookings", { destinationId: id, travelDate: new Date().toISOString().slice(0,10) }, token);
      alert("Booked!");
      navigate("/dashboard");
    }catch(err){ alert("Booking failed"); }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    try{
      await API.post("/reviews", { destinationId: id, rating, comment }, token);
      const res = await API.get("/reviews/"+id);
      setReviews(res);
      setComment(""); setRating(5);
    }catch(err){ alert("Cannot post review"); }
  };

  if (!dest) return <div>Loading...</div>;
  return (
    <div>
      <h1>{dest.title}</h1>
      {dest.imageUrl && <img src={"http://localhost:5000"+dest.imageUrl} alt="" style={{width:"100%",borderRadius:8,marginTop:12}} />}
      <p style={{marginTop:12}}>{dest.description}</p>
      <div style={{marginTop:12}}><strong>Price:</strong> ₹{dest.price}</div>
      <div style={{marginTop:12}}>
        <button className="btn" onClick={book}>Book Now</button>
      </div>

      <h2 style={{marginTop:24}}>Reviews</h2>
      <div>
        {reviews.map(r=>(
          <div key={r.id} className="card" style={{marginBottom:8}}>
            <strong>{r.userName}</strong> ⭐{r.rating}
            <p>{r.comment}</p>
          </div>
        ))}
      </div>

      <form onSubmit={submitReview} className="form" style={{marginTop:12}}>
        <label>Rating</label>
        <select value={rating} onChange={e=>setRating(+e.target.value)} style={{width:"100%",padding:8,marginTop:6}}>
          {[1,2,3,4,5].map(n=> <option key={n} value={n}>{n}</option>)}
        </select>
        <label style={{marginTop:8}}>Comment</label>
        <textarea value={comment} onChange={e=>setComment(e.target.value)} style={{width:"100%",padding:8,marginTop:6}} />
        <div style={{marginTop:8, textAlign:"right"}}>
          <button className="btn" type="submit">Submit Review</button>
        </div>
      </form>
    </div>
  );
}