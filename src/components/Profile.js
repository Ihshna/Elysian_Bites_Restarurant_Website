import React from 'react'; 
export default function Profile({user}){ 
  return (<div><h2>Welcome, {user.name}</h2><p>Points: {user.points}</p></div>); 
} 
 
