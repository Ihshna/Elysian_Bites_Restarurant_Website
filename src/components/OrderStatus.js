import React,{useEffect,useState} from 'react';import axios from 'axios'; 
export default function OrderStatus({orderId}){ 
  const [status,setStatus]=useState(''); 
  
useEffect(()=>{axios.get(`/api/orders/${orderId}/status`).then(r=>setStatus(r.data.status));},[orderId]
 ); 
  return (<div><h3>Order Status: {status}</h3></div>); 
} 