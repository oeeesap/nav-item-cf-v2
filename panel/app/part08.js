t.headersSent?t.end():t.status(502).send("\u7EBF\u8DEF\u6682\u65F6\u8FDE\u4E0D\u4E0A\u6E90\u7AD9\uFF0C\u8BF7\u6362\u4E00\u6761\u7EBF\u8DEF")}),e.pipe(u)});de.use((e,t,a)=>{let r=Ds(e);if(r==="127.0.0.1"||r==="localhost"||r==="::1")return a();let o=$b({via:e.query?.via,viaHost:e.headers["x-tgfs-via-host"],forwardedHost:String(e.headers["x-forwarded-host"]||"").split(",")[0],host:r,referer:e.headers.referer||e.headers.referrer},{custom:Gn(),builtin:ml}),c=0,u=!1,p=(S,N)=>{try{S&&(c+=Buffer.isBuffer(S)?S.length:Buffer.byteLength(String(S),typeof N=="string"?N:"utf8"))}catch{}},f=t.write.bind(t),w=t.end.bind(t);t.write=(S,N,T)=>(p(S,N),f(S,N,T)),t.end=(S,N,T)=>(S&&typeof S!="function"&&p(S,N),w(S,N,T));let k=()=>{if(u)return;u=!0;let S=Number(e.headers["content-length"])||0;try{Mt.record(o,S,c)}catch{}};t.on("finish",k),t.on("close",k),a()});var by=require("zlib");de.use((e,t,a)=>{if(!(e.method==="GET"&&/^(\/s\/|\/tv$|\/cinema$|\/$|\/login|\/setup|\/unlock|\/panel$|\/api\/offline$|\/api\/files$|\/health$)/.test(e.path))||!/gzip/.test(String(e.headers["accept-encoding"]||"")))return a();let o=[],c=t.write.bind(t),u=t.end.bind(t);t.write=(p,f,w)=>(p&&o.push(Buffer.isBuffer(p)?p:Buffer.from(String(p),typeof f=="string"?f:"utf8")),typeof f=="function"&&f(),w&&w(),!0),t.end=(p,f,w)=>{p&&typeof p!="function"&&o.push(Buffer.isBuffer(p)?p:Buffer.from(String(p),typeof f=="string"?f:"utf8"));let k=Buffer.concat(o),S=String(t.getHeader("Content-Type")||"");if(k.length>1024&&/(text\/html|application\/json)/.test(S)&&!t.getHeader("Content-Encoding")){let N=by.gzipSync(k,{level:6});return t.removeHeader("Content-Length"),t.setHeader("Content-Encoding","gzip"),t.setHeader("Vary","Accept-Encoding"),u(N,typeof p=="function"?p:w)}return u(k.length?k:void 0,typeof p=="function"?p:w)},a()});var yy=il.json({limit:"2mb"});de.use((e,t,a)=>[__d("X0cOoYNhLEofRxrlz3sxVhxDCq0="),__d("X0cOoYN3OgsYUgq4g3c0Ux5N")].includes(e.path)?a():yy(e,t,a));var ky=vr({storage:vr.memoryStorage(),limits:{fileSize:256*1024*1024}}),vy=vr({storage:vr.memoryStorage(),limits:{fileSize:(Wd+1)*1024*1024}}),ol="tgfs_auth",Wm=720*3600*1e3;function Sy(e){let t=It.createHmac("sha256",ya()).update("tgfs:"+e).digest("hex");return e+"."+t}function Qn(e){if(!On())return!1;if(e.headers["x-admin-password"]&&ao(e.headers["x-admin-password"]))return!0;let t=String(e.headers.cookie||"").split(";").map(p=>p.trim()).find(p=>p.startsWith(ol+"="));if(!t)return!1;let[a,r]=decodeURIComponent(t.slice(ol.length+1)).split(".");if(!a||!r||Number(a)<Date.now())return!1;let o=It.createHmac("sha256",ya()).update("tgfs:"+a).digest("hex"),c=Buffer.from(r),u=Buffer.from(o);return c.length===u.length&&It.timingSafeEqual(c,u)}function Ah(e,t){let a=Date.now()+Wm,r=e.headers["x-forwarded-proto"]==="https"||e.headers.host&&!e.headers.host.includes("localhost");t.setHeader("Set-Cookie",`${ol}=${encodeURIComponent(Sy(a))}; Path=/; Max-Age=${Wm/1e3}; HttpOnly; SameSite=Lax${r?"; Secure":""}`)}var Xn=e=>typeof e=="string"&&e.startsWith("/")&&!e.startsWith("//")&&!e.startsWith("/login")&&!e.startsWith(__d("X1MQpMN3Nw=="))&&!(zd&&e==="/")?e:ay,bn=()=>ot.isPanelHash(Da),Er=e=>!!e.headers["x-admin-password"]&&ao(e.headers["x-admin-password"])||ot.isUnlocked(e.headers.cookie,Da,ya());function Ch(e,t){if(!bn())return;let a=Date.now()+ot.UNLOCK_TTL_MS,r=e.headers["x-forwarded-proto"]==="https"||e.headers.host&&!e.headers.host.includes("localhost");t.append("Set-Cookie",`${ot.UNLOCK_COOKIE}=${encodeURIComponent(ot.unlockToken(Da,ya(),a))}; Path=/; Max-Age=${ot.UNLOCK_TTL_MS/1e3}; HttpOnly; SameSite=Lax${r?"; Secure":""}`)}function qs(e,t,a){if(!On())return t.redirect(__d("X1UbvNlk"));let r=ot.decideAccess({authed:Qn(e),panelSet:bn(),unlocked:Er(e)});if(r==="ok")return a();let o=encodeURIComponent(e.originalUrl||"/");return t.redirect(r==="unlock"?__d("X1MQpMN3NxkeQwa8kQ==")+o:"/login?next="+o)}function ft(e,t,a){let r=ot.decideAccess({authed:Qn(e),panelSet:bn(),unlocked:Er(e)});return r==="ok"?a():r==="unlock"?t.status(401).json({error:"\u9762\u677F\u5DF2\u9501\u5B9A\uFF1A\u6253\u5F00\u9996\u9875\u8F93\u5165\u7B2C\u4E8C\u5C42\u5BC6\u7801\u89E3\u9501\u540E\u518D\u8BD5",needUnlock:!0}):t.status(401).json({error:"\u9700\u8981\u5148\u767B\u5F55\uFF1A\u6253\u5F00\u9996\u9875\u8F93\u5165\u7BA1\u7406\u5BC6\u7801\u540E\u518D\u4E0A\u4F20"})}var Io=new Map;function ao(e){return!!e&&ot.verifyAdminPassword(String(e),bt)}var no=fd(),Zr=(e,t)=>`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#050f1d"><meta name="color-scheme" content="dark"><link rel="icon" type="image/webp" href="${no}"><title>${be(e==="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"?e:e+" \xB7 \u6781\u901F\u5F71\u97F3\u4E2D\u5FC3")}</title>
<style>*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;background:#050f1d;color-scheme:dark}
body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;line-height:1.55;min-height:100vh;background-color:#050f1d;background:radial-gradient(900px 520px at 85% -10%,rgba(29,78,137,.85),transparent 60%),radial-gradient(700px 480px at -10% 30%,rgba(14,116,144,.35),transparent 55%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
/* \u9762\u677F\u5168\u5BBD\u8D34\u8FB9\uFF08\u7528\u62372026-12-23\u5B9A\uFF09\uFF1A\u624B\u673A\u5DE6\u53F3\u5EF6\u4F38\u5230\u5934\u53EA\u75599px\u9632\u8D34\u5B57\uFF0C\u5BBD\u5C4F>1100\u96501080\u5C45\u4E2D\u9632\u592A\u6563 */
.wrap{width:100%;max-width:none;margin:0 auto;padding:12px 9px 44px}
@media(min-width:1101px){.wrap{max-width:1080px;padding:18px 14px 48px}}
/* \u624B\u673A\u4E0B\u6ED1\u5230\u5E95\u4FEE\u590D\uFF082026-12-24 \u7528\u6237\u62A5\u521A\u5F00\u59CB\u6ED1\u4E0D\u5230\u5E95\uFF09\uFF1A\u961F\u5217\u51E0\u767E\u884C\u65F6\u6BCF\u884C\u95EA\u70C1\u52A8\u753B+\u6BDB\u73BB\u7483\u628A\u5B89\u5353\u6EDA\u52A8\u62D6\u6B7B\u3002
   \u6A2A\u5411\u6EA2\u51FA\u9501\u6B7B\u3001\u79BB\u5C4F\u884C\u8DF3\u8FC7\u6E32\u67D3\u3001\u624B\u673A\u5173\u6BDB\u73BB\u7483\u4E0E\u6392\u961F/\u5931\u8D25\u95EA\u70C1\uFF08\u989C\u8272\u4FDD\u7559\uFF09\u3001\u5E95\u90E8\u7559\u5B89\u5168\u533A */
/* 2026-12-24 \u6ED1\u4E0D\u52A8\u4FEE\u590D\uFF1Ahtml+body \u53CC overflow-x:hidden \u5728\u5B89\u5353\u4E0A\u9020\u6EDA\u52A8\u5BB9\u5668\u9501\u6B7B\u539F\u751F\u6EDA\u52A8\uFF1B
   \u6539 overflow-x:clip\uFF08\u4E0D\u9020\u6EDA\u52A8\u5BB9\u5668\uFF09\u53EA\u6302 body\uFF0Coverscroll \u653E\u5F00\u539F\u751F\uFF08\u6DF1\u8272\u5E95\u9632\u9732\u767D\uFF09 */
/* 2026-12-25 \u7535\u62A5\u5185\u7F6E\u6D4F\u89C8\u5668\u76F4\u63A5\u6ED1\u4E0D\u52A8\uFF1Ahtml{overflow-y:auto} \u5728\u5B89\u5353 WebView \u9020\u5D4C\u5957\u6EDA\u52A8\u5BB9\u5668\uFF0C
   body touch-action:pan-y \u53C8\u9650\u5236\u624B\u52BF\u65B9\u5411\uFF0C\u5408\u8D77\u6765\u9501\u6B7B\u539F\u751F\u7EB5\u6ED1\u3002\u53EA\u7559 body overflow-x:clip \u9632\u6A2A\u6EA2\uFF0C
   \u7EB5\u6ED1\u5B8C\u5168\u4EA4\u539F\u751F\uFF08touch-action pan-x pan-y=\u4E0D\u9650\u5236\uFF09\uFF0Coverscroll \u653E\u5F00 */
html,body{height:auto}
body{overflow-x:clip;max-width:100%;background-color:#050f1d;touch-action:pan-x pan-y;overscroll-behavior-y:auto}
/* 2026-12-24 \u767D\u5C4F\u4FEE\u590D\uFF1Acontent-visibility \u5728\u5B89\u5353\u4E0A\u6EDA\u52A8\u65F6\u6574\u5C4F\u9732\u767D\uFF0C\u5DF2\u64A4\uFF1B\u6539\u9760\u9650\u91CF\u6E32\u67D3\uFF08\u6392\u961F\u514880\u6761\uFF09+\u6DF1\u8272\u5E95 */
.page-end{text-align:center;color:#7d97b5;font-size:12px;padding:18px 0 6px;letter-spacing:.2em}
@media(max-width:560px){*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
body{background:#050f1d}
.topbar{background:#0a1f38;position:static}.card{background:#0a1e36;box-shadow:none}.row{box-shadow:none;background:#0a1e36}
.stbadge.queued,.pfill.queued,.pfill.failed,.totalspeed,.tcard::after,.region-panel::before,.tcard .tico,.traffic-head .ticon{animation:none!important;filter:none!important}
.region-panel::before,.region-panel::after,.tcard::after{display:none!important}
.region-panel,.tcard,.troute{background:#0a2447!important;box-shadow:none!important}
button,.btn,.stbadge,.workerbadge{box-shadow:none!important}
.wrap{padding-bottom:calc(72px + env(safe-area-inset-bottom,0px))}}
.topbar{position:sticky;top:10px;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;margin-bottom:16px;border-radius:16px;background:rgba(8,25,47,.72);border:1px solid rgba(140,190,255,.28);backdrop-filter:blur(14px);box-shadow:0 10px 30px rgba(0,0,0,.35)}
.brand{display:flex;align-items:center;gap:8px;font-size:19px;font-weight:800;letter-spacing:.02em;white-space:nowrap}.brand .logo{width:28px;height:28px;border-radius:8px;flex:0 0 28px;box-shadow:0 3px 10px rgba(2,132,199,.4)}.brand small{display:block;font-size:11px;font-weight:500;color:#9db8d6;letter-spacing:.14em}
.nav{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.nav a{color:#cfe6ff;text-decoration:none;font-size:13px;padding:7px 12px;border-radius:999px;border:1px solid rgba(140,190,255,.3);background:rgba(255,255,255,.05)}
.nav a:active,.nav a:hover{background:rgba(56,189,248,.22);color:#fff}
h1{font-size:24px;margin:6px 0 14px}h2{font-size:19px;margin:2px 0 8px;word-break:break-all}h3{font-size:16px;margin:2px 0 10px}
.card{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.04));border:1px solid rgba(140,190,255,.26);border-radius:18px;padding:18px;margin-top:14px;backdrop-filter:blur(10px);box-shadow:0 12px 32px rgba(0,0,0,.28)}
.card:first-of-type{margin-top:0}
.sec{display:flex;align-items:center;gap:9px;margin:0 0 12px;font-size:16px;font-weight:750}
.srcbadge{display:inline-block;padding:1px 8px;margin-right:6px;border-radius:999px;font-size:11px;font-weight:700;color:#bae6fd;background:linear-gradient(145deg,rgba(56,189,248,.28),rgba(37,99,235,.28));border:1px solid rgba(140,190,255,.45);vertical-align:1px;white-space:nowrap}
.workerbadge{display:inline-flex;align-items:center;gap:4px;padding:1px 8px;margin-right:6px;border-radius:999px;font-size:11px;font-weight:700;vertical-align:1px;white-space:nowrap}
.workerbadge img{width:16px;height:11px;object-fit:cover;border-radius:2px}
.workerbadge.was{color:#dbeafe;background:linear-gradient(145deg,rgba(37,99,235,.45),rgba(30,64,175,.45));border:1px solid rgba(147,197,253,.6)}
.workerbadge.sin{color:#dcfce7;background:linear-gradient(145deg,rgba(22,163,74,.45),rgba(21,128,61,.45));border:1px solid rgba(134,239,172,.6)}
.workerbadge.vps{color:#f3e8ff;background:linear-gradient(145deg,rgba(147,51,234,.45),rgba(107,33,168,.45));border:1px solid rgba(216,180,254,.6)}
.workerbadge.idx{color:#ffedd5;background:linear-gradient(145deg,rgba(234,88,12,.45),rgba(154,52,18,.45));border:1px solid rgba(253,186,116,.6)}
.workerbadge.idxtw{color:#ffe4e6;background:linear-gradient(145deg,rgba(225,29,72,.45),rgba(136,19,55,.45));border:1px solid rgba(253,164,175,.6)}
.workerbadge.cfhttp{color:#ffedd5;background:linear-gradient(145deg,rgba(249,115,22,.55),rgba(194,65,12,.55));border:1px solid rgba(253,186,116,.75)}
.workerbadge.vpsfilm{color:#ede9fe;background:linear-gradient(145deg,rgba(124,58,237,.55),rgba(76,29,149,.55));border:1px solid rgba(196,181,253,.75)}
.workerbadge.idxfr{color:#eff6ff;background:linear-gradient(90deg,rgba(37,99,235,.55),rgba(248,250,252,.35),rgba(220,38,38,.55));border:1px solid rgba(191,219,254,.65)}
.workerbadge.velahk{color:#ffe4e6;background:linear-gradient(145deg,rgba(220,38,38,.55),rgba(153,27,27,.55));border:1px solid rgba(254,202,202,.7)}
.workerbadge.probe{color:#042f2e;background:linear-gradient(145deg,#2dd4bf,#14b8a6);border:1px solid #5eead4;box-shadow:0 0 10px rgba(45,212,191,.65)}
.workerbadge.tsdl{color:#ecfeff;background:linear-gradient(145deg,rgba(8,145,178,.65),rgba(21,94,117,.65));border:1px solid #67e8f9}
.probebadge{display:inline-block;padding:1px 8px;margin-right:6px;border-radius:999px;font-size:11px;font-weight:800;vertical-align:1px;white-space:nowrap}
.probebadge.probing{color:#451a03;background:linear-gradient(145deg,#fbbf24,#f59e0b);border:1px solid #fde68a;box-shadow:0 0 10px rgba(245,158,11,.6)}
.probebadge.verified{color:#0f172a;background:linear-gradient(145deg,#ffffff,#e2e8f0);border:1px solid #ffffff;box-shadow:0 0 14px rgba(255,255,255,.85)}
.row.task-probe-verified{border-left:5px solid #ffffff!important;background:rgba(255,255,255,.16)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),0 0 14px rgba(255,255,255,.25)}
.stbadge.probe-verified{color:#0f172a;background:linear-gradient(145deg,#ffffff,#e2e8f0);border:1px solid #ffffff;box-shadow:0 0 12px rgba(255,255,255,.8)}
.pbar.probe-verified{height:12px;background:rgba(255,255,255,.16);border:1px solid #ffffff}
.pfill.probe-verified{background:repeating-linear-gradient(45deg,#ffffff 0 14px,#e2e8f0 14px 28px,#f8fafc 28px 42px);background-size:60px 100%;box-shadow:0 0 14px rgba(255,255,255,.85);animation:pflow 1s linear infinite,qblink 1.2s ease-in-out infinite}
.plabel.probe-verified{color:#ffffff}
.row.task-probe-probing{border-left:5px solid #f59e0b!important;background:rgba(245,158,11,.12)!important}
.probe-live-row{display:flex;gap:10px;align-items:center;margin:8px 0;padding:12px;border:2px solid #2dd4bf;border-left:8px solid #2dd4bf;border-radius:14px;background:linear-gradient(145deg,rgba(45,212,191,.28),rgba(13,148,136,.12));box-shadow:0 0 18px rgba(45,212,191,.55);color:#ecfdf5}
.probe-live-row .probe-dot{width:12px;height:12px;flex:0 0 12px;border-radius:50%;background:#2dd4bf;box-shadow:0 0 14px #2dd4bf;animation:stpulse 1s ease-in-out infinite}
.probe-live-row.offline{border-color:#64748b;border-left-color:#64748b;background:rgba(100,116,139,.16);box-shadow:none}.probe-live-row.offline .probe-dot{background:#94a3b8;box-shadow:none;animation:none}
.probe-live-main{flex:1;min-width:0;word-break:break-all}.probe-live-main b{font-size:16px}.probe-live-main small{color:#99f6e4}
.probe-live-arrow{flex:0 0 auto;text-align:center;color:#ffffff;text-shadow:0 0 10px rgba(255,255,255,.8);font-weight:900;font-size:12px;line-height:1.35}
.sec .chip{width:30px;height:30px;flex:0 0 30px;display:grid;place-items:center;border-radius:10px;background:linear-gradient(145deg,rgba(56,189,248,.35),rgba(37,99,235,.35));border:1px solid rgba(140,190,255,.4);font-size:15px}
.sec small{margin-left:auto;font-weight:500;text-align:right}
.notice{border-color:rgba(250,204,21,.45);background:linear-gradient(160deg,rgba(250,204,21,.12),rgba(255,255,255,.04))}
.storage{display:flex;gap:10px;align-items:flex-start}.storage .dot{width:9px;height:9px;flex:0 0 9px;margin-top:7px;border-radius:50%;background:#4ade80;box-shadow:0 0 10px #4ade80}
a{color:#7cc4ff;text-decoration:none}a:hover{text-decoration:underline}
button,.btn{background:linear-gradient(92deg,#0284c7,#2563eb);color:#fff;border:1px solid rgba(186,230,253,.35);border-radius:12px;padding:11px 18px;min-height:44px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:15px;font-weight:650;font-family:inherit;box-shadow:0 6px 16px rgba(2,132,199,.3)}
button:active,.btn:active{transform:translateY(1px)}button:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}
.btn.ghost,button.ghost{background:rgba(255,255,255,.07);border-color:rgba(140,190,255,.35);box-shadow:none;color:#dbeafe}
input,textarea,select{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid rgba(140,190,255,.35);background:rgba(2,12,27,.55);color:#fff;margin:7px 0;font-size:16px;font-family:inherit;outline:none}
input:focus,textarea:focus,select:focus{border-color:#38bdf8;box-shadow:0 0 0 3px rgba(56,189,248,.22)}
input[type=file]{padding:14px;border-style:dashed;background:rgba(14,165,233,.07)}
input[type=checkbox]{width:20px;height:20px;flex:0 0 20px;accent-color:#0ea5e9}
textarea{word-break:break-all;resize:vertical}
.row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 12px;margin:8px 0;border:1px solid rgba(140,190,255,.16);border-radius:14px;background:rgba(255,255,255,.045)}
.row>div{min-width:0;word-break:break-all}.ops{width:auto!important;margin:0!important;padding:8px 10px!important;min-height:38px;font-size:14px!important}.row .btn,.row button{padding:8px 14px;min-height:38px;font-size:14px;white-space:nowrap}
small{color:#9db8d6}
.pbar{height:9px;border-radius:99px;background:rgba(140,190,255,.16);overflow:hidden;margin-top:8px;min-width:160px}
.pfill{height:100%;border-radius:99px;background:linear-gradient(90deg,#0284c7,#38bdf8);box-shadow:0 0 10px rgba(56,189,248,.55);transition:width .6s}
.pfill.done{background:linear-gradient(90deg,#16a34a,#4ade80)}.pfill.failed{background:linear-gradient(90deg,#dc2626,#f87171)}
.pfill.searching{width:35%!important;background:repeating-linear-gradient(45deg,#0284c7 0 12px,#38bdf8 12px 24px);animation:pslide 1.1s linear infinite}
@keyframes pslide{from{transform:translateX(-60%)}to{transform:translateX(260%)}}
/* \u4EFB\u52A1\u72B6\u6001\u4E00\u76EE\u4E86\u7136\uFF08\u7528\u6237\u5B9A\uFF09\uFF1A\u4E0B\u8F7D\u4E2D\u9192\u76EE\u52A8\u6001\u3001\u6392\u961F\u7070\u865A\u7EBF\u7B49\u5F85\u3001\u6682\u505C/\u5931\u8D25/\u5B8C\u6210\u4E0D\u6DF7\u6DC6 */
.row.task-downloading,.row.task-uploading{border-left:5px solid #38bdf8;background:rgba(14,116,233,.13)}
.row.task-queued{border-left:5px solid #a78bfa;background:rgba(139,92,246,.09)}
.row.task-paused{border-left:5px solid #64748b;opacity:.85}
.row.task-failed{border-left:5px solid #ef4444;background:rgba(220,38,38,.12)}
.row.task-cancelled{border-left:5px solid #ef4444}
.row.task-done{border-left:5px solid #22c55e}
.stbadge{display:inline-flex;align-items:center;gap:5px;padding:1px 9px;margin-right:6px;border-radius:999px;font-size:11px;font-weight:800;vertical-align:1px;white-space:nowrap}
.stbadge.downloading,.stbadge.uploading{color:#e0f2fe;background:linear-gradient(145deg,rgba(2,132,199,.75),rgba(14,165,233,.55));border:1px solid #7dd3fc;box-shadow:0 0 10px rgba(56,189,248,.5)}
.stbadge.downloading i,.stbadge.uploading i{width:7px;height:7px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px #4ade80;animation:stpulse 1s ease-in-out infinite}
@keyframes stpulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.75)}}
.stbadge.queued{color:#ede9fe;background:linear-gradient(145deg,rgba(109,40,217,.72),rgba(139,92,246,.55));border:1px solid #c4b5fd;box-shadow:0 0 10px rgba(139,92,246,.5);animation:qblink 1.2s ease-in-out infinite}
@keyframes qblink{0%,100%{filter:brightness(1)}50%{filter:brightness(1.45)}}
.stbadge.paused{color:#e2e8f0;background:rgba(100,116,139,.35);border:1px solid #94a3b8}
.stbadge.failed{color:#fff;background:linear-gradient(145deg,rgba(185,28,28,.9),rgba(220,38,38,.72));border:1px solid #fca5a5;box-shadow:0 0 10px rgba(239,68,68,.55);letter-spacing:.06em}
.stbadge.cancelled{color:#fee2e2;background:rgba(220,38,38,.32);border:1px solid #f87171}
.stbadge.done{color:#dcfce7;background:rgba(22,163,74,.35);border:1px solid #4ade80}
.row.task-seeking{border-left:5px solid #64748b;background:rgba(100,116,139,.08);opacity:.72}
.stbadge.seeking{color:#cbd5e1;background:rgba(100,116,139,.35);border:1px solid #94a3b8;box-shadow:none}
.plabel.seeking{color:#94a3b8}.pfill.seeking{background:linear-gradient(90deg,#475569,#64748b);box-shadow:none}
.livecounts{margin:8px 0;padding:9px 12px;border:1px solid rgba(125,211,252,.4);border-radius:14px;background:rgba(2,32,71,.55);font-weight:800}
/* \u6B63\u5728\u4E0B\u8F7D\u8FDB\u5EA6\u6761\u4E0D\u53D8\uFF08\u7528\u6237\u5B9A\uFF09\uFF1A\u539F\u84DD\u8272\u5B9E\u6761\uFF0C\u53EA\u6539\u6392\u961F\u4E3A\u7D2B\u8272\u95EA\u70C1 */
.pfill.downloading,.pfill.uploading{background:linear-gradient(90deg,#0284c7,#38bdf8);box-shadow:0 0 10px rgba(56,189,248,.55)}
@keyframes pflow{from{background-position:0 0}to{background-position:60px 0}}
.pbar.queued{height:12px;background:rgba(139,92,246,.14);border:1px solid rgba(196,181,253,.65)}
.pfill.queued{width:100%!important;background:repeating-linear-gradient(45deg,#7c3aed 0 14px,#8b5cf6 14px 28px,#c4b5fd 28px 42px);background-size:60px 100%;box-shadow:0 0 12px rgba(139,92,246,.65);animation:pflow 1s linear infinite,qblink 1.2s ease-in-out infinite}
.pbar.paused{border:1px solid rgba(148,163,184,.55)}.pfill.paused{background:linear-gradient(90deg,#475569,#94a3b8);box-shadow:none}
.pbar.failed{height:14px;background:rgba(127,29,29,.35);border:1px solid #f87171}
.pfill.failed{width:100%!important;background:repeating-linear-gradient(45deg,#991b1b 0 14px,#dc2626 14px 28px,#f87171 28px 42px);box-shadow:0 0 12px rgba(239,68,68,.65);animation:qblink 1.2s ease-in-out infinite}
.pfill.failed::after{content:"XXX   XXX   XXX   XXX";display:flex;align-items:center;justify-content:center;height:100%;color:#fff;font-size:10px;line-height:1;font-weight:900;letter-spacing:.18em;text-shadow:0 1px 3px rgba(0,0,0,.65);white-space:nowrap}
.pbar.cancelled{border:1px solid rgba(248,113,113,.55)}
.pbar.done{border:1px solid rgba(74,222,128,.5)}
.plabel{display:flex;justify-content:space-between;gap:8px;margin-top:6px;font-size:12px;font-weight:700}
.plabel.downloading,.plabel.uploading{color:#7dd3fc}.plabel.queued{color:#c4b5fd}.plabel.paused{color:#a8b8cc}
.plabel.failed,.plabel.cancelled{color:#fca5a5}.plabel.done{color:#86efac}@keyframes totalspeedGlow{0%,100%{box-shadow:0 0 8px rgba(37,99,235,.45);filter:brightness(1)}50%{box-shadow:0 0 22px rgba(96,165,250,.95),0 0 6px rgba(255,255,255,.6);filter:brightness(1.25)}}.totalspeed{animation:totalspeedGlow 1.2s ease-in-out infinite;display:inline-flex;align-items:center;gap:6px;color:#fff;background:linear-gradient(135deg,rgba(30,58,138,.9),rgba(37,99,235,.75));border:1px solid rgba(147,197,253,.95);border-radius:999px;padding:8px 14px;font-weight:800;white-space:nowrap;box-shadow:0 0 14px rgba(37,99,235,.5)}.totalspeed small{font-weight:600;opacity:.85}.dedupelog{margin:8px 0;padding:10px 12px;border:1px solid rgba(216,180,254,.45);border-radius:14px;background:rgba(124,58,237,.12)}.dedupelog h4{margin:0 0 6px;font-size:14px;color:#e9d5ff}.dedupelog .drow{padding:6px 0;border-top:1px dashed rgba(216,180,254,.25);font-size:13px;line-height:1.5;word-break:break-all}.dedupelog .drow:first-of-type{border-top:none}.dedupelog small{opacity:.85}.speedkb{color:#fff;background:rgba(2,132,199,.55);border:1px solid rgba(125,211,252,.8);border-radius:999px;padding:1px 8px;white-space:nowrap}
@media(max-width:560px){.pbar{min-width:120px}.plabel{font-size:12.5px}.stbadge{font-size:11.5px;padding:2px 9px}}
video,audio,img.preview{width:100%;max-height:70vh;border-radius:14px;background:#000;margin:10px 0;border:1px solid rgba(140,190,255,.25)}
.btnrow{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.btnrow .btn,.btnrow button{padding:9px 15px;min-height:40px;font-size:14px}
.qbtn{background:rgba(255,255,255,.05);border:1px solid rgba(140,190,255,.45);color:#bcd7f5;box-shadow:none;font-weight:600}
.qbtn.on{background:linear-gradient(92deg,#0284c7,#38bdf8);border-color:#bae6fd;color:#fff;font-weight:850;box-shadow:0 0 0 2px rgba(56,189,248,.45),0 8px 20px rgba(2,132,199,.45)}
.qbtn:disabled{background:rgba(100,116,139,.18);border-color:rgba(148,163,184,.3);color:#94a3b8;opacity:1}
.qnow{align-self:center;font-weight:800;color:#7dd3fc;background:rgba(14,165,233,.14);border:1px solid rgba(56,189,248,.4);border-radius:999px;padding:7px 13px;font-size:14px}
input[type=range].vol{flex:1 1 160px;width:auto;min-width:140px;margin:0;padding:0;border:none;background:transparent;accent-color:#38bdf8;height:40px}
.fold-head{cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}.fold-head .cnt{margin-left:2px;padding:1px 9px;border-radius:999px;background:rgba(56,189,248,.2);border:1px solid rgba(140,190,255,.4);font-size:12px;font-weight:700}.fold-head .arrow{margin-left:auto;color:#9db8d6;transition:transform .25s;font-size:14px}.fold-head.open .arrow{transform:rotate(180deg)}.fold-body{display:none}.fold-body.open{display:block}
.vwrap{position:relative}.vwrap video{display:block;margin-bottom:0}.qbtn{touch-action:manipulation;-webkit-tap-highlight-color:transparent}.qbtn.switching{outline:2px solid #f59e0b}.qbtn.hostban,.hostban{color:#fff!important;background:#dc2626!important;border:1px solid #fca5a5!important;font-weight:900}.hostban-msg{color:#f87171;font-weight:900}
.playui,.playhead{max-height:900px;overflow:hidden;opacity:1;visibility:visible;transition:opacity .45s ease,max-height .45s ease,visibility .45s,padding .45s ease,margin .45s ease}
body.ui-hidden .playui,body.ui-hidden .playhead{opacity:0;visibility:hidden;pointer-events:none;max-height:0}
body.ui-hidden .topbar.playhead{padding-top:0;padding-bottom:0;margin-bottom:0;border-width:0}
.nowplay{display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:3px 8px;border-radius:999px;border:1px solid rgba(56,189,248,.35);background:rgba(14,165,233,.1);color:#7dd3fc;font-size:11.5px;font-weight:700;white-space:nowrap;opacity:0;visibility:hidden;transform:translateX(-4px);transition:opacity .35s,transform .35s,visibility .35s}
.nowplay.show{opacity:1;visibility:visible;transform:none}
.nowplay .eq{display:inline-flex;align-items:center;gap:7px}
.nowplay .eq i{width:8px;height:8px;border-radius:50%;animation:dotpulse 1.1s ease-in-out infinite}
.nowplay .eq i:nth-child(1){background:#f43f5e;box-shadow:0 0 10px 2px rgba(244,63,94,.9),0 0 18px rgba(244,63,94,.55)}
.nowplay .eq i:nth-child(2){background:#f59e0b;box-shadow:0 0 10px 2px rgba(245,158,11,.9),0 0 18px rgba(245,158,11,.55);animation-delay:.18s}
.nowplay .eq i:nth-child(3){background:#10b981;box-shadow:0 0 10px 2px rgba(16,185,129,.9),0 0 18px rgba(16,185,129,.55);animation-delay:.36s}
.nowplay .eq i:nth-child(4){background:#8b5cf6;box-shadow:0 0 10px 2px rgba(139,92,246,.9),0 0 18px rgba(139,92,246,.55);animation-delay:.54s}
@keyframes dotpulse{0%,100%{transform:translateY(0) scale(.85);opacity:.6;filter:brightness(.9)}50%{transform:translateY(-3px) scale(1.25);opacity:1;filter:brightness(1.7) saturate(1.4)}}
.nowplay.paused{border-color:rgba(148,163,184,.4);background:rgba(100,116,139,.16);color:#94a3b8}
.nowplay.paused .eq i{animation-play-state:paused;transform:none;opacity:.6;background:#64748b;box-shadow:none}
@media(max-width:560px){.nowplay{margin-left:5px;padding:3px 7px;font-size:11px}.nowplay .eq{gap:6px}.nowplay .eq i{width:7px;height:7px}}
/* \u533A\u57DF\u8BC6\u522B\u677F\u5757\uFF1A\u519B\u84DD\u6781\u5149+\u8000\u773C\u6D41\u52A8\u6761\u7EB9+\u56DB\u8272\u5706\u70B9\uFF08\u590D\u7528\u6B63\u5728\u64AD\u653E\u5706\u70B9\uFF09 */
.region-panel{position:relative;overflow:hidden;border:1px solid rgba(125,211,252,.55)!important;background:linear-gradient(115deg,rgba(2,32,71,.92),rgba(8,74,140,.78) 38%,rgba(14,116,144,.72) 68%,rgba(30,27,120,.85))!important;box-shadow:0 0 0 1px rgba(56,189,248,.25),0 12px 34px rgba(2,132,199,.4),inset 0 1px 0 rgba(186,230,253,.45)}
.region-panel::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(115deg,transparent 0 26px,rgba(125,211,252,.16) 26px 30px,rgba(167,139,250,.14) 30px 33px,transparent 33px 62px);background-size:200% 100%;animation:regionstripes 7s linear infinite}
.region-panel::after{content:"";position:absolute;inset:-40% -10%;pointer-events:none;background:radial-gradient(45% 60% at 18% 0%,rgba(56,189,248,.5),transparent 70%),radial-gradient(40% 55% at 85% 100%,rgba(139,92,246,.45),transparent 70%);filter:blur(6px)}
.region-panel>*{position:relative;z-index:1}
@keyframes regionstripes{from{background-position:0 0}to{background-position:200% 0}}
.region-panel .eq{display:inline-flex;align-items:center;gap:7px;margin-left:8px;vertical-align:middle}
.region-panel .eq i{width:8px;height:8px;border-radius:50%;animation:dotpulse 1.1s ease-in-out infinite}
.region-panel .eq i:nth-child(1){background:#f43f5e;box-shadow:0 0 10px 2px rgba(244,63,94,.9)}
.region-panel .eq i:nth-child(2){background:#f59e0b;box-shadow:0 0 10px 2px rgba(245,158,11,.9);animation-delay:.18s}
.region-panel .eq i:nth-child(3){background:#10b981;box-shadow:0 0 10px 2px rgba(16,185,129,.9);animation-delay:.36s}
.region-panel .eq i:nth-child(4){background:#8b5cf6;box-shadow:0 0 10px 2px rgba(139,92,246,.9);animation-delay:.54s}
#regionbar,#linebar.region-panel{border-radius:14px;padding:8px 10px;margin:8px 0;gap:6px}
.region-panel{padding:10px 12px!important;margin-bottom:12px}
.region-panel .eq{gap:6px;margin-left:6px}
.region-panel .eq i{width:7px;height:7px}
#linebar .qbtn{padding:6px 10px;min-height:34px;font-size:13px}
#linebar .qnow{padding:5px 10px;font-size:13px}
.region-oneline .region-line,#linebar.region-panel{white-space:nowrap;overflow-x:auto;scrollbar-width:none;touch-action:pan-x pan-y;overscroll-behavior-x:contain}
.region-oneline .region-line::-webkit-scrollbar,#linebar.region-panel::-webkit-scrollbar{display:none}
#linebar.region-panel{flex-wrap:nowrap}
#linebar .qbtn,#linebar .qnow{flex:0 0 auto}
/* \u5BB6\u5EAD\u5F71\u9662\u6A21\u5F0F\uFF1A\u5F71\u9662\u9ED1\u6C1B\u56F4+\u6C1B\u56F4\u5149\u6655+\u753B\u9762\u589E\u5F3A\uFF08\u9002\u5EA6\uFF0C\u4E0D\u7CCA\u4E0D\u5047\uFF09 */
body.cinema{background:radial-gradient(120% 90% at 50% 0%,#0a1e3d 0%,#02060f 55%,#000 100%)}
body.cinema .card{box-shadow:0 0 0 1px rgba(56,189,248,.18),0 24px 70px rgba(0,0,0,.75),0 0 90px rgba(14,116,233,.22)}
body.cinema .vwrap{border-radius:14px;box-shadow:0 0 60px rgba(14,165,233,.35),0 18px 50px rgba(0,0,0,.8)}
body.cinema .vwrap::after{content:'';position:absolute;inset:0;border-radius:14px;pointer-events:none;z-index:1;background:radial-gradient(115% 100% at 50% 45%,transparent 62%,rgba(0,0,0,.42) 100%)}
body.cinema video{filter:contrast(1.04) saturate(1.07) brightness(1.01);border-color:rgba(125,211,252,.45)}
body.cinema audio{box-shadow:0 0 40px rgba(14,165,233,.3)}
/* HD \u589E\u5F3A\uFF1A\u5BF9\u6BD4/\u9971\u548C/\u4EAE\u5EA6\u5FAE\u8C03\uFF08\u9002\u5EA6\uFF0C\u4E0D\u7CCA\u4E0D\u5047\uFF09\uFF1B\u9510\u5316\u5C42\u7531 SVG \u6EE4\u955C\u53E0\u52A0\uFF0C\u53EF\u4E0E\u5F71\u9662\u6A21\u5F0F\u540C\u5F00 */
body.hd video{filter:contrast(1.03) saturate(1.05) brightness(1.01)}
body.hd-sharp video{filter:url(#hdsharpen) contrast(1.03) saturate(1.05) brightness(1.01)}
body.cinema.hd video{filter:contrast(1.05) saturate(1.08) brightness(1.01)}
body.cinema.hd-sharp video{filter:url(#hdsharpen) contrast(1.05) saturate(1.08) brightness(1.01)}
.meta{word-break:break-all;background:rgba(2,12,27,.45);border:1px solid rgba(140,190,255,.16);border-radius:12px;padding:10px 12px}
/* \u5206\u4EAB\u9875/\u7535\u89C6\u53F0\u64AD\u653E\u5668\u6A2A\u5411\u8D34\u8FB9\uFF1A\u9875\u9762\u52A0\u5BBD\u3001\u64AD\u653E\u5668\u51B2\u51FA\u5361\u7247\u5185\u8FB9\u8DDD\uFF0C\u4E24\u8FB9\u5EF6\u4F38\u5230\u8FB9\u3001\u5C3D\u91CF\u9760\u4E0A */
.wrap:has(.sharecard),.wrap:has(.tvcard){max-width:1180px;padding-top:10px}
.sharecard,.tvcard{padding-top:14px}
.sharecard .vwrap,.tvcard .vwrap{margin:10px -18px 0}
.sharecard .vwrap video,.tvcard .vwrap video{border-radius:0;border-left:none;border-right:none;margin:0}
body.cinema .sharecard .vwrap,body.cinema .sharecard .vwrap::after,body.cinema .tvcard .vwrap,body.cinema .tvcard .vwrap::after{border-radius:0}
@media(max-width:560px){.wrap:has(.sharecard),.wrap:has(.tvcard){padding:6px 0 40px}.wrap:has(.sharecard) .topbar,.wrap:has(.tvcard) .topbar{margin:0 8px 8px}.sharecard,.tvcard{border-left:none;border-right:none;border-radius:0;padding:12px 10px}.sharecard h2{font-size:16px}.sharecard .vwrap,.tvcard .vwrap{margin:8px -10px 0}.sharecard audio,.sharecard img.preview{width:calc(100% + 20px);margin-left:-10px;margin-right:-10px;border-radius:0;border-left:none;border-right:none}.wrap:has(.tvcard) .card:not(.tvcard){margin-left:8px;margin-right:8px}}
.traffic .eq{display:inline-flex;gap:6px;margin-left:2px}.traffic .eq i{width:7px;height:7px;border-radius:50%;animation:dotpulse 1.1s ease-in-out infinite}.traffic .eq i:nth-child(1){background:#f43f5e;box-shadow:0 0 10px 2px rgba(244,63,94,.9)}.traffic .eq i:nth-child(2){background:#f59e0b;box-shadow:0 0 10px 2px rgba(245,158,11,.9);animation-delay:.18s}.traffic .eq i:nth-child(3){background:#10b981;box-shadow:0 0 10px 2px rgba(16,185,129,.9);animation-delay:.36s}.traffic .eq i:nth-child(4){background:#8b5cf6;box-shadow:0 0 10px 2px rgba(139,92,246,.9);animation-delay:.54s}
.traffic{margin:10px 0 2px}.traffic-head{display:flex;align-items:center;gap:8px;font-weight:750;margin-bottom:8px}
.traffic-head .ticon{width:30px;height:30px;display:grid;place-items:center;border-radius:10px;font-size:16px;background:linear-gradient(145deg,#0ea5e9,#6366f1 55%,#a855f7);box-shadow:0 0 14px rgba(56,189,248,.75),0 0 26px rgba(168,85,247,.45);animation:tshine 1.8s ease-in-out infinite}
.traffic-head small{margin-left:auto;font-weight:500;opacity:.75;text-align:right}
.traffic-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.tcard{position:relative;overflow:hidden;border-radius:14px;padding:10px;border:1px solid rgba(125,211,252,.45);background:linear-gradient(150deg,rgba(2,32,71,.85),rgba(8,74,140,.55) 55%,rgba(76,29,149,.55));box-shadow:inset 0 1px 0 rgba(186,230,253,.4),0 6px 18px rgba(2,132,199,.28)}
.tcard::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.22) 48%,transparent 62%);background-size:220% 100%;animation:tsweep 3.2s linear infinite;pointer-events:none}
.tcard .tico{font-size:20px;filter:drop-shadow(0 0 6px rgba(125,211,252,.95)) drop-shadow(0 0 14px rgba(168,85,247,.7));animation:tshine 1.8s ease-in-out infinite}
.tcard b{display:block;font-size:15px;margin:2px 0}.tcard small{display:block;line-height:1.55;opacity:.92}
.tcard .dn{color:#38bdf8;font-weight:700;text-shadow:0 0 8px rgba(56,189,248,.8)}
.tcard .up{color:#c084fc;font-weight:700;text-shadow:0 0 8px rgba(192,132,252,.8)}
@keyframes tshine{0%,100%{filter:brightness(1)}50%{filter:brightness(1.45) saturate(1.3)}}
@keyframes tsweep{from{background-position:180% 0}to{background-position:-80% 0}}
.troute{margin-top:8px;border-radius:14px;padding:10px 12px;border:1px solid rgba(125,211,252,.4);background:linear-gradient(150deg,rgba(2,32,71,.8),rgba(14,116,144,.45) 55%,rgba(76,29,149,.45));box-shadow:inset 0 1px 0 rgba(186,230,253,.35)}
.troute .rhead{font-weight:750;display:flex;align-items:center;gap:6px}.troute .rhead.open{margin-bottom:6px}.troute .fold-body{margin-top:2px}.troute .rrow{display:flex;justify-content:space-between;gap:8px;padding:3px 0;font-size:13px}
.troute .rrow b{white-space:nowrap}.troute .vps{color:#fbbf24;text-shadow:0 0 8px rgba(251,191,36,.65)}
.troute .local{color:#38bdf8;text-shadow:0 0 8px rgba(56,189,248,.65)}.troute .builtin{color:#c084fc;text-shadow:0 0 8px rgba(192,132,252,.65)}
.troute small{display:block;margin-top:6px;line-height:1.55}
@media(max-width:560px){.traffic-grid{grid-template-columns:repeat(6,1fr);gap:6px}.traffic-grid .tcard{grid-column:span 2}.traffic-grid .tcard:nth-child(4){grid-column:2/span 2}.tcard{padding:8px}.tcard b{font-size:13px}.tcard small{font-size:11px}.troute .rrow{font-size:12px}}
@media(max-width:560px){.wrap{padding:10px 8px calc(72px + env(safe-area-inset-bottom,0px))}.card{padding:15px 12px;border-radius:16px}.brand{font-size:17px}.brand .logo{width:26px;height:26px;flex-basis:26px}.nav a{padding:6px 10px}.row{align-items:flex-start}button,.btn{width:auto}form>button{width:100%}}</style></head>
<body><div class="wrap">${t}</div></body></html>`,{cinemaBarHtml:Km,cinemaScript:xy}=md(),Ey=Bm()({getPrisma:()=>se,esc:be,page:Zr,requireAuthPage:qs,requireAuthApi:ft,playLinesWithIp:to,flagImg:$o,getProxySecret:()=>ya()+"|"+Da,sharedKeyOk:e=>zo(e)});Ey.mount(de);var Yr=Pt.join(In,"posters"),Sd=[],xd=new Set,Ed=!1;function au(e){let t=String(e).replace(/[^A-Za-z0-9_-]/g,"");return{jpg:Pt.join(Yr,t+".jpg"),fail:Pt.join(Yr,t+".fail")}}function Ty(){try{let e=Ye.readdirSync(Yr).filter(t=>t.endsWith(".jpg")).map(t=>({f:t,t:Ye.statSync(Pt.join(Yr,t)).mtimeMs})).sort((t,a)=>t.t-a.t);for(let t of e.slice(0,Math.max(0,e.length-200)))Ye.unlinkSync(Pt.join(Yr,t.f))}catch{}}function _y(e){return new Promise(t=>{let a=Ye.existsSync(Pt.join(In,"ffmpeg","ffmpeg"))?Pt.join(In,"ffmpeg","ffmpeg"):["/usr/bin/ffmpeg","/usr/local/bin/ffmpeg"].find(f=>Ye.existsSync(f))||null;if(!a)return t(!1);let{jpg:r,fail:o}=au(e),c=r+".tmp.jpg",{execFile:u}=require("child_process"),p=f=>u(a,["-nostdin","-loglevel","error","-ss",String(f),"-i",`http://127.0.0.1:${Do}/p/${e}`,"-frames:v","1","-vf","scale=480:-2","-q:v","4","-y",c],{timeout:45e3},w=>{let k=!1;try{k=!w&&Ye.statSync(c).size>2048}catch{}if(k){try{Ye.renameSync(c,r),Ye.unlinkSync(o)}catch{}return Ty(),t(!0)}try{Ye.unlinkSync(c)}catch{}if(f>5)return p(5);try{Ye.mkdirSync(Yr,{recursive:!0}),Ye.writeFileSync(o,String(Date.now()))}catch{}t(!1)});try{Ye.mkdirSync(Yr,{recursive:!0})}catch{}p(90)})}function Ay(e){let{jpg:t,fail:a}=au(e);if(!(Ye.existsSync(t)||xd.has(e))){try{if(Date.now()-Ye.statSync(a).mtimeMs<864e5)return}catch{}xd.add(e),Sd.push(e),!Ed&&(Ed=!0,(async()=>{for(;Sd.length;){let r=Sd.shift();await _y(r).catch(()=>!1),xd.delete(r)}Ed=!1})())}}de.get("/cinema",qs,async(e,t)=>{let a=["movie","series","library"].includes(e.query.cat)?e.query.cat:"home",r=String(e.query.q||"").trim().slice(0,60),c=(await qt.list(500).catch(()=>[])).filter(u=>!u.expiresAt||new Date(u.expiresAt)>new Date).map(u=>({code:u.shortCode,fileName:u.fileName,title:qn.cleanTitle(u.fileName),year:qn.yearOf(u.fileName),quality:qn.qualityOf(u.fileName),episode:qn.episodeLabel(u.fileName),cat:qn.classify(u.fileName),kind:ll(u.fileName,u.mimeType),sizeLabel:Ca(u.sizeBytes),createdAt:u.createdAt}));if(r){let u=r.toLowerCase();c=c.filter(p=>p.title.toLowerCase().includes(u)||p.fileName.toLowerCase().includes(u))}t.send(qn.renderCinemaPage({items:c,logo:no,cat:a,q:r}))});de.get("/cinema/poster/:code",qs,async(e,t)=>{let a=await qt.byCode(e.params.code).catch(()=>null);if(!a||ll(a.fileName,a.mimeType)!=="video")return t.status(404).end();let{jpg:r}=au(a.shortCode);if(Ye.existsSync(r))return t.setHeader("Content-Type","image/jpeg"),t.setHeader("Cache-Control","private, max-age=86400"),Ye.createReadStream(r).pipe(t);Ay(a.shortCode),t.setHeader("Content-Type","image/svg+xml"),t.setHeader("Cache-Control","private, max-age=300"),t.send(qn.placeholderSvg(qn.cleanTitle(a.fileName)))});de.get("/login",(e,t)=>{if(!On())return t.redirect(__d("X1UbvNlk"));if(Qn(e))return t.redirect(bn()&&!Er(e)?__d("X1MQpMN3NxkeQwa8kQ==")+encodeURIComponent(Xn(e.query.next)):Xn(e.query.next));t.send(Zr("\u767B\u5F55",`<div class="topbar"><div class="brand"><img class="logo" src="${no}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span></div></div><div class="card">
    <p><small>\u6B22\u8FCE\u4F7F\u7528\uFF0C\u8BF7\u767B\u9646\u60A8\u7684\u5BC6\u7801</small></p>
    <form id="f"><input type="password" name="password" placeholder="\u7BA1\u7406\u5BC6\u7801" required autocomplete="current-password" autofocus>
    <button style="width:100%">\u8FDB\u5165</button></form><p id="out"></p></div>
    <script>const next=${JSON.stringify(Xn(e.query.next))};
    f.onsubmit=async e=>{e.preventDefault();out.textContent='\u9A8C\u8BC1\u4E2D\u2026';
    const r=await fetch('/login',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({password:f.password.value,next})});
    const j=await r.json().catch(()=>({}));
    if(j.ok)location.href=j.next||'/panel';else out.textContent='\u274C '+(j.error||'\u767B\u5F55\u5931\u8D25');};</script>`))});de.post("/login",(e,t)=>{if(!On())return t.status(400).json({error:"\u8FD8\u6CA1\u8BBE\u7BA1\u7406\u5BC6\u7801\uFF0C\u5148\u6253\u5F00 /setup \u8BBE\u7F6E"});let a=e.headers["x-forwarded-for"]?.split(",")[0]?.trim()||e.ip||"unknown",r=Io.get(a);if(r&&r.until>Date.now())return t.status(429).json({error:"\u5BC6\u7801\u9519\u592A\u591A\u6B21\uFF0C10 \u5206\u949F\u540E\u518D\u8BD5"});if(!ao(e.body?.password)){let c=(r?.n||0)+1;return Io.set(a,{n:c,until:c>=10?Date.now()+600*1e3:0}),c>=10&&Io.set(a,{n:0,until:Date.now()+600*1e3}),t.status(401).json({error:"\u5BC6\u7801\u4E0D\u5BF9"})}Io.delete(a),Ah(e,t),Sh(e);let o=Xn(e.body?.next);t.json({ok:!0,next:bn()&&!Er(e)?__d("X1MQpMN3NxkeQwa8kQ==")+encodeURIComponent(o):o})});var Ms=new Map;de.get(__d("X1MQpMN3Nw=="),(e,t)=>{if(!On())return t.redirect(__d("X1UbvNlk"));if(!Qn(e))return t.redirect("/login?next="+encodeURIComponent(Xn(e.query.next)));if(!bn()||Er(e))return t.redirect(Xn(e.query.next));t.send(Zr("\u9762\u677F\u9501\u5B9A",`<div class="topbar"><div class="brand"><img class="logo" src="${no}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3</span></div></div><div class="card">
    <p>\u{1F512} <b>\u9762\u677F\u5DF2\u9501\u5B9A</b></p>
    <p><small>\u8FD9\u662F\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF08\u5728\u8BBE\u7F6E\u91CC\u8BBE\u7684\u90A3\u4E2A\uFF0C\u548C\u7BA1\u7406\u5BC6\u7801\u4E0D\u4E00\u6837\uFF09\u3002\u8F93\u5165\u540E 7 \u5929\u5185\u4E0D\u7528\u518D\u8F93\uFF1B\u5206\u4EAB\u94FE\u63A5\u4E0D\u53D7\u5F71\u54CD\uFF0C\u7167\u5E38\u80FD\u6253\u5F00\u3002</small></p>
    <form id="f"><input type="password" name="password" placeholder="\u7B2C\u4E8C\u5C42\u5BC6\u7801" required autocomplete="current-password" autofocus>
    <button style="width:100%">\u89E3\u9501\u8FDB\u5165</button></form><p id="out"></p>
    <p><small>\u5FD8\u4E86\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF1F\u7528\u7BA1\u7406\u5BC6\u7801\u6253\u5F00 <a href="/setup">\u8BBE\u7F6E\u9875</a> \u91CD\u8BBE\u6216\u6E05\u9664\uFF0C\u4E0D\u4F1A\u9501\u6B7B\u3002</small></p></div>
    <script>const next=${JSON.stringify(Xn(e.query.next))};
    f.onsubmit=async e=>{e.preventDefault();out.textContent='\u9A8C\u8BC1\u4E2D\u2026';
    const r=await fetch('/unlock',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({password:f.password.value,next})});
    const j=await r.json().catch(()=>({}));
    if(j.ok)location.href=j.next||'/panel';else out.textContent='\u274C '+(j.error||'\u89E3\u9501\u5931\u8D25');};</script>`))});de.post(__d("X1MQpMN3Nw=="),(e,t)=>{if(!Qn(e))return t.status(401).json({error:"\u5148\u767B\u5F55\u7BA1\u7406\u5BC6\u7801\uFF0C\u518D\u89E3\u9501"});if(!bn())return t.json({ok:!0,next:Xn(e.body?.next)});let a=e.headers["x-forwarded-for"]?.split(",")[0]?.trim()||e.ip||"unknown",r=Ms.get(a);if(r&&r.until>Date.now())return t.status(429).json({error:"\u7B2C\u4E8C\u5C42\u5BC6\u7801\u9519\u592A\u591A\u6B21\uFF0C10 \u5206\u949F\u540E\u518D\u8BD5"});if(!ot.verifyPanelPassword(e.body?.password,Da)){let o=(r?.n||0)+1;return Ms.set(a,o>=10?{n:0,until:Date.now()+600*1e3}:{n:o,until:0}),t.status(401).json({error:"\u7B2C\u4E8C\u5C42\u5BC6\u7801\u4E0D\u5BF9"})}Ms.delete(a),Ch(e,t),t.json({ok:!0,next:Xn(e.body?.next)})});de.get("/lock",(e,t)=>{t.setHeader("Set-Cookie",`${ot.UNLOCK_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`),t.redirect(__d("X1MQpMN3Nw=="))});de.get("/logout",(e,t)=>{t.setHeader("Set-Cookie",[`${ol}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`,`${ot.UNLOCK_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`]),t.redirect("/login")});de.get("/",(e,t,a)=>zd?t.send(sh()):a(),qs,Lh);de.get(__d("X1Yfpsl4"),qs,Lh);async function Lh(e,t){Sh(e);let r=(await qt.list(30).catch(()=>[])).map(k=>`<div class="row"><div><a href="/s/${k.shortCode}">${be(k.fileName)}</a><br><small>${Ca(k.sizeBytes)} \xB7 \u4E0B\u8F7D ${k.downloads} \xB7 ${new Date(k.createdAt).toLocaleString("zh-CN")}</small></div><a class="btn" href="/d/${k.shortCode}">\u4E0B\u8F7D</a></div>`).join("")||"<p><small>\u8FD8\u6CA1\u6709\u6587\u4EF6\uFF0C\u4E0A\u4F20\u4E00\u4E2A\u6216\u7ED9\u673A\u5668\u4EBA\u53D1\u6587\u4EF6\u3002</small></p>",o=!se||!$e,c=!o&&!Oe,u=Tt?`<a class="btn" href="https://t.me/${be(Tt)}" target="_blank">\u6253\u5F00\u673A\u5668\u4EBA @${be(Tt)}</a>`:"\u6253\u5F00\u4F60\u7684\u7535\u62A5\u673A\u5668\u4EBA",p=await to(),f=p[0]||null,w=f?`<div class="card region-panel region-oneline"><div class="storage"><span class="dot"></span><div class="region-line">\u5916\u90E8\u64AD\u653E\u7EBF\u8DEF\uFF1A<b>${$o(f.cc)}${be(f.country)}${f.city?" \xB7 "+be(f.city):""} \xB7 ${be(f.name)}</b>${f.ip?" \xB7 "+be(f.ip):""}<span class="eq"><i></i><i></i><i></i><i></i></span><small>\u3000${p.map(k=>`${$o(k.cc)}${be(k.name)}${k.health===!1?" \u26A0\uFE0F\u8FDE\u4E0D\u4E0A":""}`).join(" ")}</small> <button type="button" class="hostban" onclick="this.textContent='\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF'">\u4E3B\u673A\u64AD\u653E</button></div></div></div>`:'<div class="card"><span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF\uFF08\u5916\u90E8\u7EBF\u8DEF\u672A\u914D\u7F6E\uFF09</span></div>';t.send(Zr("\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3",`<div class="topbar"><div class="brand"><img class="logo" src="${no}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span></div>
    <nav class="nav"><a href="/cinema">\u{1F3AC} \u5F71\u89C6\u7AD9</a><a href="/tv">\u{1F4FA} \u7535\u89C6\u53F0</a><a href="/setup">\u2699\uFE0F \u8BBE\u7F6E</a>${bn()?'<a href="/lock">\u{1F512} \u9501\u5B9A</a>':""}<a href="/logout">\u9000\u51FA</a></nav></div>
    ${w}
    ${o?'<div class="card notice">\u2699\uFE0F \u8FD8\u6CA1\u914D\u7F6E\u5B8C\uFF08Prisma / \u673A\u5668\u4EBA\uFF09\uFF1A<a href="/setup">\u6253\u5F00\u914D\u7F6E\u9875</a>\u586B\u4E00\u6B21\u5373\u53EF\u3002</div>':""}
    ${c?`<div class="card notice">\u{1F449} \u8FD8\u5DEE\u4E00\u6B65\u624D\u80FD\u7F51\u9875\u4E0A\u4F20\uFF1A\u5148\u7ED9\u673A\u5668\u4EBA\u53D1\u4E00\u6B21 <b>/start</b>\uFF0C\u5B83\u4F1A\u81EA\u52A8\u8BB0\u4E0B\u5B58\u6863\u4F1A\u8BDD\u3002${u}<br><small>\u53D1\u5B8C\u56DE\u6765\u5237\u65B0\u672C\u9875\u5373\u53EF\u4E0A\u4F20\uFF1B\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u6587\u4EF6\u53D1\u7ED9\u673A\u5668\u4EBA\uFF0C\u5B83\u4F1A\u56DE\u5206\u4EAB\u94FE\u63A5\u3002</small></div>`:""}
    <div class="card"><div class="sec"><span class="chip">\u{1F9EA}</span>\u6D4B\u8BD5\u7EBF<small>\u4E09\u6761\u8DEF\u7EBF\u53EF\u5207\u6362\uFF1A\u65E7\u91D1\u5C71 / \u65B0\u52A0\u5761 / \u534E\u76DB\u987F \xB7 \u53EA\u653E\u4E00\u4E2A\u5730\u5740 \xB7 \u9650\u91CF50MB/5\u5206\u949F\u81EA\u52A8\u505C</small></div>
    <p><small>\u5E73\u65F6\u4E0D\u4E0B\u8F7D\u3001\u4E0D\u5165\u6B63\u5E38\u961F\u5217\u3001\u4E0D\u8F6C\u5B58\u3002\u4E13\u653B\u78C1\u529B/\u7535\u9A74/\u79CD\u5B50/\u76F4\u94FE\u627E\u6E90\u548C\u901F\u5EA6\uFF0C\u89C6\u9891\u64AD\u653E\u9875\u6D4B\u89E3\u6790\uFF08\u53EA\u516C\u5F00\u3001\u65E0 DRM\u3001\u65E0\u9700\u767B\u5F55\uFF09\uFF1B\u6D4B\u597D\u70B9\u300C\u8F6C\u5165\u6B63\u5E38\u961F\u5217\u300D\u624D\u6B63\u5F0F\u4E0B\u8F7D\u3002\u9009\u54EA\u6761\u8DEF\u7EBF\u54EA\u6761\u6D4B\uFF0C\u6CA1\u9009\u7684\u4E0D\u9886\uFF1B\u5207\u6362\u8DEF\u7EBF\u5730\u5740\u4FDD\u7559\u3001\u8BA1\u6570\u6E05\u96F6\u5728\u65B0\u8DEF\u7EBF\u91CD\u6D4B\u3002</small></p>
    <label><small>\u6D4B\u8BD5\u8DEF\u7EBF\uFF08\u4E09\u6761\u53EF\u5207\u6362\uFF09</small></label>
    <select id="testRoute"><option value="sfo">\u65E7\u91D1\u5C71\u8DEF\u7EBF\uFF08\u7F8E\u56FD\uFF09</option><option value="sin">\u65B0\u52A0\u5761\u8DEF\u7EBF</option><option value="was">\u534E\u76DB\u987F\u8DEF\u7EBF\uFF08\u7F8E\u56FD\uFF09</option></select>
    <textarea id="testLink" rows="2" placeholder="\u628A\u8981\u6D4B\u7684\u4E00\u4E2A\u5730\u5740\u7C98\u8D34\u5230\u8FD9\u91CC\uFF1Amagnet \u78C1\u529B / ed2k \u7535\u9A74 / \u79CD\u5B50\u76F4\u94FE / http \u76F4\u94FE / \u89C6\u9891\u7F51\u7AD9\u64AD\u653E\u9875\uFF08\u6D4B\u89E3\u6790\uFF09"></textarea>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">
    <button id="testStart" type="button">\u25B6\uFE0F \u5F00\u59CB\u6D4B\u8BD5</button>
    <button id="testPause" type="button">\u23F8\uFE0F \u6682\u505C</button>
    <button id="testResume" type="button">\u25B6\uFE0F \u7EE7\u7EED</button>
    <button id="testPromote" type="button">\u2B06\uFE0F \u8F6C\u5165\u6B63\u5E38\u961F\u5217</button>
    <button id="testDelete" type="button">\u{1F5D1}\uFE0F \u5220\u9664</button></div>
    <p id="testOut" style="min-height:26px;font-weight:600;margin:6px 0 0"></p></div>
    ${Oe?`<div class="card"><div class="storage"><span class="dot"></span><div>\u5206\u7247\u5B58\u6863\u4F4D\u7F6E\uFF1A<b>${be(Bo())}</b>${br()==="private"?"<br><small>\u4E0D\u60F3\u5206\u7247\u5237\u79C1\u804A\uFF1A\u7535\u62A5\u91CC\u5EFA\u4E00\u4E2A\u9891\u9053\uFF0C\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF08\u7ED9\u53D1\u6D88\u606F\u6743\u9650\uFF09\uFF0C\u5206\u7247\u4F1A\u81EA\u52A8\u6539\u5B58\u9891\u9053\uFF0C\u79C1\u804A\u53EA\u7559\u5B8C\u6574\u7248\u64AD\u653E/\u4E0B\u8F7D\u94FE\u63A5\u3002</small>":ul()?`<br><small>\u{1FA9E} \u53CC\u9891\u9053\u5907\u4EFD\u5DF2\u63A5\u901A\uFF1A${be(Vr())}\u3002\u6BCF\u7247\u4E24\u8FB9\u90FD\u5B58\uFF0C\u4EFB\u4E00\u9891\u9053\u51FA\u4E8B\u53E6\u4E00\u4E2A\u81EA\u52A8\u9876\u4E0A${He.running?`\uFF08\u65E7\u5206\u7247\u955C\u50CF\u56DE\u586B\u4E2D ${He.done}/${He.total} \u7247\uFF09`:""}\u3002\u4E24\u4E2A\u9891\u9053\u90FD\u522B\u5220\u3001\u522B\u6E05\u6D88\u606F\u3001\u81EA\u52A8\u5220\u9664\u4FDD\u6301\u5173\u95ED\u3002</small>`:"<br><small>\u5206\u7247\u53EA\u8FDB\u9891\u9053\uFF0C\u4F60\u7684\u79C1\u804A\u53EA\u6536\u5230\u5B8C\u6574\u7248\u64AD\u653E/\u4E0B\u8F7D\u94FE\u63A5\u3002\u60F3\u9632\u9891\u9053\u88AB\u5C01\uFF1A\u518D\u5EFA\u4E00\u4E2A\u79C1\u5BC6\u9891\u9053\u3001\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF08\u7ED9\u53D1\u6D88\u606F\u6743\u9650\uFF09\uFF0C\u4F1A\u81EA\u52A8\u63A5\u4E3A\u7B2C\u4E8C\u5907\u4EFD\u9891\u9053\uFF0C\u65E7\u5206\u7247\u540E\u53F0\u81EA\u52A8\u955C\u50CF\u8FC7\u53BB\u3002</small>"}${Kn()?`<br><small>\u{1F517} \u5730\u5740\u9891\u9053\uFF1A${be(Fr())}\uFF0C\u5B8C\u6210\u5730\u5740\u540C\u6B65\u53D1\u90A3\u91CC\uFF08\u53EA\u5730\u5740\u4E0D\u5206\u7247\uFF09\u3002</small>`:"<br><small>\u{1F517} \u60F3\u53E6\u6536\u4E00\u4EFD\u5B8C\u6210\u5730\u5740\uFF1A\u5EFA\u79C1\u5BC6\u9891\u9053\u8D77\u540D\u5E26\u300C\u5730\u5740\u300D\uFF08\u5982 \u2121example\u673A\u5668\u4EBA-\u5730\u5740\uFF09\u628A\u673A\u5668\u4EBA"+(Tt?" @"+be(Tt):"")+"\uFF08\u8BA4\u51C6\u8FD9\u4E2A\u7528\u6237\u540D\uFF0C\u522B\u52A0\u540C\u540D\u7684\u5176\u4ED6\u673A\u5668\u4EBA\uFF09\u52A0\u4E3A\u7BA1\u7406\u5458\uFF0C\u81EA\u52A8\u63A5\u4E3A\u5730\u5740\u9891\u9053\uFF0C\u53EA\u6536\u5730\u5740\u4E0D\u5B58\u5206\u7247\u3001\u4E0D\u62A2\u4E3B/\u5907\u4EFD\u3002</small>"}</div></div></div>`:""}
    <div class="card"><div class="sec"><span class="chip">\u2B06\uFE0F</span>\u4E0A\u4F20\u6587\u4EF6<small>${Wn>0?"\u4E0A\u9650 "+Nd:"\u65E0\u4E0A\u9650 \xB7 \u5206\u7247\u8F6C\u5B58"}</small></div>
    <form id="f"><input type="file" name="file" required><button>\u4E0A\u4F20\u5E76\u751F\u6210\u5206\u4EAB\u94FE\u63A5</button> <small>\u5206\u7247\u4E0A\u4F20\uFF08\u6BCF\u7247 ${Wd}MB\uFF09\uFF0C\u7A81\u7834\u7535\u62A5 20MB \u4E0B\u8F7D\u9650\u5236\uFF1B\u6587\u4EF6\u5B58\u7535\u62A5\uFF0C\u8BB0\u5F55\u5B58 Prisma</small></form>
    <p id="out"></p></div>
    <div class="card"><div class="sec"><span class="chip">\u26A1</span>\u79BB\u7EBF\u4E0B\u8F7D<small>\u78C1\u529B \xB7 \u7535\u9A74 \xB7 \u76F4\u94FE \xB7 \u5168\u7403\u89C6\u9891\u7F51\u7AD9</small></div>
    <label><small>\u4E0B\u8F7D\u7EBF\u8DEF\uFF08\u4E94\u6761\u81EA\u5E26 + \u5916\u90E8\u7EBF\u8DEF\u90FD\u53EF\u5207\u6362\uFF1B\u53EA\u5BF9 http/https \u76F4\u94FE\u548C\u89C6\u9891\u7F51\u7AD9\u89E3\u6790\u751F\u6548\uFF0C\u78C1\u529B/\u79CD\u5B50/\u7535\u9A74\u662F P2P \u76F4\u8FDE\u672C\u673A\u627E\u6E90\uFF0C\u9009\u7EBF\u8DEF\u4E5F\u4E0D\u751F\u6548\uFF09</small></label>
    <select id="dlLine"><optgroup label="\u81EA\u5E26\u7EBF\u8DEF"><option value="local"${ia()?"":" selected"}>\u534E\u76DB\u987F\uFF08\u672C\u673A\u76F4\u8FDE \xB7 \u7F8E\u56FD\uFF09</option>${ml.filter(k=>k.host).map(k=>`<option value="${be(k.id)}"${ia()&&ia().id===k.id?" selected":""}>${be(k.name)}\uFF08${be(k.country)}\uFF09</option>`).join("")}</optgroup>${Gn().length?`<optgroup label="\u5916\u90E8\u7EBF\u8DEF">${Gn().map(k=>`<option value="${be(k.id)}"${ia()&&ia().id===k.id?" selected":""}>${be(k.name)}\uFF08${be(k.country)}${k.city?" \xB7 "+be(k.city):""}\uFF09</option>`).join("")}</optgroup>`:""}</select>
    <p><small id="dlLineOut">\u5F53\u524D\u4E0B\u8F7D\u7EBF\u8DEF\uFF1A${ia()?be(ia().name)+"\uFF0C\u76F4\u94FE\u4ECE\u8FD9\u6761\u7EBF\u8DEF\u51FA\u53E3\u53D6\u6E90\u3001\u89C6\u9891\u89E3\u6790\u5148\u8D70\u8FD9\u6761":"\u534E\u76DB\u987F\u672C\u673A\u76F4\u8FDE"}\u3002\u5207\u6362\u53EA\u5F71\u54CD\u4E4B\u540E\u65B0\u5F00\u59CB/\u91CD\u8BD5\u7684\u4EFB\u52A1\uFF0C\u6B63\u5728\u4E0B\u7684\u4E0D\u65AD\u3002</small></p>
    <label><small>\u4E0B\u8F7D\u673A\u5668\uFF08\u81EA\u52A8\u5206\u6D41\uFF1A\u78C1\u529B/ed2k/torrent \u4F18\u5148\u65E7\u91D1\u5C71\u7EBF1\u6761+\u{1F3AC}\u5F71\u89C6VPS\u7EBF3\u6761\uFF08\u79BB\u7EBF\u56DEIDX\uFF09\uFF0Chttp\u8D70IDX\u4E09\u7EBF\u51719\u6761 + cf-http\u7EBF2\u6761\uFF08\u53EA\u63A5http\u76F4\u94FE\uFF09\uFF1B\u65B0\u52A0\u5761/\u534E\u76DB\u987F\u6D4B\u8BD5\u7EBF\u4ECD\u53EA\u6D4B\u901F\u3002idx\u8DEF\u7EBF-fr \u6CD5\u56FD\u65D7\u53EA\u662F\u6807\u8BB0\u533A\u5206\uFF0C\u51FA\u53E3\u5730\u533A\u672A\u5B9E\u6D4B\u3002\u5168\u5957\u534F\u8BAE\u8FB9\u4E0B\u8FB9\u8F6C\u5B58\uFF0C\u901A\u77E5\u4ECD\u4E3B\u63A7\u7EDF\u4E00\u53D1\uFF09</small></label>
    <select id="dlWorker"><option value="auto"${(x.downloadWorkerRoute||"auto")==="auto"?" selected":""}>\u81EA\u52A8\u5206\u6D41\uFF08\u78C1\u529B\u4F18\u5148\u65E7\u91D1\u5C71+\u5F71\u89C6VPS+IDX\u4E09\u7EBF+\u9999\u6E2F\u7EBF+\u7F8E\u56FDVPS+cf-http\uFF09</option><option value="was"${x.downloadWorkerRoute==="was"?" selected":""}>\u534E\u76DB\u987F\uFF08\u539F\u7EBF\uFF09</option><option value="vps-us"${x.downloadWorkerRoute==="vps-us"?" selected":""}>\u7F8E\u56FDVPS\uFF08\u7B2C\u4E09\u7EBF\uFF09</option><option value="idx"${x.downloadWorkerRoute==="idx"?" selected":""}>IDX\uFF08\u8BD5\u7528\u7EBF\uFF09</option><option value="idx-tw"${x.downloadWorkerRoute==="idx-tw"?" selected":""}>idx\u8DEF\u7EBF-tw</option><option value="idx-fr"${x.downloadWorkerRoute==="idx-fr"?" selected":""}>idx\u8DEF\u7EBF-fr</option><option value="vela-hk"${x.downloadWorkerRoute==="vela-hk"?" selected":""}>\u9999\u6E2F\u7EBF</option><option value="cf-http"${x.downloadWorkerRoute==="cf-http"?" selected":""}>cf-http\u7EBF\uFF08\u53EAhttp\u76F4\u94FE\uFF09</option><option value="vps-film"${x.downloadWorkerRoute==="vps-film"?" selected":""}>\u{1F3AC} \u5F71\u89C6VPS\u7EBF\uFF08\u53EA\u78C1\u529B/ed2k/torrent\uFF09</option><option value="uk-test"${x.downloadWorkerRoute==="uk-test"?" selected":""}>\u65E7\u91D1\u5C71\u7EBF\uFF08\u53EA\u78C1\u529B/ed2k/torrent\uFF0C\u65E5\u6D41\u91CF5GB\u5C01\u9876\uFF09</option></select>
    <p><small id="dlWorkerOut">\u5F53\u524D\uFF1A${x.downloadWorkerRoute==="sin"?"\u65B0\u52A0\u5761\u5DF2\u5220\uFF0C\u81EA\u52A8\u5206\u6D41\u4E09\u7EBF":x.downloadWorkerRoute==="vps-us"?"\u7F8E\u56FDVPS\u7B2C\u4E09\u7EBF":x.downloadWorkerRoute==="idx-tw"?"idx\u8DEF\u7EBF-tw":x.downloadWorkerRoute==="idx-fr"?"idx\u8DEF\u7EBF-fr":x.downloadWorkerRoute==="vela-hk"?"\u9999\u6E2F\u7EBF":x.downloadWorkerRoute==="cf-http"?"cf-http\u7EBF":x.downloadWorkerRoute==="vps-film"?"\u{1F3AC} \u5F71\u89C6VPS\u7EBF":x.downloadWorkerRoute==="uk-test"?"\u65E7\u91D1\u5C71\u7EBF":x.downloadWorkerRoute==="idx"?"IDX\u8BD5\u7528\u7EBF":x.downloadWorkerRoute==="was"?"\u534E\u76DB\u987F\u539F\u7EBF":"\u81EA\u52A8\u5206\u6D41"}\u3002\u5207\u6362\u53EA\u5F71\u54CD\u4E4B\u540E\u65B0\u4EFB\u52A1\u3002</small></p>
    <form id="of" onsubmit="return false"><textarea id="linkInput" name="link" rows="4" placeholder="\u628A\u5730\u5740\u7C98\u8D34\u5230\u8FD9\u91CC\uFF0C\u53EF\u4E00\u6B21\u7C98\u591A\u4E2A\uFF08\u65E0\u6570\u91CF\u4E0A\u9650\uFF0C\u6362\u884C\u6216\u7A7A\u683C\u5206\u9694\uFF0C\u5168\u90E8\u5165\u961F\uFF09\uFF1Aed2k \u7535\u9A74 / magnet \u78C1\u529B / http \u76F4\u94FE / \u89C6\u9891\u7F51\u7AD9\u64AD\u653E\u9875\uFF08YouTube/TikTok/Instagram/X/B\u7AD9\u7B49\u5168\u7403\u7AD9\u70B9\uFF0C\u53EA\u516C\u5F00\u65E0DRM\uFF09/ thunder \u8FC5\u96F7" required></textarea>
    <button id="offlineBtn" type="submit">\u5F00\u59CB\u79BB\u7EBF\u4E0B\u8F7D</button> <small>\u670D\u52A1\u5668\u5148\u4E0B\u597D\uFF0C\u81EA\u52A8\u8F6C\u5B58\u7535\u62A5\u5E76\u5728\u673A\u5668\u4EBA\u91CC\u56DE\u4E0B\u8F7D\u5730\u5740\uFF1B${Wn>0?"\u4E0A\u9650 "+Nd:"\u5927\u5C0F\u65E0\u4E0A\u9650\uFF0C\u8FB9\u4E0B\u8FB9\u8F6C\u5B58\u3001\u6392\u961F\u4E0B\u8F7D"}\u3002\u89C6\u9891\u7F51\u7AD9\u53EA\u89E3\u6790\u516C\u5F00\u3001\u65E0 DRM\u3001\u65E0\u9700\u767B\u5F55/\u4ED8\u8D39\u7684\u5185\u5BB9\uFF0C\u4ED8\u8D39/\u4F1A\u5458/\u79C1\u5BC6/\u76F4\u64AD\u4F1A\u660E\u786E\u62D2\u7EDD\u3002\u4E5F\u53EF\u4EE5\u76F4\u63A5\u628A\u5730\u5740\u53D1\u7ED9\u673A\u5668\u4EBA\u3002</small></form>
    <p id="oout" style="min-height:26px;font-weight:600;margin:10px 0 0"></p>
    <p><small id="odisk"></small></p>
    <div class="traffic" id="otraffic"><div class="traffic-head"><span class="ticon">\u{1F4CA}</span>\u670D\u52A1\u5668\u6D41\u91CF\uFF08\u5168\u7EBF\u8DEF\u6C47\u603B\uFF09<small>\u5404\u7EBF\u7F51\u5361\u5B9E\u6D4B \xB7 \u5FC3\u8DF3\u4E0A\u62A5\u6C47\u603B</small></div><small>\u7EDF\u8BA1\u4E2D\u2026</small></div>
    <p id="otaskerr" style="margin:4px 0 0"></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">
    <button id="resumeAllBtn" type="button">\u25B6\uFE0F \u4E00\u952E\u5168\u90E8\u4E0B\u8F7D</button>
    <button id="pauseAllBtn" type="button">\u23F8\uFE0F \u4E00\u952E\u5168\u90E8\u6682\u505C\u540E\u81EA\u52A8\u5165\u961F</button>
    <button id="failedCleanupBtn" type="button">\u{1F9F9} \u6E05\u7406\u5931\u8D25</button>
    <span class="totalspeed" id="totalSpeed" title="\u5168\u90E8\u4E0B\u8F7D\u4E2D\u4EFB\u52A1\u5B9E\u65F6\u901F\u5EA6\u5408\u8BA1">\u26A1 \u603B\u901F\u5EA6 0 KB/s</span>
    <small>\u5168\u90E8\u6682\u505C\u90FD\u4F1A\u81EA\u52A8\u52A0\u5165\u6392\u961F\uFF08\u542B\u624B\u52A8\u6682\u505C\uFF0C\u65AD\u70B9\u4FDD\u7559\uFF09\uFF1B\u5168\u90E8\u4E0B\u8F7D = \u5DF2\u53D6\u6D88/\u5931\u8D25\u7684\u91CD\u65B0\u6392\u961F\u3002\u81EA\u52A8\u5206\u6D41\u540C\u65F6\u4E0B\u591A\u6761\uFF08\u65E7\u91D1\u5C711/\u5F71\u89C6VPS3/IDX\u4E09\u7EBF9/\u7F8E\u56FDVPS2/cf-http2\uFF09\uFF0C\u5176\u4F59\u7D2B\u8272\u6392\u961F\u3002</small></div>
    <div class="dedupelog" id="odedupe">\u23ED\uFE0F \u5DF2\u5254\u9664 \u2026 \u6761</div>
    <div id="ofailedCleanup" style="display:none;margin:8px 0"></div>
    <div id="otasks"><p><small>\u23F3 \u4EFB\u52A1\u52A0\u8F7D\u4E2D\u2026</small></p></div>
    <form id="tf" style="margin-top:12px"><input type="file" name="torrent" accept=".torrent" required>
    <button>\u4E0A\u4F20\u79CD\u5B50\u6587\u4EF6\u79BB\u7EBF\u4E0B\u8F7D</button> <small>.torrent \u79CD\u5B50\u4E5F\u53EF\u4EE5\u76F4\u63A5\u53D1\u7ED9\u673A\u5668\u4EBA\u3002</small></form></div>
    <div class="card" id="odoneWrap" style="display:none"><div class="sec fold-head" id="odoneHead"><span class="chip">\u2705</span>\u5DF2\u4E0B\u8F7D\u5B8C\u6210<span class="cnt" id="odoneCnt">0</span><span class="arrow">\u25BE</span></div><div id="odone" class="fold-body"></div></div>
    <div class="card"><div class="sec fold-head" id="recentHead"><span class="chip">\u{1F558}</span>\u6700\u8FD1\u5206\u4EAB<span class="cnt" id="recentCnt">\u2026</span><span class="arrow">\u25BE</span></div><div id="recentList" class="fold-body">${r}</div></div>
    <div class="page-end">\u2014 \u5230\u5E95\u4E86 \u2014</div>
    <script>const CHUNK=${yr};
    const $=id=>document.getElementById(id);
    const f=$('f'),out=$('out'),of=$('of'),tf=$('tf'),oout=$('oout'),otasks=$('otasks'),otaskerr=$('otaskerr'),linkInput=$('linkInput');
    const dlWorker=$('dlWorker');if(dlWorker)dlWorker.onchange=async()=>{const o=$('dlWorkerOut');o.textContent='\u4FDD\u5B58\u4E0B\u8F7D\u673A\u5668\u2026';
      const r=await fetch('/api/download-worker',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({route:dlWorker.value})});
      const j=await r.json().catch(()=>({}));o.textContent=j.ok?('\u2705 \u4E0B\u8F7D\u673A\u5668\u5DF2\u5207\u6362\uFF1A'+j.name):('\u274C '+(j.error||'\u4FDD\u5B58\u5931\u8D25'));}
    const dlLine=$('dlLine');if(dlLine)dlLine.onchange=async()=>{const o=$('dlLineOut');o.textContent='\u4FDD\u5B58\u4E0B\u8F7D\u7EBF\u8DEF\u2026';
      try{const r=await fetch('/api/download-line',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:dlLine.value})});
      const j=await r.json().catch(()=>({}));o.textContent=j.ok?('\u2705 \u4E0B\u8F7D\u7EBF\u8DEF\u5DF2\u5207\u6362\uFF1A'+j.name+'\uFF08\u76F4\u94FE/\u89C6\u9891\u89E3\u6790\u751F\u6548\uFF0C\u78C1\u529B/\u7535\u9A74\u4ECD\u672C\u673A\u76F4\u8FDE\uFF09'):('\u274C '+(j.error||'\u4FDD\u5B58\u5931\u8D25'));}
      catch(e){o.textContent='\u274C '+e.message}};
    f.onsubmit=async e=>{e.preventDefault();const file=f.querySelector('input[type=file]').files[0];
    const btn=f.querySelector('button');
    if(!file){out.textContent='\u274C \u5148\u9009\u6587\u4EF6\u518D\u70B9\u4E0A\u4F20';return;}
    if(btn.disabled)return;
    btn.disabled=true;const btnTxt=btn.textContent;btn.textContent='\u4E0A\u4F20\u4E2D\u2026\u522B\u5173\u9875\u9762';
    out.textContent='\u23F3 \u5F00\u59CB\u4E0A\u4F20 '+file.name+'\uFF08'+(file.size/1048576).toFixed(1)+'MB\uFF09\uFF0C\u7B2C\u4E00\u7247\u53D1\u9001\u4E2D\u2026';
    out.scrollIntoView({block:'center',behavior:'smooth'});
    const chunks=[];let done=0;
    const postChunk=fd=>new Promise((resolve,reject)=>{const x=new XMLHttpRequest();
      x.open('POST','/api/upload-chunk');x.timeout=180000;
      x.upload.onprogress=ev=>{if(ev.lengthComputable)out.textContent='\u23F3 \u4E0A\u4F20\u4E2D\u2026 '+Math.min(99,Math.round((done+ev.loaded)/file.size*100))+'%\uFF08'+chunks.length+' \u7247\u5DF2\u8F6C\u5B58\u7535\u62A5\uFF09';};
      x.onload=()=>{let j=null;try{j=JSON.parse(x.responseText)}catch{}resolve({status:x.status,j});};
      x.onerror=()=>reject(new Error('\u7F51\u7EDC\u4E2D\u65AD'));x.ontimeout=()=>reject(new Error('\u7B49\u592A\u4E45\u6CA1\u56DE\u5E94'));x.send(fd);});
    const up=async(start,end,idx,total)=>{
      let lastErr='';for(let a=0;a<3;a++){try{
        const fd=new FormData();fd.append('chunk',file.slice(start,end),file.name);
        fd.append('partIndex',idx);fd.append('partTotal',total);
        const {status,j}=await postChunk(fd);
        if(status===413&&end-start>262144){const mid=start+Math.floor((end-start)/2);await up(start,mid,idx,total);await up(mid,end,idx,total);return;}
        if(j&&j.ok){chunks.push(j.chunk);done+=end-start;out.textContent='\u23F3 \u4E0A\u4F20\u4E2D\u2026 '+Math.round(done/file.size*100)+'%\uFF08'+chunks.length+' \u7247\u5DF2\u8F6C\u5B58\u7535\u62A5\uFF09';return;}
        lastErr=(j&&j.error)||('\u670D\u52A1\u5668\u8FD4\u56DE '+status);}catch(e){lastErr=e.message}
        out.textContent='\u26A0\uFE0F \u7B2C '+(idx+1)+' \u7247\u6CA1\u6210\uFF08'+lastErr+'\uFF09\uFF0C\u91CD\u8BD5 '+(a+1)+'/3\u2026';await new Promise(r=>setTimeout(r,1500));}
      throw new Error('\u5206\u7247\u4E0A\u4F20\u5931\u8D25\uFF1A'+lastErr+'\uFF08\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\uFF09');};
    try{const total=Math.max(1,Math.ceil(file.size/CHUNK));
      for(let i=0;i<total;i++)await up(i*CHUNK,Math.min(file.size,(i+1)*CHUNK),i,total);
      out.textContent='\u23F3 \u5206\u7247\u5168\u5230\uFF0C\u5408\u5E76\u8BB0\u5F55\u4E2D\u2026';
      const r=await fetch('/api/upload-complete',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({fileName:file.name,mimeType:file.type||null,sizeBytes:file.size,chunks})});
      const j=await r.json().catch(()=>({}));if(!j.url)throw new Error(j.error||'\u751F\u6210\u94FE\u63A5\u5931\u8D25');
      out.innerHTML='\u2705 \u4E0B\u8F7D\u5730\u5740\uFF1A<a href="'+j.downloadUrl+'">'+j.downloadUrl+'</a><br>\u{1F517} \u5206\u4EAB\u9875\uFF1A<a href="'+j.url+'">'+j.url+'</a>';
      loadRecent();
    }catch(err){out.textContent='\u274C '+err.message}
    finally{btn.disabled=false;btn.textContent=btnTxt;}};
    // \u6298\u53E0\u533A\uFF1A\u9ED8\u8BA4\u6536\u8D77\u53EA\u663E\u793A\u6761\u6570\u4E0D\u5360\u5730\u65B9\uFF0C\u70B9\u6807\u9898\u5C55\u5F00/\u6536\u8D77\uFF0C\u72B6\u6001\u8BB0 localStorage
    const initFold=(key,headId,bodyId)=>{const head=$(headId),body=$(bodyId);if(!head||!body)return;
      const apply=open=>{head.classList.toggle('open',open);body.classList.toggle('open',open);};
      apply((()=>{try{return localStorage.getItem(key)==='1';}catch{return false;}})()); // \u6298\u53E0\u72B6\u6001\u8BFB\u4E0D\u5230\u4E5F\u4E0D\u80FD\u62D6\u6B7B\u6574\u6BB5\u811A\u672C\uFF08\u4EFB\u52A1/\u8DEF\u7EBF\u4E0D\u663E\u793A\uFF09
      head.addEventListener('click',()=>{const open=!body.classList.contains('open');apply(open);
        try{localStorage.setItem(key,open?'1':'0');}catch{}
        if(open&&bodyId==='odone'&&typeof loadTasks==='function')loadTasks();});};
    initFold('fold-odone','odoneHead','odone');
    initFold('fold-recent','recentHead','recentList');
    // \u4ECA\u65E5\u5404\u7EBF\u8DEF\u6D41\u91CF\u6298\u53E0\uFF1Aotraffic \u6BCF\u8F6E\u8F6E\u8BE2\u91CD\u6E32\u67D3\uFF0C\u7528\u4E8B\u4EF6\u59D4\u6258\u7ED1\u4E00\u6B21\uFF0C\u5C55\u5F00\u72B6\u6001\u8BB0 localStorage
    {const ot=$('otraffic');if(ot)ot.addEventListener('click',e=>{const head=e.target.closest('#trafficLinesHead');if(!head)return;
      const body=$('trafficLinesBody');if(!body)return;const open=!body.classList.contains('open');
      head.classList.toggle('open',open);body.classList.toggle('open',open);head.setAttribute('aria-expanded',open);
      try{localStorage.setItem('fold-traffic-lines',open?'1':'0');}catch{}});}
    const escH=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const stTxt={downloading:'\u2B07\uFE0F \u4E0B\u8F7D\u4E2D',queued:'\u23F3 \u6392\u961F',uploading:'\u{1F4E4} \u8F6C\u5B58\u7535\u62A5\u4E2D',done:'\u2705 \u5B8C\u6210',failed:'XXX \u51FA\u9519',cancelled:'\u{1F6AB} \u5DF2\u53D6\u6D88',paused:'\u23F8\uFE0F \u5DF2\u6682\u505C'};
    let recentRows=[],recentShowAll=false;
    function renderRecent(){const rows=recentRows;
      const dwb=w=>w==='sin'?'<span class="workerbadge sin"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/sg.png" alt="">\u65B0\u52A0\u5761\u7EBF\u4E0B</span>':w==='vps-us'?'<span class="workerbadge vps"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/us.png" alt="">\u7F8E\u56FDVPS\u7EBF\u4E0B</span>':w==='idx-tw'?'<span class="workerbadge idxtw"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/tw.png" alt="">idx\u8DEF\u7EBF-tw</span>':w==='idx-fr'?'<span class="workerbadge idxfr"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/fr.png" alt="">idx\u8DEF\u7EBF-fr</span>':w==='vela-hk'?'<span class="workerbadge velahk"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/hk.png" alt="">\u9999\u6E2F\u7EBF\u4E0B</span>':w==='cf-http'?'<span class="workerbadge cfhttp">\u2601\uFE0F cf-http\u7EBF\u4E0B</span>':w==='vps-film'?'<span class="workerbadge vpsfilm">\u{1F3AC} \u5F71\u89C6VPS\u7EBF\u4E0B</span>':w==='uk-test'?'<span class="workerbadge uksfo"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/us.png" alt="">\u65E7\u91D1\u5C71\u7EBF\u4E0B</span>':w==='idx'?'<span class="workerbadge idx">IDX\u7EBF\u4E0B</span>':w==='was'?'<span class="workerbadge was"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/us.png" alt="">\u534E\u76DB\u987F\u7EBF\u4E0B</span>':'';
      const shown=recentShowAll?rows:rows.slice(0,30);
      $('recentList').innerHTML=(shown.map(x=>'<div class="row"><div>'+dwb(x.downloadWorker)+'<a href="/s/'+x.code+'">'+escH(x.name)+'</a><br><small>'
        +(x.size?(Number(x.size)/1048576).toFixed(2)+' MB':'-')+' \xB7 \u4E0B\u8F7D '+x.downloads
        +(x.createdAt?' \xB7 '+new Date(x.createdAt).toLocaleString('zh-CN'):'')
        +'</small></div><a class="btn" href="/d/'+x.code+'">\u4E0B\u8F7D</a></div>').join('')
        +(rows.length>30?'<button type="button" id="recentMore" style="width:100%;margin-top:8px">'+(recentShowAll?'\u6536\u8D77\uFF0C\u53EA\u770B\u6700\u8FD1 30 \u6761':'\u663E\u793A\u5168\u90E8 '+rows.length+' \u6761')+'</button>':''))
        ||'<p><small>\u8FD8\u6CA1\u6709\u6587\u4EF6\uFF0C\u4E0A\u4F20\u4E00\u4E2A\u6216\u7ED9\u673A\u5668\u4EBA\u53D1\u6587\u4EF6\u3002</small></p>';
      const more=$('recentMore');if(more)more.onclick=()=>{recentShowAll=!recentShowAll;renderRecent();};}
    async function loadRecent(){if(window.__lrBusy)return;window.__lrBusy=true;try{const r=await fetch('/api/files');const rows=await r.json().catch(()=>null);
      if(!Array.isArray(rows)){setTimeout(loadRecent,10000);return;} // \u67E5\u7A7A\u91CD\u8BD5\uFF0C\u4E0D\u6E32\u67D3\u62100
      recentRows=rows;$('recentCnt').textContent=rows.length;renderRecent();
      }catch{}finally{window.__lrBusy=false;}}
    const fmtTotalSpeed=n=>{n=Math.max(0,Math.round(Number(n)||0));
      return '\u26A1 \u603B\u901F\u5EA6 '+n.toLocaleString()+' KB/s'+(n>=1024?' ('+(n/1024).toFixed(1)+' MB/s)':'');};
    async function loadTotalSpeed(){if(document.hidden||window.__tsBusy)return;window.__tsBusy=true;
      // \u5355\u98DE\uFF1A\u8D26\u672C\u6162\u65F6\u6BCF\u79D2\u65B0\u8BF7\u6C42\u4F1A\u5728\u8FDE\u63A5\u6C60\u6392\u961F\u8D8A\u5835\u8D8A\u6B7B\uFF082026-12-25 health 30\u79D2\u8D85\u65F6\u5B9E\u8BC1\uFF09
      try{const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),4000);
        const r=await fetch('/api/offline/total-speed?t='+Date.now(),{cache:'no-store',signal:ctl.signal});clearTimeout(tm);
        const j=await r.json().catch(()=>null);
        if(j&&j.ok&&$('totalSpeed'))$('totalSpeed').textContent=fmtTotalSpeed(j.totalKBs);
        const pr=j&&j.probe; // \u6D4B\u6E90\u5B9E\u7EBF3\u79D2\u5B9E\u65F6\uFF1A\u5F53\u524D\u5730\u5740+\u901F\u5EA6+\u4E0B\u4E00\u6761\uFF08\u4E0D\u7B4930\u79D2\u4EFB\u52A1\u5237\u65B0\uFF09
        if(pr&&$('probeLiveTitle')){$('probeLiveTitle').textContent=pr.online?(pr.idle?'\u8FDE\u7EED\u8F6E\u6D4B \xB7 \u4E0B\u4E00\u6761\u9A6C\u4E0A\u6D4B':'\u5B9E\u65F6\u6D4B\u6E90\u4E2D'):'\u6D4B\u6E90\u7EBF\u79BB\u7EBF \xB7 \u7B49\u5FC3\u8DF3';
          if($('probeLiveDetail'))$('probeLiveDetail').textContent=(pr.online&&!pr.idle?'\u6B63\u5728\u6D4B\uFF1A'+(pr.name||'\u6392\u961F\u5730\u5740')+(pr.from?'\uFF08'+pr.from+'\uFF09':'')+(pr.cycle?' \xB7 \u7B2C'+pr.cycle+'\u8F6E\u8F6E\u6D4B':' \xB7 \u7B2C'+(pr.attempts||1)+'/3\u6B21')+' \xB7 ':(pr.queue?'\u6392\u961F'+(pr.queue.queued||0)+'\u6761\uFF08\u5DF2\u6D4B\u901A'+(pr.queue.verified||0)+' \xB7 \u5DF2\u653E\u884C'+(pr.queue.exhausted||0)+' \xB7 \u7B49\u91CD\u8BD5'+(pr.queue.waiting||0)+'\uFF09\xB7 ':'\u53EA\u6D4B\u6E90\u4E0D\u4E0B\u8F7D \xB7 \u8FDE\u7EED\u6D4B\u4E0B\u4E00\u6761 \xB7 '))
            +'\u26A1 '+(pr.speedKbs||0)+' KB/s \xB7 \u5DF2\u6D4B'+(pr.probed||0)+' \xB7 \u6D4B\u901A'+(pr.verified||0)+' \xB7 \u6CA1\u6E90'+(pr.failed||0)+' \xB7 \u5220\u9664'+(pr.deleted||0)
            +(pr.last?' \xB7 \u4E0A\u6761'+(pr.last.ok?'\u{1F680}\u6D4B\u901A\u5DF2\u6254\u4E0B\u8F7D\u7EBF \xB7 \u6D4B\u901F '+(pr.last.speedKbs||0)+' KB/s':'\u6CA1\u627E\u5230\u6E90'):'');}
        }catch{}finally{window.__tsBusy=false;}}
    async function loadTasks(force){if(window.__ltBusy)return;
      // \u9996\u8F7D/\u5F3A\u5236\u5237\u65B0\u7EDD\u4E0D\u56E0\u6EDA\u52A8\u624B\u52BF\u88AB\u65E0\u9650\u63A8\u8FDF\uFF082026-12-25 \u5361\u300C\u4EFB\u52A1\u52A0\u8F7D\u4E2D\u300D\uFF1A
      // touchcancel \u6CA1\u590D\u4F4D __touching \u65F6\u65E7\u903B\u8F91\u6BCF1.6\u79D2\u81EA\u63A8\u8FDF\uFF0C\u6C38\u8FDC\u4E0D\u53D1\u8BF7\u6C42\uFF09\uFF1B
      // \u53EA\u6709\u5DF2\u6709\u5185\u5BB9\u540E\u7684\u5B9A\u65F6\u5237\u65B0\u624D\u5728\u6EDA\u52A8\u4E2D\u77ED\u6682\u8BA9\u8DEF\uFF0C\u4E14\u6700\u591A\u8BA9\u8DEF\u7EA65\u79D2\u3002
      const __loaded=!!window.__ltLoaded;
      if(__loaded&&!force&&(window.__touching||Date.now()-(window.__lastScroll||0)<1200)
        &&Date.now()-(window.__ltDeferSince||(window.__ltDeferSince=Date.now()))<5000){
        clearTimeout(window.__ltTimer);window.__ltTimer=setTimeout(loadTasks,1600);return;}
      window.__ltDeferSince=0;window.__ltBusy=true;
      try{const __ctl=new AbortController();const __tm=setTimeout(()=>__ctl.abort(),12000);
      const r=await fetch('/api/offline?t='+Date.now(),{cache:'no-store',signal:__ctl.signal});
      clearTimeout(__tm);const j=await r.json().catch(()=>null);
      if(!j||!Array.isArray(j.tasks))throw new Error('\u670D\u52A1\u5668\u8FD4\u56DE\u5F02\u5E38 '+r.status);
      window.__ltRetry=0;
      otaskerr.innerHTML='';
      if(!j.tasksStale||Number(j.dedupeCount)>0)
        $('odedupe').textContent='\u23ED\uFE0F \u5DF2\u5254\u9664 '+(Number(j.dedupeCount)||0).toLocaleString()+' \u6761';
      if(j.engine&&j.engine.disk)$('odisk').textContent='\u670D\u52A1\u5668\u53EF\u7528\u7A7A\u95F4 '+j.engine.disk.freeMB+'MB\uFF08\u6301\u4E45\u5377\u5171 '+j.engine.disk.totalMB+'MB\uFF09\uFF1B\u5927\u6587\u4EF6\u81EA\u52A8\u8FB9\u4E0B\u8FB9\u8F6C\u5B58\uFF0C\u4E0D\u5360\u6EE1\u7A7A\u95F4\u3002'+(j.mem?' \u5185\u5B58 '+j.mem.rssMB+'MB\uFF08\u5806 '+j.mem.heapMB+'MB'+(j.mem.level==='high'?'\uFF0C\u5DF2\u81EA\u52A8\u6E05\u7F13\u5B58\u4FDD\u547D':j.mem.level==='warn'?'\uFF0C\u504F\u9AD8\u770B\u62A4\u4E2D':'\uFF0C\u6B63\u5E38')+'\uFF09':'');
      if(j.traffic){const fm=n=>{n=Number(n)||0;return n>=1073741824?(n/1073741824).toFixed(2)+'GB':n>=1048576?(n/1048576).toFixed(1)+'MB':n>=1024?(n/1024).toFixed(1)+'KB':n+'B'};
        const card=(ico,label,x)=>'<div class="tcard"><span class="tico">'+ico+'</span><b>'+label+' '+fm(x.total)+'</b><small><span class="dn">\u2B07 \u4E0B\u8F7D '+fm(x.rx)+'</span><br><span class="up">\u2B06 \u4E0A\u4F20 '+fm(x.tx)+'</span></small></div>';
        const pct=n=>j.traffic.today.total?Math.round((Number(n)||0)/j.traffic.today.total*100)+'%':'\u2014';
        const tlines=(j.traffic.lines||[]).map(l=>{
          const hb=l.online?'\u{1F7E2}':(l.heartbeatAt?'\u26AA \u79BB\u7EBF\xB7\u6700\u540E\u5FC3\u8DF3 '+new Date(l.heartbeatAt).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'\u26AA');
          const cap=l.capped?' \u26A0\uFE0F\u4ECA\u65E5\u5DF2\u8FBE\u5C01\u9876\u4F11\u606F':(l.id==='uk-test'?'\uFF08\u65E5\u5C01\u98765GB\uFF09':'');
          const wait=l.reported===false?' \xB7 \u6D41\u91CF\u5F85\u4E0A\u62A5\uFF08\u62C9\u65B0\u4EE3\u7801\u540E\u81EA\u52A8\u6709\uFF09':'';
          const probe=l.id==='idx-ts-probe';
          return '<div class="rrow"'+(probe?' style="background:linear-gradient(145deg,rgba(45,212,191,.22),rgba(20,184,166,.10));border:1px solid #2dd4bf;border-radius:10px;padding:6px 8px;box-shadow:0 0 12px rgba(45,212,191,.45)"':'')+'><span>'+hb+' '+(probe?'<span class="workerbadge probe">\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF \xB7 \u72EC\u4E00\u65E0\u4E8C</span> '+(l.probe?(l.probe.idle?'\u5B9E\u65F6\u5F85\u547D \xB7 \u7B49\u65B0\u5730\u5740':'\u5B9E\u65F6\u6D4B\u6E90\u4E2D\uFF1A'+escH(l.probe.name||'')+' \u7B2C'+(l.probe.attempts||1)+'/3\u6B21')+' \xB7 \u26A1'+(l.probe.speedKbs||0)+' KB/s \xB7 \u5DF2\u6D4B'+(l.probe.probed||0)+' \u6D4B\u901A'+(l.probe.verified||0)+' \u6CA1\u6E90'+(l.probe.failed||0)+' \u5220\u9664'+(l.probe.deleted||0)+(l.probe.last?' \xB7 \u4E0A\u6761'+(l.probe.last.ok?'\u{1F680}\u6D4B\u901A\u6254\u4E0B\u8F7D\u7EBF':'\u6CA1\u627E\u5230\u6E90'):''):'\u53EA\u6D4B\u6E90\u4E0D\u4E0B\u8F7D \xB7 \u6D4B\u901A\u6254\u4E0B\u8F7D\u7EBF\u4F18\u5148')+'':escH(l.name))+cap+wait+'</span><b>'+fm(l.today.total)+' \xB7 '+pct(l.today.total)+'</b></div>'
            +'<div class="rrow"><span><small>\u2B07 \u4E0B\u8F7D '+fm(l.today.rx)+'\u3000\u2B06 \u4E0A\u4F20 '+fm(l.today.tx)+'\u3000\u672C\u5468 '+fm(l.week.total)+'\u3000\u672C\u6708 '+fm(l.month.total)+'\u3000\u672C\u5E74 '+fm((l.year||l.month).total)+'\u3000\u7D2F\u8BA1 '+fm((l.cumulative||l.year||l.month).total)+'</small></span></div>';
        }).join('');
        const tOpen=(()=>{try{return localStorage.getItem('fold-traffic-lines')==='1';}catch{return false;}})();
        const __thtml='<div class="traffic-head"><span class="ticon">\u{1F4CA}</span>\u670D\u52A1\u5668\u6D41\u91CF\uFF08\u5168\u7EBF\u8DEF\u6C47\u603B\uFF09<span class="eq"><i></i><i></i><i></i><i></i></span><small>\u5404\u7EBF\u7F51\u5361\u5B9E\u6D4B \xB7 \u5FC3\u8DF3\u4E0A\u62A5\u6C47\u603B</small></div><div class="traffic-grid">'
          +card('\u2600\uFE0F','\u4ECA\u65E5',j.traffic.today)+card('\u{1F4C6}','\u672C\u5468',j.traffic.week)+card('\u{1F319}','\u672C\u6708',j.traffic.month)+card('\u{1F5D3}\uFE0F','\u672C\u5E74',j.traffic.year||j.traffic.month)+card('\u267E\uFE0F','\u7D2F\u8BA1\u603B\u8BA1',j.traffic.cumulative||j.traffic.year||j.traffic.month)+'</div>'
          +(j.traffic.play?'<div class="troute" style="margin-top:8px"><div class="rhead">\u{1F3AC} \u5916\u90E8\u64AD\u653E\u6D41\u91CF\uFF08\u5DF2\u542B\u5728\u603B\u6D41\u91CF\u91CC\uFF0C\u4E0D\u91CD\u590D\u8BA1\uFF09</div><div class="rrow"><span><small>\u4ECA\u65E5 '+fm(j.traffic.play.today)+'\u3000\u672C\u5468 '+fm(j.traffic.play.week)+'\u3000\u672C\u6708 '+fm(j.traffic.play.month)+'\u3000\u672C\u5E74 '+fm(j.traffic.play.year)+'\u3000\u7D2F\u8BA1 '+fm(j.traffic.play.cumulative)+'</small></span></div>'
          +((j.traffic.playAssemblers||[]).length?'<div class="rhead" style="margin-top:6px">\u{1F39E}\uFE0F \u5916\u90E8\u64AD\u653E\u7EC4\u88C5\u7EBF\uFF08'+j.traffic.playAssemblers.length+' \u6761\uFF09</div>'+j.traffic.playAssemblers.map(a=>'<div class="rrow"><span>'+(a.healthy?'\u{1F7E2}':'\u{1F534}')+' '+escH(a.name)+(a.healthy?'':' \xB7 \u4E0D\u5065\u5EB7')+'</span><b>\u4ECA\u65E5\u64AD\u653E '+fm(a.todayPlay)+'</b></div>').join(''):'')
          +'</div>':'')
          +(j.traffic.tvEstimate?'<div class="troute" style="margin-top:8px"><div class="rhead">\u{1F4FA} \u7535\u89C6\u4F30\u7B97\u6D41\u91CF\uFF08\u76F4\u8FDE\u5B98\u65B9\u6E90\uFF0C\u6309\u65F6\u957F\xD7\u7801\u7387\u4F30\u7B97\uFF0C\u4E0D\u8BA1\u5165\u603B\u6D41\u91CF\uFF09</div><div class="rrow"><span><small>\u4ECA\u65E5 '+fm(j.traffic.tvEstimate.today)+'\u3000\u672C\u5468 '+fm(j.traffic.tvEstimate.week)+'\u3000\u672C\u6708 '+fm(j.traffic.tvEstimate.month)+'\u3000\u672C\u5E74 '+fm(j.traffic.tvEstimate.year)+'\u3000\u7D2F\u8BA1 '+fm(j.traffic.tvEstimate.cumulative)+'<br>\u53E3\u5F84\uFF1A1080p\u6863 5Mbps \xB7 720p\u6863 2.5Mbps \xB7 \u5176\u4ED6 1.2Mbps\uFF0C\u64AD\u653E\u65F6\u957F\u4F30\u7B97</small></span></div></div>':'')
          +'<div class="troute"><div class="rhead fold-head'+(tOpen?' open':'')+'" id="trafficLinesHead" role="button" tabindex="0" aria-expanded="'+tOpen+'">\u{1F50E} \u4ECA\u65E5\u5404\u7EBF\u8DEF\u6D41\u91CF<span class="cnt">'+(j.traffic.lines||[]).length+' \u6761\u7EBF</span><span class="arrow">\u