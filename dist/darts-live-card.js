class DartsWM extends HTMLElement {
 setConfig(c){this.cfg=c;this.last=null}
 getCardSize(){return 6}
 set hass(h){
 const obj=k=>h.states["sensor.dartswm_"+k], val=k=>obj(k)?.state,
 live=h.states["binary_sensor.dartswm_live"]?.state==="on",
 items=k=>obj(k)?.attributes.items||[], compact=this.cfg?.layout==="compact";
 const signature=JSON.stringify([live,...Object.keys(h.states).filter(k=>k.startsWith("sensor.dartswm_")).map(k=>h.states[k].last_updated)])
 if(signature===this.last)return;this.last=signature;
 const card=document.createElement("ha-card");this.replaceChildren(card);
 card.style.cssText="padding:20px;overflow:auto";
 const row=(a,b="",c="",size=15,color="inherit")=>{
 const div=document.createElement("div");
 div.style.cssText="display:grid;grid-template-columns: minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px;padding:8px 0;font-size:"+size+"px;color:"+color;
 [a,b,c].forEach((v,i)=>{const s=document.createElement("span");s.style.cssText="overflow-wrap:anywhere;text-align:"+["left","center","right"][i]+";"+(i===1?"font-size:13px;color:var(--secondary-text-color)":"font-weight:600");s.textContent=[undefined,null,"unknown","unavailable"].includes(v)?"–":v;div.append(s)});card.append(div)};
 row("Darts-WM",live?"🔴 LIVE":"",val("status")||"Sensor fehlt",16,"var(--primary-color)");
 if(live){
 for(const [k,l,n] of [["player","",16],["sets","Sätze",34],["legs","Legs",23],["average","Average",16],["max180","180er",16],["checkout","Checkout",16]]){
 if(compact&&n<20&&k!=="player")continue;
 row(val(k+"_1"),l,val(k+"_2"),n,k==="legs"?"var(--primary-color)":"inherit")}
 }else row("Kein Live-Spiel");
 if(!compact){
 row("Spielplan","",items("schedule").length);
 for(const name of items("schedule"))row("",name);
 const results=items("results");row("Ergebnisse","",results.length);
 const wins=new Map();
 for(const r of results){const w=r.name.split(" – ")[0];wins.set(w,(wins.get(w)||0)+1)}
 if(results.length){row("Siege im Archiv");for(const [w,n] of [...wins].sort((a,b)=>b[1]-a[1]).slice(0,5))row(w,"",n)}
 for(const r of results)row(r.date,r.name,r.score,13);
 }
 }
}
if(!customElements.get("darts-live-card"))customElements.define("darts-live-card",DartsWM);
