import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {start} from '../server/index.mjs';

// A browser module that fails to load stops every import after it, so a single
// missing entry in the server's asset map can disable most of the UI.
const scriptSources=html=>[...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/g)].map(m=>m[1]);
const stylesheets=html=>[...html.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css)["']/g)].map(m=>m[1]);
const moduleSpecifiers=code=>[...code.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)["']([^"']+)["']/g)].map(m=>m[1]).filter(s=>/^(\/|\.\.?\/)/.test(s));

test('every module reachable from the page is served by the local server',async()=>{
 const workspace=await mkdtemp(join(tmpdir(),'fishing-assets-'));let app;
 try{
  app=await start({port:0,workspace});
  const page=await fetch(app.origin+'/');assert.equal(page.status,200);const html=await page.text();
  for(const href of stylesheets(html))assert.equal((await fetch(new URL(href,app.origin))).status,200,`stylesheet ${href}`);
  const queue=scriptSources(html).map(src=>new URL(src,app.origin).href),seen=new Set(),from=new Map();
  assert.ok(queue.length>0,'index.html should load at least one script');
  while(queue.length){
   const url=queue.shift();if(seen.has(url))continue;seen.add(url);
   const response=await fetch(url);
   assert.equal(response.status,200,`${new URL(url).pathname} (imported by ${from.get(url)||'index.html'})`);
   assert.match(response.headers.get('content-type')||'',/javascript/,`${new URL(url).pathname} content type`);
   for(const spec of moduleSpecifiers(await response.text())){const next=new URL(spec,url).href;if(!from.has(next))from.set(next,new URL(url).pathname);queue.push(next);}
  }
  assert.ok(seen.has(new URL('/shared/local-confidence.mjs',app.origin).href),'crawl should reach app.js imports');
 }finally{if(app)await app.close();await rm(workspace,{recursive:true,force:true});}
});
