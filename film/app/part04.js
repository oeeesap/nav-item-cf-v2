"),He=[],ze=new Set,Ge=!1;function et(e){let t=String(e).replace(/[^A-Za-z0-9_-]/g,"");return{jpg:C.join(H,t+".jpg"),fail:C.join(H,t+".fail")}}function pa(e){return new Promise(t=>{if(!S)return t(!1);let n=["/usr/bin/ffmpeg","/usr/local/bin/ffmpeg"].find(o=>x.existsSync(o));if(!n)return t(!1);let{jpg:a,fail:r}=et(e),s=a+".tmp.jpg",l=o=>Mn(n,["-nostdin","-loglevel","error","-ss",String(o),"-i",`${S}/p/${e}`,"-frames:v","1","-vf","scale=480:-2","-q:v","4","-y",s],{timeout:45e3},i=>{let c=!1;try{c=!i&&x.statSync(s).size>2048}catch{}if(c){try{x.renameSync(s,a),x.unlinkSync(r)}catch{}return t(!0)}try{x.unlinkSync(s)}catch{}if(o>5)return l(5);try{x.mkdirSync(H,{recursive:!0}),x.writeFileSync(r,String(Date.now()))}catch{}t(!1)});try{x.mkdirSync(H,{recursive:!0})}catch{}l(90)})}function ua(e){let{jpg:t,fail:n}=et(e);if(!(x.existsSync(t)||ze.has(e))){try{if(Date.now()-x.statSync(n).mtimeMs<864e5)return}catch{}ze.add(e),He.push(e),!Ge&&(Ge=!0,(async()=>{for(;He.length;){let a=He.shift();await pa(a).catch(()=>!1),ze.delete(a)}Ge=!1})())}}function Ie(e,t){return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${te}"><title>${U(e)} \xB7 ${z}</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}.wrap{max-width:520px;margin:0 auto;padding:calc(48px + env(safe-area-inset-top)) calc(18px + env(safe-area-inset-right)) calc(48px + env(safe-area-inset-bottom)) calc(18px + env(safe-area-inset-left))}
.brand{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:800;color:#fff}
.brand img{width:32px;height:32px;border-radius:8px}.brand small{display:block;font-size:11px;font-weight:500;color:#9db8d6;letter-spacing:.14em}
.card{margin-top:26px;padding:26px;border-radius:18px;border:1px solid rgba(140,190,255,.28);background:rgba(255,255,255,.05);backdrop-filter:blur(12px)}
input{width:100%;padding:13px 15px;border-radius:12px;border:1px solid rgba(140,190,255,.35);background:rgba(2,12,27,.55);color:#fff;font-size:16px;outline:none}
button{width:100%;margin-top:14px;padding:13px;border:0;border-radius:999px;background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;font-size:16px;font-weight:700;cursor:pointer}
small{color:#9db8d6;line-height:1.7}#out{color:#fda4af;min-height:1.4em}.card.portrait{border:2px solid #d9b45c;background:#07271b}.card.portrait .ph{height:auto;aspect-ratio:3/4}.card.portrait .ph img{width:100%;height:100%;object-fit:cover;object-position:center 22%}</style></head>
<body><div class="wrap"><div class="brand"><img src="${te}" alt=""><span>${z}<small>${Kt}</small></span></div>${t}</div></body></html>`}function fa(e,t){return Ie("\u767B\u5F55",`<div class="card"><p><small>\u6B22\u8FCE\u4F7F\u7528\uFF0C\u8BF7\u767B\u9646\u60A8\u7684\u5BC6\u7801</small></p>
<form id="f"><input type="password" name="password" placeholder="\u7AD9\u70B9\u5BC6\u7801" required autocomplete="current-password" autofocus>
<button>\u8FDB\u5165\u5F71\u89C6\u7AD9</button></form><p id="out">${U(t||"")}</p></div>
<script>const next=${JSON.stringify(e)};
f.onsubmit=async e=>{e.preventDefault();out.textContent='\u9A8C\u8BC1\u4E2D\u2026';
const r=await fetch('/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:f.password.value,next})});
const j=await r.json().catch(()=>({}));
if(r.ok&&j.ok)location.href=j.next||'/';else out.textContent=j.error||'\u5BC6\u7801\u4E0D\u5BF9';};</script>`)}var N=new Map,Ne=[],We=new Set,Te=!1,oe=!1,Q="",Ft=new Map,Ht=(e,t)=>e+t,Xe="movie:"+process.pid+":"+ae.randomBytes(4).toString("hex");async function ma(e){let t=O();if(!t)return!0;await t.query(`CREATE TABLE IF NOT EXISTS shard_locks (
    lock_key TEXT PRIMARY KEY, owner TEXT NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())`).catch(()=>{});let{rows:n}=await t.query(`INSERT INTO shard_locks (lock_key, owner, expires_at, updated_at)
     VALUES ($1,$2, now() + INTERVAL '3 minutes', now())
     ON CONFLICT (lock_key) DO UPDATE SET owner=EXCLUDED.owner,
       expires_at=EXCLUDED.expires_at, updated_at=now()
       WHERE shard_locks.expires_at < now()
     RETURNING owner`,["poster:"+e,Xe]).catch(()=>({rows:[]}));return n.length&&n[0].owner===Xe}async function ga(e){let t=O();t&&await t.query("DELETE FROM shard_locks WHERE lock_key=$1 AND owner=$2",["poster:"+e,Xe]).catch(()=>{})}async function ce(){if(oe||!O())return oe;if(S&&T("REFRESH_KEY"))return await Y().catch(()=>null),oe;try{await O().query(`CREATE TABLE IF NOT EXISTS "MoviePosterShard" (
      "key" TEXT PRIMARY KEY, "fileId" TEXT NOT NULL, "chatId" TEXT, "messageId" BIGINT,
      "backup" JSONB, "sizeBytes" BIGINT, "updatedAt" TIMESTAMPTZ DEFAULT now())`);let{rows:e}=await O().query('SELECT "key","fileId","chatId","messageId","backup","sizeBytes" FROM "MoviePosterShard"');for(let t of e)N.set(t.key,{fileId:t.fileId,chatId:t.chatId,messageId:t.messageId?Number(t.messageId):null,backup:t.backup||null,size:Number(t.sizeBytes||0)});oe=!0,Q="",console.log("poster shards loaded",N.size)}catch(e){Q=String(e.message||e).slice(0,120),console.log("poster shard table failed",Q)}return oe}function Le(e,t){if(q||!S||!T("REFRESH_KEY")||!t)return;let n=Ht(e,t);N.has(n)||We.has(n)||Date.now()-(Ft.get(n)||0)<18e5||(We.add(n),Ne.push({size:e,tmdbPath:t,key:n}),!Te&&(Te=!0,(async()=>{try{if(!await ce())return;for(;Ne.length;){let a=Ne.shift();if(We.delete(a.key),N.has(a.key))continue;let r=await O().query('SELECT "key","fileId","chatId","messageId","backup","sizeBytes" FROM "MoviePosterShard" WHERE "key"=$1',[a.key]).catch(()=>({rows:[]}));if(r.rows.length){let s=r.rows[0];N.set(a.key,{fileId:s.fileId,chatId:s.chatId,messageId:s.messageId?Number(s.messageId):null,backup:s.backup||null,size:Number(s.sizeBytes||0)});continue}if(!await ma(a.key)){console.log("\u6D77\u62A5\u5206\u7247\u8DF3\u8FC7\uFF1A\u53E6\u4E00\u7AD9\u6B63\u5728\u8865\u540C\u4E00\u5F20\uFF0C\u672C\u7AD9\u4E0D\u91CD\u590D\u8865",a.key);continue}try{let s=await fetch(S+__d("X0cOoYNkM1UEQwzl32AzVBU="),{method:"POST",headers:{"Content-Type":"application/json","x-refresh-key":T("REFRESH_KEY")},body:JSON.stringify({url:"https://image.tmdb.org/t/p/"+a.size+a.tmdbPath}),signal:AbortSignal.timeout(6e4)}),l=await s.json().catch(()=>null);if(!s.ok||!l?.ok||!l.fileId)throw new Error(l&&l.error||"poster-store "+s.status);let o={fileId:l.fileId,chatId:l.chatId||null,messageId:l.messageId||null,backup:l.backup||null,size:l.size||0};await O().query(`INSERT INTO "MoviePosterShard" ("key","fileId","chatId","messageId","backup","sizeBytes")
            VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT ("key") DO UPDATE SET
            "fileId"=EXCLUDED."fileId","chatId"=EXCLUDED."chatId","messageId"=EXCLUDED."messageId",
            "backup"=EXCLUDED."backup","sizeBytes"=EXCLUDED."sizeBytes","updatedAt"=now()`,[a.key,o.fileId,o.chatId,o.messageId,o.backup?JSON.stringify(o.backup):null,o.size]),N.set(a.key,o),Q="",console.log("poster shard stored",a.key,"total",N.size)}catch(s){Ft.set(a.key,Date.now()),Q=String(s.message||s).slice(0,160),console.log("poster shard failed",a.key,Q)}await ga(a.key),await new Promise(s=>setTimeout(s,900))}}finally{Te=!1}})().catch(()=>{Te=!1})))}function ha(){for(let e of Object.values(E.entries))!e||!e.matched||!e.meta||(e.meta.posterPath&&(Le("w500",e.meta.posterPath),Le("w780",e.meta.posterPath)),e.meta.backdropPath&&Le("w1280",e.meta.backdropPath))}async function ba(e,t){let n=Ht(e,t);N.has(n)||await ce();let a=N.get(n);if(!a||!S||!T("REFRESH_KEY"))return null;let r=new URLSearchParams({fileId:a.fileId,chatId:a.chatId||"",messageId:a.messageId?String(a.messageId):"",backup:a.backup?JSON.stringify(a.backup):""}),s=await fetch(S+__d("X0cOoYNkM1UEQwzlyn0wQ08=")+r,{headers:{"x-refresh-key":T("REFRESH_KEY")},signal:AbortSignal.timeout(3e4)}).catch(()=>null);if(!s||!s.ok)return null;let l=Buffer.from(await s.arrayBuffer());if(l.length<1024)return null;try{let o=D.cachedImagePath(V,t,e);x.mkdirSync(C.dirname(o),{recursive:!0}),x.writeFileSync(o+".tmp",l),x.renameSync(o+".tmp",o)}catch{}return l}function zt(e){let t=ee(),n=JSON.stringify(t).replace(/</g,"\\u003c");return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${te}"><title>${U(e.title)} \xB7 ${z}</title>
<link href="/vendor/video-js.min.css" rel="stylesheet">${t.map(a=>`<link rel="dns-prefetch" href="${U(a.base)}">`).join("")}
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
.chip.hostban{color:#fff;background:#dc2626;border-color:#fca5a5;font-weight:900}.hostban-msg{color:#f87171;font-weight:900}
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
${Pn}
${zn}
@media(max-width:560px){.wrap{padding:8px 0 40px}.vwrap{border-radius:0;border-left:0;border-right:0}h1,.meta,.bar,.func-head,.func-panel{margin-left:12px;margin-right:12px}}
/* \u7AD6\u5C4F\u6B63\u5E38\u64AD\u653E\u65F6\u81EA\u52A8\u9690\u85CF\u5168\u90E8\u5B57\u6837\uFF08\u7528\u6237 2026-12-19\uFF09\uFF1A\u6807\u9898/\u4FE1\u606F/\u529F\u80FD/\u5EF6\u8FDF/\u9876\u680F\u5168\u6536\uFF0C
   \u53EA\u7559\u753B\u9762\uFF1B\u6682\u505C\u81EA\u52A8\u56DE\u6765\u3002\u6A2A\u5C4F\u4E0E\u5168\u5C4F\u4E0D\u53D7\u5F71\u54CD\u3002 */
h1,.meta,.func-head,.func-panel,.topbar{transition:opacity .45s ease}
@media(orientation:portrait){
body.is-playing.allow-hide:not(.show-ui) h1,body.is-playing.allow-hide:not(.show-ui) .meta,body.is-playing.allow-hide:not(.show-ui) .func-head,body.is-playing.allow-hide:not(.show-ui) .func-panel,body.is-playing.allow-hide:not(.show-ui) .topbar{opacity:0;visibility:hidden;pointer-events:none}
}</style></head>
<body>
<header class="topbar"><a class="brand" href="/"><img src="${te}" alt=""><span>${z}</span></a>
<a href="/" style="margin-left:auto">\u{1F3AC} \u5F71\u89C6\u7AD9</a><a href="/logout">\u9000\u51FA</a></header>
<main class="wrap">
<div class="vwrap fs-fill" id="vwrap"><video id="player" class="video-js vjs-default-skin vjs-big-play-centered" controls playsinline crossorigin="anonymous" preload="auto" poster="/backdrop/${U(e.code)}?v=2">${t.length?`<source src="${U(t[0].base)}/p/${U(e.code)}${e.autoQuality?"?q="+U(e.autoQuality):""}" type="video/mp4">`:""}</video><div id="playStatus" role="status" style="display:none;position:absolute;inset:auto 12px 52px 12px;z-index:30;padding:12px 16px;border-radius:14px;background:rgba(8,26,56,.94);border:1px solid rgba(125,211,252,.7);color:#eaf2ff;font-size:15px;font-weight:700;text-align:center;line-height:1.6"></div></div>
<h1>${U(e.displayTitle||e.title)}${e.episodeLabel?" \xB7 "+U(e.episodeLabel):""}</h1>
<p class="meta">${[e.year,e.quality,e.sizeLabel,e.fileName].filter(Boolean).map(U).join(" \xB7 ")}</p>
<div class="func-head">
<button type="button" class="func-toggle" id="funcToggle" aria-expanded="false" aria-controls="funcPanel" title="\u5C55\u5F00/\u6298\u53E0\u64AD\u653E\u529F\u80FD\uFF1A\u7EBF\u8DEF\u3001\u753B\u8D28\u3001\u753B\u9762\u3001\u97F3\u753B\u3001\u5916\u90E8\u64AD\u653E\uFF1B\u64AD\u653E\u65F6\u81EA\u52A8\u9690\u85CF\uFF0C\u6682\u505C\u6216\u70B9\u6309\u753B\u9762\u663E\u793A">\u2699\uFE0F \u64AD\u653E\u529F\u80FD<span id="funcState">\u5DF2\u6298\u53E0 \xB7 \u7EBF\u8DEF/\u753B\u8D28/\u753B\u9762/\u97F3\u753B</span><span id="funcChevron">\u25BE</span></button>
<button type="button" class="seekbtn" id="seekBack" title="\u540E\u900010\u79D2">\u23EA 10\u79D2</button><button type="button" class="seekbtn" id="seekFwd" title="\u5FEB\u8FDB10\u79D2">10\u79D2 \u23E9</button><span id="latbadge"><span class="latdot"></span><span id="latbadgeTxt">\u5EF6\u8FDF\u6D4B\u901F\u4E2D\u2026</span><small>\u81EA\u52A8\u76D1\u6D4B</small></span>
</div>
<div class="func-panel" id="funcPanel" aria-hidden="true"><div class="func-inner">
<div class="bar region-panel" id="lineBar" data-wave="v4-fine"><div class="line-scroll" id="lineScroll"><span class="lab">\u7EBF\u8DEF</span><span id="linenow">\u5F53\u524D\u7EBF\u8DEF\uFF1A\u6D4B\u901F\u4E2D\u2026</span></div></div>
<div class="bar" id="qBar"><span class="lab">\u753B\u8D28</span></div>
${Vn}
${Gn}
<div class="bar">
<a class="btn" id="kmBtn" href="#">KMPlayer \u6253\u5F00</a>
<a class="btn" id="vlcBtn" href="#">VLC \u6253\u5F00</a>
<button class="btn" id="copyBtn" type="button">\u590D\u5236\u64AD\u653E\u5730\u5740</button>
</div>
</div></div>
${e.meta&&e.meta.overview?`<p class="meta" style="line-height:1.75;font-size:14.5px;color:#dbeafe">${U(e.meta.overview)}</p>`:""}
${e.meta&&e.meta.cast&&e.meta.cast.length?`<p class="meta">\u4E3B\u6F14\uFF1A${U(e.meta.cast.join(" / "))}</p>`:""}
<p class="meta">\u64AD\u653E\u6E90\u7531\u6E90\u7AD9\u4ECE\u7535\u62A5\u5206\u7247\u62FC\u88C5\uFF1B\u7EBF\u8DEF\u81EA\u52A8\u9009\u6700\u5FEB\uFF08\u624B\u52A8\u9009\u8FC7\u5219\u6309\u4F60\u7684\uFF09\uFF0C\u5207\u7EBF\u8DEF/\u753B\u8D28\u4FDD\u6301\u8FDB\u5EA6\u3002\u500D\u901F\u3001\u753B\u4E2D\u753B\u3001\u5168\u5C4F\u5728\u64AD\u653E\u5668\u63A7\u5236\u6761\u91CC\u3002</p>
</main>
<script src="/vendor/video.min.js"></script>
<script>
var CODE=${JSON.stringify(e.code)}, LINES=${n}, AUTO_QUALITY=${JSON.stringify(e.autoQuality||"")}, SOURCE_BASE=${JSON.stringify(S)};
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
function isHostLine(l){return !l||/\u672C\u673A|\u534E\u76DB\u987F\u6E90\u7AD9/.test(l.name||'');}
function showHostBan(){var ln=document.getElementById('linenow');if(ln)ln.innerHTML='<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF</span>';showLineToast('\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF');try{player.pause();}catch(e){}}
function srcUrl(){if(isHostLine(LINES[lineIdx]))return '';var l=LINES[lineIdx];
  if(l.asm&&SOURCE_BASE)return SOURCE_BASE+'/p/'+CODE+'?asmLine='+encodeURIComponent(l.asm)+(quality?'&q='+quality:'');
  return l.base+'/p/'+CODE+(quality?'?q='+quality:'');}
var switchingUntil=0;
// \u5207\u7EBF/\u5207\u753B\u8D28\u4FDD\u8FDB\u5EA6\uFF082026-12-20 \u7528\u6237\u62A5\u5207\u5916\u90E8\u7EBF\u8DEF\u91CD\u65B0\u64AD\u653E\uFF09\uFF1A
// \u51FA\u9519\u540E currentTime \u53EF\u80FD\u88AB\u6D4F\u89C8\u5668\u6E05\u96F6\uFF0C\u5207\u524D\u73B0\u53D6\u4F1A\u62FF\u52300\u4ECE\u5934\u64AD\u3002
// \u6301\u7EED\u8BB0\u6700\u540E\u771F\u5B9E\u8FDB\u5EA6+\u64AD\u653E\u610F\u56FE\uFF0C\u5207\u540E loadedmetadata/canplay \u53CC\u91CD seek \u56DE\u53BB\u3002
var lastPlayTime=0, intendPlaying=false;
player.on('timeupdate',function(){var t=player.currentTime()||0;if(t>0)lastPlayTime=t;});
player.on('playing',function(){intendPlaying=true;});
player.on('pause',function(){if(Date.now()>switchingUntil&&!player.ended())intendPlaying=false;});
function applySrc(keepTime){
  if(typeof softState!=='undefined'&&(softState==='on'||softState==='loading')){
    if(quality!==''){stopHevcSoft();} // \u5207\u517C\u5BB9/720/480\uFF1A\u505C\u8F6F\u89E3\u8D70\u6B63\u5E38\u6E90
    else{ // \u5207\u7EBF\uFF1A\u8F6F\u89E3\u5728\u65B0\u7EBF\u91CD\u542F\u4FDD\u8FDB\u5EA6\uFF0C\u4E0D\u56DE\u539F\u751F src\uFF08\u539F\u751F\u89E3\u4E0D\u4E86 HEVC\uFF09
      var _st=lastPlayTime,_u=srcUrl();
      stopHevcSoft();
      document.getElementById('kmBtn').href='intent://'+_u.replace(/^https?:\\/\\//,'')+'#Intent;scheme=https;package=com.kmplayer;type=video/*;end';
      document.getElementById('vlcBtn').href='vlc://'+_u;
      if(!tryHevcSoft('line-switch',function(){applySrc(true);},_st))applySrc(true);
      pingLine(); return;
    }
  }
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
var probingLine='', badRetestTimers={}, manualLockAt=0, lineErrorCount=0;
function showLineToast(msg){
  var t=document.getElementById('linetoast');
  if(!t){t=document.createElement('div');t.id='linetoast';t.setAttribute('role','status');document.body.appendChild(t);}
  t.textContent=msg; t.classList.add('show');
  clearTimeout(showLineToast.timer);
  showLineToast.timer=setTimeout(function(){t.classList.remove('show');},3600);
}
function lineProbeUrl(l){return {url:l.base+'/p/'+CODE+(quality?'?q='+quality:''),range:true};}
var lineFails={};
function noteLineOk(l,ms){lineFails[l.name]=0;var old=pingCache[l.name];
  pingCache[l.name]={ms:(ms!=null?ms:(old?old.ms:null)),at:Date.now()};renderLineBar();}
function noteLineFail(l){ // \u5BBD\u5BB9\u5224\u5B9A\uFF082026-12-19 IDX\u8BEF\u5224\uFF09\uFF1A\u4E00\u6B21\u5931\u8D25\u4E0D\u6807\u5931\u6548\u3001\u4E0D\u6E05\u5EF6\u8FDF\uFF0C\u8FDE\u7EED3\u6B21\u624D\u6807
  lineFails[l.name]=(lineFails[l.name]||0)+1;
  if(lineFails[l.name]>=3){markLineBad(l);return;}
  var old=pingCache[l.name];
  if(old&&old.ms!=null)pingCache[l.name]={ms:old.ms,at:Date.now()};
  renderLineBar();}
function phonePingOnce(l,timeoutMs){
  return new Promise(function(resolve){
    var t0=performance.now(),done=false;
    var ctl=(typeof AbortController!=='undefined')?new AbortController():null;
    var timer=setTimeout(function(){finish(null);if(ctl)try{ctl.abort();}catch(e){}},timeoutMs||4000);
    function finish(ms){if(done)return;done=true;clearTimeout(timer);resolve(ms);}
    try{var opt={cache:'no-store',mode:'no-cors'};if(ctl)opt.signal=ctl.signal;
      fetch(l.base+'/ping?r='+Date.now()+'-'+Math.random(),opt).then(function(){finish(Math.round(performance.now()-t0));})
      .catch(function(){finish(null);});
    }catch(e){finish(null);}
  });}
function phonePing(l,timeoutMs){ // \u7CBE\u51C6\u5EF6\u8FDF\uFF1A\u9884\u70ED\u5EFA\u8FDE\uFF08TLS/DNS\u4E0D\u8BA1\uFF0C\u6162\u7EBF\u51B7\u542F\u52A8\u7ED9\u8DB38\u79D2\uFF09\u540E\u8FDE\u6D4B2\u6B21\u53D6\u8F83\u5C0F\u503C
  var warmTimeout=Math.max(timeoutMs||8000,8000);
  return phonePingOnce(l,warmTimeout).then(function(warm){
    if(warm==null)return phonePingOnce(l,warmTimeout).then(function(w2){return w2==null?null:phonePingSamples(l);});
    return phonePingSamples(l);
  });
}
function phonePingSamples(l){
  var samples=[];
  function next(n){
    if(n>=2)return samples.length?Math.min.apply(null,samples):null;
    return phonePingOnce(l,6000).then(function(ms){
      if(ms!=null)samples.push(ms);
      return new Promise(function(res){setTimeout(res,60);}).then(function(){return next(n+1);});
    });
  }
  return next(0);
}
function serverProbe(l,path,timeoutMs){ // \u771F\u5B9E\u8DEF\u5F84\u63A2\u6D3B\u8D70\u672C\u7AD9\u670D\u52A1\u7AEF\uFF08\u65E0CORS\u95EE\u9898\uFF0C\u80FD\u770B\u72B6\u6001\u7801\u5206\u8FA8503\u7F51\u5173\u9875\uFF09
  return new Promise(function(resolve){
    var t0=performance.now(),done=false;
    var ctl=(typeof AbortController!=='undefined')?new AbortController():null;
    var timer=setTimeout(function(){finish(false);if(ctl)try{ctl.abort();}catch(e){}},timeoutMs||6000);
    function finish(ok){if(done)return;done=true;clearTimeout(timer);
      resolve({ok:ok,ms:ok?Math.round(performance.now()-t0):null});}
    try{var opt={cache:'no-store'};if(ctl)opt.signal=ctl.signal;
      fetch('/api/line-probe?name='+encodeURIComponent(l.name)+'&path='+encodeURIComponent(path),opt)
      .then(function(r){return r.json();}).then(function(j){finish(!!(j&&j.ok));})
      .catch(function(){finish(false);});
    }catch(e){finish(false);}
  });}
function probeLineOnce(l,timeoutMs){
  var p=lineProbeUrl(l);
  return serverProbe(l,p.url.slice(l.base.length),timeoutMs||6000);
}
function probeLineRetry(l){ // \u63A2\u6D3B\u5931\u8D25\u5148\u91CD\u8BD5\u4E00\u6B21\uFF0C\u8FDE\u7EED\u4E24\u6B21\u5931\u8D25\u624D\u7B97\u5931\u6548
  return probeLineOnce(l,6000).then(function(r){
    if(r.ok)return r;
    return new Promise(function(res){setTimeout(res,800);}).then(function(){return probeLineOnce(l,6000);});
  });}
function markLineBad(l){
  var old=pingCache[l.name];
  pingCache[l.name]={ms:(old?old.ms:null),bad:true,at:Date.now()};
  scheduleBadRetest(l); renderLineBar();
}
function scheduleBadRetest(l){
  if(!l||badRetestTimers[l.name])return;
  badRetestTimers[l.name]=setTimeout(function(){
    delete badRetestTimers[l.name];
    if(document.hidden){scheduleBadRetest(l);return;}
    probeLineRetry(l).then(function(r){
      if(r.ok){noteLineOk(l,null);showLineToast(l.name+'\u5DF2\u6062\u590D\uFF0C\u53EF\u5207\u6362');}
      else markLineBad(l);
    });
  },120000);
}
function manualSwitchLine(i,doSwitch){
  var l=LINES[i]; if(isHostLine(l)){showHostBan();return;} if(i===lineIdx)return;
  // \u7528\u6237\u624B\u52A8\u9009\u7EBF\u4F18\u5148\uFF082026-12-19\uFF09\uFF1A\u7ACB\u5373\u5207\u6362\u5E76\u9501\u5B9A\uFF0C\u63A2\u6D3B\u53EA\u505A\u540E\u53F0\u63D0\u793A\uFF0C
  // \u4E0D\u963B\u585E\u3001\u4E0D\u8DF3\u56DE\u3001\u4E0D\u88AB\u81EA\u52A8\u9009\u7EBF/\u5361\u987F\u81EA\u6551\u62A2\u8D70\uFF08\u771F\u5931\u8D25\u591A\u6B21\u624D\u81EA\u6551\uFF09\u3002
  manualLine=true; manualLockAt=Date.now(); lastSwitchAt=Date.now();
  stallCount=0; lineErrorCount=0; triedLines={};
  try{localStorage.setItem('movie-line',l.name);localStorage.setItem('movie-line-manual','1');}catch(e){}
  doSwitch(i,l); renderLineBar();
  showLineToast('\u5DF2\u5207\u6362\u5230 '+l.name);
  probeLineRetry(l).then(function(r){
    if(r.ok){noteLineOk(l,null);return;}
    return phonePing(l,8000).then(function(ms){
      if(ms!=null)noteLineOk(l,ms);
      else showLineToast(l.name+' \u63A2\u6D3B\u672A\u901A\u8FC7\uFF0C\u5DF2\u6309\u4F60\u7684\u9009\u62E9\u4FDD\u7559');
    });
  });
}

function lineLabel(l){return [l.country,l.city].filter(Boolean).join(' \xB7 ')+(l.country||l.city?' \xB7 ':'')+l.name+(l.ip?' \xB7 '+l.ip:'');}
var renderLineBarTimer=null;
function renderLineBar(){
  if(renderLineBarTimer)return;
  renderLineBarTimer=setTimeout(function(){renderLineBarTimer=null;renderLineBarNow();},250);
}
function renderLineBarNow(){
  var keepScroll=lineBar.scrollLeft;
  var _oldChips=lineBar.querySelectorAll('.chip:not(.hostban)');
  LINES.forEach(function(l,i){
    var ms=lineMs(l), col=latColor(ms);
    var b=_oldChips[i]||document.createElement('button');b.className='chip'+(i===lineIdx?' on':'')+(lineBad(l)?' bad':'')+(probingLine===l.name?' probing':'');
    b.setAttribute('aria-pressed',i===lineIdx?'true':'false');
    b.title=lineLabel(l)+(l.note?'\uFF08'+l.note+'\uFF09':'');
    b.innerHTML=(i===lineIdx?'\u2713 ':'')+flagHtml(l)+escH(l.name)
      +'<span class="latdot" style="background:'+col+';box-shadow:0 0 8px '+col+'"></span>'
      +'<span class="latms">'+(probingLine===l.name?'\u63A2\u6D3B\u4E2D\u2026':lineBad(l)?'\u5931\u6548':ms==null?'-- ms':ms+' ms')+'</span>';
    b.onclick=function(){ manualSwitchLine(i,function(idx,line){ lineIdx=idx;
      try{localStorage.setItem('movie-line',line.name);localStorage.setItem('movie-line-manual','1');}catch(e){}
      renderLineBar(); applySrc(true); }); };
    lineBar.appendChild(b);
  });
  var _ban=lineBar.querySelector('.chip.hostban')||document.createElement('button');
  _ban.className='chip hostban';_ban.type='button';_ban.textContent='\u4E3B\u673A\u64AD\u653E';
  _ban.onclick=function(){showHostBan();};lineBar.appendChild(_ban);
  lineBar.scrollLeft=keepScroll;
  var ln=document.getElementById('linenow'), cur=LINES[lineIdx];
  if(!cur){if(ln)ln.innerHTML='<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF\uFF08\u65E0\u5916\u90E8\u7EBF\u8DEF\uFF09</span>';return;}
  var cms=lineMs(cur), ccol=latColor(cms);
  if(ln)ln.innerHTML='\u5F53\u524D\u7EBF\u8DEF\uFF1A'+flagHtml(cur)+escH(lineLabel(cur))
    +' <span class="latdot" style="background:'+ccol+';box-shadow:0 0 8px '+ccol+'"></span> '
    +(cms==null?'\u6D4B\u901F\u4E2D\u2026':cms+' ms');
  var lb=document.getElementById('latbadge'), lbt=document.getElementById('latbadgeTxt');
  if(lb&&lbt){lbt.textContent=cur.name+' '+(cms==null?'\u6D4B\u901F\u4E2D\u2026':cms+' ms');
    var ld=lb.querySelector('.latdot'); if(ld){ld.style.background=ccol;ld.style.boxShadow='0 0 0 2px #0a1f44,0 0 16px '+ccol;}}
}
renderLineBar();
// \u56FD\u5BB6/\u57CE\u5E02/IP \u540E\u53F0\u8865\u9F50\uFF08\u4E0D\u6321\u64AD\u653E\uFF09\uFF1A\u670D\u52A1\u7AEF\u57DF\u540D\u2192IP\u2192\u771F\u5B9E\u5730\u7406\uFF0C\u56DE\u6765\u5237\u65B0\u56FD\u65D7\u680F
fetch('/api/line-geo',{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
  if(!j||!j.lines)return;
  j.lines.forEach(function(g){LINES.forEach(function(l){if(l.name===g.name){
    if(g.ip)l.ip=g.ip; if(g.cc&&!l.cc)l.cc=g.cc;
    if(g.country&&!l.country)l.country=g.country; if(g.city&&!l.city)l.city=g.city;
    if(g.note&&!l.note)l.note=g.note; }});});
  renderLineBar();
}).catch(function(){});
var lineScores={}, triedLines={}, lastSwitchAt=0;
function prewarmLine(i){ // \u5207\u7EBF\u9884\u70ED\uFF1A\u63D0\u524D\u5EFA\u8FDE\u4E0B\u4E00\u6761\u5019\u9009\u7EBF
  if(i<0||!LINES[i])return;
  try{fetch(LINES[i].base+'/ping',{cache:'no-store',mode:'no-cors'}).catch(function(){});}catch(e){}
}
function switchLine(i,msg,force){
  if(i<0||i===lineIdx||i>=LINES.length)return false;
  if(manualLine)return false; // \u624B\u52A8\u7EDD\u5BF9\u9501\u5B9A\uFF1A\u81EA\u52A8\u903B\u8F91\u6C38\u4E0D\u8986\u76D6\uFF0C\u53EA\u6709\u7528\u6237\u518D\u70B9\u624D\u6362
  triedLines[lineIdx]=true; lineIdx=i; lastSwitchAt=Date.now();
  renderLineBar();
  setLatBadgeStatus(msg+' '+LINES[i].name+'\uFF08\u8FDB\u5EA6\u4FDD\u7559\uFF09');
  prewarmLine(bestUntriedLine());
  applySrc(true); return true;
}
var lineCapLevel={};
fetch('/api/line-traffic',{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
  (j&&j.lineStatus||[]).forEach(function(l){lineCapLevel[l.name]=l;});
  var cur=lineCapLevel[LINES[lineIdx]&&LINES[lineIdx].name];
  if(cur&&cur.level==='over')showLineToast(LINES[lineIdx].name+' \u4ECA\u65E5\u6D41\u91CF\u5DF2\u8FBE\u4E0A\u9650 '+cur.dailyPct+'%\uFF0C\u81EA\u52A8\u9009\u7EBF\u5C06\u907F\u5F00'+(manualLine?'\uFF08\u624B\u52A8\u9501\u5B9A\uFF0C\u6309\u4F60\u7684\u9009\u62E9\u7EE7\u7EED\uFF09':''));
  else if(cur&&cur.level==='warn')showLineToast(LINES[lineIdx].name+' \u4ECA\u65E5\u6D41\u91CF\u5DF2\u7528 '+cur.dailyPct+'%\uFF0C\u63A5\u8FD1\u4E0A\u9650');
  // \u6D41\u91CF\u4E0A\u9650\u53EA\u5F71\u54CD\u81EA\u52A8\u9009\u7EBF\u5019\u9009\uFF0C\u4E0D\u6253\u65AD\u6B63\u5728\u64AD\u7684\u5F53\u524D\u7EBF\uFF08\u9632\u5F00\u64AD\u5373\u88AB\u5207\u8D70\u7684\u4E0D\u7A33\u5B9A\uFF09
}).catch(function(){});
function lineOverCap(i){var l=lineCapLevel[LINES[i]&&LINES[i].name];return !!(l&&l.level==='over');}
function bestUntriedLine(){
  var cand=[];
  for(var i=0;i<LINES.length;i++){
    if(i===lineIdx||triedLines[i]||lineBad(LINES[i])||lineOverCap(i))continue;
    var ms=lineScores[i];
    if(ms==null&&pingCache[LINES[i].name])ms=pingCache[LINES[i].name].ms;
    cand.push({i:i,ms:(ms==null?9000+((i-lineIdx+LINES.length)%LINES.length):ms)});
  }
  cand.sort(function(a,b){return a.ms-b.ms;});
  return cand.length?cand[0].i:-1;
}
try{ ${Hn} }catch(e){ if(window.console)console.error('fullscreen extras failed',e); } // \u5168\u5C4F\u589E\u5F3A\u5931\u8D25\u4E0D\u80FD\u62D6\u6B7B\u64AD\u653E\u5668\u672C\u4F53
try{ ${Wn} }catch(e){ if(window.console)console.error('effects extras failed',e); } // \u97F3\u753B\u6548\u679C\u5931\u8D25\u4E0D\u80FD\u62D6\u6B7B\u64AD\u653E\u5668\u672C\u4F53
// \u5361\u987F\u81EA\u6551\uFF1A\u5148\u81EA\u52A8\u5207\u5230\u6D4B\u901F\u6700\u5FEB\u7684\u672A\u8BD5\u7EBF\u8DEF\u4FDD\u8FDB\u5EA6\uFF0C\u518D\u91CD\u8FDE\uFF0C\u6700\u540E\u624D\u964D\u753B\u8D28\uFF08\u4E0D\u64C5\u81EA\u964D\u5230720\u4EE5\u4E0B\uFF09
var stallCount=0,lastStallAt=0;
player.on('waiting',function(){
  if(typeof softState!=='undefined'&&(softState==='on'||softState==='loading'))return; // \u8F6F\u89E3\u8F6C\u7801\u7F13\u51B2\u4E0D\u7B97\u7EBF\u8DEF\u5361\u987F
  var now=Date.now();
  if(now<switchingUntil||now-lastStallAt<8000)return;
  var vv=player.el().querySelector('video');
  if(vv&&vv.readyState>=3)return; // \u8FD8\u80FD\u64AD\u7684 waiting \u662F\u5047\u5361\u987F\uFF0C\u4E0D\u8BA1\u6570
  lastStallAt=now; stallCount++;
  // \u8FDF\u6EDE\uFF082026-12-20 \u4E0D\u7A33\u5B9A\u56DE\u5F52\uFF09\uFF1A\u5207\u7EBF\u51B7\u5374 30 \u79D2\u3001\u5361\u987F 3 \u6B21\u624D\u5207\uFF0C\u9632\u6765\u56DE\u8DF3
  if(stallCount===3){
    if(now-lastSwitchAt>30000&&switchLine(bestUntriedLine(),'\u7F13\u51B2\u6162\uFF0C\u81EA\u52A8\u5207\u5230'))return;
    setLatBadgeStatus('\u7F13\u51B2\u6162\uFF0C\u81EA\u52A8\u91CD\u8FDE\u7EBF\u8DEF\u2026');applySrc(true);return;
  }
  if(manualLine&&stallCount>=10){showLineToast('\u5F53\u524D\u7EBF\u8DEF\u8F83\u6162\uFF0C\u5DF2\u6309\u4F60\u7684\u9009\u62E9\u9501\u5B9A\u4E0D\u81EA\u52A8\u5207\u6362');stallCount=0;return;}
  if(stallCount>=9&&now-lastSwitchAt>60000){
    var order=['','1080','720'],idx=order.indexOf(quality);
    // \u53EA\u964D\u5230\u5DF2\u751F\u6210\u53EF\u64AD\u6863\uFF0C\u672A\u751F\u6210\u6863\u7EDD\u4E0D\u81EA\u52A8\u5207\uFF08\u8F6C\u7801\u6682\u505C\u65F6\u5207\u8FC7\u53BB\u53EA\u4F1A404\u95EA\u8DF3\uFF09
    while(idx>=0&&idx<order.length-1&&!variantDone(order[idx+1]))idx++;
    if(idx>=0&&idx<order.length-1){quality=order[idx+1];stallCount=0;
      markQualityChips();
      setLatBadgeStatus('\u7F51\u7EDC\u6162\uFF0C\u81EA\u52A8\u5207\u5230'+({'1080':'\u517C\u5BB9\u6863','720':'720p'})[quality]+'\u4FDD\u6D41\u7545');
      applySrc(true);}
  }
});
var stallResetTimer=null;
player.on('playing',function(){if(stallResetTimer)return;stallResetTimer=setTimeout(function(){stallResetTimer=null;stallCount=0;},8000);});
var qBar=document.getElementById('qBar');
// \u753B\u8D28\u6863\u4F4D\u53EF\u7528\u6027\uFF082026-12-20 480\u95EA\u8DF3\u4FEE\u590D\uFF09\uFF1A\u8F6C\u7801\u6682\u505C/\u672A\u751F\u6210\u6863\u5207\u8FC7\u53BB /p/?q= \u56DE404\uFF0C
// \u65E7\u7248\u5F53\u7EBF\u8DEF\u51FA\u9519\u8FDE\u73AF\u91CD\u8FDE\u95EA\u8DF3\u3002\u672A\u751F\u6210\u6863\u7981\u7528\u6807\u6CE8\u3001\u70B9\u4E86\u53EA\u63D0\u793A\u4E0D\u5207\u6E90\uFF1B
// \u5DF2\u751F\u6210\u6863\u6B63\u5E38\u5207\u6362\u4FDD\u8FDB\u5EA6\uFF1B\u51FA\u9519\u515C\u5E95\u81EA\u52A8\u56DE\u539F\u753B\u3002
var variantState={}, variantKnown=false;
function variantDone(q){return q===''||(variantState[q]&&variantState[q].status==='done');}
function variantLabel(q){
  var n={'1080':'\u517C\u5BB9\u6863','720':'720p','480':'480p'}[q]||q;
  var v=variantState[q];
  if(!variantKnown)return n;
  if(!v)return n+'\uFF08\u672A\u751F\u6210\uFF09';
  if(v.status==='done')return n;
  if(v.status==='skipped')return q==='1080'?n+'\uFF08\u539F\u753B\u5DF2\u517C\u5BB9\uFF09':n+'\uFF08\u539F\u753B\u66F4\u4F4E\uFF09';
  if(v.status==='running')return n+' \u751F\u6210\u4E2D '+Math.round(v.progress||0)+'%';
  return n+'\uFF08\u672A\u751F\u6210\uFF09';
}
function refreshQualityChips(){
  qBar.querySelectorAll('.chip').forEach(function(c){
    if(c.id==='hevcSoftBtn')return;
    var q=c.dataset.q||'';
    c.textContent=q?variantLabel(q):'\u539F\u753B';
    var bad=q&&variantKnown&&!variantDone(q);
    c.classList.toggle('qbad',!!bad);
    c.setAttribute('aria-disabled',bad?'true':'false');
    c.title=bad?variantLabel(q)+'\uFF0C\u6682\u4E0D\u53EF\u64AD\uFF0C\u7EE7\u7EED\u64AD\u539F\u753B':'';
  });
  markQualityChips();
}
function loadVariants(cb){
  fetch('/api/variants/'+encodeURIComponent(CODE),{cache:'no-store'})
    .then(function(r){return r.json();})
    .then(function(j){
      variantState={};
      (j&&j.variants||[]).forEach(function(v){variantState[String(v.quality)]=v;});
      variantKnown=true; refreshQualityChips();
      if(cb)cb(j);
    }).catch(function(){ if(cb)cb(null); });
}
[['','\u539F\u753B'],['1080','\u517C\u5BB9\u6863'],['720','720p'],['480','480p']].forEach(function(pair){
  var b=document.createElement('button');b.className='chip'+(pair[0]===quality?' on':'');b.textContent=pair[1];b.dataset.q=pair[0];
  b.onclick=function(){
    if(pair[0]===quality)return;
    if(pair[0]&&variantKnown&&!variantDone(pair[0])){
      showLineToast(variantLabel(pair[0])+'\uFF0C\u6682\u4E0D\u53EF\u64AD\uFF0C\u7EE7\u7EED\u64AD'+(quality?variantLabel(quality):'\u539F\u753B'));
      refreshQualityChips(); return; // \u4E0D\u5207\u6E90\u3001\u4E0D\u95EA\u8DF3\u3001\u4E0D\u62A5\u9519\u5FAA\u73AF
    }
    quality=pair[0]; try{localStorage.setItem('movie-quality',quality);}catch(e){}
    markQualityChips();
    if(quality!=='1080')setPlayStatus(''); // \u539F\u753B/\u5176\u4ED6\u6863\u64AD\u653E\u65F6\u4E0D\u76D6\u517C\u5BB9\u7248\u6A2A\u5E45
    if(quality==='1080'){try{player.muted(false);if(player.volume()===0)player.volume(1);}catch(e){}} // \u517C\u5BB9\u6863 AAC \u53CC\u58F0\u9053\uFF0C\u9632\u8BEF\u9759\u97F3
    applySrc(true); };
  qBar.appendChild(b);
});
var softBtn=document.createElement('button');
softBtn.className='chip'; softBtn.id='hevcSoftBtn'; softBtn.dataset.q='soft';
softBtn.textContent='HEVC\u8F6F\u89E3\u539F\u753B';
softBtn.title='HEVC \u539F\u753B\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\u65F6\u61D2\u52A0\u8F7D hevc.js \u8F6F\u89E3\uFF08\u539F\u753B\u753B\u8D28\uFF0C\u6B63\u5E38 H.264 \u4E0D\u52A0\u8F7D\uFF09';
softBtn.onclick=function(){
  if(softState==='on'||softState==='loading'){showLineToast('HEVC \u8F6F\u89E3\u5DF2\u542F\u7528');return;}
  softState='off'; quality=''; markQualityChips(); setPlayStatus('');
  if(/h264|avc/i.test(MEDIA_INFO.codec||'')){showLineToast('\u8FD9\u96C6\u662F H.264 \u539F\u753B\uFF0C\u4E0D\u7528\u8F6F\u89E3');return;}
  if(!tryHevcSoft('manual',function(e){showLineToast(e&&/\u975E HEVC/.test(e.message||'')?'\u8FD9\u96C6\u4E0D\u662F HEVC\uFF0C\u539F\u753B\u7EE7\u7EED\u64AD':'\u8F6F\u89E3\u4E0D\u53EF\u7528\uFF08\u7EBF\u8DEF\u4E0D\u652F\u6301 Range\uFF09\uFF0C\u7EE7\u7EED\u539F\u753B');applySrc(true);}))
    showLineToast('\u6B64\u6D4F