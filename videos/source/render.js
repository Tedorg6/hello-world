const {chromium}=require('playwright');const fs=require('fs');const http=require('http');const path=require('path');
const [,,dir,out,w,h,from,to,step]=process.argv;
const srv=http.createServer((q,r)=>{const f=path.join(dir,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html'});r.end(d)})});
srv.listen(0,async()=>{const port=srv.address().port;const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:+w,height:+h}});p.on('pageerror',e=>console.error('PAGEERR',e.message));p.on('console',m=>{if(m.type()==='error')console.error('CONSOLE',m.text())});
 await p.goto(`http://localhost:${port}/index.html?w=${w}&h=${h}`);await p.waitForFunction('window.READY',null,{timeout:60000});
 fs.mkdirSync(out,{recursive:true});const fps=30;const t0=Date.now();
 const times=from.includes(',')?from.split(',').map(Number):null;
 const list=times||(()=>{const a=[];for(let f=+from;f<+to;f+=(+step||1))a.push(f/fps);return a})();
 for(const T of list){const fr=Math.round(T*fps);const d=await p.evaluate(t=>window.renderAt(t),T);fs.writeFileSync(`${out}/${String(fr).padStart(5,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
 console.log('frames',list.length,'sec',(Date.now()-t0)/1000);await b.close();srv.close()})
