// Offline APK build: web payload -> apktool WebView shell -> sign (v1+v2+v3, zipalign). Needs Node 18+ and JDK 11+.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
const R = path.dirname(new URL(import.meta.url).pathname);
const pkg = JSON.parse(fs.readFileSync(path.join(R,'package.json'),'utf8'));
const [ma,mi,pa] = pkg.version.split('.').map(Number);
const versionCode = ma*10000+mi*100+pa;
const TOOLS = {
  'apktool.jar':['https://github.com/iBotPeaches/Apktool/releases/download/v2.11.1/apktool_2.11.1.jar','56d59c524fc764263ba8d345754d8daf55b1887818b15cd3b594f555d249e2db'],
  'signer.jar':['https://github.com/patrickfav/uber-apk-signer/releases/download/v1.3.0/uber-apk-signer-1.3.0.jar','e1299fd6fcf4da527dd53735b56127e8ea922a321128123b9c32d619bba1d835']};
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
fs.mkdirSync(path.join(R,'tools'),{recursive:true});
for (const [n,[url,h]] of Object.entries(TOOLS)) {
  const f = path.join(R,'tools',n);
  if (!fs.existsSync(f)) { const r = await fetch(url); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); }
  if (sha(f)!==h) throw new Error('SHA-256 mismatch for '+n);
}
// keystore settings: env vars or keystore.properties (git-ignored)
let ks = {file:process.env.PA_KS, pass:process.env.PA_KS_PASS, alias:process.env.PA_KS_ALIAS, keyPass:process.env.PA_KEY_PASS};
const kp = path.join(R,'keystore.properties');
if (!ks.file && fs.existsSync(kp)) { const p = Object.fromEntries(fs.readFileSync(kp,'utf8').split('\n').filter(l=>l.includes('=')).map(l=>l.split(/=(.*)/s).slice(0,2))); ks={file:path.resolve(R,p.storeFile),pass:p.storePassword,alias:p.keyAlias,keyPass:p.keyPassword}; }
if (!ks.file || !fs.existsSync(ks.file)) throw new Error('Release keystore missing. Run scripts/make-keystore.sh or set PA_KS/PA_KS_PASS/PA_KS_ALIAS/PA_KEY_PASS. Debug key is refused.');
// 1) web payload
const W = path.join(R,'web'), OUT = path.join(R,'build','www');
fs.rmSync(path.join(R,'build'),{recursive:true,force:true}); fs.mkdirSync(path.join(OUT,'lib'),{recursive:true}); fs.mkdirSync(path.join(OUT,'fonts'),{recursive:true});
await build({entryPoints:[path.join(W,'game.src.js')],outfile:path.join(OUT,'game.js'),bundle:false,minify:true,target:'chrome61',format:'iife',legalComments:'none'});
for (const f of ['index.html','style.css','boot.js']) fs.copyFileSync(path.join(W,f),path.join(OUT,f));
for (const f of fs.readdirSync(path.join(W,'lib'))) fs.copyFileSync(path.join(W,'lib',f),path.join(OUT,'lib',f));
for (const f of fs.readdirSync(path.join(W,'fonts'))) fs.copyFileSync(path.join(W,'fonts',f),path.join(OUT,'fonts',f));
// 2) apktool project
const A = path.join(R,'android'); fs.rmSync(path.join(A,'assets'),{recursive:true,force:true}); fs.cpSync(OUT,path.join(A,'assets','www'),{recursive:true});
fs.writeFileSync(path.join(A,'apktool.yml'),`version: 2.11.1
apkFileName: app.apk
isFrameworkApk: false
usesFramework:
  ids:
  - 1
sdkInfo:
  minSdkVersion: '24'
  targetSdkVersion: '34'
packageInfo:
  forcedPackageId: '127'
versionInfo:
  versionCode: '${versionCode}'
  versionName: ${pkg.version}
resourcesAreCompressed: false
doNotCompress:
- resources.arsc
`);
const J = (jar,args,opt={}) => execFileSync('java',['-jar',path.join(R,'tools',jar),...args],{stdio:'inherit',...opt});
const unsigned = path.join(R,'build','unsigned.apk');
J('apktool.jar',['b',A,'-o',unsigned]);
// 3) sign + zipalign
const signedDir = path.join(R,'build','signed');
J('signer.jar',['-a',unsigned,'--ks',ks.file,'--ksAlias',ks.alias,'--ksPass',ks.pass,'--ksKeyPass',ks.keyPass,'-o',signedDir,'--allowResign']);
const out = fs.readdirSync(signedDir).find(f=>f.endsWith('.apk'));
const final = path.join(R,'build',`penaltyarena-${pkg.version}-release.apk`);
fs.copyFileSync(path.join(signedDir,out),final);
// 4) verify: reject debug cert
const cert = execFileSync('java',['-jar',path.join(R,'tools','signer.jar'),'-y','-a',final,'--onlyVerify'],{encoding:'utf8'});
if (/Android Debug/i.test(cert)) throw new Error('APK is signed with a debug certificate!');
if (!/signature verified \[[^\]]*v2/i.test(cert)) throw new Error('v2 signature missing');
console.log(cert); console.log('versionCode',versionCode,'->',final);
