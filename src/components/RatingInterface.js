import React,{useState} from 'react';import axios from 'axios'; 
export default function RatingInterface({userId}){ 
  const [rating,setRating]=useState(5),[comment,setComment]=useState(''); 
  const submit=()=>axios.post('/api/reviews',{userId,rating,comment}); 
  return (<div><h3>Rate Us</h3><select value={rating} 
onChange={e=>setRating(e.target.value)}>{[1,2,3,4,5].map(n=><option key={n} 
value={n}>{n}</option>)}</select><textarea value={comment} 
onChange={e=>setComment(e.target.value)}/><button onClick={submit}>Submit</button></div>); 
} 
 
