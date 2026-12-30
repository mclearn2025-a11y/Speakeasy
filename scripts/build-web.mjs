import { cp, mkdir, readdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const dst = resolve(root, 'dist');
const files = ['index.html','app.js','words-data.js','zipbackup.js','sw.js','manifest.webmanifest','privacy.html','privacy-es.html','terms.html','support.html','institutions.html','_headers'];
const dirs = ['fonts','icons','photos','symbols'];
await mkdir(dst,{recursive:true});
const allowed=new Set([...files,...dirs]);
const existing=await readdir(dst);
if(existing.some(name => !allowed.has(name))) throw Error('Unexpected entry in dist; use a clean build directory.');
for (const name of [...files,...dirs]){
  const src=resolve(root,name); const x=await stat(src);
  if(x.isDirectory()!==dirs.includes(name))throw Error('Unexpected asset type: '+name);
  await cp(src,resolve(dst,name),{recursive:true});
}
console.log('Web application staged in dist. No tests, documentation, native source or credentials copied from root.');
