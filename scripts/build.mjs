import {readFile,writeFile,readdir,mkdir,rm,cp} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,join,relative} from 'node:path';
const src=resolve('src'),out=resolve('dist');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const name of await readdir(src)){if(name!=='sw-template.js'&&name!=='version.mjs')await cp(join(src,name),join(out,name),{recursive:true})}
async function files(dir){let all=[];for(const item of await readdir(dir,{withFileTypes:true})){const path=join(dir,item.name);if(item.isDirectory())all.push(...await files(path));else all.push(path)}return all}
// Preview/static hosts can transform HTML responses. The byte-identical offline shell is served as text.
await cp(join(out,'index.html'),join(out,'app-shell.txt'));
const fileList=(await files(out)).sort();
const digest=createHash('sha256');
for(const f of fileList){digest.update(relative(out,f));digest.update(await readFile(f))}
const release=version+'-'+digest.digest('hex').slice(0,10);
await writeFile(join(out,'version.mjs'),'export const VERSION = '+JSON.stringify(version)+';\nexport const RELEASE = '+JSON.stringify(release)+';\n');
const assets=[];for(const f of (await files(out)).sort()){if(relative(out,f)==='index.html')continue;const b=await readFile(f);assets.push({path:relative(out,f).replaceAll('\\','/'),bytes:b.length,sha256:createHash('sha256').update(b).digest('hex')})}
const template=await readFile(join(src,'sw-template.js'),'utf8');
const sw=template.replace('__RELEASE_JSON__',JSON.stringify(release)).replace('__VERSION_JSON__',JSON.stringify(version)).replace('__ASSETS_JSON__',JSON.stringify(assets));
await writeFile(join(out,'sw.js'),sw);
await writeFile(join(out,'asset-manifest.json'),JSON.stringify({version,release,assets,totalBytes:assets.reduce((s,a)=>s+a.bytes,0)},null,2));
console.log('Built',release,assets.length,'verified runtime files');
