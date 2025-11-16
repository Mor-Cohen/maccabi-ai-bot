
import { Router } from "express";
import { callChatModel } from "../config/aiConfig";
import { searchKnowledgeBase, buildContext } from "../data/knowledgeBase";

export const chatRouter = Router();

chatRouter.post("/chat", async(req,res)=>{
  try{
    const {message, persona="fan"} = req.body;
    const kb=searchKnowledgeBase(message||"");
    const ctx=buildContext(kb);

    const sys=[
      "אתה בוט מומחה למכבי תל אביב.",
      "ענה תמיד בעברית.",
      "הקשר מבסיס הידע:",
      ctx
    ].join("\n");

    const reply=await callChatModel([
      {role:"system",content:sys},
      {role:"user",content:message}
    ]);

    res.json({reply});
  }catch(e:any){
    res.status(500).json({error:e.message});
  }
});
