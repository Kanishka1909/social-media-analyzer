import React from "react";

export default function Loader() {
  return (
    <div style={{display:"flex",gap:12,alignItems:"center",marginTop:12}}>
      <div style={{width:20,height:20,border:"3px solid rgba(255,255,255,0.08)",borderTop:"3px solid #60a5fa",borderRadius:999,animation:"spin 1s linear infinite"}}/>
      <div style={{color:"var(--muted)"}}>Processing — this may take a few seconds...</div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
