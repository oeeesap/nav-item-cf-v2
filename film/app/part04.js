535\u89C6\u53F0\u540C\u6B65\uFF09">'+(c.favorite?'\u2605':'\u2606')+'</span></button>';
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
var EXT_PLAYERS={kmp:{label:'KMP',name:'KMPlayer',pkg:'com.kmplayer'},vlc:{label:'VLC',name:'VLC',pkg:'org.videolan.vlc'},mx:{label:'MX',name:'MX Player',pkg:'com.mxtech.videoplayer.ad',pkg2:'com.mxtech.videoplayer.pro'},system:{label:'\u5916\u25B6',name:'\u7CFB\u7EDF\u64AD\u653E\u5668',pkg:''}};
function extChoice(){try{var v=localStorage.getItem('tvExtPlayer');return EXT_PLAYERS[v]?v:'kmp';}catch(e){return 'kmp';}}
function extPlayer(){return EXT_PLAYERS[extChoice()];}
function refreshExtButtons(){
  if(typeof EXT_PLAYERS==='undefined'||!EXT_PLAYERS)return; // renderChannels \u9996\u8DD1\u5728 EXT_PLAYERS \u8D4B\u503C\u524D\uFF0C\u51FD\u6570\u58F0\u660E\u63D0\u5347\u4F1A\u5148\u88AB\u8C03\u7528\uFF0C\u629B\u9519\u4F1A\u4E2D\u65AD\u6574\u6BB5\u811A\u672C\u81F4\u70B9\u53F0\u65E0\u53CD\u5E94\uFF082026-12-25\uFF09
  document.querySelectorAll('[data-extplayer]').forEach(function(b){var on=b.dataset.extplayer===extChoice();b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
    // \u771F\u94FE\u63A5 intent\uFF082026-12-25\uFF09\uFF1ATelegram \u5185\u7F6E\u6D4F\u89C8\u5668\u62E6 JS location \u8DF3 intent \u53EA\u5269\u590D\u5236\u515C\u5E95\uFF1B
    // \u9884\u5148\u628A intent \u5199\u8FDB href\uFF0C\u7528\u6237\u70B9 <a> \u76F4\u63A5\u5524\u9192\u64AD\u653E\u5668\uFF0C\u590D\u5236\u53EA\u4F5C\u5931\u8D25\u515C\u5E95
    var pp=EXT_PLAYERS[b.dataset.extplayer];
    b.href=(current&&pp&&/android/i.test(navigator.userAgent))?extIntentUrl(current,pp.pkg):'#';});
  var bb=$('extBrowser'); if(bb&&/android/i.test(navigator.userAgent))bb.href='intent://'+location.host+location.pathname+location.search+'#Intent;scheme='+location.protocol.replace(':','')+';action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.android.chrome;end';
}
function extIntentUrl(c,pkg){
  var u=String(c.url||'');
  var m=u.match(/^(https?):\\/\\/(.+)$/i);
  if(!m)return u;
  var rest=m[2].replace(/;/g,'%3B').replace(/#/g,'%23').replace(/ /g,'%20');
  return 'intent://'+rest+'#Intent;scheme='+m[1].toLowerCase()
    +';action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;type=application/x-mpegURL'
    +(pkg?';package='+pkg:'')
    +';S.title='+encodeURIComponent(c.name||'\u7535\u89C6\u76F4\u64AD')+';end'; // \u4E0D\u5E26 browser_fallback_url\uFF1ATelegram\u5185\u7F6E\u6D4F\u89C8\u5668\u4F1A\u628A fallback \u5F53\u9875\u5185\u8DF3\u8F6C\u91CD\u8F7D\u672C\u9875\uFF0C\u5524\u9192\u88AB\u541E\u53EA\u5269\u590D\u5236\uFF082026-12-25\u5B9E\u6D4B\uFF09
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
var extLeft=false;
addEventListener('pagehide',function(){extLeft=true;});
document.addEventListener('visibilitychange',function(){if(document.hidden)extLeft=true;});
function armExtFallback(c){
  extLeft=false;
  setTimeout(function(){
    if(extLeft||document.hidden)return;
    // Telegram\u7B49\u5185\u7F6E\u6D4F\u89C8\u5668\u62E6 intent://\uFF0CJS\u518D\u8DF3\u4E5F\u4E00\u6837\u62E6\uFF1B\u4E0D\u81EA\u52A8\u590D\u5236\uFF08\u7528\u62372026-12-25\uFF1A\u53EA\u663E\u793A\u590D\u5236\u6CA1\u5173\u8054\uFF09\uFF0C
    // \u5F15\u5BFC\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00\u672C\u9875\uFF0C\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u91CC\u70B9\u64AD\u653E\u5668\u5373\u53EF\u76F4\u63A5\u5524\u9192
    showLineToast('\u5185\u7F6E\u6D4F\u89C8\u5668\u62E6\u4E86\u5524\u9192\uFF1A\u70B9\u300C\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00\u300D\uFF0C\u5728\u6D4F\u89C8\u5668\u91CC\u518D\u70B9\u64AD\u653E\u5668');
    var bb=$('extBrowser'); if(bb){bb.classList.add('on');}
  },2500);
}
function openExternal(c){
  if(!c||!c.url)return;
  current=c;
  var cb=$('extCopy'); if(cb)cb.disabled=false;
  if(/android/i.test(navigator.userAgent)){
    showLineToast('\u6B63\u5728\u6253\u5F00 '+extPlayer().name+'\uFF1A'+c.name);
    armExtFallback(c);
    window.location.href=extIntentUrl(c,extPlayer().pkg);
  }else{
    copySource(c);
  }
}
document.querySelectorAll('[data-extplayer]').forEach(function(b){b.onclick=function(ev){try{localStorage.setItem('tvExtPlayer',b.dataset.extplayer);}catch(e){}
  if(!current){ev.preventDefault();refreshExtButtons();showLineToast('\u5DF2\u9009 '+extPlayer().name+'\uFF0C\u5148\u70B9\u4E00\u4E2A\u9891\u9053\u5728\u7F51\u9875\u91CC\u64AD\uFF0C\u518D\u70B9\u8FD9\u4E2A\u6309\u94AE\u5207\u8FC7\u53BB');return;}
  if(/android/i.test(navigator.userAgent)){refreshExtButtons();b.href=extIntentUrl(current,EXT_PLAYERS[b.dataset.extplayer].pkg);showLineToast('\u6B63\u5728\u6253\u5F00 '+EXT_PLAYERS[b.dataset.extplayer].name+'\uFF1A'+current.name);armExtFallback(current);return;} // \u4E0D preventDefault\uFF0C\u771F\u94FE\u63A5\u76F4\u63A5\u5524\u9192
  ev.preventDefault();copySource(current);};});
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
try{ ${Bn} }catch(e){ if(window.console)console.error('fullscreen extras failed',e); }
try{ ${Pn} }catch(e){ if(window.console)console.error('effects extras failed',e); }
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
</script></body></html>`}Tt.exports={tvPage:Dn}});var It=K((ja,At)=>{"use strict";At.exports="data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%20128%20128%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%2316406e%27%2F%3E%3Cstop%20offset%3D%27.55%27%20stop-color%3D%27%230b2a4d%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23061a33%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27p%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%237dd3fc%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%232563eb%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20x%3D%274%27%20y%3D%274%27%20width%3D%27120%27%20height%3D%27120%27%20rx%3D%2728%27%20fill%3D%27url%28%23g%29%27%2F%3E%3Crect%20x%3D%274%27%20y%3D%274%27%20width%3D%27120%27%20height%3D%27120%27%20rx%3D%2728%27%20fill%3D%27none%27%20stroke%3D%27%233b82c4%27%20stroke-opacity%3D%27.55%27%20stroke-width%3D%272%27%2F%3E%3Cpath%20d%3D%27M50%2034%20L92%2058%20L50%2082%20Z%27%20fill%3D%27url%28%23p%29%27%2F%3E%3Ccircle%20cx%3D%2738%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%23ef4444%27%2F%3E%3Ccircle%20cx%3D%2758%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%23f97316%27%2F%3E%3Ccircle%20cx%3D%2778%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%2322c55e%27%2F%3E%3Ccircle%20cx%3D%2798%27%20cy%3D%27102%27%20r%3D%277%27%20fill%3D%27%23a855f7%27%2F%3E%3C%2Fsvg%3E"});var Mn=require("http"),y=require("fs"),B=require("path"),ae=require("crypto"),zn=require("zlib"),{execFile:Fn}=require("child_process"),xe=rt(),H=wt(),Hn=St(),{fsCss:qn,fsBarHtml:$n,fsScript:Un}=He(),{fxCss:_n,fxBarHtml:Gn,fxScript:Vn}=qe(),{tvPage:Kn}=Ct(),Bt=Number(process.env.PORT||3e3),V=process.env.DATA_DIR||"/tmp/movie-site-data",Oe={};try{Oe=JSON.parse(y.readFileSync(B.join(V,"movie-site-config.json"),"utf8"))}catch{}var E=e=>process.env[e]||Oe[e]||"",J=E("SITE_PASSWORD"),Yn=E(__d("I2Mtm+VbEnkjYz2a6UA="))||J,N=(()=>{let e=E("DATABASE_URL").trim().replace(/^["']|["']$/g,""),t=e.match(/postgres(?:ql)?:\/\/[^\s"'，。；、）】]+/);return t?t[0]:e.replace(/\s+/g,"")})(),Jn=/aivencloud\.com[:/]/.test(N)?"aiven":/supabase\.(co|com)[:/]/.test(N)?"supabase":/@db\.prisma\.io[:/]/.test(N)?"prisma-direct":N?"other-host":"empty",S=E("SOURCE_BASE").replace(/\/+$/,""),$=V,Ze=process.env.DEMO_DATA==="1",D=process.env.STANDBY_FILM==="1",_=D?Buffer.from("eGxra3Nzc3MueXM=","base64").toString():"\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3",ee=D?It():Hn,zt=D?"\u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD":"\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD",Xn=E("TMDB_API_KEY"),Wn=Math.max(D?3600:60,Number(process.env.SCAN_INTERVAL_MIN||(D?60:10))*60)*1e3,Ie=H.createTmdbClient({apiKey:Xn}),L=H.loadState($),de=null;async function te(e){return de||(de=(async()=>{try{let t=await H.scanOnce(e,{dataDir:$,tmdb:Ie,state:L});return L=t.state,ga(),t.stats.processed&&console.log("automation scan",JSON.stringify(t.stats)),t.stats}catch(t){console.log("automation scan failed",String(t.message||t).slice(0,120))}finally{de=null}})(),de)}var Zn=[[/华盛顿/,{cc:"us",country:"\u7F8E\u56FD",city:"\u534E\u76DB\u987F"}],[/旧金山/,{cc:"us",country:"\u7F8E\u56FD",city:"\u65E7\u91D1\u5C71"}],[/新加坡/,{cc:"sg",country:"\u65B0\u52A0\u5761",city:"\u65B0\u52A0\u5761"}],[/达拉斯/,{cc:"us",country:"\u7F8E\u56FD",city:"\u8FBE\u62C9\u65AF"}],[/法兰克福/,{cc:"de",country:"\u5FB7\u56FD",city:"\u6CD5\u5170\u514B\u798F"}],[/Deplexo/i,{cc:"de",country:"\u5FB7\u56FD",city:""}],[/serv00/i,{cc:"pl",country:"\u6CE2\u5170",city:""}],[/Cloudflare/i,{cc:"us",country:"\u7F8E\u56FD",city:"\u7EBD\u534E\u514B",note:"Cloudflare anycast \u5165\u53E3"}],[/Pxxl/i,{cc:"us",country:"\u7F8E\u56FD",city:"",note:"Cloudflare anycast \u5165\u53E3"}]];function Qn(e){for(let[t,n]of Zn)if(t.test(e))return n;return{}}var ea=e=>/productecho/i.test(String(e?.name||"")+" "+String(e?.base||"")),oe=[];try{oe=JSON.parse(y.readFileSync(B.join(V,"play-lines-cache.json"),"utf8"))||[]}catch{}var Nt=0;async function Je(){if(!(!S||!E("REFRESH_KEY"))&&!(Date.now()-Nt<(oe.length?10*6e4:3e4))){Nt=Date.now();try{let e=await fetch(S+__d("X0cOoYNkMEcJCxKhwnEvCwNOH7rJcA=="),{headers:{"x-refresh-key":E("REFRESH_KEY")},signal:AbortSignal.timeout(2e4)}),t=e.ok?await e.json().catch(()=>null):null;if(t?.ok&&Array.isArray(t.lines)&&t.lines.length){oe=t.lines;try{y.mkdirSync(V,{recursive:!0}),y.writeFileSync(B.join(V,"play-lines-cache.json"),JSON.stringify(oe))}catch{}}}catch{}}}function Be(e){return(Array.isArray(e)?e:[]).filter(t=>t&&t.name&&/^https:\/\//.test(t.base||"")&&!ea(t)).map(t=>{let n=String(t.name).slice(0,24),a=Qn(n),i=/^[a-z]{2}$/i.test(String(t.cc||""))?String(t.cc).toLowerCase():a.cc||"";return{name:n,base:String(t.base).replace(/\/+$/,""),cc:i,country:String(t.country||a.country||"").slice(0,30),city:String(t.city||a.city||"").slice(0,30),note:String(t.note||a.note||"").slice(0,60)}})}var Xe=e=>/本机|华盛顿源站/.test(String(e?.name||""))||!!S&&String(e?.base||"").replace(/\/+$/,"")===String(S).replace(/\/+$/,"");function Ft(e,t){let n=new Set,a=[];for(let i of[...e,...t]){let s=String(i.base||"").replace(/\/+$/,"");!s||n.has(s)||(n.add(s),a.push(i))}return a}function W(){Je().catch(()=>{});let e=Be(oe).filter(n=>!Xe(n));if(D)return e;let t=[];try{t=Be(JSON.parse(E("PLAY_LINES")||"[]")).filter(n=>!Xe(n))}catch{}return Ft(e,t)}var ta=require("dns").promises,Ot=new Map,Pt=new Map;async function na(e){let t=Ot.get(e);if(t&&Date.now()-t.at<6e5)return t.ip;let n=await ta.lookup(e).then(a=>a.address).catch(()=>"");return Ot.set(e,{ip:n,at:Date.now()}),n}function jt(e){if(!e)return null;let t=String(e.countryCode||e.country_code||"").toLowerCase();return/^[a-z]{2}$/.test(t)?{cc:t,country:String(e.country||"").trim(),city:String(e.city||"").trim()}:null}async function Rt(e,t=2500){try{let n=await fetch(e,{signal:AbortSignal.timeout(t)});return n.ok?await n.json().catch(()=>null):null}catch{return null}}async function aa(e){if(!e||/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(e)||/^172\.(1[6-9]|2\d|3[01])\./.test(e))return null;let t=Pt.get(e);if(t&&Date.now()-t.at<(t.geo?6*36e5:6e5))return t.geo;let n=jt(await Rt("http://ip-api.com/json/"+encodeURIComponent(e)+"?fields=status,country,countryCode,city&lang=zh-CN"));return n||(n=jt(await Rt("https://ipwho.is/"+encodeURIComponent(e)))),Pt.set(e,{geo:n,at:Date.now()}),n}async function ia(){return Promise.all(W().map(async e=>{let t="";try{t=new URL(e.base).hostname}catch{}let n=t?await na(t).catch(()=>""):"";if(e.cc)return{name:e.name,ip:n,cc:e.cc,country:e.country,city:e.city,note:e.note||""};let a=n?await aa(n).catch(()=>null):null;return a?{name:e.name,ip:n,cc:a.cc,country:a.country,city:a.city,note:""}:{name:e.name,ip:n,cc:"",country:"",city:"",note:""}}))}var R=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Qe(e,t){let n=String(e||"").toLowerCase().match(/\.([a-z0-9]+)$/)?.[1]||"";return["mp4","mkv","webm","mov","avi","m4v","ts"].includes(n)||String(t||"").startsWith("video/")?"video":["mp3","flac","aac","ogg","wav","m4a"].includes(n)||String(t||"").startsWith("audio/")?"audio":["jpg","jpeg","png","webp","gif"].includes(n)||String(t||"").startsWith("image/")?"image":"file"}function Ht(e){return e=Number(e||0),e?e>=1073741824?(e/1073741824).toFixed(2)+" GB":e>=1048576?(e/1048576).toFixed(1)+" MB":Math.ceil(e/1024)+" KB":""}function ra(e){let t=/aivencloud\.com|db\.prisma\.io|supabase\.(co|com)/i.test(e),n=e;try{let a=new URL(e),i=(a.searchParams.get("sslmode")||"").toLowerCase();i&&i!=="disable"&&(t=!0),i==="disable"&&!/aivencloud\.com/i.test(a.hostname)&&(t=!1);for(let s of["sslmode","sslcert","sslkey","sslrootcert"])a.searchParams.delete(s);n=a.toString()}catch{/sslmode=(?!disable)/i.test(e)&&(t=!0)}return{connectionString:n,ssl:t?{rejectUnauthorized:!1}:void 0}}var we=null;function O(){if(!N)return null;if(!we){let{Pool:e}=require("pg");we=new e({...ra(N),max:2,connectionTimeoutMillis:15e3}),we.on("error",()=>{})}return we}var oa=[{shortCode:"DEMO1",fileName:"\u6F14\u793A\u7535\u5F71.2024.1080p.WEB-DL.mkv",mimeType:"video/x-matroska",sizeBytes:3435973836,createdAt:new Date,expiresAt:null},{shortCode:"DEMO2",fileName:"\u6F14\u793A\u5267\u96C6.S01E02.720p.mp4",mimeType:"video/mp4",sizeBytes:838860800,createdAt:new Date(Date.now()-864e5),expiresAt:null},{shortCode:"DEMO3",fileName:"\u6F14\u793A\u97F3\u4E50.flac",mimeType:"audio/flac",sizeBytes:31457280,createdAt:new Date(Date.now()-1728e5),expiresAt:null}],A={at:0,rows:null,err:""},Z={rows:null,errKind:"",at:0};function sa(e){let t=String(e&&e.message||e||"");return/prisma\+postgres|Accelerate/i.test(N)?"accelerate-string":/password authentication|authentication failed/i.test(t)?"auth-failed":/does not exist|relation .*FileShare/i.test(t)?"table-missing":/SSL|ssl|certificate|self-signed/i.test(t)?"ssl":/ENOTFOUND|EAI_AGAIN|getaddrinfo/i.test(t)?"dns":/timeout|ETIMEDOUT/i.test(t)?"timeout":/ECONNREFUSED/i.test(t)?"refused":/invalid|parse|connection string/i.test(t)?"bad-url":"other"}async function Q(){if(Ze)return{rows:oa,err:"\u6F14\u793A\u6570\u636E\uFF08DEMO_DATA=1\uFF0C\u4EC5\u672C\u5730\u9A8C\u8BC1\uFF09"};if(!N)return{rows:[],err:"\u8FD8\u6CA1\u914D\u7F6E DATABASE_URL\uFF0C\u7247\u5E93\u8BFB\u4E0D\u5230\u8D26\u672C\u3002\u5728 /setup \u91CC\u586B\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08Aiven \u7684 postgres://\u2026aivencloud.com\u2026\uFF09\u3002"};if(A.rows&&Date.now()-A.at<3e5)return A;try{let{rows:e}=await O().query('SELECT "shortCode","fileName","mimeType","sizeBytes","createdAt","expiresAt","telegramFileUniqueId","downloadWorker" FROM "FileShare" ORDER BY "createdAt" DESC LIMIT 500');A={at:Date.now(),rows:e,err:""},Z={rows:e.length,errKind:"",at:Date.now()}}catch(e){Z={rows:null,errKind:sa(e),at:Date.now()},console.log("ledger query failed kind="+Z.errKind),A={at:Date.now(),rows:A.rows||[],err:"\u8D26\u672C\u8FDE\u63A5\u5931\u8D25\uFF08"+Z.errKind+"\uFF09\uFF1A\u8BF7\u6838\u5BF9 /setup \u7684 DATABASE_URL \u662F\u8D26\u672C\u76F4\u8FDE\u4E32\uFF08\u73B0 Aiven\uFF1Apostgres://\u2026aivencloud.com\u2026\uFF09\uFF0C\u4E0D\u8981 prisma+postgres:// \u5F00\u5934\u90A3\u6761\u3002"}}return A}function qt(e){return H.enrichItems(e,L,{mediaKind:Qe,fmtSize:Ht})}var X={at:0,key:"",data:null};async function Dt(){let{rows:e,err:t}=await Q();te(e);let n=e.length+":"+(e[0]&&e[0].shortCode||"")+":"+Object.keys(L.entries).length+":"+Object.values(L.entries).filter(l=>l&&l.matched).length;if(X.data&&X.key===n&&Date.now()-X.at<15e3)return X.data;let a=qt(e);await le().catch(()=>{});for(let l of a){let o=C.get("custom:"+l.code);o&&(l.posterVer="c"+ae.createHash("sha256").update(String(o.fileId)).digest("hex").slice(0,10))}let i=H.groupWorks(a),s={rows:e,err:t,items:a,works:i};return X={at:Date.now(),key:n,data:s},s}function $t(e){return ae.createHmac("sha256",Yn||"unset").update(e).digest("hex")}function la(){let e=Date.now()+2592e6;return`ms_session=${e}.${$t(String(e))}; HttpOnly; Path=/; Max-Age=${30*86400}; SameSite=Lax`}function pe(e){if(!J)return!1;let t=String(e.headers.cookie||"").match(/ms_session=(\d+)\.([a-f0-9]+)/);if(!t||Number(t[1])<Date.now())return!1;let n=$t(t[1]);return t[2].length===n.length&&ae.timingSafeEqual(Buffer.from(t[2]),Buffer.from(n))}var Ne=new Map;function ca(e){let t=Ne.get(e);return t&&t.until>Date.now()}function da(e){let t=Ne.get(e)||{n:0,until:0};t.n++,t.n>=10&&(t.until=Date.now()+6e5,t.n=0),Ne.set(e,t)}var U=B.join($,"posters"),$e=[],Ue=new Set,_e=!1;function et(e){let t=String(e).replace(/[^A-Za-z0-9_-]/g,"");return{jpg:B.join(U,t+".jpg"),fail:B.join(U,t+".fail")}}function pa(e){return new Promise(t=>{if(!S)return t(!1);let n=["/usr/bin/ffmpeg","/usr/local/bin/ffmpeg"].find(o=>y.existsSync(o));if(!n)return t(!1);let{jpg:a,fail:i}=et(e),s=a+".tmp.jpg",l=o=>Fn(n,["-nostdin","-loglevel","error","-ss",String(o),"-i",`${S}/p/${e}`,"-frames:v","1","-vf","scale=480:-2","-q:v","4","-y",s],{timeout:45e3},r=>{let c=!1;try{c=!r&&y.statSync(s).size>2048}catch{}if(c){try{y.renameSync(s,a),y.unlinkSync(i)}catch{}return t(!0)}try{y.unlinkSync(s)}catch{}if(o>5)return l(5);try{y.mkdirSync(U,{recursive:!0}),y.writeFileSync(i,String(Date.now()))}catch{}t(!1)});try{y.mkdirSync(U,{recursive:!0})}catch{}l(90)})}function ua(e){let{jpg:t,fail:n}=et(e);if(!(y.existsSync(t)||Ue.has(e))){try{if(Date.now()-y.statSync(n).mtimeMs<864e5)return}catch{}Ue.add(e),$e.push(e),!_e&&(_e=!0,(async()=>{for(;$e.length;){let a=$e.shift();await pa(a).catch(()=>!1),Ue.delete(a)}_e=!1})())}}function Te(e,t){return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${ee}"><title>${R(e)} \xB7 ${_}</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}.wrap{max-width:520px;margin:0 auto;padding:calc(48px + env(safe-area-inset-top)) calc(18px + env(safe-area-inset-right)) calc(48px + env(safe-area-inset-bottom)) calc(18px + env(safe-area-inset-left))}
.brand{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:800;color:#fff}
.brand img{width:32px;height:32px;border-radius:8px}.brand small{display:block;font-size:11px;font-weight:500;color:#9db8d6;letter-spacing:.14em}
.card{margin-top:26px;padding:26px;border-radius:18px;border:1px solid rgba(140,190,255,.28);background:rgba(255,255,255,.05);backdrop-filter:blur(12px)}
input{width:100%;padding:13px 15px;border-radius:12px;border:1px solid rgba(140,190,255,.35);background:rgba(2,12,27,.55);color:#fff;font-size:16px;outline:none}
button{width:100%;margin-top:14px;padding:13px;border:0;border-radius:999px;background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;font-size:16px;font-weight:700;cursor:pointer}
small{color:#9db8d6;line-height:1.7}#out{color:#fda4af;min-height:1.4em}</style></head>
<body><div class="wrap"><div class="brand"><img src="${ee}" alt=""><span>${_}<small>${zt}</small></span></div>${t}</div></body></html>`}function fa(e,t){return Te("\u767B\u5F55",`<div class="card"><p><small>\u6B22\u8FCE\u4F7F\u7528\uFF0C\u8BF7\u767B\u9646\u60A8\u7684\u5BC6\u7801</small></p>
<form id="f"><input type="password" name="password" placeholder="\u7AD9\u70B9\u5BC6\u7801" required autocomplete="current-password" autofocus>
<button>\u8FDB\u5165\u5F71\u89C6\u7AD9</button></form><p id="out">${R(t||"")}</p></div>
<script>const next=${JSON.stringify(e)};
f.onsubmit=async e=>{e.preventDefault();out.textContent='\u9A8C\u8BC1\u4E2D\u2026';
const r=await fetch('/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:f.password.value,next})});
const j=await r.json().catch(()=>({}));
if(r.ok&&j.ok)location.href=j.next||'/';else out.textContent=j.error||'\u5BC6\u7801\u4E0D\u5BF9';};</script>`)}var C=new Map,Ce=[],Ge=new Set,ke=!1,Se=!1,ne="",Mt=new Map,Ut=(e,t)=>e+t,We="movie:"+process.pid+":"+ae.randomBytes(4).toString("hex");async function ma(e){let t=O();if(!t)return!0;await t.query(`CREATE TABLE IF NOT EXISTS shard_locks (
    lock_key TEXT PRIMARY KEY, owner TEXT NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())`).catch(()=>{});let{rows:n}=await t.query(`INSERT INTO shard_locks (lock_key, owner, expires_at, updated_at)
     VALUES ($1,$2, now() + INTERVAL '3 minutes', now())
     ON CONFLICT (lock_key) DO UPDATE SET owner=EXCLUDED.owner,
       expires_at=EXCLUDED.expires_at, updated_at=now()
       WHERE shard_locks.expires_at < now()
     RETURNING owner`,["poster:"+e,We]).catch(()=>({rows:[]}));return n.length&&n[0].owner===We}async function ha(e){let t=O();t&&await t.query("DELETE FROM shard_locks WHERE lock_key=$1 AND owner=$2",["poster:"+e,We]).catch(()=>{})}async function le(){if(Se||!O())return Se;try{await O().query(`CREATE TABLE IF NOT EXISTS "MoviePosterShard" (
      "key" TEXT PRIMARY KEY, "fileId" TEXT NOT NULL, "chatId" TEXT, "messageId" BIGINT,
      "backup" JSONB, "sizeBytes" BIGINT, "updatedAt" TIMESTAMPTZ DEFAULT now())`);let{rows:e}=await O().query('SELECT "key","fileId","chatId","messageId","backup","sizeBytes" FROM "MoviePosterShard"');for(let t of e)C.set(t.key,{fileId:t.fileId,chatId:t.chatId,messageId:t.messageId?Number(t.messageId):null,backup:t.backup||null,size:Number(t.sizeBytes||0)});Se=!0,ne="",console.log("poster shards loaded",C.size)}catch(e){ne=String(e.message||e).slice(0,120),console.log("poster shard table failed",ne)}return Se}function Ae(e,t){if(D||!S||!E("REFRESH_KEY")||!t)return;let n=Ut(e,t);C.has(n)||Ge.has(n)||Date.now()-(Mt.get(n)||0)<18e5||(Ge.add(n),Ce.push({size:e,tmdbPath:t,key:n}),!ke&&(ke=!0,(async()=>{try{if(!await le())return;for(;Ce.length;){let a=Ce.shift();if(Ge.delete(a.key),C.has(a.key))continue;let i=await O().query('SELECT "key","fileId","chatId","messageId","backup","sizeBytes" FROM "MoviePosterShard" WHERE "key"=$1',[a.key]).catch(()=>({rows:[]}));if(i.rows.length){let s=i.rows[0];C.set(a.key,{fileId:s.fileId,chatId:s.chatId,messageId:s.messageId?Number(s.messageId):null,backup:s.backup||null,size:Number(s.sizeBytes||0)});continue}if(!await ma(a.key)){console.log("\u6D77\u62A5\u5206\u7247\u8DF3\u8FC7\uFF1A\u53E6\u4E00\u7AD9\u6B63\u5728\u8865\u540C\u4E00\u5F20\uFF0C\u672C\u7AD9\u4E0D\u91CD\u590D\u8865",a.key);continue}try{let s=await fetch(S+__d("X0cOoYNkM1UEQwzl32AzVBU="),{method:"POST",headers:{"Content-Type":"application/json","x-refresh-key":E("REFRESH_KEY")},body:JSON.stringify({url:"https://image.tmdb.org/t/p/"+a.size+a.tmdbPath}),signal:AbortSignal.timeout(6e4)}),l=await s.json().catch(()=>null);if(!s.ok||!l?.ok||!l.fileId)throw new Error(l&&l.error||"poster-store "+s.status);let o={fileId:l.fileId,chatId:l.chatId||null,messageId:l.messageId||null,backup:l.backup||null,size:l.size||0};await O().query(`INSERT INTO "MoviePosterShard" ("key","fileId","chatId","messageId","backup","sizeBytes")
            VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT ("key") DO UPDATE SET
            "fileId"=EXCLUDED."fileId","chatId"=EXCLUDED."chatId","messageId"=EXCLUDED."messageId",
            "backup"=EXCLUDED."backup","sizeBytes"=EXCLUDED."sizeBytes","updatedAt"=now()`,[a.key,o.fileId,o.chatId,o.messageId,o.backup?JSON.stringify(o.backup):null,o.size]),C.set(a.key,o),ne="",console.log("poster shard stored",a.key,"total",C.size)}catch(s){Mt.set(a.key,Date.now()),ne=String(s.message||s).slice(0,160),console.log("poster shard failed",a.key,ne)}await ha(a.key),await new Promise(s=>setTimeout(s,900))}}finally{ke=!1}})().catch(()=>{ke=!1})))}function ga(){for(let e of Object.values(L.entries))!e||!e.matched||!e.meta||(e.meta.posterPath&&(Ae("w500",e.meta.posterPath),Ae("w780",e.meta.posterPath)),e.meta.backdropPath&&Ae("w1280",e.meta.backdropPath))}async function ba(e,t){let n=Ut(e,t);C.has(n)||await le();let a=C.get(n);if(!a||!S||!E("REFRESH_KEY"))return null;let i=new URLSearchParams({fileId:a.fileId,chatId:a.chatId||"",messageId:a.messageId?String(a.messageId):"",backup:a.backup?JSON.stringify(a.backup):""}),s=await fetch(S+__d("X0cOoYNkM1UEQwzlyn0wQ08=")+i,{headers:{"x-refresh-key":E("REFRESH_KEY")},signal:AbortSignal.timeout(3e4)}).catch(()=>null);if(!s||!s.ok)return null;let l=Buffer.from(await s.arrayBuffer());if(l.length<1024)return null;try{let o=H.cachedImagePath($,t,e);y.mkdirSync(B.dirname(o),{recursive:!0}),y.writeFileSync(o+".tmp",l),y.renameSync(o+".tmp",o)}catch{}return l}function _t(e){let t=W(),n=JSON.stringify(t).replace(/</g,"\\u003c");return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${ee}"><title>${R(e.title)} \xB7 ${_}</title>
<link href="/vendor/video-js.min.css" rel="stylesheet">${t.map(a=>`<link rel="dns-prefetch" href="${R(a.base)}">`).join("")}
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}
.topbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:14px;padding:calc(10px + env(safe-area-inset-top)) calc(20px + env(safe-area-inset-right)) 10px calc(20px + env(safe-area-inset-left));background:rgba(6,18,36,.78);border-bottom:1px solid