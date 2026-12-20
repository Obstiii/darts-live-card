// Darts Live Card 0.2.0
(() => {
const css = `<style>
:host{display:block;--mint:#68f0c1;--sky:#89baff;--muted:#a3b6cc;--line:#ffffff16;--surface:#121e2e}
*{box-sizing:border-box}
ha-card{display:block;background:transparent;border:none;box-shadow:none;container-type:inline-size;color:#f5f8ff;font:500 14px/1.35 var(--ha-font-family-body,system-ui,sans-serif);font-variant-numeric:tabular-nums}
.wrap{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(325px,1fr);gap:16px;max-width:1460px;margin:auto;padding:12px;align-items:start}
main,section{background:var(--surface);border:1px solid var(--line);border-radius:22px;overflow:hidden}
main{background:radial-gradient(ellipse at 12% 0%,#12434480,transparent 55%),radial-gradient(ellipse at 100% 20%,#19396288,transparent 55%),linear-gradient(145deg,#122232,#0d1624)}
header,footer,.line,.group,.badge,.fixture,.between,.pair,.name,.center{display:flex;align-items:center}
header,footer,.line,.between,.fixture{justify-content:space-between;gap:8px}
header,footer{padding:18px 24px;flex-wrap:wrap}
header{border-bottom:1px solid var(--line)}
.group,.pair,.center{gap:9px}
.group{flex-wrap:wrap}
.center{justify-content:center}
.brand{font-size:19px;letter-spacing:-.4px;font-weight:750}
.badge,.label,small{font-size:11px;font-weight:750;text-transform:uppercase;letter-spacing:1.35px}
.label,small,.muted,footer{color:var(--muted)}
.badge{padding:5px 10px;border-radius:8px;background:#ffffff0d;gap:7px;letter-spacing:1px}
.hot{background:#ff607421;color:#ff96a2}
.hot:before{content:"";width:7px;height:7px;background:#ff687e;border-radius:50%;animation:pulse 1.8s infinite}
@keyframes pulse{70%{box-shadow:0 0 0 6px #ff687e00}0%{box-shadow:0 0 0 0 #ff687e80}}
@media(prefers-reduced-motion:reduce){.hot:before{animation:none}}
.arena{max-width:820px;margin:auto;padding:clamp(16px,3cqw,42px) clamp(16px,3.8cqw,54px) 28px}
.trio{display:grid;grid-template-columns:1fr minmax(58px,19%) 1fr;align-items:center;text-align:center;gap:4px}
.trio>*{min-width:0}
.name{justify-content:center;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere;font-weight:700;font-size:clamp(18px,2.1cqw,31px);line-height:1.15;letter-spacing:-.5px}
.flag{display:inline-block;width:25px;height:16px;border-radius:3px;box-shadow:0 0 0 1px #ffffff28;flex:none;vertical-align:middle}
.ico{font-size:11px;letter-spacing:.5px;color:var(--muted)}
.star{color:#ffd47c;font-style:normal}
.german{color:#ffdc95}
.teams .center{height:26px;margin-bottom:9px}
.vs{font-size:14px;letter-spacing:2px;color:var(--muted);font-weight:750}
.score{font-size:clamp(66px,8cqw,116px);font-weight:800;line-height:1.12;letter-spacing:-3px}
.lead,.winner,.winner .german{color:var(--mint)}
.lead{text-shadow:0 0 36px #61faca30}
.legs{font-size:clamp(27px,3.2cqw,42px);font-weight:680;line-height:1.15}
.sets{margin:18px 0 6px}
.stats{border-top:1px solid var(--line);margin-top:27px;padding-top:20px;display:grid;gap:16px}
.stat{display:grid;grid-template-columns:1fr minmax(78px,20%) 1fr;text-align:center;align-items:center;font-size:13px;color:var(--muted)}
.stat b{font-size:20px;color:#f4f8ff}
.stat b:first-child{text-align:left}.stat b:last-child{text-align:right}
.track{height:5px;border-radius:4px;background:#ffffff14;margin-top:6px;overflow:hidden}
.track i{display:block;height:100%;border-radius:inherit;background:var(--mint)}
.right i{background:var(--sky);margin-left:auto}
footer{border-top:1px solid var(--line);font-size:12px;padding-block:14px}
aside{display:grid;gap:14px;min-width:0}
section{padding:17px 20px}
h3{margin:0;font-size:17px;letter-spacing:-.3px}
.line{margin-bottom:10px}
.fixture{padding:11px 0;border-top:1px solid var(--line)}
.fixture:last-child{padding-bottom:1px}
.players{display:grid;gap:5px;flex:1;min-width:0}
.pair{gap:7px;font-size:14px;overflow-wrap:anywhere}
.pair .flag{width:18px;height:12px}
.pair b{margin-left:auto;font-size:15px}
time{font-size:12px;color:var(--muted);min-width:48px}
.clock{color:var(--mint);font-weight:700;font-size:13px;white-space:nowrap}
.next{background:#63f7bd0c;padding:12px;border:1px solid #63f7bd26;border-radius:12px;margin:6px 0}
.tags{display:flex;gap:7px;flex-wrap:wrap}
.tag{background:#ffffff0b;border-radius:8px;padding:6px 10px;overflow-wrap:anywhere}
details{margin-top:13px;border-top:1px solid var(--line);padding-top:12px}
summary{cursor:pointer;color:var(--muted);font-size:13px}
.idle{text-align:center;padding:35px 0}
.idle h2{font-size:30px;margin:12px 0}
.idle .clock{display:block;font-size:36px;margin-top:16px}
.compact{display:block;max-width:740px;padding:0}
.compact .arena{padding:16px}
.compact .score{font-size:54px}
.compact .name{font-size:17px}
.compact .legs{font-size:23px}
@container(max-width:900px){.wrap{grid-template-columns:minmax(0,1fr);max-width:740px;padding:6px}}
@container(max-width:520px){
.wrap{padding:0;gap:12px}
header,footer,section{padding:14px}
.brand{font-size:16px}.badge{font-size:10px;padding:4px 7px}
.label{font-size:10px;letter-spacing:1px}
.name{font-size:17px}
.trio{grid-template-columns:minmax(0,1fr) 48px minmax(0,1fr)}
.group{gap:6px}.sets{margin-top:12px}
.stats{margin-top:19px;padding-top:15px}
.stat b{font-size:17px}.pair{font-size:13px}
.next{flex-wrap:wrap}
}
</style>`;
const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clean = value => [undefined,null,"unknown","unavailable",""].includes(value) ? "" : value;
const key = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
const fallback = {
 de:["Martin Schindler","Gabriel Clemens","Niko Springer","Ricardo Pietreczko","Lukas Wenig","Daniel Klose","Paul Krohne","Leon Weber","Max Hopp","Schindler"],
 eng:["Luke Littler","Luke Humphries","Rob Cross","Michael Smith","Littler","Smith","Humphries","Cross","Stephen Bunting","James Wade","Nathan Aspinall","Chris Dobey"],
 nl:["Michael van Gerwen","Danny Noppert","Gian van Veen","Dirk van Duijvenbode"],
 wls:["Gerwyn Price","Price","Jonny Clayton"],sct:["Gary Anderson","Peter Wright"]
};
const lookup = new Map(Object.entries(fallback).flatMap(([code,names])=>names.map(n=>[key(n),code])));
const tri=(a,b,c,dir="to bottom")=>"linear-gradient("+dir+","+a+" 33.33%,"+b+" 33.33% 66.66%,"+c+" 66.66%)";
const flags={
 de:tri("#090909","#e12a35","#ffce33"),nl:tri("#c42b44","white","#264c99"),
 eng:"linear-gradient(90deg,transparent 42%,#d2223a 42% 58%,transparent 58%),linear-gradient(white 39%,#d2223a 39% 61%,white 61%)",
 sct:"linear-gradient(33deg,transparent 43%,white 44% 56%,transparent 57%),linear-gradient(-33deg,#1358a3 43%,white 44% 56%,#1358a3 57%)",
 at:tri("#ee3349","white","#ee3349"),be:tri("black","#ffdd50","#ed3146","90deg"),
 ie:tri("#169b62","white","#ff883e","90deg"),fr:tri("#193384","white","#ef3746","90deg"),
 pl:"linear-gradient(white 50%,#da1843 50%)"
};

const aliases={deu:"de",ger:"de",germany:"de",england:"eng",netherlands:"nl",ned:"nl",nld:"nl",scotland:"sct",wales:"wls"};
function flag(code){
 const label=escape(code.toUpperCase());
 if(code==="wls")return '<svg class="flag" viewBox="0 0 30 20" aria-label="Wales" role="img"><path fill="white" d="M0 0H30V20H0Z"/><path fill="#00934b" d="M0 10H30V20H0Z"/><path fill="#d3223c" d="M2 5L6 4L5 2L9 5L8 7L11 10L10 3L15 5L20 2L18 6L23 5L18 10Q25 12 26 6L24 6L28 3V9L27 8Q26 14 20 12L24 17H18L20 15L16 13L15 17H11L14 12L10 13L8 17H4L7 15L8 12L3 13L2 10L6 11L5 7L2 7Z"/></svg>';
 if(Object.hasOwn(flags,code))return '<span class="flag" role="img" aria-label="'+label+'" style="background:'+flags[code]+'"></span>';
 if(/^[a-z]{2}$/.test(code))return '<span class="ico">'+[...code].map(c=>String.fromCodePoint(c.charCodeAt(0)+127365)).join("")+' '+label+'</span>';
 return code?'<span class="ico">'+label+'</span>':"";
}
const numeric = s => {
 const str=String(clean(s)).replace("%","").trim().replace(",",".");
 return str!=="" && Number.isFinite(Number(str))?Number(str):null;
};
const fmt = (v,percent=false) => v===null?"–":v.toLocaleString("de-DE",{maximumFractionDigits:2})+(percent?" %":"");
const logo='<svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="#68f0c1" stroke-width="2.4" aria-hidden="true"><circle cx="14" cy="18" r="12"/><circle cx="14" cy="18" r="6"/><path d="M14 18L28 4M23 9V5L27 1V5H31L27 9Z" stroke-linejoin="round"/></svg>';
const split = n=>String(n||"").split(/\s+[–—-]\s+/);
class DartsWM extends HTMLElement {
 constructor(){super();this.attachShadow({mode:"open"});this.open=new Set()}
 setConfig(c){this.cfg=c;this.last=null;if(this.data)this.hass=this.data}
 connectedCallback(){this.timer()}
 disconnectedCallback(){clearInterval(this.clock)}
 getCardSize(){return this.cfg?.layout==="compact"?4:11}
 timer(){
  clearInterval(this.clock);
  const clocks=this.shadowRoot.querySelectorAll("[data-when]");
  if(!this.isConnected||!clocks.length)return;
  const tick=()=>clocks.forEach(el=>{
   const t=Math.ceil(+el.dataset.when-Date.now()/1000);
   const two=n=>String(n).padStart(2,"0");
   el.textContent=t<=0?"Start offen":"in "+(t>=3600?Math.floor(t/3600)+":":"")+two(Math.floor(t/60)%60)+":"+two(t%60);
  });
  tick();this.clock=setInterval(tick,1000);
 }
 set hass(h){
  this.data=h;
  const obj=k=>h.states["sensor.dartswm_"+k], val=k=>clean(obj(k)?.state),attr=k=>obj(k)?.attributes||{};
  const liveObj=h.states["binary_sensor.dartswm_live"];
  const sig=JSON.stringify([liveObj?.state,h.config?.time_zone,...Object.keys(h.states).filter(k=>k.startsWith("sensor.dartswm_")).map(k=>h.states[k].last_updated)]);
  if(sig===this.last)return;
  this.last=sig;
  const compact=this.cfg?.layout==="compact", status=val("status"), meta=attr("status"),live=liveObj?.state==="on";
  const demo=status==="DEMO", fav=meta.favorites||this.cfg?.favorites||[];
  const favorites=(Array.isArray(fav)?fav:String(fav).split(",")).map(s=>String(s).trim()).filter(Boolean);
  const time=(ts,seconds=false)=>new Date(ts).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit",...(seconds?{second:"2-digit"}:{}),timeZone:h.config?.time_zone});
  const stamp=Date.parse(meta.updated_at||obj("status")?.last_updated);
  const results=attr("results").items||[];
  const schedule=attr("schedule");
  const fixtures=schedule.fixtures?.length?schedule.fixtures:(schedule.items||[]).map(name=>({name}));
  const next=fixtures[0],countries=new Map();
  for(const item of [...results,...fixtures,meta])for(const [n,c] of Object.entries(item.countries||{}))countries.set(key(n),key(c).replace(/^gb-/,""));
  function player(name){
   const n=key(name),raw=countries.get(n)||lookup.get(n)||"",code=Object.hasOwn(aliases,raw)?aliases[raw]:raw;
   const star=favorites.some(f=>n.includes(key(f)))?'<i class="star" title="Favorit">★</i>':"";
   const text=escape(name||"–");
   return {icon:flag(code)+star,label:code==="de"?'<span class="german">'+text+'</span>':text};
  }
  const clock=f=>f?.at?'<span class="clock" data-when="'+Number(f.at)+'"></span>':"";
  const heading=(title,n)=>'<div class="line"><h3>'+title+'</h3><span class="badge">'+n+'</span></div>';
  const list=(items,render,id,limit=3)=>items.slice(0,limit).map(render).join("")+(items.length>limit?
    '<details data-id="'+id+'" '+(this.open.has(id)?"open":"")+'><summary>Weitere anzeigen ('+(items.length-limit)+')</summary>'+items.slice(limit).map(render).join("")+'</details>':"");
  function entry(row,i){
   const result=row.score!=null, scores=String(row.score).split(":");
   const players=split(row.name).map((name,j)=>{
    const p=player(name);
    return '<div class="pair '+(result&&!j?'winner':'')+'">'+p.icon+'<span>'+p.label+'</span>'+(result?'<b>'+escape(scores[j]||"–")+'</b>':'')+'</div>';
   }).join("");
   const date=result?String(row.date||"").replace(/^\d{4}-(\d{2})-(\d{2})$/,"$2.$1."):row.at?time(row.at*1000):"Zeit offen";
   const first=!result&&!i;
   return '<div class="fixture '+(first?'next':'')+'"><time>'+escape(date)+'</time><div class="players">'+players+'</div>'+(first?clock(row):"")+'</div>';
  }
  const values=k=>[1,2].map(n=>numeric(val(k+"_"+n)));
  function stat(k,title,max){
   const [a,b]=values(k);
   const bar=v=>'<div class="track"><i style="width:'+Math.max(0,Math.min(100,(v||0)*100/max))+'%"></i></div>';
   return '<div><div class="stat"><b>'+fmt(a,k==="checkout")+'</b>'+title+'<b>'+fmt(b,k==="checkout")+'</b></div>'+
     (max?'<div class="trio">'+bar(a)+'<div></div><div class="right">'+bar(b)+'</div></div>':"")+'</div>';
  }
  const trio=(a,b,c,k)=>'<div class="trio '+k+'">'+a+b+c+'</div>';
  function board(){
   const [s,t]=values("sets"),[l,r]=values("legs");
   const diff=s===null||t===null?0:s-t||(l!==null&&r!==null?l-r:0);
   const team=i=>{const p=player(val("player_"+i));return '<div><div class="center">'+p.icon+'</div><div class="name">'+p.label+'</div></div>'};
   const score=(n,lead)=>'<div class="score '+(lead?"lead":"")+'">'+fmt(n)+'</div>';
   return trio(team(1),'<span class="vs">VS</span>',team(2),"teams")+
     trio(score(s,diff>0),'<span class="label">Sätze</span>',score(t,diff<0),"sets")+
     trio('<div>'+fmt(l)+'</div>','<span class="label">Legs</span>','<div>'+fmt(r)+'</div>',"legs")+
     (compact?"":'<div class="stats">'+stat("average","Average",120)+stat("max180","180er")+stat("checkout","Checkout",100)+'</div>');
  }
  const wins=new Map();
  for(const r of results){const n=split(r.name)[0];wins.set(n,(wins.get(n)||0)+1)}
  const archive=[...wins].sort((a,b)=>b[1]-a[1]).map(([n,k])=>'<div class="fixture"><span>'+escape(n)+'</span><b>'+k+'</b></div>').join("");
  const ok=demo||status==="DartsAPI",offline=!status||!["on","off"].includes(liveObj?.state);
  const idle=offline?"Daten nicht verfügbar":!ok?escape(status):next?"Spielpause":"Kein Live-Spiel";
  const body=live?board():'<div class="idle"><span class="label">'+idle+'</span>'+(next?'<h2>'+escape(next.name)+'</h2>'+clock(next):"")+'</div>';
  const footer='<footer><span>'+escape(status||"Darts Live prüfen")+'</span><span>'+(isNaN(stamp)?"":"Aktualisiert "+time(stamp,true))+'</span></footer>';
  const side='<aside><section>'+heading("Heutiger Spielplan",fixtures.length)+(list(fixtures,entry,"schedule")||'<span class="muted">Keine weiteren Begegnungen</span>')+'</section>'+
    '<section>'+heading("Letzte Ergebnisse",results.length)+(list(results,entry,"results")||'<span class="muted">Noch keine Ergebnisse</span>')+
    (archive?'<details data-id="wins" '+(this.open.has("wins")?"open":"")+'><summary>Siege im Archiv</summary>'+archive+'</details>':"")+'</section>'+
    (favorites.length?'<section>'+heading("Favoriten",favorites.length)+'<div class="tags">'+favorites.map(f=>'<span class="tag"><i class="star">★</i> '+escape(f)+'</span>').join("")+'</div></section>':"")+'</aside>';
  this.shadowRoot.innerHTML=css+'<ha-card><div class="wrap '+(compact?"compact":"")+'"><main><header><div class="group brand">'+logo+'Darts-WM</div><div class="group">'+(demo?'<span class="badge">Demo</span>':"")+(live?'<span class="badge hot">Live</span>':"")+'</div></header><div class="arena">'+body+'</div>'+footer+'</main>'+(compact?"":side)+'</div></ha-card>';
  for(const d of this.shadowRoot.querySelectorAll("details"))d.ontoggle=()=>{if(d.isConnected)this.open[d.open?"add":"delete"](d.dataset.id)};
  this.timer();
 }
}
if(!customElements.get("darts-live-card"))customElements.define("darts-live-card",DartsWM);
})();