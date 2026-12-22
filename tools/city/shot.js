const {chromium,devices}=require('playwright');(async()=>{const [,,out,dev,ats,extra]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});
const o=dev==='m'?{...devices['iPhone 13'],deviceScaleFactor:1}:{viewport:{width:1440,height:810}};const c=await b.newContext(o);const p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')e.push(m.text().slice(0,200))});p.on('response',r=>{if(r.status()>=400)e.push(r.status()+' '+r.url())});
await p.goto('http://localhost:8770/ai/city.html?hq'+(extra||''));await p.waitForFunction(()=>document.body.classList.contains('ready')||document.body.classList.contains('nogl'),null,{timeout:120000});
if(ats==='start'){await p.waitForTimeout(800);await p.screenshot({path:`${out}-start.jpg`,type:'jpeg',quality:85});}
else{await p.click('#go');for(const a of ats.split(',')){await p.evaluate(a=>{const w=__city.world;w.S.s=+a;w.S.v=0;w.S.to=null},a);await p.waitForTimeout(+(process.env.W||9000));await p.screenshot({path:`${out}-${a}.jpg`,type:'jpeg',quality:85,timeout:120000});}
console.log(JSON.stringify(await p.evaluate(()=>__city.world.info())));}
console.log(JSON.stringify(e.slice(0,8)));await b.close();})();
