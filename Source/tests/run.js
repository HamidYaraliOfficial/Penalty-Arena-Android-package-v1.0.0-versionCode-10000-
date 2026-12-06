const {app,BrowserWindow,protocol,session,net}=require('electron');const fs=require('fs');const path=require('path');
const ROOT=process.env.WWW||'/tmp/dec/assets/www';const MODE=process.env.MODE||'normal';const W=+process.env.W||851,H=+process.env.H||393;
app.commandLine.appendSwitch('no-sandbox');app.commandLine.appendSwitch('use-gl','angle');app.commandLine.appendSwitch('use-angle','swiftshader');app.commandLine.appendSwitch('enable-unsafe-swiftshader');app.commandLine.appendSwitch('ignore-gpu-blocklist');
const MIME={'.html':'text/html','.js':'application/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.txt':'text/plain'};
const ext=[],errs=[],logs=[];
app.whenReady().then(async()=>{
 if(MODE==='old')session.defaultSession.setPreloads([path.join(__dirname,'preload_old.js')]);
 session.defaultSession.protocol.handle('https',req=>{const u=new URL(req.url);
  if(u.host!=='appassets.androidplatform.net'){ext.push(req.url);return new Response('',{status:403})}
  let p=u.pathname==='/'?'/index.html':u.pathname;
  if(MODE==='broken'&&p==='/game.js')return new Response('throw new Error("deliberate test failure");',{headers:{'content-type':'application/javascript'}});
  const f=path.join(ROOT,p);if(!fs.existsSync(f))return new Response('',{status:404});
  return new Response(fs.readFileSync(f),{headers:{'content-type':MIME[path.extname(f)]||'application/octet-stream'}})});
 const w=new BrowserWindow({width:W,height:H,useContentSize:true,show:true,webPreferences:{contextIsolation:MODE!=='old',nodeIntegration:false}});
 w.webContents.setUserAgent('Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36');
if(!process.env.NOEMU) w.webContents.enableDeviceEmulation({screenPosition:'mobile',screenSize:{width:W,height:H},viewSize:{width:W,height:H},deviceScaleFactor:1,viewPosition:{x:0,y:0},scale:1});
 w.webContents.on('console-message',(e,l,m)=>{if(l>=2&&!/unsafe-eval|Electron Security/.test(m))errs.push(l+':'+m)});
 const wait=ms=>new Promise(r=>setTimeout(r,ms));const ex=c=>w.webContents.executeJavaScript(c).catch(e=>{errs.push('EX:'+e.message);return null});
 const sh=async n=>{fs.writeFileSync('shots/'+n+'.png',(await w.webContents.capturePage()).toPNG())};
 await w.loadURL('https://appassets.androidplatform.net/index.html');
 const res={};
 if(MODE==='broken'){await wait(3000);res.bootPanel=await ex("document.getElementById('bi').style.display+'|'+document.getElementById('bi').textContent.slice(0,120)");await sh('broken');}
 else{
  for(let i=0;i<40;i++){await wait(500);if(await ex("document.getElementById('boot').style.display==='none'"))break}
  res.bootHidden=await ex("document.getElementById('boot').style.display==='none'");
  res.menuVisible=await ex("getComputedStyle(document.getElementById('menu')).display");
  if(process.env.SHOTS){await sh('s1_menu');
   await ex("document.querySelectorAll('#o0 button')[0].click()");await wait(2500);await sh('s2_aim');
   await ex("aim.x=-2.7;aim.y=1.9;charging=true;charge=.85;fire()");await wait(3500);await sh('s3_shot');
   await wait(4000);await sh('s4_result');
   await ex("document.querySelectorAll('#o0 button')[2].click()");await wait(3500);await sh('s5_keeper');
   await ex("window.__ic.back()");await ex("cfg.tod=2;cfg.diff=3;tod(2);save();document.querySelectorAll('#o0 button')[1].click()");await wait(3500);await sh('s6_day');
  }else{
   await ex("document.querySelectorAll('#o0 button')[0].click()");await wait(2500);
   res.hudShown=await ex("!!document.querySelector('#sb b')");res.back1=await ex("window.__ic.back()");res.menuAfterBack=await ex("getComputedStyle(document.getElementById('menu')).display");res.back2=await ex("window.__ic.back()");
   await ex("document.querySelectorAll('#rd button')[4].click()");res.saved=await ex("localStorage.getItem('pa_cfg')");await w.loadURL('https://appassets.androidplatform.net/index.html');await wait(4000);res.activeChipAfterReload=await ex("document.querySelector('#rd button.on').textContent");
  }
 }
 console.log('RESULT',MODE,W+'x'+H,JSON.stringify(res));console.log('EXTERNAL',JSON.stringify(ext));console.log('ERRORS',JSON.stringify(errs).slice(0,700));app.quit()});
