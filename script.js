// T.I.P. QC Interactive Map - paste into CodePen's JS panel
(function(){
function main(){
// ---------- DATA (layout traced from the official T.I.P. QC campus map) ----------
const CATS = ["All","Academic","Student Spaces","Sports","Other"];
const WELCOME = "T.I.P. Quezon City opened in 1983 and now spans about 3.3 hectares with ten main buildings. Click a building, search a department, or enter a room code like Q-9102.";
const AC="#e8e2d0", AC2="#d9dfe8";
const PLACES = [
  {id:"b6",code:"B6",name:"Building 6",cat:"Academic",gx:5.95,gy:2.2,w:.7,d:3.0,fl:4,color:AC2,desc:"A tall, narrow building right beside the Main Gate along the entrance pathway."},
  {id:"mural",code:"M",name:"Murals",cat:"Student Spaces",gx:5.8,gy:5.4,w:1.0,d:.4,h:20,color:"#f28ab2",nowin:1,desc:"The campus murals, just past Building 6 on the main pathway."},
  {id:"b9",code:"B9",name:"Building 9",cat:"Academic",gx:7.3,gy:5.05,w:3.2,d:1.45,fl:4,color:AC,desc:"Top right of the campus, next to Building 5 and Building 9 Extension.",
    depts:[["College of Education","3rd floor"],["Math and Physics","2nd floor"],["College of Arts","Ground floor"],["Senior High School","Ground floor"]]},
  {id:"b9x",code:"B9 EXT",name:"Building 9 Extension",cat:"Academic",gx:4,gy:5.8,w:1.67,d:1,fl:3,color:AC2,desc:"The extension of Building 9, between PE Center 2 and the main pathway."},
  {id:"b5",code:"B5",name:"Building 5",cat:"Academic",gx:10.5,gy:5.05,w:.95,d:3.85,fl:5,color:AC2,desc:"The engineering and computing building along the right edge of the campus.",
    depts:[["Industrial Engineering","4th floor"],["Computer Engineering","4th floor"],["Electrical Engineering","3rd floor"],["Electronics Engineering","3rd floor"],["College of Computer Studies","2nd floor"]]},
  {id:"pe2",code:"PE 2",name:"PE Center 2",cat:"Sports",gx:1.1,gy:5.8,w:2.9,d:1,fl:3,color:"#e9895a",desc:"PE Center 2, along the 20th Avenue side next to Building 9 Extension."},
  {id:"pe1",code:"PE 1",name:"PE Center 1",cat:"Sports",gx:4,gy:6.8,w:1.67,d:2.1,fl:3,color:"#ef9d6f",desc:"PE Center 1, beside the parking area and above the construction site."},
  {id:"uc",code:"UC",name:"Under Construction",cat:"Other",gx:4,gy:8.95,w:1.67,d:1.2,fl:2,color:"#f2c94c",nowin:1,desc:"An area currently under construction, just below PE Center 1."},
  {id:"ah",code:"AH",name:"Anniversary Hall",cat:"Student Spaces",gx:7.1,gy:7.1,w:2.75,d:1.25,fl:3,color:"#f1d98a",desc:"Anniversary Hall, with the Garden just below it on the map."},
  {id:"garden",code:"Garden",name:"Garden",cat:"Student Spaces",gx:7.1,gy:8.4,w:2.75,d:.6,h:5,color:"#6fcf7a",nowin:1,desc:"A green space beside Anniversary Hall and above the parking."},
  {id:"b1",code:"B1",name:"Building 1",cat:"Academic",gx:1.1,gy:10.6,w:2.95,d:.95,fl:3,color:AC,desc:"Next to the parking area on the 20th Avenue side, beside the Seminar Rooms."},
  {id:"sr",code:"SR",name:"Seminar Rooms A & B",cat:"Academic",gx:4.05,gy:10.6,w:1.15,d:.95,fl:2,color:"#c9b8e8",desc:"Seminar Room A and B, between Building 1 and the Study Hall."},
  {id:"sh",code:"SH",name:"Study Hall",cat:"Student Spaces",gx:5.25,gy:10.2,w:2.1,d:1.65,fl:3,color:"#8fc7c4",desc:"A place to study, between the Seminar Rooms and the Congregating Area."},
  {id:"ca",code:"CA",name:"Congregating Area",cat:"Student Spaces",gx:7.8,gy:10.2,w:2.0,d:1.65,h:24,color:"#9ad3b0",nowin:1,desc:"An open area where students gather, next to the Study Hall."},
  {id:"tc",code:"TC",name:"TechnoCoRe Building",cat:"Academic",gx:9.9,gy:9.05,w:1.55,d:2.85,fl:7,color:"#5b6578",desc:"A seven-storey innovation hub with classrooms, seminar rooms, computer rooms, and engineering, computing and fabrication laboratories."},
  {id:"b4",code:"B4",name:"Building 4",cat:"Academic",gx:10.5,gy:11.95,w:.95,d:.8,fl:4,color:AC,desc:"On the right edge of the campus, just below TechnoCoRe."},
  {id:"b8",code:"B8",name:"Building 8",cat:"Academic",gx:6.45,gy:12.05,w:1.25,d:2.1,fl:4,color:AC2,desc:"Beside Building 2 along the lower pathway."},
  {id:"b2",code:"B2",name:"Building 2",cat:"Academic",gx:7.75,gy:12.05,w:.95,d:2.1,fl:4,color:AC,desc:"A main academic building in the lower part of the campus, with several engineering and business offices.",
    depts:[["Architecture","3rd floor"],["College of Business Education","2nd floor"],["Environmental & Sanitary Engineering","2nd floor"],["Mechanical Engineering","Ground floor"]]},
  {id:"b2x",code:"B2 EXT",name:"Building 2 Extension",cat:"Academic",gx:8.75,gy:12.05,w:1.05,d:1.55,fl:3,color:AC2,desc:"The extension of Building 2, on its right side.",
    depts:[["Civil Engineering","2nd floor"]]},
  {id:"b3",code:"B3",name:"Building 3",cat:"Academic",gx:7.1,gy:14.2,w:1.6,d:2.15,fl:4,color:AC,desc:"At the south end of the campus, below Building 2."},
  {id:"gate",code:"Main Gate",name:"Main Gate",cat:"Other",gx:5.75,gy:1.2,w:1.1,d:.35,h:28,color:"#3a3a3a",nowin:1,desc:"The campus entrance on Aurora Boulevard. Follow the yellow pathway past Building 6 and the Murals."}
];
const TREES=[[1.8,1.9],[3.4,2.6],[2.4,4.2],[4.7,2.1],[4.9,4.7],[1.7,5.1],[7.7,1.9],[9.2,3.0],[10.7,2.0],[8.1,4.3],[10.7,4.3],[1.9,13.1],[3.0,14.6],[4.0,13.5],[5.3,15.3],[2.0,15.7],[5.9,13.9],[9.4,14.9],[10.6,13.6],[10.6,15.6],[6.6,15.8],[3.2,12.5]];

// ---------- ISOMETRIC HELPERS ----------
const U=64, FH=18, VB={x:-560,y:-60,w:960,h:560};
const $=id=>document.getElementById(id);
const iso=(x,y,z=0)=>[(x-y)*U/2,(x+y)*U/4-z];
const pts=a=>a.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
function shade(hex,f){const n=parseInt(hex.slice(1),16);return "#"+[16,8,0].map(s=>Math.min(255,Math.round(((n>>s)&255)*f)).toString(16).padStart(2,"0")).join("")}
function box(gx,gy,w,d,h,c,z0=0){
  const P=(x,y,z)=>iso(x,y,z0+z), f=(a,k)=>`<polygon points="${pts(a)}" fill="${shade(c,k)}"/>`;
  return f([P(gx,gy+d,0),P(gx+w,gy+d,0),P(gx+w,gy+d,h),P(gx,gy+d,h)],.82)
       + f([P(gx+w,gy,0),P(gx+w,gy+d,0),P(gx+w,gy+d,h),P(gx+w,gy,h)],.62)
       + f([P(gx,gy,h),P(gx+w,gy,h),P(gx+w,gy+d,h),P(gx,gy+d,h)],1.08);
}
const flat=(gx,gy,w,d,c)=>`<polygon points="${pts([iso(gx,gy),iso(gx+w,gy),iso(gx+w,gy+d),iso(gx,gy+d)])}" fill="${c}"/>`;
const ln=(a,b,cls,extra="")=>`<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" ${extra}/>`;
function windows(p){
  let s="";
  for(let f=0;f<Math.floor(p.h/FH);f++){
    const z=f*FH+FH*.55, m=Math.min(.35,p.w/4), n=Math.min(.35,p.d/4);
    s+=ln(iso(p.gx+m,p.gy+p.d,z),iso(p.gx+p.w-m,p.gy+p.d,z),"win");
    s+=ln(iso(p.gx+p.w,p.gy+n,z),iso(p.gx+p.w,p.gy+p.d-n,z),"win");
  }
  return s;
}
function tree(x,y,i){
  const b=iso(x,y,0),t=iso(x,y,26);
  return `<g class="tree" style="animation-delay:${-i*.7}s"><ellipse cx="${b[0]}" cy="${b[1]+2}" rx="14" ry="6" fill="#0003"/>
  <line x1="${b[0]}" y1="${b[1]}" x2="${t[0]}" y2="${t[1]+6}" stroke="#6b4a2b" stroke-width="5"/>
  <circle cx="${t[0]}" cy="${t[1]}" r="16" fill="#3f9d57"/><circle cx="${t[0]-5}" cy="${t[1]-5}" r="9" fill="#5cbf74"/></g>`;
}
function roadText(txt,gx,gy,ang){const a=iso(gx,gy);return `<text transform="translate(${a[0]},${a[1]}) rotate(${ang})" font-size="12" fill="#fff" font-weight="700">${txt}</text>`}

// ---------- BUILD THE MAP ----------
function ground(){
  let s=box(0,0,11.6,1.16,12,"#6b7480",-12)+box(0,0,1.1,16.5,12,"#6b7480",-12);   // Aurora Blvd + 20th Ave
  s+=box(1.1,1.16,10.5,15.34,12,"#d6e8cf",-12);                                    // campus ground
  s+=ln(iso(1.3,.58),iso(11.5,.58),"","stroke='#fff' stroke-width='2' stroke-dasharray='12 10'");
  s+=ln(iso(.55,1.4),iso(.55,16.3),"","stroke='#fff' stroke-width='2' stroke-dasharray='12 10'");
  s+=roadText("AURORA BLVD.",3.2,.72,26.565)+roadText("AURORA BLVD.",8.2,.72,26.565);
  s+=roadText("20TH AVE.",.28,6,-26.565)+roadText("20TH AVE.",.28,12.5,-26.565);
  s+=flat(1.1,6.85,2.9,3.7,"#aeb4bb")+flat(6.05,5.7,4.45,4.4,"#aeb4bb");           // parking areas
  s+=roadText("PARKING AREA",1.7,9.2,26.565)+roadText("PARKING",7.9,9.4,26.565);
  const Y="#f2b705";                                                              // yellow pathways
  s+=flat(5.75,1.16,1.15,9.0,Y)+flat(5.75,10,4.75,.3,Y)+flat(1.1,11.55,6.55,.5,Y)+flat(7.35,10,.4,4.2,Y)+flat(10.25,6.5,.25,3.6,Y);
  return s;
}
function buildMap(){
  PLACES.forEach(p=>{p.h=(p.h!==undefined)?p.h:p.fl*FH});
  const objs=PLACES.map((p,i)=>{
    const t=iso(p.gx+p.w/2,p.gy+p.d/2,p.h);
    return {k:p.gx+p.w+p.gy+p.d,html:`<g class="place" id="pl-${p.id}" data-id="${p.id}" style="--i:${i}">${box(p.gx,p.gy,p.w,p.d,p.h,p.color)}${p.nowin?"":windows(p)}<text class="lbl" x="${t[0]}" y="${t[1]-12}" text-anchor="middle">${p.code}</text></g>`};
  });
  TREES.forEach((t,i)=>objs.push({k:t[0]+t[1]+.4,html:tree(t[0],t[1],i)}));
  objs.sort((a,b)=>a.k-b.k);
  const cars=`<g class="car">${box(1.6,.15,1.4,.5,8,"#ffcc00")}</g><g class="car rev" style="animation-delay:-5s">${box(1.6,.6,1.4,.5,8,"#e53935")}</g><g class="car y">${box(.12,1.5,.5,1.3,8,"#4aa8e8")}</g>`;
  const g=iso(6.3,1.05);
  $("map").innerHTML=ground()+objs.map(o=>o.html).join("")+cars
    +`<circle class="pulse" cx="${g[0]}" cy="${g[1]}" r="12" fill="#2ecc71"/><circle cx="${g[0]}" cy="${g[1]}" r="7" fill="#2ecc71" stroke="#fff" stroke-width="2"/>`;
  document.querySelectorAll(".place").forEach(el=>{
    const p=PLACES.find(x=>x.id===el.dataset.id);
    el.addEventListener("click",()=>selectPlace(p.id));
    el.addEventListener("mouseover",e=>showTip(e,p));
    el.addEventListener("mousemove",moveTip);
    el.addEventListener("mouseout",hideTip);
    const o=document.createElement("option");o.value=p.id;o.textContent=p.name;$("jump").appendChild(o);
  });
}
function buildFilters(){
  CATS.forEach(c=>{
    const b=document.createElement("button");
    b.textContent=c;b.dataset.cat=c;if(c==="All")b.classList.add("active");
    b.addEventListener("click",()=>setCategory(c));
    $("filters").appendChild(b);
  });
}

// ---------- STATE + FUNCTIONS ----------
let cat="All", sel=null, zoom=1, tx=0, ty=0;
function applyT(){$("pan").style.transform=`translate(${tx}px,${ty}px) scale(${zoom})`}
function setZoom(z){zoom=Math.min(2.6,Math.max(.8,z));applyT()}
function resetView(){zoom=1;tx=0;ty=0;applyT()}
function focusOn(p){
  const k=$("map").clientWidth/VB.w, c=iso(p.gx+p.w/2,p.gy+p.d/2,p.h/2);
  zoom=1.7; tx=-(c[0]-(VB.x+VB.w/2))*k*zoom; ty=-(c[1]-(VB.y+VB.h/2))*k*zoom; applyT();
}
function showInfo(tag,name,desc,depts){
  depts=depts||[];
  const el=$("info"); el.style.animation="none"; void el.offsetWidth; el.style.animation="";
  $("pTag").textContent=tag; $("pName").textContent=name; $("pDesc").textContent=desc;
  const ul=$("pDepts"); ul.innerHTML="";
  depts.forEach(d=>{const li=document.createElement("li");li.textContent=d[0];const s=document.createElement("span");s.textContent=d[1];li.appendChild(s);ul.appendChild(li)});
}
function selectPlace(id){
  const p=PLACES.find(x=>x.id===id); if(!p) return;
  if(sel) $("pl-"+sel).classList.remove("sel");
  sel=id; $("pl-"+id).classList.add("sel");
  showInfo(p.cat,p.name,p.desc,p.depts); $("jump").value=id; focusOn(p);
}
function setCategory(c){
  cat=c;
  document.querySelectorAll("#filters button").forEach(b=>b.classList.toggle("active",b.dataset.cat===c));
  applyFilters();
}
function applyFilters(){
  const q=$("search").value.trim().toLowerCase(); let n=0;
  PLACES.forEach(p=>{
    const hay=[p.name,p.code].concat((p.depts||[]).map(d=>d[0])).join(" ").toLowerCase();
    const ok=(cat==="All"||p.cat===cat)&&(!q||hay.includes(q));
    $("pl-"+p.id).classList.toggle("dim",!ok); if(ok)n++;
  });
  $("pCount").textContent=`Showing ${n} of ${PLACES.length} places`;
}
function showTip(e,p){$("tip").textContent=p.name+" · "+p.cat;$("tip").style.opacity=1;moveTip(e)}
function moveTip(e){$("tip").style.left=(e.clientX+14)+"px";$("tip").style.top=(e.clientY+14)+"px"}
function hideTip(){$("tip").style.opacity=0}
function resetAll(){
  if(sel){$("pl-"+sel).classList.remove("sel");sel=null}
  $("search").value="";$("jump").value="";$("roomOut").textContent="";setCategory("All");resetView();showInfo("Campus","Welcome, Engineer!",WELCOME);
}
function handleRoom(e){
  e.preventDefault();
  const m=$("roomIn").value.trim().toUpperCase().match(/^Q-?(\d)(\d)(\d{2})$/);
  if(!m){$("roomOut").textContent="Use the format Q-9102: campus, building, floor, room.";return}
  const p=PLACES.find(x=>x.code==="B"+m[1]);
  $("roomOut").textContent=`Campus Q · Building ${m[1]} · Floor ${m[2]} · Room ${m[3]}`+(p?"":" (not on this map)");
  if(p) selectPlace(p.id);
}
function handleFeedback(e){
  e.preventDefault();
  $("msg").textContent=`Thank you, ${$("fbName").value.trim()}! You gave ${$("fbRate").value||"no rating"}.`;
  $("fbForm").reset();
}

// ---------- EVENTS ----------
$("search").addEventListener("input",applyFilters);
$("jump").addEventListener("change",e=>{e.target.value?selectPlace(e.target.value):resetAll()});
$("zin").addEventListener("click",()=>setZoom(zoom+.25));
$("zout").addEventListener("click",()=>setZoom(zoom-.25));
$("zreset").addEventListener("click",resetAll);
$("roomForm").addEventListener("submit",handleRoom);
$("fbForm").addEventListener("submit",handleFeedback);
$("night").addEventListener("change",e=>{document.documentElement.dataset.theme=e.target.checked?"dark":"light"});
document.addEventListener("keydown",e=>{if(e.key==="Escape")resetAll()});
let dragging=false,moved=false,sx=0,sy=0,ox=0,oy=0;
$("view").addEventListener("pointerdown",e=>{dragging=true;moved=false;sx=e.clientX;sy=e.clientY;ox=tx;oy=ty});
window.addEventListener("pointermove",e=>{
  if(!dragging)return;
  if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)<5)return;
  moved=true;$("view").classList.add("drag");tx=ox+e.clientX-sx;ty=oy+e.clientY-sy;applyT();
});
window.addEventListener("pointerup",()=>{dragging=false;$("view").classList.remove("drag")});
$("view").addEventListener("click",e=>{if(moved){e.stopPropagation();moved=false}},true);

// ---------- START ----------
$("night").checked=matchMedia("(prefers-color-scheme: dark)").matches;
buildFilters(); buildMap(); applyFilters(); showInfo("Campus","Welcome, Engineer!",WELCOME);

}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",main)}else{main()}
})();
