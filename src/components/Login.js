import React,{useState} from 'react';import axios from 'axios'; 
export default function Login({onLogin}){const [creds,setCreds]=useState({});const 
submit=()=>axios.post('/api/auth/login',creds).then(r=>onLogin(r.data));return(<div><input 
placeholder="Email" onChange={e=>setCreds({...creds,email:e.target.value})}/><input 
type="password" placeholder="Password" 
onChange={e=>setCreds({...creds,password:e.target.value})}/><button 
onClick={submit}>Login</button></div>); 
} 
 
