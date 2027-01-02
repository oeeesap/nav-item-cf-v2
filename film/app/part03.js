D3B\u5931\u8D25\u5148\u91CD\u8BD5\u4E00\u6B21\uFF0C\u8FDE\u7EED\u4E24\u6B21\u5931\u8D25\u624D\u7B97\u5931\u6548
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
// \u7535\u89C6\u4F30\u7B97\u5FC3\u8DF3\uFF082027-01-02\uFF09\uFF1A\u76F4\u8FDE\u5B98\u65B9\u6E90\u6570\u4E0D\u5230\u771F\u5B57\u8282\uFF0C30\u79D2\u62A5\u4E00\u6B21\u64AD\u653E
// \u65F6\u957F\u589E\u91CF+\u753B\u8D28\uFF0C\u672C\u7AD9\u670D\u52A1\u7AEF\u8F6C\u53D1\u4E3B\u63A7\u6309\u7801\u7387\u4F30\u7B97\uFF1B\u53EA\u62A5\u5C0F\u6570\u5B57\u4E0D\u8D70\u6D41\u3002
(function(){var sid='tv'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
  var seq=0,acc=0,lastTick=Date.now(),lastSend=Date.now();
  function vid(){return document.getElementById('player');}
  function playing(){var v=vid();return !!(v&&current&&!v.paused&&!v.ended&&v.readyState>=2);}
  function send(force){if(acc<1)return;if(!force&&Date.now()-lastSend<30000)return;
    var v=vid();var h=(v&&v.videoHeight)||0;
    if(!h&&hls&&hls.levels&&hls.currentLevel>=0&&hls.levels[hls.currentLevel])h=hls.levels[hls.currentLevel].height||0;
    var body=JSON.stringify({sessionId:sid,seq:++seq,deltaSec:Math.round(acc*10)/10,height:h,quality:current?current.name:'',channelId:current?current.id:''});
    acc=0;lastSend=Date.now();
    try{fetch('/api/tv/estimate',{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:true}).catch(function(){});}catch(e){}}
  setInterval(function(){var now=Date.now();var dt=(now-lastTick)/1000;lastTick=now;
    if(playing())acc+=Math.min(dt,10);send(false);},5000);
  document.addEventListener('visibilitychange',function(){if(document.hidden)send(true);});
  window.addEventListener('pagehide',function(){send(true);});})();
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
          +'<span class="favbtn'+(c.favorite?' on':'')+'" data-fav="'+escH(c.id)+'" title="\u6536\u85CF\uFF08\u4E0E\u65E7\u7248\u7535\u89C6\u53F0\u540C\u6B65\uFF09">'+(c.favorite?'\u2605':'\u2606')+'</span></button>';
      }).join(''):'')
      +'</div></div></section>';
  });
  $('chCount').textContent=total+' \u4E2A\u9891\u9053';
  $('chSecs').innerHTML=html||'<div class="empty">\u6CA1\u6709\u9891\u9053\u3002\u9891\u9053\u5728\u65E7\u7248\u7535\u89C6\u53F0\u7EF4\u62A4\uFF0C\u7EF4\u62A4\u5B8C\u5237\u65B0\u8FD9\u91CC\u5C31\u6709\u3002</div>';
  $('chSecs').querySelectorAll('.grphead').forEach(function(el){
    el.onclick=function(){
      var g=el.parentNode.dataset.group,i=openGroups.indexOf(g);
      if(i>=0)openGroups.splice(i,1);else openGroups.push(g);
      saveOpen();renderChannels();
    };
  });
  if(typeof refreshExtButtons==='function')refreshExtButtons();
  $('chSecs').querySelectorAll('.chcard').forEach(function(el){
    el.onclick=function(ev){
      var favEl=ev.target.closest('[data-fav]');
      var c=CHANNELS.find(function(x){return String(x.id)===String(el.dataset.id);});
      if(!c)return;
      if(favEl){ev.stopPropagation();toggleFav(c);return;}
      play(c);
    };
  });
}
var qTimer=null;$('q').addEventListener('input',function(){clearTimeout(qTimer);qTimer=setTimeout(renderChannels,140);});
$('favOnly').addEventListener('change',renderChannels);
renderChannels();
// \u4E0B\u6ED1\u6027\u80FD\uFF082026-12-25 \u7528\u6237\u62A5\u5361/\u767D\u5C4F\uFF09\uFF1A\u6EDA\u52A8\u65F6\u6682\u505C\u91CD\u52A8\u753B\uFF08\u6CE2\u6D6A/\u8F89\u5149/\u5EF6\u8FDF\u70B9\uFF09\uFF0C\u505C\u4E0B\u6062\u590D
(function(){var st=null,ticking=false;
 addEventListener('scroll',function(){
  if(!ticking){ticking=true;requestAnimationFrame(function(){ticking=false;document.body.classList.add('is-scrolling');});}
  clearTimeout(st);st=setTimeout(function(){document.body.classList.remove('is-scrolling');},160);
 },{passive:true});})();
// ---- \u7B2C\u4E09\u65B9\u64AD\u653E\u5668\uFF08\u7528\u6237 2026-12-25 \u56DE\u6EDA\u5B9A\u7248\uFF09\uFF1A\u53EA\u64AD\u653E\u533A\u4E00\u6392\u6309\u94AE\uFF0C\u6293\u5F53\u524D\u53F0\u6E90\u5730\u5740\uFF1B
// \u9891\u9053\u5361\u539F\u6837\u4E0D\u52A0\u5C0F\u6309\u94AE\u3002Android intent
// \u76F4\u8FDE\u5B98\u65B9 m3u8 \u6E90\uFF08\u7B7E\u540D\u6E90\u7528\u540C\u6B65\u5230\u7684\u5F53\u524D\u6709\u6548\u5730\u5740\uFF09\uFF0C\u4E0D\u7ECF\u5F71\u89C6\u7AD9\u4E3B\u673A\u4E2D\u8F6C\uFF1B
// \u975E\u5B89\u5353/\u65E0\u64AD\u653E\u5668\u65F6\u590D\u5236\u6E90\u5730\u5740\u515C\u5E95\u3002
// \u4E0E\u5F71\u89C6\u64AD\u653E\u9875\u540C\u4E00\u5957\u5173\u8054\u65B9\u5F0F\uFF08movie-site/src/server.js kmBtn/vlcBtn\uFF09\uFF1A
// \u666E\u901A <a> \u94FE\u63A5\uFF0C\u9009\u53F0\u65F6\u628A intent \u5199\u8FDB href\uFF0C\u70B9\u4E0B\u53BB\u76F4\u63A5\u5524\u9192\uFF0C\u4E0D\u6302 onclick\u3001\u4E0D\u505A\u515C\u5E95\u7ED5\u8DEF\u3002
function refreshExtButtons(){
  if(!current||!current.url)return;
  var url=current.url;
  document.getElementById('kmBtn').href='intent://'+url.replace(/^https?:\\/\\//,'')+'#Intent;scheme=https;package=com.kmplayer;type=video/*;end';
  document.getElementById('vlcBtn').href='vlc://'+url;
  document.getElementById('mxBtn').href='intent://'+url.replace(/^https?:\\/\\//,'')+'#Intent;scheme=https;package=com.mxtech.videoplayer.ad;type=video/*;end';
  document.getElementById('sysBtn').href='intent://'+url.replace(/^https?:\\/\\//,'')+'#Intent;scheme=https;type=video/*;end';
}
function copySource(c){
  var u=String(c.url||'');
  function done(){showLineToast('\u5DF2\u590D\u5236\u300C'+c.name+'\u300D\u6E90\u5730\u5740\uFF0C\u7C98\u8D34\u5230\u64AD\u653E\u5668\u5373\u53EF');}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(u).then(done).catch(function(){copyFallback(u);done();});
  }else{copyFallback(u);done();}
}
function copyFallback(text){
  var ta=document.createElement('textarea');ta.value=text;
  ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);
  ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();
}
$('extCopy').onclick=function(){if(current)copySource(current);};
refreshExtButtons();
// ---- \u5B9E\u65F6\u540C\u6B65\uFF08\u7528\u6237 2026-12-19\uFF1A\u7535\u89C6\u53F0\u5FC5\u987B\u5B9E\u65F6\u540C\u6B65\uFF09----
// \u6253\u5F00\u9875\u9762\u670D\u52A1\u7AEF\u5DF2\u5B9E\u65F6\u62C9\u6700\u65B0\uFF1B\u5F00\u7740\u65F6\u6BCF 60 \u79D2\u540E\u53F0\u5BF9\u4E00\u6B21\uFF0C\u6709\u53D8\u5316\u624D\u66F4\u65B0\u5217\u8868\uFF0C
// \u4E0D\u6253\u65AD\u64AD\u653E\u3001\u4E0D\u52A8\u641C\u7D22\u8BCD/\u6298\u53E0\u72B6\u6001/\u6EDA\u52A8\u4F4D\u7F6E\uFF1B\u6536\u85CF\u5199\u56DE\u6E90\u7AD9\u4E0E\u65E7\u7248\u4E00\u81F4\u3002
function syncSig(list){return JSON.stringify((list||[]).map(function(c){
  return [c.id,c.name,c.url,c.group,c.logo||'',!!c.favorite];}));}
var lastSig=syncSig(CHANNELS), syncBusy=false;
function setSync(txt){var el=$('syncState');if(el)el.textContent=txt;}
function syncTime(ts){var d=new Date(ts||Date.now());
  function p2(n){return (n<10?'0':'')+n;}
  return p2(d.getHours())+':'+p2(d.getMinutes())+':'+p2(d.getSeconds());}
setSync(TV.syncedAt?'\u5DF2\u540C\u6B65 '+syncTime(TV.syncedAt):'\u540C\u6B65\u4E2D\u2026');
function syncNow(){
  if(syncBusy||document.hidden)return;
  syncBusy=true;
  fetch('/api/tv/channels',{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
    syncBusy=false;
    if(!j||!Array.isArray(j.channels))throw new Error('bad');
    if(j.proxyToken)PROXY_TOK=j.proxyToken;
    var next=normalizeChannels(j.channels),sig=syncSig(next);
    if(sig===lastSig){setSync('\u5DF2\u540C\u6B65 '+syncTime(j.syncedAt));return;}
    lastSig=sig;
    var y=window.scrollY;
    CHANNELS=next;recomputeGroups();
    if(current&&!CHANNELS.find(function(c){return c.id===current.id;})){
      $('perr').textContent='\u26A0\uFE0F \u6B63\u5728\u64AD\u653E\u7684\u300C'+current.name+'\u300D\u5DF2\u5728\u65E7\u7248\u7535\u89C6\u53F0\u88AB\u5220\u9664\uFF0C\u5F53\u524D\u64AD\u653E\u4E0D\u4E2D\u65AD\uFF0C\u6362\u53F0\u540E\u5217\u8868\u4EE5\u6700\u65B0\u4E3A\u51C6\u3002';
    }else if(current){
      current=CHANNELS.find(function(c){return c.id===current.id;})||current;
    }
    renderChannels();
    window.scrollTo(0,y);
    setSync('\u5DF2\u540C\u6B65 '+syncTime(j.syncedAt));
  }).catch(function(){syncBusy=false;setSync('\u540C\u6B65\u5931\u8D25\uFF0C60 \u79D2\u540E\u91CD\u8BD5');});
}
setInterval(syncNow,120000); // \u4E3B\u63A7\u4F4E\u9891\uFF1A\u6536\u85CF\u540C\u6B652\u5206\u949F
document.addEventListener('visibilitychange',function(){if(!document.hidden)syncNow();});
if(!TV.syncedAt||!PROXY_TOK||!CHANNELS.length)syncNow(); // \u4EE4\u724C/\u9891\u9053\u7A7A\u7A97\u7ACB\u523B\u91CD\u8BD5\uFF0C\u4E0D\u7B492\u5206\u949F
function toggleFav(c){
  var want=!c.favorite;
  c.favorite=want;lastSig=syncSig(CHANNELS);renderChannels();
  setSync('\u6536\u85CF\u540C\u6B65\u4E2D\u2026');
  fetch('/api/tv/favorite',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id:c.id,favorite:want})})
    .then(function(r){return r.json();}).then(function(j){
      if(!j||!j.ok)throw new Error((j&&j.error)||'fail');
      c.favorite=!!j.favorite;lastSig=syncSig(CHANNELS);renderChannels();
      setSync('\u5DF2\u540C\u6B65 '+syncTime());
    }).catch(function(e){
      c.favorite=!want;lastSig=syncSig(CHANNELS);renderChannels();
      setSync('\u6536\u85CF\u540C\u6B65\u5931\u8D25\uFF0C\u5DF2\u8FD8\u539F');
      $('perr').textContent='\u26A0\uFE0F \u6536\u85CF\u6CA1\u540C\u6B65\u4E0A\uFF1A'+e.message;
    });
}
// ---- \u53D6\u6D41\u65B9\u5F0F\uFF08\u540C\u65E7\u7248\uFF1ApreferDirect \u9ED8\u8BA4\u76F4\u8FDE\uFF0C\u5176\u4F59\u4EE3\u7406\uFF1B\u5931\u8D25\u81EA\u52A8\u4E92\u5207\u4E00\u6B21\uFF09----
setModeUi();
var preferDirect=function(c){return /myalicdn\\.com|myqcloud\\.com|hebtv\\.com/i.test(c.url);};
function proxySrc(u){
  var base=LINES[lineIdx]?LINES[lineIdx].base:'';
  return base+'/tv/proxy?u='+encodeURIComponent(u)
    +(PROXY_TOK?'&t='+encodeURIComponent(PROXY_TOK):'')
    +'&via='+encodeURIComponent(LINES[lineIdx]?LINES[lineIdx].name:'tv');
}
// \u7535\u89C6\u53F0\u7981\u672C\u673A\uFF08\u7528\u6237 2026-12-24\uFF09\uFF1A\u7EDD\u4E0D\u8D70\u672C\u7AD9\u4E2D\u7EE7/\u4E3B\u673A\u62C9\u6D41\uFF0C\u53EA\u6D4F\u89C8\u5668\u76F4\u62C9\u5916\u90E8\u7EBF\u8DEF\u4EE3\u7406\u6216\u624B\u673A\u76F4\u8FDE
function refreshProxyToken(){
  return fetch('/api/tv/channels?force=1',{cache:'no-store'}).then(function(r){return r.json();})
    .then(function(j){if(j&&j.proxyToken)PROXY_TOK=j.proxyToken;return !!PROXY_TOK;})
    .catch(function(){return false;});
}
function play(c,mode,tried,useRelay){
  current=c;var seq=++playSeq;playStartedAt=Date.now();
  if(!mode)mode=modeExplicit?userMode:(preferDirect(c)?'direct':userMode);
  if(mode==='proxy'&&!(LINES[lineIdx]&&LINES[lineIdx].base)){showHostBan();mode='direct';} // \u65E0\u5916\u90E8\u7EBF\u7EDD\u4E0D\u843D\u56DE\u4E3B\u673A\u4EE3\u7406
  curMode=mode;tried=tried||[];
  // \u4EE4\u724C\u6CA1\u62FF\u5230\u65F6\u5916\u90E8\u7EBF\u8DEF\u4EE3\u7406\u5FC5 401\uFF1A\u5148\u5237\u65B0\u4EE4\u724C\u518D\u64AD\uFF0C\u4E0D\u767D\u62C9\uFF082026-12-19 IDX \u62C9\u4E0D\u5230\u6D41\uFF09
  if(mode==='proxy'&&!PROXY_TOK&&tried.indexOf('tok')<0){
    $('perr').textContent='\u6B63\u5728\u5237\u65B0\u4EE3\u7406\u4EE4\u724C\u2026';
    refreshProxyToken().then(function(){if(seq===playSeq)play(c,'proxy',tried.concat(['tok']),useRelay);});
    return;
  }
  $('perr').textContent='';
  $('nowTitle').textContent='\u{1F4E1} '+c.name;
  $('nowMeta').textContent=c.group+' \xB7 \u7535\u89C6\u76F4\u64AD \xB7 '+(mode==='direct'?'\u624B\u673A\u76F4\u8FDE':((LINES[lineIdx]?LINES[lineIdx].name:'')+'\u7EBF\u8DEF\u4EE3\u7406'))+' \xB7 \u52A0\u8F7D\u4E2D\u2026';
  $('nowplaytxt').textContent='\u6B63\u5728\u64AD\u653E \xB7 '+c.name;
  var _cb=$('extCopy');if(_cb)_cb.disabled=false;
  if(openGroups.indexOf(catOf(c))<0){openGroups.push(catOf(c));saveOpen();}
  renderChannels();
  var src=mode==='proxy'?proxySrc(c.url):c.url; // \u4E3B\u7AD9/\u5907\u7528\u7AD9\u90FD\u4E0D\u4E2D\u7EE7\uFF0C\u76F4\u64AD\u76F4\u8D70\u5916\u90E8\u7EBF\u8DEF
  var v=tech();
  if(hls){try{hls.destroy();}catch(e){}hls=null;}
  v.muted=true; // \u5148\u9759\u97F3\u8D77\u64AD\u7ED5\u81EA\u52A8\u64AD\u653E\u9650\u5236\uFF0C\u51FA\u753B\u9762\u6062\u590D\u58F0\u97F3\uFF08\u540C\u65E7\u7248\uFF09
  var started=false;
  var onPlaying=function(){started=true;if(seq!==playSeq)return;
    $('nowMeta').textContent=c.group+' \xB7 \u7535\u89C6\u76F4\u64AD \xB7 '+(mode==='direct'?'\u624B\u673A\u76F4\u8FDE':((LINES[lineIdx]?LINES[lineIdx].name:'')+'\u7EBF\u8DEF\u4EE3\u7406'));
    setTimeout(function(){if(seq!==playSeq)return;v.muted=false;
      if(v.paused){v.muted=true;v.play().catch(function(){});
        $('perr').textContent='\u{1F507} \u5DF2\u9759\u97F3\u64AD\u653E\uFF0C\u70B9\u753B\u9762\u5F00\u58F0\u97F3';}},400);};
  v.addEventListener('playing',onPlaying,{once:true});
  var fallback=function(why){
    if(seq!==playSeq||started)return;
    // \u7167\u65E7\u7248\u903B\u8F91\uFF1A\u4EE3\u7406\u5931\u8D25\u81EA\u52A8\u4E92\u5207\u76F4\u8FDE\u4E00\u6B21\uFF08\u624B\u52A8\u9501\u7684\u662F\u7EBF\u8DEF\uFF0C\u4E0D\u9501\u53D6\u6D41\u65B9\u5F0F\uFF09\uFF1B
    // \u4EE3\u7406\u5148\u8D70\u540C\u6E90\u4E2D\u7EE7\uFF08\u670D\u52A1\u7AEF\u7ECF\u6240\u9009\u7EBF\u8DEF\u62C9\uFF0C\u7ED5CORS\uFF09\uFF0C\u4E2D\u7EE7\u5931\u8D25\u518D\u8BD5\u6D4F\u89C8\u5668\u76F4\u62C9\u7EBF\u8DEF\u4EE3\u7406\uFF0C
    // \u4EE4\u724C\u95EE\u9898\u5148\u5237\u65B0\u4EE4\u724C\u540C\u7EBF\u91CD\u8BD5\u3002\u76F4\u8FDE\u5931\u8D25\u540C\u6837\u81EA\u52A8\u6539\u4EE3\u7406\u3002\u4E24\u79CD\u90FD\u4FDD\u4F4F\u3002
    if(mode==='proxy'&&tried.indexOf('tok2')<0){
      refreshProxyToken().then(function(){if(seq===playSeq)play(c,'proxy',tried.concat(['tok2']),useRelay);});
      return;
    }
    var other=mode==='proxy'?'direct':'proxy';
    if(tried.indexOf(other)<0){
      $('perr').textContent='\u26A0\uFE0F '+(mode==='proxy'?'\u670D\u52A1\u5668\u4EE3\u7406\u62C9\u4E0D\u5230\u8FD9\u4E2A\u6E90\uFF08\u53EF\u80FD\u5730\u533A\u9650\u5236\uFF09\uFF0C\u81EA\u52A8\u6539\u76F4\u8FDE\u2026':'\u76F4\u8FDE\u62C9\u4E0D\u5230\uFF0C\u81EA\u52A8\u6539\u670D\u52A1\u5668\u4EE3\u7406\u2026');
      play(c,other,tried.concat([mode]));
    }else{
      $('perr').textContent='\u274C \u64AD\u653E\u5931\u8D25\uFF1A'+why+'\u3002\u76F4\u8FDE\u548C\u4EE3\u7406\u90FD\u8BD5\u8FC7\u4E86\uFF0C\u6E90\u53EF\u80FD\u5DF2\u5931\u6548\u6216\u5730\u533A\u9650\u5236\uFF0C\u6362\u4E2A\u9891\u9053\u8BD5\u8BD5\u3002';
    }
  };
  setTimeout(function(){if(seq===playSeq&&!started&&v.readyState<2)fallback('\u957F\u65F6\u95F4\u4E0D\u51FA\u753B\u9762');},10000);
  v.onerror=function(){fallback('\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\u8FD9\u4E2A\u6E90\uFF08\u683C\u5F0F\u4E0D\u652F\u6301\u6216\u6E90\u5931\u6548\uFF09');};
  if(window.Hls&&Hls.isSupported()){
    hls=new Hls({maxBufferLength:60,maxMaxBufferLength:120,backBufferLength:30,
      maxBufferSize:60*1000*1000,startFragPrefetch:true,capLevelToPlayerSize:true,
      abrEwmaDefaultEstimate:1500000,liveSyncDurationCount:4,liveMaxLatencyDurationCount:10,
      manifestLoadingTimeOut:10000,levelLoadingTimeOut:10000,fragLoadingTimeOut:15000,
      manifestLoadingMaxRetry:1,levelLoadingMaxRetry:1,fragLoadingMaxRetry:3});
    hls.loadSource(src);hls.attachMedia(v);
    hls.on(Hls.Events.MANIFEST_PARSED,function(){v.play().catch(function(){$('perr').textContent='\u25B6 \u5DF2\u52A0\u8F7D\uFF0C\u70B9\u753B\u9762\u64AD\u653E';});});
    hls.on(Hls.Events.ERROR,function(e,d){
      if(!d.fatal)return;
      if(d.type===Hls.ErrorTypes.NETWORK_ERROR)fallback('\u62C9\u4E0D\u5230\u76F4\u64AD\u6D41\uFF08'+(d.details||'\u7F51\u7EDC\u9519\u8BEF')
        +(d.response&&d.response.code?' HTTP '+d.response.code:'')+'\uFF09');
      else if(d.type===Hls.ErrorTypes.MEDIA_ERROR)hls.recoverMediaError();
      else fallback('\u76F4\u64AD\u6E90\u683C\u5F0F\u4E0D\u652F\u6301\uFF08'+(d.details||'')+'\uFF09');
    });
  }else if(v.canPlayType('application/vnd.apple.mpegurl')){
    v.src=src;v.play().catch(function(){});
  }else{
    $('perr').textContent='\u274C \u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 HLS \u76F4\u64AD\uFF0C\u6362 Chrome/Safari \u8BD5\u8BD5\u3002';
  }
  try{localStorage.setItem('tv-last-channel',c.id);}catch(e){}
}
try{ ${Cn} }catch(e){ if(window.console)console.error('fullscreen extras failed',e); }
try{ ${Rn} }catch(e){ if(window.console)console.error('effects extras failed',e); }
// ---- \u64AD\u653E\u529F\u80FD\u6298\u53E0+\u7AD6\u5C4F\u9690\u85CF\uFF08\u540C\u5F71\u89C6\u64AD\u653E\u9875\u6700\u7EC8\u89C4\u5219\uFF09----
var funcToggle=$('funcToggle'),funcPanel=$('funcPanel'),funcState=$('funcState'),
    funcHideTimer=null,funcHasPlayed=false;
function funcOpen(){return funcPanel.classList.contains('open');}
function setFunc(open,manual){
  funcPanel.classList.toggle('open',open);
  funcPanel.setAttribute('aria-hidden',open?'false':'true');
  funcToggle.setAttribute('aria-expanded',open?'true':'false');
  funcState.textContent=open?'\u5DF2\u5C55\u5F00 \xB7 \u64AD\u653E\u65F6\u81EA\u52A8\u9690\u85CF':'\u5DF2\u6298\u53E0 \xB7 \u7EBF\u8DEF/\u753B\u9762/\u97F3\u753B';
  if(manual){try{localStorage.setItem('movie-func-open',open?'1':'0');}catch(e){}}
}
function cancelFuncHide(){if(funcHideTimer){clearTimeout(funcHideTimer);funcHideTimer=null;}}
function scheduleFuncHide(delay){
  cancelFuncHide();
  if(!document.body.classList.contains('allow-hide'))return;
  if(player.paused()||player.ended())return;
  funcHideTimer=setTimeout(function(){
    funcHideTimer=null;
    if(player.paused()||player.ended())return;
    if(funcPanel.contains(document.activeElement)&&document.activeElement.tagName==='INPUT'){scheduleFuncHide(8000);return;}
    setFunc(false,false);
  },delay||2500);
}
funcToggle.addEventListener('click',function(){
  var open=!funcOpen();setFunc(open,true);
  document.body.classList.toggle('allow-hide',!open);
  if(!open)showUi();else document.body.classList.add('show-ui');
  if(open)scheduleFuncHide(8000);else cancelFuncHide();
});
try{if(localStorage.getItem('movie-func-open')==='1')setFunc(true,false);}catch(e){}
player.on('playing',function(){funcHasPlayed=true;scheduleFuncHide(2500);});
player.on('pause',function(){cancelFuncHide();if(funcHasPlayed)setFunc(true,false);});
var showUiTimer=null;
function showUi(){
  document.body.classList.add('show-ui');
  try{player.userActive(true);}catch(e){}
  if(showUiTimer)clearTimeout(showUiTimer);
  showUiTimer=setTimeout(function(){showUiTimer=null;
    if(!player.paused()&&!player.ended())document.body.classList.remove('show-ui');},15000);
}
$('vwrap').addEventListener('pointerdown',function(){
  showUi();setFunc(true,false);scheduleFuncHide(15000);
},{passive:true});
['pointerdown','focusin','input'].forEach(function(ev){
  funcPanel.addEventListener(ev,showUi,{passive:true});
  funcPanel.addEventListener(ev,function(){scheduleFuncHide(8000);},{passive:true});
});
</script></body></html>`}Et.exports={tvPage:qn}});var Lt=Z((ja,Nt)=>{"use strict";Nt.exports="data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%2316406e%27%2F%3E%3Cstop%20offset%3D%27.55%27%20stop-color%3D%27%230b2a4d%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23061a33%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27p%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%237dd3fc%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%232563eb%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%274%27%20y%3D%274%27%20width%3D%27120%27%20height%3D%27120%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Crect%20x%3D%274%27%20y%3D%274%27%20width%3D%27120%27%20height%3D%27120%27%20rx%3D%2728%27%20fill%3D%27none%27%20stroke%3D%27%233b82c4%27%20stroke-opacity%3D%27.55%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M50%2034%20L92%2058%20L50%2082%20Z%27%20fill%3D%27url%28%23p%29%27%2F%3E%3Ccircle%20cx%3D%2738%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%23ef4444%27%2F%3E%3Ccircle%20cx%3D%2758%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%23f97316%27%2F%3E%3Ccircle%20cx%3D%2778%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%2322c55e%27%2F%3E%3Ccircle%20cx%3D%2798%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%23a855f7%27%2F%3E%3C%2Fsvg%3E"});var Fn=require("http"),x=require("fs"),C=require("path"),ae=require("crypto"),Kn=require("zlib"),{execFile:Mn}=require("child_process"),Se=it(),D=wt(),Dn=kt(),{fsCss:Pn,fsBarHtml:Vn,fsScript:Hn}=Pe(),{fxCss:zn,fxBarHtml:Gn,fxScript:Wn}=Ve(),{tvPage:Yn}=It(),Ct=Number(process.env.PORT||3e3),J=process.env.DATA_DIR||"/tmp/movie-site-data",Re={};try{Re=JSON.parse(x.readFileSync(C.join(J,"movie-site-config.json"),"utf8"))}catch{}var T=e=>process.env[e]||Re[e]||"",$=T("SITE_PASSWORD"),Jn=T(__d("I2Mtm+VbEnkjYz2a6UA="))||$,B=(()=>{let e=T("DATABASE_URL").trim().replace(/^["']|["']$/g,""),t=e.match(/postgres(?:ql)?:\/\/[^\s"'，。；、）】]+/);return t?t[0]:e.replace(/\s+/g,"")})(),Qn=/aivencloud\.com[:/]/.test(B)?"aiven":/supabase\.(co|com)[:/]/.test(B)?"supabase":/@db\.prisma\.io[:/]/.test(B)?"prisma-direct":B?"other-host":"empty",S=T("SOURCE_BASE").replace(/\/+$/,""),V=J,$e=process.env.DEMO_DATA==="1",q=process.env.STANDBY_FILM==="1",z=q?Buffer.from("eGxra3Nzc3MueXM=","base64").toString():"\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3",te=q?Lt():Dn,Kt=q?"\u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD":"\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD",Zn=T("TMDB_API_KEY"),Xn=Math.max(q?3600:60,Number(process.env.SCAN_INTERVAL_MIN||(q?60:10))*60)*1e3,Ce=D.createTmdbClient({apiKey:Zn}),E=D.loadState(V),pe=null;async function ne(e){return pe||(pe=(async()=>{try{let t=await D.scanOnce(e,{dataDir:V,tmdb:Ce,state:E});return E=t.state,ha(),t.stats.processed&&console.log("automation scan",JSON.stringify(t.stats)),t.stats}catch(t){console.log("automation scan failed",String(t.message||t).slice(0,120))}finally{pe=null}})(),pe)}var $n=[[/华盛顿/,{cc:"us",country:"\u7F8E\u56FD",city:"\u534E\u76DB\u987F"}],[/旧金山/,{cc:"us",country:"\u7F8E\u56FD",city:"\u65E7\u91D1\u5C71"}],[/新加坡/,{cc:"sg",country:"\u65B0\u52A0\u5761",city:"\u65B0\u52A0\u5761"}],[/达拉斯/,{cc:"us",country:"\u7F8E\u56FD",city:"\u8FBE\u62C9\u65AF"}],[/法兰克福/,{cc:"de",country:"\u5FB7\u56FD",city:"\u6CD5\u5170\u514B\u798F"}],[/Deplexo/i,{cc:"de",country:"\u5FB7\u56FD",city:""}],[/serv00/i,{cc:"pl",country:"\u6CE2\u5170",city:""}],[/Cloudflare/i,{cc:"us",country:"\u7F8E\u56FD",city:"\u7EBD\u534E\u514B",note:"Cloudflare anycast \u5165\u53E3"}],[/Pxxl/i,{cc:"us",country:"\u7F8E\u56FD",city:"",note:"Cloudflare anycast \u5165\u53E3"}]];function _n(e){for(let[t,n]of $n)if(t.test(e))return n;return{}}var ea=e=>/productecho/i.test(String(e?.name||"")+" "+String(e?.base||"")),se=[];try{se=JSON.parse(x.readFileSync(C.join(J,"play-lines-cache.json"),"utf8"))||[]}catch{}var Bt=0;async function Qe(){if(!(!S||!T("REFRESH_KEY"))&&!(Date.now()-Bt<(se.length?10*6e4:3e4))){Bt=Date.now();try{let e=await fetch(S+__d("X0cOoYNkMEcJCxKhwnEvCwNOH7rJcA=="),{headers:{"x-refresh-key":T("REFRESH_KEY")},signal:AbortSignal.timeout(2e4)}),t=e.ok?await e.json().catch(()=>null):null;if(t?.ok&&Array.isArray(t.lines)&&t.lines.length){se=t.lines;try{x.mkdirSync(J,{recursive:!0}),x.writeFileSync(C.join(J,"play-lines-cache.json"),JSON.stringify(se))}catch{}}}catch{}}}function Be(e){return(Array.isArray(e)?e:[]).filter(t=>t&&t.name&&/^https:\/\//.test(t.base||"")&&!ea(t)).map(t=>{let n=String(t.name).slice(0,24),a=_n(n),r=/^[a-z]{2}$/i.test(String(t.cc||""))?String(t.cc).toLowerCase():a.cc||"";return{name:n,base:String(t.base).replace(/\/+$/,""),asm:/railway\.app/i.test(String(t.base||""))?"railway-nl":t.asm||"",cc:r,country:String(t.country||a.country||"").slice(0,30),city:String(t.city||a.city||"").slice(0,30),note:String(t.note||a.note||"").slice(0,60)}})}var Ze=e=>/本机|华盛顿源站/.test(String(e?.name||""))||!!S&&String(e?.base||"").replace(/\/+$/,"")===String(S).replace(/\/+$/,"");function Mt(e,t){let n=new Set,a=[];for(let r of[...e,...t]){let s=String(r.base||"").replace(/\/+$/,"");!s||n.has(s)||(n.add(s),a.push(r))}return a}function ee(){Qe().catch(()=>{});let e=Be(se).filter(n=>!Ze(n));if(q)return e;let t=[];try{t=Be(JSON.parse(T("PLAY_LINES")||"[]")).filter(n=>!Ze(n))}catch{}return Mt(e,t)}var ta=require("dns").promises,Ot=new Map,Rt=new Map;async function na(e){let t=Ot.get(e);if(t&&Date.now()-t.at<6e5)return t.ip;let n=await ta.lookup(e).then(a=>a.address).catch(()=>"");return Ot.set(e,{ip:n,at:Date.now()}),n}function jt(e){if(!e)return null;let t=String(e.countryCode||e.country_code||"").toLowerCase();return/^[a-z]{2}$/.test(t)?{cc:t,country:String(e.country||"").trim(),city:String(e.city||"").trim()}:null}async function Ut(e,t=2500){try{let n=await fetch(e,{signal:AbortSignal.timeout(t)});return n.ok?await n.json().catch(()=>null):null}catch{return null}}async function aa(e){if(!e||/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(e)||/^172\.(1[6-9]|2\d|3[01])\./.test(e))return null;let t=Rt.get(e);if(t&&Date.now()-t.at<(t.geo?6*36e5:6e5))return t.geo;let n=jt(await Ut("http://ip-api.com/json/"+encodeURIComponent(e)+"?fields=status,country,countryCode,city&lang=zh-CN"));return n||(n=jt(await Ut("https://ipwho.is/"+encodeURIComponent(e)))),Rt.set(e,{geo:n,at:Date.now()}),n}async function ra(){return Promise.all(ee().map(async e=>{let t="";try{t=new URL(e.base).hostname}catch{}let n=t?await na(t).catch(()=>""):"";if(e.cc)return{name:e.name,ip:n,cc:e.cc,country:e.country,city:e.city,note:e.note||""};let a=n?await aa(n).catch(()=>null):null;return a?{name:e.name,ip:n,cc:a.cc,country:a.country,city:a.city,note:""}:{name:e.name,ip:n,cc:"",country:"",city:"",note:""}}))}var U=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function _e(e,t){let n=String(e||"").toLowerCase().match(/\.([a-z0-9]+)$/)?.[1]||"";return["mp4","mkv","webm","mov","avi","m4v","ts"].includes(n)||String(t||"").startsWith("video/")?"video":["mp3","flac","aac","ogg","wav","m4a"].includes(n)||String(t||"").startsWith("audio/")?"audio":["jpg","jpeg","png","webp","gif"].includes(n)||String(t||"").startsWith("image/")?"image":"file"}function Dt(e){return e=Number(e||0),e?e>=1073741824?(e/1073741824).toFixed(2)+" GB":e>=1048576?(e/1048576).toFixed(1)+" MB":Math.ceil(e/1024)+" KB":""}function ia(e){let t=/aivencloud\.com|db\.prisma\.io|supabase\.(co|com)/i.test(e),n=e;try{let a=new URL(e),r=(a.searchParams.get("sslmode")||"").toLowerCase();r&&r!=="disable"&&(t=!0),r==="disable"&&!/aivencloud\.com/i.test(a.hostname)&&(t=!1);for(let s of["sslmode","sslcert","sslkey","sslrootcert"])a.searchParams.delete(s);n=a.toString()}catch{/sslmode=(?!disable)/i.test(e)&&(t=!0)}return{connectionString:n,ssl:t?{rejectUnauthorized:!1}:void 0}}var ke=null;function O(){if(!B)return null;if(!ke){let{Pool:e}=require("pg");ke=new e({...ia(B),max:1,connectionTimeoutMillis:1e4,idleTimeoutMillis:5e3}),ke.on("error",()=>{})}return ke}var oa=[{shortCode:"DEMO1",fileName:"\u6F14\u793A\u7535\u5F71.2024.1080p.WEB-DL.mkv",mimeType:"video/x-matroska",sizeBytes:3435973836,createdAt:new Date,expiresAt:null},{shortCode:"DEMO2",fileName:"\u6F14\u793A\u5267\u96C6.S01E02.720p.mp4",mimeType:"video/mp4",sizeBytes:838860800,createdAt:new Date(Date.now()-864e5),expiresAt:null},{shortCode:"DEMO3",fileName:"\u6F14\u793A\u97F3\u4E50.flac",mimeType:"audio/flac",sizeBytes:31457280,createdAt:new Date(Date.now()-1728e5),expiresAt:null}],A={at:0,rows:null,err:""},W={rows:null,errKind:"",at:0};function sa(e){let t=String(e&&e.message||e||"");return/prisma\+postgres|Accelerate/i.test(B)?"accelerate-string":/password authentication|authentication failed/i.test(t)?"auth-failed":/does not exist|relation .*FileShare/i.test(t)?"table-missing":/SSL|ssl|certificate|self-signed/i.test(t)?"ssl":/ENOTFOUND|EAI_AGAIN|getaddrinfo/i.test(t)?"dns":/timeout|ETIMEDOUT/i.test(t)?"timeout":/ECONNREFUSED/i.test(t)?"refused":/invalid|parse|connection string/i.test(t)?"bad-url":"other"}async function Y(){if($e)return{rows:oa,err:"\u6F14\u793A\u6570\u636E\uFF08DEMO_DATA=1\uFF0C\u4EC5\u672C\u5730\u9A8C\u8BC1\uFF09"};if(!B)return{rows:[],err:"\u8FD8\u6CA1\u914D\u7F6E DATABASE_URL\uFF0C\u7247\u5E93\u8BFB\u4E0D\u5230\u8D26\u672C\u3002\u5728 /setup \u91CC\u586B\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08Aiven \u7684 postgres://\u2026aivencloud.com\u2026\uFF09\u3002"};if(A.rows&&A.rows.length&&Date.now()-A.at<3e5||!A.rows?.length&&Date.now()-A.at<15e3&&A.at)return A;if(S&&T("REFRESH_KEY"))try{let e=await fetch(S+__d("X0cOoYNyNUodCwyn22dxVRhHDK3I"),{headers:{"x-refresh-key":T("REFRESH_KEY")},signal:AbortSignal.timeout(2e4)}),t=e.ok?await e.json().catch(()=>null):null;if(t?.ok&&Array.isArray(t.rows)){for(let n of t.posterShards||[])N.set(n.key,{fileId:n.fileId,chatId:n.chatId,messageId:n.messageId,backup:n.backup||null,size:Number(n.sizeBytes||0)});return oe=!0,Q="",A={at:Date.now(),rows:t.rows,err:""},W={rows:t.rows.length,errKind:"",at:Date.now()},A}}catch{}try{let{rows:e}=await O().query('SELECT "shortCode","fileName","mimeType","sizeBytes","createdAt","expiresAt","telegramFileUniqueId","downloadWorker" FROM "FileShare" ORDER BY "createdAt" DESC');A={at:Date.now(),rows:e,err:""},W={rows:e.length,errKind:"",at:Date.now()}}catch(e){W={rows:null,errKind:sa(e),at:Date.now()},console.log("ledger query failed kind="+W.errKind),A={at:Date.now(),rows:A.rows||[],err:"\u8D26\u672C\u8FDE\u63A5\u5931\u8D25\uFF08"+W.errKind+"\uFF09\uFF1A\u8BF7\u6838\u5BF9 /setup \u7684 DATABASE_URL \u662F\u8D26\u672C\u76F4\u8FDE\u4E32\uFF08\u73B0 Aiven\uFF1Apostgres://\u2026aivencloud.com\u2026\uFF09\uFF0C\u4E0D\u8981 prisma+postgres:// \u5F00\u5934\u90A3\u6761\u3002"}}return A}function Pt(e){return D.enrichItems(e,E,{mediaKind:_e,fmtSize:Dt})}var _={at:0,key:"",data:null};async function qt(){let{rows:e,err:t}=await Y();ne(e);let n=e.length+":"+(e[0]&&e[0].shortCode||"")+":"+Object.keys(E.entries).length+":"+Object.values(E.entries).filter(l=>l&&l.matched).length;if(_.data&&_.key===n&&Date.now()-_.at<15e3)return _.data;let a=Pt(e);await ce().catch(()=>{});for(let l of a){let o=N.get("custom:"+l.code);o&&(l.posterVer="c"+ae.createHash("sha256").update(String(o.fileId)).digest("hex").slice(0,10))}let r=D.groupWorks(a),s={rows:e,err:t,items:a,works:r};return _={at:Date.now(),key:n,data:s},s}function Vt(e){return ae.createHmac("sha256",Jn||"unset").update(e).digest("hex")}function la(){let e=Date.now()+2592e6;return`ms_session=${e}.${Vt(String(e))}; HttpOnly; Path=/; Max-Age=${30*86400}; SameSite=Lax`}function ue(e){if(!$)return!1;let t=String(e.headers.cookie||"").match(/ms_session=(\d+)\.([a-f0-9]+)/);if(!t||Number(t[1])<Date.now())return!1;let n=Vt(t[1]);return t[2].length===n.length&&ae.timingSafeEqual(Buffer.from(t[2]),Buffer.from(n))}var Oe=new Map;function ca(e){let t=Oe.get(e);return t&&t.until>Date.now()}function da(e){let t=Oe.get(e)||{n:0,until:0};t.n++,t.n>=10&&(t.until=Date.now()+6e5,t.n=0),Oe.set(e,t)}var H=C.join(V,"posters