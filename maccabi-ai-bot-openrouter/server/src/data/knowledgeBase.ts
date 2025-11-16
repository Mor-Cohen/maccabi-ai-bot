
import players from "./players.json";
import titles from "./titles.json";
import derbies from "./derbies.json";
import songs from "./songs.json";

export function searchKnowledgeBase(q:string){
  q=q.toLowerCase();
  return {
    players: players.filter(p=>p.fullName.toLowerCase().includes(q)),
    titles: titles.filter(t=>t.notes.toLowerCase().includes(q)),
    derbies: derbies.filter(d=>d.shortSummary.toLowerCase().includes(q)),
    songs: songs.filter(s=>s.title.toLowerCase().includes(q))
  };
}

export function buildContext(results:any){
  let out=[];
  if(results.players.length){
    out.push("שחקנים:");
    results.players.forEach(p=>out.push(`- ${p.fullName}, ${p.position}`));
  }
  if(results.titles.length){
    out.push("תארים:");
    results.titles.forEach(t=>out.push(`- ${t.season}, ${t.position}`));
  }
  if(results.derbies.length){
    out.push("דרבים:");
    results.derbies.forEach(d=>out.push(`- ${d.score}, ${d.shortSummary}`));
  }
  if(results.songs.length){
    out.push("שירים:");
    results.songs.forEach(s=>out.push(`- ${s.title}`));
  }
  return out.join("\n");
}
