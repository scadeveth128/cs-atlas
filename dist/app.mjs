import {textbook,deepIds,depthLabel} from './textbook/index.mjs';
import {teaching,glossary} from './teaching.mjs';
import {figure} from './textbook/figures.mjs';
import {allPractices,practice,currentQuizIds} from './practice.mjs';
import {paths,pathTitles,prerequisites,orderPath,nextLesson,followups} from './learning-path.mjs';
import {createSpaceGraph} from './space-graph.mjs';
import {spatialViews} from './simulators-v3.mjs';
import {domains,nodes,edges,byId,domainById,children,relationTypes,labCategories} from './data.mjs';
import {lessons,completeIds} from './lessons.mjs';
import {simulators,renderVisual} from './simulators.mjs';
import {VERSION,RELEASE} from './version.mjs';
import {onOffline,getOfflineState,initializeOffline,downloadOffline,verifyOffline,checkUpdate,requestInstall,refreshOffline} from './offline.mjs';
import {encodeRecords,mergeRecords} from './records.mjs';
import {questions} from './questions.mjs';
import {runnable} from './runnable.mjs';

const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>', network:'<circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m6.4 6.4 3.5 3.5m4.2 4.2 3.5 3.5m0-11.2-3.5 3.5m-4.2 4.2-3.5 3.5"/>',
 flask:'<path d="M9 3h6m-5 0v7l-6 10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1L14 10V3M7 16h10"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
 moon:'<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
 'panel-left':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>','panel-right':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>','check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 link:'<path d="m10 13 4-4M7.5 15.5l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M16.5 8.5l1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" transform="translate(0 1) scale(.93)"/>',
 maximize:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',minimize:'<path d="M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 book:'<path d="M4 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zm16 0h-3a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h3z"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
 memory:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 10v4m5-4v4m5-4v4M7 17v3m5-3v3m5-3v3"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-6 5-6 13 0 18M12 3c6 5 6 13 0 18"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M3 6h1m-1 6h1m-1 6h1"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 play:'<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>',pause:'<path d="M9 5v14m6-14v14" stroke-width="3"/>',step:'<path d="m5 5 11 7-11 7z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>',back:'<path d="m19 5-11 7 11 7z" fill="currentColor" stroke="none"/><path d="M5 5v14"/>',reset:'<path d="M4 11a8 8 0 1 1 2 6M4 4v7h7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',check:'<path d="m5 12 4 4L19 6"/>',bulb:'<path d="M9 18h6m-5 3h4M8 15c-5-5-1-12 4-12s9 7 4 12l-1 3H9z"/>',alert:'<path d="M12 3 2 20h20zM12 9v4m0 3v1"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'
};
const icon=n=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[n]||icons.book)+'</svg>';
function iconsIn(root=document){$$('[data-icon]',root).forEach(el=>{el.innerHTML=icon(el.dataset.icon)})}
const getStore=()=>{try{return JSON.parse(localStorage.getItem('cs-atlas-v1')||'{}')}catch{return {}}};
let saved=getStore();let favorites=new Set(Array.isArray(saved.favorites)?saved.favorites:[]),learned=new Set(Array.isArray(saved.learned)?saved.learned:[]),quizAnswers=saved.quizAnswers||{};
let theme=saved.theme==='dark'?'dark':'light',seen=new Set([...(saved.seen||[]),...learned]),wrong=saved.wrong&&typeof saved.wrong==='object'?saved.wrong:{},motion=saved.motion??matchMedia('(prefers-reduced-motion: reduce)').matches,graphMode=saved.graphMode==='2d'?'2d':'3d',routeKey=saved.routeKey||'cpp',mistakeDomain='all',mistakeType='all',mistakeFilter='open',studyHistory=[];
const bank=allPractices(lessons);
function setMotion(){document.documentElement.dataset.motion=motion?'reduced':'full';$('#motion-toggle').classList.toggle('active',motion);$('#motion-toggle').setAttribute('aria-pressed',String(motion))}
let flipX=saved.flipX===true,flipY=saved.flipY===true;
function applyAxes(){Object.assign($('#space-canvas').dataset,{flipX,flipY})}
applyAxes();
function persist(){try{localStorage.setItem('cs-atlas-v1',JSON.stringify({favorites:[...favorites],learned:[...learned],quizAnswers,theme,seen:[...seen],wrong,motion,graphMode,routeKey,flipX,flipY}));return true}catch{toast('浏览器本地存储不可用，进度暂时只保存在本次会话。');return false}}
function setTheme(){document.documentElement.dataset.theme=theme;$('#theme').innerHTML=icon(theme==='dark'?'sun':'moon');$('#theme').title=theme==='dark'?'切换浅色模式':'切换深色模式'}
iconsIn();setTheme();setMotion();
let studyId='pointer',selected=null,view='graph',panelTab='explain',labId='binary',showLinks=true,expanded=new Set(domains.map(d=>d.id)),outlineExpanded=new Set(['ds']),positions=new Map(),visible=[],visibleEdges=[],visibleMap=new Map(),transform={x:0,y:0,k:1},fitScale=1,simSession=null,toastTimer=null,modalMode=null;
const graphSvg=$('#graph-svg'),canvas=$('#canvas');
let space=null;
const topicCount=nodes.filter(n=>n.kind==='topic').length;
const completeGraphIds=completeIds.filter(id=>byId[id]?.kind==='topic');
const lessonCount=completeIds.length;
const colorOf=n=>domainById[n?.domain]?.color||'#557d86';
const cName=n=>domainById[n?.domain]?.name||'计算机科学';
const topicReady=id=>!!lessons[id];
const hasSim=id=>!!simulators[lessons[id]?.simulator];
const isLab=id=>labCategories.some(c=>c.items.some(i=>i[0]===id));
const childrenOf=id=>children(id);
const domainIcon={ds:'layers',co:'cpu',cpp:'code',os:'memory',net:'globe'};
const lessonIcon={pointer:'code',linked:'link',cache:'cpu',virtual:'memory',tcp:'network',binary:'target',bubble:'layers',bfs:'network',dp:'layers','two-pointer':'target','sequential-search':'list',complexity:'layers'};
const preferred=['pointer','linked','cache','virtual','tcp','binary','bubble','bfs'];
const setView=(v)=>{
 if(view===v){if(v==='graph')renderGraph();if(v==='study')renderStudy();if(v==='route')renderRoute();if(v==='wrong')renderWrong();return}
 stopSimulator();view=v;
 $$('.tab').forEach(t=>t.classList.toggle('active',t.dataset.view===(v==='study'?(isLab(studyId)?'lab':'graph'):v)));
 $('#graph-view').classList.toggle('hidden',v!=='graph');$('#lab-view').classList.toggle('hidden',v!=='lab');$('#study-view').classList.toggle('hidden',v!=='study');$('#route-view').classList.toggle('hidden',v!=='route');$('#wrong-view').classList.toggle('hidden',v!=='wrong');
 if(v==='lab')renderLab();else if(v==='study')renderStudy();else if(v==='route')renderRoute();else if(v==='wrong')renderWrong();else{renderOutline();renderGraph();renderInspector();requestAnimationFrame(()=>fitGraph(false))}
};
const toast=msg=>{let el=$('#toast');el.textContent=msg;el.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.add('hidden'),2600)};
function refreshCounts(){
 let total=lessonCount,done=[...learned].filter(id=>completeIds.includes(id)).length;
 $('#progress-count').textContent=done+'/'+total;$('#progress-ring').style.setProperty('--progress',total?done/total*100+'%':'0%');
 $('#fav-count').textContent=favorites.size;$('#learned-count').textContent=done;
}
function toggleFavorite(id){if(favorites.has(id)){favorites.delete(id);toast('已移出收藏')}else{favorites.add(id);toast('已加入收藏')}persist();refreshCounts();$$('[data-favorite]').filter(b=>b.dataset.favorite===id).forEach(b=>{b.classList.toggle('active',favorites.has(id));b.setAttribute('aria-pressed',favorites.has(id));b.title=favorites.has(id)?'取消收藏':'加入收藏';if(b.classList.contains('text-favorite'))b.innerHTML=icon('bookmark')+(favorites.has(id)?'已收藏':'收藏')})}
function toggleLearned(id){if(!topicReady(id))return;let on=!learned.has(id);if(on)learned.add(id);else learned.delete(id);persist();refreshCounts();toast(on?'已标记为掌握':'已撤销掌握');$$('[data-learn]').filter(b=>b.dataset.learn===id).forEach(b=>{b.innerHTML=icon(on?'check-circle':'check')+(on?'已掌握 · 撤销':'标记掌握');b.classList.toggle('secondary',on);b.classList.toggle('primary',!on)});if(view==='graph'){renderOutline();renderGraph();if(selected===id){let chip=$('.title-status .status-chip');if(chip)chip.outerHTML=statusChip(id)}}else if(view==='study'&&studyId===id){let chip=$('.study-header .status-chip');if(chip)chip.outerHTML=statusChip(id)}else if(labId===id){let chip=$('.lab-complexity .status-chip');if(chip)chip.outerHTML=statusChip(id)}}
function openAncestors(id){let n=byId[id];if(!n)return;while(n.parent){expanded.add(n.parent);outlineExpanded.add(n.parent);n=byId[n.parent]}}
function selectNode(id,{focus=false,expand=true,tab='explain'}={}){
 if(!byId[id]){if(lessons[id])openLab(id);return}
 if(view!=='graph')setView('graph');
 selected=id==='atlas'?null:id;panelTab=tab;
 if(id==='atlas'){resetOverview();return}
 openAncestors(id);let n=byId[id];
 if(expand&&n.kind!=='topic'){expanded.add(id);outlineExpanded.add(id)}
 $('#inspector').classList.remove('hidden');renderOutline();renderGraph();renderInspector();
 if(focus)requestAnimationFrame(()=>focusNode(id));
}
function resetOverview(){
 selected=null;panelTab='explain';if(space&&graphMode==='3d')space.reset();expanded=new Set(domains.map(d=>d.id));outlineExpanded=new Set(['ds']);positions.clear();
 renderOutline();renderGraph();renderInspector();requestAnimationFrame(()=>fitGraph(false));
}
function toggleExpanded(id){
 if(expanded.has(id)){expanded.delete(id);outlineExpanded.delete(id);let n=selected?byId[selected]:null;while(n?.parent){if(n.parent===id){selected=id;panelTab='explain';break}n=byId[n.parent]}}
 else{openAncestors(id);expanded.add(id);outlineExpanded.add(id)}
 renderOutline();renderGraph();renderInspector();requestAnimationFrame(()=>fitGraph(false));
}
function toggleOutline(id){
 if(outlineExpanded.has(id)){outlineExpanded.delete(id);expanded.delete(id);let n=selected?byId[selected]:null;while(n?.parent){if(n.parent===id){selected=id;panelTab='explain';break}n=byId[n.parent]}renderInspector()}
 else {outlineExpanded.add(id);expanded.add(id);openAncestors(id)}
 renderOutline();renderGraph();requestAnimationFrame(()=>fitGraph(false))
}
function renderOutline(){
 $('#node-total').textContent=topicCount;
 $('#all-domains').classList.toggle('selected',!selected);
 $('#outline').innerHTML=domains.map(d=>{
 const row='<div class="outline-row outline-domain '+(selected===d.id?'is-selected':'')+'" style="--d:'+d.color+'"><button class="outline-toggle" data-outline-toggle="'+d.id+'" aria-label="'+(outlineExpanded.has(d.id)?'收起':'展开')+escape(d.name)+'">'+icon(outlineExpanded.has(d.id)?'down':'chevron')+'</button><span class="outline-dot"></span><button class="outline-name" data-node="'+d.id+'" title="'+escape(d.name)+'">'+escape(d.name)+'</button><span class="outline-count">'+childrenOf(d.id).length+'</span></div>';
 if(!outlineExpanded.has(d.id))return '<div class="outline-group">'+row+'</div>';
 return '<div class="outline-group">'+row+'<div class="outline-chapters">'+childrenOf(d.id).map(ch=>'<div class="outline-row outline-chapter '+(selected===ch.id?'is-selected':'')+'"><button class="outline-toggle" data-outline-toggle="'+ch.id+'" aria-label="'+(outlineExpanded.has(ch.id)?'收起':'展开')+escape(ch.name)+'">'+icon(outlineExpanded.has(ch.id)?'down':'chevron')+'</button><button class="outline-name" data-node="'+ch.id+'">'+escape(ch.name)+'</button><span class="outline-count">'+childrenOf(ch.id).length+'</span></div>'+(outlineExpanded.has(ch.id)?'<div class="outline-topics">'+childrenOf(ch.id).map(t=>'<div class="outline-row outline-topic '+(selected===t.id?'is-selected':'')+'" style="--d:'+d.color+'"><span class="topic-indicator '+(learned.has(t.id)?'learned':topicReady(t.id)?'complete':'')+'"></span><button class="outline-name" data-node="'+t.id+'" title="'+escape(t.name)+'">'+escape(t.name)+'</button></div>').join('')+'</div>':'')).join('')+'</div></div>';
 }).join('');
}
function calculateNodes(){
 const contextual=new Set();
 if(selected&&showLinks){for(const e of edges){if(e.type==='part'||(e.from!==selected&&e.to!==selected))continue;let n=byId[e.from===selected?e.to:e.from];while(n){contextual.add(n.id);if(!n.parent||n.parent==='atlas')break;n=byId[n.parent]}}}
 let arr=nodes.filter(n=>n.kind==='root'||n.kind==='domain'||contextual.has(n.id)||n.kind==='chapter'&&expanded.has(n.parent)||n.kind==='topic'&&expanded.has(n.parent)&&expanded.has(byId[n.parent].parent));
 const bounds=[];
 const dims=n=>n.kind==='root'?[120,140]:n.kind==='domain'?[Math.max(138,n.name.length*18+18),105]:n.kind==='chapter'?[Math.max(100,n.name.length*16+40),36]:[Math.max(108,n.name.length*14+32),32];
 const fixed=n=>{let p=n.pos.slice();if(n.domain==='net')p[1]+=56;return p};
 const out=[];
 for(const n of arr.filter(n=>n.kind!=='topic')){
 const [w,h]=dims(n);const p=positions.get(n.id)||fixed(n);const item={...n,x:p[0],y:p[1],w,h,color:colorOf(n)};out.push(item);bounds.push(item)
 }
 const clashes=(p,w,h)=>bounds.some(b=>Math.abs(p[0]-b.x)<(w+b.w)/2+10&&Math.abs(p[1]-b.y)<(h+b.h)/2+11);
 // Stable overview coordinates; newly expanded topics grow in the closest clear free positions.
 for(const n of arr.filter(n=>n.kind==='topic')){
 const [w,h]=dims(n),parent=out.find(q=>q.id===n.parent),domain=out.find(q=>q.id===n.domain);
 let p=positions.get(n.id);
 if(!p){
 const angle=Math.atan2(parent.y-domain.y,parent.x-domain.x);let best=null;
 for(let r=78;r<=450&&!best;r+=52){
  for(const a of [0,.45,-.45,.88,-.88,1.3,-1.3,1.8,-1.8,Math.PI]){
   let test=[parent.x+Math.cos(angle+a)*r,parent.y+Math.sin(angle+a)*r];
   if(!clashes(test,w,h)){best=test;break}
  }
 }
 p=best||[parent.x+195,parent.y+68*(n.index+1)]
 }
 const item={...n,x:p[0],y:p[1],w,h,color:colorOf(n)};out.push(item);bounds.push(item);
 }
 return out;
}
function geometry(n,other){
 let dx=other.x-n.x,dy=other.y-n.y;if(!dx&&!dy)return [n.x,n.y];
 if(n.kind==='root'||n.kind==='domain'){let r=n.kind==='root'?48:35,l=Math.hypot(dx,dy);return [n.x+dx/l*r,n.y+dy/l*r]}
 const t=Math.min((n.w/2)/Math.max(Math.abs(dx),.0001),(n.h/2)/Math.max(Math.abs(dy),.0001));
 return [n.x+dx*t,n.y+dy*t];
}
function drawGraphNode(n,near){
 let dim=selected&&!near.has(n.id),sel=selected===n.id;
 const attrs=' class="graph-node '+n.kind+(dim?' dim':'')+(sel?' selected':'')+'" data-graph-node="'+n.id+'" tabindex="0" role="button" aria-label="'+escape(n.name+(n.kind==='topic'?(topicReady(n.id)?'，可学习':'，待补充'):''))+'" transform="translate('+n.x+' '+n.y+')" style="--d:'+n.color+'"';
 const title='<title>'+escape(n.name+(n.kind==='topic'?(topicReady(n.id)?' · '+depthLabel(n.id):' · 待补充'):' · 点击展开'))+'</title>';
 if(n.kind==='root')return '<g'+attrs+'>'+title+'<circle class="root-outer" r="59"/><circle class="root-ring" r="43"/><g transform="translate(-18 -20) scale(1.13)"><path class="root-logo" d="M16 1 2 9 2 25 16 33 30 25 30 9ZM2 9 16 17 30 9M16 17v16M16 1v16"/><circle cx="16" cy="17" r="3" fill="var(--brand)"/></g><text class="root-text" y="79">CS Atlas</text><text class="root-sub" y="97">计算机科学</text></g>';
 if(n.kind==='domain')return '<g'+attrs+'>'+title+'<circle class="domain-outer" r="44"/><circle class="domain-circle" r="35"/><text class="domain-short" y="1">'+escape(n.short)+'</text><text class="domain-title" y="59">'+escape(n.name)+'</text></g>';
 if(n.kind==='chapter')return '<g'+attrs+'>'+title+'<rect class="chapter-shape" x="'+(-n.w/2)+'" y="-17" width="'+n.w+'" height="34" rx="8"/><circle class="chapter-dot" cx="'+(-n.w/2+12)+'" cy="0" r="3.1"/><text class="chapter-text" x="-4" y=".5">'+escape(n.name)+'</text><text class="expand-glyph" x="'+(n.w/2-12)+'" y=".5">'+(expanded.has(n.id)?'−':'+')+'</text></g>';
 return '<g'+attrs+'>'+title+'<rect class="topic-shape" x="'+(-n.w/2)+'" y="-15" width="'+n.w+'" height="30" rx="7"/><circle class="topic-status '+(!topicReady(n.id)?'pending':'')+'" cx="'+(-n.w/2+10)+'" cy="0" r="3.3" '+(learned.has(n.id)?'style="fill:#319c78"':'')+'/><text class="topic-text" x="4" y=".5">'+escape(n.name)+'</text></g>';
}
function renderGraph(){
 if(graphMode==='3d'&&space){
   space.update({selected,expanded,showLinks});$('#graph-breadcrumb').textContent=selected?cName(byId[selected]):'空间视图';$('#selection-status').textContent=selected?'已聚焦 '+byId[selected].name:'拖动旋转 · 点击领域聚焦';$('#links-toggle').classList.toggle('active',showLinks);
   $('#legend').innerHTML=Object.entries(relationTypes).map(([id,t])=>'<div class="legend-item" title="'+escape(t.desc)+'"><svg viewBox="0 0 24 10"><line x1="1" y1="5" x2="23" y2="5" stroke="'+t.color+'" stroke-width="2" stroke-dasharray="'+t.dash+'"/></svg>'+t.name+'</div>').join('');return;
 }
 visible=calculateNodes();visibleMap=new Map(visible.map(n=>[n.id,n]));
 visibleEdges=edges.filter(e=>visibleMap.has(e.from)&&visibleMap.has(e.to)&&(showLinks||e.type==='part'));
 let near=new Set(selected?[selected]:[]);if(selected)for(let e of visibleEdges){if(e.from===selected)near.add(e.to);if(e.to===selected)near.add(e.from)}
 $('#graph-defs').innerHTML=Object.entries(relationTypes).filter(([id])=>id!=='part').map(([id,t])=>'<marker id="arrow-'+id+'" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 8 4 L 0 8 z" fill="'+t.color+'"/></marker>').join('');
 $('#graph-edges').innerHTML=visibleEdges.map(e=>{
 const a=visibleMap.get(e.from),b=visibleMap.get(e.to),[x,y]=geometry(a,b),[X,Y]=geometry(b,a),strong=selected&&(e.from===selected||e.to===selected),dim=selected&&!strong,t=relationTypes[e.type];
 let marker=e.type==='prerequisite'||e.type==='application'?' marker-end="url(#arrow-'+e.type+')"':'';
 return '<path class="graph-edge edge-'+e.type+(strong?' strong':'')+(dim?' dim':'')+'" d="M'+x+' '+y+' L'+X+' '+Y+'" '+(e.type!=='part'?'stroke="'+t.color+'" stroke-dasharray="'+t.dash+'"':'')+marker+'><title>'+escape(a.name+' '+t.name+' '+b.name+'：'+e.reason)+'</title></path>';
 }).join('');
 $('#graph-nodes').innerHTML=visible.map(n=>drawGraphNode(n,near)).join('');
 $('#graph-status').textContent=visible.length+' 个可见节点 · '+visibleEdges.length+' 条连接 · '+topicCount+' 个知识点';
 $('#graph-breadcrumb').textContent=selected?cName(byId[selected]):'全局视图';
 $('#selection-status').textContent=selected?'直接关联 '+Math.max(0,near.size-1)+' 个节点':'选择节点，探索知识联系';
 $('#links-toggle').classList.toggle('active',showLinks);
 $('#legend').innerHTML=Object.entries(relationTypes).map(([id,t])=>'<div class="legend-item" title="'+escape(t.desc)+'"><svg viewBox="0 0 24 10"><line x1="1" y1="5" x2="23" y2="5" stroke="'+(id==='part'?'var(--line)':t.color)+'" stroke-width="2" stroke-dasharray="'+t.dash+'"/></svg>'+t.name+'</div>').join('');
 applyTransform();
}
function graphBounds(){
 return visible.reduce((b,n)=>({minX:Math.min(b.minX,n.x-n.w/2-12),maxX:Math.max(b.maxX,n.x+n.w/2+12),minY:Math.min(b.minY,n.y-(n.kind==='root'?62:n.kind==='domain'?48:n.h/2)-5),maxY:Math.max(b.maxY,n.y+(n.kind==='root'?110:n.kind==='domain'?70:n.h/2)+10)}),{minX:Infinity,maxX:-Infinity,minY:Infinity,maxY:-Infinity});
}
function applyTransform(){
 $('#viewport').setAttribute('transform','translate('+transform.x+' '+transform.y+') scale('+transform.k+')');
 $('#zoom-value').textContent=Math.round(transform.k/fitScale*100)+'%';
 const mini=$('#mini-svg'),b=graphBounds();if(!Number.isFinite(b.minX))return;
 let pad=45,vb=[b.minX-pad,b.minY-pad,b.maxX-b.minX+2*pad,b.maxY-b.minY+2*pad];mini.setAttribute('viewBox',vb.join(' '));
 let rect={x:-transform.x/transform.k,y:-transform.y/transform.k,w:canvas.clientWidth/transform.k,h:canvas.clientHeight/transform.k};
 mini.innerHTML=visibleEdges.filter(e=>e.type==='part').map(e=>{const a=visibleMap.get(e.from),c=visibleMap.get(e.to);return '<line class="mini-edge" x1="'+a.x+'" y1="'+a.y+'" x2="'+c.x+'" y2="'+c.y+'"/>'}).join('')+visible.map(n=>'<circle cx="'+n.x+'" cy="'+n.y+'" r="'+(n.kind==='root'?19:n.kind==='domain'?17:8)+'" fill="'+n.color+'"/>').join('')+'<rect class="mini-view" x="'+rect.x+'" y="'+rect.y+'" width="'+rect.w+'" height="'+rect.h+'"/>';
}
function fitGraph(reset=true){
 if(graphMode==='3d'&&space){if(reset)space.reset();else space.draw();return}
 if(!visible.length||!canvas.clientWidth||!canvas.clientHeight)return;
 if(reset){positions.clear();renderGraph()}
 let b=graphBounds(),w=canvas.clientWidth,h=canvas.clientHeight;
 let k=Math.min((w-32)/(b.maxX-b.minX),(h-38)/(b.maxY-b.minY),1.25);
 k=Math.max(.15,k);fitScale=k;transform={k,x:w/2-(b.minX+b.maxX)/2*k,y:h/2-(b.minY+b.maxY)/2*k};applyTransform();
}
function focusNode(id){
 if(graphMode==='3d'&&space){space.focus(id);return}
 const n=visibleMap.get(id);if(!n)return;
 let k=Math.max(fitScale,Math.min(1.35,canvas.clientWidth/500));if(n.kind==='domain')k=Math.max(fitScale,Math.min(1.05,canvas.clientWidth/560));
 if(n.kind==='topic'&&selected===id){let related=[n,...visibleEdges.filter(e=>e.type!=='part'&&(e.from===id||e.to===id)).map(e=>visibleMap.get(e.from===id?e.to:e.from)).filter(Boolean)];if(related.length>1){let l=Math.min(...related.map(q=>q.x-q.w/2)),r=Math.max(...related.map(q=>q.x+q.w/2)),t=Math.min(...related.map(q=>q.y-q.h/2)),b=Math.max(...related.map(q=>q.y+q.h/2));let scale=Math.min(k,(canvas.clientWidth-64)/(r-l+1),(canvas.clientHeight-85)/(b-t+1));if(scale>=fitScale*.72){transform={k:scale,x:canvas.clientWidth/2-(l+r)/2*scale,y:canvas.clientHeight/2-(t+b)/2*scale};applyTransform();return}}}
 transform={k,x:canvas.clientWidth/2-n.x*k,y:canvas.clientHeight/2-n.y*k};applyTransform()
}
function zoomAt(f,x=canvas.clientWidth/2,y=canvas.clientHeight/2){if(graphMode==='3d'&&space){space.zoom(f);return}let newK=Math.max(.15,Math.min(3.5,transform.k*f)),r=newK/transform.k;transform.x=x-(x-transform.x)*r;transform.y=y-(y-transform.y)*r;transform.k=newK;applyTransform()}
let pointers=new Map(),gesture=null,pinch=null;
graphSvg.addEventListener('pointerdown',e=>{
 if(e.button!==0&&e.pointerType==='mouse')return;
 const re=graphSvg.getBoundingClientRect(),p={x:e.clientX-re.left,y:e.clientY-re.top};pointers.set(e.pointerId,p);
 graphSvg.setPointerCapture(e.pointerId);
 if(pointers.size===2){let pts=[...pointers.values()];pinch={distance:Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y),mid:{x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2}};gesture=null;return}
 const g=e.target.closest('[data-graph-node]'),node=g&&visibleMap.get(g.dataset.graphNode);gesture={pointer:e.pointerId,start:p,last:p,node,moved:false};graphSvg.classList.add('dragging')
});
graphSvg.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;let rect=graphSvg.getBoundingClientRect(),p={x:e.clientX-rect.left,y:e.clientY-rect.top};pointers.set(e.pointerId,p);
 if(pointers.size===2&&pinch){let pts=[...pointers.values()],d=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y),mid={x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2};if(pinch.distance>5){transform.x+=mid.x-pinch.mid.x;transform.y+=mid.y-pinch.mid.y;zoomAt(d/pinch.distance,mid.x,mid.y)}pinch={distance:d,mid};return}
 if(!gesture||gesture.pointer!==e.pointerId)return;let dx=p.x-gesture.last.x,dy=p.y-gesture.last.y;if(Math.hypot(p.x-gesture.start.x,p.y-gesture.start.y)>4)gesture.moved=true;
 if(gesture.moved){if(gesture.node){let n=visibleMap.get(gesture.node.id);if(n){positions.set(n.id,[n.x+dx/transform.k,n.y+dy/transform.k]);renderGraph()}}else{transform.x+=dx;transform.y+=dy;applyTransform()}}
 gesture.last=p;
});
function endPointer(e,cancel=false){
 pointers.delete(e.pointerId);if(pinch){if(pointers.size===0)pinch=null;gesture=null}
 if(gesture&&gesture.pointer===e.pointerId){const g=gesture;gesture=null;if(!g.moved&&!cancel){if(g.node){if(g.node.id==='atlas')resetOverview();else if(g.node.kind!=='topic'&&selected===g.node.id&&expanded.has(g.node.id))toggleExpanded(g.node.id);else selectNode(g.node.id,{focus:g.node.kind!=='domain',expand:true})}else if(selected){selected=null;renderGraph();renderOutline();renderInspector()}}}
 if(!pointers.size)graphSvg.classList.remove('dragging')
}
graphSvg.addEventListener('pointerup',e=>endPointer(e));graphSvg.addEventListener('pointercancel',e=>endPointer(e,true));
graphSvg.addEventListener('wheel',e=>{e.preventDefault();let r=graphSvg.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.0017),e.clientX-r.left,e.clientY-r.top)},{passive:false});
graphSvg.addEventListener('keydown',e=>{let n=e.target.closest('[data-graph-node]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selectNode(n.dataset.graphNode,{focus:true})}});
const resizeObserver=new ResizeObserver(()=>{if(view==='graph'&&canvas.clientWidth)fitGraph(false)});resizeObserver.observe(canvas);
function statusChip(id){return topicReady(id)?'<span class="status-chip ready">'+icon(learned.has(id)?'check-circle':'check')+(learned.has(id)?'已掌握':seen.has(id)?'已学习 · 待巩固':hasSim(id)?'可学习 + 模拟':'可学习')+'</span>':'<span class="status-chip pending">'+icon('clock')+'待补充</span>'}
function qualityBadge(id){return topicReady(id)?'<span class="lesson-quality '+(textbook[id]?'deep':'basic')+'">'+depthLabel(id)+'</span>':''}
function titleActions(id){return '<button class="icon-btn favorite '+(favorites.has(id)?'active':'')+'" data-favorite="'+id+'" title="'+(favorites.has(id)?'取消收藏':'加入收藏')+'" aria-label="收藏" aria-pressed="'+favorites.has(id)+'">'+icon('bookmark')+'</button>'}
function inspectorHead(){return '<div class="inspector-head"><span>学习面板</span><div><button class="icon-btn" id="inspector-wide" aria-label="扩大或缩小学习面板" title="扩大 / 缩小面板">'+icon($('#inspector').classList.contains('wide')?'minimize':'maximize')+'</button><button class="icon-btn" id="inspector-close" aria-label="关闭学习面板" title="关闭学习面板">'+icon('close')+'</button></div></div>'}
function quickRow(id){let n=byId[id],l=lessons[id],d=colorOf(n);return '<button class="quick-row" data-node="'+id+'" style="--d:'+d+'"><span class="quick-icon">'+icon(lessonIcon[id]||'book')+'</span><span class="quick-text"><b>'+escape(l?.title||n?.name)+'</b><small>'+escape(cName(n))+' · '+(topicReady(id)?depthLabel(id)+(hasSim(id)?' · 模拟':''):'待补充')+'</small></span>'+icon('chevron')+'</button>'}
function childRow(n){const count=n.kind==='chapter'?childrenOf(n.id).length:null;return '<button class="child-row" data-node="'+n.id+'" style="--d:'+colorOf(n)+'"><i class="relation-badge"></i><span><b>'+escape(n.name)+'</b><small>'+(count===null?(topicReady(n.id)?depthLabel(n.id)+(hasSim(n.id)?' · 模拟':''):'待补充'):(count+' 个知识点 · '+childrenOf(n.id).filter(k=>topicReady(k.id)).length+' 个可学习'))+'</small></span>'+icon('chevron')+'</button>'}
function relationRows(id,study=false){
 const list=edges.filter(e=>(e.from===id||e.to===id)&&e.type!=='part');
 if(!list.length)return '<p class="panel-description">暂无额外关联边，可返回上级章节继续探索。</p>';
 return list.map(e=>{let other=e.from===id?e.to:e.from,n=byId[other],type=relationTypes[e.type],dir=e.type==='prerequisite'?(e.to===id?'前置知识':'后续知识'):e.type==='application'?(e.from===id?'实际应用':'知识基础'):type.name;return '<button class="relation-row" '+(study&&topicReady(other)?'data-study':'data-node')+'="'+other+'" style="--d:'+type.color+'"><i class="relation-badge"></i><span><b>'+escape(n.name)+' <small> · '+escape(dir)+'</small></b><small>'+escape(e.reason)+'</small></span>'+icon('chevron')+'</button>'}).join('');
}
function learnButton(id){const on=learned.has(id);return '<button class="'+(on?'secondary':'primary')+'" data-learn="'+id+'">'+icon(on?'check-circle':'check')+(on?'已掌握 · 撤销':'标记掌握')+'</button>'}
function lessonSection(title,text,i='book',example=false){return '<section class="lesson-section"><h3>'+icon(i)+escape(title)+'</h3><p class="'+(example?'example':'')+'">'+escape(text)+'</p></section>'}
function mistakes(l){return '<section class="lesson-section"><h3>'+icon('alert')+'常见易错点</h3><ul>'+l.mistakes.map(x=>'<li>'+escape(x)+'</li>').join('')+'</ul></section>'}
function welcome(){
 return inspectorHead()+'<div class="inspector-scroll"><div class="welcome-top"><div class="welcome-emblem">'+icon('network')+'你的计算机知识地图</div><h2>把知识连接起来。</h2><p>从 C++ 代码到存储与网络协议，沿着知识之间的真实联系建立完整的理解。</p><div class="overview-counts"><div><b>'+domains.length+'</b><small>知识领域</small></div><div><b>'+topicCount+'</b><small>知识点</small></div><div><b>'+completeGraphIds.length+'</b><small>可学习课程</small></div></div></div><div class="section-title">开始探索<small>已完成的交互节点</small></div><div class="quick-list">'+preferred.map(quickRow).join('')+'</div><div class="info-callout">本版已深度重写 '+deepIds.length+' 节课程，其余为基础版待深化。所有已有学习页均保留；点击节点查看具体课程状态。</div></div>';
}
function renderInspector(){
 stopSimulator();let root=$('#inspector-content');if(!selected){root.innerHTML=welcome();return}
 let n=byId[selected];if(!n){selected=null;root.innerHTML=welcome();return}
 let l=lessons[n.id],ready=topicReady(n.id),d=colorOf(n),parent=byId[n.parent],crumb=cName(n)+(parent?.kind==='chapter'?' / '+parent.name:'');
 let title=inspectorHead()+'<div class="panel-title-wrap" style="--d:'+d+'"><div class="panel-kicker"><span class="domain-square"></span>'+escape(crumb)+'</div><div class="panel-title-row"><h2>'+escape(l?.title||n.name)+'</h2>'+titleActions(n.id)+'</div>'+(l?'<p class="subtitle">'+escape(l.subtitle)+'</p>':n.en?'<p class="subtitle">'+escape(n.en)+'</p>':'')+'<div class="title-status">'+(n.kind==='topic'?statusChip(n.id)+qualityBadge(n.id):'<span class="status-chip">'+(n.kind==='domain'?'知识领域':'知识章节')+'</span>')+'</div></div>';
 if(n.kind!=='topic'){
 let list=childrenOf(n.id),count=n.kind==='domain'?nodes.filter(t=>t.domain===n.id&&t.kind==='topic').length:list.length;
 root.innerHTML=title+'<div class="inspector-scroll"><p class="panel-description">'+escape(n.description)+'</p><div class="overview-counts"><div><b>'+list.length+'</b><small>'+ (n.kind==='domain'?'章节':'知识点') +'</small></div><div><b>'+(n.kind==='domain'?count:list.filter(t=>!topicReady(t.id)).length)+'</b><small>'+(n.kind==='domain'?'知识点':'待补充')+'</small></div><div><b>'+nodes.filter(t=>t.kind==='topic'&&topicReady(t.id)&&(n.kind==='domain'?t.domain===n.id:t.parent===n.id)).length+'</b><small>可学习课程</small></div></div><div class="section-title">'+(n.kind==='domain'?'课程章节':'知识点')+'<small>'+list.length+' 项</small></div>'+list.map(childRow).join('')+'<div class="section-title">关联知识</div>'+relationRows(n.id)+'</div><div class="panel-bottom"><button class="secondary" data-expand="'+n.id+'">'+icon(expanded.has(n.id)?'minus':'plus')+(expanded.has(n.id)?'收起节点':'展开节点')+'</button><button class="primary" data-focus="'+n.id+'">'+icon('target')+'定位节点</button></div>';return;
 }
 if(!ready){root.innerHTML=title+'<div class="inspector-scroll"><div class="pending-box"><h3>'+icon('clock')+'讲解内容待补充</h3><p>该节点已正式纳入「'+escape(parent.name)+'」章节及知识图谱。本版本暂未提供详细定义、练习或模拟，不以占位文字假装完成。</p></div><div class="section-title">已建立的知识关联</div>'+relationRows(n.id)+'<div class="section-title">同章知识</div>'+childrenOf(n.parent).filter(k=>k.id!==n.id).map(childRow).join('')+'</div><div class="panel-bottom"><button class="secondary" data-node="'+n.parent+'">'+icon('layers')+'返回章节</button><button class="primary" data-focus="'+n.id+'">'+icon('target')+'定位节点</button></div>';return}
 if(panelTab==='simulate'&&!hasSim(n.id))panelTab='explain';
 let tabs='<div class="panel-tabs">'+[['explain','讲解'],...(hasSim(n.id)?[['simulate','模拟实验']]:[]),['quiz','练习']].map(([id,name])=>'<button class="panel-tab '+(panelTab===id?'active':'')+'" data-panel-tab="'+id+'">'+name+'</button>').join('')+'</div>';
 let content='';
 if(panelTab==='explain')content=lessonSection('通俗解释',l.intro,'bulb')+'<button class="primary lesson-action" data-study="'+n.id+'">'+icon('book')+'进入完整学习页面</button>'+lessonSection('严谨定义',l.definition,'book')+lessonSection('具体例子',l.example,'target',true)+lessonSection('实际用途',l.usage,'flask')+mistakes(l)+'<div class="section-title">相关知识</div>'+relationRows(n.id);
 if(panelTab==='simulate')content='<div class="simulator" id="panel-sim"></div><div class="section-title">示例代码 <small>随步骤高亮</small></div>'+codeBlock(l,'panel-code');
 if(panelTab==='quiz')content=quizMarkup(l)+lessonSection('复习要点',l.definition,'book')+'<button class="secondary lesson-action" data-panel-tab="explain">'+icon('book')+'返回讲解</button>';
 root.innerHTML=title+tabs+'<div class="inspector-scroll" style="--d:'+d+'">'+content+'</div><div class="panel-bottom">'+('<button class="secondary" data-study="'+n.id+'">'+icon('book')+'完整学习</button>')+learnButton(n.id)+'</div>';
 if(panelTab==='simulate')mountSimulator($('#panel-sim'),l,$('#panel-code'));
}
function quizMarkup(l,heading=true){
 const ids=currentQuizIds(l.id);
 return (heading?'<div class="section-title">理解与应用检验</div>':'')+ids.map(quizCard).join('');
}
function quizCard(id,retry=false){
 const q=bank[id];if(!q)return '';const selectedAnswer=quizAnswers[id],answered=selectedAnswer!==undefined,l=lessons[q.lesson],related=q.related&&lessons[q.related]?q.related:prerequisites(q.lesson).find(x=>lessons[x])||byId[q.lesson]?.relatedIds.find(x=>lessons[x]&&x!==q.lesson);
 return '<div class="quiz v3-quiz" data-quiz="'+id+'"><div class="quiz-kind">'+escape(q.type)+'</div><div class="question">'+escape(q.q)+'</div>'+q.options.map((x,i)=>'<button class="quiz-option '+(answered?(i===q.correct?'correct':i===selectedAnswer?'wrong':''):'')+'" data-quiz-answer="'+id+'" data-answer="'+i+'"><span class="quiz-radio"></span>'+escape(x)+'</button>').join('')+(answered?'<div class="quiz-feedback"><strong>'+(selectedAnswer===q.correct?'回答正确 · '+(wrong[id]?.resolved?'已订正':'继续保持'):'先别着急，看看这一项哪里不对')+'</strong><p>'+escape(q.why?.[selectedAnswer]||((selectedAnswer!==q.correct?'你选择了「'+q.options[selectedAnswer]+'」。本题应该依据：':'')+q.explanation))+'</p>'+(selectedAnswer!==q.correct&&q.why?'<p><b>正确理解：</b>'+escape(q.explanation)+'</p>':'')+(selectedAnswer!==q.correct?'<div class="quiz-actions">'+(related?'<button class="secondary" data-study="'+related+'">复习 '+escape(lessons[related].title)+'</button>':'')+'<button class="secondary" data-retry="'+id+'">再试一次</button>'+(practice[q.lesson]?.length?'<button class="secondary" data-similar="'+currentQuizIds(q.lesson).slice(1).find(x=>x!==id)+'">相似练习</button>':'')+'</div>':'')+'</div>':'')+'</div>';
}
function syntax(line){
 const re=/(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:int|long|bool|void|const|constexpr|struct|class|return|if|else|while|for|continue|break|new|true|false|vector|queue|pair|auto|std|nullptr|template|using|include|char|size_t)\b|\b\d+\b)/g;let out='',last=0;
 for(const m of line.matchAll(re)){out+=escape(line.slice(last,m.index));let t=m[0],cls=t.startsWith('//')?'comment':t.startsWith('"')||t.startsWith("'")?'str':/^\d/.test(t)?'num':'kw';out+='<span class="'+cls+'">'+escape(t)+'</span>';last=m.index+t.length}return out+escape(line.slice(last));
}
function codeBlock(l,id){return '<div class="code-block" id="'+id+'"><div class="code-head"><span>'+escape(l.codeKind||'C++ 教学片段')+'</span><button '+(l.runnable?'data-copy-run':'data-copy-block')+'="'+(l.runnable?l.id:id)+'">'+icon('copy')+' 复制</button></div><div class="code-lines">'+l.code.split('\n').map((line,i)=>'<div class="code-line" data-line="'+(i+1)+'"><span class="ln">'+(i+1)+'</span><span>'+syntax(line)+'</span></div>').join('')+'</div></div>'}
function mountSimulator(el,l,codeEl){
 stopSimulator();const model=simulators[l.simulator];if(!el||!model)return;
 let values=Object.fromEntries(model.fields.map(f=>[f.key,f.value])),frames=model.build(values),step=0,playing=false,timer=null,speed=850,spatial=false;
 el.innerHTML='<form class="sim-form">'+model.fields.map(f=>'<div class="sim-field"><label for="field-'+l.id+'-'+f.key+'">'+escape(f.label)+'</label><input id="field-'+l.id+'-'+f.key+'" name="'+f.key+'" value="'+escape(f.value)+'" autocomplete="off" spellcheck="false"></div>').join('')+'<button class="secondary" type="submit">'+icon('reset')+' 应用输入</button></form><div class="sim-error" aria-live="polite"></div>'+(spatialViews[l.simulator]?'<button class="secondary sim-space">切换空间分层视图</button>':'')+'<div class="sim-vis" aria-label="可视化执行状态"></div><div class="sim-note" aria-live="polite"></div><div class="sim-progress"><div></div></div><div class="sim-controls"><button class="icon-btn sim-reset" aria-label="重新开始" title="重新开始">'+icon('reset')+'</button><button class="icon-btn sim-back" aria-label="上一步" title="上一步">'+icon('back')+'</button><button class="primary sim-play" aria-label="播放">'+icon('play')+'播放</button><button class="icon-btn sim-next" aria-label="单步执行" title="单步执行">'+icon('step')+'</button><select class="speed" aria-label="播放速度"><option value="1400">0.6×</option><option value="850" selected>1×</option><option value="425">2×</option></select><span class="step-label"></span></div>';
 const render=()=>{
 if(!el.isConnected){stop();return}
 const f=frames[step];$('.sim-vis',el).innerHTML=spatial&&spatialViews[l.simulator]?spatialViews[l.simulator](f.state):renderVisual(l.simulator,f.state);$('.sim-note',el).textContent=f.note;
 $('.sim-progress div',el).style.width=(step+1)/frames.length*100+'%';$('.step-label',el).textContent=(step+1)+' / '+frames.length;$('.sim-back',el).disabled=step===0;$('.sim-next',el).disabled=step===frames.length-1;
 $('.sim-play',el).innerHTML=icon(playing?'pause':'play')+(playing?'暂停':step===frames.length-1?'重播':'播放');$('.sim-play',el).setAttribute('aria-label',playing?'暂停':'播放');
 if(codeEl){if(l.simulator==='pointer'||l.simulator==='reference'){const first=$('.code-line[data-line="1"] > span:last-child',codeEl),initial=frames[0].state;if(first)first.innerHTML=syntax('int a = '+initial.a+', b = '+initial.b+';');if(l.simulator==='reference'){const row=$('.code-line[data-line="4"] > span:last-child',codeEl);if(row)row.innerHTML=syntax('r = '+initial.val+';')}}$$('.code-line',codeEl).forEach(n=>n.classList.toggle('active',Number(n.dataset.line)===f.line));let row=$('.code-line.active',codeEl),container=$('.code-lines',codeEl);if(row&&container&&(row.getBoundingClientRect().top<container.getBoundingClientRect().top||row.getBoundingClientRect().bottom>container.getBoundingClientRect().bottom)){container.scrollTop=Math.max(0,container.scrollTop+row.getBoundingClientRect().top-container.getBoundingClientRect().top-container.clientHeight/2)}}
 };
 const stop=()=>{playing=false;clearInterval(timer);timer=null};
 const pause=()=>{stop();render()};
 const next=()=>{if(step<frames.length-1){step++;if(step===frames.length-1)stop();render()}else pause()};
 const play=()=>{if(playing){pause();return}if(step===frames.length-1)step=0;playing=true;timer=setInterval(next,speed);render()};
 $('.sim-space',el)?.addEventListener('click',()=>{spatial=!spatial;$('.sim-space',el).textContent=spatial?'切回二维视图':'切换空间分层视图';render()});
 $('.sim-form',el).addEventListener('submit',e=>{e.preventDefault();stop();try{values=Object.fromEntries(new FormData(e.target));frames=model.build(values);step=0;$('.sim-error',el).textContent='';render()}catch(error){$('.sim-error',el).textContent=error.message;render()}});
 $('.sim-reset',el).addEventListener('click',()=>{stop();step=0;render()});
 $('.sim-back',el).addEventListener('click',()=>{stop();step=Math.max(0,step-1);render()});
 $('.sim-next',el).addEventListener('click',()=>{stop();next()});
 $('.sim-play',el).addEventListener('click',play);
 $('.speed',el).addEventListener('change',e=>{speed=Number(e.target.value);if(playing){clearInterval(timer);timer=setInterval(next,speed)}});
 simSession={stop,el};render();
}
function stopSimulator(){if(simSession){simSession.stop();simSession=null}}
function labName(id){return lessons[id]?.title||labCategories.flatMap(c=>c.items).find(i=>i[0]===id)?.[1]||byId[id]?.name||id}
function openLab(id){labId=id;if(view==='lab')renderLab();else setView('lab')}
function renderLab(){
 stopSimulator();
 $('#lab-nav').innerHTML=labCategories.map(c=>'<div class="lab-category"><div class="lab-category-label">'+c.name+'</div>'+c.items.map(([id,name])=>'<button class="lab-item '+(labId===id?'active':'')+'" data-lab="'+id+'">'+icon(topicReady(id)?'play':'clock')+'<span>'+escape(name)+'</span>'+(!topicReady(id)?'<span class="lab-item-count">待补充</span>':'')+'</button>').join('')+'</div>').join('');
 let l=lessons[labId],n=byId[labId],cat=labCategories.find(c=>c.items.some(i=>i[0]===labId))?.name||'算法';
 const head='<div class="lab-breadcrumb">'+icon('flask')+'算法实验室 '+icon('chevron')+escape(cat)+'</div><div class="lab-title"><div><h1>'+escape(l?.title||labName(labId))+'</h1><p>'+escape(l?.subtitle||'算法知识节点')+'</p></div><div class="lab-actions">'+(n?'<button class="secondary" data-node="'+labId+'">'+icon('network')+'图谱定位</button>':'')+'<button class="secondary favorite text-favorite '+(favorites.has(labId)?'active':'')+'" data-favorite="'+labId+'">'+icon('bookmark')+(favorites.has(labId)?'已收藏':'收藏')+'</button></div></div>';
 if(!hasSim(labId)){
 $('#lab-main').innerHTML='<div class="lab-inner lab-pending">'+head+(topicReady(labId)?'<div class="info-callout">已有完整概念讲解，模拟实验尚待补充。 <button class="primary" data-study="'+labId+'">进入学习</button></div>':'')+'<div class="pending-box"><h3>'+icon('clock')+'实验待补充</h3><p>这个算法已经加入实验室的分类结构。当前版本尚未实现可交互执行；未完成的部分后续按统一接口补充。可先练习已完成的二分查找、冒泡排序、BFS 等实验。</p></div><div class="section-title">可操作的实验</div><div class="quick-list">'+['binary','bubble','bfs','two-pointer','dp','sequential-search','complexity'].map(id=>'<button class="child-row" data-lab="'+id+'"><span><b>'+escape(lessons[id].title)+'</b><small>'+escape(lessons[id].complexity)+'</small></span>'+icon('chevron')+'</button>').join('')+'</div></div>';return;
 }
 $('#lab-main').innerHTML='<div class="lab-inner">'+head+'<button class="secondary" data-study="'+labId+'">'+icon('book')+(textbook[labId]?'阅读深度教材':'阅读基础讲解')+'</button><p class="lab-description">'+escape(l.intro)+'</p><div class="lab-complexity">'+(l.complexity||'').split(' · ').map(x=>'<span>'+escape(x)+'</span>').join('')+statusChip(labId)+qualityBadge(labId)+'</div><div class="lab-grid"><section class="lab-card"><h2>可视化执行</h2><p class="card-sub">修改输入，观察每一步的数据与状态变化。</p><div class="simulator" id="lab-sim"></div></section><section class="lab-card"><h2>代码与执行位置</h2><p class="card-sub">当前步骤对应的 C++ 语句会同步高亮。</p>'+codeBlock(l,'lab-code')+'</section></div><div class="lab-explanations"><section class="lab-card"><h3>'+icon('bulb')+' 为什么这样设计</h3><p>'+escape(l.strategyWhy||l.definition)+'</p></section><section class="lab-card"><h3>'+icon('spark')+' 从朴素解法到优化</h3><p>'+escape(l.optimization||l.example)+'</p></section><section class="lab-card"><h3>'+icon('target')+' 适用条件</h3><p>'+escape(l.condition||l.usage)+'</p></section></div><div class="lab-bottom"><section class="lab-card"><h2>定义与易错点</h2>'+lessonSection('严谨定义',l.definition)+mistakes(l)+'</section><section class="lab-card"><h2>理解检验</h2>'+quizMarkup(l,false)+'<div style="margin-top:15px;display:flex;gap:8px">'+learnButton(labId)+'</div></section></div></div>';
 mountSimulator($('#lab-sim'),l,$('#lab-code'));$('#lab-main').scrollTop=0;
}
function resultRow(id){let n=byId[id],l=lessons[id],lab=!n,ready=topicReady(id),name=n?.name||l?.title||labName(id);return '<button class="result-row" data-result="'+id+'" style="--d:'+colorOf(n)+'"><span class="result-icon">'+icon(lab?'flask':n.kind==='topic'?'book':n.kind==='domain'?domainIcon[n.domain]:'layers')+'</span><span class="result-text"><b>'+escape(name)+'</b><small>'+escape(lab?'算法实验室':n.kind==='domain'?'知识领域':n.kind==='chapter'?cName(n):cName(n)+' / '+byId[n.parent]?.name)+(ready?' · '+depthLabel(id):'')+'</small></span>'+(lab||n?.kind==='topic'?statusChip(id):'')+icon('chevron')+'</button>'}
const aliases={knapsack:'0/1 背包 01背包 动态规划 knapsack',avl:'AVL 平衡二叉树 旋转',quick:'quick sort 快排 快速排序',heap:'heap 堆排序 最大堆 优先队列',mst:'最小生成树 Kruskal 克鲁斯卡尔',pointer:'pointer 指针 地址 解引用 memory',linked:'linked list 链表',cache:'cache 高速缓存 局部性',virtual:'virtual memory 虚拟 内存 分页 地址转换',tcp:'tcp handshake 三次握手 传输',binary:'binary search 二分 查找',bubble:'bubble sort 冒泡 排序',bfs:'bfs breadth first search 广度 搜索 图',dfs:'dfs depth first search 深度优先',dp:'dp dynamic programming 动态规划','two-pointer':'two pointer 双指针','sequential-search':'enumeration 枚举 线性扫描',complexity:'complexity 复杂度 大O 时间 空间',cpp:'cpp c++ c plus plus 现代',ds:'data structures',co:'computer organization',os:'operating systems',net:'computer networks'};
function searchResults(q){
 let norm=q.trim().toLowerCase(),all=nodes.filter(n=>n.kind!=='root').map(n=>n.id).concat([...new Set(labCategories.flatMap(c=>c.items.map(i=>i[0])))].filter(id=>!byId[id]));
 if(!norm)return preferred.concat(['ds','co','os','net','cpp']);
 let terms=norm.split(/\s+/),res=all.filter(id=>{let n=byId[id],l=lessons[id],hay=[id,n?.name,n?.en,l?.title,l?.subtitle,l?.definition,l?.principle,textbook[id]?.goal,textbook[id]?.entry.map(x=>x.title).join(' '),textbook[id]?.core.map(x=>x.title).join(' '),aliases[id],n?cName(n):'',n?.parent?byId[n.parent]?.name:'',labName(id)].filter(Boolean).join(' ').toLowerCase();return terms.every(t=>hay.includes(t))});
 res.sort((a,b)=>{let score=id=>{let n=byId[id],name=(n?.name||labName(id)).toLowerCase();return(name===norm?100:name.includes(norm)?60:aliases[id]?.toLowerCase().includes(norm)?40:0)+(topicReady(id)?8:0)};return score(b)-score(a)});return res.slice(0,100)
}
function showModal(mode){
 modalMode=mode;const modal=$('#modal');modal.classList.remove('hidden');
 if(mode==='axes'){
 modal.innerHTML='<div class="modal-panel"><div class="modal-head"><strong>三维拖动方向</strong><button class="icon-btn" id="modal-close" aria-label="关闭">'+icon('close')+'</button></div><div class="modal-content axes"><p>默认让近处节点跟手。反转只影响旋转，缩放和平移不变。</p><label><input type="checkbox" id="flip-x"> 水平反转</label><label><input type="checkbox" id="flip-y"> 垂直反转</label></div></div>';
 const x=$('#flip-x'),y=$('#flip-y');x.checked=flipX;y.checked=flipY;
 x.onchange=y.onchange=()=>{flipX=x.checked;flipY=y.checked;applyAxes();persist()};x.focus();return;
 }
 if(mode==='search'){
 modal.innerHTML='<div class="modal-panel"><div class="modal-head">'+icon('search')+'<input id="search-input" placeholder="搜索知识点、章节、算法..." aria-label="搜索知识点" autocomplete="off"><button class="icon-btn" id="modal-close" aria-label="关闭">'+icon('close')+'</button></div><div class="modal-content" id="search-results"></div></div>';
 let input=$('#search-input'),render=()=>{let q=input.value,res=searchResults(q);$('#search-results').innerHTML='<div class="modal-sub">'+(q?'搜索结果 · '+res.length+' 项':'推荐探索')+'</div>'+(res.length?res.map(resultRow).join(''):'<div class="modal-empty">没有匹配项。尝试「指针」「Cache」「TCP」或「算法」。</div>')};
 input.addEventListener('input',render);input.addEventListener('keydown',e=>{if(e.key==='Enter'){let row=$('[data-result]',$('#search-results'));if(row)row.click()}});render();requestAnimationFrame(()=>input.focus());
 }else{
 let isFav=mode==='favorites',isProgress=mode==='progress',ids=isFav?[...favorites]:isProgress?completeIds:[...learned],done=[...learned].filter(id=>completeIds.includes(id)).length;
 modal.innerHTML='<div class="modal-panel"><div class="modal-head"><h2>'+ (isFav?'收藏知识':isProgress?'学习进度':'已掌握知识')+'</h2><button class="icon-btn" id="modal-close" aria-label="关闭">'+icon('close')+'</button></div><div class="modal-content">'+(isProgress?'<div class="modal-progress"><h3>'+done+' / '+lessonCount+ ' 节课程已掌握</h3><p>统计所有可学习课程；教学深度标记独立于个人掌握记录。学习标记与收藏保存在当前浏览器。</p><div class="sim-progress" style="margin-top:12px"><div style="width:'+done/lessonCount*100+'%"></div></div></div>':'<div class="modal-sub">'+ids.length+' 项知识</div>')+(ids.length?ids.map(resultRow).join(''):'<div class="modal-empty">'+(isFav?'在学习面板点击书签，即可收藏知识点。':'完成学习后点击「标记掌握」，在这里复习。')+'</div>')+'</div></div>';
 }
}

function openStudy(id){if(!topicReady(id)){if(byId[id])selectNode(id,{focus:true});return}if(view==='study'&&studyId!==id)studyHistory.push({id:studyId,scroll:$('#study-main').scrollTop});seen.add(id);persist();studyId=id;if(view==='study')renderStudy();else setView('study')}
function rich(text,id,matched=new Set()){
 let str=String(text??'');const pattern=new RegExp(glossary.filter(g=>g.target!==id).map(g=>g.label.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&')).join('|'),'g');let out='',last=0;
 for(const m of str.matchAll(pattern)){out+=escape(str.slice(last,m.index));const g=glossary.find(t=>t.label===m[0]);out+=matched.has(g.label)?escape(m[0]):'<button class="term" data-term="'+escape(g.label)+'">'+escape(g.label)+'</button>';matched.add(g.label);last=m.index+m[0].length}return out+escape(str.slice(last))
}
const lessonLink=id=>lessons[id]?'<button class="route-chip" data-study="'+id+'">'+(learned.has(id)?'✓ ':'')+escape(lessons[id].title)+'</button>':'';
function showTerm(label){const g=glossary.find(x=>x.label===label);if(!g)return;modalMode='term';$('#modal').classList.remove('hidden');$('#modal').innerHTML='<div class="modal-panel term-panel"><div class="modal-head"><h2>'+escape(g.label)+'</h2><button id="modal-close" class="icon-btn" aria-label="关闭">'+icon('close')+'</button></div><div class="modal-content"><p>'+escape(g.definition)+'</p><div class="offline-buttons"><button data-term-study="'+g.target+'" class="primary">深入了解 '+escape(lessons[g.target]?.title||g.label)+'</button><button id="term-close" class="secondary">留在当前学习页</button></div></div></div>'}
function renderStudy(){
 stopSimulator();
 const sid=studyId,l=lessons[sid],n=byId[sid],d=colorOf(n),siblings=n?childrenOf(n.parent):labCategories.flatMap(c=>c.items.map(([id,name])=>({id,name}))),root=$('#study-main'),t=teaching[sid],book=textbook[sid],deps=prerequisites(sid).filter(x=>lessons[x]),next=followups(sid).filter(x=>lessons[x]);
 const seenTerms=new Set(),prose=x=>rich(x,sid,book?seenTerms:new Set());
 const section=(title,body,cls='')=>'<section class="study-section '+cls+'"><h2>'+escape(title)+'</h2><p>'+prose(body)+'</p></section>';
 const tip=(title,txt)=>'<aside class="inline-tip">'+icon('bulb')+'<div><b>'+escape(title)+'</b><p>'+prose(txt)+'</p></div></aside>';
 const level=(id,title,desc)=>'<div class="study-level" id="level-'+id+'"><span>'+id+'</span><div><h2>'+title+'</h2><p>'+desc+'</p></div></div>';
 let snippetIndex=0;
 const block=b=>{
  if(typeof b==='string')return '<p>'+prose(b)+'</p>';
  if(b.type==='figure') return figure(sid);
  if(b.type==='tip')return tip(b.title,b.text);
  if(b.type==='code')return codeBlock({id:sid,code:b.text,codeKind:b.caption,snippet:true},'study-fragment-'+(++snippetIndex));
  if(b.type==='table')return '<div class="textbook-table-scroll" tabindex="0" role="region" aria-label="课程表格，可横向滚动"><table class="textbook-table"><thead><tr>'+b.headers.map(h=>'<th scope="col">'+escape(h)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(row=>'<tr>'+row.map(cell=>'<td>'+escape(cell)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  return '';
 };
 const chapters=items=>items.map(ch=>'<section class="study-section textbook-section"><h2>'+escape(ch.title)+'</h2>'+ch.blocks.map(block).join('')+'</section>').join('');
 const simulation=()=>hasSim(sid)?'<section id="study-experiment" class="study-section"><h2>动手验证</h2><p>'+prose(book?.experiment||t?.experiment||'先预测下一步结果，再修改输入、单步对照代码与状态。')+'</p><div class="study-sim-grid"><div class="simulator" id="study-sim"></div>'+codeBlock(l,'study-code')+'</div></section>':'';
 const program=()=>{
  if(!runnable[sid])return '';
  const p=book?.program;
  return '<section class="study-section textbook-section"><h2>可直接编译运行的 C++ 示例</h2>'+(p?'<p>'+prose(p.explain)+'</p><dl class="program-io"><div><dt>输入</dt><dd>'+escape(p.input)+'</dd></div><div><dt>预期输出</dt><dd><pre>'+escape(p.output)+'</pre></dd></div></dl>':'<p>这是完整程序，与同步模拟的教学片段分开；从 main 读起，预测结果后再运行。</p>')+codeBlock({id:sid,code:runnable[sid],codeKind:'完整 C++17 程序 · 已编译验证',runnable:true},'study-runnable')+'</section>';
 };
 const intro=level('01','入门理解','先建立直觉，再理解概念。')+(book?chapters(book.entry):section('为什么需要它？',t?.motivation||l.intro)+section('从一个例子开始',l.example,'study-example'));
 const core=level('02','核心掌握','沿着实际步骤推导，不只记结论。')+(book?chapters(book.core):section('准确含义',l.definition)+(t?.steps?'<section class="study-section"><h2>一步一步理解</h2><ol class="teaching-steps">'+t.steps.map(x=>'<li>'+prose(x)+'</li>').join('')+'</ol></section>':section('运行过程',l.principle))+tip('助教提醒',l.tip))+simulation();
 const advanced=level('03','进阶深入','边界、取舍、考试与项目应用。')+(book?chapters(book.advanced):(t?.deeper?section('深入原理',t.deeper):'')+(isLab(sid)&&l.strategyWhy?section('思路与正确性',l.strategyWhy)+section('如何优化',l.optimization)+section('适用条件',l.condition):'')+section('实际应用',l.usage)+section('容易混淆的地方',l.contrast)+section('408 与课程考点',l.exam))+program();
 const exercise=book?.exercise?'<section class="study-section textbook-task"><h2>自己动手：纸上或编辑器练习</h2><p>'+prose(book.exercise.prompt)+'</p><details><summary>看一点提示</summary><p>'+prose(book.exercise.hint)+'</p></details><details><summary>核对参考思路</summary><p>'+prose(book.exercise.solution)+'</p></details><p class="study-limit">开放练习由你自行核对，不会自动判分。</p></section>':'';
 root.innerHTML='<div class="study-layout" style="--d:'+d+'"><aside class="study-nav"><button class="secondary" data-view="route">'+icon('book')+' 学习路线</button><div class="study-nav-title">'+escape(n?byId[n.parent]?.name:'算法实验室')+'</div>'+siblings.map(t=>'<button class="study-nav-item '+(sid===t.id?'active':'')+'" '+(topicReady(t.id)?'data-study':'data-node')+'="'+t.id+'"><span class="topic-indicator '+(learned.has(t.id)?'learned':seen.has(t.id)?'complete':'')+'"></span><span>'+escape(t.name)+(textbook[t.id]?'<small class="nav-deep" title="深度完成">深度</small>':'')+'</span></button>').join('')+'</aside><article class="study-article '+(book?'textbook-reading':'')+'"><div class="study-header"><div class="lab-breadcrumb">'+icon('book')+escape(n?cName(n)+' / '+byId[n.parent]?.name:'算法实验室')+'</div><div class="lab-title"><div><h1>'+escape(l.title)+'</h1><p>'+escape(l.subtitle)+'</p></div><div class="lab-actions">'+(studyHistory.length?'<button class="secondary" id="study-back">返回上节</button>':'')+(n?'<button class="secondary" data-node="'+sid+'">'+icon('network')+'图谱定位</button>':'')+titleActions(sid)+'</div></div>'+statusChip(sid)+qualityBadge(sid)+(l.complexity?'<span class="study-complexity">'+escape(l.complexity)+'</span>':'')+'</div><nav class="depth-tabs"><button data-scroll="level-01">入门理解</button><button data-scroll="level-02">核心掌握</button><button data-scroll="level-03">进阶深入</button><button data-scroll="level-04">练习</button></nav><div class="study-prereq"><b>学习前可以先看看</b><div class="route-chips">'+(deps.length?deps.map(lessonLink).join(''):'<span>此节可直接开始，不要求额外前置课程。</span>')+'</div><p><b>学完你将理解：</b>'+escape(book?.goal||t?.goal||l.definition)+'</p></div>'+(book?'':'<p class="study-limit basic-disclaimer">这是已有基础讲解版本。本节尚未深度重写；原讲解、实验与记录保留。</p>')+intro+core+advanced+level('04','练习与自我检查','理解检测 → 代码 / 状态阅读 → 应用。')+'<section class="study-section">'+quizMarkup(l,false)+(practice[sid]?.length?'':'<p class="study-limit">本节已有理解检测；进阶代码阅读与应用题后续补充。</p>')+'</section>'+exercise+'<section class="study-section"><h2>接下来可以学什么？</h2><div class="route-chips">'+(next.length?next.map(lessonLink).join(''):'<span>可沿下方跨课程关系自由探索。</span>')+'</div></section>'+(n?'<section class="study-section"><h2>知识关联</h2>'+relationRows(sid,true)+'</section>':'')+'<div class="study-bottom">'+(isLab(sid)?'<button class="secondary" data-open-lab="'+sid+'">'+icon('flask')+'返回算法实验室</button>':'')+learnButton(sid)+'</div></article></div>';
 if(hasSim(sid))mountSimulator($('#study-sim'),l,$('#study-code'));root.scrollTop=0;
}

function renderRoute(){
 const list=orderPath(routeKey).filter(id=>lessons[id]),next=nextLesson(routeKey,learned),done=list.filter(id=>learned.has(id)).length,started=list.filter(id=>seen.has(id)&&!learned.has(id)).length;
 $('#route-main').innerHTML='<div class="route-layout"><aside class="route-sidebar"><h2>学习路线</h2>'+Object.keys(paths).map(key=>'<button class="route-track '+(key===routeKey?'active':'')+'" data-route="'+key+'"><span>'+escape(pathTitles[key])+'</span><small>'+orderPath(key).filter(id=>learned.has(id)).length+' / '+orderPath(key).length+'</small></button>').join('')+'</aside><section class="route-content"><div class="route-heading"><div><p>按前置依赖排序 · 可以自由跳过</p><h1>'+escape(pathTitles[routeKey])+'</h1></div><span class="route-total">'+done+'/'+list.length+' 掌握</span></div><div class="route-progress"><div style="width:'+100*done/Math.max(1,list.length)+'%"></div></div><p class="route-meta">'+started+' 节已阅读待巩固 · '+(list.length-done-started)+' 节待学习 · '+list.filter(id=>textbook[id]).length+' 节已深度完成（教材质量）</p>'+(next?'<div class="next-lesson"><div><small>推荐下一节 · 前置条件已优先满足</small><h2>'+escape(lessons[next]?.title||next)+'</h2><p>'+escape(lessons[next]?.intro)+'</p></div><button class="primary" data-study="'+next+'">进入学习</button></div>':'<div class="next-lesson">此路线已全部标记掌握，可自由复习。</div>')+'<div class="route-list">'+list.map(id=>{let l=lessons[id],deps=prerequisites(id).filter(x=>lessons[x]),ready=deps.every(x=>learned.has(x));return '<div class="route-row '+(learned.has(id)?'mastered':'')+'"><span class="route-circle">'+(learned.has(id)?'✓':seen.has(id)?'◐':'○')+'</span><div class="route-row-info"><h3>'+escape(l.title)+'</h3><p class="route-quality">'+depthLabel(id)+'</p><p>'+(learned.has(id)?'已掌握':seen.has(id)?'已阅读 · 未确认掌握':ready?'可直接开始':'建议先学 '+deps.filter(x=>!learned.has(x)).map(x=>lessons[x].title).join('、'))+'</p></div><button class="secondary" data-study="'+id+'">'+(learned.has(id)?'复习':'学习')+'</button></div>'}).join('')+'</div></section></div>';
}
function renderWrong(){
 const all=Object.entries(wrong).filter(([id,r])=>bank[id]&&r&&Number.isInteger(r.answer)),filtered=all.filter(([id,r])=>(mistakeFilter==='all'||(mistakeFilter==='fixed'?r.resolved:!r.resolved))&&(mistakeDomain==='all'||(byId[bank[id].lesson]?.domain||'lab')===mistakeDomain)&&(mistakeType==='all'||bank[id].type===mistakeType)).sort((a,b)=>b[1].last-a[1].last);
 const options=(arr,val)=>arr.map(([id,name])=>'<option value="'+id+'" '+(id===val?'selected':'')+'>'+escape(name)+'</option>').join('');
 $('#wrong-main').innerHTML='<section class="wrong-content"><div class="route-heading"><div><p>错误不是失败，是下次复习的线索</p><h1>我的错题本</h1></div><span class="route-total">'+all.filter(([,r])=>!r.resolved).length+' 道待订正</span></div><div class="wrong-filters"><label>知识领域<select id="mistake-domain">'+options([['all','全部领域'],...domains.map(d=>[d.id,d.name]),['lab','算法实验']],mistakeDomain)+'</select></label><label>错误类型<select id="mistake-type">'+options([['all','全部类型'],['理解检测','概念理解'],['代码 / 状态阅读','代码 / 状态阅读'],['应用练习','应用练习']],mistakeType)+'</select></label><label>订正状态<select id="mistake-filter">'+options([['open','待订正'],['fixed','已订正'],['all','全部']],mistakeFilter)+'</select></label></div>'+(filtered.length?filtered.map(([id,r])=>{const q=bank[id],l=lessons[q.lesson];return '<article class="wrong-card"><div class="wrong-top"><span class="status-chip '+(r.resolved?'ready':'pending')+'">'+(r.resolved?'已订正':'待订正')+'</span><span>'+escape(l.title)+' · 错 '+r.count+' 次</span></div><h3>'+escape(q.q)+'</h3><p>曾选：'+escape(q.options[r.answer])+'</p><p>'+escape(q.why?.[r.answer]||q.explanation)+'</p><div class="quiz-actions"><button class="primary" data-review="'+id+'">重新练习</button><button class="secondary" data-study="'+q.lesson+'">回到讲解</button></div><div id="review-'+id+'"></div></article>'}).join(''):'<div class="next-lesson"><div><h2>这里还没有符合筛选条件的错题</h2><p>练习选错时，系统将本地记录原因。答对原题后，会标记为已订正，但不会自动标记课程已掌握。</p></div><button class="primary" data-view="route">继续学习</button></div>')+'</section>';
}
function showOffline(){modalMode='offline';$('#modal').classList.remove('hidden');renderOffline(getOfflineState())}
function fmtBytes(n){return n>=1048576?(n/1048576).toFixed(2)+' MB':(n/1024).toFixed(0)+' KB'}
function renderOffline(s){
 let label=$('#offline-top-label');if(label)label.textContent=s.ready?'已离线':'离线使用';
 if(modalMode!=='offline')return;
 const p=s.progress,percent=p?.totalBytes?Math.round(p.bytes/p.totalBytes*100):0,disabled=s.working?'disabled':'';
 $('#modal').innerHTML='<div class="modal-panel offline-panel"><div class="modal-head"><h2>'+icon('download')+' 离线下载与安装</h2><button class="icon-btn" id="modal-close" aria-label="关闭">'+icon('close')+'</button></div><div class="modal-content"><div class="offline-state"><span class="status-chip '+(s.ready?'ready':'pending')+'">'+(s.ready?'完整离线资源已下载':'尚未完成离线下载')+'</span><p>程序版本 '+escape(VERSION)+' · '+escape(RELEASE)+'</p><small>缓存版本 '+escape(s.release)+' · '+(s.assetCount||'…')+' 项运行时资源 · '+fmtBytes(s.totalBytes||0)+'</small></div>'+(s.updateAvailable?'<div class="info-callout">发现新版本。完整下载后重新打开，已有学习记录将保留。 '+(s.ready?'<button class="secondary" id="offline-reload">重新打开</button>':'')+'</div>':'')+(p?'<div class="offline-progress"><div class="sim-progress"><div style="width:'+percent+'%"></div></div><p>'+percent+'% · '+p.count+'/'+p.total+' 项 · '+fmtBytes(p.bytes)+' / '+fmtBytes(p.totalBytes)+'</p><small>'+escape(p.file||'准备校验资源')+'</small></div>':'')+(s.error?'<div class="offline-error" role="alert">'+escape(s.error)+'</div>':'')+(s.check?'<div class="info-callout">'+escape(s.check)+'</div>':'')+'<div class="offline-buttons"><button class="primary" id="offline-download" '+disabled+'>'+icon('download')+(s.working?'正在处理…':s.ready?'重新下载完整资源':'下载完整离线资源')+'</button><button class="secondary" id="offline-verify" '+(s.ready&&!s.working?'':'disabled')+'>校验缓存</button><button class="secondary" id="offline-check" '+disabled+'>检查更新</button></div><p class="offline-note">一次下载全部知识库、代码、动画、界面与图标；无 CDN 和运行时联网依赖。下载完成后可断网重新启动。浏览器或系统清理站点数据会删除缓存，请保留学习备份。</p><p class="offline-note"><a href="./cs-atlas-portable.zip" download>下载电脑便携源码包（ZIP）</a> · 需首次联网下载，解压后用 Node.js 或 Python 本地启动，无须安装依赖。</p><section class="study-section"><h2>安装到设备</h2>'+(s.installAvailable?'<button class="primary" id="offline-install">安装 CS Atlas</button>':'')+'<p>Windows Chrome / Edge：从地址栏安装图标或浏览器菜单安装应用。iPhone / iPad：在 Safari 打开本站，点击分享 → 添加到主屏幕，再从图标打开。请先下载完整资源并校验；首次访问、安装与更新仍需可访问本站的网络。</p></section><section class="study-section"><h2>学习记录备份</h2><p>收藏、掌握标记和答题记录保存在当前浏览器；导入时合并记录，已有进度不会被清空。</p><div class="offline-buttons"><button class="secondary" id="export-records">导出 JSON</button><button class="secondary" id="import-records">导入 JSON</button><input id="record-file" type="file" accept=".json,application/json" hidden></div></section></div></div>';
}
function exportRecords(){const blob=new Blob([encodeRecords({favorites,learned,quizAnswers,theme,seen,wrong,motion},VERSION)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='cs-atlas-learning.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('学习记录已导出')}
document.addEventListener('change',async e=>{if(e.target.id!=='record-file')return;const f=e.target.files[0];if(!f)return;try{if(f.size>1048576)throw Error('备份文件过大');const valid=[...Object.keys(byId),...completeIds,...labCategories.flatMap(c=>c.items.map(i=>i[0]))];const merged=mergeRecords(await f.text(),{favorites,learned,quizAnswers,seen,wrong},valid,bank);({favorites,learned,quizAnswers,seen,wrong}=merged);persist();refreshCounts();if(view==='study')renderStudy();else if(view==='lab')renderLab();else if(view==='route')renderRoute();else if(view==='wrong')renderWrong();else{renderOutline();renderGraph();renderInspector()}toast('记录已合并'+(merged.skipped?'，跳过 '+merged.skipped+' 项无效记录':''))}catch(err){toast('导入失败：'+err.message)}e.target.value=''});

function closeModal(){$('#modal').classList.add('hidden');modalMode=null}
function chooseResult(id){closeModal();if(byId[id])selectNode(id,{focus:true});else openLab(id)}
function selectFromUI(id){selectNode(id,{focus:true})}
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(e.target===$('#modal')){closeModal();return}
 if(!button)return;
 const d=button.dataset,id=button.id;
 if(d.view){setView(d.view);return}
 if(d.route){routeKey=d.route;persist();renderRoute();return}
 if(d.term){showTerm(d.term);return}
 if(d.termStudy){closeModal();openStudy(d.termStudy);return}
 if(d.scroll){document.getElementById(d.scroll)?.scrollIntoView({behavior:motion?'instant':'smooth',block:'start'});return}
 if(d.tree){const f=button.closest('.lesson-figure'),step=Number(d.tree)?Number(f.dataset.frame)+Number(d.tree):0;f.outerHTML=figure('recursion',Math.max(0,Math.min(4,step)));return}
 if(d.similar){if(!document.querySelector('[data-quiz="'+d.similar+'"]'))openStudy(bank[d.similar].lesson);document.querySelector('[data-quiz="'+d.similar+'"]')?.scrollIntoView({behavior:motion?'instant':'smooth',block:'center'});return}
 if(d.retry){delete quizAnswers[d.retry];persist();button.closest('.quiz').outerHTML=quizCard(d.retry);return}
 if(d.review){delete quizAnswers[d.review];persist();document.getElementById('review-'+d.review).innerHTML=quizCard(d.review,true);return}
 if(d.study){openStudy(d.study);return}
 if(d.node){selectFromUI(d.node);return}
 if(d.outlineToggle){toggleOutline(d.outlineToggle);return}
 if(d.expand){toggleExpanded(d.expand);return}
 if(d.focus){focusNode(d.focus);return}
 if(d.favorite){toggleFavorite(d.favorite);if(modalMode==='favorites')showModal('favorites');return}
 if(d.learn){toggleLearned(d.learn);return}
 if(d.panelTab){panelTab=d.panelTab;renderInspector();return}
 if(d.lab||d.openLab){openLab(d.lab||d.openLab);return}
 if(d.result){chooseResult(d.result);return}
 if(d.quizAnswer){const q=bank[d.quizAnswer],a=Number(d.answer);if(!q)return;quizAnswers[d.quizAnswer]=a;if(a!==q.correct){wrong[d.quizAnswer]={answer:a,count:(wrong[d.quizAnswer]?.count||0)+1,last:Date.now(),resolved:false}}else if(wrong[d.quizAnswer]){wrong[d.quizAnswer]={...wrong[d.quizAnswer],resolved:true,last:Date.now()}}seen.add(q.lesson);persist();let box=button.closest('.quiz');if(box)box.outerHTML=quizCard(d.quizAnswer);if(view==='wrong'&&a===q.correct){const card=document.getElementById('review-'+d.quizAnswer)?.closest('.wrong-card'),chip=card?.querySelector('.wrong-top .status-chip');if(chip){chip.textContent='已订正';chip.className='status-chip ready'}const total=$('#wrong-main .route-total');if(total)total.textContent=Object.values(wrong).filter(r=>!r.resolved).length+' 道待订正';toast('已订正；可切换筛选查看')}return}
 if(d.copy||d.copyRun||d.copyBlock){let code=d.copyRun?runnable[d.copyRun]:d.copyBlock?[...document.getElementById(d.copyBlock).querySelectorAll('.code-line > span:last-child')].map(n=>n.textContent).join('\n'):lessons[d.copy]?.code;if(code){navigator.clipboard?.writeText(code).then(()=>toast('代码已复制')).catch(()=>toast('无法自动复制，请选中代码手动复制'))}return}
 switch(id){
 case 'direction':showModal('axes');break;
 case 'mode-3d':setGraphMode('3d');break;
 case 'mode-2d':setGraphMode('2d');break;
 case 'motion-toggle':motion=!motion;setMotion();persist();toast(motion?'已减少动态效果':'已恢复动态效果');break;
 case 'study-back':{let item=studyHistory.pop();if(item){studyId=item.id;renderStudy();$('#study-main').scrollTop=item.scroll}}break;
 case 'home-btn':setView('graph');resetOverview();break;
 case 'all-domains':resetOverview();break;
 case 'theme':theme=theme==='dark'?'light':'dark';setTheme();persist();space?.draw();break;
 case 'offline-open':showOffline();break;
 case 'offline-download':downloadOffline();break;
 case 'offline-verify':verifyOffline();break;
 case 'offline-check':checkUpdate();break;
 case 'offline-install':requestInstall().then(ok=>{if(ok)toast('安装请求已接受')});break;
 case 'offline-reload':location.reload();break;
 case 'export-records':exportRecords();break;
 case 'import-records':$('#record-file').click();break;
 case 'search-open':showModal('search');break;
 case 'favorites-open':showModal('favorites');break;
 case 'learned-open':showModal('learned');break;
 case 'progress-open':showModal('progress');break;
 case 'term-close':case 'modal-close':closeModal();break;
 case 'collapse-sidebar':$('#graph-view').classList.add('sidebar-collapsed');break;
 case 'show-sidebar':$('#graph-view').classList.remove('sidebar-collapsed');break;
 case 'links-toggle':showLinks=!showLinks;renderGraph();break;
 case 'fit':case 'zoom-reset':if(graphMode==='3d')space.reset();else fitGraph(false);break;
 case 'zoom-plus':zoomAt(1.23);break;
 case 'zoom-minus':zoomAt(1/1.23);break;
 case 'inspector-close':stopSimulator();$('#inspector').classList.add('hidden');break;
 case 'inspector-toggle':$('#inspector').classList.toggle('hidden');if($('#inspector').classList.contains('hidden'))stopSimulator();else renderInspector();break;
 case 'inspector-wide':$('#inspector').classList.toggle('wide');button.innerHTML=icon($('#inspector').classList.contains('wide')?'minimize':'maximize');break;
 }
});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();showModal('search')}else if(e.key==='Escape'){if(modalMode)closeModal();else if(view==='graph'&&selected){selected=null;renderGraph();renderOutline();renderInspector()}}});
document.addEventListener('change',e=>{if(e.target.id==='mistake-domain'){mistakeDomain=e.target.value;renderWrong()}if(e.target.id==='mistake-type'){mistakeType=e.target.value;renderWrong()}if(e.target.id==='mistake-filter'){mistakeFilter=e.target.value;renderWrong()}});
function setGraphMode(mode){if(mode==='3d'&&!space?.available){mode='2d';toast('空间视图不可用，已切换二维图谱')}graphMode=mode;$('#direction').hidden=mode!=='3d';$('#space-canvas').hidden=mode!=='3d';graphSvg.classList.toggle('hidden',mode==='3d');$('#minimap').classList.toggle('hidden',mode==='3d');$('#mode-3d').classList.toggle('active',mode==='3d');$('#mode-2d').classList.toggle('active',mode==='2d');$('.canvas-hint').innerHTML='<span class="hint-dot"></span> '+(mode==='3d'?'拖动旋转 · 滚轮 / 双指缩放 · Shift / 双指平移':'拖动画布 · 滚轮 / 双指缩放');persist();renderGraph();if(mode==='2d')requestAnimationFrame(()=>fitGraph(false));else if(selected)space.focus(selected)}
space=createSpaceGraph($('#space-canvas'),{select:id=>{if(byId[id].kind==='topic'&&topicReady(id)){openStudy(id);return}if(id==='atlas'){resetOverview();return}if(id===selected&&expanded.has(id)){toggleExpanded(id);return}selectNode(id,{focus:true})},study:openStudy,details:(n,z)=>{$('#graph-status').textContent=n+' 个空间节点 · '+topicCount+' 个知识点';$('#zoom-value').textContent=z+'%'}});
setGraphMode(graphMode);
if(window.innerWidth<=1100)$('#graph-view').classList.add('sidebar-collapsed');
if(window.innerWidth<=900)$('#inspector').classList.add('hidden');
refreshCounts();renderOutline();renderGraph();renderInspector();requestAnimationFrame(()=>fitGraph(false));

onOffline(renderOffline);initializeOffline();
