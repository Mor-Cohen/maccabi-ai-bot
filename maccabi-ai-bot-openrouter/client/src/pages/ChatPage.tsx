
import React,{useState} from "react";

export const ChatPage=()=>{
  const [msg,setMsg]=useState("");
  const [list,setList]=useState<any[]>([]);

  async function send(){
    const api=import.meta.env.VITE_API_URL || "http://localhost:3001";
    const res=await fetch(api+"/api/chat",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({message:msg})
    });
    const data=await res.json();
    setList(l=>[...l,{role:"user",text:msg},{role:"bot",text:data.reply}]);
  }

  return <div style={{direction:"rtl",padding:"20px"}}>
    <h1>בוט מכבי (OpenRouter)</h1>
    {list.map((m,i)=><div key={i}>{m.role}: {m.text}</div>)}
    <input value={msg} onChange={e=>setMsg(e.target.value)}/>
    <button onClick={send}>שלח</button>
  </div>;
};
