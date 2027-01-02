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
`;Tt.exports={fsCss:Sn,fsBarHtml:kn,fsScript:Tn}});var Ve=Z((Oa,At)=>{"use strict";var An=`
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
`,En=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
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
<input type="range" id="volslider" min="0" max="160" step="5" value="100" aria-label="\u97F3\u91CF\u589E\u76CA"></div>`,In=`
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
`;At.exports={fxCss:An,fxBarHtml:En,fxScript:In}});var It=Z((Ra,Et)=>{"use strict";var{fsCss:Nn,fsBarHtml:Ln,fsScript:Cn}=Pe(),{fxCss:Bn,fxBarHtml:On,fxScript:Rn}=Ve(),j=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function jn(e){let t=String(e.name||"?").replace(/^(CGTN|BBC|DW|NHK|CNA|AMC|Sony|Vevo|Stingray|Trace|Qello|Qwest|Hallmark|Reuters|Bloomberg|France|Kartoon|Moonbug|MagellanTV|History|Tennis|FUEL|LiveNOW|NBC|GB|CBC|Scripps|beIN|Runtime|FilmRise|GREAT|Maverick|MyTime|Popcorn|Scares|ScreamIN|Cine|Now|China|Discovering|Close-Up|TV)\b.*/i,"$1"),n=t.match(/[\u4e00-\u9fff]{1,2}/);if(n&&!/^[A-Za-z]/.test(t))return n[0];let a=t.replace(/[^A-Za-z0-9 ]/g," ").split(/\s+/).filter(Boolean);return a.length===1?a[0].slice(0,3).toUpperCase():((a[0]||"?")[0]+(a[1]||"")[0]).toUpperCase()}function Un(e){let t=0,n=String(e.name||"");for(let l=0;l<n.length;l++)t=(t*31+n.charCodeAt(l))%1e3;let a=195+t%95,r='<span class="chlogo badge" style="background:linear-gradient(140deg,hsl('+a+",72%,42%),hsl("+(a+45)%360+',78%,30%))">'+j(jn(e))+"</span>";return e.logo?'<span class="chlogo'+(/stingray|qello|screamin|6ba705_7aaaf|moviesphere-large|LogoGo/i.test(e.logo)?" dark":"")+'"><img src="'+j(e.logo)+'" alt="" loading="lazy" decoding="async" fetchpriority="low" width="56" height="38" onerror="this.parentNode.outerHTML=this.dataset.badge" data-badge="'+j(r)+'"></span>':r}function qn({brand:e="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3",channels:t=[],proxyToken:n="",lines:a=[],logo:r="",error:s="",syncedAt:l=0,standby:o=!1}){let i=JSON.stringify({channels:t,proxyToken:n,lines:a,syncedAt:l,standby:!!o}).replace(/</g,"\\u003c"),c=[];for(let d of t){let f=d.group||"\u672A\u5206\u7EC4";c.includes(f)||c.push(f)}let p=c.map(d=>{let f=t.filter(v=>(v.group||"\u672A\u5206\u7EC4")===d),u=c.indexOf(d)===0;return'<section class="grpsec'+(u?" open":"")+'" data-group="'+j(d)+'"><button type="button" class="grphead" aria-expanded="'+(u?"true":"false")+'"><span>'+j(d)+'</span><span class="cnt">'+f.length+' \u4E2A\u9891\u9053</span><span class="chev">\u25BE</span></button><div class="grpbody"><div class="chgrid">'+f.map(v=>'<button type="button" class="chcard" data-id="'+j(v.id)+'" title="'+j(v.name)+'">'+Un(v)+'<span class="chtext"><span>'+j(v.name)+"</span><small>"+j(v.group||"")+'</small></span><span class="favbtn'+(v.favorite?" on":"")+'" data-fav="'+j(v.id)+'">'+(v.favorite?"\u2605":"\u2606")+"</span></button>").join("")+"</div></div></section>"}).join("")||'<div class="empty">\u6CA1\u6709\u9891\u9053\u3002\u9891\u9053\u5728\u65E7\u7248\u7535\u89C6\u53F0\u7EF4\u62A4\uFF0C\u7EF4\u62A4\u5B8C\u5237\u65B0\u8FD9\u91CC\u5C31\u6709\u3002</div>';return`<!doctype html><html lang="zh"><head><meta charset="utf-8">
<meta http-equiv="Cache-Control" content="no-store"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="icon" type="image/webp" href="${r}"><title>\u7535\u89C6\u76F4\u64AD \xB7 \u5F71\u89C6\u7AD9</title>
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
.chip.bad{opacity:.42;filter:grayscale(1);border-style:dashed;border-color:rgba(148,163,184,.55);box-shadow:none;animation:none}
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
${Nn}
${Bn}
@media(max-width:560px){.wrap{padding:8px 0 40px}.vwrap{border-radius:0;border-left:0;border-right:0}h1,.meta,#perr,.bar,.func-head,.func-panel,.tv-tools,#chSecs{margin-left:12px;margin-right:12px}.menu{display:none}.chgrid{grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}}
h1,.meta,.func-head,.func-panel,.topbar{transition:opacity .45s ease}
@media(orientation:portrait){
body.is-playing.allow-hide:not(.show-ui) h1,body.is-playing.allow-hide:not(.show-ui) .meta,body.is-playing.allow-hide:not(.show-ui) .func-head,body.is-playing.allow-hide:not(.show-ui) .func-panel,body.is-playing.allow-hide:not(.show-ui) .topbar{opacity:0;visibility:hidden;pointer-events:none}
}</style></head>
<body>
<header class="topbar"><a class="brand" href="/"><img src="${r}" alt=""><span>${j(e)}</span></a>
<nav class="menu"><a href="/">\u9996\u9875</a><a href="/?cat=movie">\u7535\u5F71</a><a href="/?cat=series">\u5267\u96C6</a><a href="/tv" class="on">\u7535\u89C6\u76F4\u64AD</a><a href="/?cat=library">\u6211\u7684\u7247\u5E93</a></nav>
<span class="nowplay"><span id="nowplaytxt">\u6B63\u5728\u64AD\u653E</span><span class="eq"><i></i><i></i><i></i><i></i></span></span>
<a href="/logout" style="margin-left:auto">\u9000\u51FA</a></header>
<main class="wrap">
<div class="vwrap fs-fill" id="vwrap"><video id="player" class="video-js vjs-default-skin vjs-big-play-centered" controls playsinline crossorigin="anonymous" preload="auto"></video></div>
<div class="tv-hero"><span class="big">\u{1F4E1}</span><div><h2>\u7535\u89C6\u76F4\u64AD</h2><p>\u534E\u8BED\u4F18\u5148 \xB7 \u7535\u5F71\u9891\u9053 \xB7 \u97F3\u4E50\u9891\u9053 \xB7 \u5168\u7403 HD</p></div></div>
<h1 id="nowTitle">\u9009\u4E00\u4E2A\u9891\u9053</h1>
<p class="meta" id="nowMeta">\u9009\u4E00\u4E2A\u9891\u9053\u5F00\u59CB\u64AD\u653E \xB7 \u76F4\u64AD\u6E90\u5B98\u65B9/\u6388\u6743\u9891\u9053\uFF0C\u753B\u8D28\u4F18\u9009\u9AD8\u6E05</p>
<p id="perr">${j(s)}</p>
<div class="extbar"><span class="lab" style="color:#9db8d6;font-size:13px">\u7B2C\u4E09\u65B9\u64AD\u653E\u5668</span><a class="chip" id="kmBtn" href="#">KMPlayer \u6253\u5F00</a><a class="chip" id="vlcBtn" href="#">VLC \u6253\u5F00</a><a class="chip" id="mxBtn" href="#">MX \u6253\u5F00</a><a class="chip" id="sysBtn" href="#">\u7CFB\u7EDF\u64AD\u653E\u5668</a><button type="button" class="chip" id="extCopy" disabled>\u590D\u5236\u64AD\u653E\u5730\u5740</button><span class="lab" style="color:#9db8d6;font-size:13px">\u70B9\u9891\u9053\u4ECD\u5728\u7F51\u9875\u91CC\u64AD\uFF1B\u9009\u597D\u53F0\u540E\u70B9\u4E0A\u9762\u6309\u94AE\u7528\u7B2C\u4E09\u65B9\u64AD\u653E\u5668\u64AD\uFF0C\u76F4\u8FDE\u5B98\u65B9\u6E90</span></div>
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
${Ln}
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
var TV=${i};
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
function probeLineRetry(l){ // \u63A2\u6