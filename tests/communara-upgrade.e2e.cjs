/* Browser regression suite for the 2.2 release candidate. Runs against a complete repo checkout. */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const BASE = process.argv[2] || 'http://localhost:8765';
const cases=[];
async function check(name, fn){ try { await fn(); cases.push('PASS '+name); } catch(e){ cases.push('FAIL '+name+' — '+e.message); } }
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  const page=await context.newPage();
  const errors=[]; page.on('pageerror',e=>errors.push(String(e)));
  await page.addInitScript(()=>{
    if(!localStorage.getItem('speakeasy.v1')){
      localStorage.setItem('speakeasy.v1',JSON.stringify({guideSeen:true,profileAsked:true,modeSet:true,settings:{lock:false,lvl:1,level:'starter',pics:'emoji',speakOnTap:false,debounceMs:300,photos:'photos'},profile:{name:'Regression test'},help:{shareLoc:true,contacts:[{name:'Test contact',phone:'202-555-0101'}]}}));
      localStorage.setItem('speakeasy.installHide','1');
    }
    // A deterministic device-voice simulation: validates the app's selection, requests, and fallback UI,
    // not audio quality or installed operating-system voices.
    window.__voiceCalls=[];window.__voiceErrors=false;window.__cancelled=0;window.__geoRequests=0;
    Object.defineProperty(navigator,'geolocation',{configurable:true,value:{getCurrentPosition:(ok,fail)=>{window.__geoRequests++;fail({code:1});}}});
    window.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      getVoices:()=>[{voiceURI:'remote-en',lang:'en-US',localService:false,name:'Remote English'},{voiceURI:'local-en',lang:'en-US',localService:true,name:'Local English'}],
      cancel:()=>{window.__cancelled++;},
      speak:u=>{window.__voiceCalls.push({text:u.text,voice:u.voice?.voiceURI,lang:u.lang});queueMicrotask(()=>window.__voiceErrors?u.onerror?.({error:'audio-hardware'}):u.onstart?.());}
    }});
  });
  await page.goto(BASE+'/index.html');
  await page.waitForSelector('#board [data-id="core-0"]');
  const tapIds=ids=>page.evaluate(ids=>ids.forEach(id=>document.querySelector('[data-id="'+id+'"]').click()),ids);
  const draft=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.msg.main'))?.msg?.map(x=>x.id)||[]);
  await check('all 84 core words remain available at starter level',async()=>assert.equal(await page.locator('#board [data-id^="core-"]').count(),84));
  await check('keyboard and Find remain reachable at level 1',async()=>{assert(await page.locator('[data-tab=keyboard]').count());assert(await page.locator('#findBtn').isVisible());});
  await check('first and rapid distinct word taps are retained; repeated tap suppressed',async()=>{
    await tapIds(['core-0','core-2','core-12','core-12']);
    assert.deepEqual(await draft(),['core-0','core-2','core-12']);
  });
  await check('message speech is literal by default and prefers local voice',async()=>{
    await page.click('#speakBtn'); const last=await page.evaluate(()=>window.__voiceCalls.at(-1));
    assert.equal(last.text.toLowerCase(),'eye want eat'); assert.equal(last.voice,'local-en');
    await page.click('#stopBtn'); assert(await page.locator('#stopBtn').isDisabled());
  });
  await check('show text works independently of speech; modal has focus isolation',async()=>{
    await page.click('#showBtn'); await page.waitForSelector('.bigmsg[aria-modal=true]');
    assert.match(await page.locator('.bigmsg p').innerText(),/I want eat/i);
    assert(await page.evaluate(()=>document.getElementById('app').inert));
    await page.keyboard.press('Escape'); await page.waitForSelector('.bigmsg',{state:'detached'});
    assert.equal(await page.evaluate(()=>document.activeElement.id),'showBtn');
  });
  await check('menu traps focus and returns it to opener',async()=>{
    await page.click('#menuBtn');await page.waitForSelector('.sheet[aria-modal=true]');
    for(let i=0;i<20;i++){await page.keyboard.press('Tab');assert(await page.evaluate(()=>document.querySelector('.sheet').contains(document.activeElement)));}
    await page.keyboard.press('Escape');await page.waitForSelector('.sheet',{state:'detached'});
    assert.equal(await page.evaluate(()=>document.activeElement.id),'menuBtn');
  });
  await check('keyboard tabs retain focus and board labels',async()=>{
    await page.locator('[data-tab=core]').focus();
    await page.keyboard.press('ArrowRight');
    const focus=await page.evaluate(()=>document.activeElement.getAttribute('data-tab'));
    assert.notEqual(focus,'core'); assert(focus);
    assert.equal(await page.locator('#board').getAttribute('aria-labelledby'),'group-tab-'+focus);
    await page.keyboard.press('Home');
    assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('data-tab')),'core');
  });
  await check('message announcement and undo preserve literal draft',async()=>{
    const before=await draft();
    assert.match(await page.locator('#messageAnnouncement').textContent(),/I want eat/i);
    await page.click('#clrBtn');
    assert.equal(await page.locator('#delBtn').getAttribute('aria-label'),'Undo clear');
    assert.equal(await page.locator('#msg button').count(),0);
    await page.click('#delBtn'); assert.deepEqual(await draft(),before);
  });
  await check('institutional guide is accessible from menu with no data entry',async()=>{
    await page.click('#menuBtn');
    const link=page.locator('.sheet a[href="institutions.html"]');assert(await link.isVisible());
    await link.click();await page.waitForURL('**/institutions.html');
    assert.match(await page.title(),/Schools/);
    assert.equal(await page.locator('form').count(),0);
    assert(await page.locator('#pilot').count());
    for (const w of [320,390,768,1366]){
      await page.setViewportSize({width:w,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow at '+w);
    }
    await page.setViewportSize({width:390,height:844});
    await page.goto(BASE+'/index.html');await page.waitForSelector('#board [data-id="core-0"]');
  });
  await check('quick self-advocacy phrases are available and Speak Now preserves draft',async()=>{
    await page.locator('[data-tab=phrases]').click();
    const before=await draft();
    const speakNow=page.getByRole('button',{name:'Phrases: speak now',exact:true});
    await speakNow.click(); await page.locator('[data-id=quick-consent]').click();
    assert.deepEqual(await draft(),before);
    const last=await page.evaluate(()=>window.__voiceCalls.at(-1));assert.match(last.text,/do not consent/i);
    const add=page.getByRole('button',{name:'Phrases: add to message',exact:true}); await add.click();
    await page.waitForTimeout(350); await page.locator('[data-id=quick-wait]').click();
    assert.equal((await draft()).at(-1),'quick-wait');
  });
  await check('failed full speech offers a big, readable message',async()=>{
    await page.evaluate(()=>window.__voiceErrors=true); await page.click('#speakBtn');
    await page.waitForSelector('.bigmsg');assert.match(await page.locator('.bigmsg').innerText(),/Voice unavailable/);
    await page.keyboard.press('Escape'); await page.evaluate(()=>window.__voiceErrors=false);
  });
  await check('existing bird photographs are still real, bundled assets',async()=>{
    await page.locator('[data-tab=birds]').click();
    const photo=page.locator('[data-id=bird-0] img.photo');
    await photo.waitFor();await page.waitForFunction(()=>{const i=document.querySelector('[data-id=bird-0] img.photo');return i?.complete && i.naturalWidth>0;});
    assert.match(await photo.getAttribute('src'),/^photos\/bird-0\.jpg$/);
  });
  await check('photo style choice switches between existing photographs and drawings',async()=>{
    await page.click('#gearBtn'); await page.locator('#p-photos').selectOption('off'); await page.click('#sClose');
    assert.equal(await page.locator('[data-id=bird-0] img.photo').count(),0);
    await page.click('#gearBtn'); await page.locator('#p-photos').selectOption('photos'); await page.click('#sClose');
    await page.waitForFunction(()=>document.querySelector('[data-id=bird-0] img.photo')?.naturalWidth>0);
  });
  await check('Help opens without requesting location; optional location lookup is explicit',async()=>{
    await page.click('#helpBtn');await page.waitForSelector('.helpcard[aria-modal=true]');
    assert.equal(await page.evaluate(()=>window.__geoRequests),0);
    await page.click('#hcAddLoc');assert.equal(await page.evaluate(()=>window.__geoRequests),1);
    assert.match(await page.locator('#hcLoc').innerText(),/Location unavailable/);
    await page.click('#hcClose');
  });
  await check('84-word board survives reload and explicit picture style remains selected',async()=>{
    await page.click('#gearBtn');await page.locator('[data-lvl="4"]').click();await page.click('#sClose');
    await page.reload();await page.waitForSelector('#board .grid.fill.dense2');
    const cfg=await page.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.v1')).settings);
    assert.equal(cfg.level,'84');assert.equal(cfg.pics,'emoji');
  });
  await check('portrait controls stay inside viewport and remain usable',async()=>{
    for(const w of [320,390,768,1366]){
      await page.setViewportSize({width:w,height:w<768?844:900});await page.waitForTimeout(50);
      const bad=await page.evaluate(()=>['speakBtn','showBtn','stopBtn','delBtn','clrBtn','helpBtn','menuBtn','gearBtn'].filter(id=>{const r=document.getElementById(id).getBoundingClientRect();return r.width===0||r.left<0||r.right>innerWidth+1;}));
      assert.deepEqual(bad,[],'width '+w+' clipped '+bad.join(', '));
    }
  });
  await check('privacy navigation cannot poison the offline communication shell',async()=>{
    await page.evaluate(()=>navigator.serviceWorker.ready);
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.goto(BASE+'/privacy.html');assert(!await page.locator('#board').count());
    await context.setOffline(true);
    await page.goto(BASE+'/index.html');await page.waitForSelector('#board [data-act]');
    await page.goto(BASE+'/privacy.html');assert(!await page.locator('#board').count());
    await context.setOffline(false);
  });
  await check('fresh visitor can start communicating without identity or setup',async()=>{
    const c=await browser.newContext({viewport:{width:320,height:800}});try{
      const p=await c.newPage();await p.goto(BASE+'/index.html');await p.waitForSelector('#welcomeTalk');
      await p.click('#welcomeTalk');await p.waitForSelector('.welcome-start',{state:'detached'});
      assert.equal(await p.locator('#board [data-id^="core-"]').count(),84);
      const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.v1')));
      assert.equal(st.profile.name,'');assert.equal(st.profileAsked,true);assert.equal(st.guideSeen,true);
      await p.locator('#board [data-id="core-0"]').click();
      assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.msg.main')).msg[0].id),'core-0');
    }finally{await c.close();}
  });
  await check('guided setup in Spanish respects adult context and optional name; all words remain available',async()=>{
    const c=await browser.newContext({viewport:{width:320,height:800}});try{
      const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
      await p.goto(BASE+'/index.html');await p.click('#welcomeProfile');
      const fits=async()=>assert(await p.evaluate(()=>{const el=document.querySelector('.guided-setup'),next=document.querySelector('#setup-next').getBoundingClientRect();return el.scrollWidth<=el.clientWidth+1 && next.top>=0 && next.bottom<=innerHeight+1 && next.width>=44 && next.height>=44;}),"navigation must remain visible and large enough");
      await fits();await p.locator('[name=setup-lang][value=es]').check();await p.locator('[name=setup-age][value=adult]').check();
      await p.click('#setup-next');await p.getByRole('heading',{name:'Palabras e imágenes'}).waitFor();
      await fits();await p.locator('[name=setup-level][value="1"]').check();assert(await p.locator('[name=setup-style][value=symbols]').isChecked());
      await p.click('#setup-next');await p.locator('[data-setup-check=contrast]').check();await p.locator('[data-setup-check=text]').check();await fits();
      await p.click('#setup-next');await p.getByRole('heading',{name:'Revisar y empezar'}).waitFor();assert.equal(await p.locator('#setup-name').inputValue(),'');await fits();
      await p.click('#setup-next');await p.waitForSelector('.guided-setup',{state:'detached'});
      const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.v1')));
      assert.equal(st.profile.name,'');assert.equal(st.profile.age,'adult');assert.equal(st.settings.mode,'a');assert.equal(st.settings.lang,'es');assert.equal(st.settings.lvl,1);
      assert.equal(st.settings.pics,'symbols');assert.equal(st.settings.contrast,true);assert.equal(st.settings.showText,true);assert.equal(await p.locator('#board [data-id^="core-"]').count(),84);
      await p.locator('[data-tab=phrases]').click();assert.match(await p.locator('[data-id=quick-next-step]').innerText(),/siguiente paso/i);
      await p.reload();await p.waitForSelector('#board [data-id=core-0]');await p.waitForTimeout(850);assert.equal(await p.locator('.welcome-start,.guided-setup').count(),0);assert.deepEqual(errs,[]);
    }finally{await c.close();}
  });
  await check('guided setup cancellation leaves existing settings and person list unchanged',async()=>{
    const c=await browser.newContext({viewport:{width:390,height:844}});try{
      const p=await c.newPage();await p.addInitScript(()=>{if(!localStorage.getItem('speakeasy.v1'))localStorage.setItem('speakeasy.v1',JSON.stringify({profileAsked:true,guideSeen:true,profile:{name:'Existing'},settings:{lock:false,lvl:4,board:'84',level:'84',pics:'emoji',scale:1.5,contrast:true}}));});
      await p.goto(BASE+'/index.html');await p.setViewportSize({width:1000,height:700});await p.click('#whoBtn');await p.click('#pSetup');await p.locator('[name=setup-lang][value=es]').check();await p.mouse.click(10,10);assert(await p.locator('.guided-setup').isVisible());await p.keyboard.press('Escape');
      await p.waitForSelector('.guided-setup',{state:'detached'});const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.v1')));
      assert.equal(st.profile.name,'Existing');assert.equal(st.settings.pics,'emoji');assert.equal(st.settings.lvl,4);assert.equal(st.settings.contrast,true);
      const reg=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.people')));
      const before=await reg();await p.click('#whoBtn');await p.click('#pAdd');await p.click('#setup-cancel');await p.waitForSelector('.guided-setup',{state:'detached'});assert.deepEqual(await reg(),before);
      await p.click('#whoBtn');await p.click('#pAdd');await p.click('#setup-skip');await p.locator('#setup-name').fill('New person');await p.click('#setup-next');await p.waitForSelector('.guided-setup',{state:'detached'});
      const after=await reg();assert.equal(after.list.length,before.list.length+1);assert.notEqual(after.active,before.active);
      assert.equal(after.list.find(x=>x.id===after.active).name,'New person');
      assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('speakeasy.v1')).profile.name),'Existing');
    }finally{await c.close();}
  });
  await check('no uncaught page errors',async()=>assert.deepEqual(errors,[]));
  await context.close(); await browser.close();console.log(cases.join('\n'));
  process.exit(cases.some(r=>r.startsWith('FAIL'))?1:0);
})().catch(e=>{console.log(cases.join('\n'));console.error(e);process.exit(1);});
