// Darts Live Card 0.3.4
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
.rank{display:inline-block;margin-inline-start:.38em;vertical-align:middle;white-space:nowrap;letter-spacing:0;font-size:11px;font-weight:500;line-height:1.2;color:var(--muted);cursor:help}
.name .rank,.idle .rank{font-size:clamp(11px,.52em,16px)}
.duel .rank,.tag .rank{font-size:10px}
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
.stats{border-top:1px solid var(--line);margin-top:20px;padding-top:15px;display:grid;gap:9px}
.stats+.stats{margin-top:14px;padding-top:14px}
.stats .stat b{font-size:18px}
.stats .ratio{white-space:nowrap}
.stat{display:grid;grid-template-columns:1fr minmax(126px,20%) 1fr;text-align:center;align-items:center;font-size:13px;color:var(--muted)}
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
.stats .stat b{font-size:16px}.pair{font-size:13px}
.next{flex-wrap:wrap}
}

.nav,.rounds,.history{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
button{color:#dbe9fb;border:1px solid var(--line);border-radius:10px;background:#ffffff08;padding:9px 13px;font:inherit;cursor:pointer}
button[aria-pressed=true],button:hover{background:#68f0c115;color:var(--mint);border-color:#68f0c155}
button:focus-visible{outline:2px solid var(--sky)}
.tree{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px;margin-top:18px}
.column{display:grid;grid-template-rows:34px;grid-auto-rows:1fr}
.node{position:relative;display:grid;align-items:center;padding:5px 0}
.duel{border-radius:12px;padding:12px;border:1px solid var(--line);background:#101b2c;display:grid;gap:7px}
.child:after,.parent:before{content:"";position:absolute;border-color:#58758b;border-style:solid;border-width:0}
.child:after{left:100%;width:13px;height:50%;border-right-width:1px}
.child:nth-child(even):after{top:50%;border-top-width:1px}
.child:nth-child(odd):after{bottom:50%;border-bottom-width:1px}
.parent:before{right:100%;width:13px;border-top-width:1px}
.wrap.treeview{display:block}
.treeview .arena{max-width:1060px;padding-top:12px}
.history{justify-content:center;margin-top:18px}
.history span{background:#ffffff09;color:#dcecff;border:1px solid var(--line);border-radius:8px;padding:5px 11px;text-align:center}
.history small{display:block;font-size:9px}
.history span:last-child{border-color:#68f0c16b;color:var(--mint)}
.out{color:#a7b3c2}.out del{opacity:.8}
.format{color:var(--muted);text-align:center;margin:0 0 16px}
.free h2{margin-bottom:6px}.free p{color:var(--muted);line-height:1.55}
.free .fixture{padding:14px 0}.free .pair{font-size:16px}
@container(max-width:600px){
 .tree{gap:14px}.child:after,.parent:before{width:7px}
 .duel{padding:7px}.duel .pair{font-size:12px;gap:4px}.duel .flag,.duel .ico{display:none}
 .column h3{font-size:12px}.column{grid-template-rows:44px}
 .rounds button{font-size:12px;padding:7px}.nav button{font-size:12px}
 .history span{padding:4px 7px}
}
.legno{text-align:center;color:var(--muted);font-size:13px;margin:12px 0 0}
.points{background:#68f0c10b;border:1px solid #68f0c12e;border-radius:14px;padding:8px 0;margin-top:16px}
.points b{color:#8ceecf;font-size:clamp(23px,2.4cqw,35px)}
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
 no:"linear-gradient(90deg,transparent 28%,#00205b 28% 37%,transparent 37%),linear-gradient(transparent 44%,#00205b 44% 56%,transparent 56%),linear-gradient(90deg,transparent 23%,white 23% 42%,transparent 42%),linear-gradient(#ba0c2f 38%,white 38% 62%,#ba0c2f 62%)",
 se:"linear-gradient(90deg,transparent 30%,#ffcd00 30% 43%,transparent 43%),linear-gradient(#006aa7 40%,#ffcd00 40% 60%,#006aa7 60%)",
 jp:"radial-gradient(circle closest-side,#bc002d 59%,white 61%)",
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
 if(code==="us")return '<svg class="flag" role="img" aria-label="US" viewBox="0 0 247 130" preserveAspectRatio="none"><rect width="247" height="130" fill="white"/><path d="M0 5H247M0 25H247M0 45H247M0 65H247M0 85H247M0 105H247M0 125H247" stroke="#b22234" stroke-width="10"/><rect width="99" height="70" fill="#3c3b6e"/><g fill="white">'+Array.from({length:9},(_,j)=>Array.from({length:j%2?5:6},(_,i)=>'<circle cx="'+(8.25+8.25*(j%2)+i*16.5)+'" cy="'+(7+j*7)+'" r="2.4"/>').join("")).join("")+'</g></svg>';
 if(code==="wls")return '<svg class="flag" viewBox="0 0 30 20" aria-label="Wales" role="img"><path fill="white" d="M0 0H30V20H0Z"/><path fill="#00934b" d="M0 10H30V20H0Z"/><path fill="#d3223c" d="M2 5L6 4L5 2L9 5L8 7L11 10L10 3L15 5L20 2L18 6L23 5L18 10Q25 12 26 6L24 6L28 3V9L27 8Q26 14 20 12L24 17H18L20 15L16 13L15 17H11L14 12L10 13L8 17H4L7 15L8 12L3 13L2 10L6 11L5 7L2 7Z"/></svg>';
 if(Object.hasOwn(flags,code))return '<span class="flag" role="img" aria-label="'+label+'" style="background:'+flags[code]+'"></span>';

 return code?'<span class="ico">'+label+'</span>':"";
}
const numeric = s => {
 const str=String(clean(s)).replace("%","").trim().replace(",",".");
 return str!=="" && Number.isFinite(Number(str))?Number(str):null;
};
const fmt = (v,percent=false) => v===null?"–":v.toLocaleString("de-DE",{maximumFractionDigits:2})+(percent?" %":"");
const logo='<svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="#68f0c1" stroke-width="2.4" aria-hidden="true"><circle cx="14" cy="18" r="12"/><circle cx="14" cy="18" r="6"/><path d="M14 18L28 4M23 9V5L27 1V5H31L27 9Z" stroke-linejoin="round"/></svg>';
const split = n=>String(n||"").split(/\s+[–—-]\s+/);

// Official PDC 2026/27 draw. Only advance players when both names match a bracket slot.
const draw=[["Luke Littler","Christian Kist"],["Maik Kuivenhoven","Adam Sevada"],["Joe Cullen","Tommy Morris"],["Scott Williams","Jeffrey de Zwaan"],["Chris Dobey","Cor Dekker"],["Ian White","Kam Weng Cheng"],["Kevin Doets","Dawid Herberg"],["Connor Scutt","Carl Wilson"],["James Wade","Beau Greaves"],["Gabriel Clemens","Mal Cuming"],["Cameron Menzies","Jack Drayton"],["Jeffrey de Graaf","David Fidler"],["Nathan Aspinall","Jimmy van Schie"],["Callan Rydz","Kaya Baysal"],["Rob Cross","Derek Coulson"],["Ricardo Pietreczko","Daniel Klose"],["Luke Humphries","Owen Bates"],["Bradley Brooks","Paul Krohne"],["William O'Connor","Lihao Wen"],["Ritchie Edhouse","Darius Labanauskas"],["Josh Rock","Adam Gawlas"],["James Hurrell","Charlie Manby"],["Jermaine Wattimena","Jesus Salate"],["Ricky Evans","Darryl Pilgrim"],["Jonny Clayton","Joe Hunt"],["Cristo Reyes","Archie Self"],["Andrew Gilding","Lok Yin Lee"],["Kim Huybrechts","Haruki Muramatsu"],["Martin Schindler","Mario Vandenbogaerde"],["Karel Sedlacek","David Munyua"],["Krzysztof Ratajski","Jim Long"],["Sebastian Bialecki","Christian Perez"],["Gian van Veen","Fred Krueger"],["Peter Wright","Henry Coates"],["Daryl Gurney","Andras Borbely"],["Mensur Suljović","Stef Kosters"],["Danny Noppert","Brayden Hall"],["Justin Hood","Daniel Larsson"],["Gary Anderson","Jurjen van der Velde"],["Michael Smith","Brody Klinge"],["Ross Smith","Rusty-Jake Rodriguez"],["Rob Owen","David Cameron"],["Niels Zonneveld","Gary Mawson"],["Madars Razma","Paolo Nebrida"],["Stephen Bunting","Motomu Sakai"],["Lukas Wenig","Vicky Pruim"],["Dirk van Duijvenbode","Rudie van Staden"],["Raymond van Barneveld","Gemma Hayter"],["Gerwyn Price","Raymond Smith"],["Alan Soutar","Alexander Merkx"],["Niko Springer","Tom Bissell"],["Brendan Dolan","Ryuta Arihara"],["Ryan Searle","Tom Sykes"],["Mickey Mansell","Cam Crabtree"],["Luke Woodhouse","Ben Robb"],["Richard Veenstra","Man Lok Leung"],["Michael van Gerwen","Jose Marques"],["Keane Barry","Fallon Sherrock"],["Ryan Joyce","Leon Weber"],["Mike De Decker","Nitin Kumar"],["Wessel Nijman","Jamai van den Herik"],["Max Hopp","Greg Ritchie"],["Damon Heta","Anton Ostlund"],["Dave Chisnall","Lisa Ashton"]];
const labels=["1. Runde","2. Runde","3. Runde","Achtelfinale","Viertelfinale","Halbfinale","Finale"];
const lengths=[5,5,7,7,9,11,13];
const norm=s=>key(s).replace(/[^a-z0-9]/g,"").replace(/^christopherdobey$/,"chrisdobey");
const seeds=new Map(draw.flat().map((n,i)=>[norm(n),i]));
function rankLookup(date,rows){
 const byId=new Map(), byName=new Map();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Array.isArray(rows))return ()=>"";
 const stamp=date.split("-").reverse().join(".");
 for(const row of rows){
  if(!Array.isArray(row))continue;
  const [id,name,position]=row;
  if(typeof name!=="string"||!Number.isInteger(position)||position<1)continue;
  if(id)byId.set(id,position);
  const full=norm(name);
  if(full)byName.set(full,byName.has(full)?null:position);
 }
 return (name,id)=>{
  const pos=id?byId.get(id):byName.get(norm(name));
  if(!pos)return "";
  const info="PDC Order of Merit · Platz "+pos+" · Stand "+stamp;
  return '<span class="rank" title="'+info+'" aria-label="'+info+'">#'+pos+'</span>';
 };
}
const roundIndex=r=>{
 const code=norm(r||"");
 return [["roundone","round1","first","firstround","last128","r128","1"],["roundtwo","round2","second","secondround","last64","r64","2"],["roundthree","round3","third","thirdround","last32","r32","3"],["roundfour","round4","fourth","fourthround","last16","roundof16","r16","4"],["quarterfinal","quarterfinals","qf","5"],["semifinal","semifinals","sf","6"],["final","f","7"]].findIndex(x=>x.includes(code));
};
function bracket(results,player,selected){
 const levels=Array.from({length:7},(_,i)=>Array.from({length:64>>i},(_,j)=>({names:i?[null,null]:[...draw[j]],scores:[]})));
 for(const row of results){
  if(!row.wm)continue;
  const names=split(row.name),a=seeds.get(norm(names[0])),b=seeds.get(norm(names[1]));
  if(a==null||b==null||a===b)continue;
  const level=Math.floor(Math.log2(a^b));
  if(roundIndex(row.round)>=0 && roundIndex(row.round)!==level)continue;
  const index=a>>(level+1), slot=levels[level][index],side=(a>>level)&1;
  slot.names[side]=names[0];slot.names[1-side]=names[1];slot.win=side;
  const score=String(row.score).split(":");
  slot.scores[side]=score[0];slot.scores[1-side]=score[1];
  if(level<6)levels[level+1][index>>1].names[index%2]=names[0];
 }
 const cell=(slot,j,k)=>'<div class="duel">'+slot.names.map((n,s)=>{
  const p=player(n||"");
  return '<div class="pair '+(s===slot.win?"winner":"")+'">'+(n?p.icon+'<span>'+p.label+'</span>':'<span class="muted">Sieger '+(j?labels[j-1]:"")+' · '+(2*k+s+1)+'</span>')+'<b>'+escape(slot.scores[s]??"")+'</b></div>';
 }).join("")+'</div>';
 const start=Math.min(selected,5);
 const columns=[start,start+1].map((j,i)=>'<div class="column"><h3>'+labels[j]+' · Best of '+lengths[j]+'</h3>'+levels[j].map((slot,k)=>'<div class="node '+(i?"parent":"child")+'">'+cell(slot,j,k)+'</div>').join("")+'</div>').join("");
 return '<p class="muted">WM 2026/27 · Auslosung und lokal erfasste Ergebnisse. Offene Felder können bereits entschieden sein.</p><div class="rounds">'+labels.slice(0,6).map((label,i)=>'<button data-level="'+i+'" aria-pressed="'+(start===i)+'">'+label+' → '+labels[i+1]+'</button>').join("")+'</div><div class="tree">'+columns+'</div>';
}

class DartsWM extends HTMLElement {
 constructor(){super();this.attachShadow({mode:"open"});this.open=new Set();this.level=0}
 setConfig(c){this.cfg=c;this.tree=c.layout==="bracket";this.last=null;if(this.data)this.hass=this.data}
 connectedCallback(){this.timer()}
 disconnectedCallback(){clearInterval(this.clock)}
 getCardSize(){return this.cfg?.layout==="compact"?4:14}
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
  const free=meta.mode==="DartsAPI Free",tomorrow=attr("schedule").tomorrow||[];
  const results=attr("results").items||[];
  const schedule=attr("schedule");
  const fixtures=schedule.fixtures?.length?schedule.fixtures:(schedule.items||[]).map(name=>({name}));
  const next=fixtures[0],countries=new Map();
  for(const item of [...results,...fixtures,...tomorrow,meta])for(const [n,c] of Object.entries(item.countries||{}))countries.set(key(n),key(c).replace(/^gb-/,""));
  const rank=rankLookup(demo?"":val("rankings"),attr("rankings").rows);
  function player(name,id){
   const n=key(name),raw=countries.get(n)||lookup.get(n)||"",code=Object.hasOwn(aliases,raw)?aliases[raw]:raw;
   const star=favorites.some(f=>n.includes(key(f)))?'<i class="star" title="Favorit">★</i>':"";
   const text=escape(name||"–");
   const label=code==="de"?'<span class="german">'+text+'</span>':text;
   return {icon:flag(code)+star,label:label+rank(name,id)};
  }
  const clock=f=>f?.at?'<span class="clock" data-when="'+Number(f.at)+'"></span>':"";
  const heading=(title,n)=>'<div class="line"><h3>'+title+'</h3><span class="badge">'+n+'</span></div>';
  const list=(items,render,id,limit=3)=>items.slice(0,limit).map(render).join("")+(items.length>limit?
    '<details data-id="'+id+'" '+(this.open.has(id)?"open":"")+'><summary>Weitere anzeigen ('+(items.length-limit)+')</summary>'+items.slice(limit).map((item,i)=>render(item,i+limit)).join("")+'</details>':"");
  function entry(row,i){
   const result=row.score!=null, scores=String(row.score).split(":");
   const players=split(row.name).map((name,j)=>{
    const p=player(name,row.player_ids?.[j]);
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
  function matchStats(){
   const hits=values("checkout_hits"), attempts=values("checkout_attempts");
   const ratio=i=>hits[i]===null||attempts[i]===null?"–":fmt(hits[i])+"/"+fmt(attempts[i]);
   const doubles='<div class="stat ratio" title="Treffer / Versuche"><b>'+ratio(0)+'</b>Doppel getroffen<b>'+ratio(1)+'</b></div>';
   return '<div class="stats">'+stat("average","Average",120)+stat("max180","180er")+
     stat("scores_140_plus","140+")+stat("scores_100_plus","100+")+'</div>'+
     '<div class="stats">'+stat("checkout","Checkout",100)+doubles+
     stat("highest_checkout","Höchstes Checkout")+stat("checkouts_100_plus","100+ Checkouts")+'</div>';
  }
  const trio=(a,b,c,k)=>'<div class="trio '+k+'">'+a+b+c+'</div>';
  function board(){
   const [s,t]=values("sets"),[l,r]=values("legs");
   const diff=s===null||t===null?0:s-t||(l!==null&&r!==null?l-r:0);
   const pos=[1,2].map(n=>seeds.get(norm(val("player_"+n))));
   const inferred=pos.every(Number.isInteger)&&pos[0]!==pos[1]?Math.floor(Math.log2(pos[0]^pos[1])):-1;
   const ri=roundIndex(meta.round)>=0?roundIndex(meta.round):inferred;
   const best=Number(meta.best_of)||lengths[ri];
   const format=ri>=0?'<div class="format">'+labels[ri]+' · Best of '+best+' Sätze</div>':"";
   const turn='<span title="Am Wurf" aria-label="Am Wurf">🎯</span>';
   const sets=Array.isArray(meta.sets)?meta.sets:[];
   const history=sets.length?'<div class="history">'+sets.map((p,j)=>'<span><small>Satz '+(j+1)+'</small>'+escape(p[0]??"–")+' : '+escape(p[1]??"–")+'</span>').join("")+'</div>':"";
   const team=i=>{const p=player(val("player_"+i),meta.player_ids?.[i-1]);return '<div><div class="center">'+(i===meta.throwing?turn:"")+p.icon+'</div><div class="name"><span>'+p.label+'</span></div></div>'};
   const score=(n,lead)=>'<div class="score '+(lead?"lead":"")+'">'+fmt(n)+'</div>';
   const points=meta.remaining_points;
   const valid=Array.isArray(points)&&points.length===2&&points.every(v=>Number.isInteger(v)&&v>=0&&v<=501);
   const current=Number.isInteger(s)&&Number.isInteger(t)&&Number.isInteger(l)&&Number.isInteger(r)&&sets.length===s+t+1;
   const leg=current?'<div class="legno">Satz '+sets.length+' · Leg '+(l+r+1)+'</div>':"";
   const rest=valid?trio('<b>'+points[0]+'</b>','<span class="label">Rest</span>','<b>'+points[1]+'</b>',"points"):"";
   return format+trio(team(1),'<span class="vs">VS</span>',team(2),"teams")+
     trio(score(s,diff>0),'<span class="label">Sätze</span>',score(t,diff<0),"sets")+
     trio('<div>'+fmt(l)+'</div>','<span class="label">Legs</span>','<div>'+fmt(r)+'</div>',"legs")+rest+leg+
     (compact?"":history+matchStats());
  }
  const wins=new Map();
  for(const r of results){const n=split(r.name)[0];wins.set(n,(wins.get(n)||0)+1)}
  const archive=[...wins].sort((a,b)=>b[1]-a[1]).map(([n,k])=>'<div class="fixture"><span>'+escape(n)+rank(n)+'</span><b>'+k+'</b></div>').join("");
  const ok=demo||status==="DartsAPI",offline=!status||!["on","off"].includes(liveObj?.state);
  const idle=offline?"Daten nicht verfügbar":!ok?escape(status):next?"Spielpause":"Kein Live-Spiel";
  const eliminated=new Set(results.filter(r=>r.wm||demo).map(r=>norm(split(r.name)[1]||"")));
  const tag=f=>{
   const full=draw.flat().filter(n=>norm(n)===norm(f)||key(n).endsWith(" "+key(f)));
   const lost=full.length===1 && eliminated.has(norm(full[0]));
   const position=full.length===1?rank(full[0]):full.length===0?rank(f):"";
   return lost?'<span class="tag out"><del>'+escape(f)+'</del>'+position+' · aus</span>':'<span class="tag"><i class="star">★</i> '+escape(f)+position+'</span>';
  };
  const error={"401":"Schlüssel in der Integration prüfen.","402":"Tarif oder Zeitfenster prüfen.","429":"Abfragelimit erreicht. Später erneut versuchen.","422":"Abfrageparameter prüfen."}[String(status).slice(-3)];
  const day=String(meta.source_day||"").split("-").reverse().join(".");
  const previous=results.filter(r=>r.date===meta.source_day);
  const freePanel=()=>'<div class="free"><span class="label">Ergebnisse · UTC</span><h2>'+escape(day)+'</h2>'+
   (status==="DartsAPI Free"?'<p>'+Number(meta.matched||0)+' WM-Spiele · '+Number(meta.received||0)+' PDC-Ergebnisse abgerufen</p>'+
    (previous.length?list(previous,entry,"yesterday",5):'<p>Für diesen Tag liegen keine passenden WM-Ergebnisse vor.</p>'):
    '<p>'+escape(error||status)+'</p>')+'<p>Der kostenlose Tarif liefert den Vortag. Live-Daten und kommende Spiele sind nicht enthalten.</p></div>';
  const tree=!compact&&this.tree;
  const body=tree?bracket(demo?[]:results,player,this.level):free&&status!=="Archiv"?freePanel():live?board():'<div class="idle"><span class="label">'+idle+'</span>'+(next?'<h2>'+split(next.name).map((n,i)=>escape(n)+rank(n,next.player_ids?.[i])).join(" – ")+'</h2>'+clock(next):"")+'</div>';
  const statsAt=Date.parse(meta.statistics_at);
  const statsLabel=live&&Number.isFinite(statsAt)?'<span>Statistik '+time(statsAt,true)+'</span>':"";
  const footer='<footer><span>'+escape(status||"Darts Live prüfen")+'</span>'+statsLabel+'<span>'+(isNaN(stamp)?"":"Aktualisiert "+time(stamp,true))+'</span></footer>';
  const tomorrowPanel='<details data-id="tomorrow" '+(this.open.has("tomorrow")?"open":"")+'><summary>Morgen ('+tomorrow.length+')</summary>'+(tomorrow.map(r=>entry(r,1)).join("")||'<p class="muted">Keine Begegnungen gemeldet</p>')+'</details>';
  const side='<aside>'+((free||status==="Archiv"||status==="Archiv abgelaufen")?'':'<section>'+heading("Heutiger Spielplan",fixtures.length)+(list(fixtures,entry,"schedule")||'<span class="muted">Keine weiteren Begegnungen</span>')+tomorrowPanel+'</section>')+
    '<section>'+heading("Letzte Ergebnisse",results.length)+(list(results,entry,"results")||'<span class="muted">Noch keine Ergebnisse</span>')+
    (archive?'<details data-id="wins" '+(this.open.has("wins")?"open":"")+'><summary>Siege im Archiv</summary>'+archive+'</details>':"")+'</section>'+
    (favorites.length?'<section>'+heading("Favoriten",favorites.length)+'<div class="tags">'+favorites.map(tag).join("")+'</div></section>':"")+'</aside>';
  const tabs=compact?"":'<div class="nav"><button data-view="board" aria-pressed="'+!tree+'">Übersicht</button><button data-view="tree" aria-pressed="'+tree+'">Turnierbaum</button></div>';
  this.shadowRoot.innerHTML=css+'<ha-card><div class="wrap '+(compact?"compact":tree?"treeview":"")+'"><main><header><div class="group brand">'+logo+'Darts-WM</div>'+tabs+'<div class="group">'+(free?'<span class="badge">Free</span>':"")+(demo?'<span class="badge">Demo</span>':"")+(live&&!tree?'<span class="badge hot">Live</span>':"")+'</div></header><div class="arena">'+body+'</div>'+footer+'</main>'+(compact||tree?"":side)+'</div></ha-card>';
  for(const button of this.shadowRoot.querySelectorAll("button"))button.onclick=()=>{
   if(button.dataset.view)this.tree=button.dataset.view==="tree";
   if(button.dataset.level!==undefined)this.level=Number(button.dataset.level);
   this.last=null;this.hass=this.data;
  };
  for(const d of this.shadowRoot.querySelectorAll("details"))d.ontoggle=()=>{if(d.isConnected)this.open[d.open?"add":"delete"](d.dataset.id)};
  this.timer();
 }
}
if(!customElements.get("darts-live-card"))customElements.define("darts-live-card",DartsWM);
})();
