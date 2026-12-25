oTracks[0];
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
if(xp&&xp.catch)xp.catch(function(){});
return;}
if(inFs())return; // \u5DF2\u5728\u5BB9\u5668\u5168\u5C4F\uFF0C\u5148\u9000\u51FA\u518D\u8FDB\u539F\u751F\uFF0C\u907F\u514D\u4E24\u5C42\u5168\u5C4F\u6253\u67B6
setMode('wide'); // \u5BBD\u5C4F+\u539F\u751F\u5168\u5C4F\u7EC4\u5408\uFF08\u65E7\u7248\u6EE1\u5C4F\u7684\u5173\u952E\uFF09
clearOverscan();el.style.transform='';
stopStats();
nativeFs=true;nativeLabel();
document.body.classList.add('native-fs');
try{if(player.controls)player.controls(false);}catch(e){}
try{el.controls=true;}catch(e){}
var req=null;
try{req=el.requestFullscreen?el.requestFullscreen({navigationUI:'hide'}):null;}
catch(e){req=null;}
if(!req&&el.requestFullscreen)req=el.requestFullscreen();
if(!req&&el.webkitRequestFullscreen)req=el.webkitRequestFullscreen();
if(!req&&el.webkitEnterFullscreen){el.webkitEnterFullscreen();} // iOS \u539F\u751F\u5168\u5C4F
if(req&&req.catch)req.catch(function(){restoreNative();});
try{var lp2=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');
if(lp2&&lp2.catch)lp2.catch(function(){});}catch(e){}
}catch(e){restoreNative();}
});
el.addEventListener('webkitendfullscreen',restoreNative);
// \u53F3\u4E0B\u89D2\u5168\u5C4F\u94AE\uFF08\u6062\u590D\u53EF\u89C1\uFF09\uFF1A\u62E6\u622A Video.js \u9ED8\u8BA4\u5BB9\u5668\u5168\u5C4F\uFF0C\u6539\u8D70\u539F\u751F\u5168\u5C4F
try{var vjsFsBtn=player.el().querySelector('.vjs-fullscreen-control');
if(vjsFsBtn){vjsFsBtn.title='\u539F\u751F\u5BBD\u5C4F\u6EE1\u5C4F\u65E0\u9ED1\u8FB9\uFF1B\u957F\u63093\u79D2\u4E0A\u8BE6\u60C5\uFF0C\u8BE6\u60C5+\u5C0F\u9501\u8D70\u5BBD\u5C4F\u89C2\u770B';
lpBindButton(vjsFsBtn);
vjsFsBtn.addEventListener('click',function(e){
e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
if(Date.now()<lpSuppressClickUntil)return; // \u957F\u6309\u5DF2\u4E0A\u8BE6\u60C5\uFF0C\u4E0D\u8FDB\u5168\u5C4F
var pb=document.getElementById('pureNativeBtn');
if(pb)pb.click(); // \u53F3\u4E0B\u89D2\u539F\u751F\u6309\u94AE\u540C\u65E7\u7248\uFF1A\u7EAF\u539F\u751F video \u5168\u5C4F\u586B\u6EE1\u6444\u50CF\u5934\u533A\u65E0\u9ED1\u8FB9
},true);}}catch(e){}
// \u6EE1\u5C4F+\u5C0F\u9501\u8BE6\u60C5\u7EC4\u5408\uFF1A\u539F\u751F\u5168\u5C4F video \u672C\u8EAB\u65F6\u9875\u9762\u6D6E\u5C42\u8FDB\u4E0D\u53BB\uFF08\u6D4F\u89C8\u5668\u9650\u5236\uFF09\uFF0C
// \u6539\u5BB9\u5668\u5168\u5C4F + \u539F\u751F\u63A7\u4EF6 + \u5BBD\u5C4F\u5916\u6269\uFF0C\u6D6E\u5C42/\u5C0F\u9501/\u8BE6\u7EC6\u90FD\u5728\uFF1B\u7EAF\u539F\u751F\u6309\u94AE\u4FDD\u7559\u515C\u5E95\u6EE1\u5C4F\u3002
var nativeOverlayBtn=document.getElementById('nativeOverlayBtn');
var nativeOverlay=false;
function restoreOverlay(){
if(!nativeOverlay)return;nativeOverlay=false;
document.body.classList.remove('native-overlay');
try{el.controls=false;}catch(e){}
try{if(player.controls)player.controls(true);}catch(e){}
if(nativeOverlayBtn){nativeOverlayBtn.classList.remove('on');
nativeOverlayBtn.setAttribute('aria-pressed','false');
nativeOverlayBtn.textContent='\u{1F512}\u{1F4CA} \u6EE1\u5C4F+\u5C0F\u9501\u8BE6\u60C5';}
}
if(nativeOverlayBtn)nativeOverlayBtn.addEventListener('click',function(){
try{
if(nativeOverlay&&inFs()){
var xp=document.exitFullscreen?document.exitFullscreen()
:(document.webkitExitFullscreen&&document.webkitExitFullscreen());
if(xp&&xp.catch)xp.catch(function(){});
return;}
if(inFs())return;
setMode('wide');
nativeOverlay=true;
document.body.classList.add('native-overlay');
nativeOverlayBtn.classList.add('on');
nativeOverlayBtn.setAttribute('aria-pressed','true');
nativeOverlayBtn.textContent='\u2713 \u{1F512}\u{1F4CA} \u6EE1\u5C4F+\u5C0F\u9501\u8BE6\u60C5\uFF1A\u5F00';
try{el.controls=false;}catch(e){}
try{if(player.controls)player.controls(true);}catch(e){}
var req=wrap.requestFullscreen?wrap.requestFullscreen()
:(wrap.webkitRequestFullscreen&&wrap.webkitRequestFullscreen());
if(req&&req.catch)req.catch(function(){restoreOverlay();});
try{var lp3=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');
if(lp3&&lp3.catch)lp3.catch(function(){});}catch(e){}
pokeOverlay();
}catch(e){restoreOverlay();}
});
// \u5C0F\u9501\u8865\u539F\u751F\u5BBD\u5C4F\uFF08\u7528\u6237 22:01 \u8865\u5145\uFF1A\u539F\u751F\u5BBD\u5C4F\u4E5F\u8981\u5C0F\u9501\u9632\u8BEF\u89E6\uFF0C\u4E0E\u957F\u6309\u8BE6\u60C5\u4E00\u8D77\u8865\uFF09\u3002
// \u7EAF\u539F\u751F\u5168\u5C4F\u9875\u9762\u6D6E\u5C42\u8FDB\u4E0D\u53BB\uFF0C\u5C0F\u9501\u56FE\u6807\u663E\u793A\u4E0D\u4E86\u3001\u539F\u751F\u63A7\u4EF6\u4E5F\u62E6\u4E0D\u5168\uFF0C\u6240\u4EE5\u5C0F\u9501\u8D70
// \u{1F512}\u{1F4CA}\u6EE1\u5C4F\u6863\uFF1A\u70B9\u{1F512}\u5C0F\u9501\u76F4\u63A5\u8FDB\u6EE1\u5C4F\u5E76\u4E0A\u9501\uFF1B\u539F\u751F\u5BBD\u5C4F\u91CC\u957F\u6309 3 \u79D2\u677E\u624B\u5207\u8FC7\u6765\u65F6
// \u8BE6\u60C5+\u5C0F\u9501\u4E00\u8D77\u663E\u793A\uFF0C\u70B9\u5DE6\u4E0A\u89D2\u5C0F\u9501\u4E0A\u9501\u3002\u5176\u4ED6\u6863\u539F\u6709\u5C0F\u9501\u4E0D\u52A8\u3002
var nativeLockBtn=document.getElementById('nativeLockBtn');
var lockAfterFs=false,lockAfterNativeExit=false;
if(nativeLockBtn)nativeLockBtn.addEventListener('click',function(){
try{
if(inNativeFs()){ // \u539F\u751F\u5BBD\u5C4F\u4E2D\u70B9\u4E0D\u5230\u6B64\u94AE\uFF0C\u7559\u4F5C\u72B6\u6001\u4E00\u81F4\u6027\u515C\u5E95
lockAfterNativeExit=true;
var xp=document.exitFullscreen?document.exitFullscreen()
:(document.webkitExitFullscreen&&document.webkitExitFullscreen());
if(xp&&xp.catch)xp.catch(function(){lockAfterNativeExit=false;});
return;}
if(inFs()){setLocked(true);return;}
lockAfterFs=true;
if(fsBtn)fsBtn.click();
}catch(e){lockAfterFs=false;}
});
var fsBusy=false;
if(fsBtn)fsBtn.addEventListener('click',function(){
if(fsBusy)return;fsBusy=true;
function done(){fsBusy=false;fsLabel();}
try{
if(inFs()){
if(fsLocked)setLocked(false);
var p=document.exitFullscreen?document.exitFullscreen()
:(document.webkitExitFullscreen&&document.webkitExitFullscreen());
if(p&&p.catch)p.catch(function(){});
done();return;}
// \u9ED8\u8BA4\u5BBD\u5C4F\u89C2\u770B\uFF1A\u5BB9\u5668\u5168\u5C4F\u6A21\u62DF\u539F\u751F\u5BBD\u5C4F\u6EE1\u5C4F\uFF0C\u753B\u9762\u5185\u4FDD\u7559\u8BE6\u60C5+\u5C0F\u9501\u6D6E\u5C42
setMode('wide');
try{el.controls=false;}catch(e){}
try{if(player.controls)player.controls(true);}catch(e){}
var req=wrap.requestFullscreen?wrap.requestFullscreen()
:(wrap.webkitRequestFullscreen&&wrap.webkitRequestFullscreen());
if(req&&req.catch)req.catch(function(){});
try{var lp=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');
if(lp&&lp.catch)lp.catch(function(){});}catch(e){}
}catch(e){}
done();
});
function onFsChange(){
statsRect=null;
if(inNativeFs()){ // \u539F\u751F\u5168\u5C4F\uFF1A\u505C\u4E00\u5207\u540E\u53F0\u6D3B\uFF0C\u53EA\u64AD\u89C6\u9891
stopStats();clearOverscan();overscanSig='native';
document.body.classList.add('native-fs');
requestAnimationFrame(fsLabel);
return;
}
document.body.classList.remove('native-fs');
requestAnimationFrame(function(){fsLabel();pokeOverlay();applyOverscan();});
setTimeout(scheduleOverscan,350);
if(inFs()){startStats();
if(lockAfterFs){lockAfterFs=false;setTimeout(function(){setLocked(true);},80);}
}else stopStats();
if(!inFs()){
restoreNative();restoreOverlay();
if(statsAfterNativeExit){ // \u539F\u751F\u5BBD\u5C4F\u957F\u6309 3 \u79D2\u677E\u624B\uFF1A\u5207\u{1F512}\u{1F4CA}\u6EE1\u5C4F+\u5C0F\u9501\u8BE6\u60C5\uFF0C\u8BE6\u60C5+\u5C0F\u9501\u4E00\u8D77\u4E0A
statsAfterNativeExit=false;setStats(true);pokeOverlay();
if(fsBtn)setTimeout(function(){try{fsBtn.click();}catch(e){}},60);
}
if(lockAfterNativeExit){
lockAfterNativeExit=false;lockAfterFs=true;
if(fsBtn)setTimeout(function(){try{fsBtn.click();}catch(e){}},60);
}
if(fsLocked)setLocked(false);
pointers.clear();pinchDist=0;wrap.classList.remove('fs-gesturing');
try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}
}
}
document.addEventListener('fullscreenchange',onFsChange);
document.addEventListener('webkitfullscreenchange',onFsChange);
window.addEventListener('resize',scheduleOverscan,{passive:true});
window.addEventListener('orientationchange',function(){insetsCache=null;setTimeout(scheduleOverscan,350);});
fsLabel();
})();
`;Et.exports={fsCss:kn,fsBarHtml:Sn,fsScript:En}});var qe=K((Oa,Lt)=>{"use strict";var Ln=`
body.hd .vwrap .vjs-tech{filter:contrast(1.03) saturate(1.05) brightness(1.01)}
body.hd-sharp .vwrap .vjs-tech{filter:url(#hdsharpen) contrast(1.03) saturate(1.05) brightness(1.01)}
body.cinema .vwrap .vjs-tech{filter:contrast(1.04) saturate(1.07) brightness(1.01)}
body.cinema.hd .vwrap .vjs-tech{filter:contrast(1.05) saturate(1.08) brightness(1.01)}
body.cinema.hd-sharp .vwrap .vjs-tech{filter:url(#hdsharpen) contrast(1.05) saturate(1.08) brightness(1.01)}
/* \u5168\u5C4F\u6027\u80FD\uFF1A\u53BB\u6389 SVG \u9510\u5316\uFF08\u9010\u5E27\u5408\u6210\u6700\u5403 GPU\uFF09\uFF0C\u53EA\u7559\u4FBF\u5B9C\u8272\u5F69\u5C42\uFF1B\u539F\u751F\u5168\u5C4F\u540C\u7406 */
body.hd-sharp .vwrap:fullscreen .vjs-tech,body.hd-sharp .vwrap:-webkit-full-screen .vjs-tech,
body.hd-sharp .vjs-tech:fullscreen,body.hd-sharp .vjs-tech:-webkit-full-screen{filter:contrast(1.03) saturate(1.05) brightness(1.01)}
body.cinema.hd-sharp .vwrap:fullscreen .vjs-tech,body.cinema.hd-sharp .vwrap:-webkit-full-screen .vjs-tech,
body.cinema.hd-sharp .vjs-tech:fullscreen,body.cinema.hd-sharp .vjs-tech:-webkit-full-screen{filter:contrast(1.05) saturate(1.08) brightness(1.01)}
#fxBar .chip.on{background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;font-weight:700;border-color:rgba(186,230,253,.5)}
#volslider{flex:1 1 160px;max-width:340px;accent-color:#38bdf8;height:28px}
#fxnow{color:#9db8d6;font-size:13px}
`,Tn=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="hdsharpen" x="-5%" y="-5%" width="110%" height="110%">
<feGaussianBlur stdDeviation="0.25" result="dn"/>
<feConvolveMatrix in="dn" order="3" preserveAlpha="true" kernelMatrix="0 -0.08 0 -0.08 1.32 -0.08 0 -0.08 0"/>
</filter></defs></svg>
<div class="bar" id="fxBar"><span class="lab">\u97F3\u753B</span>
<button type="button" class="chip" id="hdbtn" aria-pressed="false" title="HD\u589E\u5F3A\uFF1A\u8F7B\u9510\u5316+\u5BF9\u6BD4/\u9971\u548C\u5FAE\u8C03\uFF0C\u6E29\u548C\u4E0D\u7CCA">\u2728 HD \u589E\u5F3A\uFF1A\u5173</button>
<button type="button" class="chip" id="cinemabtn" aria-pressed="false" title="\u5BB6\u5EAD\u5F71\u97F3\uFF1A\u865A\u62DF\u73AF\u7ED5+\u4F4E\u97F3\u589E\u5F3A+\u4EBA\u58F0\u6E05\u6670\uFF08\u6A21\u62DF\u73AF\u7ED5\uFF09">\u{1F3AC} \u5BB6\u5EAD\u5F71\u97F3\uFF1A\u5173</button>
<button type="button" class="chip" id="dolbybtn" aria-pressed="false" title="\u675C\u6BD4\u97F3\u6548\uFF08\u6A21\u62DF\uFF09\uFF1AWebAudio \u6A21\u62DF\u73AF\u7ED5\u52A0\u5F3A\u6863\uFF0C\u4E0D\u662F\u771F\u675C\u6BD4\u89E3\u7801">\u{1F50A} \u675C\u6BD4\u97F3\u6548\uFF08\u6A21\u62DF\uFF09\uFF1A\u5173</button>
<span id="fxnow">\u9ED8\u8BA4\u76F4\u901A \xB7 \u9700\u8981\u65F6\u5F00\u5BB6\u5EAD\u5F71\u97F3/\u675C\u6BD4</span></div>
<div class="bar" id="volbar"><span class="lab" id="volnow">\u{1F50A} \u97F3\u91CF\uFF1A100%\uFF08\u76F4\u901A\uFF09</span>
<input type="range" id="volslider" min="0" max="160" step="5" value="100" aria-label="\u97F3\u91CF\u589E\u76CA"></div>`,Cn=`
(function(){
var el=player.el().querySelector('.vjs-tech');
if(!el)return;
try{el.crossOrigin='anonymous';}catch(e){}
// \u9ED8\u8BA4\u76F4\u901A\uFF1A\u6BCF\u6B21\u6253\u5F00 100%+\u5BB6\u5EAD\u5F71\u97F3/\u675C\u6BD4\u5173\uFF0C\u4E0D\u81EA\u52A8\u63A5\u7BA1\u97F3\u9891\uFF08\u540C\u6E90\u7AD9\u5206\u4EAB\u9875\uFF09
var vol=100, cinema=false, dolby=false;
var slider=document.getElementById('volslider'), volnow=document.getElementById('volnow');
var cinemaBtn=document.getElementById('cinemabtn'), dolbyBtn=document.getElementById('dolbybtn');
var fxnow=document.getElementById('fxnow');
var actx=null,gainNode=null,cinemaIn=null,bypassGain=null,nodes=null,connected=false;
function fxLabel(){
  document.body.classList.toggle('cinema',cinema||dolby);
  if(cinemaBtn){cinemaBtn.classList.toggle('on',cinema);
    cinemaBtn.setAttribute('aria-pressed',cinema?'true':'false');
    cinemaBtn.textContent=(cinema?'\u2713 ':'')+'\u{1F3AC} \u5BB6\u5EAD\u5F71\u97F3\uFF1A'+(cinema?'\u5F00':'\u5173');}
  if(dolbyBtn){dolbyBtn.classList.toggle('on',dolby);
    dolbyBtn.setAttribute('aria-pressed',dolby?'true':'false');
    dolbyBtn.textContent=(dolby?'\u2713 ':'')+'\u{1F50A} \u675C\u6BD4\u97F3\u6548\uFF08\u6A21\u62DF\uFF09\uFF1A'+(dolby?'\u5F00':'\u5173');}
  if(fxnow)fxnow.textContent=dolby?'\u{1F50A} \u675C\u6BD4\u97F3\u6548\uFF08\u6A21\u62DF\u73AF\u7ED5\u52A0\u5F3A \xB7 \u975E\u771F\u675C\u6BD4\u89E3\u7801\uFF09'
    :cinema?'\u{1F3AC} \u5BB6\u5EAD\u5F71\u97F3\u5DF2\u5F00\uFF08\u865A\u62DF\u73AF\u7ED5 \xB7 \u4F4E\u97F3\u589E\u5F3A \xB7 \u4EBA\u58F0\u6E05\u6670\uFF09'
    :'\u9ED8\u8BA4\u76F4\u901A \xB7 \u9700\u8981\u65F6\u5F00\u5BB6\u5EAD\u5F71\u97F3/\u675C\u6BD4';
  if(volnow)volnow.textContent='\u{1F50A} \u97F3\u91CF\uFF1A'+vol+'%'
    +(vol>100?'\uFF08\u589E\u76CA\uFF09':vol===100&&!cinema&&!dolby?'\uFF08\u76F4\u901A\uFF09':'');
  if(slider)slider.value=vol;
}
// \u5BB6\u5EAD\u5F71\u97F3\u6E29\u548C\u6863 / \u675C\u6BD4\u6A21\u62DF\u52A0\u5F3A\u6863\u53C2\u6570\uFF08\u540C\u6E90\u7AD9\u6570\u503C\uFF0C\u675C\u6BD4\u6863\u7565\u5F3A\uFF09
function fxParams(){
  if(dolby)return{bass:4,voice:3,treble:1.5,k:0.14,wet:0.03,out:0.7,dry:0.45};
  return{bass:2.5,voice:2,treble:1,k:0.08,wet:0.01,out:0.65,dry:0.5};
}
function routeFx(){
  if(!actx||!cinemaIn||!bypassGain||!nodes)return;
  var on=cinema||dolby, p=fxParams(), t=actx.currentTime;
  cinemaIn.gain.setTargetAtTime(on?1:0,t,0.05);
  bypassGain.gain.setTargetAtTime(on?p.dry:1,t,0.05);
  nodes.bass.gain.setTargetAtTime(p.bass,t,0.05);
  nodes.voice.gain.setTargetAtTime(p.voice,t,0.05);
  nodes.treble.gain.setTargetAtTime(p.treble,t,0.05);
  nodes.gLL.gain.setTargetAtTime(1+p.k,t,0.05);
  nodes.gLR.gain.setTargetAtTime(-p.k,t,0.05);
  nodes.gRL.gain.setTargetAtTime(-p.k,t,0.05);
  nodes.gRR.gain.setTargetAtTime(1+p.k,t,0.05);
  nodes.cinemaOut.gain.setTargetAtTime(p.out,t,0.05);
  if(nodes.wet)nodes.wet.gain.setTargetAtTime(p.wet,t,0.05);
}
function ensure(){
  if(actx){if(actx.state==='suspended')actx.resume().catch(function(){});routeFx();return true;}
  try{
    actx=new (window.AudioContext||window.webkitAudioContext)();
    gainNode=actx.createGain();gainNode.gain.value=vol/100;
    var comp=actx.createDynamicsCompressor();
    // \u538B\u7F29\u53EA\u8D70\u5F71\u9662\u8DEF\u4E14\u514B\u5236\uFF082:1\u3001\u6162\u653B\u6162\u653E\uFF09\uFF0C\u9632\u62BD\u5438\u5FFD\u5927\u5FFD\u5C0F\uFF1B
    // \u76F4\u901A\u8DEF\u4E0D\u8FDB\u538B\u7F29\u5668\uFF0C\u53EA\u8FC7 -1dB limiter \u9632\u589E\u76CA\u524A\u6CE2\uFF0C100% \u7B49\u4E8E\u539F\u751F\u58F0\u97F3
    comp.threshold.value=-20;comp.ratio.value=2;comp.knee.value=24;
    comp.attack.value=0.03;comp.release.value=0.8;
    var limiter=actx.createDynamicsCompressor();
    limiter.threshold.value=-1;limiter.ratio.value=20;limiter.knee.value=0;
    limiter.attack.value=0.001;limiter.release.value=0.12;
    comp.connect(limiter);limiter.connect(actx.destination);
    bypassGain=actx.createGain();gainNode.connect(bypassGain);bypassGain.connect(limiter);
    cinemaIn=actx.createGain();gainNode.connect(cinemaIn);
    var bass=actx.createBiquadFilter();bass.type='lowshelf';bass.frequency.value=120;
    var voice=actx.createBiquadFilter();voice.type='peaking';voice.frequency.value=2500;voice.Q.value=0.9;
    var treble=actx.createBiquadFilter();treble.type='highshelf';treble.frequency.value=8000;
    cinemaIn.connect(bass);bass.connect(voice);voice.connect(treble);
    // \u7ACB\u4F53\u58F0\u5C55\u5BBD\uFF1AL'=L+k(L-R), R'=R+k(R-L)\uFF0C\u5F31\u5C55\u5BBD\u907F\u514D\u4E2D\u7F6E\u4EBA\u58F0\u88AB\u62B5\u6D88
    var split=actx.createChannelSplitter(2),merge=actx.createChannelMerger(2);
    var gLL=actx.createGain(),gLR=actx.createGain(),gRL=actx.createGain(),gRR=actx.createGain();
    treble.connect(split);
    split.connect(gLL,0);split.connect(gRL,0);split.connect(gLR,1);split.connect(gRR,1);
    gLL.connect(merge,0,0);gLR.connect(merge,0,0);gRL.connect(merge,0,1);gRR.connect(merge,0,1);
    var cinemaOut=actx.createGain();
    merge.connect(cinemaOut);cinemaOut.connect(comp);
    // \u9002\u5EA6\u6DF7\u54CD\uFF1A0.8s \u8870\u51CF\u8109\u51B2\uFF0C\u6E7F\u58F0\u5F88\u4F4E\uFF0C\u8425\u9020\u7A7A\u95F4\u611F\u4E0D\u7CCA
    var wet=null;
    try{
      var len=Math.floor(actx.sampleRate*0.8),imp=actx.createBuffer(2,len,actx.sampleRate);
      for(var ch=0;ch<2;ch++){var d=imp.getChannelData(ch);
        for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
      var verb=actx.createConvolver();verb.buffer=imp;
      wet=actx.createGain();
      treble.connect(verb);verb.connect(wet);wet.connect(cinemaOut);
    }catch(e){}
    nodes={bass:bass,voice:voice,treble:treble,gLL:gLL,gLR:gLR,gRL:gRL,gRR:gRR,cinemaOut:cinemaOut,wet:wet};
    routeFx();
    if(!connected){actx.createMediaElementSource(el).connect(gainNode);connected=true;}
    if(actx.state==='suspended')actx.resume().catch(function(){});
    return true;
  }catch(e){actx=null;return false;}
}
function apply(){
  fxLabel();
  if(vol===100&&!cinema&&!dolby&&!actx)return; // \u9ED8\u8BA4\u4E0D\u52A8\u97F3\u9891\u94FE
  // \u8DE8\u57DF\u76F4\u8FDE\u6D41\u63A5 WebAudio \u4F1A\u88AB\u6D4F\u89C8\u5668\u9759\u97F3\uFF08\u65E0 CORS\uFF09\uFF1A/p/ \u5E26 CORS \u5934\u53EF\u63A5\u7BA1\uFF0C
  // \u5176\u5B83\u8DE8\u57DF\u6E90\u4E0D\u63A5\u7BA1\u5E76\u5982\u5B9E\u63D0\u793A
  try{var src=el.currentSrc||el.src;
    if(src&&new URL(src,location.href).origin!==location.origin
      &&new URL(src,location.href).pathname.indexOf('/p/')<0){
      if(fxnow)fxnow.textContent='\u26A0\uFE0F \u5F53\u524D\u6E90\u65E0 CORS\uFF0C\u4E0D\u80FD\u5F00\u97F3\u6548\u94FE';
      return;}}catch(e){}
  if(ensure())gainNode.gain.setTargetAtTime(vol/100,actx.currentTime,0.08);
  else el.volume=Math.min(1,vol/100); // WebAudio \u4E0D\u53EF\u7528\u515C\u5E95\uFF08\u6700\u9AD8 100%\uFF09
}
if(slider)slider.addEventListener('input',function(){
  vol=Math.max(0,Math.min(160,parseInt(slider.value,10)||100));apply();});
if(cinemaBtn)cinemaBtn.addEventListener('click',function(){
  cinema=!cinema;fxLabel();
  if(cinema||actx)apply(); // \u5F00\u63A5\u7BA1\u97F3\u6548\u94FE\uFF1B\u5173\u5207\u56DE\u76F4\u901A
});
if(dolbyBtn)dolbyBtn.addEventListener('click',function(){
  dolby=!dolby;fxLabel();
  if(dolby||actx)apply();
});
fxLabel();
// HD \u589E\u5F3A\uFF1A\u9510\u5316+\u8F7B\u53BB\u566A\uFF08SVG \u6EE4\u955C\uFF09+\u5BF9\u6BD4/\u9971\u548C\u5FAE\u8C03\uFF0C\u53EF\u4E0E\u5BB6\u5EAD\u5F71\u97F3\u53E0\u52A0\uFF0C\u8BB0\u4F4F\u8BBE\u7F6E\u3002
// SVG \u6EE4\u955C\u5728 iOS Safari \u4E0A\u5BF9 video \u53EF\u80FD\u5F02\u5E38\uFF0C\u53EA\u5728\u975E iOS \u542F\u7528\u9510\u5316\u5C42\uFF0C\u8272\u5F69\u5C42\u5168\u5E73\u53F0\u3002
var hd=false;
try{hd=localStorage.getItem('hd-enhance')==='1';}catch(e){}
var hdBtn=document.getElementById('hdbtn');
function hdLabel(){
  var ios=/iPad|iPhone|iPod/.test(navigator.userAgent);
  document.body.classList.toggle('hd',hd);
  document.body.classList.toggle('hd-sharp',hd&&!ios);
  if(hdBtn){hdBtn.classList.toggle('on',hd);
    hdBtn.setAttribute('aria-pressed',hd?'true':'false');
    hdBtn.textContent=(hd?'\u2713 ':'')+'\u2728 HD \u589E\u5F3A\uFF1A'+(hd?'\u5F00':'\u5173');}
}
if(hdBtn)hdBtn.addEventListener('click',function(){
  hd=!hd;try{localStorage.setItem('hd-enhance',hd?'1':'0');}catch(e){}hdLabel();
});
hdLabel();
})();
`;Lt.exports={fxCss:Ln,fxBarHtml:Tn,fxScript:Cn}});var Ct=K((Pa,Tt)=>{"use strict";var{fsCss:An,fsBarHtml:In,fsScript:Bn}=He(),{fxCss:Nn,fxBarHtml:On,fxScript:Pn}=qe(),j=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function jn(e){let t=String(e.name||"?").replace(/^(CGTN|BBC|DW|NHK|CNA|AMC|Sony|Vevo|Stingray|Trace|Qello|Qwest|Hallmark|Reuters|Bloomberg|France|Kartoon|Moonbug|MagellanTV|History|Tennis|FUEL|LiveNOW|NBC|GB|CBC|Scripps|beIN|Runtime|FilmRise|GREAT|Maverick|MyTime|Popcorn|Scares|ScreamIN|Cine|Now|China|Discovering|Close-Up|TV)\b.*/i,"$1"),n=t.match(/[\u4e00-\u9fff]{1,2}/);if(n&&!/^[A-Za-z]/.test(t))return n[0];let a=t.replace(/[^A-Za-z0-9 ]/g," ").split(/\s+/).filter(Boolean);return a.length===1?a[0].slice(0,3).toUpperCase():((a[0]||"?")[0]+(a[1]||"")[0]).toUpperCase()}function Rn(e){let t=0,n=String(e.name||"");for(let l=0;l<n.length;l++)t=(t*31+n.charCodeAt(l))%1e3;let a=195+t%95,i='<span class="chlogo badge" style="background:linear-gradient(140deg,hsl('+a+",72%,42%),hsl("+(a+45)%360+',78%,30%))">'+j(jn(e))+"</span>";return e.logo?'<span class="chlogo'+(/stingray|qello|screamin|6ba705_7aaaf|moviesphere-large|LogoGo/i.test(e.logo)?" dark":"")+'"><img src="'+j(e.logo)+'" alt="" loading="lazy" decoding="async" fetchpriority="low" width="56" height="38" onerror="this.parentNode.outerHTML=this.dataset.badge" data-badge="'+j(i)+'"></span>':i}function Dn({brand:e="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3",channels:t=[],proxyToken:n="",lines:a=[],logo:i="",error:s="",syncedAt:l=0,standby:o=!1}){let r=JSON.stringify({channels:t,proxyToken:n,lines:a,syncedAt:l,standby:!!o}).replace(/</g,"\\u003c"),c=[];for(let d of t){let f=d.group||"\u672A\u5206\u7EC4";c.includes(f)||c.push(f)}let p=c.map(d=>{let f=t.filter(v=>(v.group||"\u672A\u5206\u7EC4")===d),u=c.indexOf(d)===0;return'<section class="grpsec'+(u?" open":"")+'" data-group="'+j(d)+'"><button type="button" class="grphead" aria-expanded="'+(u?"true":"false")+'"><span>'+j(d)+'</span><span class="cnt">'+f.length+' \u4E2A\u9891\u9053</span><span class="chev">\u25BE</span></button><div class="grpbody"><div class="chgrid">'+f.map(v=>'<button type="button" class="chcard" data-id="'+j(v.id)+'" title="'+j(v.name)+'">'+Rn(v)+'<span class="chtext"><span>'+j(v.name)+"</span><small>"+j(v.group||"")+'</small></span><span class="favbtn'+(v.favorite?" on":"")+'" data-fav="'+j(v.id)+'">'+(v.favorite?"\u2605":"\u2606")+"</span></button>").join("")+"</div></div></section>"}).join("")||'<div class="empty">\u6CA1\u6709\u9891\u9053\u3002\u9891\u9053\u5728\u65E7\u7248\u7535\u89C6\u53F0\u7EF4\u62A4\uFF0C\u7EF4\u62A4\u5B8C\u5237\u65B0\u8FD9\u91CC\u5C31\u6709\u3002</div>';return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta http-equiv="Cache-Control" content="no-store"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${i}"><title>\u7535\u89C6\u76F4\u64AD \xB7 \u5F71\u89C6\u7AD9</title>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin><link rel="preconnect" href="https://flagcdn.com" crossorigin><link href="/vendor/video-js.min.css" rel="stylesheet">${a.map(d=>`<link rel="dns-prefetch" href="${j(d.base)}">`).join("")}
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#eaf2ff;min-height:100vh;background:radial-gradient(1000px 560px at 85% -10%,rgba(29,78,137,.9),transparent 60%),linear-gradient(165deg,#050f1d,#0a1f38 55%,#061426)}
a{color:#7cc4ff;text-decoration:none}
.topbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:14px;padding:calc(10px + env(safe-area-inset-top)) calc(20px + env(safe-area-inset-right)) 10px calc(20px + env(safe-area-inset-left));background:rgba(6,18,36,.78);border-bottom:1px solid rgba(140,190,255,.22);backdrop-filter:blur(14px)}
.brand{display:flex;align-items:center;gap:9px;color:#fff;font-size:18px;font-weight:800}
.brand img{width:30px;height:30px;border-radius:8px}
.menu{display:flex;gap:4px;margin:0 auto}.menu a{color:#dbeafe;font-size:15px;padding:8px 14px;border-radius:999px;white-space:nowrap}
.menu a.on{color:#fff;font-weight:800;box-shadow:inset 0 -2px 0 #38bdf8}
.nowplay{display:inline-flex;align-items:center;gap:9px;font-size:13px;color:#dbeafe}
.eq{display:inline-flex;gap:9px;align-items:flex-end;height:18px}
.eq i{width:11px;height:11px;border-radius:50%;background:#64748b}
body.is-playing .eq i{animation:eqbounce 1s ease-in-out infinite;animation-play-state:running!important}
.eq i:nth-child(1){--c:#ef4444}.eq i:nth-child(2){--c:#f97316;animation-delay:.15s!important}
.eq i:nth-child(3){--c:#22c55e;animation-delay:.3s!important}.eq i:nth-child(4){--c:#a855f7;animation-delay:.45s!important}
body.is-playing .eq i{background:var(--c);box-shadow:0 0 12px var(--c),0 0 22px var(--c)}
@keyframes eqbounce{0%,100%{transform:translateY(0) scale(1);opacity:.75}50%{transform:translateY(-6px) scale(1.18);opacity:1}}
.wrap{max-width:1180px;margin:0 auto;padding:16px calc(14px + env(safe-area-inset-right)) calc(48px + env(safe-area-inset-bottom)) calc(14px + env(safe-area-inset-left))}
h1{font-size:24px;margin:14px 2px 4px}.meta{color:#9db8d6;font-size:13.5px;margin:0 2px 14px}
#perr{color:#fda4af;font-size:13.5px;margin:0 2px 10px;min-height:18px}
.vwrap{position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(140,190,255,.3);box-shadow:0 18px 44px rgba(0,0,0,.45);background:#000;aspect-ratio:16/9;min-height:180px}
.vwrap .video-js{position:absolute;inset:0;width:100%;height:100%;padding-top:0!important}
.video-js .vjs-big-play-button{background:rgba(2,132,199,.85);border-color:rgba(186,230,253,.6);border-radius:999px;width:76px;height:76px;line-height:76px;margin:-38px 0 0 -38px}
.video-js .vjs-control-bar{background:linear-gradient(0deg,rgba(3,10,24,.92),transparent)}
.video-js .vjs-play-progress,.video-js .vjs-volume-level{background:#38bdf8}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:16px 0}
.bar .lab{color:#9db8d6;font-size:13px;margin-right:2px}
.chip{padding:8px 15px;border-radius:999px;border:1px solid rgba(140,190,255,.35);background:rgba(2,20,45,.42);color:#dbeafe;font-size:14px;cursor:pointer}
.chip.on{background:linear-gradient(92deg,#0284c7,#38bdf8);color:#fff;font-weight:700;border-color:rgba(186,230,253,.85);box-shadow:0 0 14px rgba(56,189,248,.75),inset 0 1px 0 rgba(255,255,255,.55);animation:chipglow 1.5s ease-in-out infinite}
@keyframes chipglow{0%,100%{filter:brightness(1)}50%{filter:brightness(1.28) saturate(1.25)}}
.chip.bad{opacity