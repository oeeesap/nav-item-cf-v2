var __dk=[90,17,195,7,158,66,109,24].map(function(b,i){return b^[3,119,43,208,81,138,4,190][i]^[41,64,150,31,99,220,53,128][i]});function __d(s){var b=Buffer.from(s,"base64");for(var i=0;i<b.length;i++)b[i]^=__dk[i%__dk.length];return b.toString("utf8")}
"use strict";var Z=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var it=Z((Na,rt)=>{"use strict";var tt=e=>e==="sin"?'<span class="dwbadge sin"><img src="https://flagcdn.com/w40/sg.png" alt="">\u65B0\u52A0\u5761\u7EBF\u4E0B</span>':e==="vps-us"?'<span class="dwbadge vps"><img src="https://flagcdn.com/w40/us.png" alt="">\u7F8E\u56FDVPS\u7EBF\u4E0B</span>':e==="was"?'<span class="dwbadge was"><img src="https://flagcdn.com/w40/us.png" alt="">\u534E\u76DB\u987F\u7EBF\u4E0B</span>':"",$t=/(?:\bS\d{1,2}E\d{1,3}\b|第\s*\d{1,4}\s*[集话回]|\bEP?\d{1,4}\b|Season\s*\d+|全\d+集)/i;function _t(e){return $t.test(String(e||""))?"series":"movie"}function en(e){let t=String(e||""),n=t.match(/\bS(\d{1,2})E(\d{1,3})\b/i)||t.match(/第\s*(\d{1,4})\s*([集话回])/)||t.match(/\bEP?(\d{1,4})\b/i);return n?n[2]&&/^\d+$/.test(n[2])?`S${n[1]}E${n[2]}`:n[2]?`\u7B2C${n[1]}${n[2]}`:`EP${n[1]}`:""}function tn(e){let t=String(e||"").match(/(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/);return t?t[1]:""}function nn(e){let t=String(e||"");return/2160p|4K|UHD/i.test(t)?"4K":/1080p|FHD/i.test(t)?"1080p":/720p/i.test(t)?"720p":/480p/i.test(t)?"480p":/HDR/i.test(t)?"HDR":""}function an(e){let t=String(e||"").replace(/\.[a-z0-9]{2,5}$/i,"");return t=t.replace(/\[[^\]]*\]/g," ").replace(/【[^】]*】/g," "),t=t.replace(/[._]+/g," "),t=t.replace(/\b(?:2160p|1080p|720p|480p|360p|4K|UHD|HDR10?\+?|BluRay|BDRip|WEB-?DL|WEBRip|HDTV|DVDRip|REMUX|x264|x265|H\.?264|H\.?265|HEVC|AV1|AAC|AC3|DTS(?:-HD)?|TrueHD|Atmos|10bit|8bit|中字|双字|国语|粤语|英语|字幕|完整版|未删减|高清|超清|蓝光|原盘)\b/gi," "),t=t.replace(/中字|双字|国语|粤语|完整版|未删减|高清|超清|蓝光|原盘/g," "),t=t.replace(/\b(?:19|20)\d{2}\b/g," "),t=t.replace(/\s*[-–—]\s*$/,"").replace(/\s{2,}/g," ").trim(),t=t.replace(/\bS\d{1,2}E\d{1,3}\b/gi," ").replace(/\s{2,}/g," ").trim(),t||String(e||"").replace(/\.[a-z0-9]{2,5}$/i,"")||"\u672A\u547D\u540D"}var m=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function nt(e){let t=0;for(let n of String(e||""))t=(t*31+n.codePointAt(0))%360;return t}function rn(e,t){let n=nt(e),a=m(String(e||"\u5F71\u89C6").slice(0,18));return t?`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${n},65%,22%)"/><stop offset=".55" stop-color="hsl(${(n+40)%360},70%,14%)"/><stop offset="1" stop-color="hsl(${(n+90)%360},75%,26%)"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><text x="640" y="380" text-anchor="middle" fill="#eaf2ff" font-size="54" font-weight="700" font-family="sans-serif">${a}</text></svg>`:`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="720" viewBox="0 0 480 720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${n},65%,22%)"/><stop offset=".55" stop-color="hsl(${(n+40)%360},70%,14%)"/><stop offset="1" stop-color="hsl(${(n+90)%360},75%,26%)"/></linearGradient></defs><rect width="480" height="720" fill="url(#g)"/><circle cx="240" cy="300" r="54" fill="none" stroke="rgba(186,230,253,.85)" stroke-width="5"/><path d="M222 272 L282 300 L222 328 Z" fill="rgba(224,242,254,.95)"/><text x="240" y="470" text-anchor="middle" fill="#eaf2ff" font-size="34" font-weight="700" font-family="sans-serif">${a}</text></svg>`}function on(e){let t=new Date(e);if(isNaN(t))return"";let n=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}var sn={\u52A8\u4F5C\u5192\u9669:["\u52A8\u4F5C","\u5192\u9669"],\u79D1\u5E7B\u5947\u5E7B:["\u79D1\u5E7B","\u5947\u5E7B"],\u6218\u4E89\u653F\u6CBB:["\u6218\u4E89"],\u513F\u7AE5:["\u5BB6\u5EAD"],\u65B0\u95FB:["\u7EAA\u5F55"]};function ye(e){let t=[];for(let n of e&&e.genres||[])for(let a of sn[n]||[n])a&&!t.includes(a)&&t.push(a);return t}function je(e){let t=ye(e.meta);return t.includes("\u52A8\u753B")?"\u52A8\u6F2B":t.includes("\u7EAA\u5F55")?"\u7EAA\u5F55\u7247":t.includes("\u771F\u4EBA\u79C0")||t.includes("\u8131\u53E3\u79C0")?"\u7EFC\u827A":e.cat==="series"?"\u5267\u96C6":"\u7535\u5F71"}function Ue(e){let t=e.meta&&Array.isArray(e.meta.countries)?e.meta.countries.filter(Boolean):[];if(t.length)return t;let n=e.primary&&e.primary.fileName||e.title||"";return/粤语|港产|港片/.test(n)?["\u9999\u6E2F"]:/台配|台剧/.test(n)?["\u53F0\u6E7E"]:/国语|国配|国产|华语/.test(n)?["\u4E2D\u56FD"]:/日语|日剧|日漫|番剧/.test(n)?["\u65E5\u672C"]:/韩语|韩剧/.test(n)?["\u97E9\u56FD"]:["\u5176\u4ED6"]}function qe(e){let t=parseInt(e.year,10);return t&&t>=2015?String(t):"\u66F4\u65E9"}function at(e){let t=i=>{let c=new Map;for(let p of e)for(let d of i(p))c.set(d,(c.get(d)||0)+1);return c},n=i=>[...i.entries()].sort((c,p)=>p[1]-c[1]).map(c=>c[0]),a=["\u7535\u5F71","\u5267\u96C6","\u52A8\u6F2B","\u7EAA\u5F55\u7247","\u7EFC\u827A"].filter(i=>e.some(c=>je(c)===i)),r=n(t(i=>ye(i.meta))),s=["\u7F8E\u56FD","\u4E2D\u56FD","\u9999\u6E2F","\u53F0\u6E7E","\u82F1\u56FD","\u97E9\u56FD","\u65E5\u672C","\u6CD5\u56FD","\u5FB7\u56FD","\u52A0\u62FF\u5927","\u6FB3\u5927\u5229\u4E9A","\u5370\u5EA6","\u6CF0\u56FD","\u65B0\u52A0\u5761"],l=n(t(Ue)).sort((i,c)=>{let p=s.indexOf(i),d=s.indexOf(c);return i==="\u5176\u4ED6"?1:c==="\u5176\u4ED6"?-1:(p<0?99:p)-(d<0?99:d)}),o=[...new Set(e.map(qe))].sort((i,c)=>i==="\u66F4\u65E9"?1:c==="\u66F4\u65E9"?-1:+c-+i);return{cats:a,genres:r,regions:l,years:o}}function F(e){return String(e||"").normalize("NFKC").toLowerCase().replace(/[\s\-_·:：,，.。!！?？'"“”‘’()（）\[\]【】\/\\|]+/g,"")}function ln(e,t){let n=0;for(let a of t)if(a===e[n]&&n++,n>=e.length)return!0;return n>=e.length}function cn(e,t){let n=String(t||"").trim();if(!n)return e.slice();let a=F(n);if(!a)return[];let r=n.toLowerCase().split(/[\s\-_·:：,，.。\/\\|]+/).map(F).filter(Boolean),s=[];for(let l of e||[]){let o=l.meta||{},i=[[F(l.title),70],[F(o.title),70],[F(o.originalTitle),55],...(l.versions||[]).map(d=>[F(d.fileName),38]),[F(l.primary&&l.primary.fileName),38],[F((o.cast||[]).join(" ")),22],[F((o.genres||[]).join(" ")),14],[F(l.year),18],...a.length>=3?[[F(o.overview),6]]:[]].filter(([d])=>d),c=i.map(d=>d[0]).join(" "),p=0;for(let[d,f]of i)d===a?p=Math.max(p,f+80):d.startsWith(a)?p=Math.max(p,f+45):d.includes(a)&&(p=Math.max(p,f+25));if(r.length>1){if(!r.every(d=>c.includes(d)))continue;p+=35+r.reduce((d,f)=>d+(i.some(([u])=>u.includes(f))?8:0),0)}else if(!p)if(a.length>=2&&i.slice(0,6).some(([d])=>ln(a,d)))p=12;else continue;p&&s.push({w:l,score:p})}return s.sort((l,o)=>o.score-l.score||(o.w.meta&&o.w.meta.rating||0)-(l.w.meta&&l.w.meta.rating||0)).map(l=>l.w)}function dn({brand:e="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3",brandSub:t="\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD",items:n,works:a,heroWork:r,logo:s,cat:l="home",q:o="",sourceBase:i="",notice:c=""}){let d=i?i.replace(/\/+$/,"")+"/":"#",f=n.filter(h=>h.kind==="video"),u=Array.isArray(a)?a:f.map(h=>({id:h.code,cat:h.cat,title:h.title,year:h.year,quality:h.quality,primary:h,meta:h.meta||null,episodeCount:h.episode?1:0,codes:[h.code]})),v=u.filter(h=>h.cat==="movie"),w=u.filter(h=>h.cat==="series"),b=r||u[0]||null,k=!!o,y=k?u:l==="movie"?v:l==="series"?w:l==="library"?u:null,P=h=>{let R=h.primary||h,L=h.meta||R.meta||null,xe=L&&L.rating?"\u2605 "+L.rating:"";return`<a class="poster" data-fcat="${m(je(h))}" data-fgenre="${m(ye(L).join(","))}" data-fregion="${m(Ue(h).join(","))}" data-fyear="${m(qe(h))}" href="/detail/${m(h.id||R.code||h.code)}" title="${m(h.title)}">
<span class="ph"><span class="ph-title">${m(h.title)}</span>
<img loading="lazy" decoding="async" fetchpriority="low" width="342" height="513" alt="" src="/poster/${m(R.code)}?v=${m(R.posterVer||2)}&s=card" onerror="this.remove()">
${h.quality?`<span class="qbadge">${m(h.quality)}</span>`:""}
${h.cat==="series"&&h.episodeCount?`<span class="epbadge">${h.episodeCount} \u96C6</span>`:""}
<span class="pbar2" data-prog="${m(R.code)}" hidden><i></i></span></span>
<span class="ptitle">${m(h.title)}</span>
<span class="pmeta">${[h.year,xe,(L&&L.genres||[]).slice(0,2).join("/")].filter(Boolean).join(" \xB7 ")||"&nbsp;"}</span>${tt(R.downloadWorker)}</a>`},M=(h,R,L)=>L.length?`<section class="rowsec">
<div class="rowhead"><h2>${h}</h2><small>${R}</small></div>
<div class="rail">${L.slice(0,18).map(P).join("")}</div></section>`:"",re=h=>h.length?`<div class="grid">${h.map(P).join("")}</div>`:`<div class="empty">\u8FD9\u91CC\u8FD8\u6CA1\u6709\u7247\u5B50\u3002<br><a class="btn" href="${m(d)}">\u53BB\u79BB\u7EBF\u4E0B\u8F7D</a></div>`,he=b&&!k&&l==="home"?`<section class="hero" id="hero">
<img class="hero-bg" id="heroBg" fetchpriority="high" decoding="async" alt="" src="/backdrop/${m(b.primary.code)}?v=${m(b.primary.posterVer||2)}" onerror="this.onerror=null;this.src='/poster/${m(b.primary.code)}?v=${m(b.primary.posterVer||2)}'">
<div class="hero-shade"></div>
<div class="hero-in">
<div class="hero-kicker">\u4ECA\u65E5\u63A8\u8350 \xB7 \u6700\u8FD1\u5B8C\u6210</div>
<h1 id="heroTitle">${m(b.title)}</h1>
<div class="hero-meta" id="heroMeta">${[b.year,b.quality,b.meta&&b.meta.rating?"\u2605 "+b.meta.rating:"",(b.meta&&b.meta.genres||[]).join(" / ")].filter(Boolean).map(m).join(" \xB7 ")}</div>
${b.meta&&b.meta.overview?`<p class="hero-overview">${m(b.meta.overview.slice(0,160))}</p>`:""}
<div class="hero-btns"><a class="btn big" id="heroPlay" href="/watch/${m(b.primary.code)}">\u25B6 \u7ACB\u5373\u64AD\u653E</a>
<a class="btn ghost big" href="/detail/${m(b.id)}">\u8BE6\u60C5</a>
<a class="btn ghost big" href="/?cat=library">\uFF0B \u6211\u7684\u7247\u5E93</a></div>
<div class="continue" id="continueBox" hidden>
<small id="continueTxt"></small>
<div class="cbar"><i id="continueFill"></i></div>
</div>
</div></section>`:"",G=n.slice(0,6),Yt=!k&&l==="home"&&G.length?`<section class="rowsec">
<div class="rowhead"><h2>\u6700\u8FD1\u4E0B\u8F7D\u5B8C\u6210</h2><small>\u5171 ${n.length} \u4E2A\u6587\u4EF6 \xB7 \u4E0B\u8F7D\u5B8C\u81EA\u52A8\u4E0A\u67B6</small></div>
<div class="recent">${G.map(h=>`<a class="ritem" href="/watch/${m(h.code)}">
<span class="rthumb"><span class="ph-title sm">${m(h.title)}</span>${h.kind==="video"?`<img loading="lazy" decoding="async" fetchpriority="low" width="342" height="513" alt="" src="/poster/${m(h.code)}?v=${m(h.posterVer||2)}&s=card" onerror="this.remove()">`:""}</span>
<span class="rinfo"><b>${m(h.title)}</b><small>${m(h.sizeLabel)} \xB7 ${m(on(h.createdAt))}</small></span>
<span class="done">\u2713 \u5DF2\u5B8C\u6210</span></a>`).join("")}</div></section>`:"",Jt=[["home","\u9996\u9875","/"],["movie","\u7535\u5F71","/?cat=movie"],["series","\u5267\u96C6","/?cat=series"],["tv","\u7535\u89C6\u76F4\u64AD","/tv"],["library","\u6211\u7684\u7247\u5E93","/?cat=library"]].map(([h,R,L])=>`<a href="${L}" class="${!k&&l===h?"on":""}">${R}</a>`).join(""),be=at(u),ve=(h,R,L)=>L.length?`<div class="frow"><span class="flab">${h}\uFF1A</span><div class="fopts"><button type="button" class="fopt on" data-fkey="${R}" data-fval="">\u5168\u90E8</button>${L.map(xe=>`<button type="button" class="fopt" data-fkey="${R}" data-fval="${m(xe)}">${m(xe)}</button>`).join("")}</div></div>`:"",Qt=u.length?`<section class="fpanel" id="filterPanel" aria-label="\u81EA\u52A8\u5206\u7C7B\u7B5B\u9009">
${ve("\u5206\u7C7B","cat",be.cats)}${ve("\u7C7B\u578B","genre",be.genres)}${ve("\u5730\u533A","region",be.regions)}${ve("\u5E74\u4EE3","year",be.years)}
<div class="fbar"><span id="filterCount"></span><button type="button" class="fopt" id="filterReset">\u6E05\u9664\u7B5B\u9009</button></div></section>
<section class="rowsec" id="filterResult" hidden><div class="rowhead"><h2>\u7B5B\u9009\u7ED3\u679C</h2><small id="filterResultCount"></small></div><div class="grid" id="filterGrid"></div><div class="empty" id="filterEmpty" hidden>\u8FD9\u4E2A\u7EC4\u5408\u4E0B\u8FD8\u6CA1\u6709\u7247\u5B50\uFF0C\u6362\u4E2A\u6761\u4EF6\u8BD5\u8BD5\u3002</div></section>`:"",Zt=k?`<section class="rowsec"><div class="rowhead"><h2>\u641C\u7D22\u300C${m(o)}\u300D</h2><small>${y.length} \u4E2A\u7ED3\u679C</small></div>${y.length?re(y):'<div class="empty">\u6CA1\u627E\u5230\u76F8\u5173\u7247\u5B50\uFF0C\u6362\u4E2A\u7247\u540D\u8BD5\u8BD5\u3002</div>'}</section>`:l==="home"?u.length?M("\u70ED\u95E8\u7535\u5F71","\u6700\u8FD1\u5B8C\u6210",v)+M("\u70ED\u64AD\u5267\u96C6","\u6B63\u5728\u8FFD",w)+(v.length||w.length?"":re(n)):`<div class="empty">\u7247\u5E93\u8FD8\u662F\u7A7A\u7684\uFF0C\u4E0B\u8F7D\u5B8C\u6210\u7684\u7247\u5B50\u4F1A\u81EA\u52A8\u4E0A\u67B6\u5230\u8FD9\u91CC\u3002<br><a class="btn" href="${m(d)}">\u53BB\u79BB\u7EBF\u4E0B\u8F7D</a></div>`:`<section class="rowsec"><div class="rowhead"><h2>${l==="movie"?"\u7535\u5F71":l==="series"?"\u5267\u96C6":"\u6211\u7684\u7247\u5E93"}</h2><small>${y.length} \u90E8</small></div>${re(y)}</section>`,Xt=JSON.stringify(Object.fromEntries(u.map(h=>[h.primary.code,h.title])));return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${s}"><title>${m(e)}</title>
<style>*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),radial-gradient(760px 500px at -10% 30%,rgba(14,116,144,.38),transparent 55%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}
.topbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:18px;padding:calc(10px + env(safe-area-inset-top)) calc(22px + env(safe-area-inset-right)) 10px calc(22px + env(safe-area-inset-left));background:rgba(6,18,36,.78);border-bottom:1px solid rgba(140,190,255,.22);backdrop-filter:blur(8px)}
.brand{display:flex;align-items:center;gap:9px;color:#fff;font-size:19px;font-weight:800;white-space:nowrap}
.brand img{width:30px;height:30px;border-radius:8px;box-shadow:0 3px 10px rgba(2,132,199,.4)}
.brand small{display:block;font-size:11px;font-weight:500;color:#9db8d6;letter-spacing:.14em}
.menu{display:flex;gap:4px;margin:0 auto}
.menu a{color:#dbeafe;font-size:15px;padding:8px 14px;border-radius:999px;white-space:nowrap}
.menu a.on{color:#fff;font-weight:800;box-shadow:inset 0 -2px 0 #38bdf8}
.menu a:hover{background:rgba(56,189,248,.18)}
.search{display:flex;align-items:center;gap:6px}
.search input{width:190px;padding:9px 14px;border-radius:999px;border:1px solid rgba(140,190,255,.35);background:rgba(2,12,27,.55);color:#fff;font-size:14px;outline:none}
.search input:focus{border-color:#38bdf8}
.homelink{color:#cfe6ff;font-size:13px;padding:7px 12px;border-radius:999px;border:1px solid rgba(140,190,255,.3);background:rgba(255,255,255,.05);white-space:nowrap}
.wrap{max-width:1320px;margin:0 auto;padding:18px calc(22px + env(safe-area-inset-right)) calc(56px + env(safe-area-inset-bottom)) calc(22px + env(safe-area-inset-left))}
.nowline{display:flex;align-items:center;gap:14px;margin:8px 0 16px}
.nowline h2{font-size:26px;margin:0}
.eq{display:inline-flex;align-items:center;gap:11px}
.eq i{width:13px;height:13px;border-radius:50%;animation:dotpulse 1.1s ease-in-out infinite;animation-play-state:running!important}
.eq i:nth-child(1){background:#f43f5e;box-shadow:0 0 12px 2px rgba(244,63,94,.9)}
.eq i:nth-child(2){background:#f59e0b;box-shadow:0 0 12px 2px rgba(245,158,11,.9);animation-delay:.18s}
.eq i:nth-child(3){background:#10b981;box-shadow:0 0 12px 2px rgba(16,185,129,.9);animation-delay:.36s}
.eq i:nth-child(4){background:#8b5cf6;box-shadow:0 0 12px 2px rgba(139,92,246,.9);animation-delay:.54s}
@keyframes dotpulse{0%,100%{transform:translateY(0) scale(.85);opacity:.6}50%{transform:translateY(-3px) scale(1.25);opacity:1}}
.hero{position:relative;border-radius:20px;overflow:hidden;border:1px solid rgba(140,190,255,.3);min-height:340px;display:flex;align-items:flex-end;background:linear-gradient(120deg,#0a2a52,#123a6e 55%,#0b3b4d);box-shadow:0 18px 44px rgba(0,0,0,.4)}
.hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}
.hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(3,10,24,.88) 0%,rgba(3,10,24,.55) 46%,transparent 78%),linear-gradient(0deg,rgba(3,10,24,.75),transparent 55%)}
.hero-in{position:relative;padding:34px 38px;max-width:640px}
.hero-kicker{color:#7dd3fc;font-size:13px;font-weight:700;letter-spacing:.12em}
.hero h1{font-size:44px;margin:8px 0 6px;line-height:1.15;text-shadow:0 4px 22px rgba(0,0,0,.6)}
.hero-meta{color:#cfe6ff;font-size:14px;margin-bottom:10px}.hero-overview{color:#dbeafe;font-size:14px;line-height:1.65;margin:0 0 18px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.hero-btns{display:flex;gap:10px;flex-wrap:wrap}
.btn{background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;border:1px solid rgba(186,230,253,.4);border-radius:999px;padding:11px 22px;display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:700;box-shadow:0 8px 20px rgba(2,132,199,.4)}
.btn.ghost{background:rgba(255,255,255,.08);color:#eaf2ff;box-shadow:none}
.continue{margin-top:20px;max-width:520px}
.continue small{color:#cfe6ff}
.cbar{height:6px;border-radius:99px;background:rgba(140,190,255,.25);overflow:hidden;margin-top:6px}
.cbar i{display:block;height:100%;background:linear-gradient(90deg,#0284c7,#38bdf8);border-radius:99px}
.rowsec{content-visibility:auto;contain-intrinsic-size:auto 420px;margin-top:30px;content-visibility:auto;contain-intrinsic-size:auto 340px}
.rowhead{display:flex;align-items:baseline;gap:12px;margin-bottom:14px}
.rowhead h2{font-size:21px;margin:0}
.rowhead small{color:#9db8d6}
.rail{display:flex;gap:14px;overflow-x:auto;padding:4px 2px 12px;scrollbar-width:none}
.rail::-webkit-scrollbar{display:none}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px 14px}
.poster{flex:0 0 158px;color:#eaf2ff;display:block}
.grid.poster{flex:none}
.ph{position:relative;display:block;aspect-ratio:2/3;border-radius:14px;overflow:hidden;border:1px solid rgba(140,190,255,.3);background:linear-gradient(155deg,#123a6e,#0a1f38 60%,#0b3b4d);box-shadow:0 10px 26px rgba(0,0,0,.38)}
.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ph-title{position:absolute;inset:auto 10px 12px;color:#dbeafe;font-weight:700;font-size:15px;line-height:1.35;text-shadow:0 2px 10px rgba(0,0,0,.7)}
.ph-title.sm{font-size:11px;inset:auto 6px 6px}
.qbadge,.epbadge{position:absolute;top:8px;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:rgba(2,12,27,.72);color:#7dd3fc;border:1px solid rgba(125,211,252,.5);z-index:2}
.qbadge{left:8px}.epbadge{right:8px;color:#fcd34d;border-color:rgba(252,211,77,.5)}
.dwbadge{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;margin-top:4px;border-radius:999px;font-size:10.5px;font-weight:700;white-space:nowrap}
.dwbadge img{width:15px;height:10px;object-fit:cover;border-radius:2px}
.dwbadge.was{color:#dbeafe;background:rgba(37,99,235,.35);border:1px solid rgba(147,197,253,.55)}
.dwbadge.sin{color:#dcfce7;background:rgba(22,163,74,.35);border:1px solid rgba(134,239,172,.55)}
.dwbadge.vps{color:#f3e8ff;background:rgba(147,51,234,.35);border:1px solid rgba(216,180,254,.55)}
.pbar2{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(2,12,27,.65);z-index:2}
.pbar2 i{display:block;height:100%;background:#38bdf8}
.ptitle{display:block;margin-top:9px;font-size:14.5px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pmeta{display:block;color:#9db8d6;font-size:12.5px;margin-top:2px}
.poster:hover.ph{border-color:rgba(125,211,252,.75)}
.recent{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.ritem{display:flex;gap:12px;align-items:center;padding:10px;border-radius:14px;border:1px solid rgba(140,190,255,.22);background:rgba(255,255,255,.045);color:#eaf2ff}
.rthumb{position:relative;flex:0 0 92px;aspect-ratio:16/10;border-radius:10px;overflow:hidden;background:linear-gradient(155deg,#123a6e,#0b3b4d)}
.rthumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rinfo{min-width:0;flex:1}
.rinfo b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14.5px}
.rinfo small{color:#9db8d6}
.done{color:#4ade80;font-size:12.5px;font-weight:700;white-space:nowrap}
.empty{text-align:center;color:#cfe6ff;padding:56px 16px;border:1px dashed rgba(140,190,255,.35);border-radius:18px;line-height:2.2}

.fpanel{margin:18px 0 4px;padding:14px 16px;border-radius:16px;border:1px solid rgba(140,190,255,.28);background:linear-gradient(135deg,rgba(10,31,68,.72),rgba(8,47,86,.55));box-shadow:0 10px 28px rgba(0,0,0,.28)}
.frow{display:flex;align-items:flex-start;gap:8px;padding:7px 0}
.frow+.frow{border-top:1px solid rgba(140,190,255,.12)}
.flab{flex:0 0 52px;color:#9db8d6;font-size:14px;font-weight:700;padding-top:7px}
.fopts{display:flex;flex-wrap:wrap;gap:7px}
.fopt{padding:7px 14px;border-radius:999px;border:1px solid rgba(140,190,255,.32);background:rgba(2,20,45,.45);color:#dbeafe;font-size:14px;cursor:pointer;min-height:36px}
.fopt.on{background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;font-weight:800;border-color:rgba(186,230,253,.85);box-shadow:0 0 12px rgba(56,189,248,.65)}
.fbar{display:flex;align-items:center;gap:12px;margin-top:8px;color:#9db8d6;font-size:13px}
.fbar .fopt{margin-left:auto}
@media(max-width:560px){.fpanel{padding:10px 12px}.flab{flex-basis:44px;font-size:13px}.fopt{padding:6px 11px;font-size:13px}}
@media(max-width:820px){.menu{display:none}.search input{width:130px}.hero h1{font-size:32px}.hero-in{padding:24px 20px}.hero{min-height:280px}}
@media(orientation:landscape) and (max-height:620px){
.topbar{gap:12px;padding-top:calc(6px + env(safe-area-inset-top));padding-bottom:6px}
.menu{display:flex}.menu a{font-size:14px;padding:6px 10px}.brand{font-size:16px}.brand small{display:none}.brand img{width:26px;height:26px}
.search input{width:150px;padding:7px 12px}.homelink{padding:6px 10px}
.wrap{max-width:none;padding-top:10px}.nowline{margin:2px 0 10px}.nowline h2{font-size:20px}.eq i{width:10px;height:10px}
.hero{min-height:calc(100vh - 118px);min-height:calc(100dvh - 118px);border-radius:16px}
.hero-in{padding:20px 28px;max-width:680px}.hero h1{font-size:34px}.hero-overview{-webkit-line-clamp:2;margin-bottom:12px}
.rowsec{content-visibility:auto;contain-intrinsic-size:auto 420px;margin-top:20px}.poster{flex-basis:136px}.grid{grid-template-columns:repeat(auto-fill,minmax(128px,1fr))}
.recent{grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
}
@media(orientation:landscape) and (min-width:821px){.wrap{max-width:1440px}.poster{flex-basis:168px}}
@media(max-width:560px){.wrap{padding:12px 12px 44px}.topbar{padding:9px 12px;gap:10px}.brand{font-size:16px}.brand small{display:none}
.search input{width:104px}.poster{flex-basis:126px}.grid{grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}
.nowline h2{font-size:21px}.eq i{width:10px;height:10px}.recent{grid-template-columns:1fr}}
</style></head><body>
<header class="topbar">
<a class="brand" href="/"><img src="${s}" alt="${m(e)}"><span>${m(e)}<small>${m(t)}</small></span></a>
<nav class="menu">${Jt}</nav>
<form class="search" action="/" method="get"><input name="q" value="${m(o)}" placeholder="\u641C\u7D22\u7535\u5F71\u3001\u5267\u96C6\u2026"></form>
<a class="homelink" href="${m(d)}">\u26A1 \u79BB\u7EBF\u4E0B\u8F7D</a><a class="homelink" href="/logout">\u9000\u51FA</a>
</header>
<main class="wrap">
<div class="nowline"><h2>\u6B63\u5728\u64AD\u653E</h2><span class="eq"><i></i><i></i><i></i><i></i></span></div>
${c?`<div class="empty" style="padding:18px;margin-bottom:16px">${m(c)}</div>`:""}
${he}
${Qt}
<div id="filterHome">${Zt}
${Yt}</div>
</main>
<script>
(function(){
var titles=${Xt};
var prog={};try{prog=JSON.parse(localStorage.getItem('watch-progress')||'{}');}catch(e){}
// \u6D77\u62A5\u5361\u8FDB\u5EA6\u6761
document.querySelectorAll('[data-prog]').forEach(function(el){
var p=prog[el.getAttribute('data-prog')];
if(p&&p.d>0&&p.t>5&&p.t<p.d*0.98){el.hidden=false;el.firstElementChild.style.width=Math.min(100,p.t/p.d*100)+'%';}
});
// \u7EE7\u7EED\u89C2\u770B\uFF1A\u6700\u8FD1\u770B\u8FC7\u4E14\u6CA1\u770B\u5B8C\u7684\u4E00\u90E8\uFF0C\u9876\u5230\u5927\u6A2A\u5E45
var best=null;
Object.keys(prog).forEach(function(code){var p=prog[code];
if(titles[code]&&p.d>0&&p.t>5&&p.t<p.d*0.98&&(!best||p.at>best.p.at))best={code:code,p:p};});
var box=document.getElementById('continueBox');
if(best&&box){
var fmt=function(s){s=Math.floor(s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
var p2=function(n){return (n<10?'0':'')+n;};return (h?h+':'+p2(m):m)+':'+p2(x);};
document.getElementById('heroTitle').textContent=titles[best.code];
document.getElementById('heroMeta').textContent='\u7EE7\u7EED\u89C2\u770B';
var play=document.getElementById('heroPlay');
play.textContent='\u25B6 \u7EE7\u7EED\u89C2\u770B';play.href='/watch/'+best.code+'#t='+Math.floor(best.p.t);
var bg=document.getElementById('heroBg');
if(bg){bg.onerror=function(){bg.remove();};bg.src='/poster/'+best.code+'?v='+(best.posterVer||2);}
document.getElementById('continueTxt').textContent='\u5DF2\u89C2\u770B '+fmt(best.p.t)+' / '+fmt(best.p.d);
document.getElementById('continueFill').style.width=Math.min(100,best.p.t/best.p.d*100)+'%';
box.hidden=false;
}
})();
// \u81EA\u52A8\u5206\u7C7B\u7B5B\u9009\uFF1A\u56DB\u884C\u7EC4\u5408\u5B9E\u65F6\u8FC7\u6EE4\u6D77\u62A5\u5899\uFF08\u5206\u7C7B/\u7C7B\u578B/\u5730\u533A/\u5E74\u4EE3\uFF0C\u5168\u90E8=\u4E0D\u9650\uFF09
(function(){
var panel=document.getElementById('filterPanel');if(!panel)return;
var sel={cat:'',genre:'',region:'',year:''};
var cards=[].slice.call(document.querySelectorAll('#filterHome .poster'));
var seen={};cards=cards.filter(function(c){var h=c.getAttribute('href');if(seen[h])return false;seen[h]=1;return true;});
var result=document.getElementById('filterResult'),grid=document.getElementById('filterGrid'),
empty=document.getElementById('filterEmpty'),home=document.getElementById('filterHome'),
hero=document.getElementById('hero'),count=document.getElementById('filterCount'),
rcount=document.getElementById('filterResultCount');
function match(c){
  if(sel.cat&&c.dataset.fcat!==sel.cat)return false;
  if(sel.genre&&(c.dataset.fgenre||'').split(',').indexOf(sel.genre)<0)return false;
  if(sel.region&&(c.dataset.fregion||'').split(',').indexOf(sel.region)<0)return false;
  if(sel.year&&c.dataset.fyear!==sel.year)return false;
  return true;
}
function apply(){
  var active=sel.cat||sel.genre||sel.region||sel.year;
  var hit=cards.filter(match);
  count.textContent=active?('\u5DF2\u9009 '+[sel.cat,sel.genre,sel.region,sel.year].filter(Boolean).join(' \xB7 ')):'\u81EA\u52A8\u8BC6\u522B\u5206\u7C7B\uFF0C\u70B9\u9009\u5373\u7B5B';
  if(!active){result.hidden=true;home.hidden=false;if(hero)hero.hidden=false;return;}
  grid.innerHTML='';hit.forEach(function(c){grid.appendChild(c.cloneNode(true));});
  rcount.textContent=hit.length+' \u90E8';empty.hidden=hit.length>0;grid.hidden=!hit.length;
  result.hidden=false;home.hidden=true;if(hero)hero.hidden=true;
}
panel.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('.fopt'):null;if(!b)return;
  if(b.id==='filterReset'){sel={cat:'',genre:'',region:'',year:''};
    panel.querySelectorAll('.fopt[data-fkey]').forEach(function(x){x.classList.toggle('on',x.dataset.fval==='');});
    apply();return;}
  var k=b.dataset.fkey;if(!k)return;
  sel[k]=b.dataset.fval;
  panel.querySelectorAll('.fopt[data-fkey="'+k+'"]').forEach(function(x){x.classList.toggle('on',x===b);});
  apply();
});
apply();
})();

</script></body></html>`}function pn({brand:e="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3",work:t,logo:n,sourceBase:a=""}){let r=t,s=r.meta||null,l=r.primary,o=a?a.replace(/\/+$/,"")+"/":"#",i=(r.episodeList||[]).map(p=>`<a class="ep" href="/watch/${m(p.code)}">${m(p.label)}${p.versions.length>1?` <small>${p.versions.length} \u7248\u672C</small>`:""}</a>`).join(""),c=(r.versions||[]).filter(p=>!p.dup).map(p=>`<a class="ver" href="/watch/${m(p.code)}"><b>${m(p.episodeLabel||p.quality||"\u539F\u753B")}</b><small>${m([p.quality,p.sizeLabel,p.fileName].filter(Boolean).join(" \xB7 "))}</small></a>`).join("");return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${n}"><title>${m(r.title)} \xB7 \u5F71\u89C6\u7AD9</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}
.topbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:14px;padding:calc(10px + env(safe-area-inset-top)) calc(20px + env(safe-area-inset-right)) 10px calc(20px + env(safe-area-inset-left));background:rgba(6,18,36,.78);border-bottom:1px solid rgba(140,190,255,.22);backdrop-filter:blur(8px)}
.brand{display:flex;align-items:center;gap:9px;color:#fff;font-size:18px;font-weight:800}.brand img{width:30px;height:30px;border-radius:8px}
.wrap{max-width:1180px;margin:0 auto;padding:18px calc(16px + env(safe-area-inset-right)) calc(56px + env(safe-area-inset-bottom)) calc(16px + env(safe-area-inset-left))}
.hero{position:relative;border-radius:20px;overflow:hidden;border:1px solid rgba(140,190,255,.3);min-height:320px;display:flex;align-items:flex-end;background:linear-gradient(120deg,#0a2a52,#123a6e 55%,#0b3b4d)}
.hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}
.hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(3,10,24,.9),rgba(3,10,24,.5) 55%,transparent),linear-gradient(0deg,rgba(3,10,24,.8),transparent 55%)}
.hero-in{position:relative;padding:30px 34px;max-width:700px}
h1{font-size:40px;margin:0 0 8px}.meta{color:#cfe6ff;font-size:14px;margin-bottom:12px}
.overview{color:#dbeafe;line-height:1.75;font-size:15px}
.cast{color:#9db8d6;font-size:13.5px;margin-top:10px}
.btn{background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;border-radius:999px;padding:11px 24px;display:inline-flex;font-size:15px;font-weight:700;margin-top:16px}
h2{font-size:20px;margin:30px 0 14px}
.eps{display:flex;flex-wrap:wrap;gap:9px}
.ep{padding:9px 16px;border-radius:12px;border:1px solid rgba(140,190,255,.35);background:rgba(255,255,255,.05);color:#eaf2ff;font-weight:650}
.ep small{color:#9db8d6;font-weight:400}
.ver{display:flex;flex-direction:column;gap:2px;padding:11px 14px;border-radius:12px;border:1px solid rgba(140,190,255,.22);background:rgba(255,255,255,.04);color:#eaf2ff;margin-bottom:9px}
.ver small{color:#9db8d6;word-break:break-all}
.dwbadge{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700}
.dwbadge img{width:15px;height:10px;object-fit:cover;border-radius:2px}
.dwbadge.was{color:#dbeafe;background:rgba(37,99,235,.35);border:1px solid rgba(147,197,253,.55)}
.dwbadge.sin{color:#dcfce7;background:rgba(22,163,74,.35);border:1px solid rgba(134,239,172,.55)}
.dwbadge.vps{color:#f3e8ff;background:rgba(147,51,234,.35);border:1px solid rgba(216,180,254,.55)}
.fix{margin-top:34px;padding:18px;border-radius:16px;border:1px dashed rgba(140,190,255,.35)}
.fix input{padding:10px 13px;border-radius:10px;border:1px solid rgba(140,190,255,.35);background:rgba(2,12,27,.55);color:#fff;font-size:14px;margin-right:8px}
.fix button{padding:10px 18px;border:0;border-radius:999px;background:rgba(56,189,248,.25);color:#eaf2ff;cursor:pointer;font-weight:700}
.fix small{color:#9db8d6;display:block;margin-top:8px;line-height:1.6}
@media(orientation:landscape) and (max-height:620px){
.topbar{padding-top:calc(6px + env(safe-area-inset-top));padding-bottom:6px}.wrap{max-width:none;padding-top:10px}
.hero{min-height:calc(100vh - 96px);min-height:calc(100dvh - 96px);border-radius:16px}
.hero-in{padding:20px 28px;max-width:760px}h1{font-size:32px}.overview{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.eps{gap:8px}.ep{padding:8px 14px}
}
@media(max-width:560px){h1{font-size:30px}.hero-in{padding:22px 18px}}
</style></head><body>
<header class="topbar"><a class="brand" href="/"><img src="${n}" alt=""><span>${m(e)}</span></a>
<a href="/" style="margin-left:auto">\u{1F3AC} \u5F71\u89C6\u7AD9</a><a href="${m(o)}">\u26A1 \u79BB\u7EBF\u4E0B\u8F7D</a><a href="/logout">\u9000\u51FA</a></header>
<main class="wrap">
<section class="hero">
<img class="hero-bg" alt="" src="/backdrop/${m(l.code)}?v=${m(l.posterVer||2)}" onerror="this.onerror=null;this.src='/poster/${m(l.code)}?v=${m(l.posterVer||2)}'">
<div class="hero-shade"></div><div class="hero-in">
<h1>${m(r.title)}</h1>
<div class="meta">${[r.year,r.quality,s&&s.rating?"\u2605 "+s.rating:"",(s&&s.genres||[]).join(" / "),r.cat==="series"?r.episodeCount+" \u96C6":""].filter(Boolean).map(m).join(" \xB7 ")}</div>
${l&&l.downloadWorker?`<div style="margin:6px 0">${tt(l.downloadWorker)}</div>`:""}
${s&&s.overview?`<p class="overview">${m(s.overview)}</p>`:""}
${s&&s.cast&&s.cast.length?`<p class="cast">\u4E3B\u6F14\uFF1A${m(s.cast.join(" / "))}</p>`:""}
<a class="btn" href="/watch/${m(l.code)}">\u25B6 ${r.cat==="series"?"\u64AD\u653E\u6700\u65B0\u96C6":"\u7ACB\u5373\u64AD\u653E"}</a>
</div></section>
${i?`<h2>\u9009\u96C6</h2><div class="eps">${i}</div>`:""}
<h2>\u5168\u90E8\u7248\u672C</h2>${c}
<div class="fix"><b>\u8BC6\u522B\u9519\u4E86\uFF1F\u624B\u52A8\u7EA0\u9519</b>
<form id="fixForm" style="margin-top:12px">
<input name="title" placeholder="\u6B63\u786E\u7247\u540D" value="${m(r.title)}" size="26">
<button type="submit">\u6539\u7247\u540D\u5E76\u91CD\u65B0\u5339\u914D</button></form>
<small>\u6539\u5B8C\u4F1A\u81EA\u52A8\u91CD\u65B0\u53BB TMDB \u91C7\u96C6\u6D77\u62A5\u7B80\u4ECB\uFF1B\u5339\u914D\u4E0D\u5230\u5C31\u56DE\u9000\u62BD\u5E27\u5C01\u9762\uFF0C\u4E0D\u4F1A\u4E71\u914D\u3002</small>
<p id="fixOut"></p>
<div style="margin-top:16px;border-top:1px dashed rgba(140,190,255,.25);padding-top:14px">
<b>\u6CA1\u6709\u6D77\u62A5\uFF1F\u81EA\u5DF1\u4E0A\u4F20\u4E00\u5F20</b>
<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
<input type="file" id="posterFile" accept="image/jpeg,image/png,image/webp" style="color:#cfe6ff;font-size:13px">
<button type="button" id="posterUp">\u4E0A\u4F20\u81EA\u5B9A\u4E49\u6D77\u62A5</button>
<button type="button" id="posterRm" style="background:rgba(255,255,255,.08)">\u6062\u590D\u9ED8\u8BA4\u6D77\u62A5</button>
</div>
<small>JPG/PNG/WebP\uFF0C\u6700\u5927 4MB\u3002\u4E0A\u4F20\u540E\u5B58\u7535\u62A5\u9891\u9053\u5907\u4EFD\uFF0C\u6362\u673A\u4E5F\u4E0D\u4E22\uFF1B\u7AD6\u7248\u56FE\u6548\u679C\u6700\u597D\u3002</small>
<p id="posterOut"></p></div></div>
</main>
<script>
fixForm.onsubmit=async e=>{e.preventDefault();fixOut.textContent='\u63D0\u4EA4\u4E2D\u2026';
const r=await fetch('/fix',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({codes:${JSON.stringify(r.codes)},title:fixForm.title.value.trim()})});
const j=await r.json().catch(()=>({}));
fixOut.textContent=j.ok?'\u5DF2\u63D0\u4EA4\uFF0C\u91CD\u65B0\u8BC6\u522B\u4E2D\uFF0C\u7A0D\u540E\u5237\u65B0':'\u5931\u8D25\uFF1A'+(j.error||r.status);
if(j.ok)setTimeout(()=>location.reload(),2500);};
posterUp.onclick=async()=>{
const f=posterFile.files[0];
if(!f){posterOut.textContent='\u5148\u9009\u4E00\u5F20\u56FE\u7247';return;}
if(f.size>4*1024*1024){posterOut.textContent='\u56FE\u7247\u592A\u5927\u4E86\uFF0C\u6700\u5927 4MB';return;}
posterOut.textContent='\u4E0A\u4F20\u4E2D\u2026';
const dataUrl=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f);});
const r=await fetch('/custom-poster',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({codes:${JSON.stringify(r.codes)},dataBase64:dataUrl})});
const j=await r.json().catch(()=>({}));
posterOut.textContent=j.ok?'\u6D77\u62A5\u5DF2\u4FDD\u5B58\uFF0C\u5237\u65B0\u4E2D\u2026':'\u5931\u8D25\uFF1A'+(j.error||r.status);
if(j.ok)setTimeout(()=>location.reload(),1200);};
posterRm.onclick=async()=>{
posterOut.textContent='\u6062\u590D\u4E2D\u2026';
const r=await fetch('/custom-poster',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({codes:${JSON.stringify(r.codes)},remove:true})});
const j=await r.json().catch(()=>({}));
posterOut.textContent=j.ok?'\u5DF2\u6062\u590D\u9ED8\u8BA4\uFF0C\u5237\u65B0\u4E2D\u2026':'\u5931\u8D25\uFF1A'+(j.error||r.status);
if(j.ok)setTimeout(()=>location.reload(),1200);};
</script></body></html>`}rt.exports={classify:_t,episodeLabel:en,yearOf:tn,qualityOf:nn,cleanTitle:an,placeholderSvg:rn,renderCinemaPage:dn,renderDetailPage:pn,hueOf:nt,normGenres:ye,workCategory:je,workRegions:Ue,workYearBucket:qe,filterFacets:at,searchWorks:cn,normSearch:F}});var wt=Z((La,yt)=>{"use strict";var K=require("fs"),we=require("path"),un=require("crypto"),fn=/\b(?:2160p|1080p|720p|480p|360p|4K|UHD|HDR10?\+?|DV|BluRay|BDRip|WEB-?DL|WEBRip|HDTV|DVDRip|REMUX|PROPER|REPACK|EXTENDED|UNRATED|x264|x265|H\.?264|H\.?265|HEVC|AV1|VP9|AAC|AC3|EAC3|DTS(?:-HD)?|TrueHD|Atmos|10bit|8bit|AMZN|NF|DSNP|HMAX|iTunes|2Audio|BlackTV)\b/gi,mn=/中字|双字|国语|粤语|英语|日语|韩语|字幕|完整版|未删减|导演剪辑版|高清|超清|蓝光|原盘|国配|台配|简繁|繁简|内嵌|外挂|无水印/g;function ot(e){return e=String(e||""),/2160p|\b4K\b|UHD/i.test(e)?"4K":/1080p|FHD/i.test(e)?"1080p":/720p/i.test(e)?"720p":/480p/i.test(e)?"480p":/HDR/i.test(e)?"HDR":""}var st={"4K":5,"1080p":4,"720p":3,"480p":2,HDR:1,"":0};function Me(e){let t=String(e||""),n=t.replace(/\.[a-z0-9]{2,5}$/i,""),a=null,r=null,s=n.match(/\bS(\d{1,2})[\s._-]*E(\d{1,3})\b/i);s&&(a=+s[1],r=+s[2]),r==null&&(s=n.match(/第\s*(\d{1,3})\s*季\s*第\s*(\d{1,4})\s*[集话回]/))&&(a=+s[1],r=+s[2]),r==null&&(s=n.match(/第\s*(\d{1,4})\s*[集话回]/))&&(a=1,r=+s[1]),r==null&&(s=n.match(/\bEP?\s*(\d{1,4})\b/i))&&!/^(19|20)\d{2}$/.test(s[1])&&(a=1,r=+s[1]),a==null&&(s=n.match(/\bSeason\s*(\d{1,2})\b/i))&&(a=+s[1]);let l=r!=null||a!=null||/全\s*\d+\s*集|完结/.test(n),o="";s=n.match(/[（(\[]\s*((?:19|20)\d{2})\s*[）)\]]/)||n.match(/(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/),s&&(o=s[1]);let i=n.replace(/\[[^\]]*\]/g," ").replace(/]*】/g," ");i=i.replace(/\bS\d{1,2}[\s._-]*E\d{1,3}\b/gi," ").replace(/第\s*\d{1,3}\s*季\s*第\s*\d{1,4}\s*[集话回]/g," ").replace(/第\s*\d{1,4}\s*[集话回]/g," ").replace(/\bEP?\s*\d{1,4}\b/gi," ").replace(/\bSeason\s*\d{1,2}\b/gi," ").replace(/全\s*\d+\s*集|完结/g," "),i=i.replace(/[（(\[]\s*(?:19|20)\d{2}\s*[）)\]]/g," "),i=i.replace(/www\.[a-z0-9.-]+/gi," ").replace(/\b(?:CHS|CHT|ENG|GB|BIG5|JPN|KOR)\b/gi," ").replace(/[\u4e00-\u9fff]{1,8}字幕组/g," "),i=i.replace(/[._]+/g," "),i=i.replace(fn," ").replace(mn," "),i=i.replace(/\b(?:19|20)\d{2}\b/g," "),i=i.replace(/[\s&]+$/,"").replace(/\s*[-–—:：]\s*$/,"").replace(/\s{2,}/g," ").trim();let c=i||t.replace(/\.[a-z0-9]{2,5}$/i,"")||"\u672A\u547D\u540D",p=(t.toLowerCase().match(/\.([a-z0-9]+)$/)||[])[1]||"",d=/HEVC|x265|H\.?265/i.test(t)?"hevc":/AV1/i.test(t)?"av1":/VP9/i.test(t)?"vp9":/x264|H\.?264/i.test(t)?"h264":"";return{title:c,year:o,cat:l?"series":"movie",season:l?a||1:null,episode:r,episodeLabel:r!=null?`S${a||1}E${String(r).padStart(2,"0")}`:"",quality:ot(t),qualityRank:st[ot(t)]||0,ext:p,codec:d}}function I(e){return String(e||"").toLowerCase().replace(/[\s\-–—_:：·・.,，。'"“”‘’()（）[\]]/g,"").replace(/第[一二三四五六七八九十\d]+季$/,"")}function de(e){return e.cat+":"+I(e.title)+(e.cat==="movie"&&e.year?":"+e.year:"")}function lt(e){return un.createHash("sha1").update(e).digest("hex").slice(0,12)}function gn(e){let t=new Map,n=new Set;for(let r of e){if(r.kind!=="video")continue;let s=[];r.uniqueId&&s.push("uid:"+r.uniqueId),r.sizeBytes&&s.push("ns:"+I(r.fileName)+":"+r.sizeBytes),r.cat==="series"&&r.episode!=null&&s.push("ep:"+(r.workKey||de(r))+":"+(r.season||1)+":"+r.episode+":"+I(r.fileName));let l=s.some(c=>n.has(c));s.forEach(c=>n.add(c));let o=r.workKey||de(r);t.has(o)||t.set(o,{id:lt(o),key:o,cat:r.cat,title:r.displayTitle||r.title,year:r.year||"",meta:r.meta||null,episodes:new Map,versions:[],codes:[],createdAt:r.createdAt,latestAt:r.createdAt});let i=t.get(o);if(!i.meta&&r.meta&&(i.meta=r.meta),r.displayTitle&&(i.title=r.displayTitle),!i.year&&r.year&&(i.year=r.year),new Date(r.createdAt)>new Date(i.latestAt)&&(i.latestAt=r.createdAt),new Date(r.createdAt)<new Date(i.createdAt)&&(i.createdAt=r.createdAt),i.codes.push(r.code),i.versions.push({...r,dup:!!l}),i.cat==="series"){let c=(r.season||1)+":"+(r.episode==null?"x"+r.code:r.episode);i.episodes.has(c)||i.episodes.set(c,[]),i.episodes.get(c).push({...r,dup:!!l})}}let a=[];for(let r of t.values()){let s=(i,c)=>c.qualityRank-i.qualityRank||(c.sizeBytes||0)-(i.sizeBytes||0),l=i=>i.episode==null?Number.MAX_SAFE_INTEGER:i.episode;r.versions.sort(r.cat==="series"?(i,c)=>(i.season||1)-(c.season||1)||l(i)-l(c)||s(i,c):s);let o=[...r.episodes.entries()].map(([i,c])=>{let p=c.filter(f=>!f.dup);p.sort(s);let d=p[0];return{season:d.season||1,episode:d.episode,label:d.episodeLabel||i,code:d.code,versions:p}}).sort((i,c)=>i.season-c.season||l(i)-l(c));r.episodeList=o,r.episodeCount=o.length,r.primary=r.cat==="series"&&o.length?o[o.length-1].versions[0]:r.versions[0],r.quality=r.primary?r.primary.quality:"",r.hasBackdrop=!!(r.meta&&r.meta.backdropPath),r.hasPoster=!!(r.meta&&r.meta.posterPath),delete r.episodes,a.push(r)}return a.sort((r,s)=>new Date(s.latestAt)-new Date(r.latestAt)),a}function hn(e){let t=e.filter(a=>a.primary);if(!t.length)return null;let n=t.slice(0,8);return n.find(a=>a.hasBackdrop)||n[0]}function ct(e){return e?/10bit|DTS|AC3|EAC3|TrueHD|Atmos/i.test(e.fileName||"")||["mkv","avi","ts","mov"].includes(e.ext)?"1080":e.codec==="hevc"&&(e.ext==="mp4"||e.ext==="m4v")?"":["hevc","av1","vp9"].includes(e.codec)?"1080":"":""}function bn(e,t){if(t){let r=e.findIndex(s=>s.name===t);if(r>=0)return r}let n=-1,a=1/0;return e.forEach((r,s)=>{r.ms!=null&&r.ms<a&&(a=r.ms,n=s)}),n>=0?n:0}var dt={US:"\u7F8E\u56FD",GB:"\u82F1\u56FD",CN:"\u4E2D\u56FD",HK:"\u9999\u6E2F",TW:"\u53F0\u6E7E",JP:"\u65E5\u672C",KR:"\u97E9\u56FD",FR:"\u6CD5\u56FD",DE:"\u5FB7\u56FD",IT:"\u610F\u5927\u5229",ES:"\u897F\u73ED\u7259",CA:"\u52A0\u62FF\u5927",AU:"\u6FB3\u5927\u5229\u4E9A",IN:"\u5370\u5EA6",RU:"\u4FC4\u7F57\u65AF",BR:"\u5DF4\u897F",MX:"\u58A8\u897F\u54E5",TR:"\u571F\u8033\u5176",TH:"\u6CF0\u56FD",SG:"\u65B0\u52A0\u5761",MY:"\u9A6C\u6765\u897F\u4E9A",ID:"\u5370\u5EA6\u5C3C\u897F\u4E9A",PH:"\u83F2\u5F8B\u5BBE",VN:"\u8D8A\u5357",NL:"\u8377\u5170",SE:"\u745E\u5178",DK:"\u4E39\u9EA6",NO:"\u632A\u5A01",FI:"\u82AC\u5170",PL:"\u6CE2\u5170",CZ:"\u6377\u514B",HU:"\u5308\u7259\u5229",AT:"\u5965\u5730\u5229",CH:"\u745E\u58EB",BE:"\u6BD4\u5229\u65F6",IE:"\u7231\u5C14\u5170",NZ:"\u65B0\u897F\u5170",ZA:"\u5357\u975E",AR:"\u963F\u6839\u5EF7",CL:"\u667A\u5229",CO:"\u54E5\u4F26\u6BD4\u4E9A",EG:"\u57C3\u53CA",IR:"\u4F0A\u6717",IL:"\u4EE5\u8272\u5217",AE:"\u963F\u8054\u914B",UA:"\u4E4C\u514B\u5170",GR:"\u5E0C\u814A",PT:"\u8461\u8404\u7259",RO:"\u7F57\u9A6C\u5C3C\u4E9A",BG:"\u4FDD\u52A0\u5229\u4E9A",HR:"\u514B\u7F57\u5730\u4E9A",RS:"\u585E\u5C14\u7EF4\u4E9A",IS:"\u51B0\u5C9B",LU:"\u5362\u68EE\u5821",MT:"\u9A6C\u8033\u4ED6",CY:"\u585E\u6D66\u8DEF\u65AF",EE:"\u7231\u6C99\u5C3C\u4E9A",LV:"\u62C9\u8131\u7EF4\u4E9A",LT:"\u7ACB\u9676\u5B9B",SK:"\u65AF\u6D1B\u4F10\u514B",SI:"\u65AF\u6D1B\u6587\u5C3C\u4E9A",BA:"\u6CE2\u9ED1",ME:"\u9ED1\u5C71",MK:"\u5317\u9A6C\u5176\u987F",AL:"\u963F\u5C14\u5DF4\u5C3C\u4E9A",GE:"\u683C\u9C81\u5409\u4E9A",AM:"\u4E9A\u7F8E\u5C3C\u4E9A",KZ:"\u54C8\u8428\u514B\u65AF\u5766",UZ:"\u4E4C\u5179\u522B\u514B\u65AF\u5766",PK:"\u5DF4\u57FA\u65AF\u5766",BD:"\u5B5F\u52A0\u62C9\u56FD",LK:"\u65AF\u91CC\u5170\u5361",NP:"\u5C3C\u6CCA\u5C14",MM:"\u7F05\u7538",KH:"\u67EC\u57D4\u5BE8",LA:"\u8001\u631D",BN:"\u6587\u83B1",QA:"\u5361\u5854\u5C14",SA:"\u6C99\u7279\u963F\u62C9\u4F2F",KW:"\u79D1\u5A01\u7279",OM:"\u963F\u66FC",JO:"\u7EA6\u65E6",LB:"\u9ECE\u5DF4\u5AE9",IQ:"\u4F0A\u62C9\u514B",NG:"\u5C3C\u65E5\u5229\u4E9A",KE:"\u80AF\u5C3C\u4E9A",GH:"\u52A0\u7EB3",MA:"\u6469\u6D1B\u54E5",DZ:"\u963F\u5C14\u53CA\u5229\u4E9A",TN:"\u7A81\u5C3C\u65AF",PE:"\u79D8\u9C81",VE:"\u59D4\u5185\u745E\u62C9",UY:"\u4E4C\u62C9\u572D",PY:"\u5DF4\u62C9\u572D",BO:"\u73BB\u5229\u7EF4\u4E9A",EC:"\u5384\u74DC\u591A\u5C14",CU:"\u53E4\u5DF4",JM:"\u7259\u4E70\u52A0",PR:"\u6CE2\u591A\u9ECE\u5404",DO:"\u591A\u7C73\u5C3C\u52A0",GT:"\u5371\u5730\u9A6C\u62C9",CR:"\u54E5\u65AF\u8FBE\u9ECE\u52A0",PA:"\u5DF4\u62FF\u9A6C"};function pt(e,t){let n=[],a=r=>{r=String(r||"").toUpperCase(),r&&!n.includes(r)&&n.push(r)};return(e.origin_country||t.origin_country||[]).forEach(a),(e.production_countries||[]).forEach(r=>a(r.iso_3166_1)),e.production_countries&&e.production_countries[0]&&e.production_countries[0].name&&!n.length?[e.production_countries[0].name]:n.map(r=>dt[r]||r)}function vn(e){let t=String(e||"");return/粤语|港产|港片/.test(t)?["\u9999\u6E2F"]:/台配|台剧/.test(t)?["\u53F0\u6E7E"]:/国语|国配|国产|华语/.test(t)?["\u4E2D\u56FD"]:/日语|日剧|日漫|番剧/.test(t)?["\u65E5\u672C"]:/韩语|韩剧/.test(t)?["\u97E9\u56FD"]:["\u5176\u4ED6"]}var xn="https://image.tmdb.org/t/p/";function ut(e,t){let n=e.title||e.name||"",a=e.original_title||e.original_name||"",r=String(e.release_date||e.first_air_date||"").slice(0,4),l=[I(t.title),I((t.title.match(/[\u4e00-\u9fff][\u4e00-\u9fff0-9·：: ]*/)||[])[0]||""),I((t.title.match(/[A-Za-z][A-Za-z0-9' :.-]*/)||[])[0]||"")].filter(i=>i.length>=2),o=0;return l.some(i=>I(n)===i||I(a)===i)?o+=60:l.some(i=>I(n).length>=6&&i.startsWith(I(n))||I(a).length>=6&&i.startsWith(I(a)))?o+=50:l.some(i=>I(n).includes(i)||i.includes(I(n))&&I(n).length>=2)?o+=35:a&&l.some(i=>I(a).includes(i)||i.includes(I(a)))&&(o+=30),t.year&&r&&(o+=t.year===r?30:Math.abs(+t.year-+r)<=1?10:-25),e.poster_path&&(o+=5),o+=Math.min(5,(e.popularity||0)/20),o}var ft=45;function Fe(e,t){if(!Array.isArray(e)||!e.length)return null;let n=e.map(a=>({r:a,score:ut(a,t)})).sort((a,r)=>r.score-a.score);return n[0].score>=ft?n[0]:null}function mt(e={}){let t=String(e.apiKey||process.env.TMDB_API_KEY||"").trim().replace(/^["']|["']$/g,""),n=t.startsWith("eyJ")||t.length>60,a=null,r=e.fetchImpl||globalThis.fetch,s=e.minIntervalMs!=null?e.minIntervalMs:350,l=e.sleep||(f=>new Promise(u=>setTimeout(u,f))),o=0,i=Promise.resolve();function c(f){return i=i.then(async()=>{let u=Math.max(0,o+s-Date.now());return u&&await l(u),o=Date.now(),f()}),i}async function p(f,u){if(!t)return null;let v=new URL("https://api.themoviedb.org/3"+f);n||v.searchParams.set("api_key",t),v.searchParams.set("language","zh-CN");for(let[b,k]of Object.entries(u||{}))k&&v.searchParams.set(b,k);let w=800;for(let b=0;b<3;b++)try{let k={accept:"application/json"};n&&(k.Authorization="Bearer "+t);let y=await c(()=>r(v.toString(),{headers:k}));if(y.status===401||y.status===403){a="tmdb-auth-"+y.status;let P=new Error(a);throw P.tmdbAuth=!0,P}if(y.status===429||y.status>=500)throw new Error("tmdb "+y.status);return y.ok?(a=null,await y.json()):(a="tmdb-"+y.status,null)}catch(k){if(b===2)throw k;await l(w),w*=2}return null}async function d(f){if(!t)return null;let u=f.cat==="series"?["tv","movie"]:["movie","tv"],v=[...new Set([f.title,(f.title.match(/[\u4e00-\u9fff][\u4e00-\u9fff0-9·：: ]*/)||[])[0]?.trim(),(f.title.match(/[A-Za-z][A-Za-z0-9' :.-]*/)||[])[0]?.trim()].filter(Boolean))],w=null,b=u[0];for(let M of u){for(let re of v){let he={query:re,include_adult:"false"};f.year&&(he[M==="movie"?"year":"first_air_date_year"]=f.year);let G=await p("/search/"+M,he);if(w=Fe(G&&G.results,f),!w&&f.year&&(G=await p("/search/"+M,{query:re,include_adult:"false"}),w=Fe(G&&G.results,f)),w){b=M;break}}if(w)break}if(!w)return{matched:!1};let k=w.r.id,y=await p(`/${b}/${k}`,{append_to_response:"credits"})||w.r,P=(y.credits&&y.credits.cast||[]).slice(0,6).map(M=>M.name).filter(Boolean);return{matched:!0,tmdbId:k,tmdbType:b,score:Math.round(w.score),title:y.title||y.name||w.r.title||w.r.name||"",originalTitle:y.original_title||y.original_name||"",year:String(y.release_date||y.first_air_date||"").slice(0,4),overview:y.overview||"",rating:y.vote_average?Math.round(y.vote_average*10)/10:null,genres:(y.genres||[]).map(M=>M.name).filter(Boolean),countries:pt(y,w.r),cast:P,posterPath:y.poster_path||w.r.poster_path||"",backdropPath:y.backdrop_path||w.r.backdrop_path||""}}return{enabled:!!t,lookup:d,get lastError(){return a},bearer:n}}function Ke(e){return we.join(e,"automation-state.json")}function gt(e){try{let t=JSON.parse(K.readFileSync(Ke(e),"utf8"));if(t&&typeof t=="object")return{entries:t.entries||{},overrides:t.overrides||{},lastScanAt:t.lastScanAt||0,tmdbErr:t.tmdbErr||n