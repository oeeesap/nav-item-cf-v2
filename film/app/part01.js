ull}}catch{}return{entries:{},overrides:{},lastScanAt:0}}function ht(e,t){K.mkdirSync(e,{recursive:!0});let n=Ke(e)+".tmp";K.writeFileSync(n,JSON.stringify(t)),K.renameSync(n,Ke(e))}function De(e){return we.join(e,"tmdb-images")}function bt(e,t,n){if(!t)return"";let a=String(t).replace(/[^A-Za-z0-9._-]/g,"");return we.join(De(e),n+a)}async function vt(e,t,n,a={}){if(!t)return"";let r=bt(e,t,n);if(K.existsSync(r)&&K.statSync(r).size>1024)return r;let l=await(a.fetchImpl||globalThis.fetch)(xn+n+t);if(!l.ok)throw new Error("image "+l.status);let o=Buffer.from(await l.arrayBuffer());if(o.length<1024)throw new Error("image too small");return K.mkdirSync(De(e),{recursive:!0}),K.writeFileSync(r+".tmp",o),K.renameSync(r+".tmp",r),xt(e,a.maxBytes||Number(process.env.TMDB_IMAGE_CACHE_MB||300)*1048576),r}function xt(e,t){try{let n=De(e),a=K.readdirSync(n).map(s=>{let l=we.join(n,s),o=K.statSync(l);return{p:l,size:o.size,mtime:o.mtimeMs}}).sort((s,l)=>s.mtime-l.mtime),r=a.reduce((s,l)=>s+l.size,0);for(let s of a){if(r<=t)break;try{K.unlinkSync(s.p),r-=s.size}catch{}}return r}catch{return 0}}async function yn(e,t={}){let n=t.dataDir||"/tmp/movie-site-data",a=t.tmdb||mt(),r=t.now||Date.now(),s=t.state||gt(n),l={scanned:0,processed:0,matched:0,unmatched:0,failed:0,skipped:0},o=new Map;for(let i of e){let c=i.shortCode;if(!c)continue;l.scanned++;let p=Me(i.fileName),d=s.overrides[c]||{};d.title&&(p.title=d.title);let f=de(p),u=s.entries[c],v=u&&u.status==="done"&&u.matched&&u.meta&&!Array.isArray(u.meta.countries)&&a.enabled,w=(v||u&&u.status==="done"&&!u.matched)&&a.enabled&&(u.nextRematchAt==null||Math.min(u.nextRematchAt,(u.at||0)+6e5)<=r);if(u&&u.status==="done"&&!d.rematch&&!w){l.skipped++;continue}if(u&&u.status==="failed"&&u.nextRetryAt>r&&!d.rematch){l.skipped++;continue}l.processed++;try{let b=o.get(f);if(b===void 0){if(b=a.enabled?await a.lookup(p):null,b&&b.matched){for(let[y,P]of[["posterPath","w780"],["backdropPath","w1280"]])if(b[y])try{await vt(n,b[y],P,t)}catch{}}o.set(f,b)}v&&!(b&&b.matched)&&(b={...u.meta,countries:[]});let k=!!(b&&b.matched);k?l.matched++:l.unmatched++,s.entries[c]={status:"done",workKey:f,parsed:p,meta:k?b:null,matched:k,tmdbEnabled:!!a.enabled,at:r,attempts:(u&&u.attempts||0)+1,nextRematchAt:k?null:r+6e5},d.rematch&&delete s.overrides[c].rematch}catch(b){l.failed++;let k=(u&&u.attempts||0)+1,y=Math.min(6*36e5,6e4*Math.pow(2,k-1));s.entries[c]={status:"failed",workKey:f,parsed:p,attempts:k,error:String(b.message||b).slice(0,120),nextRetryAt:r+y,at:r}}}return s.lastScanAt=r,s.tmdbErr=a.lastError||null,l.tmdbErr=s.tmdbErr,ht(n,s),{stats:l,state:s}}function wn(e,t,n){let a=Date.now();return e.filter(r=>!r.expiresAt||new Date(r.expiresAt)>a).map(r=>{let s=Me(r.fileName),l=t&&t.entries[r.shortCode],o=t&&t.overrides[r.shortCode]||{},i=l&&l.meta?l.meta:null,c=o.title||s.title;return{code:r.shortCode,fileName:r.fileName,title:c,displayTitle:i&&i.title||c,year:i&&i.year||s.year,quality:s.quality,qualityRank:s.qualityRank,episode:s.episode,season:s.season,episodeLabel:s.episodeLabel,cat:s.cat,ext:s.ext,codec:s.codec,kind:n.mediaKind(r.fileName,r.mimeType),sizeBytes:Number(r.sizeBytes||0),sizeLabel:n.fmtSize(r.sizeBytes),uniqueId:r.telegramFileUniqueId||"",createdAt:r.createdAt,downloadWorker:r.downloadWorker||null,meta:i,workKey:de({...s,title:c}),autoQuality:ct({...s,fileName:r.fileName})}})}yt.exports={parseFileName:Me,normKey:I,workKeyOf:de,workIdOf:lt,groupWorks:gn,pickHero:hn,pickQuality:ct,pickFastestLine:bn,tmdbScore:ut,chooseTmdbMatch:Fe,TMDB_THRESHOLD:ft,createTmdbClient:mt,loadState:gt,saveState:ht,cacheImage:vt,cachedImagePath:bt,pruneImageCache:xt,scanOnce:yn,enrichItems:wn,QUALITY_RANK:st,countriesOf:pt,fallbackRegions:vn,COUNTRY_CN:dt}});var kt=Z((Ca,St)=>{"use strict";St.exports="data:image/webp;base64,UklGRnoLAABXRUJQVlA4IG4LAACQMgCdASqAAIAAPmEukkckIqGhJZRreIAMCWIcAPhEUFYL7JZv/XrnmMY/rrk+sT9Pb4fzd+bd6YP9b6QHU27zl/hKCz1G/FZhVd1EHc+rAfoHsAeKR9J/kB71/q3/y+4n+vP/A9af2Bfsp7Kv7VLuAFlmiNTDmH0BCbcsRwbebuljS5nm9+zaxmuAdrINDBrIGByNElrSBfyGX++7N3Uq0ooMv9yze2pEcqrX4wNkvBwRKQ1Qr07P24Ld53CcFh8HhcosmHMfvL6hZ5pnUNgTfmxGQJs34kHS+M8XjrrI4QtNge9XJEhIsA0QhSis2pIT8oBm9dGow+6nl2sGL44PpwwFJ24AQookWfZ2xfLCr6sUSbBoJ6ptL3IO+fAdqNxmymWY0qNJiM78VSLJhfsrFL2Z5DBFanbxFudsemollFCLJIVBjP09Zz8oVFd9gAvItyeGtttgtmGEhJbpnMMk/sY6OYvd3K96oXTrMOXQOqRD8iyN5YF5iZ+myDlwoXGn+B//F5pZlEAypBorc8vebS2eAhinDWnngCX7AAD+/0hTx0W8DR3ZRH8Ccea+fH+kMyY26ZunJwGzL5f3dybKDdDIjKxmeTdyf8WDCuG2DOjYp03zUrurY/9LMwC1u/QS684+KWH9Vo5Sgdb9PlQ+53uc8IJFqYE5+cLdWlC8QkigmjyMBZBMUWrxAGd1kRODnM3sT2CBW4lrbZW6waZw65CyXtJYZuzLMYLLZBsfxRuLf/gHqD7kbsVN02WgNySNYToTD2yvHLIJApyvDsabWiP+IaFHXZ1FZNAgHYqhFN0ggl8tRtxglPvOPmY+mx11QTF0RRnW8y9iA6Uf8D/lO3GIZvPNnXzZVAClSrLtszdjz8wesJeZdRUzj2jZeo0zj5dYSDjFfACF/p+JcmDnRYZZQzw5akZpzVtBUUJzMGy5mMMDKIAGS2kcxFnazsZC8FGAKDXivuFpu9p7P9zoP0IhI6iKp5x0jpK8l2fYOoAV9TDGeV2yMdj6AgNQ5+amsbgaOQW0xgy1yw4ZYpuxdP4DygW1h4RXPfnS1J15+jX2ABXjZwEpMO2of8vJJZ0Apb5qd/5mr9avilDaMEO8UlBMS3fKkjaK7aKwyZAWdlC3jE+X6gpVUG9esUvfXXd9cxvz1JpnrsFjOkxRQhgEorL4FXgyYoFhLaUoRNR/B+6p0cnJZXEz+ztn6U8TSa3GUU34LzCZfV6ZWixbaOT+DoJGP7drr/oTkDhCO4084c0m5qWjawTbXia+/itH9pAijzhXoGQqbRrdMxPwzaX9A4WiOQuSln/j9W7af29RdW0ZGrEVIqYXVOStqehqe0iaw8f8RDGNeZfmnRSRhkTMdoCn/D+lYwYN8DWrhhFobKDsJGMBaGe4akYpkAMsRUe75ynaI1r+To2YFOefl/QtQ6t1k+rzbNzAbodzBcb5c4wDAZe52+R6PATePZ0/i6QHEPYXNI4L6PaT6Ym91kCt8X5pG8zUvJyghKm/T9+6+alDVlwvjw10DH0dgL+YP96j8Az6RMujZgxqPbDWp2tYp8sQfzPNfM/lX1N9gBvru8xPzT5FHRNXfrCUug3Bf0/9P+pBlC5Ch0Unss3J40buCnrEQLR7xLmeCyegA5OatVa4TfVbmxPR7mkTWEcDHV/TWAm8Z71sIyhPqpLLu6JxvgfhJ/U1NxQJGvGpR1DcGBs7ZPSdR5iBrI1mXrUPP0ZfjVjVHtqTuV4u2cFEL1cULP1dsIOvv8Cyp3TwXfUDijGLTAzbYc1JwulAvYmHicV7zH06xgeZ1xXLSbfvWQwlE0oZ0+B+0ZzLACCXgPwUuwsqY/GBHcq1eneu32kff/b/VBnUjUPbEzmY3HxxZF+f5AtivWkpdgrg98VY6CeFZ4BdD9aRtdnW9FypQ3ireNXc207ATh8Z6szpfLSZfhH60VUA19cu6FX3Yj3Nfx9w3GZV/GF2NCMJkK35tQpl9UkHy5Ertwgf53fHEpELDmZlQ3uHbxtF7QTkhptN3vUwfKKJ29RahJlTw2X2rBMd2JmCxkyhl3GXOL1NYbigJzBnGAw/SYEpB7ZiREOqs+gaCMYWV+oAedTdTlCWpSjXjHizMGfGiPvYPEmKQTSRD9Dvt6sh/P5PmDCGO+yNjbUCGUZx6kgXNWm/zobAt/AC7qJzvB47yU7g+w/CfqJMq1LsxZBByiTQjt3/JmBoy2O7EUpxhtwXhADDoqcafyO3LmqjahEkws5ZL98lsGl4vl08XVuDLN/jaoLODe664jc8mt6q6SR2C9E1fKOPcRETYbeawFU8CGuu/+yADsy2gMYPLafsJy8YosIZlYYyL6hFiDc2k90hAdizVfH+Sb70+Lql9ZMZ/Od1ew6+gJ5IT3ALfTESz6AC1w8CZR/KHoYBpkPjE4H0gdd6L0lHulFEeTeirIU698QLIkEcku6XVtmRADLbahOlwtseWlv0vao7daP5R2fHNa5r9vhKWcUy9XPOPAFVAN0xclECKSa4j/aRbI1OIBV4GU41aeEwYx2jD/a9C292MgdIuH/akRCg7P6Gz9svNOqtHTV1y/IkPWH/+fgWytOeIyn8s+Oeygx/2sgrz0I/Fi8gYPRajbWkZhqD1kbi3/f07vCWm2nE1R5KGW/oGm0+3ClJgeMnVHSRWqxkNvpPY8XKnQxiIycvLP1cxJmOXQi9j84cLRuUxKpJuhytA3wgKXWP8RHqtN0ctwxVp/uqYlo3M5g0b94exD/EPjO5U/PdQyf7QLQ1i1pbVbkO4IuddOcTQhUjRT7t0ypaIsq+rjwVOeEGC/e+A3dn0orhEsSaAtgSiABIOFC4mpkFE7EUTEZ4ZdvTlRHvM4SE+sFbqdRcWYb0HaWdMJ5M6bkPlcZcAkZ8Gj/4zRSwIPsZUJb9b4y+5fSJrWMaMIwXi/Qm4g9UALXm+zB4oAC903k7+zBIeDnK/XLlvs8SePQkZXXjZYVo7HlNKXmEMlVO9xmabYpBD8Yph38nCwF99Kz/GlnJYN9IQwR45oSrXJRmDKTn1ziYpdUY+X5oJ8EIqbecFINsLGevu/izWUf0/9vstNY1h/vEVZJqv1l34lYl16JurwJfVSu+QotBno2ipkhoPPA1cSSMktdMKC4vvt4PBs6kHUVMsPkKajkLQ0+5ScGI6QPCjSnHWMLthF28hsAjpXiCjOeoZuqdvEXmBl/VVDQXTLje54gK591YNq3qDVIX4dorgNTKrObIBXy4/c2JrjwdG50jiElXacla9Zt83rs1BLCKdk5jkRFmJd7L51mEy5kHkwKq2Bntcv2QpDibm+k9/RrlAUvz7anubbF1EdwB5tAb78rOP2YBwAVqWemgheC27oTBIGbo0jbhFcCfVeOi+dpjLxDLnm5PBhZcFmCya3p+EG5Y0GZQViraGjBLe3nFrdOHVnTkKIMrGhHy2W9VYFiVKZIPSIJRicUHdAaRDwU7u4dKWmqzV61tDANKglglaYbGB1s3V1NbHQ6cS2d/imru9uyvyCNT2KCrAtnboOobnPzAX5EsmvXXcd5Niw6Ez0ETg4+RPLFhZ1peKV7P0GP2p9AXZhtMgjbl9bmJWVhyPuhzBXyjZXq/5J2Ts3DAoxmv966mV4HbE2/RoJ3bloY/NsaFhwC75GuwXH9GENcMhsac2hwgcOL79kRQNhG+EXMvN3sBlWl7/JyTkQzJc8e/iXNOYcsW0iL9KU2oCiirpkS42CIRzJvcj0FYR95Kt4RrGyNh2NHAhM5KEkX5/ciDzRsGYxGIp8UBNydSgbbbPXd1lZ4k/3wK0TnYCKB9XOc63OZQ2cbzxzs919rAH8O0l82u5B3PD4bJ7XPB0/7f7Be5e5SL09OO7oeZxk4Qy9otdBz6GDr9stW3nmMdQhMLcAAA"});var Pe=Z((Ba,Tt)=>{var Sn=`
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
`,kn=`<div class="bar" id="fitBar"><span class="lab">\u753B\u9762</span>
<button type="button" class="chip on" id="fsbtn" aria-pressed="false" title="\u9ED8\u8BA4\u5BBD\u5C4F\u89C2\u770B\uFF1A\u5BB9\u5668\u5168\u5C4F\u5BBD\u5C4F\u586B\u6EE1\u6444\u50CF\u5934\u533A\uFF0C\u89C2\u770B\u753B\u9762\u5185\u6709\u8BE6\u60C5\u548C\u5C0F\u9501">\u26F6 \u5BBD\u5C4F\u89C2\u770B\uFF08\u8BE6\u60C5+\u5C0F\u9501\uFF09</button>
<button type="button" class="chip" id="nativeFsBtn" aria-pressed="false" title="\u539F\u751F\u5BBD\u5C4F\u6EE1\u5C4F\u65E0\u9ED1\u8FB9\uFF1A\u6D4F\u89C8\u5668\u539F\u751F\u5168\u5C4F video \u672C\u8EAB\u586B\u6EE1\u6444\u50CF\u5934\u533A\uFF1B\u753B\u9762\u5185\u6CA1\u6709\u8BE6\u60C5\u548C\u5C0F\u9501\uFF0C\u957F\u63093\u79D2\u4E0A\u8BE6\u60C5">\u{1F4FA} \u539F\u751F\u5168\u5C4F</button>
<button type="button" class="chip" id="pureNativeBtn" aria-pressed="false" title="\u5907\u9009\u7EAF\u6EE1\u5C4F\uFF1A\u6D4F\u89C8\u5668\u539F\u751F\u5168\u5C4F video \u672C\u8EAB\uFF0C\u65E0\u9ED1\u8FB9\u4F46\u753B\u9762\u5185\u6CA1\u6709\u8BE6\u60C5\u548C\u5C0F\u9501">\u7EAF\u6EE1\u5C4F\u5907\u9009</button>
<button type="button" class="chip" id="statsBarBtn" aria-pressed="false" title="\u8BE6\u60C5\uFF1A\u5206\u8FA8\u7387/\u4E0B\u8F7D\u7387/\u97F3\u9891\u89E3\u7801/\u89C6\u9891\u89E3\u7801/\u5E27\u7387/\u7F13\u51B2">\u{1F4CA} \u8BE6\u60C5</button>
<button type="button" class="chip" id="nativeLockBtn" aria-pressed="false" title="\u8FDB\u5BBD\u5C4F\u89C2\u770B\u5E76\u4E0A\u5C0F\u9501\u9632\u8BEF\u89E6">\u{1F512} \u5C0F\u9501</button>
<span class="lab" title="\u539F\u751F\u5168\u5C4F\u6EE1\u5C4F\u65E0\u9ED1\u8FB9\uFF1B\u5BBD\u5C4F\u89C2\u770B\u753B\u9762\u5185\u6709\u8BE6\u60C5+\u5C0F\u9501\uFF0C\u957F\u63093\u79D2\u4E0A\u8BE6\u60C5\uFF0C\u5DE6\u4E0A\u89D2\u5C0F\u9501\u70B9\u6309\u4E0A\u9501">\u539F\u751F\u6EE1\u5C4F\u65E0\u9ED1\u8FB9 \xB7 \u5BBD\u5C4F\u89C2\u770B\u5185\u8BE6\u60C5+\u5C0F\u9501</span>
<span id="fsmodebar" title="\u5168\u5C4F\u753B\u9762\u6A21\u5F0F\uFF08\u70B9\u5F00\u6298\u53E0\u9009\u62E9\uFF09"><button type="button" class="chip" id="fsmodeToggle" aria-expanded="false" title="\u753B\u9762\u6A21\u5F0F\uFF0C\u70B9\u5F00\u9009\u62E9">\u{1F39E}\uFE0F <span id="fsmodeNow">\u5BBD\u5C4F</span> \u25BE</button><span id="fsmodeOpts">
<button type="button" class="chip fsmode" data-fsmode="original" title="\u539F\u5C4F\uFF1A\u5B8C\u6574\u753B\u9762\u4E0D\u88C1\u5207">\u{1F5BC}\uFE0F \u539F\u5C4F</button><button type="button" class="chip fsmode" data-fsmode="fill" title="\u586B\u6EE1\uFF1Acover \u94FA\u6EE1\u56DB\u8FB9\u88C1\u5207\u4E0D\u53D8\u5F62">\u{1F532} \u586B\u6EE1</button><button type="button" class="chip fsmode" data-fsmode="wide" title="\u5BBD\u5C4F\u586B\u6EE1\uFF1A\u5DE6\u53F3\u4E0A\u4E0B\u5EF6\u4F38\u5230\u8FB9\u7F18\u62C9\u4F38\u94FA\u6EE1">\u2194\uFE0F \u5BBD\u5C4F</button><button type="button" class="chip fsmode" data-fsmode="stretch" title="\u586B\u5145\uFF1A\u5F3A\u5236\u62C9\u4F38\u586B\u6EE1\u6574\u5C4F\u542B\u6444\u50CF\u5934\u533A">\u{1F9F2} \u586B\u5145</button><button type="button" class="chip fsmode" data-fsmode="manual" title="\u624B\u52A8\u8C03\u8BD5\uFF1A\u62D6\u52A8\u79FB\u4F4D\u3001\u53CC\u6307\u7F29\u653E">\u270B \u624B\u52A8</button></span></span></div>`,Tn=`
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
var vt=el.videoTracks&&el.videoTracks[0];
if(vt&&vt.label)v+=' \xB7 '+vt.label;
var at=el.audioTracks&&el.audioTracks[0];
if(at&&at.label)a+=' \xB7 '+at.label;
}catch(e){}
return {video:v,audio:a,channels:ch,info:info};
}
function updateStats(){
if(!statsOn||document.hidden||inNativeFs())return;
var now=performance.now(),fps=lastFps,totalFrames,droppedFrames;
try{var q=el.getVideoPlaybackQuality&&el.getVideoPlaybackQuality();
if(q){if(prevFrames!==null&&now>prevFrameAt&&!el.paused){
var f=(q.totalVideoFrames-prevFrames)/((now-prevFrameAt)/1000);
if(f>=0&&f<240)fps=Math.round(f);}
prevFrames=q.totalVideoFrames;prevFrameAt=now;lastFps=fps;
totalFrames=q.totalVideoFrames;droppedFrames=q.droppedVideoFrames;}}catch(e){}
var rb=resBytes();
if(rb!==null&&prevResBytes!==null&&now>prevResAt){
var d=rb-prevResBytes;
lastSpeed=d>=0?d*8/((now-prevResAt)/1000):null;}
if(rb!==null){prevResBytes=rb;prevResAt=now;}
var ahead=0,bufferedEnd=0;try{for(var i=0;i<el.buffered.length;i++){
bufferedEnd=Math.max(bufferedEnd,el.buffered.end(i));
if(el.buffered.start(i)<=el.currentTime+0.5&&el.buffered.end(i)>el.currentTime)
ahead=Math.max(ahead,el.buffered.end(i)-el.currentTime);}}catch(e){}
var ci=codecInfo();
var duration=(isFinite(el.duration)&&el.duration>0)?el.duration:0;
var fileBytes=Number(ci.info.sizeBytes||0);
var avgBitrate=(fileBytes>0&&duration>0)?fileBytes*8/duration:null;
if(prevBufferedEnd!==null&&now>prevBufferedAt&&avgBitrate){
var grown=bufferedEnd-prevBufferedEnd;
lastBufferRate=grown>=0?grown*avgBitrate/((now-prevBufferedAt)/1000):null;
}
prevBufferedEnd=bufferedEnd;prevBufferedAt=now;
var speed=(lastSpeed!==null&&lastSpeed>0)?lastSpeed:lastBufferRate;
var speedSrc=(lastSpeed!==null&&lastSpeed>0)?'\u5B9E\u6D4B\u4E0B\u8F7D\u91CF':(lastBufferRate!==null?'\u7F13\u51B2\u589E\u957F\u4F30\u7B97':'');
if(!statsRect){var r0=el.getBoundingClientRect();statsRect={w:r0.width,h:r0.height};}
var dpr=window.devicePixelRatio||1;
var qOn=document.querySelector('#qBar .chip.on');
var lineOn=document.querySelector('#lineBar .chip.on');
var conn=navigator.connection||{};
var state=el.ended?'\u5DF2\u7ED3\u675F':el.paused?'\u6682\u505C':el.readyState<3?'\u7F13\u51B2\u4E2D':'\u64AD\u653E\u4E2D';
function fmtSpeed(bps){
if(bps===null||bps===undefined||!isFinite(bps))return '\u6D4B\u4E0D\u5230';
return (bps/8/1048576).toFixed(2)+' MB/s \xB7 '+(bps>=1e6?(bps/1e6).toFixed(2)+' Mbps':Math.round(bps/1e3)+' Kbps');
}
var text=[
'\u{1F4CA} \u8BE6\u60C5\uFF08\u5BBD\u5C4F\u89C2\u770B\u753B\u9762\u5185\uFF09',
'\u5206\u8FA8\u7387 '+(el.videoWidth?el.videoWidth+'\xD7'+el.videoHeight:'\u6D4B\u4E0D\u5230')
+(qOn?' \xB7 \u6863\u4F4D '+qOn.textContent:'')+' \xB7 \u753B\u9762 '+(modeNames[fsMode]||fsMode),
'\u663E\u793A '+Math.round(statsRect.w*dpr)+'\xD7'+Math.round(statsRect.h*dpr)
+'\uFF08\u89C6\u53E3 '+Math.round(statsRect.w)+'\xD7'+Math.round(statsRect.h)+' \xD7'+dpr+'\uFF09',
'\u89C6\u9891\u89E3\u7801 '+ci.video,
'\u97F3\u9891\u89E3\u7801 '+ci.audio+' \xB7 \u58F0\u9053 '+ci.channels+' \xB7 \u97F3\u91CF '+Math.round((el.muted?0:el.volume)*100)+'%',
'\u65F6\u901F/\u4E0B\u8F7D\u7387 '+fmtSpeed(speed)+(speedSrc?'\uFF08'+speedSrc+'\uFF09':''),
'\u7801\u7387 '+(avgBitrate?fmtSpeed(avgBitrate)+'\uFF08\u6587\u4EF6\u5927\u5C0F\xF7\u65F6\u957F'+(qOn&&qOn.textContent!=='\u539F\u753B'?'\uFF0C\u539F\u753B\u4F30\u7B97':'')+'\uFF09':'\u6D4B\u4E0D\u5230'),
'\u5E27\u7387 '+(fps===null||fps===undefined?'\u6D4B\u4E0D\u5230':fps+' fps')
+(typeof totalFrames==='number'?' \xB7 \u603B\u5E27 '+totalFrames+' / \u4E22\u5E27 '+(droppedFrames||0):''),
'\u7F13\u51B2 '+ahead.toFixed(1)+'s \xB7 \u5DF2\u7F13\u51B2\u5230 '+fmtT(bufferedEnd)+' \xB7 \u8FDB\u5EA6 '+fmtT(el.currentTime)
+(duration?' / '+fmtT(duration):'')+' \xB7 \u500D\u901F '+el.playbackRate+'x',
'\u7F51\u7EDC '+(conn.effectiveType||'\u6D4B\u4E0D\u5230')
+(conn.downlink?' \xB7 \u4E0B\u884C\u4F30\u8BA1 '+conn.downlink+' Mbps':'')
+(conn.rtt?' \xB7 RTT '+conn.rtt+'ms':''),
'\u5BB9\u5668 '+((ci.info.ext||'').toUpperCase()||'\u6D4B\u4E0D\u5230')+' \xB7 '+state
+(lineOn?' \xB7 \u7EBF\u8DEF '+lineOn.textContent:''),
'\u65F6\u95F4 '+new Date().toLocaleString('zh-CN',{hour12:false})
].join('\\n');
if(text!==statsText){statsText=text;statsEl.textContent=text;}
}
function startStats(){if(statsTimer||!statsOn||inNativeFs())return;
prevFrames=null;prevResBytes=null;prevBufferedEnd=null;lastFps=null;lastSpeed=null;lastBufferRate=null;statsRect=null;statsText='';
updateStats();statsTimer=setInterval(updateStats,2000);}
function stopStats(){if(statsTimer){clearInterval(statsTimer);statsTimer=null;}}
function setStats(on){
statsOn=on;try{localStorage.setItem('fs-stats',on?'1':'0');}catch(e){}
statsEl.classList.toggle('show',on);
if(statsBtn){statsBtn.classList.toggle('on',on);
statsBtn.setAttribute('aria-pressed',on?'true':'false');}
if(on&&!inNativeFs())startStats();else stopStats();
var sb=document.getElementById('statsBarBtn');
if(sb){sb.classList.toggle('on',on);sb.setAttribute('aria-pressed',on?'true':'false');}
}
if(statsBtn)statsBtn.addEventListener('click',function(e){
e.stopPropagation();setStats(!statsOn);pokeOverlay();});
setStats(statsOn);
var statsBarBtn=document.getElementById('statsBarBtn');
if(statsBarBtn)statsBarBtn.addEventListener('click',function(){setStats(!statsOn);pokeOverlay();});
// \u957F\u6309 3 \u79D2\u4E0A\u8BE6\u60C5\uFF08\u7528\u6237 2026-12-18 22:00\uFF1A\u8FDB\u5165\u539F\u751F\u5BBD\u5C4F\u65F6\u5019\u6309\u4F4F 3 \u79D2\u4E0A\u8BE6\u60C5\uFF1B
// 22:01 \u6F84\u6E05\u4E3B\u8981\u5C31\u662F\u539F\u751F\u5BBD\u5C4F\u6CA1\u8BE6\u60C5\u3001\u5176\u4ED6\u90FD\u6709\u663E\u793A\u8BE6\u60C5\uFF0C\u53EA\u8865\u8FD9\u4E00\u5904\u5176\u4ED6\u6863\u4E0D\u52A8\uFF09\u3002
// \u6D4F\u89C8\u5668\u9650\u5236\uFF1A\u539F\u751F\u5168\u5C4F\u7684\u662F video \u672C\u8EAB\uFF0C\u9875\u9762\u6D6E\u5C42\u8FDB\u4E0D\u53BB\uFF0C\u957F\u6309\u4E8B\u4EF6\u4E5F\u53EF\u80FD\u88AB\u539F\u751F
// \u63A7\u4EF6\u5403\u6389\u3002\u6240\u4EE5\u53EA\u505A\u539F\u751F\u4E24\u6761\u8DEF\uFF1A\u2460\u539F\u751F\u5168\u5C4F\u91CC\u957F\u6309\u753B\u9762 3 \u79D2\uFF08\u4E8B\u4EF6\u80FD\u5230\u9875\u9762\u65F6\uFF09
// \u677E\u624B\u81EA\u52A8\u9000\u539F\u751F\u3001\u5207\u{1F512}\u{1F4CA}\u6EE1\u5C4F+\u5C0F\u9501\u8BE6\u60C5\u6863\u4E0A\u8BE6\u60C5\uFF1B\u2461\u957F\u6309\u{1F4FA}\u539F\u751F\u5168\u5C4F/\u53F3\u4E0B\u89D2
// \u5168\u5C4F\u94AE 3 \u79D2\u53EA\u4E0A\u8BE6\u60C5\u4E0D\u8FDB\u5168\u5C4F\uFF0C\u77ED\u6309\u7167\u5E38\u8FDB\u539F\u751F\u5BBD\u5C4F\u3002\u9875\u9762/\u5BB9\u5668\u5168\u5C4F\u4E0D\u52A0\u957F\u6309\uFF0C
// \u539F\u6709\u{1F4CA}\u8BE6\u7EC6\u5165\u53E3\u7167\u65E7\u3002\u5E26\u8FDB\u5EA6\u6761+\u9707\u52A8\uFF0C\u79FB\u52A8\u8D85\u8FC7 12px \u53D6\u6D88\uFF0C\u4E0D\u8BEF\u89E6\u6682\u505C/\u62D6\u52A8\u3002
// \u5168\u5C4F\u5E95\u90E8\u63D0\u793A\u5B57\u5DF2\u5254\u9664\uFF08\u7528\u6237 2026-12-19\uFF1A\u4E0D\u9700\u8981\u63D0\u793A\uFF09\uFF1A\u957F\u6309\u4E0A\u8BE6\u60C5\u529F\u80FD\u4FDD\u7559\uFF0C\u53EA\u9707\u52A8\u4E0D\u663E\u5B57\u3002
var LP_MS=3000,lpTimer=null,lpId=null,lpX=0,lpY=0,lpTriggered=false,
lpSuppressClickUntil=0,lpPendingNativeExit=false,statsAfterNativeExit=false;
function lpShow(text,done){}
function lpHide(){}
function lpCancel(){
if(lpTimer){clearTimeout(lpTimer);lpTimer=null;}
lpId=null;lpTriggered=false;lpPendingNativeExit=false;lpHide();
}
function lpFire(){
lpTimer=null;lpTriggered=true;
lpSuppressClickUntil=Date.now()+1200;
try{if(navigator.vibrate)navigator.vibrate(35);}catch(e){}
if(inNativeFs()){
lpPendingNativeExit=true;
lpShow('\u677E\u624B\u4E0A\u8BE6\u60C5',true);
}else{
setStats(!statsOn);pokeOverlay();
lpShow(statsOn?'\u{1F4CA} \u8BE6\u60C5\u5DF2\u4E0A':'\u{1F4CA} \u8BE6\u60C5\u5DF2\u5173',true);
setTimeout(lpHide,900);
}
}
function lpStart(e,label){
if(fsLocked||lpTimer||lpTriggered)return;
if(e.pointerType==='mouse'&&e.button!==0)return;
lpId=e.pointerId;lpX=e.clientX;lpY=e.clientY;lpTriggered=false;
lpShow(label||'\u6309\u4F4F 3 \u79D2\u4E0A\u8BE6\u60C5\u2026',false);
lpTimer=setTimeout(lpFire,LP_MS);
}
function lpMove(e){
if(lpId===null||e.pointerId!==lpId||lpTriggered)return;
if(Math.hypot(e.clientX-lpX,e.clientY-lpY)>12)lpCancel();
}
function lpEnd(e){
if(lpId===null||e.pointerId!==lpId)return;
var wasTriggered=lpTriggered,pendingExit=lpPendingNativeExit;
if(lpTimer){clearTimeout(lpTimer);lpTimer=null;}
lpId=null;lpTriggered=false;lpPendingNativeExit=false;
if(!wasTriggered){lpHide();return;}
lpSuppressClickUntil=Date.now()+1200;
if(pendingExit&&inNativeFs()){
// \u677E\u624B\u8FD9\u4E00\u523B\u662F\u7528\u6237\u624B\u52BF\uFF1A\u9000\u539F\u751F\u540E\u5728 fullscreenchange \u91CC\u5207\u{1F512}\u{1F4CA}\u6863\u4E0A\u8BE6\u60C5
statsAfterNativeExit=true;lpHide();
try{
var xp=document.exitFullscreen?document.exitFullscreen()
:(document.webkitExitFullscreen&&document.webkitExitFullscreen());
if(xp&&xp.catch)xp.catch(function(){statsAfterNativeExit=false;setStats(true);});
}catch(err){statsAfterNativeExit=false;setStats(true);}
}else setTimeout(lpHide,600);
}
wrap.addEventListener('pointerdown',function(e){
if(!inFs())return; // \u89C2\u770B\u753B\u9762\u5185\u957F\u6309\uFF1A\u5BB9\u5668\u5BBD\u5C4F\u76F4\u63A5\u4E0A\u8BE6\u60C5\uFF0C\u7EAF\u539F\u751F\u677E\u624B\u5207\u56DE\u5BBD\u5C4F\u4E0A\u8BE6\u60C5
if(e.target.closest&&e.target.closest('button,.vjs-control-bar,#fsoverlay,#fslock'))return;
lpStart(e,inNativeFs()?'\u6309\u4F4F 3 \u79D2\uFF0C\u677E\u624B\u4E0A\u8BE6\u60C5\u2026':'\u6309\u4F4F 3 \u79D2\u4E0A\u8BE6\u60C5\u2026');
},{passive:true});
wrap.addEventListener('pointermove',lpMove,{passive:true});
wrap.addEventListener('pointerup',lpEnd,{passive:true});
wrap.addEventListener('pointercancel',lpEnd,{passive:true});
wrap.addEventListener('contextmenu',function(e){
if(lpTimer||lpTriggered)e.preventDefault();});
// \u957F\u6309\u540E\u677E\u624B\u7684\u90A3\u6B21 click \u4E0D\u8BB8\u8BEF\u89E6\u6682\u505C/\u8FDB\u5168\u5C4F
wrap.addEventListener('click',function(e){
if(Date.now()<lpSuppressClickUntil){e.preventDefault();e.stopPropagation();}
},true);
function lpBindButton(btn){
if(!btn)return;
btn.addEventListener('pointerdown',function(e){
lpStart(e,'\u6309\u4F4F 3 \u79D2\u4E0A\u8BE6\u60C5\uFF08\u4E0D\u8FDB\u5168\u5C4F\uFF09\u2026');},{passive:true});
btn.addEventListener('pointermove',lpMove,{passive:true});
btn.addEventListener('pointerup',lpEnd,{passive:true});
btn.addEventListener('pointercancel',lpEnd,{passive:true});
btn.addEventListener('contextmenu',function(e){e.preventDefault();});
}
// \u624B\u52A8\u624B\u52BF\uFF08\u540C\u6E90\u7AD9\uFF09\uFF1A\u5355\u6307\u62D6\u52A8\u3001\u53CC\u6307\u634F\u5408\u7B49\u6BD4\u7F29\u653E 1~3 \u500D\u3001\u53CC\u51FB\u81EA\u52A8\u590D\u4F4D\uFF0C\u4EC5\u5168\u5C4F+\u624B\u52A8\u6863
var pointers=new Map(),pinchDist=0,lastTap=0,moved=false;
el.addEventListener('pointerdown',function(e){
if(fsLocked||fsMode!=='manual'||!inFs()||inNativeFs())return;
try{el.setPointerCapture(e.pointerId);}catch(err){}
pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;
wrap.classList.add('fs-gesturing');
if(pointers.size===2){var p=Array.from(pointers.values());
pinchDist=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);}
var now=Date.now();
if(now-lastTap<350&&pointers.size===1)autoFit();
lastTap=now;
},{passive:true});
el.addEventListener('pointermove',function(e){
if(fsLocked||fsMode!=='manual'||!inFs()||inNativeFs()||!pointers.has(e.pointerId))return;
var prev=pointers.get(e.pointerId);
pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(Math.abs(e.clientX-prev.x)+Math.abs(e.clientY-prev.y)>2)moved=true;
if(pointers.size===1){mX+=e.clientX-prev.x;mY+=e.clientY-prev.y;}
else if(pointers.size===2){var p=Array.from(pointers.values());
var d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
if(pinchDist>0)mScale=Math.max(1,Math.min(3,mScale*d/pinchDist));
pinchDist=d;}
applyTransform();
},{passive:true});
function endPointer(e){pointers.delete(e.pointerId);pinchDist=0;
if(!pointers.size)wrap.classList.remove('fs-gesturing');}
el.addEventListener('pointerup',endPointer,{passive:true});
el.addEventListener('pointercancel',endPointer,{passive:true});
el.addEventListener('click',function(e){
if(fsMode==='manual'&&moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
setMode(fsMode);
function fsLabel(){
var on=inFs();
if(fsBtn){fsBtn.classList.toggle('on',on);
fsBtn.setAttribute('aria-pressed',on?'true':'false');
fsBtn.textContent=on?'\u2713 \u26F6 \u5BBD\u5C4F\u89C2\u770B\uFF1A\u5F00':'\u26F6 \u5BBD\u5C4F\u89C2\u770B\uFF08\u8BE6\u60C5+\u5C0F\u9501\uFF09';}
}
// \u622A\u56FE\u7EA2\u5708\u300C\u539F\u751F\u5168\u5C4F\u300D\u6309\u94AE\uFF1A\u6062\u590D 21:39 \u7528\u6237\u786E\u8BA4\u586B\u6EE1\u65E0\u9ED1\u8FB9\u7684\u7EAF\u539F\u751F video \u5168\u5C4F\u3002
// \u6B64\u524D\u6539\u8D70\u5BB9\u5668\u5BBD\u5C4F\u89C2\u770B\u540E\u5DE6\u8FB9\u9ED1\u8FB9\u56DE\u5F52\uFF0822:26\uFF09\uFF0C\u5BB9\u5668\u5168\u5C4F\u5728\u6444\u50CF\u5934\u4FA7\u4F1A\u88AB\u88C1\uFF1B
// \u8BE6\u60C5+\u5C0F\u9501\u5728\u753B\u9762\u5185\u8D70\u300C\u26F6 \u5BBD\u5C4F\u89C2\u770B\u300D\u5BB9\u5668\u6863\uFF0C\u957F\u6309\u539F\u751F\u6309\u94AE 3 \u79D2\u4ECD\u53EF\u4E0A\u8BE6\u60C5\u3002
var wideNativeBtn=document.getElementById('nativeFsBtn');
lpBindButton(wideNativeBtn);
if(wideNativeBtn)wideNativeBtn.addEventListener('click',function(){
if(Date.now()<lpSuppressClickUntil)return;
var pb=document.getElementById('pureNativeBtn');
if(pb)pb.click();
});
// \u7EAF\u539F\u751F\u5168\u5C4F\u5907\u9009\uFF08\u65E7\u7248\u622A\u56FE\u53F3\u4E0B\u89D2\u6309\u94AE\u540C\u6B3E\uFF09\uFF1A\u6E90\u7AD9\u662F\u539F\u751F video controls\uFF0C\u70B9\u539F\u751F\u5168\u5C4F\u540E
// \u6D4F\u89C8\u5668\u76F4\u63A5\u5168\u5C4F video \u672C\u8EAB\u5E76\u5EF6\u4F38\u8FDB\u6444\u50CF\u5934\u533A\u6EE1\u5C4F\u65E0\u9ED1\u8FB9\uFF1B\u5F71\u89C6\u7AD9 Video.js \u63A7\u4EF6\u628A
// \u539F\u751F\u6309\u94AE\u76D6\u4F4F\u4E86\uFF0C\u6240\u4EE5\u52A0 \u{1F4FA} \u5165\u53E3\uFF1A\u81EA\u52A8\u5207\u5BBD\u5C4F\u3001\u6253\u5F00\u539F\u751F controls\u3001\u76F4\u63A5
// el.requestFullscreen() \u5168\u5C4F video \u672C\u8EAB\uFF0C\u9000\u51FA\u6062\u590D Video.js \u63A7\u4EF6\u3002\u4E94\u6863\u5BB9\u5668\u5168\u5C4F\u4FDD\u7559\u3002
// \u5361\u987F\u4F18\u5316\uFF1A\u8FDB\u539F\u751F\u5168\u5C4F\u505C\u7EDF\u8BA1/\u8D85\u626B\u63CF/\u9875\u9762\u52A8\u753B\uFF0C\u53EA\u9760 object-fit:fill \u586B\u6EE1\u3002
var nativeFsBtn=document.getElementById('pureNativeBtn');
var nativeFs=false;
function nativeLabel(){
if(nativeFsBtn){nativeFsBtn.classList.toggle('on',nativeFs);
nativeFsBtn.setAttribute('aria-pressed',nativeFs?'true':'false');
nativeFsBtn.textContent=nativeFs?'\u2713 \u7EAF\u6EE1\u5C4F\u5907\u9009\uFF1A\u5F00':'\u7EAF\u6EE1\u5C4F\u5907\u9009';}
}
function restoreNative(){
if(!nativeFs)return;nativeFs=false;
document.body.classList.remove('native-fs');
try{el.controls=false;}catch(e){}
try{if(player.controls)player.controls(true);}catch(e){}
nativeLabel();overscanSig='';applyOverscan();
}
lpBindButton(nativeFsBtn);
if(nativeFsBtn)nativeFsBtn.addEventListener('click',function(){
if(Date.now()<lpSuppressClickUntil)return; // \u957F\u6309 3 \u79D2\u5DF2\u4E0A\u8BE6\u60C5\uFF0C\u8FD9\u6B21\u677E\u624B\u4E0D\u8FDB\u5168\u5C4F
try{
if(inNativeFs()){
var xp=document.exitFullscreen?document.exitFullscreen()
:(document.webkitExitFullscreen&&document.webkitExitFullscreen());
