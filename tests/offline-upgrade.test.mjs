import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
const source=await readFile(new URL('../sw.js',import.meta.url),'utf8');
function harness(){
  const handlers={}, stores=new Map(), deleted=[], scope='https://example.test/';
  const key=req=>typeof req==='string'?new URL(req,scope).href:req.url;
  let online=true;
  const caches={
    keys:async()=>[...stores.keys()],
    delete:async name=>{deleted.push(name);return stores.delete(name);},
    open:async name=>{
      if(!stores.has(name))stores.set(name,new Map());
      const map=stores.get(name);
      return {addAll:async keys=>{for(const path of keys)map.set(key(path),new Response(path));},match:async req=>map.get(key(req))?.clone(),put:async(req,res)=>{map.set(key(req),res);},keys:async()=>[...map.keys()].map(url=>({url}))};
    }
  };
  const self={registration:{scope},addEventListener:(k,h)=>handlers[k]=h,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
  vm.runInNewContext(source,{self,caches,URL,Request,Response,location:{origin:'https://example.test'},fetch:async req=>{if(!online)throw Error('offline');return new Response(new URL(req.url).pathname);}});
  const event=async (name, arg={})=>{let p;handlers[name]({...arg,waitUntil:v=>p=v,respondWith:v=>p=v});return await p;};
  const nav=path=>event('fetch',{request:{method:'GET',url:new URL(path,scope).href,mode:'navigate'}});
  return {caches,deleted,event,nav,offline:()=>online=false,stores};
}
test('offline worker: privacy must not overwrite the app shell',async()=>{
  const h=harness();await h.event('install');
  assert.equal(await (await h.nav('privacy.html')).text(),'/privacy.html');
  h.offline();
  assert.equal(await (await h.nav('index.html')).text(),'index.html');
  assert.equal(await (await h.nav('')).text(),'index.html');
  assert.equal(await (await h.nav('privacy.html')).text(),'/privacy.html');
});
test('offline worker: activation keeps unrelated origin caches and all media caches',async()=>{
  const h=harness();await h.event('install');
  for(const name of ['unrelated-cache','speakeasy-media-3','speakeasy-v2.1.2-core'])await h.caches.open(name);
  await h.event('activate');
  assert.deepEqual(h.deleted,['speakeasy-v2.1.2-core']);
  assert(h.stores.has('unrelated-cache'));assert(h.stores.has('speakeasy-media-3'));
});

test('release version is valid SemVer for ZIP backup manifests and matches package/worker',async()=>{
  const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
  const pkg=JSON.parse(await readFile(new URL('../package.json',import.meta.url),'utf8'));
  const version=app.match(/const APP_VER = "SayEveryWay ([^"]+)"/)[1];
  assert.match(version,/^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.]+)?$/);
  assert.equal(version,pkg.version);
  assert(source.includes('speakeasy-v'+version));
});

test('brand is changed without changing origin, legacy profile key, or backup format',async()=>{
  const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
  const manifest=JSON.parse(await readFile(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
  const backup=await readFile(new URL('../zipbackup.js',import.meta.url),'utf8');
  assert.equal(manifest.name,'SayEveryWay');
  assert.equal(manifest.id,'./');
  assert.match(app,/const APP_URL = "https:\/\/communara\.mclearn2025\.workers\.dev"/);
  assert.match(app,/const LS = "speakeasy\.v1"/);
  assert.match(backup,/app: "Speakeasy"/);
  assert.match(app,/sayeveryway-backup-/);
});
test('all manifest icons, offline shell assets and original photo paths exist',async()=>{
  const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
  const manifest=JSON.parse(await readFile(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
  const photos=JSON.parse(app.match(/const BUNDLED = (\{.*?\});/)[1]);
  assert.equal(new Set(Object.values(photos).map(x=>x.f)).size,419);
  for(const x of Object.values(photos)){
    const bytes=await readFile(new URL('../photos/'+x.f,import.meta.url));
    assert.equal(bytes[0],0xff); assert.equal(bytes[1],0xd8);
  }
  for(const i of manifest.icons) assert((await readFile(new URL('../'+i.src,import.meta.url))).length>0);
  const shell=JSON.parse(source.match(/const SHELL = (\[[\s\S]*?\]);/)[1]);
  for(const file of shell) if(file!=='./') assert((await readFile(new URL('../'+file,import.meta.url))).length>0);
});
