=>{let p=c.filter(f=>!f.dup);p.sort(s);let d=p[0];return{season:d.season||1,episode:d.episode,label:d.episodeLabel||r,code:d.code,versions:p}}).sort((r,c)=>r.season-c.season||l(r)-l(c));i.episodeList=o,i.episodeCount=o.length,i.primary=i.cat==="series"&&o.length?o[o.length-1].versions[0]:i.versions[0],i.quality=i.primary?i.primary.quality:"",i.hasBackdrop=!!(i.meta&&i.meta.backdropPath),i.hasPoster=!!(i.meta&&i.meta.posterPath),delete i.episodes,a.push(i)}return a.sort((i,s)=>new Date(s.latestAt)-new Date(i.latestAt)),a}function gn(e){let t=e.filter(a=>a.primary);if(!t.length)return null;let n=t.slice(0,8);return n.find(a=>a.hasBackdrop)||n[0]}function ct(e){return e&&(["mkv","avi","ts","mov"].includes(e.ext)||["hevc","av1","vp9"].includes(e.codec)||/10bit|DTS|AC3|EAC3|TrueHD|Atmos/i.test(e.fileName||""))?"1080":""}function bn(e,t){if(t){let i=e.findIndex(s=>s.name===t);if(i>=0)return i}let n=-1,a=1/0;return e.forEach((i,s)=>{i.ms!=null&&i.ms<a&&(a=i.ms,n=s)}),n>=0?n:0}var dt={US:"\u7F8E\u56FD",GB:"\u82F1\u56FD",CN:"\u4E2D\u56FD",HK:"\u9999\u6E2F",TW:"\u53F0\u6E7E",JP:"\u65E5\u672C",KR:"\u97E9\u56FD",FR:"\u6CD5\u56FD",DE:"\u5FB7\u56FD",IT:"\u610F\u5927\u5229",ES:"\u897F\u73ED\u7259",CA:"\u52A0\u62FF\u5927",AU:"\u6FB3\u5927\u5229\u4E9A",IN:"\u5370\u5EA6",RU:"\u4FC4\u7F57\u65AF",BR:"\u5DF4\u897F",MX:"\u58A8\u897F\u54E5",TR:"\u571F\u8033\u5176",TH:"\u6CF0\u56FD",SG:"\u65B0\u52A0\u5761",MY:"\u9A6C\u6765\u897F\u4E9A",ID:"\u5370\u5EA6\u5C3C\u897F\u4E9A",PH:"\u83F2\u5F8B\u5BBE",VN:"\u8D8A\u5357",NL:"\u8377\u5170",SE:"\u745E\u5178",DK:"\u4E39\u9EA6",NO:"\u632A\u5A01",FI:"\u82AC\u5170",PL:"\u6CE2\u5170",CZ:"\u6377\u514B",HU:"\u5308\u7259\u5229",AT:"\u5965\u5730\u5229",CH:"\u745E\u58EB",BE:"\u6BD4\u5229\u65F6",IE:"\u7231\u5C14\u5170",NZ:"\u65B0\u897F\u5170",ZA:"\u5357\u975E",AR:"\u963F\u6839\u5EF7",CL:"\u667A\u5229",CO:"\u54E5\u4F26\u6BD4\u4E9A",EG:"\u57C3\u53CA",IR:"\u4F0A\u6717",IL:"\u4EE5\u8272\u5217",AE:"\u963F\u8054\u914B",UA:"\u4E4C\u514B\u5170",GR:"\u5E0C\u814A",PT:"\u8461\u8404\u7259",RO:"\u7F57\u9A6C\u5C3C\u4E9A",BG:"\u4FDD\u52A0\u5229\u4E9A",HR:"\u514B\u7F57\u5730\u4E9A",RS:"\u585E\u5C14\u7EF4\u4E9A",IS:"\u51B0\u5C9B",LU:"\u5362\u68EE\u5821",MT:"\u9A6C\u8033\u4ED6",CY:"\u585E\u6D66\u8DEF\u65AF",EE:"\u7231\u6C99\u5C3C\u4E9A",LV:"\u62C9\u8131\u7EF4\u4E9A",LT:"\u7ACB\u9676\u5B9B",SK:"\u65AF\u6D1B\u4F10\u514B",SI:"\u65AF\u6D1B\u6587\u5C3C\u4E9A",BA:"\u6CE2\u9ED1",ME:"\u9ED1\u5C71",MK:"\u5317\u9A6C\u5176\u987F",AL:"\u963F\u5C14\u5DF4\u5C3C\u4E9A",GE:"\u683C\u9C81\u5409\u4E9A",AM:"\u4E9A\u7F8E\u5C3C\u4E9A",KZ:"\u54C8\u8428\u514B\u65AF\u5766",UZ:"\u4E4C\u5179\u522B\u514B\u65AF\u5766",PK:"\u5DF4\u57FA\u65AF\u5766",BD:"\u5B5F\u52A0\u62C9\u56FD",LK:"\u65AF\u91CC\u5170\u5361",NP:"\u5C3C\u6CCA\u5C14",MM:"\u7F05\u7538",KH:"\u67EC\u57D4\u5BE8",LA:"\u8001\u631D",BN:"\u6587\u83B1",QA:"\u5361\u5854\u5C14",SA:"\u6C99\u7279\u963F\u62C9\u4F2F",KW:"\u79D1\u5A01\u7279",OM:"\u963F\u66FC",JO:"\u7EA6\u65E6",LB:"\u9ECE\u5DF4\u5AE9",IQ:"\u4F0A\u62C9\u514B",NG:"\u5C3C\u65E5\u5229\u4E9A",KE:"\u80AF\u5C3C\u4E9A",GH:"\u52A0\u7EB3",MA:"\u6469\u6D1B\u54E5",DZ:"\u963F\u5C14\u53CA\u5229\u4E9A",TN:"\u7A81\u5C3C\u65AF",PE:"\u79D8\u9C81",VE:"\u59D4\u5185\u745E\u62C9",UY:"\u4E4C\u62C9\u572D",PY:"\u5DF4\u62C9\u572D",BO:"\u73BB\u5229\u7EF4\u4E9A",EC:"\u5384\u74DC\u591A\u5C14",CU:"\u53E4\u5DF4",JM:"\u7259\u4E70\u52A0",PR:"\u6CE2\u591A\u9ECE\u5404",DO:"\u591A\u7C73\u5C3C\u52A0",GT:"\u5371\u5730\u9A6C\u62C9",CR:"\u54E5\u65AF\u8FBE\u9ECE\u52A0",PA:"\u5DF4\u62FF\u9A6C"};function pt(e,t){let n=[],a=i=>{i=String(i||"").toUpperCase(),i&&!n.includes(i)&&n.push(i)};return(e.origin_country||t.origin_country||[]).forEach(a),(e.production_countries||[]).forEach(i=>a(i.iso_3166_1)),e.production_countries&&e.production_countries[0]&&e.production_countries[0].name&&!n.length?[e.production_countries[0].name]:n.map(i=>dt[i]||i)}function vn(e){let t=String(e||"");return/粤语|港产|港片/.test(t)?["\u9999\u6E2F"]:/台配|台剧/.test(t)?["\u53F0\u6E7E"]:/国语|国配|国产|华语/.test(t)?["\u4E2D\u56FD"]:/日语|日剧|日漫|番剧/.test(t)?["\u65E5\u672C"]:/韩语|韩剧/.test(t)?["\u97E9\u56FD"]:["\u5176\u4ED6"]}var yn="https://image.tmdb.org/t/p/";function ut(e,t){let n=e.title||e.name||"",a=e.original_title||e.original_name||"",i=String(e.release_date||e.first_air_date||"").slice(0,4),l=[T(t.title),T((t.title.match(/[\u4e00-\u9fff][\u4e00-\u9fff0-9·：: ]*/)||[])[0]||""),T((t.title.match(/[A-Za-z][A-Za-z0-9' :.-]*/)||[])[0]||"")].filter(r=>r.length>=2),o=0;return l.some(r=>T(n)===r||T(a)===r)?o+=60:l.some(r=>T(n).length>=6&&r.startsWith(T(n))||T(a).length>=6&&r.startsWith(T(a)))?o+=50:l.some(r=>T(n).includes(r)||r.includes(T(n))&&T(n).length>=2)?o+=35:a&&l.some(r=>T(a).includes(r)||r.includes(T(a)))&&(o+=30),t.year&&i&&(o+=t.year===i?30:Math.abs(+t.year-+i)<=1?10:-25),e.poster_path&&(o+=5),o+=Math.min(5,(e.popularity||0)/20),o}var ft=45;function De(e,t){if(!Array.isArray(e)||!e.length)return null;let n=e.map(a=>({r:a,score:ut(a,t)})).sort((a,i)=>i.score-a.score);return n[0].score>=ft?n[0]:null}function mt(e={}){let t=String(e.apiKey||process.env.TMDB_API_KEY||"").trim().replace(/^["']|["']$/g,""),n=t.startsWith("eyJ")||t.length>60,a=null,i=e.fetchImpl||globalThis.fetch,s=e.minIntervalMs!=null?e.minIntervalMs:350,l=e.sleep||(f=>new Promise(u=>setTimeout(u,f))),o=0,r=Promise.resolve();function c(f){return r=r.then(async()=>{let u=Math.max(0,o+s-Date.now());return u&&await l(u),o=Date.now(),f()}),r}async function p(f,u){if(!t)return null;let v=new URL("https://api.themoviedb.org/3"+f);n||v.searchParams.set("api_key",t),v.searchParams.set("language","zh-CN");for(let[b,k]of Object.entries(u||{}))k&&v.searchParams.set(b,k);let w=800;for(let b=0;b<3;b++)try{let k={accept:"application/json"};n&&(k.Authorization="Bearer "+t);let x=await c(()=>i(v.toString(),{headers:k}));if(x.status===401||x.status===403){a="tmdb-auth-"+x.status;let q=new Error(a);throw q.tmdbAuth=!0,q}if(x.status===429||x.status>=500)throw new Error("tmdb "+x.status);return x.ok?(a=null,await x.json()):(a="tmdb-"+x.status,null)}catch(k){if(b===2)throw k;await l(w),w*=2}return null}async function d(f){if(!t)return null;let u=f.cat==="series"?["tv","movie"]:["movie","tv"],v=[...new Set([f.title,(f.title.match(/[\u4e00-\u9fff][\u4e00-\u9fff0-9·：: ]*/)||[])[0]?.trim(),(f.title.match(/[A-Za-z][A-Za-z0-9' :.-]*/)||[])[0]?.trim()].filter(Boolean))],w=null,b=u[0];for(let F of u){for(let ie of v){let me={query:ie,include_adult:"false"};f.year&&(me[F==="movie"?"year":"first_air_date_year"]=f.year);let G=await p("/search/"+F,me);if(w=De(G&&G.results,f),!w&&f.year&&(G=await p("/search/"+F,{query:ie,include_adult:"false"}),w=De(G&&G.results,f)),w){b=F;break}}if(w)break}if(!w)return{matched:!1};let k=w.r.id,x=await p(`/${b}/${k}`,{append_to_response:"credits"})||w.r,q=(x.credits&&x.credits.cast||[]).slice(0,6).map(F=>F.name).filter(Boolean);return{matched:!0,tmdbId:k,tmdbType:b,score:Math.round(w.score),title:x.title||x.name||w.r.title||w.r.name||"",originalTitle:x.original_title||x.original_name||"",year:String(x.release_date||x.first_air_date||"").slice(0,4),overview:x.overview||"",rating:x.vote_average?Math.round(x.vote_average*10)/10:null,genres:(x.genres||[]).map(F=>F.name).filter(Boolean),countries:pt(x,w.r),cast:q,posterPath:x.poster_path||w.r.poster_path||"",backdropPath:x.backdrop_path||w.r.backdrop_path||""}}return{enabled:!!t,lookup:d,get lastError(){return a},bearer:n}}function Me(e){return ye.join(e,"automation-state.json")}function ht(e){try{let t=JSON.parse(z.readFileSync(Me(e),"utf8"));if(t&&typeof t=="object")return{entries:t.entries||{},overrides:t.overrides||{},lastScanAt:t.lastScanAt||0,tmdbErr:t.tmdbErr||null}}catch{}return{entries:{},overrides:{},lastScanAt:0}}function gt(e,t){z.mkdirSync(e,{recursive:!0});let n=Me(e)+".tmp";z.writeFileSync(n,JSON.stringify(t)),z.renameSync(n,Me(e))}function Fe(e){return ye.join(e,"tmdb-images")}function bt(e,t,n){if(!t)return"";let a=String(t).replace(/[^A-Za-z0-9._-]/g,"");return ye.join(Fe(e),n+a)}async function vt(e,t,n,a={}){if(!t)return"";let i=bt(e,t,n);if(z.existsSync(i)&&z.statSync(i).size>1024)return i;let l=await(a.fetchImpl||globalThis.fetch)(yn+n+t);if(!l.ok)throw new Error("image "+l.status);let o=Buffer.from(await l.arrayBuffer());if(o.length<1024)throw new Error("image too small");return z.mkdirSync(Fe(e),{recursive:!0}),z.writeFileSync(i+".tmp",o),z.renameSync(i+".tmp",i),yt(e,a.maxBytes||Number(process.env.TMDB_IMAGE_CACHE_MB||300)*1048576),i}function yt(e,t){try{let n=Fe(e),a=z.readdirSync(n).map(s=>{let l=ye.join(n,s),o=z.statSync(l);return{p:l,size:o.size,mtime:o.mtimeMs}}).sort((s,l)=>s.mtime-l.mtime),i=a.reduce((s,l)=>s+l.size,0);for(let s of a){if(i<=t)break;try{z.unlinkSync(s.p),i-=s.size}catch{}}return i}catch{return 0}}async function xn(e,t={}){let n=t.dataDir||"/tmp/movie-site-data",a=t.tmdb||mt(),i=t.now||Date.now(),s=t.state||ht(n),l={scanned:0,processed:0,matched:0,unmatched:0,failed:0,skipped:0},o=new Map;for(let r of e){let c=r.shortCode;if(!c)continue;l.scanned++;let p=ze(r.fileName),d=s.overrides[c]||{};d.title&&(p.title=d.title);let f=ce(p),u=s.entries[c],v=u&&u.status==="done"&&u.matched&&u.meta&&!Array.isArray(u.meta.countries)&&a.enabled,w=(v||u&&u.status==="done"&&!u.matched)&&a.enabled&&(u.nextRematchAt==null||Math.min(u.nextRematchAt,(u.at||0)+6e5)<=i);if(u&&u.status==="done"&&!d.rematch&&!w){l.skipped++;continue}if(u&&u.status==="failed"&&u.nextRetryAt>i&&!d.rematch){l.skipped++;continue}l.processed++;try{let b=o.get(f);if(b===void 0){if(b=a.enabled?await a.lookup(p):null,b&&b.matched){for(let[x,q]of[["posterPath","w780"],["backdropPath","w1280"]])if(b[x])try{await vt(n,b[x],q,t)}catch{}}o.set(f,b)}v&&!(b&&b.matched)&&(b={...u.meta,countries:[]});let k=!!(b&&b.matched);k?l.matched++:l.unmatched++,s.entries[c]={status:"done",workKey:f,parsed:p,meta:k?b:null,matched:k,tmdbEnabled:!!a.enabled,at:i,attempts:(u&&u.attempts||0)+1,nextRematchAt:k?null:i+6e5},d.rematch&&delete s.overrides[c].rematch}catch(b){l.failed++;let k=(u&&u.attempts||0)+1,x=Math.min(6*36e5,6e4*Math.pow(2,k-1));s.entries[c]={status:"failed",workKey:f,parsed:p,attempts:k,error:String(b.message||b).slice(0,120),nextRetryAt:i+x,at:i}}}return s.lastScanAt=i,s.tmdbErr=a.lastError||null,l.tmdbErr=s.tmdbErr,gt(n,s),{stats:l,state:s}}function wn(e,t,n){let a=Date.now();return e.filter(i=>!i.expiresAt||new Date(i.expiresAt)>a).map(i=>{let s=ze(i.fileName),l=t&&t.entries[i.shortCode],o=t&&t.overrides[i.shortCode]||{},r=l&&l.meta?l.meta:null,c=o.title||s.title;return{code:i.shortCode,fileName:i.fileName,title:c,displayTitle:r&&r.title||c,year:r&&r.year||s.year,quality:s.quality,qualityRank:s.qualityRank,episode:s.episode,season:s.season,episodeLabel:s.episodeLabel,cat:s.cat,ext:s.ext,codec:s.codec,kind:n.mediaKind(i.fileName,i.mimeType),sizeBytes:Number(i.sizeBytes||0),sizeLabel:n.fmtSize(i.sizeBytes),uniqueId:i.telegramFileUniqueId||"",createdAt:i.createdAt,downloadWorker:i.downloadWorker||null,meta:r,workKey:ce({...s,title:c}),autoQuality:ct({...s,fileName:i.fileName})}})}xt.exports={parseFileName:ze,normKey:T,workKeyOf:ce,workIdOf:lt,groupWorks:hn,pickHero:gn,pickQuality:ct,pickFastestLine:bn,tmdbScore:ut,chooseTmdbMatch:De,TMDB_THRESHOLD:ft,createTmdbClient:mt,loadState:ht,saveState:gt,cacheImage:vt,cachedImagePath:bt,pruneImageCache:yt,scanOnce:xn,enrichItems:wn,QUALITY_RANK:st,countriesOf:pt,fallbackRegions:vn,COUNTRY_CN:dt}});var St=K((Ba,kt)=>{"use strict";kt.exports="data:image/webp;base64,UklGRnoLAABXRUJQVlA4IG4LAACQMgCdASqAAIAAPmEukkckIqGhJZRreIAMCWIcAPhEUFYL7JZv/XrnmMY/rrk+sT9Pb4fzd+bd6YP9b6QHU27zl/hKCz1G/FZhVd1EHc+rAfoHsAeKR9J/kB71/q3/y+4n+vP/A9af2Bfsp7Kv7VLuAFlmiNTDmH0BCbcsRwbebuljS5nm9+zaxmuAdrINDBrIGByNElrSBfyGX++7N3Uq0ooMv9yze2pEcqrX4wNkvBwRKQ1Qr07P24Ld53CcFh8HhcosmHMfvL6hZ5pnUNgTfmxGQJs34kHS+M8XjrrI4QtNge9XJEhIsA0QhSis2pIT8oBm9dGow+6nl2sGL44PpwwFJ24AQookWfZ2xfLCr6sUSbBoJ6ptL3IO+fAdqNxmymWY0qNJiM78VSLJhfsrFL2Z5DBFanbxFudsemollFCLJIVBjP09Zz8oVFd9gAvItyeGtttgtmGEhJbpnMMk/sY6OYvd3K96oXTrMOXQOqRD8iyN5YF5iZ+myDlwoXGn+B//F5pZlEAypBorc8vebS2eAhinDWnngCX7AAD+/0hTx0W8DR3ZRH8Ccea+fH+kMyY26ZunJwGzL5f3dybKDdDIjKxmeTdyf8WDCuG2DOjYp03zUrurY/9LMwC1u/QS684+KWH9Vo5Sgdb9PlQ+53uc8IJFqYE5+cLdWlC8QkigmjyMBZBMUWrxAGd1kRODnM3sT2CBW4lrbZW6waZw65CyXtJYZuzLMYLLZBsfxRuLf/gHqD7kbsVN02WgNySNYToTD2yvHLIJApyvDsabWiP+IaFHXZ1FZNAgHYqhFN0ggl8tRtxglPvOPmY+mx11QTF0RRnW8y9iA6Uf8D/lO3GIZvPNnXzZVAClSrLtszdjz8wesJeZdRUzj2jZeo0zj5dYSDjFfACF/p+JcmDnRYZZQzw5akZpzVtBUUJzMGy5mMMDKIAGS2kcxFnazsZC8FGAKDXivuFpu9p7P9zoP0IhI6iKp5x0jpK8l2fYOoAV9TDGeV2yMdj6AgNQ5+amsbgaOQW0xgy1yw4ZYpuxdP4DygW1h4RXPfnS1J15+jX2ABXjZwEpMO2of8vJJZ0Apb5qd/5mr9avilDaMEO8UlBMS3fKkjaK7aKwyZAWdlC3jE+X6gpVUG9esUvfXXd9cxvz1JpnrsFjOkxRQhgEorL4FXgyYoFhLaUoRNR/B+6p0cnJZXEz+ztn6U8TSa3GUU34LzCZfV6ZWixbaOT+DoJGP7drr/oTkDhCO4084c0m5qWjawTbXia+/itH9pAijzhXoGQqbRrdMxPwzaX9A4WiOQuSln/j9W7af29RdW0ZGrEVIqYXVOStqehqe0iaw8f8RDGNeZfmnRSRhkTMdoCn/D+lYwYN8DWrhhFobKDsJGMBaGe4akYpkAMsRUe75ynaI1r+To2YFOefl/QtQ6t1k+rzbNzAbodzBcb5c4wDAZe52+R6PATePZ0/i6QHEPYXNI4L6PaT6Ym91kCt8X5pG8zUvJyghKm/T9+6+alDVlwvjw10DH0dgL+YP96j8Az6RMujZgxqPbDWp2tYp8sQfzPNfM/lX1N9gBvru8xPzT5FHRNXfrCUug3Bf0/9P+pBlC5Ch0Unss3J40buCnrEQLR7xLmeCyegA5OatVa4TfVbmxPR7mkTWEcDHV/TWAm8Z71sIyhPqpLLu6JxvgfhJ/U1NxQJGvGpR1DcGBs7ZPSdR5iBrI1mXrUPP0ZfjVjVHtqTuV4u2cFEL1cULP1dsIOvv8Cyp3TwXfUDijGLTAzbYc1JwulAvYmHicV7zH06xgeZ1xXLSbfvWQwlE0oZ0+B+0ZzLACCXgPwUuwsqY/GBHcq1eneu32kff/b/VBnUjUPbEzmY3HxxZF+f5AtivWkpdgrg98VY6CeFZ4BdD9aRtdnW9FypQ3ireNXc207ATh8Z6szpfLSZfhH60VUA19cu6FX3Yj3Nfx9w3GZV/GF2NCMJkK35tQpl9UkHy5Ertwgf53fHEpELDmZlQ3uHbxtF7QTkhptN3vUwfKKJ29RahJlTw2X2rBMd2JmCxkyhl3GXOL1NYbigJzBnGAw/SYEpB7ZiREOqs+gaCMYWV+oAedTdTlCWpSjXjHizMGfGiPvYPEmKQTSRD9Dvt6sh/P5PmDCGO+yNjbUCGUZx6kgXNWm/zobAt/AC7qJzvB47yU7g+w/CfqJMq1LsxZBByiTQjt3/JmBoy2O7EUpxhtwXhADDoqcafyO3LmqjahEkws5ZL98lsGl4vl08XVuDLN/jaoLODe664jc8mt6q6SR2C9E1fKOPcRETYbeawFU8CGuu/+yADsy2gMYPLafsJy8YosIZlYYyL6hFiDc2k90hAdizVfH+Sb70+Lql9ZMZ/Od1ew6+gJ5IT3ALfTESz6AC1w8CZR/KHoYBpkPjE4H0gdd6L0lHulFEeTeirIU698QLIkEcku6XVtmRADLbahOlwtseWlv0vao7daP5R2fHNa5r9vhKWcUy9XPOPAFVAN0xclECKSa4j/aRbI1OIBV4GU41aeEwYx2jD/a9C292MgdIuH/akRCg7P6Gz9svNOqtHTV1y/IkPWH/+fgWytOeIyn8s+Oeygx/2sgrz0I/Fi8gYPRajbWkZhqD1kbi3/f07vCWm2nE1R5KGW/oGm0+3ClJgeMnVHSRWqxkNvpPY8XKnQxiIycvLP1cxJmOXQi9j84cLRuUxKpJuhytA3wgKXWP8RHqtN0ctwxVp/uqYlo3M5g0b94exD/EPjO5U/PdQyf7QLQ1i1pbVbkO4IuddOcTQhUjRT7t0ypaIsq+rjwVOeEGC/e+A3dn0orhEsSaAtgSiABIOFC4mpkFE7EUTEZ4ZdvTlRHvM4SE+sFbqdRcWYb0HaWdMJ5M6bkPlcZcAkZ8Gj/4zRSwIPsZUJb9b4y+5fSJrWMaMIwXi/Qm4g9UALXm+zB4oAC903k7+zBIeDnK/XLlvs8SePQkZXXjZYVo7HlNKXmEMlVO9xmabYpBD8Yph38nCwF99Kz/GlnJYN9IQwR45oSrXJRmDKTn1ziYpdUY+X5oJ8EIqbecFINsLGevu/izWUf0/9vstNY1h/vEVZJqv1l34lYl16JurwJfVSu+QotBno2ipkhoPPA1cSSMktdMKC4vvt4PBs6kHUVMsPkKajkLQ0+5ScGI6QPCjSnHWMLthF28hsAjpXiCjOeoZuqdvEXmBl/VVDQXTLje54gK591YNq3qDVIX4dorgNTKrObIBXy4/c2JrjwdG50jiElXacla9Zt83rs1BLCKdk5jkRFmJd7L51mEy5kHkwKq2Bntcv2QpDibm+k9/RrlAUvz7anubbF1EdwB5tAb78rOP2YBwAVqWemgheC27oTBIGbo0jbhFcCfVeOi+dpjLxDLnm5PBhZcFmCya3p+EG5Y0GZQViraGjBLe3nFrdOHVnTkKIMrGhHy2W9VYFiVKZIPSIJRicUHdAaRDwU7u4dKWmqzV61tDANKglglaYbGB1s3V1NbHQ6cS2d/imru9uyvyCNT2KCrAtnboOobnPzAX5EsmvXXcd5Niw6Ez0ETg4+RPLFhZ1peKV7P0GP2p9AXZhtMgjbl9bmJWVhyPuhzBXyjZXq/5J2Ts3DAoxmv966mV4HbE2/RoJ3bloY/NsaFhwC75GuwXH9GENcMhsac2hwgcOL79kRQNhG+EXMvN3sBlWl7/JyTkQzJc8e/iXNOYcsW0iL9KU2oCiirpkS42CIRzJvcj0FYR95Kt4RrGyNh2NHAhM5KEkX5/ciDzRsGYxGIp8UBNydSgbbbPXd1lZ4k/3wK0TnYCKB9XOc63OZQ2cbzxzs919rAH8O0l82u5B3PD4bJ7XPB0/7f7Be5e5SL09OO7oeZxk4Qy9otdBz6GDr9stW3nmMdQhMLcAAA"});var He=K((Na,Et)=>{var kn=`
/* \u5168\u5C4F\u5BB9\u5668\u6E05\u6389\u8D1F\u8FB9\u8DDD/\u5185\u8FB9\u8DDD\u5F3A\u5236\u8D34\u6EE1\u89C6\u53E3\u56DB\u8FB9\uFF08\u540C\u6E90\u7AD9\uFF09\uFF0Coverflow visible \u4E0D\u88C1\u5916\u6269\u753B\u9762 */
.vwrap:fullscreen,.vwrap:-webkit-full-screen{background:#000;position:fixed;inset:0;margin:0!important;padding:0!important;border:none;border-radius:0;width:100vw;width:100dvw;height:100vh;height:100dvh;max-width:none;max-height:none;overflow:visible!important;contain:layout;box-shadow:none!important}
.vwrap:fullscreen .video-js,.vwrap:-webkit-full-screen .video-js{position:absolute;inset:0;width:100dvw!important;height:100dvh!important;overflow:visible!important;background:#000}
.vwrap:fullscreen .vjs-tech,.vwrap:-webkit-full-screen .vjs-tech{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;max-height:none!important;margin:0;padding:0;border:none;border-radius:0;object-fit:contain;background:#000}
/* \u586B\u6EE1\uFF1Acover \u94FA\u6EE1\u56DB\u8FB9\u88C1\u5207\u4E0D\u53D8\u5F62 + \u6316\u5B54\u8D85\u626B\u63CF\u5411\u56DB\u8FB9\u5916\u6269\u5B89\u5168\u533A\u8D34\u7269\u7406\u8FB9\u7F18 */
.vwrap.fs-fill:fullscreen .vjs-tech,.vwrap.fs-fill:-webkit-full-screen .vjs-tech{left:calc(-1*env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(100dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:cover}
/* \u5BBD\u5C4F\uFF08\u8BE6\u60C5+\u5C0F\u9501\u5BB9\u5668\u6863\uFF09\uFF1A\u5411\u5DE6\u5916\u6269 20dvw+\u8D85\u626B\u63CF\u786C\u8D34\u6444\u50CF\u5934\u4FA7\uFF082026-12-18 22:26
   \u9ED1\u8FB9\u56DE\u5F52\u540E\u7531 8dvw \u52A0\u5927\u5230\u4E0E\u586B\u5145\u6863\u540C\u7EA7\uFF09\uFF0C\u53F3\u8FB9\u540C\u6B65\u52A0\u5BBD\u4FDD\u6301\u8D34\u8FB9\uFF0C\u62C9\u4F38\u94FA\u6EE1 */
.vwrap.fs-wide:fullscreen .vjs-tech,.vwrap.fs-wide:-webkit-full-screen .vjs-tech{left:calc(-20dvw - env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(120dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:fill}
/* \u586B\u5145\uFF08\u7528\u6237\u65B0\u589E\u5BF9\u6BD4\u6863\uFF09\uFF1A\u5F3A\u5236\u62C9\u4F38\u586B\u6EE1\u6574\u5C4F\u542B\u6444\u50CF\u5934\u533A\uFF0C\u5DE6\u5916\u6269 20dvw \u6700\u72E0 */
.vwrap.fs-stretch:fullscreen .vjs-tech,.vwrap.fs-stretch:-webkit-full-screen .vjs-tech{left:calc(-20dvw - env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(120dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:fill}
.vwrap.fs-manual:fullscreen .vjs-tech,.vwrap.fs-manual:-webkit-full-screen .vjs-tech{object-fit:contain;touch-action:none}
/* will-change \u53EA\u5728\u624B\u52A8\u624B\u52BF\u8FDB\u884C\u4E2D\u4E34\u65F6\u52A0\uFF0C\u5E38\u9A7B\u4F1A\u5360 GPU \u56FE\u5C42\u62D6\u6162\u5BBD\u5C4F\u89E3\u7801\u5408\u6210 */
.vwrap.fs-gesturing .vjs-tech{will-change:transform}
/* \u975E\u5168\u5C4F\u6A2A\u5C4F\u4E5F\u6309\u6863\u4F4D object-fit\uFF08\u5BB9\u5668\u5916\u6269\u7531 JS applyOverscan \u505A\uFF09 */
.vwrap.fs-fill .vjs-tech{object-fit:cover}.vwrap.fs-original .vjs-tech,.vwrap.fs-manual .vjs-tech{object-fit:contain}
.vwrap.fs-wide .vjs-tech,.vwrap.fs-stretch .vjs-tech{object-fit:fill}
.vwrap .vjs-poster{background-size:cover!important;background-position:center!important}
/* \u7AD6\u5C4F\u9884\u89C8\u53EA\u4E00\u5957 Video.js \u63A7\u4EF6\uFF1A\u753B\u9762 contain \u4E0D\u62C9\u4F38\uFF0C\u6D77\u62A5 cover \u94FA\u6EE1\u4E0D\u7559\u7AD6\u6761 */
@media(orientation:portrait){.vwrap:not(:fullscreen) .vjs-tech{object-fit:contain!important}}
/* \u53F3\u4E0B\u89D2\u5168\u5C4F\u6309\u94AE\u6062\u590D\u53EF\u89C1\uFF08\u65E7\u7248\u539F\u751F\u6309\u94AE\u540C\u4F4D\u7F6E\uFF0C\u7528\u6237\u786E\u8BA4\u521A\u521A\u90A3\u4E2A\u4E0B\u9762\u539F\u751F\u90A3\u4E2A\u6CA1\u6709\u4E86\uFF09\uFF1A
   \u4E0D\u518D\u9690\u85CF Video.js \u5168\u5C4F\u94AE\uFF0C\u70B9\u51FB\u88AB JS \u62E6\u622A\u6539\u8D70\u539F\u751F\u5168\u5C4F video \u672C\u8EAB\u586B\u6EE1\u6444\u50CF\u5934\u533A */
.video-js .vjs-fullscreen-control{display:block!important;order:99}
/* \u539F\u751F\u5168\u5C4F\uFF08\u65E7\u7248\u53F3\u4E0B\u89D2\u6309\u94AE\u540C\u6B3E\uFF09\uFF1A\u5168\u5C4F\u7684\u662F video \u5143\u7D20\u672C\u8EAB\uFF0C\u6D4F\u89C8\u5668\u539F\u751F\u63A7\u4EF6\u63A5\u7BA1\uFF0C
   \u539F\u751F\u5168\u5C4F\u80FD\u5EF6\u4F38\u8FDB\u524D\u7F6E\u6444\u50CF\u5934\u533A\u586B\u6EE1\uFF08\u7528\u6237\u622A\u56FE\u5B9E\u8BC1\uFF09\uFF0C\u5BB9\u5668\u5168\u5C4F\u53CD\u800C\u7559\u9ED1\u8FB9\u3002
   \u5BBD\u5C4F/\u586B\u5145\u6863\u5F3A\u5236 fill \u62C9\u6EE1\u6574\u5C4F\uFF0C\u586B\u6EE1 cover\uFF0C\u539F\u5C4F contain\u3002
   \u5361\u987F\u4F18\u5316\uFF1A\u539F\u751F\u5168\u5C4F\u53EA\u9760 object-fit\uFF0C\u4E0D\u53E0 transform/\u5916\u6269\u5C3A\u5BF8/will-change\uFF0C
   \u907F\u514D GPU \u5BF9\u6574\u5C4F\u89C6\u9891\u518D\u505A\u4E00\u5C42\u7F29\u653E\u5408\u6210\u3002 */
.vjs-tech:fullscreen,.vjs-tech:-webkit-full-screen{left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none;max-height:none!important;margin:0;padding:0;border:none;border-radius:0;background:#000;object-fit:contain;transform:none!important;will-change:auto!important}
.vwrap.fs-fill .vjs-tech:fullscreen,.vwrap.fs-fill .vjs-tech:-webkit-full-screen{object-fit:cover}
.vwrap.fs-wide .vjs-tech:fullscreen,.vwrap.fs-wide .vjs-tech:-webkit-full-screen,
.vwrap.fs-stretch .vjs-tech:fullscreen,.vwrap.fs-stretch .vjs-tech:-webkit-full-screen{object-fit:fill}
/* \u539F\u751F\u5168\u5C4F/\u64AD\u653E\u4E2D\uFF1A\u9875\u9762\u80CC\u540E\u52A8\u753B\u4E0E\u6BDB\u73BB\u7483\u5168\u505C\uFF0CGPU \u53EA\u4F3A\u5019\u89C6\u9891 */
body.native-fs .topbar,body.is-playing .topbar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
body.native-fs .vwrap{box-shadow:none!important}
body.native-overlay .vjs-control-bar{display:none!important}
body.native-overlay .topbar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.video-js .vjs-control-bar{padding-left:var(--overscan-left,0px);padding-right:var(--overscan-right,0px)}
.vwrap.fs-locked .vjs-control-bar{display:none!important}
/* \u753B\u9762\u6A21\u5F0F\u6298\u53E0\u6761\uFF08\u540C\u6E90\u7AD9\uFF09\uFF1A\u9ED8\u8BA4\u53EA\u9732\u5F53\u524D\u6863\uFF0C\u70B9\u5F00\u5C55\u5F00\uFF0C\u9009\u5B8C\u6536\u8D77 */
#fsmodebar{display:inline-flex;align-items:center;gap:3px}
#fsmodeOpts{display:none;align-items:center;gap:4px;flex-wrap:wrap}
#fsmodebar.open #fsmodeOpts{display:inline-flex}
.fsmode.on{background:linear-gradient(92deg,#0284c7,#38bdf8)!important;color:#fff!important;font-weight:700}
/* \u5168\u5C4F\u6D6E\u5C42\uFF1A\u5207\u6863+\u8BE6\u7EC6+\u81EA\u52A8+\u9000\u51FA\uFF0C\u70B9\u753B\u9762\u663E\u793A 2.5 \u79D2\u81EA\u52A8\u9690\u85CF\uFF1B\u5B9E\u5E95\u8272\u4E0D\u7528\u6BDB\u73BB\u7483 */
#fsoverlay{position:absolute;top:8px;right:8px;z-index:7;display:none;gap:5px;align-items:center;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 44px);background:rgba(4,18,38,.88);border:1px solid rgba(125,211,252,.45);border-radius:999px;padding:3px 4px;contain:layout paint}
.vwrap:fullscreen #fsoverlay,.vwrap:-webkit-full-screen #fsoverlay{display:flex}
#fsoverlay.hide{opacity:0;pointer-events:none}
#fsoverlay button{border:1px solid rgba(140,190,255,.4);background:rgba(10,35,70,.92);color:#dbeafe;border-radius:999px;padding:4px 8px;min-height:28px;font-size:10px;line-height:1.2;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#fsoverlay button.on{background:#0284c7;color:#fff;border-color:#38bdf8;font-weight:700}
/* \u5C0F\u9501\uFF1A\u5F88\u5C0F\u4E00\u4E2A\uFF0C\u6A2A\u5C4F\u5168\u5C4F\u5DE6\u4E0A\u89D2\u534A\u900F\u660E\u5E38\u9A7B\uFF1B\u9501\u5B9A\u65F6\u53EA\u5269\u5B83\uFF0C\u70B9\u5B83\u89E3\u9501 */
#fslock{position:absolute;top:8px;left:8px;z-index:8;display:none;width:30px;height:30px;padding:0;border-radius:50%;border:1px solid rgba(140,190,255,.35);background:rgba(4,18,38,.55);color:#dbeafe;font-size:14px;line-height:1;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;opacity:.75;contain:layout paint}
.vwrap:fullscreen #fslock,.vwrap:-webkit-full-screen #fslock{display:block}
.vwrap.fs-locked #fslock{opacity:1;background:rgba(2,132,199,.85);border-color:#38bdf8}
.vwrap.fs-locked #fsoverlay{opacity:0!important;pointer-events:none!important}
/* \u8BE6\u7EC6\u7EDF\u8BA1\uFF08YouTube \u5F0F\uFF09\uFF1A\u5168\u5C4F\u5DE6\u4E0A\u5C0F\u9762\u677F\uFF0C\u5B9E\u6D4B\u6BCF 2 \u79D2\u5237\u65B0\uFF0C\u4E0D\u6321\u624B\u52BF */
#fsstats{position:absolute;top:36px;left:8px;z-index:6;display:none;max-width:min(80vw,370px);background:rgba(0,0,0,.74);color:#f1f5f9;border:1px solid rgba(125,211,252,.35);border-radius:8px;padding:8px 10px;font-size:11px;line-height:1.6;pointer-events:none;white-space:pre-line;contain:layout paint}
.vwrap{position:relative}
#fsstats.show{display:block}
.vwrap.fs-locked #fsstats.show{display:block!important}
`,Sn=`<div class="bar" id="fitBar"><span class="lab">\u753B\u9762</span>
<button type="button" class="chip on" id="fsbtn" aria-pressed="false" title="\u9ED8\u8BA4\u5BBD\u5C4F\u89C2\u770B\uFF1A\u5BB9\u5668\u5168\u5C4F\u5BBD\u5C4F\u586B\u6EE1\u6444\u50CF\u5934\u533A\uFF0C\u89C2\u770B\u753B\u9762\u5185\u6709\u8BE6\u60C5\u548C\u5C0F\u9501">\u26F6 \u5BBD\u5C4F\u89C2\u770B\uFF08\u8BE6\u60C5+\u5C0F\u9501\uFF09</button>
<button type="button" class="chip" id="nativeFsBtn" aria-pressed="false" title="\u539F\u751F\u5BBD\u5C4F\u6EE1\u5C4F\u65E0\u9ED1\u8FB9\uFF1A\u6D4F\u89C8\u5668\u539F\u751F\u5168\u5C4F video \u672C\u8EAB\u586B\u6EE1\u6444\u50CF\u5934\u533A\uFF1B\u753B\u9762\u5185\u6CA1\u6709\u8BE6\u60C5\u548C\u5C0F\u9501\uFF0C\u957F\u63093\u79D2\u4E0A\u8BE6\u60C5">\u{1F4FA} \u539F\u751F\u5168\u5C4F</button>
<button type="button" class="chip" id="pureNativeBtn" aria-pressed="false" title="\u5907\u9009\u7EAF\u6EE1\u5C4F\uFF1A\u6D4F\u89C8\u5668\u539F\u751F\u5168\u5C4F video \u672C\u8EAB\uFF0C\u65E0\u9ED1\u8FB9\u4F46\u753B\u9762\u5185\u6CA1\u6709\u8BE6\u60C5\u548C\u5C0F\u9501">\u7EAF\u6EE1\u5C4F\u5907\u9009</button>
<button type="button" class="chip" id="statsBarBtn" aria-pressed="false" title="\u8BE6\u60C5\uFF1A\u5206\u8FA8\u7387/\u4E0B\u8F7D\u7387/\u97F3\u9891\u89E3\u7801/\u89C6\u9891\u89E3\u7801/\u5E27\u7387/\u7F13\u51B2">\u{1F4CA} \u8BE6\u60C5</button>
<button type="button" class="chip" id="nativeLockBtn" aria-pressed="false" title="\u8FDB\u5BBD\u5C4F\u89C2\u770B\u5E76\u4E0A\u5C0F\u9501\u9632\u8BEF\u89E6">\u{1F512} \u5C0F\u9501</button>
<span class="lab" title="\u539F\u751F\u5168\u5C4F\u6EE1\u5C4F\u65E0\u9ED1\u8FB9\uFF1B\u5BBD\u5C4F\u89C2\u770B\u753B\u9762\u5185\u6709\u8BE6\u60C5+\u5C0F\u9501\uFF0C\u957F\u63093\u79D2\u4E0A\u8BE6\u60C5\uFF0C\u5DE6\u4E0A\u89D2\u5C0F\u9501\u70B9\u6309\u4E0A\u9501">\u539F\u751F\u6EE1\u5C4F\u65E0\u9ED1\u8FB9 \xB7 \u5BBD\u5C4F\u89C2\u770B\u5185\u8BE6\u60C5+\u5C0F\u9501</span>
<span id="fsmodebar" title="\u5168\u5C4F\u753B\u9762\u6A21\u5F0F\uFF08\u70B9\u5F00\u6298\u53E0\u9009\u62E9\uFF09"><button type="button" class="chip" id="fsmodeToggle" aria-expanded="false" title="\u753B\u9762\u6A21\u5F0F\uFF0C\u70B9\u5F00\u9009\u62E9">\u{1F39E}\uFE0F <span id="fsmodeNow">\u5BBD\u5C4F</span> \u25BE</button><span id="fsmodeOpts">
<button type="button" class="chip fsmode" data-fsmode="original" title="\u539F\u5C4F\uFF1A\u5B8C\u6574\u753B\u9762\u4E0D\u88C1\u5207">\u{1F5BC}\uFE0F \u539F\u5C4F</button><button type="button" class="chip fsmode" data-fsmode="fill" title="\u586B\u6EE1\uFF1Acover \u94FA\u6EE1\u56DB\u8FB9\u88C1\u5207\u4E0D\u53D8\u5F62">\u{1F532} \u586B\u6EE1</button><button type="button" class="chip fsmode" data-fsmode="wide" title="\u5BBD\u5C4F\u586B\u6EE1\uFF1A\u5DE6\u53F3\u4E0A\u4E0B\u5EF6\u4F38\u5230\u8FB9\u7F18\u62C9\u4F38\u94FA\u6EE1">\u2194\uFE0F \u5BBD\u5C4F</button><button type="button" class="chip fsmode" data-fsmode="stretch" title="\u586B\u5145\uFF1A\u5F3A\u5236\u62C9\u4F38\u586B\u6EE1\u6574\u5C4F\u542B\u6444\u50CF\u5934\u533A">\u{1F9F2} \u586B\u5145</button><button type="button" class="chip fsmode" data-fsmode="manual" title="\u624B\u52A8\u8C03\u8BD5\uFF1A\u62D6\u52A8\u79FB\u4F4D\u3001\u53CC\u6307\u7F29\u653E">\u270B \u624B\u52A8</button></span></span></div>`,En=`
(function(){
var wrap=document.getElementById('vwrap');
var el=player.el().querySelector('.vjs-tech');
if(!wrap||!el)return;
try{el.controls=false;}catch(e){} // \u9884\u89C8/\u5BB9\u5668\u5BBD\u5C4F\u53EA\u7528 Video.js \u63A7\u4EF6\uFF0C\u9632\u539F\u751F\u63A7\u4EF6\u53E0\u52A0
try{if(player.controls)player.controls(true);}catch(e){}
var MODES=['original','fill','wide','stretch','manual'];
var modeNames={original:'\u{1F5BC}\uFE0F \u539F\u5C4F',fill:'\u{1F532} \u586B\u6EE1',wide:'\u2194\uFE0F \u5BBD\u5C4F',stretch:'\u{1F9F2} \u586B\u5145',manual:'\u270B \u624B\u52A8'};
var fsMode='wide';
try{var savedMode=localStorage.getItem('fs-mode')||localStorage.getItem('movie-fit');
if(MODES.indexOf(savedMode)>=0)fsMode=savedMode;}catch(e){}
var mScale=1,mX=0,mY=0,rafPending=false;
function applyTransform(){
if(rafPending)return;rafPending=true;
requestAnimationFrame(function(){rafPending=false;
el.style.transform=(fsMode==='manual'&&(mScale!==1||mX||mY))
?'translate3d('+mX+'px,'+mY+'px,0) scale('+mScale+')':'';});
}
function autoFit(){mScale=1;mX=0;mY=0;applyTransform();}
// \u6316\u5B54\u8D85\u626B\u63CF\uFF08\u540C\u6E90\u7AD9\uFF09\uFF1Aenv \u8BFB\u4E0D\u5230\u65F6\u6309\u7269\u7406\u5C4F\u4E0E\u89C6\u53E3\u5DEE\u503C\u5916\u6269\uFF0C\u5DEE\u503C\u5168\u7ED9\u6444\u50CF\u5934\u4FA7
// \uFF08\u6A2A\u5C4F angle 90/\u672A\u77E5=\u5DE6\u4FA7\uFF0C270=\u53F3\u4FA7\uFF09\uFF1B\u5BBD\u5C4F\u518D\u591A\u6269 8% \u5C4F\u5BBD\u786C\u8D34\u9ED1\u8FB9\uFF0C
// \u586B\u5145\u6863\u591A\u6269 20% \u6700\u72E0\uFF0C\u7528\u6237\u5BF9\u6BD4\u54EA\u6863\u9ED1\u8FB9\u6D88\u5931\u3002
// \u5361\u987F\u4F18\u5316\uFF1Ainsets \u6309\u65B9\u5411\u7F13\u5B58\uFF08\u4E0D\u518D\u6BCF\u6B21\u63D2 DOM \u6D4B\uFF09\uFF0C\u540C\u5C3A\u5BF8\u540C\u6863\u4F4D\u76F4\u63A5\u8DF3\u8FC7\uFF0C
// \u539F\u751F\u5168\u5C4F\uFF08video \u672C\u8EAB\u5168\u5C4F\uFF09\u4E0D\u505A\u5916\u6269\u2014\u2014\u539F\u751F\u5168\u5C4F\u9760 object-fit \u586B\u6EE1\uFF0C\u5916\u6269\u53EA\u6DFB GPU \u8D1F\u62C5\u3002
var insetsCache=null,insetsKey='';
function readInsets(){try{
var angle=(screen.orientation&&screen.orientation.angle);
var key=String(angle)+'|'+window.innerWidth+'x'+window.innerHeight;
if(insetsCache&&insetsKey===key)return insetsCache;
var p=document.createElement('div');
p.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)';
document.body.appendChild(p);var cs=getComputedStyle(p);
var v={l:parseFloat(cs.paddingLeft)||0,r:parseFloat(cs.paddingRight)||0,t:parseFloat(cs.paddingTop)||0,b:parseFloat(cs.paddingBottom)||0};
p.remove();insetsCache=v;insetsKey=key;return v;}catch(e){return{l:0,r:0,t:0,b:0};}}
var overscanSig='';
function clearOverscan(){overscanSig='';
el.style.left='';el.style.top='';el.style.width='';el.style.height='';
wrap.style.left='';wrap.style.width='';wrap.style.removeProperty('--overscan-left');wrap.style.removeProperty('--overscan-right');}
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null;}
function inFs(){return !!fsEl();}
function inNativeFs(){return fsEl()===el;}
function applyOverscan(){try{
if(inNativeFs()){if(overscanSig!=='native'){clearOverscan();overscanSig='native';}return;}
var iw=window.innerWidth||0,ih=window.innerHeight||0;
if(['fill','wide','stretch'].indexOf(fsMode)<0||!iw||!ih||iw<ih){clearOverscan();return;}
var sig=fsMode+'|'+iw+'x'+ih+'|'+(inFs()?'fs':'win');
if(sig===overscanSig)return;
var sw=(screen&&screen.width)||0,sh=(screen&&screen.height)||0;
var fullW=Math.max(sw,sh),fullH=Math.min(sw,sh);
var ins=readInsets(),L=ins.l,R=ins.r,T=ins.t,B=ins.b;
var diffW=Math.max(0,fullW-iw),diffH=Math.max(0,fullH-ih);
var angle=(screen.orientation&&screen.orientation.angle);
if(diffW>L+R){var rest=diffW-(L+R);if(angle===270)R+=rest;else L+=rest;}
if(diffH>T+B)B+=diffH-(T+B);
if(fsMode==='wide'){
var extra=Math.max(120,Math.min(300,Math.round(iw*0.20)));
if(angle===270)R+=extra;else L+=extra;}
if(fsMode==='stretch'){
var extra2=Math.max(120,Math.min(300,Math.round(iw*0.20)));
if(angle===270)R+=extra2;else L+=extra2;}
if(inFs()){ // \u5168\u5C4F\u5BB9\u5668\u5DF2\u8D34\u89C6\u53E3\uFF0C\u53EA\u5916\u6269\u753B\u9762 tech\uFF08\u540C\u6E90\u7AD9\uFF09\uFF0C\u63A7\u5236\u6761\u53D8\u91CF\u907F\u6444\u50CF\u5934
wrap.style.left='';wrap.style.width='';
el.style.left=(-L)+'px';el.style.top=(-T)+'px';
el.style.width=(iw+L+R)+'px';el.style.height=(ih+T+B)+'px';
wrap.style.setProperty('--overscan-left',L+'px');wrap.style.setProperty('--overscan-right',R+'px');
overscanSig=sig;
}else if(ih<=620){ // \u6A2A\u5C4F\u975E\u5168\u5C4F\u5916\u6269\u6574\u4E2A\u5BB9\u5668
el.style.left='';el.style.top='';el.style.width='';el.style.height='';
wrap.style.left=(-L)+'px';wrap.style.width=(iw+L+R)+'px';
wrap.style.setProperty('--overscan-left',L+'px');wrap.style.setProperty('--overscan-right',R+'px');
overscanSig=sig;
}else clearOverscan();
}catch(e){clearOverscan();}}
var overscanRaf=false;
function scheduleOverscan(){if(overscanRaf)return;overscanRaf=true;
requestAnimationFrame(function(){overscanRaf=false;applyOverscan();});}
var modeBar=document.getElementById('fsmodebar');
var modeToggle=document.getElementById('fsmodeToggle');
var modeNow=document.getElementById('fsmodeNow');
if(modeToggle&&modeBar)modeToggle.addEventListener('click',function(){
var open=modeBar.classList.toggle('open');
modeToggle.setAttribute('aria-expanded',open?'true':'false');});
var modeBtns=Array.prototype.slice.call(document.querySelectorAll('[data-fsmode]'));
var modeInited=false;
function setMode(m){
if(MODES.indexOf(m)<0)m='fill';
if(modeInited&&m===fsMode){
if(modeBar)modeBar.classList.remove('open');
if(modeToggle)modeToggle.setAttribute('aria-expanded','false');
return;}
modeInited=true;fsMode=m;overscanSig='';
try{localStorage.setItem('fs-mode',m);localStorage.setItem('movie-fit',m);}catch(e){}
if(modeNow)modeNow.textContent=modeNames[m]||m;
if(modeBar)modeBar.classList.remove('open');
if(modeToggle)modeToggle.setAttribute('aria-expanded','false');
MODES.forEach(function(k){wrap.classList.toggle('fs-'+k,k===m);});
if(m==='manual')applyTransform();else autoFit();
applyOverscan();
modeBtns.forEach(function(b){var on=b.dataset.fsmode===m;
b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
}
modeBtns.forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.fsmode);});});
// \u5168\u5C4F\u5185\u6D6E\u5C42\uFF1A\u4E94\u6863+\u8BE6\u7EC6+\u81EA\u52A8\u590D\u4F4D+\u9000\u51FA\uFF0C\u70B9\u753B\u9762\u663E\u793A\u30012.5\u79D2\u81EA\u52A8\u9690\u85CF
var overlay=document.createElement('div');overlay.id='fsoverlay';
overlay.innerHTML='<button type="button" data-fsmode="original" title="\u539F\u5C4F\uFF1A\u5B8C\u6574\u753B\u9762\u4E0D\u88C1\u5207">\u{1F5BC}\uFE0F \u539F\u5C4F</button>'
+'<button type="button" data-fsmode="fill" title="\u586B\u6EE1\uFF1Acover \u94FA\u6EE1\u56DB\u8FB9">\u{1F532} \u586B\u6EE1</button>'
+'<button type="button" data-fsmode="wide" title="\u5BBD\u5C4F\u586B\u6EE1\uFF1A\u5EF6\u4F38\u5230\u8FB9\u7F18\u62C9\u4F38\u94FA\u6EE1">\u2194\uFE0F \u5BBD\u5C4F</button>'
+'<button type="button" data-fsmode="stretch" title="\u586B\u5145\uFF1A\u5F3A\u5236\u62C9\u4F38\u586B\u6EE1\u6574\u5C4F\u542B\u6444\u50CF\u5934\u533A">\u{1F9F2} \u586B\u5145</button>'
+'<button type="button" data-fsmode="manual" title="\u624B\u52A8\u8C03\u8BD5\uFF1A\u62D6\u52A8\u79FB\u4F4D\u3001\u53CC\u6307\u7F29\u653E">\u270B \u624B\u52A8</button>'
+'<button type="button" id="fsstatsbtn" title="\u67E5\u770B\u8BE6\u7EC6\u7EDF\u8BA1\uFF1A\u5206\u8FA8\u7387/\u5E27/\u7F13\u51B2/\u8FDE\u63A5\u901F\u5EA6">\u{1F4CA} \u8BE6\u7EC6</button>'
+'<button type="button" id="fsauto" title="\u81EA\u52A8\u8C03\u8BD5\u590D\u4F4D">\u2728 \u81EA\u52A8</button>'
+'<button type="button" id="fsexit">\u2715 \u9000\u51FA</button>';
wrap.appendChild(overlay);
overlay.querySelectorAll('[data-fsmode]').forEach(function(b){modeBtns.push(b);
b.addEventListener('click',function(e){e.stopPropagation();setMode(b.dataset.fsmode);pokeOverlay();});});
overlay.querySelector('#fsauto').addEventListener('click',function(e){e.stopPropagation();autoFit();pokeOverlay();});
var fsBtn=document.getElementById('fsbtn');
overlay.querySelector('#fsexit').addEventListener('click',function(e){e.stopPropagation();if(fsBtn)fsBtn.click();});
// \u5C0F\u9501\uFF08\u5DE6\u4E0A\u89D2\uFF0C\u5F88\u5C0F\u4E00\u4E2A\uFF0C\u540C\u6E90\u7AD9\uFF09\uFF1A\u70B9\u9501\u540E\u9501\u5B9A\u89C2\u770B\u2014\u2014\u9690\u85CF\u63A7\u5236\u6761\u548C\u6D6E\u5C42\uFF0C
// \u753B\u9762\u70B9\u6309/\u62D6\u52A8\u5168\u90E8\u62E6\u622A\u9632\u8BEF\u89E6\u6682\u505C\u5FEB\u8FDB\uFF0C\u53EA\u5269\u5C0F\u9501\uFF0C\u70B9\u5B83\u89E3\u9501\uFF1B\u6A2A\u5C4F\u65B9\u5411\u4FDD\u6301\u9501\u5B9A
var lockBtn=document.createElement('button');
lockBtn.type='button';lockBtn.id='fslock';lockBtn.textContent='\u{1F513}';
lockBtn.title='\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B';lockBtn.setAttribute('aria-label','\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B');
lockBtn.setAttribute('aria-pressed','false');
wrap.appendChild(lockBtn);
var fsLocked=false;
function setLocked(on){
fsLocked=on;
wrap.classList.toggle('fs-locked',on);
lockBtn.textContent=on?'\u{1F512}':'\u{1F513}';
lockBtn.title=on?'\u89E3\u9501':'\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B';
lockBtn.setAttribute('aria-label',on?'\u89E3\u9501':'\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B');
lockBtn.setAttribute('aria-pressed',on?'true':'false');
if(on)overlay.classList.add('hide');else pokeOverlay();
}
lockBtn.addEventListener('click',function(e){e.stopPropagation();setLocked(!fsLocked);});
lockBtn.addEventListener('pointerdown',function(e){e.stopPropagation();});
['pointerdown','click','dblclick','touchstart'].forEach(function(ev){
wrap.addEventListener(ev,function(e){
if(!fsLocked||e.target===lockBtn)return;
e.preventDefault();e.stopPropagation();
},true);});
var overlayTimer=null,lastPoke=0;
function pokeOverlay(){
if(fsLocked)return;
var now=Date.now();
overlay.classList.remove('hide');
if(now-lastPoke<400)return;
lastPoke=now;clearTimeout(overlayTimer);
overlayTimer=setTimeout(function(){overlay.classList.add('hide');},2500);
}
wrap.addEventListener('pointerdown',pokeOverlay,{passive:true});
// \u8BE6\u7EC6\u7EDF\u8BA1\uFF08\u540C\u6E90\u7AD9\uFF09\uFF1A\u5168\u5C4F\u6D6E\u5C42\u70B9\u300C\u{1F4CA} \u8BE6\u7EC6\u300D\u5F00\u5173\uFF0C\u5206\u8FA8\u7387/\u5E27/\u4E22\u5E27/\u7F13\u51B2/\u8FDE\u63A5\u901F\u5EA6
// \u5168\u662F\u6D4F\u89C8\u5668\u5B9E\u6D4B\uFF0C\u6D4B\u4E0D\u5230\u5982\u5B9E\u5199\u6D4B\u4E0D\u5230\uFF0C\u4E0D\u7F16\u6570\u3002
// \u5361\u987F\u4F18\u5316\uFF1A2 \u79D2\u4E00\u5237\u3001\u53EA\u5728\u5BB9\u5668\u5168\u5C4F\u8DD1\uFF08\u539F\u751F\u5168\u5C4F\u505C\uFF09\u3001\u663E\u793A\u5C3A\u5BF8\u7F13\u5B58\u4E0D\u6BCF\u5237\u91CF\u5E03\u5C40\u3001
// \u5185\u5BB9\u6CA1\u53D8\u4E0D\u91CD\u7ED8\u3001\u9875\u9762\u4E0D\u53EF\u89C1\u8DF3\u8FC7\u3002
var statsEl=document.createElement('div');statsEl.id='fsstats';
wrap.appendChild(statsEl);
var statsBtn=overlay.querySelector('#fsstatsbtn');
var statsOn=false;try{statsOn=localStorage.getItem('fs-stats')==='1';}catch(e){}
var statsTimer=null,prevFrames=null,prevFrameAt=0,prevResBytes=null,prevResAt=0,lastFps=null,lastSpeed=null,statsRect=null,statsText='',prevBufferedEnd=null,prevBufferedAt=0,lastBufferRate=null;
try{if(performance.setResourceTimingBufferSize)performance.setResourceTimingBufferSize(300);}catch(e){}
function fmtT(t){if(!isFinite(t)||t<0)return '--:--';t=Math.floor(t);
var h=Math.floor(t/3600),m=Math.floor(t%3600/60),ss=t%60;
return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0');}
function resBytes(){try{var sum=0,any=false;
var entries=performance.getEntriesByType('resource');
for(var i=entries.length-1;i>=0;i--){var e=entries[i];
if(e.name.indexOf('/p/')<0)continue;
var b=e.transferSize||e.encodedBodySize||0;if(b>0){sum+=b;any=true;}}
return any?sum:null;}catch(e){return null;}}
function codecInfo(){
var info=(typeof MEDIA_INFO!=='undefined'&&MEDIA_INFO)||{};
var name=String(info.fileName||'').toUpperCase();
var qEl=document.querySelector('#qBar .chip.on');
var q=qEl?qEl.textContent:'';
var tierTranscoded=/\u517C\u5BB9\u6863|720p|480p/.test(q);
var v='',a='',ch='';
if(tierTranscoded){v='H.264\uFF08\u517C\u5BB9\u8F6C\u7801\u6863\uFF09';a='AAC\uFF08\u517C\u5BB9\u8F6C\u7801\u6863\uFF09';ch='2.0';}
else{
if(/HEVC|X265|H\\.?265/.test(name)||info.codec==='hevc')v='HEVC / H.265';
else if(/AV1/.test(name)||info.codec==='av1')v='AV1';
else if(/VP9/.test(name)||info.codec==='vp9')v='VP9';
else if(/X264|H\\.?264|AVC/.test(name)||info.codec==='h264')v='H.264 / AVC';
else if((info.ext||'')==='mp4'||(info.ext||'')==='m4v')v='\u6D4B\u4E0D\u5230\uFF08MP4 \u5BB9\u5668\uFF0C\u6587\u4EF6\u540D\u672A\u6807\u7F16\u7801\uFF09';
else v='\u6D4B\u4E0D\u5230\uFF08\u6587\u4EF6\u540D\u672A\u6807\u7F16\u7801\uFF09';
if(/EAC3|E-AC-3|DDP|DOLBY DIGITAL PLUS/.test(name))a='E-AC-3 / \u675C\u6BD4\u6570\u5B57+';
else if(/AC3|DOLBY DIGITAL/.test(name))a='AC-3 / \u675C\u6BD4\u6570\u5B57';
else if(/DTS/.test(name))a='DTS';
else if(/TRUEHD/.test(name))a='TrueHD';
else if(/FLAC/.test(name))a='FLAC';
else if(/OPUS/.test(name))a='Opus';
else if(/AAC/.test(name))a='AAC';
else if(/MP3/.test(name))a='MP3';
else a='\u6D4B\u4E0D\u5230\uFF08\u6587\u4EF6\u540D\u672A\u6807\u97F3\u9891\u7F16\u7801\uFF09';
var cm=name.match(/(7\\.1|5\\.1|2\\.0|2CH|6CH|8CH)/);
ch=cm?cm[1].replace('CH',' \u58F0\u9053'):'\u6D4B\u4E0D\u5230';
}
try{
var vt=el.videoTracks&&el.vide