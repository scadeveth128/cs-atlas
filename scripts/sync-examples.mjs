import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
const items=readdirSync('examples').filter(f=>f.endsWith('.cpp')).sort().map(f=>[f.slice(0,-4),readFileSync('examples/'+f,'utf8').trim()]);
writeFileSync('src/runnable.mjs','export const runnable = '+JSON.stringify(Object.fromEntries(items),null,1)+';\n');
