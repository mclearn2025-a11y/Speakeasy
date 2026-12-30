import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = p=>readFile(new URL('../'+p,import.meta.url),'utf8');
const [page,index,script,sw,build,headers,support]=await Promise.all(['institutions.html','index.html','app.js','sw.js','scripts/build-web.mjs','_headers','support.html'].map(read));
test('institutional guide is linked, allowlisted, offline shell includes it and no data-entry form',()=>{
  assert.match(script,/institutions\.html#es/);
  assert.match(support,/href="institutions\.html"/);
  assert.match(build,/'institutions.html'/);
  assert.match(sw,/"institutions.html"/);
  assert.doesNotMatch(page,/<(?:form|input|textarea|script)\b/i);
  assert.match(page,/independent accessibility conformance/i);
  assert.match(page,/not yet complete/);
  assert.match(page,/do not send student or patient information/i);
  assert.match(page,/lang="es"/);
  assert.match(page,/601-808-9559/);
  assert.doesNotMatch(page,/601-732-5049/);
});
test('communication accessibility fixes preserve accessible board and message',()=>{
  assert.match(index,/id="messageAnnouncement"[^>]*role="status"/);
  assert.match(index,/id="board" role="tabpanel"/);
  assert.match(script,/aria-controls","board"/);
  assert.match(script,/ArrowLeft","ArrowRight","Home","End"/);
  assert.match(script,/pointercancel", \(\)=>cancel\(false\)/);
  assert.match(script,/back\.setAttribute\("aria-label", backLabel\)/);
  assert.doesNotMatch(script,/el\("button","chipbtn undoclr"/);
});
test('release documents are refreshable and frame protection is declared',()=>{
  for(const p of ['/institutions.html','/app.js','/zipbackup.js','/privacy-es.html'])assert(headers.includes(p+'\n  Cache-Control: no-cache'));
  assert.match(headers,/X-Frame-Options: SAMEORIGIN/);
});
