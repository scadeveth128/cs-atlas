import {VERSION,RELEASE} from './version.mjs';
let registration=null,installEvent=null,listener=null;const subscribers=new Set();
let state={version:VERSION,release:RELEASE,ready:false,working:false,progress:null,error:null,check:null,installAvailable:false,registered:false};
const emit=patch=>{Object.assign(state,patch);for(const fn of subscribers)fn({...state})};
export const getOfflineState=()=>({...state});
export function onOffline(fn){subscribers.add(fn);fn({...state});return()=>subscribers.delete(fn)}
if(typeof window!=='undefined'){
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;emit({installAvailable:true})});
 window.addEventListener('appinstalled',()=>{installEvent=null;emit({installAvailable:false})});
}
const supported=()=>typeof navigator!=='undefined'&&'serviceWorker' in navigator&&window.isSecureContext;
async function worker(){
 if(!supported())throw Error('当前页面不支持 Service Worker。请使用 HTTPS 站点，或在 localhost 使用本地版本。');
 registration??=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
 await navigator.serviceWorker.ready;
 const active=registration.active;if(!active)throw Error('离线引擎仍在启动，请稍后重试');
 return active;
}
function message(type,progress){
 return worker().then(w=>new Promise((resolve,reject)=>{
  const channel=new MessageChannel();let timeout;
  const reset=()=>{clearTimeout(timeout);timeout=setTimeout(()=>{channel.port1.close();reject(Error('离线操作超时，请检查网络或存储空间'))},90000)};
  reset();channel.port1.onmessage=e=>{const d=e.data;reset();if(d.type==='progress'){progress?.(d);return}clearTimeout(timeout);channel.port1.close();if(d.type==='error')reject(Error(d.message));else resolve(d)};
  w.postMessage({type},[channel.port2]);
 }))
}
export async function refreshOffline(){
 if(!supported()){emit({registered:false,error:'浏览器不支持离线安装，建议使用 Chrome、Edge 或 Safari。'});return}
 try{const s=await message('STATUS');emit({...s,registered:true,appRelease:RELEASE,updateAvailable:s.release!==RELEASE,error:null})}catch(e){emit({error:e.message})}
}
export async function initializeOffline(){
 if(!supported()){await refreshOffline();return}
 try{await worker();await refreshOffline();navigator.serviceWorker.addEventListener('controllerchange',()=>refreshOffline())}catch(e){emit({error:e.message})}
}
export async function downloadOffline(){
 if(state.working)return;emit({working:true,error:null,progress:{count:0,total:state.assetCount||0,bytes:0,totalBytes:state.totalBytes||0},check:null});
 try{if(navigator.storage?.persist)await navigator.storage.persist().catch(()=>false);const d=await message('DOWNLOAD',p=>emit({progress:p}));emit({...d,working:false,progress:null,updateAvailable:d.release!==RELEASE,check:null});}
 catch(e){emit({working:false,progress:null,error:e.message})}
}
export async function verifyOffline(){
 if(state.working)return;emit({working:true,error:null,check:null});
 try{const d=await message('VERIFY');emit({working:false,check:'校验通过：'+d.count+'/'+d.total+' 个运行时资源均可从本地缓存读取，内容哈希一致。'})}
 catch(e){emit({working:false,error:e.message,ready:false})}
}
export async function checkUpdate(){
 if(state.working)return;emit({working:true,error:null,check:null});
 try{await worker();await registration.update();await new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;resolve()};const installing=registration.installing||registration.waiting;if(!installing){finish();return}installing.addEventListener('statechange',()=>{if(['activated','redundant'].includes(installing.state))finish()});setTimeout(finish,5000)});let s=await message('STATUS');emit({...s,working:false,updateAvailable:s.release!==RELEASE,check:s.release!==RELEASE?'发现新版本 '+s.version+'，下载完整资源后重新打开。':'当前已是最新版本。'})}
 catch(e){emit({working:false,error:'检查更新失败：'+e.message})}
}
export async function requestInstall(){if(!installEvent)return false;const e=installEvent;installEvent=null;await e.prompt();const result=await e.userChoice;emit({installAvailable:false});return result.outcome==='accepted'}
