=>"");return kt.set(e,{ip:n,at:Date.now()}),n}function Lt(e){if(!e)return null;let t=String(e.countryCode||e.country_code||"").toLowerCase();return/^[a-z]{2}$/.test(t)?{cc:t,country:String(e.country||"").trim(),city:String(e.city||"").trim()}:null}async function Tt(e,t=2500){try{let n=await fetch(e,{signal:AbortSignal.timeout(t)});return n.ok?await n.json().catch(()=>null):null}catch{return null}}async function _n(e){if(!e||/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(e)||/^172\.(1[6-9]|2\d|3[01])\./.test(e))return null;let t=Et.get(e);if(t&&Date.now()-t.at<(t.geo?6*36e5:6e5))return t.geo;let n=Lt(await Tt("http://ip-api.com/json/"+encodeURIComponent(e)+"?fields=status,country,countryCode,city&lang=zh-CN"));return n||(n=Lt(await Tt("https://ipwho.is/"+encodeURIComponent(e)))),Et.set(e,{geo:n,at:Date.now()}),n}async function Vn(){return Promise.all(U().map(async e=>{let t="";try{t=new URL(e.base).hostname}catch{}let n=t?await Un(t).catch(()=>""):"";if(e.cc)return{name:e.name,ip:n,cc:e.cc,country:e.country,city:e.city,note:e.note||""};let r=n?await _n(n).catch(()=>null):null;return r?{name:e.name,ip:n,cc:r.cc,country:r.country,city:r.city,note:""}:{name:e.name,ip:n,cc:"",country:"",city:"",note:""}}))}var N=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Je(e,t){let n=String(e||"").toLowerCase().match(/\.([a-z0-9]+)$/)?.[1]||"";return["mp4","mkv","webm","mov","avi","m4v","ts"].includes(n)||String(t||"").startsWith("video/")?"video":["mp3","flac","aac","ogg","wav","m4a"].includes(n)||String(t||"").startsWith("audio/")?"audio":["jpg","jpeg","png","webp","gif"].includes(n)||String(t||"").startsWith("image/")?"image":"file"}function Bt(e){return e=Number(e||0),e?e>=1073741824?(e/1073741824).toFixed(2)+" GB":e>=1048576?(e/1048576).toFixed(1)+" MB":Math.ceil(e/1024)+" KB":""}function Jn(e){let t=/aivencloud\.com|db\.prisma\.io|supabase\.(co|com)/i.test(e),n=e;try{let r=new URL(e),a=(r.searchParams.get("sslmode")||"").toLowerCase();a&&a!=="disable"&&(t=!0),a==="disable"&&!/aivencloud\.com/i.test(r.hostname)&&(t=!1);for(let s of["sslmode","sslcert","sslkey","sslrootcert"])r.searchParams.delete(s);n=r.toString()}catch{/sslmode=(?!disable)/i.test(e)&&(t=!0)}return{connectionString:n,ssl:t?{rejectUnauthorized:!1}:void 0}}var be=null;function O(){if(!B)return null;if(!be){let{Pool:e}=require("pg");be=new e({...Jn(B),max:2,connectionTimeoutMillis:15e3}),be.on("error",()=>{})}return be}var Yn=[{shortCode:"DEMO1",fileName:"\u6F14\u793A\u7535\u5F71.2024.1080p.WEB-DL.mkv",mimeType:"video/x-matroska",sizeBytes:3435973836,createdAt:new Date,expiresAt:null},{shortCode:"DEMO2",fileName:"\u6F14\u793A\u5267\u96C6.S01E02.720p.mp4",mimeType:"video/mp4",sizeBytes:838860800,createdAt:new Date(Date.now()-864e5),expiresAt:null},{shortCode:"DEMO3",fileName:"\u6F14\u793A\u97F3\u4E50.flac",mimeType:"audio/flac",sizeBytes:31457280,createdAt:new Date(Date.now()-1728e5),expiresAt:null}],I={at:0,rows:null,err:""},G={rows:null,errKind:"",at:0};function Gn(e){let t=String(e&&e.message||e||"");return/prisma\+postgres|Accelerate/i.test(B)?"accelerate-string":/password authentication|authentication failed/i.test(t)?"auth-failed":/does not exist|relation .*FileShare/i.test(t)?"table-missing":/SSL|ssl|certificate|self-signed/i.test(t)?"ssl":/ENOTFOUND|EAI_AGAIN|getaddrinfo/i.test(t)?"dns":/timeout|ETIMEDOUT/i.test(t)?"timeout":/ECONNREFUSED/i.test(t)?"refused":/invalid|parse|connection string/i.test(t)?"bad-url":"other"}async function K(){if(Ve)return{rows:Yn,err:"\u6F14\u793A\u6570\u636E\uFF08DEMO_DATA=1\uFF0C\u4EC5\u672C\u5730\u9A8C\u8BC1\uFF09"};if(!B)return{rows:[],err:"\u8FD8\u6CA1\u914D\u7F6E DATABASE_URL\uFF0C\u7247\u5E93\u8BFB\u4E0D\u5230\u8D26\u672C\u3002\u5728 /setup \u91CC\u586B\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08Aiven \u7684 postgres://\u2026aivencloud.com\u2026\uFF09\u3002"};if(I.rows&&Date.now()-I.at<3e5)return I;try{let{rows:e}=await O().query('SELECT "shortCode","fileName","mimeType","sizeBytes","createdAt","expiresAt","telegramFileUniqueId","downloadWorker" FROM "FileShare" ORDER BY "createdAt" DESC LIMIT 500');I={at:Date.now(),rows:e,err:""},G={rows:e.length,errKind:"",at:Date.now()}}catch(e){G={rows:null,errKind:Gn(e),at:Date.now()},console.log("ledger query failed kind="+G.errKind),I={at:Date.now(),rows:I.rows||[],err:"\u8D26\u672C\u8FDE\u63A5\u5931\u8D25\uFF08"+G.errKind+"\uFF09\uFF1A\u8BF7\u6838\u5BF9 /setup \u7684 DATABASE_URL \u662F\u8D26\u672C\u76F4\u8FDE\u4E32\uFF08\u73B0 Aiven\uFF1Apostgres://\u2026aivencloud.com\u2026\uFF09\uFF0C\u4E0D\u8981 prisma+postgres:// \u5F00\u5934\u90A3\u6761\u3002"}}return I}function Ot(e){return D.enrichItems(e,E,{mediaKind:Je,fmtSize:Bt})}var Y={at:0,key:"",data:null};async function Ct(){let{rows:e,err:t}=await K();W(e);let n=e.length+":"+(e[0]&&e[0].shortCode||"")+":"+Object.keys(E.entries).length+":"+Object.values(E.entries).filter(c=>c&&c.matched).length;if(Y.data&&Y.key===n&&Date.now()-Y.at<15e3)return Y.data;let r=Ot(e);await ne().catch(()=>{});for(let c of r){let o=C.get("custom:"+c.code);o&&(c.posterVer="c"+Q.createHash("sha256").update(String(o.fileId)).digest("hex").slice(0,10))}let a=D.groupWorks(r),s={rows:e,err:t,items:r,works:a};return Y={at:Date.now(),key:n,data:s},s}function Pt(e){return Q.createHmac("sha256",Rn||"unset").update(e).digest("hex")}function Kn(){let e=Date.now()+2592e6;return`ms_session=${e}.${Pt(String(e))}; HttpOnly; Path=/; Max-Age=${30*86400}; SameSite=Lax`}function oe(e){if(!J)return!1;let t=String(e.headers.cookie||"").match(/ms_session=(\d+)\.([a-f0-9]+)/);if(!t||Number(t[1])<Date.now())return!1;let n=Pt(t[1]);return t[2].length===n.length&&Q.timingSafeEqual(Buffer.from(t[2]),Buffer.from(n))}var Te=new Map;function Xn(e){let t=Te.get(e);return t&&t.until>Date.now()}function Wn(e){let t=Te.get(e)||{n:0,until:0};t.n++,t.n>=10&&(t.until=Date.now()+6e5,t.n=0),Te.set(e,t)}var q=z.join($,"posters"),Me=[],Fe=new Set,ze=!1;function Ye(e){let t=String(e).replace(/[^A-Za-z0-9_-]/g,"");return{jpg:z.join(q,t+".jpg"),fail:z.join(q,t+".fail")}}function Zn(e){return new Promise(t=>{if(!k)return t(!1);let n=["/usr/bin/ffmpeg","/usr/local/bin/ffmpeg"].find(o=>w.existsSync(o));if(!n)return t(!1);let{jpg:r,fail:a}=Ye(e),s=r+".tmp.jpg",c=o=>Cn(n,["-nostdin","-loglevel","error","-ss",String(o),"-i",`${k}/p/${e}`,"-frames:v","1","-vf","scale=480:-2","-q:v","4","-y",s],{timeout:45e3},i=>{let l=!1;try{l=!i&&w.statSync(s).size>2048}catch{}if(l){try{w.renameSync(s,r),w.unlinkSync(a)}catch{}return t(!0)}try{w.unlinkSync(s)}catch{}if(o>5)return c(5);try{w.mkdirSync(q,{recursive:!0}),w.writeFileSync(a,String(Date.now()))}catch{}t(!1)});try{w.mkdirSync(q,{recursive:!0})}catch{}c(90)})}function Qn(e){let{jpg:t,fail:n}=Ye(e);if(!(w.existsSync(t)||Fe.has(e))){try{if(Date.now()-w.statSync(n).mtimeMs<864e5)return}catch{}Fe.add(e),Me.push(e),!ze&&(ze=!0,(async()=>{for(;Me.length;){let r=Me.shift();await Zn(r).catch(()=>!1),Fe.delete(r)}ze=!1})())}}function Se(e,t){return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${X}"><title>${N(e)} \xB7 \u6781\u901F\u5F71\u97F3\u4E2D\u5FC3</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}.wrap{max-width:520px;margin:0 auto;padding:calc(48px + env(safe-area-inset-top)) calc(18px + env(safe-area-inset-right)) calc(48px + env(safe-area-inset-bottom)) calc(18px + env(safe-area-inset-left))}
.brand{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:800;color:#fff}
.brand img{width:32px;height:32px;border-radius:8px}.brand small{display:block;font-size:11px;font-weight:500;color:#9db8d6;letter-spacing:.14em}
.card{margin-top:26px;padding:26px;border-radius:18px;border:1px solid rgba(140,190,255,.28);background:rgba(255,255,255,.05);backdrop-filter:blur(12px)}
input{width:100%;padding:13px 15px;border-radius:12px;border:1px solid rgba(140,190,255,.35);background:rgba(2,12,27,.55);color:#fff;font-size:16px;outline:none}
button{width:100%;margin-top:14px;padding:13px;border:0;border-radius:999px;background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;font-size:16px;font-weight:700;cursor:pointer}
small{color:#9db8d6;line-height:1.7}#out{color:#fda4af;min-height:1.4em}</style></head>
<body><div class="wrap"><div class="brand"><img src="${X}" alt=""><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span></div>${t}</div></body></html>`}function ea(e,t){return Se("\u767B\u5F55",`<div class="card"><p><small>\u6B22\u8FCE\u4F7F\u7528\uFF0C\u8BF7\u767B\u9646\u60A8\u7684\u5BC6\u7801</small></p>
<form id="f"><input type="password" name="password" placeholder="\u7AD9\u70B9\u5BC6\u7801" required autocomplete="current-password" autofocus>
<button>\u8FDB\u5165\u5F71\u89C6\u7AD9</button></form><p id="out">${N(t||"")}</p></div>
<script>const next=${JSON.stringify(e)};
f.onsubmit=async e=>{e.preventDefault();out.textContent='\u9A8C\u8BC1\u4E2D\u2026';
const r=await fetch('/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:f.password.value,next})});
const j=await r.json().catch(()=>({}));
if(r.ok&&j.ok)location.href=j.next||'/';else out.textContent=j.error||'\u5BC6\u7801\u4E0D\u5BF9';};</script>`)}var C=new Map,ke=[],He=new Set,ve=!1,ye=!1,Z="",It=new Map,Nt=(e,t)=>e+t,_e="movie:"+process.pid+":"+Q.randomBytes(4).toString("hex");async function ta(e){let t=O();if(!t)return!0;await t.query(`CREATE TABLE IF NOT EXISTS shard_locks (
    lock_key TEXT PRIMARY KEY, owner TEXT NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())`).catch(()=>{});let{rows:n}=await t.query(`INSERT INTO shard_locks (lock_key, owner, expires_at, updated_at)
     VALUES ($1,$2, now() + INTERVAL '3 minutes', now())
     ON CONFLICT (lock_key) DO UPDATE SET owner=EXCLUDED.owner,
       expires_at=EXCLUDED.expires_at, updated_at=now()
       WHERE shard_locks.expires_at < now()
     RETURNING owner`,["poster:"+e,_e]).catch(()=>({rows:[]}));return n.length&&n[0].owner===_e}async function na(e){let t=O();t&&await t.query("DELETE FROM shard_locks WHERE lock_key=$1 AND owner=$2",["poster:"+e,_e]).catch(()=>{})}async function ne(){if(ye||!O())return ye;try{await O().query(`CREATE TABLE IF NOT EXISTS "MoviePosterShard" (
      "key" TEXT PRIMARY KEY, "fileId" TEXT NOT NULL, "chatId" TEXT, "messageId" BIGINT,
      "backup" JSONB, "sizeBytes" BIGINT, "updatedAt" TIMESTAMPTZ DEFAULT now())`);let{rows:e}=await O().query('SELECT "key","fileId","chatId","messageId","backup","sizeBytes" FROM "MoviePosterShard"');for(let t of e)C.set(t.key,{fileId:t.fileId,chatId:t.chatId,messageId:t.messageId?Number(t.messageId):null,backup:t.backup||null,size:Number(t.sizeBytes||0)});ye=!0,Z="",console.log("poster shards loaded",C.size)}catch(e){Z=String(e.message||e).slice(0,120),console.log("poster shard table failed",Z)}return ye}function Ee(e,t){if(H||!k||!T("REFRESH_KEY")||!t)return;let n=Nt(e,t);C.has(n)||He.has(n)||Date.now()-(It.get(n)||0)<18e5||(He.add(n),ke.push({size:e,tmdbPath:t,key:n}),!ve&&(ve=!0,(async()=>{try{if(!await ne())return;for(;ke.length;){let r=ke.shift();if(He.delete(r.key),C.has(r.key))continue;let a=await O().query('SELECT "key","fileId","chatId","messageId","backup","sizeBytes" FROM "MoviePosterShard" WHERE "key"=$1',[r.key]).catch(()=>({rows:[]}));if(a.rows.length){let s=a.rows[0];C.set(r.key,{fileId:s.fileId,chatId:s.chatId,messageId:s.messageId?Number(s.messageId):null,backup:s.backup||null,size:Number(s.sizeBytes||0)});continue}if(!await ta(r.key)){console.log("\u6D77\u62A5\u5206\u7247\u8DF3\u8FC7\uFF1A\u53E6\u4E00\u7AD9\u6B63\u5728\u8865\u540C\u4E00\u5F20\uFF0C\u672C\u7AD9\u4E0D\u91CD\u590D\u8865",r.key);continue}try{let s=await fetch(k+__d("X0cOoYNkM1UEQwzl32AzVBU="),{method:"POST",headers:{"Content-Type":"application/json","x-refresh-key":T("REFRESH_KEY")},body:JSON.stringify({url:"https://image.tmdb.org/t/p/"+r.size+r.tmdbPath}),signal:AbortSignal.timeout(6e4)}),c=await s.json().catch(()=>null);if(!s.ok||!c?.ok||!c.fileId)throw new Error(c&&c.error||"poster-store "+s.status);let o={fileId:c.fileId,chatId:c.chatId||null,messageId:c.messageId||null,backup:c.backup||null,size:c.size||0};await O().query(`INSERT INTO "MoviePosterShard" ("key","fileId","chatId","messageId","backup","sizeBytes")
            VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT ("key") DO UPDATE SET
            "fileId"=EXCLUDED."fileId","chatId"=EXCLUDED."chatId","messageId"=EXCLUDED."messageId",
            "backup"=EXCLUDED."backup","sizeBytes"=EXCLUDED."sizeBytes","updatedAt"=now()`,[r.key,o.fileId,o.chatId,o.messageId,o.backup?JSON.stringify(o.backup):null,o.size]),C.set(r.key,o),Z="",console.log("poster shard stored",r.key,"total",C.size)}catch(s){It.set(r.key,Date.now()),Z=String(s.message||s).slice(0,160),console.log("poster shard failed",r.key,Z)}await na(r.key),await new Promise(s=>setTimeout(s,900))}}finally{ve=!1}})().catch(()=>{ve=!1})))}function aa(){for(let e of Object.values(E.entries))!e||!e.matched||!e.meta||(e.meta.posterPath&&(Ee("w500",e.meta.posterPath),Ee("w780",e.meta.posterPath)),e.meta.backdropPath&&Ee("w1280",e.meta.backdropPath))}async function ra(e,t){let n=Nt(e,t);C.has(n)||await ne();let r=C.get(n);if(!r||!k||!T("REFRESH_KEY"))return null;let a=new URLSearchParams({fileId:r.fileId,chatId:r.chatId||"",messageId:r.messageId?String(r.messageId):"",backup:r.backup?JSON.stringify(r.backup):""}),s=await fetch(k+__d("X0cOoYNkM1UEQwzlyn0wQ08=")+a,{headers:{"x-refresh-key":T("REFRESH_KEY")},signal:AbortSignal.timeout(3e4)}).catch(()=>null);if(!s||!s.ok)return null;let c=Buffer.from(await s.arrayBuffer());if(c.length<1024)return null;try{let o=D.cachedImagePath($,t,e);w.mkdirSync(z.dirname(o),{recursive:!0}),w.writeFileSync(o+".tmp",c),w.renameSync(o+".tmp",o)}catch{}return c}function jt(e){let t=U(),n=JSON.stringify(t).replace(/</g,"\\u003c");return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${X}"><title>${N(e.title)} \xB7 \u5F71\u89C6\u7AD9</title>
<link href="/vendor/video-js.min.css" rel="stylesheet">${t.map(r=>`<link rel="dns-prefetch" href="${N(r.base)}">`).join("")}
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}
.topbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:14px;padding:calc(10px + env(safe-area-inset-top)) calc(20px + env(safe-area-inset-right)) 10px calc(20px + env(safe-area-inset-left));background:rgba(6,18,36,.78);border-bottom:1px solid rgba(140,190,255,.22);backdrop-filter:blur(14px)}
.brand{display:flex;align-items:center;gap:9px;color:#fff;font-size:18px;font-weight:800}
.brand img{width:30px;height:30px;border-radius:8px}
.wrap{max-width:1180px;margin:0 auto;padding:16px calc(14px + env(safe-area-inset-right)) calc(48px + env(safe-area-inset-bottom)) calc(14px + env(safe-area-inset-left))}
h1{font-size:24px;margin:14px 2px 4px}.meta{color:#9db8d6;font-size:13.5px;margin:0 2px 14px}
.vwrap{position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(140,190,255,.3);box-shadow:0 18px 44px rgba(0,0,0,.45);background:#000;aspect-ratio:16/9;min-height:180px}
.vwrap .video-js{position:absolute;inset:0;width:100%;height:100%;padding-top:0!important}
.video-js .vjs-big-play-button{background:rgba(2,132,199,.85);border-color:rgba(186,230,253,.6);border-radius:999px;width:76px;height:76px;line-height:76px;margin:-38px 0 0 -38px}
.video-js .vjs-control-bar{background:linear-gradient(0deg,rgba(3,10,24,.92),transparent)}
.video-js .vjs-play-progress,.video-js .vjs-volume-level{background:#38bdf8}
/* \u5FEB\u8FDB\u8FDB\u5EA6\u6761\u52A0\u5927\u89E6\u6478\u533A\uFF08\u7528\u6237 2026-12-19\uFF1A\u70B9\u4E86\u6CA1\u53CD\u5E94\uFF0C\u9ED8\u8BA4\u592A\u7EC6\u70B9\u4E0D\u4E2D\uFF09 */
.video-js .vjs-progress-control{height:2.4em;touch-action:none}
.video-js .vjs-progress-holder{height:.65em;border-radius:999px}
.video-js .vjs-play-progress:before{font-size:1.15em;top:-.32em}
.seekbtn{padding:8px 14px;border-radius:999px;border:1px solid rgba(125,211,252,.55);background:linear-gradient(92deg,#0a1f44,#123a7a);color:#eaf2ff;font-size:14px;font-weight:700;cursor:pointer}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:16px 0}
.bar .lab{color:#9db8d6;font-size:13px;margin-right:2px}
.chip{padding:8px 15px;border-radius:999px;border:1px solid rgba(140,190,255,.35);background:rgba(2,20,45,.42);color:#dbeafe;font-size:14px;cursor:pointer}
.chip.on{background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;font-weight:700;border-color:rgba(186,230,253,.85);box-shadow:0 0 14px rgba(56,189,248,.75),inset 0 1px 0 rgba(255,255,255,.55);animation:chipglow 1.5s ease-in-out infinite}
@keyframes chipglow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.28) saturate(1.25)}}
.chip.bad{opacity:.42;filter:grayscale(1);border-style:dashed;border-color:rgba(148,163,184,.55);box-shadow:none;animation:none}
.chip.bad .latms{color:#fca5a5;font-weight:800}
.chip.probing{opacity:.72;cursor:wait}
.chip.qbad{opacity:.45;filter:grayscale(.8);border-style:dashed;box-shadow:none;animation:none;cursor:not-allowed}
#linetoast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%) translateY(14px);z-index:9999;max-width:88vw;padding:11px 18px;border-radius:999px;background:rgba(8,26,56,.96);border:1px solid rgba(125,211,252,.7);color:#eaf2ff;font-size:14px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .25s ease,transform .25s ease;text-align:center}
#linetoast.show{opacity:1;transform:translateX(-50%) translateY(0)}
#lineBar{overflow:hidden!important}
.line-scroll{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:8px;align-items:center;scrollbar-width:none;position:relative;z-index:2;padding:2px}
.line-scroll::-webkit-scrollbar{display:none}
.region-panel{position:relative;overflow:hidden;border:1px solid rgba(125,211,252,.8)!important;border-radius:14px;padding:10px 12px;margin:16px 0;background:linear-gradient(115deg,rgba(2,32,71,.96),rgba(8,74,140,.86) 38%,rgba(14,116,144,.8) 68%,rgba(30,27,120,.92))!important;box-shadow:0 0 0 1px rgba(56,189,248,.45),0 12px 34px rgba(2,132,199,.55),inset 0 1px 0 rgba(186,230,253,.65);animation:regionborder 1.8s ease-in-out infinite;animation-play-state:running!important}
.region-panel::before{content:"";position:absolute;inset:-30% -70%;z-index:0;pointer-events:none;background:repeating-linear-gradient(115deg,transparent 0 9px,rgba(125,211,252,.55) 9px 12px,rgba(255,255,255,.5) 12px 13.5px,rgba(192,132,252,.5) 13.5px 16.5px,transparent 16.5px 28px);mix-blend-mode:screen;will-change:transform,opacity;animation:regionstripes 1.7s linear infinite;animation-play-state:running!important}
.region-panel::after{content:"";position:absolute;inset:-60% -25%;z-index:1;pointer-events:none;background:radial-gradient(45% 65% at 18% 0%,rgba(56,189,248,.85),transparent 70%),radial-gradient(42% 60% at 85% 100%,rgba(192,132,252,.8),transparent 70%);filter:blur(7px);mix-blend-mode:screen;will-change:transform,opacity;animation:regionaurora 1.5s ease-in-out infinite alternate;animation-play-state:running!important}
.region-panel>*{position:relative;z-index:2}
@keyframes regionstripes{0%{transform:translate3d(-54px,0,0);opacity:.45;filter:brightness(.85)}50%{opacity:1;filter:brightness(1.45)}100%{transform:translate3d(54px,0,0);opacity:.45;filter:brightness(.85)}}
@keyframes regionaurora{from{opacity:.3;transform:translate3d(-4%,0,0) scale(1)}to{opacity:1;transform:translate3d(4%,0,0) scale(1.1)}}
@keyframes regionborder{0%,100%{box-shadow:0 0 0 1px rgba(56,189,248,.35),0 10px 28px rgba(2,132,199,.42),inset 0 1px 0 rgba(186,230,253,.5)}50%{box-shadow:0 0 0 1px rgba(125,211,252,.85),0 12px 40px rgba(14,165,233,.75),0 0 24px rgba(139,92,246,.45),inset 0 1px 0 rgba(255,255,255,.8)}}
/* \u7EBF\u8DEF\u680F\u6CE2\u6D6A\u95EA\u70C1\u7167\u65E7\u7248\u5E38\u5F00\uFF1A\u4E0D\u88AB\u7CFB\u7EDF\u51CF\u5F31\u52A8\u6001\u5173\u6389\uFF0C\u7528\u6237\u660E\u786E\u8981\u52A8\u6001\u95EA\u70C1 */
#lineBar .chip,#linenow{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px}
.flagimg{width:20px;height:14px;object-fit:cover;border-radius:3px;vertical-align:-2px}
.latdot{width:12px;height:12px;border-radius:50%;background:#94a3b8;box-shadow:0 0 10px #94a3b8;display:inline-block;flex:0 0 auto;animation:latpulse 1.2s ease-in-out infinite}
@keyframes latpulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:.65}}
.latms{font-size:13px;font-weight:700;opacity:1;display:inline-block;min-width:52px;text-align:left}
#linenow{padding:8px 13px;border-radius:999px;border:1px solid rgba(140,190,255,.35);background:rgba(255,255,255,.05);color:#dbeafe;font-size:13.5px}
.btn{padding:9px 17px;border-radius:999px;border:1px solid rgba(140,190,255,.35);background:rgba(255,255,255,.06);color:#eaf2ff;font-size:14px;display:inline-flex}
#latbadge{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;font-size:14px;font-weight:800;color:#fff;background:linear-gradient(92deg,#0a1f44,#123a7a);border:1px solid rgba(125,211,252,.55);box-shadow:0 6px 20px rgba(2,32,71,.55);flex:0 0 auto}
#latbadge .latdot{width:15px;height:15px;background:#00e5ff;border:2px solid #fff;box-shadow:0 0 0 2px #0a1f44,0 0 16px #00e5ff}
#latbadge small{font-weight:600;opacity:.85;font-size:11.5px}
/* \u64AD\u653E\u5668\u4E0B\u65B9\u529F\u80FD\u6298\u53E0\uFF08\u7528\u6237 2026-12-18 23:16\uFF09\uFF1A\u7EBF\u8DEF/\u753B\u8D28/\u753B\u9762/\u97F3\u753B/\u5916\u90E8\u64AD\u653E
   \u6536\u8FDB\u4E00\u4E2A\u6298\u53E0\u9762\u677F\uFF0C\u9ED8\u8BA4\u6536\u8D77\u3001\u64AD\u653E\u65F6\u81EA\u52A8\u9690\u85CF\u4E0D\u6321\u753B\u9762\uFF0C\u6682\u505C/\u70B9\u6309\u753B\u9762/\u70B9\u6309\u94AE\u5C55\u5F00\uFF1B
   \u6298\u53E0\u5F00\u5173\u4E0E\u5EF6\u8FDF\u5FBD\u7AE0\u5E38\u9A7B\u53EF\u89C1\uFF0C\u5168\u90E8\u529F\u80FD\u5165\u53E3\u4E00\u952E\u53EF\u8FBE\uFF0C\u4E0D\u85CF\u6B7B\u3002 */
.func-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:16px 0 0}
.func-toggle{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;border:1px solid rgba(125,211,252,.65);background:linear-gradient(92deg,rgba(2,32,71,.92),rgba(8,74,140,.88));color:#eaf2ff;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(2,132,199,.35)}
.func-toggle #funcState{font-size:12.5px;font-weight:500;color:#9db8d6}
.func-toggle #funcChevron{display:inline-block;transition:transform .25s ease}
.func-toggle[aria-expanded="true"] #funcChevron{transform:rotate(180deg)}
.func-panel{display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;transition:grid-template-rows .32s ease,opacity .25s ease,visibility 0s linear .32s}
.func-panel.open{grid-template-rows:1fr;opacity:1;visibility:visible;transition:grid-template-rows .32s ease,opacity .25s ease}
.func-inner{min-height:0;overflow:hidden}
.func-inner>.bar:first-child{margin-top:14px}
@media(orientation:landscape) and (max-height:620px){
body{overflow-x:hidden}
.topbar{padding-top:calc(5px + env(safe-area-inset-top));padding-bottom:5px}
.wrap{max-width:none;padding:0 0 calc(36px + env(safe-area-inset-bottom))}
.vwrap{border-radius:0;border-left:0;border-right:0;border-top:0;overflow:visible;position:relative;left:calc(-1*env(safe-area-inset-left,0px));width:calc(100dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));aspect-ratio:auto;height:100vh;height:100dvh}
.topbar{display:none}
.vwrap .video-js{width:100%;height:100vh;height:100dvh}
h1,.meta,.bar,.func-head,.func-panel{margin-left:calc(14px + env(safe-area-inset-left));margin-right:calc(14px + env(safe-area-inset-right))}
}
${In}
${On}
@media(max-width:560px){.wrap{padding:8px 0 40px}.vwrap{border-radius:0;border-left:0;border-right:0}h1,.meta,.bar,.func-head,.func-panel{margin-left:12px;margin-right:12px}}
/* \u7AD6\u5C4F\u6B63\u5E38\u64AD\u653E\u65F6\u81EA\u52A8\u9690\u85CF\u5168\u90E8\u5B57\u6837\uFF08\u7528\u6237 2026-12-19\uFF09\uFF1A\u6807\u9898/\u4FE1\u606F/\u529F\u80FD/\u5EF6\u8FDF/\u9876\u680F\u5168\u6536\uFF0C
   \u53EA\u7559\u753B\u9762\uFF1B\u6682\u505C\u81EA\u52A8\u56DE\u6765\u3002\u6A2A\u5C4F\u4E0E\u5168\u5C4F\u4E0D\u53D7\u5F71\u54CD\u3002 */
h1,.meta,.func-head,.func-panel,.topbar{transition:opacity .45s ease}
@media(orientation:portrait){
body.is-playing.allow-hide:not(.show-ui) h1,body.is-playing.allow-hide:not(.show-ui) .meta,body.is-playing.allow-hide:not(.show-ui) .func-head,body.is-playing.allow-hide:not(.show-ui) .func-panel,body.is-playing.allow-hide:not(.show-ui) .topbar{opacity:0;visibility:hidden;pointer-events:none}
}</style></head>
<body>
<header class="topbar"><a class="brand" href="/"><img src="${X}" alt=""><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3</span></a>
<a href="/" style="margin-left:auto">\u{1F3AC} \u5F71\u89C6\u7AD9</a><a href="/logout">\u9000\u51FA</a></header>
<main class="wrap">
<div class="vwrap fs-fill" id="vwrap"><video id="player" class="video-js vjs-default-skin vjs-big-play-centered" controls playsinline crossorigin="anonymous" preload="auto" poster="/backdrop/${N(e.code)}?v=2"><source src="${N(t[0].base)}/p/${N(e.code)}${e.autoQuality?"?q="+N(e.autoQuality):""}" type="video/mp4"></video><div id="playStatus" role="status" style="display:none;position:absolute;inset:auto 12px 52px 12px;z-index:30;padding:12px 16px;border-radius:14px;background:rgba(8,26,56,.94);border:1px solid rgba(125,211,252,.7);color:#eaf2ff;font-size:15px;font-weight:700;text-align:center;line-height:1.6"></div></div>
<h1>${N(e.displayTitle||e.title)}${e.episodeLabel?" \xB7 "+N(e.episodeLabel):""}</h1>
<p class="meta">${[e.year,e.quality,e.sizeLabel,e.fileName].filter(Boolean).map(N).join(" \xB7 ")}</p>
<div class="func-head">
<button type="button" class="func-toggle" id="funcToggle" aria-expanded="false" aria-controls="funcPanel" title="\u5C55\u5F00/\u6298\u53E0\u64AD\u653E\u529F\u80FD\uFF1A\u7EBF\u8DEF\u3001\u753B\u8D28\u3001\u753B\u9762\u3001\u97F3\u753B\u3001\u5916\u90E8\u64AD\u653E\uFF1B\u64AD\u653E\u65F6\u81EA\u52A8\u9690\u85CF\uFF0C\u6682\u505C\u6216\u70B9\u6309\u753B\u9762\u663E\u793A">\u2699\uFE0F \u64AD\u653E\u529F\u80FD<span id="funcState">\u5DF2\u6298\u53E0 \xB7 \u7EBF\u8DEF/\u753B\u8D28/\u753B\u9762/\u97F3\u753B</span><span id="funcChevron">\u25BE</span></button>
<button type="button" class="seekbtn" id="seekBack" title="\u540E\u900010\u79D2">\u23EA 10\u79D2</button><button type="button" class="seekbtn" id="seekFwd" title="\u5FEB\u8FDB10\u79D2">10\u79D2 \u23E9</button><span id="latbadge"><span class="latdot"></span><span id="latbadgeTxt">\u5EF6\u8FDF\u6D4B\u901F\u4E2D\u2026</span><small>\u81EA\u52A8\u76D1\u6D4B</small></span>
</div>
<div class="func-panel" id="funcPanel" aria-hidden="true"><div class="func-inner">
<div class="bar region-panel" id="lineBar" data-wave="v4-fine"><div class="line-scroll" id="lineScroll"><span class="lab">\u7EBF\u8DEF</span><span id="linenow">\u5F53\u524D\u7EBF\u8DEF\uFF1A\u6D4B\u901F\u4E2D\u2026</span></div></div>
<div class="bar" id="qBar"><span class="lab">\u753B\u8D28</span></div>
${An}
${Pn}
<div class="bar">
<a class="btn" id="kmBtn" href="#">KMPlayer \u6253\u5F00</a>
<a class="btn" id="vlcBtn" href="#">VLC \u6253\u5F00</a>
<button class="btn" id="copyBtn" type="button">\u590D\u5236\u64AD\u653E\u5730\u5740</button>
</div>
</div></div>
${e.meta&&e.meta.overview?`<p class="meta" style="line-height:1.75;font-size:14.5px;color:#dbeafe">${N(e.meta.overview)}</p>`:""}
${e.meta&&e.meta.cast&&e.meta.cast.length?`<p class="meta">\u4E3B\u6F14\uFF1A${N(e.meta.cast.join(" / "))}</p>`:""}
<p class="meta">\u64AD\u653E\u6E90\u7531\u6E90\u7AD9\u4ECE\u7535\u62A5\u5206\u7247\u62FC\u88C5\uFF1B\u7EBF\u8DEF\u81EA\u52A8\u9009\u6700\u5FEB\uFF08\u624B\u52A8\u9009\u8FC7\u5219\u6309\u4F60\u7684\uFF09\uFF0C\u5207\u7EBF\u8DEF/\u753B\u8D28\u4FDD\u6301\u8FDB\u5EA6\u3002\u500D\u901F\u3001\u753B\u4E2D\u753B\u3001\u5168\u5C4F\u5728\u64AD\u653E\u5668\u63A7\u5236\u6761\u91CC\u3002</p>
</main>
<script src="/vendor/video.min.js"></script>
<script>
var CODE=${JSON.stringify(e.code)}, LINES=${n}, AUTO_QUALITY=${JSON.stringify(e.autoQuality||"")};
var MEDIA_INFO=${JSON.stringify({sizeBytes:e.sizeBytes||0,ext:e.ext||"",codec:e.codec||"",fileName:e.fileName||""}).replace(/</g,"\\u003c")};
var lineIdx=0; try{var saved=localStorage.getItem('movie-line'); LINES.forEach(function(l,i){if(l.name===saved)lineIdx=i;});}catch(e){}
// \u753B\u8D28\u6309\u672C\u7247\u81EA\u52A8\u9009\u5F00\u64AD\uFF0C\u4E0D\u8DE8\u7247\u7EE7\u627F\u4FDD\u5B58\u503C\uFF082026-12-20 \u56DE\u5F52\uFF1AMKV \u624B\u52A8\u9009\u8FC7\u517C\u5BB9\u6863\u540E\uFF0C
// \u6B63\u5E38 MP4 \u4E5F\u8DDF\u7740\u8DF3\u517C\u5BB9\u7248\uFF09\u3002\u6B63\u5E38 MP4 \u539F\u753B\u5F00\u64AD\uFF1BMKV/HEVC \u517C\u5BB9\u6863\u5F00\u64AD\u3002\u9875\u5185\u624B\u52A8\u5207\u6362\u4ECD\u6709\u6548\u3002
var quality=AUTO_QUALITY;
var INCOMPATIBLE=AUTO_QUALITY==='1080';
var player=videojs('player',{controls:true,poster:${JSON.stringify("/backdrop/"+e.code+"?v=2")},playbackRates:[0.5,0.75,1,1.25,1.5,2],fluid:false,inactivityTimeout:4000,html5:{nativeControlsForTouch:false}});
try{player.el().querySelector('.vjs-tech').controls=false;}catch(e){} // Video.js \u63A5\u7BA1\u540E\u5173\u539F\u751F\u63A7\u4EF6\u9632\u91CD\u53E0\uFF1B\u521D\u59CB\u5316\u5931\u8D25\u65F6\u539F\u751F\u515C\u5E95\u4ECD\u53EF\u89C1\u53EF\u64AD
player.on('playing',function(){document.body.classList.add('is-playing');});
// \u5FEB\u8FDB/\u540E\u9000\u6309\u94AE+\u53CC\u51FB\u753B\u9762\u5DE6\u53F3\u5FEB\u8FDB\uFF08\u8FDB\u5EA6\u6761\u592A\u7EC6\u70B9\u4E0D\u4E2D\u65F6\u7684\u53EF\u9760\u5165\u53E3\uFF09
function seekBy(d){try{var t=Math.max(0,(player.currentTime()||0)+d);var dur=player.duration();if(dur&&isFinite(dur))t=Math.min(t,Math.max(0,dur-1));player.currentTime(t);player.play().catch(function(){});}catch(e){}}
document.getElementById('seekBack').addEventListener('click',function(){seekBy(-10);});
document.getElementById('seekFwd').addEventListener('click',function(){seekBy(10);});
var lastTapSeek=0;
document.getElementById('vwrap').addEventListener('pointerdown',function(e){
  if(e.target.closest&&e.target.closest('button,.vjs-control-bar'))return;
  var now=Date.now();
  if(now-lastTapSeek<350){var r=e.currentTarget.getBoundingClientRect();
    seekBy(e.clientX<r.left+r.width/2?-10:10);lastTapSeek=0;}
  else lastTapSeek=now;
},{passive:true});
player.on('pause',function(){document.body.classList.remove('is-playing');});
function srcUrl(){var b=LINES[lineIdx].base;return b+'/p/'+CODE+(quality?'?q='+quality:'');}
var switchingUntil=0;
// \u5207\u7EBF/\u5207\u753B\u8D28\u4FDD\u8FDB\u5EA6\uFF082026-12-20 \u7528\u6237\u62A5\u5207\u5916\u90E8\u7EBF\u8DEF\u91CD\u65B0\u64AD\u653E\uFF09\uFF1A
// \u51FA\u9519\u540E currentTime \u53EF\u80FD\u88AB\u6D4F\u89C8\u5668\u6E05\u96F6\uFF0C\u5207\u524D\u73B0\u53D6\u4F1A\u62FF\u52300\u4ECE\u5934\u64AD\u3002
// \u6301\u7EED\u8BB0\u6700\u540E\u771F\u5B9E\u8FDB\u5EA6+\u64AD\u653E\u610F\u56FE\uFF0C\u5207\u540E loadedmetadata/canplay \u53CC\u91CD seek \u56DE\u53BB\u3002
var lastPlayTime=0, intendPlaying=false;
player.on('timeupdate',function(){var t=player.currentTime()||0;if(t>0)lastPlayTime=t;});
player.on('playing',function(){intendPlaying=true;});
player.on('pause',function(){if(Date.now()>switchingUntil&&!player.ended())intendPlaying=false;});
function applySrc(keepTime){
  var cur=player.currentTime()||0;
  var t=keepTime?(cur>1?cur:lastPlayTime):0;
  var wasPlaying=!player.paused()||intendPlaying;
  if(keepTime)switchingUntil=Date.now()+8000; // \u5207\u7EBF\u91CD\u8F7D\u671F\u4E0D\u8BA1\u5361\u987F\uFF0C\u9632\u8FDE\u73AF\u8BEF\u5207
  var url=srcUrl();
  player.src({src:url,type:'video/mp4'});
  var restored=false;
  function restore(){
    if(restored)return;
    try{
      if(t>1&&Math.abs((player.currentTime()||0)-t)>1)player.currentTime(t);
      if(wasPlaying||keepTime)player.play().catch(function(){});
      if(t<=1||Math.abs((player.currentTime()||0)-t)<=2)restored=true;
    }catch(e){}
  }
  player.one('loadedmetadata',restore);
  player.one('canplay',restore);
  setTimeout(restore,4000);
  document.getElementById('kmBtn').href='intent://'+url.replace(/^https?:\\/\\//,'')+'#Intent;scheme=https;package=com.kmplayer;type=video/*;end';
  document.getElementById('vlcBtn').href='vlc://'+url;
  pingLine();
}
var pingCache={};
function setLatBadgeStatus(msg){
  var lbt=document.getElementById('latbadgeTxt');
  if(lbt)lbt.textContent=msg;
}
function pingLine(){
  var name=LINES[lineIdx].name, seq=++pingLine.seq;
  var hit=pingCache[name];
  if(hit&&Date.now()-hit.at<15000){renderLineBar();return;}
  setLatBadgeStatus(name+' \u6D4B\u901F\u4E2D\u2026'); // \u5207\u7EBF\u7ACB\u5373\u663E\u793A\u6D4B\u901F\u4E2D\uFF0C\u4E0D\u7559\u65E7\u7EBF\u5EF6\u8FDF\uFF08\u5FBD\u7AE0\u7ADE\u6001\u4FEE\u590D\uFF09
  phonePing(LINES[lineIdx],8000).then(function(ms){
    if(seq!==pingLine.seq)return;
    if(ms!=null)noteLineOk(LINES[lineIdx],ms); else noteLineFail(LINES[lineIdx]);
  });
}
pingLine.seq=0;
var lineBar=document.getElementById('lineScroll');
// \u7EBF\u8DEF\u680F\u6574\u5957\uFF08\u79FB\u690D\u6E90\u7AD9\uFF09\uFF1A\u56FD\u65D7\u56FE\u7247\u7248\uFF08emoji \u56FD\u65D7\u624B\u673A\u4E0D\u663E\u793A\uFF09+ \u56FD\u5BB6/\u57CE\u5E02/IP + \u5EF6\u8FDF\u70B9/ms \u5B9E\u6D4B
// \u5EF6\u8FDF\u70B9\uFF08\u7528\u6237\u5B9A\uFF09\uFF1A<=400 \u7EFF / 401-800 \u6A59 / 801-1500 \u7EA2\uFF08>1500 \u540C\u7EA2\uFF09/ \u7070\u672A\u6D4B\uFF1B\u8BB0\u4F4F\u9009\u62E9\u3001\u5207\u7EBF\u4FDD\u8FDB\u5EA6\u753B\u8D28\uFF08applySrc keepTime\uFF09
function escH(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function flagHtml(l){return l.cc?'<img class="flagimg" src="https://flagcdn.com/w40/'+l.cc+'.png" alt="">':'<span>\u{1F310}</span>';}
function latColor(ms){return ms==null?'#94a3b8':ms<=400?'#22c55e':ms<=800?'#f97316':'#ef4444';}
function lineMs(l){var h=pingCache[l.name];if(!h||Date.now()-h.at>600000)return null;return h.ms;} // \u4FDD\u7559\u4E0A\u6B21\u5DF2\u77E5\u5EF6\u8FDF10\u5206\u949F\uFF0C\u4E00\u8F6E\u6D4B\u4E0D\u5230\u4E0D\u7ACB\u523B\u53D8\u7070
function lineBad(l){var h=pingCache[l.name];return !!(h&&h.bad&&Date.now()-h.at<120000);}

// \u624B\u52A8\u70B9\u7EBF\u5148\u63A2\u6D3B\uFF08\u7528\u6237 2026-12-19\uFF09\uFF1A\u5931\u6548\u7EBF\uFF08\u5982 IDX \u6389\u7EBF\uFF09\u4E0D\u5207\u8FC7\u53BB\u518D\u8DF3\u56DE\u3001\u4E0D\u6253\u65AD\u64AD\u653E\uFF1B
// \u5F53\u573A\u7F6E\u7070\u6807\u300C\u5931\u6548\u300D\u5E76\u63D0\u793A\u7559\u5728\u5F53\u524D\u7EBF\u8DEF\uFF0C2 \u5206\u949F\u540E\u81EA\u52A8\u91CD\u65B0\u6D4B\uFF0C\u6062\u590D\u540E\u53EF\u70B9\uFF08IDX \u53EA\u6807\u8BB0\u4E0D\u5524\u9192\uFF09\u3002
var probingLine='', badRetestTimers={}, manualLo