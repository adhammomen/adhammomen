// node render.mjs [piece]   writes frames to out/. Needs puppeteer-core and an installed Chrome.
import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';
const ROOT=path.resolve('.'),TYPES={'.html':'text/html','.js':'text/javascript'};
const server=http.createServer((q,s)=>{const p=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(!path.resolve(p).startsWith(ROOT)||!fs.existsSync(p)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':TYPES[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(s)}).listen(8799,'127.0.0.1');
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true,args:['--enable-gpu','--ignore-gpu-blocklist']});
const page=await browser.newPage();fs.mkdirSync('out',{recursive:true});
for(const [tag,mode,w,h,frames] of JSON.parse(fs.readFileSync('jobs.json','utf8'))){if(process.argv[2]&&!tag.startsWith(process.argv[2]))continue;
for(const light of [0,1]){await page.setViewport({width:w,height:h});await page.goto(`http://127.0.0.1:8799/kit.html?m=${mode}&w=${w}&h=${h}&light=${light}`);await page.waitForFunction('window.ready');
for(let k=0;k<frames;k++){const d=await page.evaluate(t=>{frame(t);return document.querySelector('canvas').toDataURL('image/png')},k/frames);fs.writeFileSync(`out/${tag}-${light?'light':'dark'}-${String(k).padStart(2,'0')}.png`,Buffer.from(d.split(',')[1],'base64'))}}}
await browser.close();server.close();
