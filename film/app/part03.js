:.42;filter:grayscale(1);border-style:dashed;border-color:rgba(148,163,184,.55);box-shadow:none;animation:none}
.chip.bad .latms{color:#fca5a5;font-weight:800}
.chip.probing{opacity:.72;cursor:wait}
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
#lineBar .chip,#linenow{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px}
.chip.hostban{color:#fff;background:#dc2626;border-color:#fca5a5;font-weight:900}.hostban-msg{color:#f87171;font-weight:900}
.flagimg{width:20px;height:14px;object-fit:cover;border-radius:3px;vertical-align:-2px}
.latdot{width:12px;height:12px;border-radius:50%;background:#94a3b8;box-shadow:0 0 10px #94a3b8;display:inline-block;flex:0 0 auto;animation:latpulse 1.2s ease-in-out infinite}
@keyframes latpulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:.65}}
.latms{font-size:13px;font-weight:700;display:inline-block;min-width:52px;text-align:left}
#linenow{padding:8px 13px;border-radius:999px;border:1px solid rgba(140,190,255,.35);background:rgba(255,255,255,.05);color:#dbeafe;font-size:13.5px}
#latbadge{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;font-size:14px;font-weight:800;color:#fff;background:linear-gradient(92deg,#0a1f44,#123a7a);border:1px solid rgba(125,211,252,.55);box-shadow:0 6px 20px rgba(2,32,71,.55);flex:0 0 auto}
#latbadge .latdot{width:15px;height:15px;background:#00e5ff;border:2px solid #fff;box-shadow:0 0 0 2px #0a1f44,0 0 16px #00e5ff}
#latbadge small{font-weight:600;opacity:.85;font-size:11.5px}
.func-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:16px 0 0}
.func-toggle{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;border:1px solid rgba(125,211,252,.65);background:linear-gradient(92deg,rgba(2,32,71,.92),rgba(8,74,140,.88));color:#eaf2ff;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(2,132,199,.35)}
.func-toggle #funcState{font-size:12.5px;font-weight:500;color:#9db8d6}
.func-toggle #funcChevron{display:inline-block;transition:transform .25s ease}
.func-toggle[aria-expanded="true"] #funcChevron{transform:rotate(180deg)}
.func-panel{display:grid;grid-template-rows:0fr;opacity:0;visibility:hidden;transition:grid-template-rows .32s ease,opacity .25s ease,visibility 0s linear .32s}
.func-panel.open{grid-template-rows:1fr;opacity:1;visibility:visible;transition:grid-template-rows .32s ease,opacity .25s ease}
.func-inner{min-height:0;overflow:hidden}
.func-inner>.bar:first-child{margin-top:14px}
.tv-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:22px 0 10px}
.tv-tools input[type=search]{flex:2;min-width:150px;padding:10px 14px;border-radius:999px;border:1px solid rgba(140,190,255,.35);background:rgba(2,12,27,.55);color:#fff;font-size:14px;outline:none}
.tv-tools label{display:flex;gap:6px;align-items:center;font-size:13.5px;color:#dbeafe}
#grpBar{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;scrollbar-width:none}
#grpBar::-webkit-scrollbar{display:none}#grpBar .chip{flex:0 0 auto}
.chgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.chcard{display:flex;flex-direction:column;gap:3px;text-align:left;padding:13px 14px;border-radius:14px;border:1px solid rgba(140,190,255,.28);background:rgba(2,20,45,.5);color:#eaf2ff;cursor:pointer;font-size:15px}
.chcard small{color:#9db8d6;font-size:12px}
.chcard{flex-direction:row;align-items:center;gap:11px}
.chlogo{flex:0 0 auto;width:56px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:linear-gradient(160deg,#9dbfe6,#6f9ccf 55%,#4f7db4);border:1px solid rgba(160,205,255,.65);box-shadow:0 4px 14px rgba(2,24,60,.5),inset 0 1px 0 rgba(255,255,255,.45)}
.chlogo img{width:100%;height:100%;object-fit:contain;padding:5px 7px;mix-blend-mode:multiply;filter:contrast(1.12) saturate(1.15)}
.chlogo.dark img{mix-blend-mode:normal;filter:none}
.chlogo.dark{background:linear-gradient(160deg,#132c5e,#081a3d);border-color:rgba(125,211,252,.5)}
.chlogo.badge{color:#fff;font-weight:800;font-size:15px;letter-spacing:.04em;text-shadow:0 1px 3px rgba(0,0,0,.45);border-color:rgba(186,230,253,.6);box-shadow:0 4px 14px rgba(2,24,60,.5),inset 0 1px 0 rgba(255,255,255,.35)}
.chtext{display:flex;flex-direction:column;gap:3px;min-width:0}
.chtext{flex:1}.chtext span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal;word-break:break-word;line-height:1.25}
.grpsec{margin:0 0 12px;border:1px solid rgba(140,190,255,.25);border-radius:16px;background:rgba(2,16,36,.45);overflow:hidden}
.grphead{width:100%;display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(92deg,rgba(10,31,68,.9),rgba(8,74,140,.55));border:0;color:#fff;font-size:16.5px;font-weight:800;cursor:pointer;text-align:left}
.grphead .cnt{font-size:12.5px;font-weight:600;color:#bcd4ff;background:rgba(56,189,248,.18);border:1px solid rgba(125,211,252,.45);padding:2px 9px;border-radius:999px}
.grphead .chev{margin-left:auto;transition:transform .25s ease;color:#7cc4ff}
.grpsec.open .grphead .chev{transform:rotate(180deg)}
.grphead .nowtag{font-size:12px;font-weight:700;color:#fde68a}
.grpbody{display:none;padding:12px}
.grpsec.open .grpbody{display:block}
.tv-hero{display:flex;align-items:center;gap:14px;margin:18px 2px 4px;padding:16px 18px;border-radius:18px;border:1px solid rgba(125,211,252,.45);background:linear-gradient(115deg,rgba(10,31,68,.95),rgba(8,74,140,.75) 55%,rgba(30,27,120,.8));box-shadow:0 14px 36px rgba(2,32,71,.5)}
.tv-hero .big{font-size:34px}.tv-hero h2{margin:0;font-size:22px;letter-spacing:.04em}
.tv-hero p{margin:3px 0 0;color:#bcd4ff;font-size:13px}
.chcard{position:relative;overflow:hidden}
.chcard::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#38bdf8,#a855f7)}
.chcard.on{border-color:rgba(125,211,252,.9);background:linear-gradient(140deg,rgba(2,64,120,.85),rgba(8,74,140,.6));box-shadow:0 0 16px rgba(56,189,248,.5)}
.empty{padding:28px;text-align:center;color:#9db8d6}
.favbtn{flex:0 0 auto;margin-left:auto;font-size:15px;line-height:1;padding:6px 4px;color:#64748b;cursor:pointer}
.favbtn.on{color:#fbbf24;text-shadow:0 0 10px rgba(251,191,36,.7)}
.extbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 2px 0}
.extbar .chip:disabled{opacity:.45;cursor:not-allowed}
.extbar a.chip{text-decoration:none;display:inline-flex;align-items:center}
.extbar .chip.on{outline:2px solid #4da3ff;outline-offset:1px}
#syncState{color:#7dd3fc;font-size:12.5px;white-space:nowrap}
@media(orientation:landscape) and (max-height:620px){
body{overflow-x:hidden}.topbar{display:none}
.wrap{max-width:none;padding:0 0 calc(36px + env(safe-area-inset-bottom))}
.vwrap{border-radius:0;border-left:0;border-right:0;border-top:0;overflow:visible;position:relative;left:calc(-1*env(safe-area-inset-left,0px));width:calc(100dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));aspect-ratio:auto;height:100vh;height:100dvh}
.vwrap .video-js{width:100%;height:100vh;height:100dvh}
h1,.meta,#perr,.bar,.func-head,.func-panel,.tv-tools,#chSecs{margin-left:calc(14px + env(safe-area-inset-left));margin-right:calc(14px + env(safe-area-inset-right))}
}
html{background:#061426;color-scheme:dark}
body.is-scrolling .region-panel,body.is-scrolling .region-panel::before,body.is-scrolling .region-panel::after,body.is-scrolling .chip.on,body.is-scrolling .latdot{animation-play-state:paused!important}
.chcard{contain:layout paint}
@media(max-width:760px){
 body{background:linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
 .topbar{backdrop-filter:none;background:rgba(6,18,36,.96)}
 .region-panel::after{filter:none}
 .chcard,.chlogo,.grpsec{box-shadow:none}
}
${An}
${Nn}
@media(max-width:560px){.wrap{padding:8px 0 40px}.vwrap{border-radius:0;border-left:0;border-right:0}h1,.meta,#perr,.bar,.func-head,.func-panel,.tv-tools,#chSecs{margin-left:12px;margin-right:12px}.menu{display:none}.chgrid{grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}}
h1,.meta,.func-head,.func-panel,.topbar{transition:opacity .45s ease}
@media(orientation:portrait){
body.is-playing.allow-hide:not(.show-ui) h1,body.is-playing.allow-hide:not(.show-ui) .meta,body.is-playing.allow-hide:not(.show-ui) .func-head,body.is-playing.allow-hide:not(.show-ui) .func-panel,body.is-playing.allow-hide:not(.show-ui) .topbar{opacity:0;visibility:hidden;pointer-events:none}
}</style></head>
<body>
<header class="topbar"><a class="brand" href="/"><img src="${i}" alt=""><span>${j(e)}</span></a>
<nav class="menu"><a href="/">\u9996\u9875</a><a href="/?cat=movie">\u7535\u5F71</a><a href="/?cat=series">\u5267\u96C6</a><a href="/tv" class="on">\u7535\u89C6\u76F4\u64AD</a><a href="/?cat=library">\u6211\u7684\u7247\u5E93</a></nav>
<span class="nowplay"><span id="nowplaytxt">\u6B63\u5728\u64AD\u653E</span><span class="eq"><i></i><i></i><i></i><i></i></span></span>
<a href="/logout" style="margin-left:auto">\u9000\u51FA</a></header>
<main class="wrap">
<div class="vwrap fs-fill" id="vwrap"><video id="player" class="video-js vjs-default-skin vjs-big-play-centered" controls playsinline crossorigin="anonymous" preload="auto"></video></div>
<div class="tv-hero"><span class="big">\u{1F4E1}</span><div><h2>\u7535\u89C6\u76F4\u64AD</h2><p>\u534E\u8BED\u4F18\u5148 \xB7 \u7535\u5F71\u9891\u9053 \xB7 \u97F3\u4E50\u9891\u9053 \xB7 \u5168\u7403 HD</p></div></div>
<h1 id="nowTitle">\u9009\u4E00\u4E2A\u9891\u9053</h1>
<p class="meta" id="nowMeta">\u9009\u4E00\u4E2A\u9891\u9053\u5F00\u59CB\u64AD\u653E \xB7 \u76F4\u64AD\u6E90\u5B98\u65B9/\u6388\u6743\u9891\u9053\uFF0C\u753B\u8D28\u4F18\u9009\u9AD8\u6E05</p>
<p id="perr">${j(s)}</p>
<div class="extbar"><span class="lab" style="color:#9db8d6;font-size:13px">\u7B2C\u4E09\u65B9\u64AD\u653E\u5668</span><a class="chip extlink" data-extplayer="kmp" href="#">KMPlayer \u6253\u5F00</a><a class="chip extlink" data-extplayer="vlc" href="#">VLC \u6253\u5F00</a><a class="chip extlink" data-extplayer="mx" href="#">MX \u6253\u5F00</a><a class="chip extlink" data-extplayer="system" href="#">\u7CFB\u7EDF\u64AD\u653E\u5668</a><a class="chip extlink" id="extBrowser" href="#">\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00</a><button type="button" class="chip" id="extCopy" disabled>\u590D\u5236\u64AD\u653E\u5730\u5740</button><span class="lab" style="color:#9db8d6;font-size:13px">\u70B9\u9891\u9053\u4ECD\u5728\u7F51\u9875\u91CC\u64AD\uFF1B\u9009\u597D\u53F0\u540E\u70B9\u4E0A\u9762\u6309\u94AE\u7528\u7B2C\u4E09\u65B9\u64AD\u653E\u5668\u64AD\uFF0C\u76F4\u8FDE\u5B98\u65B9\u6E90</span></div>
<div class="func-head">
<button type="button" class="func-toggle" id="funcToggle" aria-expanded="true" aria-controls="funcPanel" title="\u5C55\u5F00/\u6298\u53E0\u64AD\u653E\u529F\u80FD\uFF1A\u7EBF\u8DEF\u3001\u753B\u9762\u3001\u97F3\u753B">\u2699\uFE0F \u64AD\u653E\u529F\u80FD<span id="funcState">\u5DF2\u5C55\u5F00 \xB7 \u7EBF\u8DEF/\u753B\u9762/\u97F3\u753B</span><span id="funcChevron">\u25B4</span></button>
<span id="latbadge"><span class="latdot"></span><span id="latbadgeTxt">\u5EF6\u8FDF\u6D4B\u901F\u4E2D\u2026</span><small>\u81EA\u52A8\u76D1\u6D4B</small></span>
</div>
<div class="func-panel open" id="funcPanel" aria-hidden="false"><div class="func-inner">
<div class="bar region-panel" id="lineBar" data-wave="v4-fine"><div class="line-scroll" id="lineScroll"><span class="lab">\u7EBF\u8DEF</span><span id="linenow">\u5F53\u524D\u7EBF\u8DEF\uFF1A\u6D4B\u901F\u4E2D\u2026</span></div></div>
<div class="bar"><span class="lab">\u53D6\u6D41</span>
<button type="button" class="chip on" id="modeProxy">\u670D\u52A1\u5668\u4EE3\u7406</button>
<button type="button" class="chip" id="modeDirect">\u624B\u673A\u76F4\u8FDE</button>
<span class="lab" id="modeHint">\u670D\u52A1\u5668\u4EE3\u7406\uFF1A\u7ECF\u6240\u9009\u7EBF\u8DEF\u62C9\u6E90\uFF0C\u89E3\u51B3\u8DE8\u57DF/\u9632\u76D7\u94FE\uFF0C\u8D39\u670D\u52A1\u5668\u6D41\u91CF \xB7 \u624B\u673A\u76F4\u8FDE\uFF1A\u624B\u673A\u76F4\u63A5\u62C9\u6E90\uFF0C\u7701\u6D41\u91CF\uFF0C\u9009\u7EBF\u8DEF\u4E0D\u5F71\u54CD\u76F4\u8FDE \xB7 \u5931\u8D25\u81EA\u52A8\u4E92\u5207\u4E00\u6B21</span></div>
${In}
${On}
</div></div>
<div class="tv-tools">
<input type="search" id="q" placeholder="\u641C\u7D22\u9891\u9053">
<label><input type="checkbox" id="favOnly"> \u53EA\u770B\u6536\u85CF</label>
<span class="lab" id="chCount" style="color:#9db8d6;font-size:13px">${t.length} \u4E2A\u9891\u9053</span>
<span id="syncState" title="\u4E0E\u65E7\u7248\u7535\u89C6\u53F0\u5B9E\u65F6\u540C\u6B65\uFF1A\u65E7\u7248\u52A0\u53F0/\u5220\u53F0/\u6536\u85CF\uFF0C\u8FD9\u91CC\u81EA\u52A8\u66F4\u65B0">\u540C\u6B65\u4E2D\u2026</span>
</div>
<div id="chSecs">${p}</div>
<p class="meta" style="margin-top:18px">\u9891\u9053\u4E0E\u65E7\u7248\u7535\u89C6\u53F0\u5B9E\u65F6\u540C\u6B65\uFF08\u52A0\u53F0/\u5220\u53F0/\u6539\u540D/\u6536\u85CF\u4E24\u8FB9\u4E00\u81F4\uFF0C\u6BCF 60 \u79D2\u81EA\u52A8\u5BF9\u4E00\u6B21\uFF09\uFF1B\u8FD9\u91CC\u662F\u65B0\u7248\u64AD\u653E\u5668\uFF0C\u5207\u53F0\u3001\u5207\u7EBF\u8DEF\u4E0D\u5237\u65B0\u9875\u9762\u3002</p>
</main>
<script src="/vendor/video.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js"></script>
<script>
var TV=${r};
var CHANNELS=TV.channels||[], PROXY_TOK=TV.proxyToken||'', LINES=TV.lines||[];
var MEDIA_INFO={sizeBytes:0,ext:'m3u8',codec:'',fileName:'\u76F4\u64AD'};
var lineIdx=0; try{var saved=localStorage.getItem('movie-line'); LINES.forEach(function(l,i){if(l.name===saved)lineIdx=i;});}catch(e){}
var player=videojs('player',{controls:true,fluid:false,inactivityTimeout:4000,liveui:true,html5:{nativeControlsForTouch:false}});
try{player.el().querySelector('.vjs-tech').controls=false;}catch(e){}
function tech(){return player.el().querySelector('.vjs-tech');}
player.on('playing',function(){document.body.classList.add('is-playing');});
player.on('pause',function(){document.body.classList.remove('is-playing');});
function escH(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function $(id){return document.getElementById(id);}
// \u53D6\u6D41\u5207\u6362\u63D0\u524D\u7ED1\u5B9A\uFF082026-12-25 \u7528\u6237\u62A5\u624B\u673A\u76F4\u8FDE\u9009\u4E0D\u4E86\uFF09\uFF1A\u540E\u6BB5\u811A\u672C\u4EFB\u4E00\u51FA\u9519\u4E5F\u4E0D\u5F71\u54CD\u70B9\u9009
var userMode='proxy', modeExplicit=false;
try{var _m0=localStorage.getItem('tv-mode'); if(_m0){userMode=_m0;modeExplicit=true;}}catch(e){}
function setModeUi(){var a=$('modeProxy'),b=$('modeDirect');if(a)a.classList.toggle('on',userMode==='proxy');if(b)b.classList.toggle('on',userMode==='direct');}
function setTvMode(m){userMode=m;modeExplicit=true;try{localStorage.setItem('tv-mode',m);}catch(e){}setModeUi();if(typeof current!=='undefined'&&current&&typeof play==='function')play(current,m);}
if($('modeProxy'))$('modeProxy').onclick=function(){setTvMode('proxy');};
if($('modeDirect'))$('modeDirect').onclick=function(){setTvMode('direct');};
setModeUi();
// ---- \u7EBF\u8DEF\u680F\uFF08\u540C\u5F71\u89C6\u64AD\u653E\u9875\uFF1A\u56FD\u65D7\u56FE/\u56FD\u5BB6\u57CE\u5E02/IP/\u5EF6\u8FDF\u5FBD\u7AE0/\u6CE2\u6D6A\u95EA\u70C1\uFF09----
var pingCache={};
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
function lineProbeUrl(l){var c=(typeof current!=='undefined'&&current)||CHANNELS[0];
  if(c&&PROXY_TOK)return {url:l.base+'/tv/proxy?u='+encodeURIComponent(c.url)+'&t='+encodeURIComponent(PROXY_TOK),range:false};
  return {url:l.base+'/ping',range:false,ping:true};}
var lineFails={};
function noteLineOk(l,ms){lineFails[l.name]=0;var old=pingCache[l.name];
  pingCache[l.name]={ms:(ms!=null?ms:(old?old.ms:null)),at:Date.now()};renderLineBar();}
function noteLineFail(l){ // \u5BBD\u5BB9\u5224\u5B9A\uFF082026-12-19 IDX\u8BEF\u5224\uFF09\uFF1A\u4E00\u6B21\u5931\u8D25\u4E0D\u6807\u5931\u6548\u3001\u4E0D\u6E05\u5EF6\u8FDF\uFF0C\u8FDE\u7EED3\u6B21\u624D\u6807
  lineFails[l.name]=(lineFails[l.name]||0)+1;
  if(lineFails[l.name]>=3){markLineBad(l);return;}
  var old=pingCache[l.name];
  if(old&&old.ms!=null)pingCache[l.name]={ms:old.ms,at:Date.now()};
  renderLineBar();}
function phonePingOnce(l,timeoutMs){ // \u624B\u673A\u5B9E\u6D4B\u5EF6\u8FDF\uFF1Ano-cors\uFF08IDX\u7B49\u5916\u90E8\u7EBF/ping\u4E0D\u5E26CORS\u5934\uFF0Ccors\u4F1A\u88AB\u6D4F\u89C8\u5668\u62E6\u4E0B\u8BEF\u5224\uFF09
  return new Promise(function(resolve){
    var t0=performance.now(),done=false;
    var ctl=(typeof AbortController!=='undefined')?new AbortController():null;
    var timer=setTimeout(function(){finish(null);if(ctl)try{ctl.abort();}catch(e){}},timeoutMs||4000);
    function finish(ms){if(done)return;done=true;clearTimeout(timer);resolve(ms);}
    try{var opt={cache:'no-store',mode:'no-cors'};if(ctl)opt.signal=ctl.signal;
      fetch(l.base+'/ping?r='+Date.now(),opt).then(function(){finish(Math.round(performance.now()-t0));})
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
function isHostLine(l){return !l||/\u672C\u673A|\u534E\u76DB\u987F\u6E90\u7AD9/.test(l.name||'');}
function showHostBan(){var ln=$('linenow');if(ln)ln.innerHTML='<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF</span>';showLineToast('\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF');}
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
function setLatBadgeStatus(msg){var t=$('latbadgeTxt');if(t)t.textContent=msg;}
var renderTimer=null;
function renderLineBar(){if(renderTimer)return;renderTimer=setTimeout(function(){renderTimer=null;renderLineBarNow();},250);}
function renderLineBarNow(){
  var bar=$('lineScroll'); if(!bar)return;
  var keepScroll=bar.scrollLeft;
  var _oldChips=bar.querySelectorAll('.chip:not(.hostban)');
  LINES.forEach(function(l,i){
    var ms=lineMs(l),col=latColor(ms);
    var b=_oldChips[i]||document.createElement('button');b.className='chip'+(i===lineIdx?' on':'')+(lineBad(l)?' bad':'')+(probingLine===l.name?' probing':'');
    b.setAttribute('aria-pressed',i===lineIdx?'true':'false');
    b.title=lineLabel(l)+(l.note?'\uFF08'+l.note+'\uFF09':'');
    b.innerHTML=(i===lineIdx?'\u2713 ':'')+flagHtml(l)+escH(l.name)
      +'<span class="latdot" style="background:'+col+';box-shadow:0 0 8px '+col+'"></span>'
      +'<span class="latms">'+(probingLine===l.name?'\u63A2\u6D3B\u4E2D\u2026':lineBad(l)?'\u5931\u6548':ms==null?'-- ms':ms+' ms')+'</span>';
    b.onclick=function(){manualSwitchLine(i,function(idx,line){lineIdx=idx;
      try{localStorage.setItem('movie-line',line.name);localStorage.setItem('movie-line-manual','1');}catch(e){}
      renderLineBar(); pingLine(); prewarmLine(bestUntriedLine()); if(current&&curMode==='proxy')play(current,'proxy');});};
    bar.appendChild(b);
  });
  var _ban=bar.querySelector('.chip.hostban')||document.createElement('button');
  _ban.className='chip hostban';_ban.type='button';_ban.textContent='\u4E3B\u673A\u64AD\u653E';
  _ban.onclick=function(){showHostBan();};bar.appendChild(_ban);
  bar.scrollLeft=keepScroll;
  var cur=LINES[lineIdx];
  if(!cur){var _ln=$('linenow');if(_ln)_ln.innerHTML='<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF\uFF08\u65E0\u5916\u90E8\u7EBF\u8DEF\uFF09</span>';return;}
  var cms=lineMs(cur),ccol=latColor(cms);
  $('linenow').innerHTML='\u5F53\u524D\u7EBF\u8DEF\uFF1A'+flagHtml(cur)+escH(lineLabel(cur))
    +' <span class="latdot" style="background:'+ccol+';box-shadow:0 0 8px '+ccol+'"></span> '
    +(cms==null?'\u6D4B\u901F\u4E2D\u2026':cms+' ms');
  var lb=$('latbadge');
  if(lb){$('latbadgeTxt').textContent=cur.name+' '+(cms==null?'\u6D4B\u901F\u4E2D\u2026':cms+' ms');
    var ld=lb.querySelector('.latdot');if(ld){ld.style.background=ccol;ld.style.boxShadow='0 0 0 2px #0a1f44,0 0 16px '+ccol;}}
}
function pingLine(){
  if(!LINES[lineIdx])return;
  var name=LINES[lineIdx].name,seq=++pingLine.seq,hit=pingCache[name];
  if(hit&&Date.now()-hit.at<15000){renderLineBar();return;}
  setLatBadgeStatus(name+' \u6D4B\u901F\u4E2D\u2026'); // \u5207\u7EBF\u7ACB\u5373\u663E\u793A\u6D4B\u901F\u4E2D\uFF0C\u4E0D\u7559\u65E7\u7EBF\u5EF6\u8FDF\uFF08\u5FBD\u7AE0\u7ADE\u6001\u4FEE\u590D\uFF09
  phonePing(LINES[lineIdx],8000).then(function(ms){
    if(seq!==pingLine.seq)return;
    if(ms!=null)noteLineOk(LINES[lineIdx],ms);else noteLineFail(LINES[lineIdx]);
  });
}
pingLine.seq=0;
renderLineBar(); pingLine();
fetch('/api/line-geo',{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
  if(!j||!j.lines)return;
  j.lines.forEach(function(g){LINES.forEach(function(l){if(l.name===g.name){
    if(g.ip)l.ip=g.ip;if(g.cc&&!l.cc)l.cc=g.cc;
    if(g.country&&!l.country)l.country=g.country;if(g.city&&!l.city)l.city=g.city;
    if(g.note&&!l.note)l.note=g.note;}});});
  renderLineBar();
}).catch(function(){});
setInterval(function(){if(!document.hidden)pingLine();},60000); // \u4E3B\u63A7\u4F4E\u9891
// ---- \u5916\u90E8\u7EBF\u8DEF\u6574\u4F53\u4F18\u5316\uFF08\u4E0E\u5F71\u89C6\u64AD\u653E\u9875\u540C\u4E00\u5957\uFF0C2026-12-19\uFF09----
// \u5168\u7EBF\u8DEF\u9650\u5E76\u53D12\u6D4B\u901F\u4E0D\u62A2\u64AD\u653E\u5E26\u5BBD\uFF1B\u574F\u7EBF\u6807\u8BB0\u5931\u6548\u5E76\u81EA\u52A8\u8DF3\u8FC7\uFF1B\u6CA1\u624B\u52A8\u9009\u8FC7\u81EA\u52A8\u9009\u6700\u5FEB\uFF1B
// \u5361\u987F\u81EA\u6551\uFF1A\u91CD\u8FDE\u2192\u5207\u6700\u5FEB\u672A\u8BD5\u7EBF\u2192\u964D\u6863\uFF08hls \u81EA\u52A8\u7801\u7387\u4E0B\u9650\uFF09\uFF0CHD\u4F18\u5148\u4E0D\u64C5\u81EA\u964D720\u9664\u975E\u81EA\u6551\u3002
var lineScores={},triedLines={},lastSwitchAt=0,manualLine=false;
try{manualLine=localStorage.getItem('movie-line-manual')==='1';}catch(e){}
var pingAllRunning=false;
function pingAll(cb){
  // \u9650\u5E76\u53D13\u6761\u6D4B\uFF08\u987A\u5E8F\u6D4B13\u6761\u8981\u8FD11\u5206\u949F\uFF0C\u6D4B\u5B8C\u524D\u9762\u7684\u5DF2\u8FC7\u671F\u53D8\u7070\uFF09\uFF1B\u624B\u673Ano-cors\u6D4B\u771F\u5B9E\u5EF6\u8FDF\uFF0C
  // \u670D\u52A1\u7AEF\u63A2/ping\u72B6\u6001\u7801\u5206\u8FA8502\uFF1B\u624B\u673A\u6D4B\u4E0D\u5230\u4F46\u670D\u52A1\u7AEF\u901A=\u7EBF\u6D3B\u7740\uFF0C\u4FDD\u7559\u65E7\u5EF6\u8FDF\u4E0D\u8BA1\u6570\u5931\u8D25\uFF1B
  // \u8FDE\u7EED3\u6B21\u624D\u6807\u5931\u6548\uFF08\u53CC\u63A2\u9488\u90FD\u5931\u8D25\uFF09\uFF0C\u4E0D\u6E05\u5EF6\u8FDF\u3002
  if(pingAllRunning){if(cb)cb(LINES.map(function(l){return {name:l.name,ms:lineMs(l)};}));return;}
  var results=LINES.map(function(l){return {name:l.name,ms:null};}), done=0, next=0;
  if(!LINES.length)return cb&&cb(results);
  pingAllRunning=true;
  function one(){
    if(next>=LINES.length)return;
    var i=next++, l=LINES[i];
    function fin(){ if(++done===LINES.length){pingAllRunning=false;if(cb)cb(results);} else one(); }
    phonePing(l,8000).then(function(ms){
      if(ms==null){
        serverProbe(l,'/ping',9000).then(function(r){
          if(r.ok){results[i].ms=lineMs(l);noteLineOk(l,null);}
          else noteLineFail(l);
          fin();});
        return;
      }
      serverProbe(l,'/ping',9000).then(function(r){
        if(r.ok){results[i].ms=ms;lineScores[i]=ms;noteLineOk(l,ms);fin();return;}
        setTimeout(function(){serverProbe(l,'/ping',9000).then(function(r2){
          if(r2.ok){results[i].ms=ms;lineScores[i]=ms;noteLineOk(l,ms);}
          else noteLineFail(l);
          fin();});},600);
      });
    });
  }
  one();one(); // \u9650\u5E76\u53D12\uFF1A\u63A2\u9488\u5168\u56DE\u6E90\u534E\u76DB\u987F\uFF0C\u64AD\u653E\u4F18\u5148\u4E0D\u62A2\u6E90\u7AD9
}
function bestUntriedLine(){
  var cand=[];
  for(var i=0;i<LINES.length;i++){
    if(i===lineIdx||triedLines[i]||lineBad(LINES[i]))continue;
    var ms=lineScores[i];
    if(ms==null)ms=lineMs(LINES[i]);
    cand.push({i:i,ms:(ms==null?9000+((i-lineIdx+LINES.length)%LINES.length):ms)});
  }
  cand.sort(function(a,b){return a.ms-b.ms;});
  return cand.length?cand[0].i:-1;
}
function prewarmLine(i){ // \u5207\u7EBF\u9884\u70ED\uFF1A\u63D0\u524D\u5EFA\u8FDE\u4E0B\u4E00\u6761\u5019\u9009\u7EBF\uFF0C\u5207\u8FC7\u53BB\u5C11\u7B49\u63E1\u624B
  if(i<0||!LINES[i])return;
  try{fetch(LINES[i].base+'/ping',{cache:'no-store',mode:'no-cors'}).catch(function(){});}catch(e){}
}
function switchLine(i,msg,force){
  if(i<0||i===lineIdx||i>=LINES.length)return false;
  if(manualLine)return false; // \u624B\u52A8\u7EDD\u5BF9\u9501\u5B9A\uFF1A\u81EA\u52A8\u903B\u8F91\u6C38\u4E0D\u8986\u76D6\uFF0C\u53EA\u6709\u7528\u6237\u518D\u70B9\u624D\u6362
  triedLines[lineIdx]=true;lineIdx=i;lastSwitchAt=Date.now();
  try{localStorage.setItem('movie-line',LINES[i].name);}catch(e){}
  renderLineBar();pingLine();
  setLatBadgeStatus(msg+' '+LINES[i].name);
  prewarmLine(bestUntriedLine());
  if(current&&curMode==='proxy')play(current,'proxy');
  return true;
}
var autoPingStarted=false;
function startAutoPing(){
  if(autoPingStarted||LINES.length<2)return;
  autoPingStarted=true;
  pingAll(function(results){
    var best=lineIdx,bestMs=Infinity;
    results.forEach(function(r,i){if(r.ms!==null&&r.ms<bestMs){bestMs=r.ms;best=i;}});
    var cur=results[lineIdx]&&results[lineIdx].ms;
    // \u5F53\u524D\u7EBF\u5931\u6548\u6216\u660E\u663E\u66F4\u6162\u3001\u4E14\u6CA1\u624B\u52A8\u9009\u8FC7\u3001\u521A\u5F00\u64AD/\u672A\u64AD\u624D\u81EA\u52A8\u5207\uFF0C\u4E0D\u4E2D\u9014\u6253\u65AD
    if(!manualLine&&best!==lineIdx&&bestMs<800&&(lineBad(LINES[lineIdx])||(cur!==null&&cur>800&&bestMs<cur*0.5))&&(!current||Date.now()-playStartedAt<30000)){
      switchLine(best,'\u81EA\u52A8\u9009\u6700\u5FEB\u7EBF\u8DEF');
    }else prewarmLine(bestUntriedLine());
  });
}
setTimeout(startAutoPing,2500); // \u5148\u64AD\u4E0D\u7B49\u6D4B\u901F
setInterval(function(){if(document.hidden)return;pingLine();},60000); // \u4E3B\u63A7\u4F4E\u9891
setInterval(function(){if(document.hidden)return;pingAll();},600000); // \u4E3B\u63A7\u4F4E\u9891\uFF1A\u5168\u7EBF10\u5206\u949F
// \u5361\u987F\u81EA\u6551\uFF08\u540C\u5F71\u89C6\u9875\uFF09\uFF1Awaiting \u7D2F\u8BA1\uFF0C\u5148\u91CD\u8FDE\uFF0C\u518D\u5207\u6700\u5FEB\u672A\u8BD5\u7EBF\uFF0C\u6700\u540E\u964D\u6863\u4FDD\u6D41\u7545
var stallCount=0,lastStallAt=0,playStartedAt=0;
player.on('waiting',function(){
  if(!current||curMode!=='proxy')return;
  var now=Date.now();
  if(now-playStartedAt<8000||now-lastStallAt<5000)return;
  lastStallAt=now;stallCount++;
  if(stallCount===2){
    setLatBadgeStatus('\u7F13\u51B2\u6162\uFF0C\u81EA\u52A8\u91CD\u8FDE\u7EBF\u8DEF\u2026');play(current,'proxy');return;
  }
  if(stallCount===4&&now-lastSwitchAt>12000){
    if(switchLine(bestUntriedLine(),'\u7F13\u51B2\u6162\uFF0C\u81EA\u52A8\u5207\u5230'))return;
  }
  if(manualLine&&stallCount>=8){showLineToast('\u5F53\u524D\u7EBF\u8DEF\u8F83\u6162\uFF0C\u5DF2\u6309\u4F60\u7684\u9009\u62E9\u9501\u5B9A\u4E0D\u81EA\u52A8\u5207\u6362');stallCount=0;return;}
  if(stallCount>=6&&hls){
    try{hls.nextLevel=Math.max(0,(hls.currentLevel||1)-1);}catch(e){}
    setLatBadgeStatus('\u7F51\u7EDC\u6162\uFF0C\u81EA\u52A8\u964D\u4E00\u6863\u4FDD\u6D41\u7545');stallCount=0;
  }
});
var stallResetTimer=null;
player.on('playing',function(){if(stallResetTimer)return;
  stallResetTimer=setTimeout(function(){stallResetTimer=null;stallCount=0;},20000);});

// ---- \u9891\u9053\u5217\u8868\uFF1A\u5206\u7EC4/\u641C\u7D22/\u6536\u85CF ----
var curGroup='',current=null,curMode='proxy',hls=null,playSeq=0;
// \u6392\u5E8F\uFF08\u7528\u6237 2026-12-19\uFF09\uFF1A\u534E\u8BED\u4F18\u5148\uFF0C\u5176\u6B21\u7535\u5F71\u9891\u9053\u3001\u97F3\u4E50\u9891\u9053\uFF0C\u518D\u5168\u7403\u5176\u4ED6\uFF1B
// \u540C\u53F0\u591A\u7248\u672C\u53EA\u7559 HD\uFF081080/4K/\u9AD8\u6E05\u4F18\u5148\uFF0C\u7EDD\u4E0D\u64C5\u81EA\u964D 720\uFF09\u3002
function catOf(c){
  var g=c.group||'',n=c.name||'';
  if(/\u536B\u89C6|\u9999\u6E2F|\u53F0\u6E7E|\u534E\u8BED|\u4E2D\u6587/.test(g)||/\u536B\u89C6|\u5927\u7231|\u597D\u6D88\u606F|CGTN/.test(n))return '\u534E\u8BED\u9891\u9053';
  if(/\u7535\u5F71|movie/i.test(g+n))return '\u7535\u5F71\u9891\u9053';
  if(/\u97F3\u4E50|music|vevo|stingray|trace|qello/i.test(g+n))return '\u97F3\u4E50\u9891\u9053';
  return g||'\u672A\u5206\u7EC4';
}
function hdScore(c){
  var t=(c.name+' '+c.url).toLowerCase();
  if(/4k|2160/.test(t))return 4;
  if(/1080|\u9AD8\u6E05|hd/.test(t))return 3;
  if(/720/.test(t))return 1;
  return 2;
}
function normalizeChannels(list){
  var byBase={};
  (list||[]).forEach(function(c){
    var base=c.name.replace(/s*[\uFF08(][^\uFF09)]*[\uFF09)]s*/g,'').replace(/\u9AD8\u6E05|hd|1080p|720p|4k/gi,'').trim().toLowerCase();
    if(!byBase[base]||hdScore(c)>hdScore(byBase[base]))byBase[base]=c;
  });
  var out=Object.keys(byBase).map(function(k){return byBase[k];});
  var order={'\u534E\u8BED\u9891\u9053':0,'\u65E5\u672C\u9891\u9053':1,'\u97E9\u56FD\u9891\u9053':2,'\u7535\u5F71\u9891\u9053':3,'\u97F3\u4E50\u9891\u9053':4};
  out.sort(function(a,b){
    var oa=order[catOf(a)],ob=order[catOf(b)];
    oa=oa==null?5:oa;ob=ob==null?5:ob;
    if(oa!==ob)return oa-ob;
    if(!!b.favorite!==!!a.favorite)return b.favorite?1:-1;
    if(hdScore(b)!==hdScore(a))return hdScore(b)-hdScore(a);
    return a.name.localeCompare(b.name,'zh');
  });
  return out;
}
CHANNELS=normalizeChannels(CHANNELS);
var groups=[]; function recomputeGroups(){groups=[];CHANNELS.forEach(function(c){var g=catOf(c);if(groups.indexOf(g)<0)groups.push(g);});}
recomputeGroups();
// \u53F0\u6807\uFF1A\u9891\u9053\u81EA\u5E26 logo \u4F18\u5148\uFF08\u771F\u5B9E\u53F0\u6807\uFF09\uFF0C\u52A0\u8F7D\u5931\u8D25/\u6CA1\u6709\u5219\u9996\u5B57\u5FBD\u7AE0\u515C\u5E95\uFF0C\u7EDD\u4E0D\u7834\u56FE\u3002
function badgeText(c){
  var n=(c.name||'?').replace(/^(CGTN|BBC|DW|NHK|CNA|AMC|Sony|Vevo|Stingray|Trace|Qello|Qwest|Hallmark|Reuters|Bloomberg|France|Kartoon|Moonbug|MagellanTV|History|Tennis|FUEL|LiveNOW|NBC|GB|CBC|Scripps|beIN|Runtime|FilmRise|GREAT|Maverick|MyTime|Popcorn|Scares|ScreamIN|Cine|Now|China|Discovering|Close-Up|TV)\b.*/i,'$1');
  var zh=n.match(/[\u4E00-\u9FFF]{1,2}/);
  if(zh&&!/^[A-Za-z]/.test(n))return zh[0];
  var words=n.replace(/[^A-Za-z0-9 ]/g,' ').split(/s+/).filter(Boolean);
  if(words.length===1)return words[0].slice(0,3).toUpperCase();
  return (words[0][0]+words[1][0]).toUpperCase();
}
function badgeHue(c){var h=0,t=c.name||'';for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))%1000;return 195+(h%95);}
function logoHtml(c){
  var hue=badgeHue(c);
  var badge='<span class="chlogo badge" style="background:linear-gradient(140deg,hsl('+hue+',72%,42%),hsl('+((hue+45)%360)+',78%,30%))">'+escH(badgeText(c))+'</span>';
  if(!c.logo)return badge;
  var dark=/stingray|qello|screamin|6ba705_7aaaf|moviesphere-large|LogoGo/i.test(c.logo);
  return '<span class="chlogo'+(dark?' dark':'')+'"><img src="'+escH(c.logo)+'" alt="" loading="lazy" '
    +'onerror="this.parentNode.outerHTML=this.dataset.badge" data-badge="'+escH(badge)+'"></span>';
}
// \u6298\u53E0\u5F0F\u5206\u7EC4\u5217\u8868\uFF1A\u70B9\u6807\u9898\u5C55\u5F00/\u6536\u8D77\uFF0C\u8BB0\u4F4F\u5C55\u5F00\u72B6\u6001\uFF1B\u9ED8\u8BA4\u5C55\u5F00\u534E\u8BED\u7EC4
// \uFF08\u6216\u4E0A\u6B21\u64AD\u653E\u9891\u9053\u6240\u5728\u7EC4\uFF09\u3002\u6B63\u5728\u64AD\u653E\u56DB\u5706\u70B9\u5168\u9875\u53EA\u5728\u9876\u680F\u4E00\u5904\uFF0C\u8FD9\u91CC\u53EA\u9AD8\u4EAE\u5361\u7247+\u6807\u9898\u6807\u6CE8\u3002
var openGroups=null;
try{openGroups=JSON.parse(localStorage.getItem('tv-open-groups')||'null');}catch(e){}
if(!Array.isArray(openGroups)){
  openGroups=[groups.indexOf('\u534E\u8BED\u9891\u9053')>=0?'\u534E\u8BED\u9891\u9053':groups[0]].filter(Boolean);
  try{var lastId=localStorage.getItem('tv-last-channel');
    var lastCh=CHANNELS.find(function(c){return c.id===lastId;});
    if(lastCh&&openGroups.indexOf(catOf(lastCh))<0)openGroups.push(catOf(lastCh));}catch(e){}
}
function saveOpen(){try{localStorage.setItem('tv-open-groups',JSON.stringify(openGroups));}catch(e){}}
function renderChannels(){
  var q=$('q').value.trim().toLowerCase(),fav=$('favOnly').checked;
  var searching=!!q||fav;
  var total=0,html='';
  groups.forEach(function(g){
    var rows=CHANNELS.filter(function(c){
      return catOf(c)===g&&(!q||c.name.toLowerCase().indexOf(q)>=0)&&(!fav||c.favorite);});
    if(!rows.length)return;
    total+=rows.length;
    var open=searching||openGroups.indexOf(g)>=0;
    var hasCurrent=current&&catOf(current)===g;
    html+='<section class="grpsec'+(open?' open':'')+'" data-group="'+escH(g)+'">'
      +'<button type="button" class="grphead" aria-expanded="'+(open?'true':'false')+'">'
      +'<span>'+escH(g)+'</span><span class="cnt">'+rows.length+' \u4E2A\u9891\u9053</span>'
      +(hasCurrent?'<span class="nowtag">\u25B6 \u6B63\u5728\u64AD\u653E '+escH(current.name)+'</span>':'')
      +'<span class="chev">\u25BE</span></button>'
      +'<div class="grpbody"><div class="chgrid">'
      +(open?rows.map(function(c){
        return '<button type="button" class="chcard'+(current&&current.id===c.id?' on':'')+'" data-id="'+escH(c.id)+'" title="'+escH(c.name)+'">'
          +logoHtml(c)
          +'<span class="chtext"><span>'+escH(c.name)+'</span><small>'+escH(c.group)+(hdScore(c)>=3?' \xB7 HD':'')+'</small></span>'
          +'<span class="favbtn'+(c.favorite?' on':'')+'" data-fav="'+escH(c.id)+'" title="\u6536\u85CF\uFF08\u4E0E\u65E7\u7248\u7