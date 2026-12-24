const { chromium } = require('playwright'); const fs=require('fs');
const OUT='/home/user/Robot/re-former/kreativer', BR=OUT+'/brand';
const b64=f=>fs.readFileSync(f).toString('base64');
let fonts=fs.readFileSync(BR+'/fonts/fonts.css','utf8').replace(/url\((\S+?\.woff2)\)/g,(m,f)=>`url(data:font/woff2;base64,${b64(BR+'/fonts/'+f)})`);
const LOGO=`data:image/png;base64,${b64(BR+'/logo.png')}`, LNEG=`data:image/png;base64,${b64(BR+'/logo-neg.png')}`;
const C={brown:'#402A1F',deep:'#24160f',rose:'#CFC0B8',cream:'#F6F0EA',mid:'#6b4a38'};
const css=`${fonts}*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1080px;overflow:hidden}
.w{width:1080px;height:1080px;position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:400px 70px 150px}
.logo{position:absolute;top:34px;left:50%;transform:translateX(-50%);width:400px}
.eb{font:400 30px Jost;letter-spacing:.34em;text-transform:uppercase;margin-bottom:26px}
h1{font-family:'Cormorant Garamond';font-weight:500;line-height:.92;letter-spacing:-.01em}
em{font-style:italic;font-weight:400}
.url{position:absolute;bottom:44px;left:0;right:0;font:400 24px Jost;letter-spacing:.22em}
.foot{position:absolute;bottom:96px;left:0;right:0;font:400 26px Jost;letter-spacing:.3em;text-transform:uppercase}
.ph{position:absolute;inset:0;background:repeating-linear-gradient(45deg,#7d6f68 0 40px,#8a7c74 40px 80px);display:flex;align-items:flex-start;justify-content:flex-end;padding:24px}
.ph span{background:#fff;color:#000;font:500 22px Jost;padding:8px 14px;border-radius:6px}
.shade{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,rgba(36,22,15,.55),rgba(36,22,15,.85))}`;
const L=(dark)=>`<img class="logo" src="${dark?LNEG:LOGO}">`;
const F=(t,col)=>`<div class="foot" style="color:${col}">${t}</div>`;
const K=[
 {n:'01-byggeriet',bg:C.deep,html:`<div class="ph"><span>FOTO: rummet under ombygning</span></div><div class="shade"></div>${L(1)}
  <div style="position:relative;color:${C.cream}"><div class="eb" style="color:${C.rose}">Her bygger vi</div><h1 style="font-size:135px">Byens flotteste <em style="color:${C.rose}">reformer&shy;studie</em></h1></div>${F('Åbner i januar',C.rose)}`},
 {n:'03-hver-time',bg:C.cream,html:`${L(0)}<div style="color:${C.brown}"><h1 style="font-size:120px">Reformer <em style="color:${C.mid}">hver&nbsp;time</em></h1><h1 style="font-size:270px;letter-spacing:-.04em;margin-top:10px">05–22</h1></div>`},
 {n:'04-kl5-kl21',bg:C.deep,html:`${L(1)}<h1 style="font-size:180px;color:${C.cream}">Kl. 05?<br>Kl. 21?<br><em style="color:${C.rose}">Ja.</em></h1>`},
 {n:'05-aflyst-aldrig',bg:C.rose,html:`${L(0)}<h1 style="font-size:220px;color:${C.brown}">Aflyst?<br><em style="color:${C.mid}">Aldrig.</em></h1>`},
 {n:'07-faellesskab',bg:C.deep,html:`<div class="ph"><span>FOTO: ægte medlemmer i ProRepubliQ</span></div><div class="shade"></div>${L(1)}
  <h1 style="position:relative;font-size:150px;color:${C.cream}">Bliv del af <em style="color:${C.rose}">fællesskabet</em></h1>`},
 {n:'10-puljen',bg:C.brown,html:`${L(1)}<div style="color:${C.cream}"><h1 style="font-size:180px;color:${C.rose};letter-spacing:-.02em">200 pladser</h1><h1 style="font-size:125px;margin-top:30px">Alle har<br><em style="color:${C.rose}">samme chance</em></h1></div>`},
 {n:'11-veninde',bg:C.deep,html:`${L(1)}<div><h1 style="font-size:155px;color:${C.cream}">Få din<br><em style="color:${C.rose}">veninde</em> med</h1><h1 style="font-size:72px;color:${C.rose};margin-top:30px;line-height:1">I får begge et ekstra lod</h1></div>`},
 {n:'12-gratis',bg:C.rose,html:`${L(0)}<h1 style="font-size:185px;color:${C.brown}">Skriv dig op<br><em style="color:${C.mid}">det er gratis</em></h1>`},
];
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:1});
 for(const k of K){
  await p.setContent(`<html><head><style>${css}</style></head><body><div class="w" style="background:${k.bg}">${k.html}<div class="url" style="color:${[C.cream,C.rose].includes(k.bg)?C.mid:C.rose}">re-former.dk</div></div></body></html>`);
  await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(200); await p.screenshot({path:`${OUT}/${k.n}.png`});
 }
 const imgs=K.map(k=>{const d=`data:image/png;base64,${b64(OUT+'/'+k.n+'.png')}`;return `<div style="text-align:center;font:500 18px Jost;color:#402A1F"><img src="${d}" style="width:300px;height:300px;display:block;margin-bottom:8px"><img src="${d}" style="width:100px;height:100px;display:inline-block;margin:6px 0"><br>${k.n}</div>`}).join('');
 const p2=await b.newPage({viewport:{width:1320,height:900}});
 await p2.setContent(`<html><head><style>${fonts}</style></head><body style="margin:30px;font-family:Jost;background:#F6F0EA"><h2 style="font:500 30px 'Cormorant Garamond';margin-bottom:6px;color:#402A1F">RE·FORMER kreativer – udkast (feed 1080×1080)</h2><p style="margin-bottom:20px;color:#6b4a38">Stor = feed. Lille = 100 px-test. Grå striber = her skal ægte foto ind.</p><div style="display:grid;grid-template-columns:repeat(4,300px);gap:24px">${imgs}</div></body></html>`);
 await p2.evaluate(()=>document.fonts.ready); await p2.waitForTimeout(300); await p2.screenshot({path:`${OUT}/00-oversigt.png`,fullPage:true});
 await b.close();
})();
