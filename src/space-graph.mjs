import {nodes,edges,domains,byId,domainById,children} from './data.mjs';
// World coordinates are three-dimensional and persistent: yaw/pitch transform and perspective
// projection, depth-sorted drawing and hit testing. No GPU or remote package required.
export function rotateDrag(c,dx,dy,flipX=false,flipY=false){
 // Near points have negative z. Positive yaw would send them left.
 c.yaw+=dx*(flipX?1:-1)*.007;
 c.pitch=Math.max(-1.5,Math.min(1.5,c.pitch+dy*(flipY?-1:1)*.007));
}
const V=(x,y,z)=>({x,y,z}), plus=(a,b)=>V(a.x+b.x,a.y+b.y,a.z+b.z);
export const world=new Map([['atlas',V(0,0,0)]]);
domains.forEach((d,i)=>{
 const a=2*Math.PI*i/5-Math.PI/2,center=V(Math.cos(a)*365, Math.sin(a)*245, [40,-85,100,-90,30][i]);world.set(d.id,center);
 const chapters=children(d.id);
 chapters.forEach((ch,j)=>{
  const t=j*2.399963, phi=(j+.5)/chapters.length, z=(1-2*phi)*94, radius=Math.sqrt(1-(1-2*phi)**2)*120;
  const p=plus(center,V(Math.cos(t)*radius,Math.sin(t)*radius,z));world.set(ch.id,p);
  const ts=children(ch.id);
  ts.forEach((n,k)=>{const t2=k*2.399963, q=(k+.5)/ts.length,r=56*Math.sqrt(1-(1-2*q)**2);world.set(n.id,plus(p,V(Math.cos(t2)*r,Math.sin(t2)*r,(1-2*q)*56)))})
 })
});
export function projectPoint(p,c,w,h){
 const x=p.x-c.target.x,y=p.y-c.target.y,z=p.z-c.target.z,C=Math.cos(c.yaw),S=Math.sin(c.yaw),P=Math.cos(c.pitch),Q=Math.sin(c.pitch);
 const rx=C*x+S*z,rz=-S*x+C*z,ry=P*y-Q*rz,depth=Q*y+P*rz;
 const distance=c.distance+depth;if(distance<40)return null;
 const scale=Math.min(w,h)*1.03/distance;return {x:w/2+rx*scale+c.panX,y:h/2+ry*scale+c.panY,z:depth,scale};
}
export function createSpaceGraph(canvas,{select,study,details}){
 let camera, state={selected:null,expanded:new Set(),showLinks:true}, hits=[],pointers=new Map(),drag=null,dirty=true,ctx=canvas.getContext('2d');
 const reset=()=>{camera={yaw:-.12,pitch:.09,distance:1140,target:V(0,0,0),panX:0,panY:0};draw()};
 function draw(){
  if(canvas.hidden||!canvas.clientWidth||!ctx)return;
  const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  const styles=getComputedStyle(document.documentElement),dark=document.documentElement.dataset.theme==='dark',ink=styles.getPropertyValue('--ink').trim()||'#22313a';
  const {selected,expanded,showLinks}=state;
  const near=new Set(selected?[selected]:[]);
  if(selected){for(const e of edges){if(e.from===selected)near.add(e.to);else if(e.to===selected)near.add(e.from)}}
  const selectedNode=byId[selected],focusDomain=selectedNode?.domain;
  const list=nodes.filter(n=>{
   if(n.kind==='root'||n.kind==='domain')return true;
   if(n.id===selected||near.has(n.id))return true;
   if(n.kind==='chapter')return expanded.has(n.parent)&&(camera.distance<1050||n.domain===focusDomain);
   if(n.kind==='topic')return expanded.has(n.parent)&&(camera.distance<780||n.parent===selectedNode?.parent||n.parent===selected);
   return false;
  }).map(n=>({...n,p:projectPoint(world.get(n.id),camera,w,h)})).filter(n=>n.p);
  const map=new Map(list.map(n=>[n.id,n]));
  ctx.lineCap='round';
  for(const e of edges){
   const a=map.get(e.from),b=map.get(e.to);if(!a||!b||(!showLinks&&e.type!=='part'))continue;
   const emph=selected&&(e.from===selected||e.to===selected);ctx.globalAlpha=emph?.85:selected?.13:e.type==='part'?.34:.17;
   ctx.strokeStyle=e.type==='part'?(dark?'#8799a4':'#8b9fa9'):({cross:'#cc9767',prerequisite:'#a788d4',compare:'#879ac1',application:'#56a38b'}[e.type]||ink);
   ctx.setLineDash(e.type==='part'?[]:[4,4]);ctx.lineWidth=emph?1.9:1;
   ctx.beginPath();ctx.moveTo(a.p.x,a.p.y);ctx.lineTo(b.p.x,b.p.y);ctx.stroke();
  }
  ctx.globalAlpha=1;ctx.setLineDash([]);hits=[];
  const occupied=[];
  for(const n of list.sort((a,b)=>b.p.z-a.p.z)){
   const {x,y,scale}=n.p;let radius=Math.max(3.8,Math.min(28,(n.kind==='root'?27:n.kind==='domain'?22:n.kind==='chapter'?10:5.8)*scale));
   if(x<-40||x>w+40||y<-40||y>h+40)continue;
   const col=domainById[n.domain]?.color||(dark?'#bdd5d8':'#315f68');
   const active=n.id===selected,highlight=!selected||near.has(n.id)||n.domain===focusDomain&&n.kind==='domain';
   ctx.globalAlpha=highlight?1:.28;
   if(active){ctx.strokeStyle=col;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(x,y,radius+6,0,Math.PI*2);ctx.stroke()}
   const g=ctx.createRadialGradient(x-radius*.33,y-radius*.38,radius*.06,x,y,radius);
   g.addColorStop(0,dark?'#eef5f7':'#f8fcff');g.addColorStop(.35,col);g.addColorStop(1,dark?'#22323c':col);
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();
   hits.push({id:n.id,x,y,r:Math.max(12,radius+5),z:n.p.z});
   const important=n.kind==='root'||n.kind==='domain'||active||near.has(n.id);
   if(n.kind==='topic'&&camera.distance>650&&!important)continue;
   ctx.font=(important?'600 ':'400 ')+(n.kind==='domain'?14:n.kind==='root'?15:12)+'px system-ui, sans-serif';
   const label=n.name,tw=ctx.measureText(label).width,ly=y+radius+15,rect={x:x-tw/2-3,y:ly-12,w:tw+6,h:17};
   if(!important&&occupied.some(b=>rect.x<b.x+b.w&&rect.x+rect.w>b.x&&rect.y<b.y+b.h&&rect.y+rect.h>b.y))continue;
   occupied.push(rect);ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.strokeStyle=dark?'#202930':'#f6f8fa';ctx.lineWidth=3;ctx.strokeText(label,x,ly);ctx.fillStyle=ink;ctx.fillText(label,x,ly);
   hits.push({id:n.id,x,y:ly-6,r:Math.max(13,tw/2),label:true,w:tw,h:17,z:n.p.z});
  }
  ctx.globalAlpha=1;details?.(list.length,Math.round(1140/camera.distance*100));
 }
 function focus(id){const p=world.get(id);if(!p)return;camera.target={...p};camera.panX=camera.panY=0;camera.distance=byId[id].kind==='domain'?520:byId[id].kind==='chapter'?420:330;draw()}
 function zoom(f){camera.distance=Math.max(170,Math.min(2300,camera.distance/f));draw()}
 function pick(x,y){return hits.slice().reverse().find(p=>p.label?Math.abs(x-p.x)<=p.w/2+5&&Math.abs(y-p.y)<=12:Math.hypot(x-p.x,y-p.y)<=p.r)?.id}
 const pos=e=>{const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
 const dist=()=>{let [a,b]=[...pointers.values()];return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0};
 canvas.addEventListener('pointerdown',e=>{e.preventDefault();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,pos(e));drag={start:pos(e),last:pos(e),moved:false,pan:e.shiftKey||e.button===1||e.button===2};if(pointers.size>1)drag.moved=true});
 canvas.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;const p=pos(e),old=pointers.get(e.pointerId),before=dist();pointers.set(e.pointerId,p);
  if(pointers.size===2){let after=dist();if(before>0)zoom(after/before);camera.panX+=(p.x-old.x)/2;camera.panY+=(p.y-old.y)/2;draw();return}
  if(!drag)return;const dx=p.x-old.x,dy=p.y-old.y;
  if(Math.hypot(p.x-drag.start.x,p.y-drag.start.y)>5)drag.moved=true;
  if(drag.moved){if(drag.pan){camera.panX+=dx;camera.panY+=dy}else{rotateDrag(camera,dx,dy,canvas.dataset.flipX==='true',canvas.dataset.flipY==='true')}draw()}
 });
 canvas.addEventListener('pointerup',e=>{const p=pos(e);pointers.delete(e.pointerId);if(drag&&!drag.moved&&pointers.size===0){const id=pick(p.x,p.y);if(id){select(id)}}if(!pointers.size)drag=null});
 canvas.addEventListener('dblclick',e=>{const p=pos(e),id=pick(p.x,p.y);if(id&&byId[id].kind==='topic')study(id);else if(id)focus(id)});
 canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);drag=null});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))},{passive:false});
 canvas.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='=')zoom(1.2);else if(e.key==='-')zoom(1/1.2);else if(e.key==='Home')reset();else if(e.key.startsWith('Arrow')){e.preventDefault();camera.yaw+=(e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0);camera.pitch=Math.max(-1.5,Math.min(1.5,camera.pitch+(e.key==='ArrowUp'?-.15:e.key==='ArrowDown'?.15:0)));draw()}});
 new ResizeObserver(draw).observe(canvas);
 reset();return {available:!!ctx,reset,zoom,focus,draw,update:s=>{state=s;draw()}};
}
