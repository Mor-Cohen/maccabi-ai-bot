
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.OPENAI_API_KEY;
const BASE_URL = process.env.OPENAI_BASE_URL || "https://openrouter.ai/api/v1";
const MODEL = process.env.OPENAI_MODEL || "meta-llama/llama-3.1-8b-instruct:free";

export type ChatMessage = { role:"system"|"user"|"assistant"; content:string };

export async function callChatModel(messages:ChatMessage[]):Promise<string>{
  if(!API_KEY) throw new Error("Missing OPENAI_API_KEY");

  const body = { model: MODEL, messages };

  const res = await fetch(`${BASE_URL}/chat/completions`,{
    method:"POST",
    headers:{
      "Authorization":`Bearer ${API_KEY}`,
      "Content-Type":"application/json",
      "HTTP-Referer":"http://localhost:5173",
      "X-Title":"maccabi-ai-bot"
    },
    body:JSON.stringify(body)
  });

  if(!res.ok){
    const t=await res.text();
    throw new Error("LLM error: "+t);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}
