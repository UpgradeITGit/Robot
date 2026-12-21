const { chromium } = require('playwright');
const OUT='/home/user/Robot/re-former/kreativer';
const C={ink:'#1C1A18',sand:'#EFE6DA',terra:'#C4553A',cream:'#FAF6F0'};
const css=`*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1080px;font-family:'Inter Display','Inter';overflow:hidden}
.w{width:1080px;height:1080px;position:relative;display:flex;flex-direction:column;justify-content:center;padding:90px}
.logo{position:absolute;top:70px;left:90px;font-weight:900;letter-spacing:6px;font-size:34px}
.foot{position:absolute;bottom:70px;left:90px;right:90px;display:flex;justify-content:space-between;font-weight:700;font-size:34px}
h1{font-weight:900;line-height:.95;letter-spacing:-3px}
.ph{position:absolute;inset:0;background:repeating-linear-gradient(45deg,#8d8a86 0 40px,#9a9793 40px 80px);display:flex;align-items:flex-start;justify-content:flex-end;padding:30px}
.ph span{background:#fff;color:#000;font:700 26px Inter;padding:10px 16px;border-radius:6px}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(0,0,0,.75))}`;
const logo=(col)=>`<div class="logo" style="color:${col}">RE-FORMER</div>`;
const K=[
 {n:'01-byggeriet',photo:'FOTO: rummet under ombygning',html:`<div class="ph"><span>FOTO: rummet under ombygning</span></div><div class="shade"></div>${logo('#fff')}
  <div style="position:absolute;left:90px;right:90px;bottom:90px;color:#fff"><div style="font:800 52px Inter;margin-bottom:18px">Her bygger vi</div><h1 style="font-size:132px">Byens flotteste reformer&shy;studie</h1></div>`},
 {n:'03-hver-time',bg:C.sand,html:`${logo(C.ink)}<h1 style="font-size:190px;color:${C.ink}">Reformer.<br>Hver time.<br><span style="color:${C.terra}">5–22.</span></h1>`},
 {n:'04-kl5-kl21',bg:C.ink,html:`${logo(C.sand)}<h1 style="font-size:210px;color:${C.sand}">Kl. 5?<br>Kl. 21?<br><span style="color:${C.terra}">Ja.</span></h1>`},
 {n:'05-aflyst-aldrig',bg:C.terra,html:`${logo(C.cream)}<h1 style="font-size:230px;color:${C.cream}">Aflyst?<br><span style="color:${C.ink}">Aldrig.</span></h1>`},
 {n:'06-founding',bg:C.cream,html:`${logo(C.ink)}<h1 style="font-size:300px;color:${C.terra};letter-spacing:-10px">200</h1><h1 style="font-size:120px;color:${C.ink}">pladser.<br>Prislås 12 mdr.</h1>`},
 {n:'07-faellesskab',html:`<div class="ph"><span>FOTO: ægte medlemmer i ProRepubliQ</span></div><div class="shade"></div>${logo('#fff')}
  <div style="position:absolute;left:90px;right:90px;bottom:90px;color:#fff"><h1 style="font-size:150px">Bliv del af fællesskabet</h1></div>`},
 {n:'08-julegave',bg:C.ink,html:`${logo(C.sand)}<div style="position:absolute;top:120px;right:110px;width:200px;height:200px;border:14px solid ${C.terra};border-radius:24px;transform:rotate(12deg)"><div style="position:absolute;left:79px;top:-14px;width:14px;height:200px;background:${C.terra}"></div><div style="position:absolute;top:79px;left:-14px;height:14px;width:200px;background:${C.terra}"></div></div>
  <h1 style="font-size:180px;color:${C.sand};margin-top:160px">Giv reformer i <span style="color:${C.terra}">julegave</span></h1>`},
 {n:'09-sidste-chance',bg:C.terra,html:`${logo(C.cream)}<h1 style="font-size:170px;color:${C.cream}">Lukker<br>juleaften<br><span style="color:${C.ink}">kl. 12</span></h1>`},
];
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:1});
 for(const k of K){
  await p.setContent(`<html><head><style>${css}</style></head><body><div class="w" style="background:${k.bg||'#000'}">${k.html}</div></body></html>`);
  await p.waitForTimeout(150); await p.screenshot({path:`${OUT}/${k.n}.png`});
 }
 // oversigt: fuld + 100px test
 const imgs=K.map(k=>`<div style="text-align:center;font:600 18px Inter;color:#333"><img src="data:image/png;base64,${require('fs').readFileSync(OUT+'/'+k.n+'.png').toString('base64')}" style="width:300px;height:300px;display:block;margin-bottom:8px"><img src="data:image/png;base64,${require('fs').readFileSync(OUT+'/'+k.n+'.png').toString('base64')}" style="width:100px;height:100px;display:inline-block;margin:6px 0">${'<br>'+k.n}</div>`).join('');
 const p2=await b.newPage({viewport:{width:1320,height:900},deviceScaleFactor:1});
 await p2.setContent(`<html><body style="margin:30px;font-family:Inter;background:#f2f2f2"><h2 style="margin-bottom:6px">Re-Former kreativer – udkast (feed 1080×1080)</h2><p style="margin-bottom:20px;color:#555">Stor = feed. Lille = 100 px-test (miniformat). Grå striber = her skal ægte foto ind.</p><div style="display:grid;grid-template-columns:repeat(4,300px);gap:24px">${imgs}</div></body></html>`);
 await p2.waitForTimeout(400); await p2.screenshot({path:`${OUT}/00-oversigt.png`,fullPage:true});
 await b.close();
})();
