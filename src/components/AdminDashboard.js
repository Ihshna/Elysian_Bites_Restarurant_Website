import React,{useState,useEffect} from 'react';import axios from 'axios'; 
export default function AdminDashboard(){ 
  const [orders,setOrders]=useState([]),[menu,setMenu]=useState([]),[res,setRes]=useState([]); 
  
useEffect(()=>{axios.get('/api/orders').then(r=>setOrders(r.data));axios.get('/api/menu').then(r=>setMenu(r.data));axios.get('/api/booking').then(r=>setRes(r.data));},[]); 
  return (
  <div>
    <h2>Admin Dashboard</h2>
    <section>
      <h3>Orders</h3>{orders.map(o=><div
key={o._id}>{o._id} - {o.status}</div>)}</section><section><h3>Menu</h3>{menu.map(m=><div 
key={m._id}>{m.name}</div>)}</section><section><h3>Reservations</h3>{res.map(r=><div 
key={r._id}>{r.user} - {r.status}</div>)}</section><section><h3>Support</h3><p>Email: 
support@Elysian bites.com</p></section></div>); 
} 
 