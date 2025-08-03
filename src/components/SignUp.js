import React,{useState} from 'react';import axios from 'axios'; 
export default function SignUp(){const [form,setForm]=useState({});const 
submit=()=>axios.post('/api/auth/register',form).then(r=>alert(r.data.message));return(<div><input 
placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/><input 
placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/><input 
type="password" placeholder="Password" 
onChange={e=>setForm({...form,password:e.target.value})}/><button onClick={submit}>Sign 
Up</button></div>); 
} 
 
