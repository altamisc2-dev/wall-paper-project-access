// Phone-size check of the "See it on your wall" tool. Run from the repository root:
//   node tests/wall-preview.js      (needs Playwright with Chromium)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const types = { '.html': 'text/html', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon' };
const server = http.createServer((q, r) => { const f = path.join('site', q.url === '/' ? 'index.html' : path.normalize(q.url)); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': types[path.extname(f)] || 'text/plain' }); r.end(d); }); }).listen(8124);
(async () => { const b = await chromium.launch();
const phone=async()=>{b.setDefaultTimeout?.(5000);const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>console.log('ERR m',e.message));
await p.goto('http://localhost:8124/');const cd=await c.newCDPSession(p);
const sw=async(x,y,X,Y)=>{await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});for(let i=1;i<=6;i++){await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+(X-x)*i/6,y:y+(Y-y)*i/6}]});await p.waitForTimeout(25)}await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(250)};
const Q=()=>p.evaluate(()=>[...document.querySelectorAll('.t-corner')].map(c=>c.style.left+c.style.top).join(' '));
await p.locator('#t-start').scrollIntoViewIfNeeded();await p.tap('#t-sample');await p.waitForTimeout(600);
await p.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';const r=document.querySelector('#t-stage').getBoundingClientRect();scrollBy(0,r.top-100)});
const L=()=>p.locator('.t-knob').first().getAttribute('aria-valuenow');let bb=await p.locator('.t-knob').first().boundingBox();const l0=await L();await sw(bb.x+32,bb.y+32,bb.x+82,bb.y+32);console.log('left line moved',l0,'->',await L());await sw(bb.x+82,bb.y+32,bb.x+32,bb.y+32);
await p.tap('#t-angle');bb=await p.locator('.t-corner').nth(0).boundingBox();const q0=await Q();await sw(bb.x+24,bb.y+24,bb.x+44,bb.y+54);console.log('corner moved',q0!==await Q());await p.tap('#t-angle');console.log('lines are back',await p.locator('.t-knob').first().isVisible());
await p.setInputFiles('#t-own','site/images/gallery/laundry.jpg');await p.waitForTimeout(500);console.log('own:',await p.locator('#t-designs [aria-pressed=true]').innerText());
await p.locator('#t-designs button').nth(3).tap();await p.tap('#t-touch');await p.waitForTimeout(300);
const H=()=>p.evaluate(()=>{const c=document.querySelector('#t-canvas');return c.toDataURL().length+c.toDataURL().slice(-3000)});
const y0=await p.evaluate(()=>scrollY);bb=await p.locator('#t-canvas').boundingBox();const h0=await H();await sw(bb.x+200,bb.y+30,bb.x+280,bb.y+70);const h1=await H();await p.tap('#t-undo');await p.waitForTimeout(200);console.log('erase changed',h0!==h1,'undo restores',await H()===h0);
await p.locator('.t-go:visible').tap();await p.waitForTimeout(700);console.log('stage top at compare',await p.evaluate(()=>Math.round(document.querySelector('#t-stage').getBoundingClientRect().top)));bb=await p.locator('#t-canvas').boundingBox();await sw(bb.x+175,bb.y+100,bb.x+110,bb.y+100);console.log('split',await p.getAttribute('#t-split','aria-valuenow'));
const ys=await p.evaluate(()=>scrollY);await sw(bb.x+60,bb.y+200,bb.x+60,bb.y+20);console.log('scrolls over photo',await p.evaluate(()=>scrollY)-ys);
await p.tap('#t-save');await p.waitForTimeout(1200);console.log('result top',await p.evaluate(()=>Math.round(document.querySelector('#t-result').getBoundingClientRect().top)));
await p.tap('#t-over').catch(()=>{});await p.setInputFiles('#t-photo','README.md');await p.waitForTimeout(300);console.log('bad file msg:',await p.innerText('#t-msg'),'| width',await p.evaluate(()=>document.documentElement.scrollWidth));};
await phone(); await b.close(); server.close(); })();
