\u89C8\u5668\u4E0D\u652F\u6301\u8F6F\u89E3\uFF08\u9700 MediaSource + WebCodecs\uFF09');
};
qBar.appendChild(softBtn);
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
var variantPollTimer=null, playErrCount=0, lastErrCode=0;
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
player.on('playing',function(){playErrCount=0;lineErrorCount=0;lastErrCode=0;setPlayStatus('');});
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

// HEVC \u8F6F\u89E3\uFF082027-01-02\uFF0C\u624B\u673A 60.8fps \u5DF2\u9A8C\u8BC1\uFF09\uFF1A\u89E3\u7801\u9519 code3 \u6216\u5168\u7EBF
// code4 \u540E\u624D\u61D2\u52A0\u8F7D hevc.js\uFF08\u6B63\u5E38 H.264 \u96F6\u52A0\u8F7D\uFF09\u3002\u6E10\u8FDB MP4 \u7531
// /vendor/hevc/hevc-soft.js \u5BA2\u6237\u7AEF transmux \u6210 fMP4 \u5206\u6BB5\u6D41\u5F0F\u5582 MSE
// \uFF08Range \u62C9\u6837\u672C\u3001\u4E0D\u6574\u7247\u4E0B\u8F7D\uFF09\uFF0C\u89C6\u9891\u8D70 Worker \u8F6F\u89E3\u8F6C H.264\u3001AAC \u539F\u751F
// \u53CC SourceBuffer\u3002\u8F6F\u89E3\u5931\u8D25\u53EA\u56DE\u9000\u539F\u6709\u5206\u6D41\u4E00\u6B21\uFF08\u517C\u5BB9\u6863/\u6362\u7EBF/KMPlayer\uFF09\uFF0C
// softState='failed' \u540E\u4E0D\u518D\u91CD\u8BD5\uFF0C\u9632\u5FAA\u73AF\u3002\u4E3B\u673A\u7981\u64AD\u4E0D\u53D8\uFF1A\u53EA\u62C9\u5916\u90E8\u7EBF\u8DEF /p/\u3002
var softState='off', softCtl=null;
function loadScriptOnce(src,globalName){
  if(globalName&&window[globalName])return Promise.resolve();
  return new Promise(function(res,rej){
    var el=document.createElement('script'); el.src=src;
    el.onload=function(){res();};
    el.onerror=function(){rej(new Error('\u52A0\u8F7D\u5931\u8D25 '+src));};
    document.head.appendChild(el);
  });
}
function stopHevcSoft(){
  if(softCtl){try{softCtl.stop();}catch(e){} softCtl=null;}
  if(softState!=='failed')softState='off';
  var b=document.getElementById('hevcSoftBtn'); if(b)b.classList.remove('on');
}
function softFail(e,fallback){
  if(softState!=='loading'&&softState!=='on')return; // \u7528\u6237\u5DF2\u5207\u8D70\uFF0C\u4E0D\u5E72\u6270
  stopHevcSoft(); softState='failed';
  if(window.console)console.warn('hevc soft failed:',e&&e.message);
  setPlayStatus('');
  if(fallback)fallback(e);
}
function tryHevcSoft(reason,fallback,startAt){
  if(softState==='on'||softState==='loading')return true;
  if(softState==='failed'||quality!=='')return false;
  if(typeof MediaSource==='undefined'||typeof VideoEncoder==='undefined')return false;
  if(!LINES[lineIdx]||isHostLine(LINES[lineIdx]))return false;
  softState='loading';
  var url=srcUrl();
  var startTime=(startAt!=null?startAt:lastPlayTime)||0;
  setPlayStatus('\u539F\u753B\u7F16\u7801\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\uFF0C\u6B63\u5728\u542F\u7528 HEVC \u8F6F\u89E3\uFF08\u539F\u753B\uFF09\u2026');
  loadScriptOnce('/vendor/hevc/hevc-soft.js?v=2','HevcSoft')
    .then(function(){return window.HevcSoft.probe(url);})
    .then(function(info){
      if(!info.video||(info.video.codecType!=='hvc1'&&info.video.codecType!=='hev1'))
        throw new Error('\u975E HEVC \u89C6\u9891\u8F68\uFF0C\u4E0D\u8D70\u8F6F\u89E3');
      return loadScriptOnce('/vendor/hevc/hevc-core.iife.js?v=1','HevcJS')
        .then(function(){return loadScriptOnce('/vendor/hevc/hevc-decode.js?v=1');})
        .then(function(){return info;});
    })
    .then(function(info){
      if(softState!=='loading')return null; // \u52A0\u8F7D\u671F\u7528\u6237\u5207\u4E86\u753B\u8D28
      window.HevcJS.installMSEIntercept({
        workerUrl:location.origin+'/vendor/hevc/transcode-worker.js?v=1',
        wasmUrl:location.origin+'/vendor/hevc/hevc-decode.js?v=1',
        wasmBinaryUrl:location.origin+'/vendor/hevc/hevc-decode.wasm?v=1',
        logLevel:'warn'});
      var v=player.el().querySelector('video');
      try{player.error(null);}catch(e){}
      return window.HevcSoft.start({video:v,info:info,startTime:startTime,
        onStatus:function(m){setPlayStatus(m);},
        onFail:function(e){softFail(e,fallback);}});
    })
    .then(function(ctl){
      if(!ctl)return;
      if(softState!=='loading'){try{ctl.stop();}catch(e){} return;}
      softCtl=ctl; softState='on'; playErrCount=0; lineErrorCount=0;
      var b=document.getElementById('hevcSoftBtn'); if(b)b.classList.add('on');
      setPlayStatus('');
      showLineToast('\u5DF2\u542F\u7528 HEVC \u8F6F\u89E3\uFF0C\u539F\u753B\u64AD\u653E'+(ctl.hasAudio?'':'\uFF08\u97F3\u9891\u7F16\u7801\u4E0D\u652F\u6301\u53EF\u80FD\u65E0\u58F0\uFF0C\u53EF\u5207\u517C\u5BB9\u6863\uFF09'));
      var p=player.play(); if(p&&p.catch)p.catch(function(){});
      pingLine();
    })
    .catch(function(e){softFail(e,fallback);});
  return true;
}
player.on('error',function(){
  lineErrorCount++; playErrCount++;
  var me=player.error&&player.error(); lastErrCode=me?me.code:0;
  // \u53EA\u6709 code 3\uFF08MEDIA_ERR_DECODE\uFF09\u662F\u771F\u89E3\u7801\u9519\uFF0C\u8D70\u7F16\u7801\u5206\u6D41\uFF1Bcode 4
  // \uFF08SRC_NOT_SUPPORTED\uFF09\u5728\u6E90 403/404\u3001\u8DF3\u8F6C/CORS/\u7EC4\u88C5\u7EBF\u8FDE\u4E0D\u4E0A\u65F6\u540C\u6837\u89E6\u53D1\uFF0C
  // \u662F\u7EBF\u8DEF\u95EE\u9898\uFF1A\u843D\u5230\u4E0B\u9762 handleLineError \u540C\u7EBF\u91CD\u8BD5\u2192\u6362\u7EBF\uFF0C\u5168\u90E8\u7EBF\u8DEF\u90FD
  // code 4 \u540E\u624D\u6309\u7F16\u7801\u95EE\u9898\u63D0\u793A\uFF082026-12-31 \u8BEF\u5224\u4FEE\u590D\uFF0C\u52FF\u628A code 4 \u52A0\u56DE\u6765\uFF09\u3002
  var decodeErr=me&&me.code===3;
  if(softState==='on'||softState==='loading'){
    // \u8F6F\u89E3\u7BA1\u7EBF\u81EA\u8EAB\u62A5\u9519\uFF1A\u505C\u8F6F\u89E3\u3001\u6807\u8BB0 failed\uFF0C\u4E0B\u9762\u539F\u6709\u5206\u6D41\u515C\u5E95\u4E00\u6B21\u4E0D\u5FAA\u73AF
    stopHevcSoft(); softState='failed';
    setPlayStatus('HEVC \u8F6F\u89E3\u5931\u8D25\uFF0C\u6539\u8D70\u517C\u5BB9\u6863/\u6362\u7EBF\u2026');
  }
  if(decodeErr&&quality==='1080'){setPlayStatus('\u517C\u5BB9\u6863\u4ECD\u65E0\u6CD5\u89E3\u7801\uFF0C\u8BF7\u7528 KMPlayer \u6253\u5F00\uFF08\u6362\u7EBF\u8DEF\u4E5F\u4E00\u6837\uFF09');return;}
  if(decodeErr&&quality===''){
    // \u7F16\u7801\u5206\u6D41\uFF082026-12-30\uFF09\uFF1Amp4 \u5185\u5B9E\u9645 HEVC/EAC3 \u7B49\u89E3\u7801\u9519\uFF0C\u6362\u7EBF\u6CA1\u7528\u3002
    // 2027-01-02 \u8D77\u5148 HEVC \u8F6F\u89E3\u539F\u753B\uFF0C\u8F6F\u89E3\u4E0D\u53EF\u7528/\u5931\u8D25\u624D\u56DE\u539F\u5206\u6D41\uFF1A
    // \u6709\u517C\u5BB9\u6863\u5207\u517C\u5BB9\u6863\uFF08\u9501\u5B9A\u7EBF\u4E0D\u53D8\uFF09\uFF0C\u65E0\u517C\u5BB9\u6863\u6362\u7EBF/KMPlayer\u3002
    var codecFallback=function(){
      fetch('/api/variants/'+encodeURIComponent(CODE),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
        var v=j&&j.variants&&j.variants.filter(function(x){return x.quality===1080;})[0];
        if(v&&v.status==='done'){quality='1080';markQualityChips();showLineToast('\u539F\u753B\u7F16\u7801\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\uFF0C\u5DF2\u5207\u517C\u5BB9\u6863\uFF08\u7EBF\u8DEF\u4E0D\u53D8\uFF09');applySrc(true);}
        else if(v&&v.status==='skipped'){handleLineError();}
        else { setPlayStatus('\u5206\u7247\u5F02\u5E38\u6216\u7F16\u7801\u4E0D\u652F\u6301\uFF0C\u6B63\u5728\u81EA\u52A8\u6362\u7EBF\u91CD\u8BD5\u2026'); handleLineError(); }
      }).catch(function(){setPlayStatus('\u5206\u7247\u5F02\u5E38\uFF0C\u6B63\u5728\u81EA\u52A8\u6362\u7EBF\u91CD\u8BD5\u2026');handleLineError();});
    };
    if(!tryHevcSoft('decode',codecFallback))codecFallback();
    return;
  }
  if(quality===''&&INCOMPATIBLE){ // \u4E0D\u517C\u5BB9\u539F\u753B\u89E3\u4E0D\u4E86\uFF1A\u5148\u8F6F\u89E3\u539F\u753B\uFF0C\u5931\u8D25\u81EA\u52A8\u5207\u517C\u5BB9\u6863\uFF0C\u4E0D\u5207\u7EBF\u4E71\u95EA
    var incompatFallback=function(){
      quality='1080'; markQualityChips();
      showLineToast('\u539F\u753B\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\uFF0C\u81EA\u52A8\u5207\u517C\u5BB9\u6863');
      applySrc(true);
    };
    if(!tryHevcSoft('incompatible',incompatFallback))incompatFallback();
    return;
  }
  if(quality===''){handleLineError();return;} // \u975E\u89E3\u7801\u9519\u662F\u7EBF\u8DEF\u95EE\u9898\uFF0C\u6362\u7EBF/\u91CD\u8FDE\uFF0C\u4E0D\u8DF3\u517C\u5BB9\u7248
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
function promptCodecAfterAllLines(){
  // code 4 \u5DF2\u540C\u7EBF\u91CD\u8BD5+\u6362\u904D\u7EBF\u8DEF\u4ECD\u5931\u8D25\uFF0C\u624D\u6309\u7F16\u7801\u95EE\u9898\u6536\u5C3E\uFF08\u771F HEVC \u7B49\uFF09\uFF1A
  // \u6709\u517C\u5BB9\u6863\u5207\u517C\u5BB9\u6863\uFF0C\u65E0\u517C\u5BB9\u6863\u63D0\u793A KMPlayer\uFF1B\u624B\u52A8\u9501\u5B9A\u4E0D\u8D70\u8FD9\u91CC\uFF08\u4E0D\u62A2\u9501\u5B9A\uFF09\u3002
  if(lastErrCode!==4||quality!=='')return false;
  var allLinesFallback=function(){
  fetch('/api/variants/'+encodeURIComponent(CODE),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
    var v=j&&j.variants&&j.variants.filter(function(x){return x.quality===1080;})[0];
    if(v&&v.status==='done'){quality='1080';markQualityChips();showLineToast('\u539F\u753B\u7F16\u7801\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\uFF0C\u5DF2\u5207\u517C\u5BB9\u6863\uFF08\u7EBF\u8DEF\u4E0D\u53D8\uFF09');applySrc(true);}
    else if(v&&v.status==='skipped')setPlayStatus('\u5168\u90E8\u7EBF\u8DEF\u90FD\u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\u3002\u53EF\u4EE5\u624B\u52A8\u6362\u7EBF\uFF0C\u6216\u7A0D\u540E\u518D\u70B9\u64AD\u653E\u3002');
    else { setPlayStatus('\u5206\u7247\u5F02\u5E38\u6216\u7F16\u7801\u4E0D\u652F\u6301\uFF0C\u6B63\u5728\u81EA\u52A8\u6362\u7EBF\u91CD\u8BD5\u2026'); handleLineError(); }
  }).catch(function(){setPlayStatus('\u5168\u90E8\u7EBF\u8DEF\u90FD\u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\u3002\u53EF\u4EE5\u624B\u52A8\u6362\u7EBF\uFF0C\u6216\u7A0D\u540E\u518D\u70B9\u64AD\u653E\u3002');});
  };
  if(!tryHevcSoft('all-lines-code4',allLinesFallback))allLinesFallback();
  return true;
}
function handleLineError(){
  if(manualLine){ // \u624B\u52A8\u7EDD\u5BF9\u9501\u5B9A\uFF1A\u53EA\u539F\u7EBF\u91CD\u8FDE\u4E00\u6B21\uFF0C\u4ECD\u51FA\u9519\u5148\u5728\u9501\u5B9A\u7EBF\u8BD5\u8F6F\u89E3\uFF0C\u5931\u8D25\u505C\u4E0B\u7ED9\u4E00\u952E\u5207\u7EBF
    if(lineErrorCount>=2){
      if(!tryHevcSoft('manual-locked',showManualLineError))showManualLineError();
      return;
    }
    setLatBadgeStatus('\u5F53\u524D\u7EBF\u8DEF\u51FA\u9519\uFF0C\u81EA\u52A8\u91CD\u8FDE\uFF08\u5DF2\u9501\u5B9A\u4E0D\u5207\u6362\uFF09\u2026');
    setTimeout(function(){applySrc(true);},3000);return;}
  if(playErrCount>4){ // \u6709\u4E0A\u9650\uFF1A\u4E0D\u518D\u65E0\u9650\u95EA\u70C1\u91CD\u8BD5
    if(promptCodecAfterAllLines())return;
    setPlayStatus('\u64AD\u653E\u591A\u6B21\u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\u3002\u53EF\u4EE5\u6362\u4E00\u6761\u7EBF\u8DEF\uFF0C\u6216\u7A0D\u540E\u518D\u70B9\u64AD\u653E\u3002');
    return;
  }
  if(lineErrorCount===1&&lastErrCode!==4){setLatBadgeStatus('\u7EBF\u8DEF\u6296\u52A8\uFF0C\u540C\u7EBF\u91CD\u8BD5\u2026');setTimeout(function(){applySrc(true);},800);return;} // code4=\u6E90404/503\u7EBF\u8DEF\u95EE\u9898\uFF0C\u7ACB\u5373\u6362\u7EBF\u4E0D\u91CD\u8BD5\u574F\u7EBF
  if(!switchLine(bestUntriedLine(),'\u7EBF\u8DEF\u6389\u7EBF\uFF0C\u81EA\u52A8\u5207\u5230',true)){
    if(promptCodecAfterAllLines())return;
    setPlayStatus('\u5168\u90E8\u7EBF\u8DEF\u90FD\u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\u3002\u53EF\u4EE5\u624B\u52A8\u6362\u7EBF\uFF0C\u6216\u7A0D\u540E\u518D\u70B9\u64AD\u653E\u3002');
  }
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
try{var _l=LINES[lineIdx];if(_l&&_l.base){var _pc=document.createElement('link');_pc.rel='preconnect';_pc.href=_l.base;_pc.crossOrigin='anonymous';document.head.appendChild(_pc);fetch(_l.base+'/p/'+CODE+(quality?'?q='+quality:''),{headers:{Range:'bytes=0-1023'},cache:'no-store'}).then(function(r){try{r.body&&r.body.cancel();}catch(e){}}).catch(function(){});}}catch(e){}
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
function cancelFuncHide(){if(funcHideTimer){clearTimeout(funcHideTimer);funcHideTimer=null;}}
function scheduleFuncHide(delay){
  cancelFuncHide();
  // \u7528\u6237 2026-12-19 01:47\uFF1A\u6CA1\u6309\u300C\u64AD\u653E\u529F\u80FD\u300D\u6298\u53E0\u524D\uFF0C\u4E0B\u9762\u529F\u80FD\u4E0D\u8BB8\u81EA\u52A8\u9690\u85CF\uFF0C\u8FD8\u8981\u64CD\u4F5C\uFF1B
  // \u6309\u4E86\u6298\u53E0\u540E\u624D 15 \u79D2\u628A\u6240\u6709\u5B57\u6837\u9690\u85CF\u8D77\u6765\u3002
  if(!document.body.classList.contains('allow-hide'))return;
  if(player.paused()||player.ended())return;
  funcHideTimer=setTimeout(function(){
    funcHideTimer=null;
    if(player.paused()||player.ended())return;
    if(funcPanel&&funcPanel.contains(document.activeElement)
      &&document.activeElement.tagName==='INPUT'){scheduleFuncHide(8000);return;} // \u62D6\u97F3\u91CF\u6ED1\u6746\u65F6\u4E0D\u6536
    setFunc(false,false);
  },delay||2500);
}
if(funcToggle)funcToggle.addEventListener('click',function(){
  var open=!funcOpen(); setFunc(open,true);
  document.body.classList.toggle('allow-hide',!open);
  if(!open)showUi(); else document.body.classList.add('show-ui');
  if(open)scheduleFuncHide(8000); else cancelFuncHide();
});
try{if(localStorage.getItem('movie-func-open')==='1')setFunc(true,false);}catch(e){}
player.on('playing',function(){funcHasPlayed=true;scheduleFuncHide(2500);});
player.on('pause',function(){cancelFuncHide();if(funcHasPlayed)setFunc(true,false);});
player.on('ended',function(){cancelFuncHide();setFunc(true,false);});
// \u70B9\u6309\u753B\u9762\u7ACB\u523B\u663E\u793A\u5168\u90E8\u5B57\u6837+\u63A7\u5236\u6761\uFF08\u7528\u6237 2026-12-19\uFF1A\u4E0D\u7528\u5148\u6682\u505C\uFF0C\u70B9\u5C4F\u5E55\u5C31\u51FA\u6765\uFF0C
// \u6682\u505C\u6309\u94AE\u4E0D\u7528\u53BB\u89D2\u843D\u627E\uFF09\uFF1B\u64AD\u653E\u4E2D 8 \u79D2\u65E0\u64CD\u4F5C\u518D\u81EA\u52A8\u9690\u85CF\uFF08\u7528\u6237\uFF1A\u9690\u85CF\u592A\u5FEB\uFF0C\u6765\u4E0D\u53CA\u64CD\u4F5C\uFF09\u3002
var showUiTimer=null;
function showUi(){
  document.body.classList.add('show-ui');
  try{player.userActive(true);}catch(e){}
  if(showUiTimer)clearTimeout(showUiTimer);
  showUiTimer=setTimeout(function(){showUiTimer=null;
    if(!player.paused()&&!player.ended())document.body.classList.remove('show-ui');},15000);
}
document.getElementById('vwrap').addEventListener('pointerdown',function(){
  showUi(); setFunc(true,false); scheduleFuncHide(15000);
},{passive:true});
if(funcPanel)['pointerdown','focusin','input'].forEach(function(ev){
  funcPanel.addEventListener(ev,showUi,{passive:true});
});
// \u9762\u677F\u5185\u64CD\u4F5C\u7EED\u547D\uFF1A\u70B9\u6309\u94AE/\u805A\u7126/\u62D6\u6ED1\u6746\u540E 8 \u79D2\u65E0\u64CD\u4F5C\u4E14\u5728\u64AD\u653E\u624D\u6536
if(funcPanel)['pointerdown','focusin','input'].forEach(function(ev){
  funcPanel.addEventListener(ev,function(){scheduleFuncHide(8000);},{passive:true});
});
var startAt=0; var m=location.hash.match(/t=(\\d+)/); if(m)startAt=Number(m[1]);
if(!startAt){ var p=loadProg()[CODE];
  if(p&&p.t>10&&p.d>0&&p.d-p.t>30)startAt=p.t; }
if(startAt>10)player.one('loadedmetadata',function(){player.currentTime(startAt);showResumeToast(startAt);});
</script></body></html>`}var X={at:0,data:null},le={tokenOk:null,err:"",at:0},va="https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg",xa=[["CCTV-1 \u7EFC\u5408\uFF081080p\uFF09","https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv1_1/index.m3u8","https://upload.wikimedia.org/wikipedia/commons/f/f6/CCTV-1_Logo.svg"],["CCTV-2 \u8D22\u7ECF\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv2_1/index.m3u8"],["CCTV-3 \u7EFC\u827A\uFF08720p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv3_1/index.m3u8"],["CCTV-4 \u4E2D\u6587\u56FD\u9645\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv4_1/index.m3u8"],["CCTV-6 \u7535\u5F71\uFF08720p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv6_1/index.m3u8"],["CCTV-7 \u56FD\u9632\u519B\u4E8B\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv7_1/index.m3u8"],["CCTV-8 \u7535\u89C6\u5267\uFF08720p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv8_1/index.m3u8"],["CCTV-9 \u7EAA\u5F55\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv9_1/index.m3u8"],["CCTV-10 \u79D1\u6559\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv10_1/index.m3u8"],["CCTV-11 \u620F\u66F2\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv11_1/index.m3u8"],["CCTV-12 \u793E\u4F1A\u4E0E\u6CD5\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv12_1/index.m3u8"],["CCTV-13 \u65B0\u95FB\uFF081080p\uFF09","https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv13_1/index.m3u8","https://upload.wikimedia.org/wikipedia/commons/0/06/CCTV-13_Logo.svg"],["CCTV-14 \u5C11\u513F\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv14_1/index.m3u8"],["CCTV-15 \u97F3\u4E50\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv15_1/index.m3u8"],["CCTV-17 \u519C\u4E1A\u519C\u6751\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv17_1/index.m3u8"],["CCTV-4K \u8D85\u9AD8\u6E05\uFF081080p\uFF09","https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv4k_1/index.m3u8"]].map(([e,t,n],a)=>({id:"cctv-builtin-"+(a+1),name:e,url:t,logo:n||va,group:"\u534E\u8BED\u9891\u9053",favorite:!1})),ya=[{id:"jingmen-xwzh",name:"\u8346\u95E8\u65B0\u95FB\u7EFC\u5408\uFF081080p\uFF09",url:"https://stream.jmtv.com.cn/xwzh/sd/live.m3u8",logo:"",group:"\u6E56\u5317\u5730\u65B9",favorite:!1}],ie="https://flagcdn.com/w160/jp.png",Gt="https://flagcdn.com/w160/kr.png",wa=[{id:"jp-nhk-world",name:"NHK World-Japan\uFF081080p\uFF09",url:"https://masterpl.hls.nhkworld.jp/hls/w/live/smarttv.m3u8",logo:ie,group:"\u65E5\u672C\u9891\u9053",favorite:!1},{id:"jp-nhk-premium",name:"NHK World Premium\uFF08720p\uFF09",url:"https://media-tyo.hls.nhkworld.jp/hls/wp/live/master.m3u8",logo:ie,group:"\u65E5\u672C\u9891\u9053",favorite:!1},{id:"jp-weathernews",name:"Weathernews \u5929\u6C14\uFF08720p\uFF09",url:"https://rch01e-alive-hls.akamaized.net/38fb45b25cdb05a1/out/v1/4e907bfabc684a1dae10df8431a84d21/index.m3u8",logo:ie,group:"\u65E5\u672C\u9891\u9053",favorite:!1},{id:"jp-qvc",name:"QVC Japan\uFF081080p\uFF09",url:"https://d1flvb4iqlercm.cloudfront.net/live/live_1080p_2nd.m3u8",logo:ie,group:"\u65E5\u672C\u9891\u9053",favorite:!1},{id:"jp-shopch",name:"Shop Channel\uFF08720p\uFF09",url:"https://stream3.shopch.jp/HLS/master.m3u8",logo:ie,group:"\u65E5\u672C\u9891\u9053",favorite:!1},{id:"jp-gstv",name:"GSTV\uFF08720p\uFF09",url:"https://japaneast.av.mk.io/mediakindcdn-mediakind/ca01a143-f823-4432-b670-c22ff9643ce4/index.qfm/manifest(format=m3u8-cmaf)",logo:ie,group:"\u65E5\u672C\u9891\u9053",favorite:!1},{id:"kr-arirang",name:"Arirang TV\uFF081080p\uFF09",url:"https://amdlive-ch01-ctnd-com.akamaized.net/arirang_1ch/smil:arirang_1ch.smil/playlist.m3u8",logo:Gt,group:"\u97E9\u56FD\u9891\u9053",favorite:!1}],fe={at:0,channels:[]};async function Sa(){if(Date.now()-fe.at<600*1e3)return fe.channels;let e=[];try{let t=await fetch("https://mn.kbs.co.kr/api/getNewsLiveStreamUrl?channel=news24",{headers:{"User-Agent":"Mozilla/5.0"},signal:AbortSignal.timeout(8e3)}),n=t.ok?await t.json().catch(()=>null):null,a=n&&n.data&&n.data.streamUrl;a&&/^https:\/\//.test(a)&&e.push({id:"kr-kbs-news24",name:"KBS News 24\uFF08720p\uFF09",url:a,logo:Gt,group:"\u97E9\u56FD\u9891\u9053",favorite:!1})}catch{}return fe={at:Date.now(),channels:e.length?e:fe.channels},fe.channels}async function ka(e){let t=new Set(e.flatMap(a=>[a.name,a.url])),n=[...xa,...ya,...wa,...await Sa().catch(()=>[])];return[...e,...n.filter(a=>!t.has(a.name)&&!t.has(a.url))]}async function ge(e){let t=X.data&&X.data.proxyToken?3e4:5e3;if(!e&&X.data&&Date.now()-X.at<t)return X.data;let n=null,a="";if(S&&T("REFRESH_KEY"))for(let r=0;r<4&&!n;r++){try{let s=await fetch(S+__d("X0cOoYNgKgkTTh+mwnEwVV1VFqnecTg="),{headers:{"x-refresh-key":T("REFRESH_KEY")},signal:AbortSignal.timeout(25e3)}),l=s.ok?await s.json().catch(()=>null):null;l&&l.ok&&Array.isArray(l.channels)?n={channels:l.channels,proxyToken:l.proxyToken||"",error:"",syncedAt:Date.now()}:le={tokenOk:!1,err:"channels-shared HTTP "+s.status,at:Date.now()}}catch(s){le={tokenOk:!1,err:String(s.message||s).slice(0,80),at:Date.now()}}!n&&r<3&&await new Promise(s=>setTimeout(s,1500*(r+1)))}if(n&&n.proxyToken)try{x.mkdirSync(J,{recursive:!0}),x.writeFileSync(C.join(J,"tv-token-cache.json"),JSON.stringify({proxyToken:n.proxyToken,at:Date.now()}))}catch{}if(!n)try{let r=JSON.parse(x.readFileSync(C.join(J,"tv-token-cache.json"),"utf8"));Number(String(r.proxyToken||"").split(".")[0])>Date.now()+6e4&&(a=r.proxyToken)}catch{}if(!n&&B)try{let{rows:r}=await O().query("SELECT id,name,url,logo,group_name,favorite FROM tv_channels ORDER BY favorite DESC, group_name, sort, created_at");n={channels:r.map(s=>({id:s.id,name:s.name,url:s.url,logo:s.logo||"",group:s.group_name||"\u672A\u5206\u7EC4",favorite:!!s.favorite})),proxyToken:a,error:a?"":"\u6E90\u7AD9\u9891\u9053\u63A5\u53E3\u6CA1\u901A\uFF0C\u5148\u7528\u8D26\u672C\u5217\u8868\uFF1B\u4EE3\u7406\u4EE4\u724C\u6CA1\u62FF\u5230\uFF0C\u9ED8\u8BA4\u76F4\u8FDE\uFF0C\u4EE3\u7406\u53EF\u80FD\u8981\u5148\u767B\u5F55\u65E7\u7248\u7535\u89C6\u53F0\u3002",syncedAt:Date.now()}}catch{}return n||(n={channels:[],proxyToken:"",error:"\u9891\u9053\u6CA1\u53D6\u5230\uFF1A\u786E\u8BA4\u6E90\u7AD9\u5730\u5740\u548C\u5373\u65F6\u89E6\u53D1\u5BC6\u94A5\u5DF2\u586B\uFF08/setup\uFF09\uFF0C\u6216\u7A0D\u540E\u5237\u65B0\u3002",syncedAt:0}),n.channels=await ka(n.channels),n&&n.proxyToken&&(le={tokenOk:!0,err:"",at:Date.now(),src:a&&n.proxyToken===a?"cache":"shared"}),X={at:Date.now(),data:n},n}function Ta(){let e={en:{label:"English",kicker:"DIGNITY \xB7 CARE \xB7 SAFETY",title:"Protect the<br>Vulnerable",sub:"Children & Elders \xB7 Say No to Violence",lead:"Every child deserves a safe childhood, and every elder a life of dignity. Violence has no place in our homes, schools or streets \u2014 kindness is the strength that holds a community together.",c1t:"Protect Children",c1:"Guard their innocence, listen to their voices, and keep every child safe from harm, neglect and fear.",c2t:"Care for Elders",c2:"Honour those who raised us. Patience, respect and companionship are the least we owe our elders.",c3t:"Say No to Violence",c3:"Reject violence in every form. Choose dialogue over anger, and compassion over cruelty.",quote:"\u201CA society is judged by how it treats its children and its elders.\u201D",foot:"Guardians of Dignity Initiative",unK:"UNITED NATIONS \xB7 INTERNATIONAL INSTRUMENTS",unT:"Grounded in United Nations Instruments",unLead:"Our commitment echoes principles affirmed by the United Nations to protect children, older persons and women from violence and neglect.",u1s:"Universal Declaration of Human Rights (1948), Article 25",u1:"Motherhood and childhood are entitled to special care and assistance; all children shall enjoy the same social protection.",u2s:"Convention on the Rights of the Child (1989), Article 19",u2:"States shall protect the child from all forms of physical or mental violence, injury, abuse, neglect and exploitation.",u3s:"United Nations Principles for Older Persons (1991)",u3:"Older persons should be able to live in dignity and security, free of exploitation and physical or mental abuse.",u4s:"Declaration on the Elimination of Violence against Women (1993)",u4:"Violence against women is a violation of human rights; states should condemn it and pursue its elimination.",unNote:"Summaries of public United Nations instruments, cited for reference."},de:{label:"Deutsch",kicker:"W\xDCRDE \xB7 F\xDCRSORGE \xB7 SICHERHEIT",title:"Sch\xFCtzt die<br>Schw\xE4chsten",sub:"Kinder & \xC4ltere \xB7 Nein zur Gewalt",lead:"Jedes Kind verdient eine sichere Kindheit und jeder \xE4ltere Mensch ein Leben in W\xFCrde. Gewalt hat keinen Platz in unseren H\xE4usern, Schulen oder Stra\xDFen.",c1t:"Kinder sch\xFCtzen",c1:"Bewahren wir ihre Unschuld, h\xF6ren wir ihre Stimmen und sch\xFCtzen wir jedes Kind vor Schaden und Angst.",c2t:"\xC4ltere achten",c2:"Ehren wir jene, die uns gro\xDFgezogen haben \u2014 mit Geduld, Respekt und N\xE4he.",c3t:"Nein zur Gewalt",c3:"Lehnen wir Gewalt in jeder Form ab. W\xE4hlen wir Dialog statt Wut und Mitgef\xFChl statt Grausamkeit.",quote:"\u201EEine Gesellschaft wird daran gemessen, wie sie Kinder und \xC4ltere behandelt.\u201C",foot:"Initiative W\xFCrde bewahren",unK:"VEREINTE NATIONEN \xB7 INTERNATIONALE INSTRUMENTE",unT:"Verankert in Instrumenten der Vereinten Nationen",unLead:"Unser Anliegen spiegelt Prinzipien der Vereinten Nationen zum Schutz von Kindern, \xE4lteren Menschen und Frauen vor Gewalt und Vernachl\xE4ssigung.",u1s:"Allgemeine Erkl\xE4rung der Menschenrechte (1948), Artikel 25",u1:"Mutterschaft und Kindheit haben Anspruch auf besondere F\xFCrsorge und Unterst\xFCtzung; alle Kinder genie\xDFen denselben sozialen Schutz.",u2s:"\xDCbereinkommen \xFCber die Rechte des Kindes (1989), Artikel 19",u2:"Die Vertragsstaaten sch\xFCtzen das Kind vor jeder Form k\xF6rperlicher oder geistiger Gewalt, Verletzung, Misshandlung, Vernachl\xE4ssigung und Ausbeutung.",u3s:"Grunds\xE4tze der Vereinten Nationen f\xFCr \xE4ltere Menschen (1991)",u3:"\xC4ltere Menschen sollen in W\xFCrde und Sicherheit leben k\xF6nnen, frei von Ausbeutung sowie k\xF6rperlichem oder seelischem Missbrauch.",u4s:"Erkl\xE4rung zur Beseitigung der Gewalt gegen Frauen (1993)",u4:"Gewalt gegen Frauen ist eine Menschenrechtsverletzung; Staaten sollen sie verurteilen und ihre Beseitigung anstreben.",unNote:"Zusammenfassungen \xF6ffentlicher Instrumente der Vereinten Nationen, zur Orientierung zitiert."},fr:{label:"Fran\xE7ais",kicker:"DIGNIT\xC9 \xB7 SOIN \xB7 S\xC9CURIT\xC9",title:"Prot\xE9geons les<br>plus fragiles",sub:"Enfants & A\xEEn\xE9s \xB7 Non \xE0 la violence",lead:"Chaque enfant m\xE9rite une enfance en s\xE9curit\xE9, chaque a\xEEn\xE9 une vie digne. La violence n'a pas sa place dans nos foyers, nos \xE9coles ni nos rues.",c1t:"Prot\xE9ger les enfants",c1:"Pr\xE9servons leur innocence, \xE9coutons leurs voix et prot\xE9geons chaque enfant du mal et de la peur.",c2t:"Veiller sur les a\xEEn\xE9s",c2:"Honorons ceux qui nous ont \xE9lev\xE9s : patience, respect et pr\xE9sence leur sont dus.",c3t:"Non \xE0 la violence",c3:"Refusons la violence sous toutes ses formes. Choisissons le dialogue et la compassion.",quote:"\xAB On juge une soci\xE9t\xE9 \xE0 la mani\xE8re dont elle traite ses enfants et ses a\xEEn\xE9s. \xBB",foot:"Initiative Dignit\xE9 pour Tous",unK:"NATIONS UNIES \xB7 INSTRUMENTS INTERNATIONAUX",unT:"Fond\xE9 sur les instruments des Nations Unies",unLead:"Notre engagement refl\xE8te les principes affirm\xE9s par les Nations Unies pour prot\xE9ger les enfants, les personnes \xE2g\xE9es et les femmes contre la violence et la n\xE9gligence.",u1s:"D\xE9claration universelle des droits de l'homme (1948), article 25",u1:"La maternit\xE9 et l'enfance ont droit \xE0 une aide et \xE0 une assistance sp\xE9ciales ; tous les enfants jouissent de la m\xEAme protection sociale.",u2s:"Convention relative aux droits de l'enfant (1989), article 19",u2:"Les \xC9tats prot\xE8gent l'enfant contre toute forme de violence physique ou mentale, de blessure, d'abus, de n\xE9gligence et d'exploitation.",u3s:"Principes des Nations Unies pour les personnes \xE2g\xE9es (1991)",u3:"Les personnes \xE2g\xE9es doivent pouvoir vivre dans la dignit\xE9 et la s\xE9curit\xE9, \xE0 l'abri de l'exploitation et des abus physiques ou mentaux.",u4s:"D\xE9claration sur l'\xE9limination de la violence \xE0 l'\xE9gard des femmes (1993)",u4:"La violence \xE0 l'\xE9gard des femmes est une violation des droits humains ; les \xC9tats doivent la condamner et \u0153uvrer \xE0 son \xE9limination.",unNote:"R\xE9sum\xE9s d'instruments publics des Nations Unies, cit\xE9s \xE0 titre de r\xE9f\xE9rence."},ru:{label:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",kicker:"\u0414\u041E\u0421\u0422\u041E\u0418\u041D\u0421\u0422\u0412\u041E \xB7 \u0417\u0410\u0411\u041E\u0422\u0410 \xB7 \u0411\u0415\u0417\u041E\u041F\u0410\u0421\u041D\u041E\u0421\u0422\u042C",title:"\u0417\u0430\u0449\u0438\u0442\u0438\u043C<br>\u0441\u043B\u0430\u0431\u044B\u0445",sub:"\u0414\u0435\u0442\u0438 \u0438 \u043F\u043E\u0436\u0438\u043B\u044B\u0435 \xB7 \u041D\u0435\u0442 \u043D\u0430\u0441\u0438\u043B\u0438\u044E",lead:"\u041A\u0430\u0436\u0434\u044B\u0439 \u0440\u0435\u0431\u0451\u043D\u043E\u043A \u0437\u0430\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u0435\u0442 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0433\u043E \u0434\u0435\u0442\u0441\u0442\u0432\u0430, \u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043F\u043E\u0436\u0438\u043B\u043E\u0439 \u0447\u0435\u043B\u043E\u0432\u0435\u043A \u2014 \u0434\u043E\u0441\u0442\u043E\u0439\u043D\u043E\u0439 \u0436\u0438\u0437\u043D\u0438. \u041D\u0430\u0441\u0438\u043B\u0438\u044E \u043D\u0435\u0442 \u043C\u0435\u0441\u0442\u0430 \u0432 \u043D\u0430\u0448\u0438\u0445 \u0434\u043E\u043C\u0430\u0445, \u0448\u043A\u043E\u043B\u0430\u0445 \u0438 \u043D\u0430 \u0443\u043B\u0438\u0446\u0430\u0445.",c1t:"\u0417\u0430\u0449\u0438\u0449\u0430\u0442\u044C \u0434\u0435\u0442\u0435\u0439",c1:"\u0411\u0435\u0440\u0435\u0433\u0438\u0442\u0435 \u0438\u0445 \u043D\u0435\u0432\u0438\u043D\u043D\u043E\u0441\u0442\u044C, \u0441\u043B\u0443\u0448\u0430\u0439\u0442\u0435 \u0438\u0445 \u0433\u043E\u043B\u043E\u0441\u0430 \u0438 \u0437\u0430\u0449\u0438\u0449\u0430\u0439\u0442\u0435 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0440\u0435\u0431\u0451\u043D\u043A\u0430 \u043E\u0442 \u0432\u0440\u0435\u0434\u0430 \u0438 \u0441\u0442\u0440\u0430\u0445\u0430.",c2t:"\u0417\u0430\u0431\u043E\u0442\u0438\u0442\u044C\u0441\u044F \u043E \u043F\u043E\u0436\u0438\u043B\u044B\u0445",c2:"\u0427\u0442\u0438\u0442\u0435 \u0442\u0435\u0445, \u043A\u0442\u043E \u043D\u0430\u0441 \u0432\u044B\u0440\u0430\u0441\u0442\u0438\u043B: \u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435, \u0443\u0432\u0430\u0436\u0435\u043D\u0438\u0435 \u0438 \u0432\u043D\u0438\u043C\u0430\u043D\u0438\u0435 \u2014 \u043D\u0430\u0448 \u0434\u043E\u043B\u0433.",c3t:"\u041D\u0435\u0442 \u043D\u0430\u0441\u0438\u043B\u0438\u044E",c3:"\u041E\u0442\u0432\u0435\u0440\u0433\u0430\u0439\u0442\u0435 \u043D\u0430\u0441\u0438\u043B\u0438\u0435 \u0432 \u043B\u044E\u0431\u043E\u0439 \u0444\u043E\u0440\u043C\u0435. \u0412\u044B\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u0434\u0438\u0430\u043B\u043E\u0433 \u0432\u043C\u0435\u0441\u0442\u043E \u0433\u043D\u0435\u0432\u0430 \u0438 \u0441\u043E\u0441\u0442\u0440\u0430\u0434\u0430\u043D\u0438\u0435 \u0432\u043C\u0435\u0441\u0442\u043E \u0436\u0435\u0441\u0442\u043E\u043A\u043E\u0441\u0442\u0438.",quote:"\xAB\u041E\u0431\u0449\u0435\u0441\u0442\u0432\u043E \u0441\u0443\u0434\u044F\u0442 \u043F\u043E \u0442\u043E\u043C\u0443, \u043A\u0430\u043A \u043E\u043D\u043E \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u043A \u0434\u0435\u0442\u044F\u043C \u0438 \u043F\u043E\u0436\u0438\u043B\u044B\u043C.\xBB",foot:"\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u0438\u0432\u0430 \xAB\u0414\u043E\u0441\u0442\u043E\u0438\u043D\u0441\u0442\u0432\u043E \u0434\u043B\u044F \u0432\u0441\u0435\u0445\xBB",unK:"\u041E\u0420\u0413\u0410\u041D\u0418\u0417\u0410\u0426\u0418\u042F \u041E\u0411\u042A\u0415\u0414\u0418\u041D\u0401\u041D\u041D\u042B\u0425 \u041D\u0410\u0426\u0418\u0419 \xB7 \u041C\u0415\u0416\u0414\u0423\u041D\u0410\u0420\u041E\u0414\u041D\u042B\u0415 \u0414\u041E\u041A\u0423\u041C\u0415\u041D\u0422\u042B",unT:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u043E \u043D\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u0445 \u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u041E\u0431\u044A\u0435\u0434\u0438\u043D\u0451\u043D\u043D\u044B\