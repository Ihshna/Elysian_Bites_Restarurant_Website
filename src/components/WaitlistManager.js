import React from 'react'; 
export default function WaitlistManager({bookings}){ 
  const waiting=bookings.filter(b=>b.status==='waiting'); 
  return (<div><h3>Waitlist</h3><ul>{waiting.map(w=><li key={w._id}>{w.user.name} - party of 
{w.partySize}</li>)}</ul></div>);
}