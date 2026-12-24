ckAt=0, lineErrorCount=0;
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
  var l=LINES[i]; if(!l||i===lineIdx)return;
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
  var _oldChips=lineBar.querySelectorAll('.chip');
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
  lineBar.scrollLeft=keepScroll;
  var ln=document.getElementById('linenow'), cur=LINES[lineIdx], cms=lineMs(cur), ccol=latColor(cms);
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
try{ ${Bn} }catch(e){ if(window.console)console.error('fullscreen extras failed',e); } // \u5168\u5C4F\u589E\u5F3A\u5931\u8D25\u4E0D\u80FD\u62D6\u6B7B\u64AD\u653E\u5668\u672C\u4F53
try{ ${Nn} }catch(e){ if(window.console)console.error('effects extras failed',e); } // \u97F3\u753B\u6548\u679C\u5931\u8D25\u4E0D\u80FD\u62D6\u6B7B\u64AD\u653E\u5668\u672C\u4F53
// \u5361\u987F\u81EA\u6551\uFF1A\u5148\u81EA\u52A8\u5207\u5230\u6D4B\u901F\u6700\u5FEB\u7684\u672A\u8BD5\u7EBF\u8DEF\u4FDD\u8FDB\u5EA6\uFF0C\u518D\u91CD\u8FDE\uFF0C\u6700\u540E\u624D\u964D\u753B\u8D28\uFF08\u4E0D\u64C5\u81EA\u964D\u5230720\u4EE5\u4E0B\uFF09
var stallCount=0,lastStallAt=0;
player.on('waiting',function(){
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
loadVariants(function(){
  // \u5F00\u64AD\u6863\u82E5\u662F\u672A\u751F\u6210\u7684720/480\uFF08\u4E0D\u8BE5\u53D1\u751F\uFF09\u81EA\u52A8\u56DE\u539F\u753B\uFF1B\u517C\u5BB9\u6863\u672A\u751F\u6210\u8D70\u539F\u6709\u7B49\u5F85\u903B\u8F91
  if((quality==='720'||quality==='480')&&!variantDone(quality)){
    quality=''; markQualityChips(); showLineToast('\u8BE5\u753B\u8D28\u672A\u751F\u6210\uFF0C\u5DF2\u56DE\u539F\u753B\u64AD\u653E'); applySrc(true);
  }
});
document.getElementById('copyBtn').onclick=function(){
  var url=srcUrl(), btn=this;
  (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject())
    .then(function(){btn.textContent='\u5DF2\u590D\u5236 \u2713';})
    .catch(function(){prompt('\u590D\u5236\u64AD\u653E\u5730\u5740',url);});
  setTimeout(function(){btn.textContent='\u590D\u5236\u64AD\u653E\u5730\u5740';},2000);
};
// \u8BB0\u5FC6\u64AD\u653E\uFF08\u65AD\u70B9\u7EED\u64AD\uFF09\uFF1A\u4E0E\u6D77\u62A5\u5899\u5171\u7528 watch-progress\uFF0C\u6309 shareCode \u5B58\uFF1B
// \u6BCF5\u79D2/\u6682\u505C/\u79BB\u5F00\u4FDD\u5B58\uFF0C\u64AD\u5B8C\u6E05\u8BB0\u5F55\u3002
function loadProg(){ try{return JSON.parse(localStorage.getItem('watch-progress')||'{}');}catch(e){return{};} }
function saveProg(){ try{
  var t=player.currentTime()||0,d=player.duration()||0;
  if(!(d>0)||t<5)return;
  var p=loadProg();
  if(player.ended()||d-t<=30)delete p[CODE];
  else p[CODE]={t:t,d:d,at:Date.now()};
  localStorage.setItem('watch-progress',JSON.stringify(p));
}catch(e){} }
function clearProg(){ try{var p=loadProg();delete p[CODE];
  localStorage.setItem('watch-progress',JSON.stringify(p));}catch(e){} }
var lastProgSave=0;
player.on('timeupdate',function(){ var n=Date.now(); if(n-lastProgSave<5000)return; lastProgSave=n; saveProg(); });
player.on('pause',saveProg); player.on('ended',clearProg);
window.addEventListener('pagehide',saveProg);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')saveProg();});
function fmtProg(s){s=Math.floor(s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
  return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(x).padStart(2,'0');}
function showResumeToast(t){
  var d=document.createElement('div');d.setAttribute('role','status');
  d.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:9999;max-width:88vw;padding:11px 18px;border-radius:999px;background:rgba(8,26,56,.96);border:1px solid rgba(125,211,252,.7);color:#eaf2ff;font-size:14px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.55);text-align:center';
  d.textContent='\u5DF2\u6062\u590D\u5230 '+fmtProg(t)+' ';
  var b=document.createElement('button');b.type='button';b.textContent='\u4ECE\u5934\u64AD';
  b.style.cssText='margin-left:8px;padding:4px 12px;border-radius:999px;border:1px solid rgba(125,211,252,.7);background:transparent;color:#7dd3fc;font-weight:700;cursor:pointer';
  b.onclick=function(){clearProg();try{player.currentTime(0);}catch(e){}d.remove();};
  d.appendChild(b);document.body.appendChild(d);
  setTimeout(function(){d.remove();},6000);
}
// \u81EA\u52A8\u9009\u7EBF\uFF1A\u6CA1\u624B\u52A8\u9009\u8FC7\u5C31\u771F\u5B9E ping \u5168\u90E8\u7EBF\u8DEF\u9009\u6700\u5FEB\uFF1B\u6389\u7EBF\uFF08\u64AD\u653E\u9519\u8BEF\uFF09\u81EA\u52A8\u5207\u4E0B\u4E00\u6761
var manualLine=false; try{manualLine=localStorage.getItem('movie-line-manual')==='1';}catch(e){}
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
// \u517C\u5BB9\u7248\u72B6\u6001\uFF1AMKV/HEVC \u539F\u753B\u624B\u673A\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\uFF0C\u517C\u5BB9\u6863\u6CA1\u751F\u6210\u597D\u65F6 /p/?q=1080 \u56DE 404\uFF0C
// \u65E7\u7248\u628A\u8FD9\u79CD\u9519\u8BEF\u5F53\u7EBF\u8DEF\u6389\u7EBF\u8FDE\u73AF\u5207\u7EBF/\u91CD\u8FDE\uFF0C\u753B\u9762\u4E00\u76F4\u95EA\uFF082026-12-20\uFF09\u3002
// \u73B0\u5728\uFF1A\u5148\u67E5\u8F6C\u7801\u72B6\u6001\uFF0C\u6CA1\u597D\u5C31\u505C\u4E0B\u663E\u793A\u8FDB\u5EA6\u300115 \u79D2\u8F6E\u8BE2\uFF0C\u597D\u4E86\u81EA\u52A8\u64AD\uFF1B\u9519\u8BEF\u91CD\u8BD5\u6709\u4E0A\u9650\u3002
var variantPollTimer=null, playErrCount=0;
function setPlayStatus(msg){
  var el=document.getElementById('playStatus'); if(!el)return;
  el.textContent=msg||''; el.style.display=msg?'block':'none';
}
function markQualityChips(){
  qBar.querySelectorAll('.chip').forEach(function(c){
    c.classList.toggle('on',(c.dataset.q||'')===quality);});
}
function variantStatusText(v){
  if(!v)return '\u517C\u5BB9\u7248\u8FD8\u6CA1\u5F00\u59CB\u751F\u6210\uFF0C\u6B63\u5728\u6392\u961F\u2026';
  if(v.status==='running')return '\u517C\u5BB9\u7248\u751F\u6210\u4E2D '+Math.round(v.progress||0)+'%\uFF0C\u597D\u4E86\u81EA\u52A8\u64AD\u653E\uFF0C\u4E0D\u7528\u5237\u65B0';
  if(v.status==='queued')return '\u517C\u5BB9\u7248\u6392\u961F\u751F\u6210\u4E2D\uFF0C\u597D\u4E86\u81EA\u52A8\u64AD\u653E\uFF0C\u4E0D\u7528\u5237\u65B0';
  if(v.status==='failed')return '\u517C\u5BB9\u7248\u751F\u6210\u5931\u8D25\uFF0C5 \u5206\u949F\u540E\u81EA\u52A8\u91CD\u8BD5\uFF0C\u597D\u4E86\u81EA\u52A8\u64AD\u653E';
  return '\u517C\u5BB9\u7248\u51C6\u5907\u4E2D\uFF08'+v.status+'\uFF09\uFF0C\u597D\u4E86\u81EA\u52A8\u64AD\u653E\uFF0C\u4E0D\u7528\u5237\u65B0';
}
function pollVariant(){
  if(variantPollTimer)return;
  var tick=function(){
    if(quality!=='1080'){variantPollTimer=null;setPlayStatus('');return;}
    fetch('/api/variants/'+encodeURIComponent(CODE),{cache:'no-store'})
      .then(function(r){return r.json();})
      .then(function(j){
        variantState={};(j&&j.variants||[]).forEach(function(x){variantState[String(x.quality)]=x;});variantKnown=true;refreshQualityChips();
        var v=j&&j.variants&&j.variants.filter(function(x){return x.quality===1080;})[0];
        if(v&&v.status==='done'){variantPollTimer=null;setPlayStatus('');playErrCount=0;applySrc(true);return;}
        var fb=j&&j.variants&&j.variants.filter(function(x){return (x.quality===720||x.quality===480)&&x.status==='done';})[0];
        if(fb&&quality==='1080'){variantPollTimer=null;quality=String(fb.quality);markQualityChips();setPlayStatus('');playErrCount=0;showLineToast('\u517C\u5BB9\u6863\u751F\u6210\u4E2D\uFF0C\u5148\u64AD '+fb.quality+'p');applySrc(true);return;}
        if(v&&v.status==='skipped'){variantPollTimer=null;quality='';markQualityChips();setPlayStatus('');applySrc(true);return;}
        if(quality==='1080')setPlayStatus(variantStatusText(v));else setPlayStatus('');
        variantPollTimer=setTimeout(tick,15000);
      })
      .catch(function(){variantPollTimer=setTimeout(tick,15000);});
  };
  tick();
}
player.on('playing',function(){playErrCount=0;setPlayStatus('');});
// \u539F\u753B\u6709\u753B\u9762\u6CA1\u58F0\u97F3\uFF08AC3/DTS/EAC3 \u6D4F\u89C8\u5668\u4E0D\u652F\u6301\uFF0C\u5982 02 Episode 2\uFF09\u624D\u5207\u517C\u5BB9\u6863\u3002
// 2026-12-20 \u56DE\u5F52\u4FEE\u590D\uFF1A\u6B63\u5E38 MP4\uFF08H.264+AAC\uFF0CAUTO_QUALITY=''\uFF09\u7EDD\u4E0D\u8DD1\u65E0\u58F0\u68C0\u6D4B\u3001
// \u7EDD\u4E0D\u81EA\u52A8\u8DF3\u517C\u5BB9\u7248\u2014\u2014audioTracks \u4E3A\u7A7A/\u97F3\u9891\u5B57\u8282\u4E3A 0 \u5728\u90E8\u5206\u6D4F\u89C8\u5668\u7F13\u51B2\u671F\u662F\u5047\u9633\u6027\u3002
// \u53EA\u5BF9\u5DF2\u77E5\u4E0D\u517C\u5BB9\u5BB9\u5668/\u7F16\u7801\uFF08INCOMPATIBLE\uFF09\u4E14\u7528\u6237\u624B\u52A8\u5207\u56DE\u539F\u753B\u65F6\u68C0\u6D4B\uFF0C\u4E14\u8981\u4E24\u6B21
// \u95F4\u9694\u786E\u8BA4\u3001\u591A\u6761\u4EF6\u540C\u65F6\u6210\u7ACB\u624D\u5207\uFF1B\u62FF\u4E0D\u51C6\u53EA\u63D0\u793A\u624B\u52A8\u5207\uFF0C\u4E0D\u8BEF\u8DF3\u3002
var audioCheckDone=false;
player.on('playing',function(){
  if(audioCheckDone||quality!==''||!INCOMPATIBLE)return; audioCheckDone=true;
  var strikes=0;
  function probe(){
    if(quality!==''||player.paused())return;
    var v=player.el().querySelector('video'); if(!v)return;
    if(v.muted||v.volume===0)return; // \u7528\u6237\u81EA\u5DF1\u9759\u97F3\u4E0D\u7B97\u65E0\u58F0
    if(v.readyState<3||v.currentTime<6)return; // \u8FD8\u5728\u7F13\u51B2/\u521A\u8D77\u64AD\uFF0C\u8BC1\u636E\u4E0D\u8DB3
    var hasTrackApi=!!v.audioTracks, noTrack=hasTrackApi&&v.audioTracks.length===0;
    var hasByteApi=('webkitAudioDecodedByteCount' in v);
    var noBytes=hasByteApi&&v.webkitAudioDecodedByteCount===0;
    var silent=(hasTrackApi&&hasByteApi)?(noTrack&&noBytes)
      :(hasTrackApi?noTrack:(hasByteApi&&v.currentTime>12&&noBytes));
    if(!silent){strikes=0;return;}
    strikes++;
    if(strikes>=2){
      quality='1080'; markQualityChips();
      try{player.muted(false);if(player.volume()===0)player.volume(1);}catch(e){}
      showLineToast('\u539F\u753B\u97F3\u9891\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\uFF0C\u81EA\u52A8\u5207\u517C\u5BB9\u6863\uFF08\u6709\u58F0\u97F3\uFF09');
      applySrc(true);
    }else setTimeout(probe,6000); // \u7B2C\u4E8C\u6B21\u786E\u8BA4\uFF0C\u9632\u5355\u6B21\u5047\u9633\u6027
  }
  setTimeout(probe,6000);
});
player.on('error',function(){
  lineErrorCount++; playErrCount++;
  if(quality===''&&INCOMPATIBLE){ // \u4E0D\u517C\u5BB9\u539F\u753B\u89E3\u4E0D\u4E86\uFF1A\u81EA\u52A8\u5207\u517C\u5BB9\u6863\uFF0C\u4E0D\u5207\u7EBF\u4E71\u95EA
    quality='1080'; markQualityChips();
    showLineToast('\u539F\u753B\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\uFF0C\u81EA\u52A8\u5207\u517C\u5BB9\u6863');
    applySrc(true); return;
  }
  if(quality===''){handleLineError();return;} // \u6B63\u5E38 MP4 \u51FA\u9519\u662F\u7EBF\u8DEF\u95EE\u9898\uFF0C\u6362\u7EBF/\u91CD\u8FDE\uFF0C\u4E0D\u8DF3\u517C\u5BB9\u7248
  if(quality==='1080'){
    // \u5148\u5206\u6E05\u662F\u517C\u5BB9\u7248\u6CA1\u751F\u6210\u597D\uFF08404\uFF09\u8FD8\u662F\u7EBF\u8DEF\u95EE\u9898\uFF1A\u67E5\u72B6\u6001\uFF0C\u6CA1\u597D\u5C31\u505C\u4E0B\u7B49\uFF0C\u4E0D\u91CD\u8BD5\u95EA
    fetch('/api/variants/'+encodeURIComponent(CODE),{cache:'no-store'})
      .then(function(r){return r.json();})
      .then(function(j){
        var v=j&&j.variants&&j.variants.filter(function(x){return x.quality===1080;})[0];
        if(v&&v.status==='skipped'){quality='';markQualityChips();applySrc(true);return;}
        if(!v||v.status!=='done'){setPlayStatus(variantStatusText(v));pollVariant();return;}
        handleLineError();
      })
      .catch(function(){handleLineError();});
    return;
  }
  if(quality==='720'||quality==='480'){
    // \u672A\u751F\u6210\u6863\u51FA\u9519\uFF1A\u67E5\u72B6\u6001\u786E\u8BA4\u540E\u81EA\u52A8\u56DE\u539F\u753B\uFF0C\u4E0D\u5F53\u7EBF\u8DEF\u95EE\u9898\u8FDE\u73AF\u5207\u7EBF\u95EA\u8DF3
    loadVariants(function(){
      if(!variantDone(quality)){
        var bad=variantLabel(quality); quality=''; playErrCount=0; lineErrorCount=0;
        markQualityChips(); setPlayStatus('');
        showLineToast(bad+'\uFF0C\u5DF2\u81EA\u52A8\u56DE\u539F\u753B\u64AD\u653E'); applySrc(true); return;
      }
      handleLineError();
    });
    return;
  }
  handleLineError();
});
function showManualLineError(){
  // \u624B\u52A8\u9501\u5B9A\u51FA\u9519\uFF1A\u660E\u786E\u63D0\u793A+\u4E00\u952E\u5207\u5230\u63A8\u8350\u7EBF\uFF0C\u4E0D\u64C5\u81EA\u62A2\u9501\u5B9A\uFF0C\u4E5F\u4E0D\u65E0\u9650\u81EA\u52A8\u91CD\u8FDE\u6B7B\u5FAA\u73AF
  var el=document.getElementById('playStatus'); if(!el)return;
  var best=bestUntriedLine();
  el.style.display='block'; el.innerHTML='';
  var msg=document.createElement('div');
  msg.textContent=LINES[lineIdx].name+' \u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8FDE\uFF08\u4F60\u624B\u52A8\u9501\u5B9A\u7684\u7EBF\u8DEF\u4E0D\u4F1A\u88AB\u81EA\u52A8\u6362\u8D70\uFF09\u3002';
  el.appendChild(msg);
  if(best>=0){
    var btn=document.createElement('button'); btn.type='button';
    btn.textContent='\u4E00\u952E\u5207\u5230 '+LINES[best].name;
    btn.style.cssText='margin-top:10px;padding:10px 18px;border-radius:999px;border:1px solid #7dd3fc;background:#0ea5e9;color:#fff;font-size:15px;font-weight:700';
    btn.onclick=function(){ playErrCount=0; lineErrorCount=0; setPlayStatus('');
      manualSwitchLine(best,function(idx){ lineIdx=idx; renderLineBar(); applySrc(true); }); };
    el.appendChild(btn);
  }
}
function handleLineError(){
  if(manualLine){ // \u624B\u52A8\u7EDD\u5BF9\u9501\u5B9A\uFF1A\u53EA\u539F\u7EBF\u91CD\u8FDE\u4E00\u6B21\uFF0C\u4ECD\u51FA\u9519\u5C31\u505C\u4E0B\u7ED9\u4E00\u952E\u5207\u7EBF
    if(lineErrorCount>=2){ showManualLineError(); return; }
    setLatBadgeStatus('\u5F53\u524D\u7EBF\u8DEF\u51FA\u9519\uFF0C\u81EA\u52A8\u91CD\u8FDE\uFF08\u5DF2\u9501\u5B9A\u4E0D\u5207\u6362\uFF09\u2026');
    setTimeout(function(){applySrc(true);},3000);return;}
  if(playErrCount>4){ // \u6709\u4E0A\u9650\uFF1A\u4E0D\u518D\u65E0\u9650\u95EA\u70C1\u91CD\u8BD5
    setPlayStatus('\u64AD\u653E\u591A\u6B21\u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\u3002\u53EF\u4EE5\u6362\u4E00\u6761\u7EBF\u8DEF\uFF0C\u6216\u7A0D\u540E\u518D\u70B9\u64AD\u653E\u3002');
    return;
  }
  if(!switchLine(bestUntriedLine(),'\u7EBF\u8DEF\u6389\u7EBF\uFF0C\u81EA\u52A8\u5207\u5230',true))
    setPlayStatus('\u5168\u90E8\u7EBF\u8DEF\u90FD\u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\u3002\u53EF\u4EE5\u624B\u52A8\u6362\u7EBF\uFF0C\u6216\u7A0D\u540E\u518D\u70B9\u64AD\u653E\u3002');
}
// \u517C\u5BB9\u6863\u5F00\u64AD\u524D\u5148\u67E5\u4E00\u6B21\uFF1A\u6CA1\u751F\u6210\u597D\u76F4\u63A5\u663E\u793A\u72B6\u6001\u7B49\uFF0C\u4E0D\u7B49\u6D4F\u89C8\u5668\u62A5\u9519\u95EA\u4E00\u8F6E
if(quality==='1080'){
  fetch('/api/variants/'+encodeURIComponent(CODE),{cache:'no-store'})
    .then(function(r){return r.json();})
    .then(function(j){
      var v=j&&j.variants&&j.variants.filter(function(x){return x.quality===1080;})[0];
      if(v&&v.status==='skipped'){quality='';markQualityChips();applySrc(false);return;}
      if(!v||v.status!=='done'){setPlayStatus(variantStatusText(v));pollVariant();}
    }).catch(function(){});
}
// \u5148\u64AD\u4E0D\u7B49\u6D4B\u901F\uFF1B<source> \u5DF2\u6307\u5411\u5F53\u524D\u7EBF\u8DEF+\u753B\u8D28\u65F6\u4E0D\u91CD\u8BBE src\uFF0C\u907F\u514D\u9996\u5C4F\u52A0\u8F7D\u4E24\u6B21\u5361\u987F
if(lineIdx!==0||quality!==AUTO_QUALITY)applySrc(false);
else{var u0=srcUrl();
  document.getElementById('kmBtn').href='intent://'+u0.replace(/^https?:\\/\\//,'')+'#Intent;scheme=https;package=com.kmplayer;type=video/*;end';
  document.getElementById('vlcBtn').href='vlc://'+u0; pingLine();}
var autoPingStarted=false;
function startAutoPing(){
  if(autoPingStarted||LINES.length<2)return; // \u624B\u52A8\u9009\u7EBF\u4E5F\u6D4B\u901F\u5B58\u5206\uFF0C\u5361\u987F\u81EA\u6551\u8981\u7528\uFF1B\u53EA\u662F\u4E0D\u81EA\u52A8\u5207
  autoPingStarted=true;
  pingAll(function(results){
  var best=lineIdx,bestMs=Infinity;
  results.forEach(function(r,i){ if(r.ms!==null&&r.ms<bestMs&&!lineOverCap(i)){bestMs=r.ms;best=i;} });
  // \u8FDF\u6EDE\uFF1A\u5DF2\u987A\u7545\u5F00\u64AD\u5C31\u4E0D\u4E2D\u9014\u5207\u7EBF\uFF1B\u53EA\u6709\u5F53\u524D\u7EBF\u6D4B\u4E0D\u5230/\u5F88\u6162\u4E14\u5019\u9009\u5FEB\u4E00\u500D\u4EE5\u4E0A\u624D\u5207
  var cur=results[lineIdx]&&results[lineIdx].ms;
  if(!manualLine&&best!==lineIdx&&player.currentTime()<15&&bestMs<800
    &&(lineBad(LINES[lineIdx])||(cur!==null&&cur>800&&bestMs<cur*0.5))){
    switchLine(best,'\u81EA\u52A8\u9009\u6700\u5FEB\u7EBF\u8DEF');
  }
  });
}
player.one('playing',function(){setTimeout(startAutoPing,20000);}); // \u64AD\u653E\u4F18\u5148\uFF1A\u7F13\u51B2\u7AD9\u7A3320\u79D2\u518D\u6D4B\u901F\uFF0C\u63A2\u9488\u4E0D\u62A2\u6E90\u7AD9\u9996\u5B57\u8282
setTimeout(startAutoPing,25000); // \u6CA1\u81EA\u52A8\u64AD\u653E\u4E5F\u6D4B\uFF0C\u4F46\u5148\u8BA9\u64AD\u653E\u901A\u9053\u8D70\u7A33
setInterval(function(){if(document.hidden)return;pingLine();},120000); // \u5EF6\u8FDF\u81EA\u52A8\u76D1\u6D4B\uFF08\u4E3B\u63A7\u4F4E\u9891\uFF09\uFF1A\u5F53\u524D\u7EBF\u8DEF120\u79D2\u5237\u65B0
setInterval(function(){if(document.hidden)return;pingAll(function(){});},600000); // \u4E3B\u63A7\u4F4E\u9891\uFF1A\u5168\u7EBF\u8DEF\u5EF6\u8FDF10\u5206\u949F\u5237\u65B0\uFF08\u9650\u5E76\u53D12\uFF0C\u4FDD\u7559\u4E0A\u6B21\u5DF2\u77E5\u503C\u4E0D\u53D8\u7070\uFF09
// \u64AD\u653E\u5668\u4E0B\u65B9\u529F\u80FD\u6298\u53E0+\u81EA\u52A8\u9690\u85CF\uFF08\u7528\u6237 2026-12-18 23:16\uFF09\uFF1A\u9ED8\u8BA4\u6536\u8D77\uFF08\u8BB0\u4F4F\u624B\u52A8\u5C55\u5F00\uFF09\uFF0C
// \u64AD\u653E\u4E2D\u65E0\u64CD\u4F5C\u81EA\u52A8\u6536\u8D77\u4E0D\u6321\u753B\u9762\uFF0C\u6682\u505C/\u7ED3\u675F/\u70B9\u6309\u753B\u9762\u81EA\u52A8\u5C55\u5F00\uFF1B\u6B63\u5728\u9762\u677F\u91CC\u64CD\u4F5C
// \uFF08\u70B9\u6309/\u805A\u7126/\u62D6\u6ED1\u6746\uFF09\u65F6\u4E0D\u6536\uFF0C\u64CD\u4F5C\u5B8C\u518D\u7B49\u4E00\u4F1A\u513F\u6536\u3002\u5F00\u5173\u4E0E\u5EF6\u8FDF\u5FBD\u7AE0\u5E38\u9A7B\u53EF\u89C1\u3002
var funcToggle=document.getElementById('funcToggle'),
    funcPanel=document.getElementById('funcPanel'),
    funcState=document.getElementById('funcState'),
    funcHideTimer=null, funcHasPlayed=false, funcManual=false;
function funcOpen(){return funcPanel&&funcPanel.classList.contains('open');}
function setFunc(open,manual){
  if(!funcPanel||!funcToggle)return;
  funcPanel.classList.toggle('open',open);
  funcPanel.setAttribute('aria-hidden',open?'false':'true');
  funcToggle.setAttribute('aria-expanded',open?'true':'false');
  if(funcState)funcState.textContent=open?'\u5DF2\u5C55\u5F00 \xB7 \u64AD\u653E\u65F6\u81EA\u52A8\u9690\u85CF':'\u5DF2\u6298\u53E0 \xB7 \u7EBF\u8DEF/\u753B\u8D28/\u753B\u9762/\u97F3\u753B';
  if(manual){funcManual=true;
    try{localStorage.setItem('movie-func-open',open?'1':'0');}catch(e){}}
}
function cancelFuncHide(){if(funcHide