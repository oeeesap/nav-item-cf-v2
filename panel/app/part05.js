ag_duration","2000000","-f","mp4","pipe:1"]}var{createShardLock:Hf}=Es();mr.exports=function(e){let{DATA_DIR:n,CHUNK_BYTES:o,sendChunkToTelegram:i,getPrisma:d,listShares:p,mediaKind:m}=e,g=e.shardLock||Hf({getPrisma:d,ownerId:e.workerId||"was"}),b=e.inputUrlFor,w=e.isDownloadBusy||(()=>0),T=Ni.join(n,"ffmpeg"),O=Ni.join(T,"ffmpeg"),x=new Map,B=e.workerId||"was",N=String(process.env.TRANSCODE_WORKER||""),te=!!N&&N===B,z=!(process.env.TRANSCODE_ENABLED==="1"||te),W=[],q=new Set,K=null,Ee="",$=null,D=null,re=null,F=U=>["/usr/bin/","/usr/local/bin/","/bin/"].some(ne=>on.existsSync(ne+U)),L=()=>on.existsSync(O)?O:F("ffmpeg")?"ffmpeg":null,j=(U,ne)=>U+":"+ne,A=new Map,C={async get(U,ne,Oe){return(await this.list(U,Oe)).find(le=>le.quality===Number(ne))||null},async list(U,{withChunks:ne=!0}={}){let Oe=A.get(U);if(Oe&&Date.now()-Oe.at<3e5)return Oe.rows;let ye=d(),le;if(ye){let ce=ne?"id,share_code,quality,status,progress,size,chunks_json,error,attempts,updated_at":"id,share_code,quality,status,progress,size,'' AS chunks_json,error,attempts,updated_at";le=(await ye.$queryRawUnsafe(`SELECT ${ce} FROM file_variants WHERE share_code=$1 ORDER BY quality DESC`,U).catch(()=>[])).map(J)}else le=[...x.values()].filter(ce=>ce.shareCode===U);return ne&&le.length&&le.every(ce=>ce.status==="done")&&A.set(U,{at:Date.now(),rows:le}),le},async upsert(U){A.delete(U.shareCode);let ne=d();return ne?await ne.$executeRawUnsafe(`INSERT INTO file_variants (id,share_code,quality,status,progress,size,chunks_json,error,attempts,created_at,updated_at)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW(),NOW())
           ON CONFLICT (share_code,quality) DO UPDATE SET status=$4,progress=$5,size=$6,chunks_json=$7,error=$8,attempts=$9,updated_at=NOW()`,U.id||jf.randomUUID(),U.shareCode,U.quality,U.status,U.progress||0,U.size!=null?BigInt(Math.round(U.size)):null,U.chunksJson||"",U.error||"",U.attempts||0):x.set(j(U.shareCode,U.quality),{...U}),U}};function J(U){return{id:U.id,shareCode:U.share_code,quality:Number(U.quality),status:U.status,progress:Number(U.progress||0),size:U.size!=null?Number(U.size):null,chunksJson:U.chunks_json||"",error:U.error||"",attempts:Number(U.attempts||0),updatedAt:U.updated_at?new Date(U.updated_at).getTime():0}}async function X(){return L()?L():D||(D=(async()=>{try{let U=on.statfsSync(n),ne=U.bavail*U.bsize/1048576;if(ne<220)throw new Error(`持久卷只剩 ${Math.round(ne)}MB，装不下 ffmpeg，转码跳过`);on.mkdirSync(T,{recursive:!0});let Oe=Ni.join(T,"ffmpeg.tar.xz");console.log("下载 ffmpeg 静态包…");let ye=await fetch(qf,{signal:AbortSignal.timeout(3e5)});if(!ye.ok)throw new Error("ffmpeg 下载失败 HTTP "+ye.status);return on.writeFileSync(Oe,Buffer.from(await ye.arrayBuffer())),await new Promise((le,ce)=>Ld("tar",["-xJf",Oe,"-C",T,"--strip-components=1","--wildcards","*/ffmpeg"],{timeout:18e4},Ye=>Ye?ce(Ye):le())),on.rmSync(Oe,{force:!0}),on.existsSync(O)&&on.chmodSync(O,493),console.log("ffmpeg 就绪:",L()),L()}catch(U){return console.error("ffmpeg 安装失败:",U.message),null}finally{D=null}})(),D)}function fe(U,ne){return new Promise(Oe=>{Ld(U,["-hide_banner","-rw_timeout","30000000","-i",ne],{timeout:45e3},(ye,le,ce)=>Oe(Ii(String(ce||"")+String(le||""))))})}async function ie(U,{force:ne=!1,priority:Oe=!1}={}){if(!U||m(U.fileName,U.mimeType)!=="video")return[];if(z)return C.list(U.shortCode,{withChunks:!1}).catch(()=>[]);let ye=[];for(let le of Rs){let ce=await C.get(U.shortCode,le,{withChunks:!1}).catch(()=>null);if(ce&&ce.status==="skipped"&&!(le===1080&&!String(ce.error||"").startsWith("compat-v2"))){ye.push(ce);continue}if(ce&&ce.status==="done"&&ce.error==="audio-v2"){ye.push(ce);continue}if(ce&&ce.status==="done"&&(ce.attempts||0)<8){if(!q.has(j(U.shortCode,le))&&!(K&&K.code===U.shortCode&&K.quality===le)){let it={code:U.shortCode,quality:le,row:U,regenerate:!0};Oe?W.unshift(it):W.push(it),q.add(j(U.shortCode,le))}ye.push(ce);continue}if(ce&&(ce.status==="running"||ce.status==="queued")){if(ce.status==="queued"&&!q.has(j(U.shortCode,le))&&!(K&&K.code===U.shortCode&&K.quality===le))Oe?W.unshift({code:U.shortCode,quality:le,row:U}):W.push({code:U.shortCode,quality:le,row:U}),q.add(j(U.shortCode,le));else if(Oe&&ce.status==="queued"){let it=W.findIndex(we=>we.code===U.shortCode&&we.quality===le);it>0&&W.unshift(W.splice(it,1)[0])}ye.push(ce);continue}if(ce&&ce.status==="failed"&&(ce.attempts||0)>=3&&!ne&&!(Oe&&Date.now()-(ce.updatedAt||0)>5*6e4)){ye.push(ce);continue}let Ye=ce||{shareCode:U.shortCode,quality:le,attempts:0};if(Ye.status="queued",Ye.error="",Ye.progress=ce?.progress||0,await C.upsert(Ye).catch(()=>{}),!(K&&K.code===U.shortCode&&K.quality===le))if(q.has(j(U.shortCode,le))){if(Oe){let it=W.findIndex(we=>we.code===U.shortCode&&we.quality===le);it>0&&W.unshift(W.splice(it,1)[0])}}else Oe?W.unshift({code:U.shortCode,quality:le,row:U}):W.push({code:U.shortCode,quality:le,row:U}),q.add(j(U.shortCode,le));ye.push(Ye)}return se(1e3),ye}function se(U=5e3){re||(re=setTimeout(()=>{re=null,Te().catch(ne=>console.error("transcode pump:",ne.message))},U),re.unref&&re.unref())}async function Te(){if(z){Ee="paused-by-user";return}if(K||!W.length)return;let U=w(),ne=typeof U=="object"&&U.streaming||0,Oe=typeof U=="object"?U.active||0:U,ye=st=>!st.lockSkipUntil||st.lockSkipUntil<Date.now(),le=W.findIndex(st=>st.quality===1080&&ye(st));if(le<0&&(le=W.findIndex(st=>st.quality===720&&ye(st))),le<0&&(le=W.findIndex(ye)),le<0){Ee="shard-lock-held-by-other-line",se(3e4);return}let ce=le>=0?W[le].quality:W[0].quality,Ye=process.memoryUsage().rss/1048576,it=ne<=1&&Oe<=1&&Ye<450;if(!te&&(ne>0||Oe>=2)&&!it){Ee=`download-busy streaming=${ne} active=${Oe} rss=${Math.round(Ye)}MB next=${ce}`,se(3e4);return}if(Ye>(te?1200:620)){Ee="rss-high",se(3e4);return}Ee="";let we=le>0?W.splice(le,1)[0]:W.shift();q.delete(j(we.code,we.quality)),K={code:we.code,quality:we.quality,progress:0,startedAt:Date.now(),phase:"probe",outputBytes:0};try{let st=await C.get(we.code,we.quality,{withChunks:!1}).catch(()=>null);!we.regenerate&&st?.status==="done"?console.log("转码跳过：这一档已补好，不重复转",we.code,we.quality):(await g.withLock(`transcode:${we.code}:${we.quality}`,3e5,()=>he(we))).skipped&&(console.log("转码跳过：另一条线正在补同一档位，等顺序接管",we.code,we.quality),q.has(j(we.code,we.quality))||(W.push(we),q.add(j(we.code,we.quality))),we.lockSkipUntil=Date.now()+6e4,Ee="shard-lock-held-by-other-line",se(2e3))}catch(st){console.error("transcode job:",st.message)}finally{K=null,se(2e3)}}async function he({code:U,quality:ne,row:Oe,regenerate:ye=!1}){let le=await C.get(U,ne).catch(()=>null),ce=(le?.attempts||0)+1,Ye=await X();if(Ye||(await new Promise(Xe=>setTimeout(Xe,15e3)),Ye=await X()),!Ye){await C.upsert({shareCode:U,quality:ne,status:"queued",progress:0,error:"ffmpeg 正在安装，装好自动开始",attempts:ce-1}).catch(()=>{}),q.has(j(U,ne))||(W.push({code:U,quality:ne,row:Oe,regenerate:ye}),q.add(j(U,ne))),se(6e4);return}let it=b(Oe),we=await fe(Ye,it);if(ne===1080){if(we.compatible&&we.height&&we.height<=1080){await C.upsert({shareCode:U,quality:ne,status:"skipped",progress:100,error:"compat-v2:原画已兼容（H.264+双声道AAC），不用兼容档",attempts:0}).catch(()=>{});return}console.log(`兼容档需要生成 ${U}:`,we.incompatReasons.join("、")||"原画 "+we.height+"p 超 1080")}else if(we.height&&we.height<=ne){await C.upsert({shareCode:U,quality:ne,status:"skipped",progress:100,error:`原画只有 ${we.height}p，不用生成 ${ne}p`,attempts:0}).catch(()=>{});return}ye||await C.upsert({shareCode:U,quality:ne,status:"running",progress:0,error:"",attempts:ce}).catch(()=>{}),K&&(K.phase="transcoding"),console.log(`转码开始 ${U} ${ne}p 原画 ${we.width}x${we.height} 时长 ${Math.round(we.durationS)}s`);let st=String(Oe.fileName||"video").replace(/\.[a-z0-9]+$/i,""),yn=ne===1080?`${st}_兼容档.mp4`:`${st}_${ne}p.mp4`,en=[],Vn=0,_t=zf(F("nice")?"nice":Ye,F("nice")?["-n","19",Ye,...$s(it,ne)]:$s(it,ne),{stdio:["ignore","pipe","pipe"]}),Ta="",ds=0,ot=Date.now();_t.stderr.on("data",Xe=>{ot=Date.now(),Ta=(Ta+Xe.toString()).slice(-4e3);let G=Ri(Ta);we.durationS>0&&G>0&&(K.progress=Math.min(99,Math.round(G/we.durationS*100)),Date.now()-ds>3e4&&(ds=Date.now(),ye||C.upsert({shareCode:U,quality:ne,status:"running",progress:K.progress,attempts:ce}).catch(()=>{})))});let bn=[],za=0,Ve=null,Ar=async Xe=>{for(;za>=o||Xe&&za>0;){let G=Math.min(o,za),ke=[],Ne=G;for(;Ne>0;){let ua=bn[0];ua.length<=Ne?(ke.push(ua),bn.shift(),Ne-=ua.length):(ke.push(ua.subarray(0,Ne)),bn[0]=ua.subarray(Ne),Ne=0)}za-=G;let ta=Buffer.concat(ke,G),mt=null;for(let ua=0;ua<4;ua++)try{en.push(await i(ta,yn,"video/mp4")),mt=null;break}catch(Jn){mt=Jn,await new Promise(je=>setTimeout(je,3e3*(ua+1)))}if(mt)throw mt;Vn+=G}},xt=null,Be=!1,Cr=te?setInterval(()=>{try{let Xe=w(),G=typeof Xe=="object"?Xe.active||0:Xe,ke=typeof Xe=="object"&&(Xe.cap||Xe.maxConcurrent)||2;!Be&&G>=ke?(Be=!0,K&&(K.pausedForDownload=!0),_t.kill("SIGSTOP"),console.log(`转码暂停让下载 ${U} ${ne}p active=${G}/${ke}`)):Be&&G<ke&&(Be=!1,K&&(K.pausedForDownload=!1),ot=Date.now(),_t.kill("SIGCONT"),console.log(`转码恢复 ${U} ${ne}p active=${G}/${ke}`)),Be&&(ot=Date.now())}catch{}},1e4):null;Cr?.unref&&Cr.unref();let Xt=setInterval(()=>{if(!Be&&Date.now()-ot>18e4&&!Ve){Ve=new Error("转码卡住 180 秒无输出（输入分片拼装或解码挂起），已终止");try{_t.kill("SIGKILL")}catch{}}},15e3);Xt.unref&&Xt.unref();let tn=await new Promise(Xe=>{let G=Promise.resolve();_t.stdout.on("data",ke=>{ot=Date.now(),K&&(K.outputBytes=(K.outputBytes||0)+ke.length),bn.push(Buffer.from(ke)),za+=ke.length,za>=o&&!Ve&&(_t.stdout.pause(),G=G.then(()=>Ar(!1)).catch(Ne=>{Ve=Ne,_t.kill("SIGKILL")}).finally(()=>{_t.killed||_t.stdout.resume()}))}),_t.on("error",ke=>{Ve=Ve||ke,Xe(-1)}),_t.on("close",async(ke,Ne)=>{if(xt=Ne||null,clearInterval(Xt),Cr&&clearInterval(Cr),await G.catch(()=>{}),!Ve&&ke===0)try{await Ar(!0)}catch(ta){Ve=ta}Xe(ke)})});if(Ve||tn!==0||!en.length||Vn<1024){let Xe=Ve?Ve.message:`转码失败（ffmpeg 退出码 ${tn}${xt?" 信号 "+xt+(xt==="SIGKILL"?" 疑似内存不足被杀":""):""}）`+(Ta?"："+Ta.slice(-300).replace(/\s+/g," "):"");$={code:U,quality:ne,attempts:ce,exitCode:tn,signal:xt,progress:K?.progress||0,error:Xe.slice(0,400),at:new Date().toISOString()},console.error(`转码失败 ${U} ${ne}p:`,Xe),ye&&le&&le.status==="done"?await C.upsert({...le,attempts:ce}).catch(()=>{}):await C.upsert({shareCode:U,quality:ne,status:"failed",progress:K?.progress||0,error:Xe.slice(0,300),attempts:ce}).catch(()=>{});return}await C.upsert({shareCode:U,quality:ne,status:"done",progress:100,size:Vn,chunksJson:JSON.stringify(en),error:"audio-v2",attempts:ce}).catch(()=>{}),console.log(`转码完成 ${U} ${ne}p ${Math.round(Vn/1048576)}MB ${en.length} 片`)}async function xe(U){let ne=await C.list(U.shortCode,{withChunks:!1}).catch(()=>[]),Oe=new Map(ne.map(ye=>[ye.quality,ye]));return Rs.map(ye=>Oe.get(ye)||{shareCode:U.shortCode,quality:ye,status:"none",progress:0})}async function Ge(U){let ne=await p(U).catch(()=>[]);for(let Oe of ne.filter(ye=>m(ye.fileName,ye.mimeType)==="video"&&Number(ye.sizeBytes||0)>=5*1048576))await ie(Oe).catch(()=>{})}async function St(){if(z){Ee="paused-by-user",console.log("转码在本线暂停（TRANSCODE_WORKER="+(N||"未设")+" 本线="+B+"）");return}let U=d();U&&await U.$executeRawUnsafe("UPDATE file_variants SET status='queued', progress=0 WHERE status='running'").catch(()=>{}),console.log("转码在本线启用 worker="+B+"（单任务/下载优先/慢慢转）"),setTimeout(()=>Ge(te?60:20).catch(ne=>console.error("transcode init scan:",ne.message)),te?3e4:45e3).unref?.(),te&&setInterval(()=>Ge(60).catch(()=>{}),5*6e4).unref?.(),se(te?35e3:6e4),setInterval(()=>{W.length&&!K&&se(1e3)},2e4).unref?.()}return{QUALITIES:Rs,enqueueShare:ie,variantsFor:xe,init:St,getVariant:(U,ne)=>C.get(U,ne),health:()=>({ffmpeg:!!L(),paused:z,worker:B,transcodeWorker:N||null,enabledHere:!z,queued:W.length,waitReason:z?"paused-by-user":K?"":Ee,queueQualities:W.map(U=>U.quality),lastFailure:$,nextQuality:W.length?W.some(U=>U.quality===1080)?1080:W.some(U=>U.quality===720)?720:W[0].quality:null,running:K?{code:K.code,quality:K.quality,progress:K.progress,phase:K.phase||"",pausedForDownload:!!K.pausedForDownload,outputMB:Math.round((K.outputBytes||0)/1048576*10)/10,runningS:Math.round((Date.now()-K.startedAt)/1e3)}:null}),_test:{parseProbe:Ii,parseProgressTime:Ri,ffmpegArgs:$s,vstore:C,queue:W}}};mr.exports.QUALITIES=Rs;mr.exports.parseProbe=Ii;mr.exports.parseProgressTime=Ri;mr.exports.ffmpegArgs=$s});var $i=ct((gm,Id)=>{"use strict";Id.exports="data:image/webp;base64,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"});var Oi=ct((wm,Rd)=>{var Wf=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="hdsharpen" x="-5%" y="-5%" width="110%" height="110%">
    <feGaussianBlur stdDeviation="0.25" result="dn"/>
    <feConvolveMatrix in="dn" order="3" preserveAlpha="true"
      kernelMatrix="0 -0.08 0 -0.08 1.32 -0.08 0 -0.08 0"/>
  </filter></defs></svg>
  <div class="btnrow" id="cinemabar">
  <button type="button" class="qbtn" id="cinemabtn" aria-pressed="false">🎬 家庭影院模式：关</button>
  <button type="button" class="qbtn" id="hdbtn" aria-pressed="false">✨ HD 增强：关</button>
  <button type="button" class="qbtn" id="fsbtn" aria-pressed="false" title="全屏并自动转横屏，退出恢复">⛶ 横屏全屏</button>
  <span class="qnow" id="fsmodebar" title="全屏画面模式（点开折叠选择）"><button type="button" class="qbtn" id="fsmodeToggle" aria-expanded="false" title="画面模式，点开选择">🎞️ <span id="fsmodeNow">原屏</span> ▾</button><span id="fsmodeOpts">
  <button type="button" class="qbtn fsmode" data-fsmode="original" title="原屏：完整画面不裁切">🖼️ 原屏</button><button type="button" class="qbtn fsmode" data-fsmode="fill" title="填满：按 3200×1440（20:9）比例铺满">🔲 填满</button><button type="button" class="qbtn fsmode" data-fsmode="wide" title="宽屏填满：左右上下延伸到边缘拉伸铺满（可能轻微变形）">↔️ 宽屏</button><button type="button" class="qbtn fsmode" data-fsmode="manual" title="手动调试：拖动移位、双指缩放">✋ 手动</button><button type="button" class="qbtn fsmode" data-fsmode="custom" title="双手自定义满屏：双指横向拉宽、纵向拉高，单指拖动上下左右">🤲 自定义</button></span></span>
  <span class="qnow" id="cinemanow">虚拟环绕 · 低音增强 · 人声清晰</span>
  <style>@keyframes pingdot{0%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.72)}100%{opacity:1;transform:scale(1.18)}}
  #pingdot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#94a3b8;box-shadow:0 0 8px #94a3b8;animation:pingdot 1s ease-in-out infinite;vertical-align:middle;margin-right:6px}
  /* 全屏容器清掉卡片负边距/内边距（.sharecard .vwrap margin:-18/-10px 在全屏仍生效，
     会把画面顶偏留黑边），强制贴满视口四边；配合 viewport-fit=cover 延伸进挖孔区 */
  .vwrap:fullscreen,.vwrap:-webkit-full-screen{background:#000;display:flex;align-items:center;justify-content:center;position:fixed;inset:0;margin:0!important;padding:0!important;border:none;border-radius:0;width:100vw;width:100dvw;height:100vh;height:100dvh;max-width:none;max-height:none;overflow:visible!important}
  .vwrap:fullscreen video,.vwrap:-webkit-full-screen video{width:100%;height:100%;max-width:none;max-height:none!important;margin:0;padding:0;border:none;border-radius:0;object-fit:contain;background:#000}
  /* 填满：按用户手机 3200×1440（20:9）横屏比例，画面 cover 直接铺满实际屏幕四边裁切不变形。
     不再用 min() 舞台居中——视口因挖孔/导航栏略偏离 20:9 时舞台会缩一圈留黑边 */
  /* 挖孔超扫描：安卓横屏全屏会把视口缩进前置摄像头安全区，左边留一条黑边，
     viewport-fit=cover 在部分机型/浏览器不生效。用 env(safe-area-inset-*) 把画面
     向四边各外扩安全区宽度贴到物理边缘；env 读不到时 JS 再按 screen 与 inner 差值外扩 */
  .vwrap.fs-fill:fullscreen video,.vwrap.fs-fill:-webkit-full-screen video{position:absolute;left:calc(-1*env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(100dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:cover}
  /* 宽屏填满：画面大量向左外扩（8dvw）+挖孔超扫描，硬贴进前置摄像头那侧黑边，
     右边保持贴边（left 负多少 width 就加多少）；JS 再按实测差值+8% 外扩内联覆盖 */
  .vwrap.fs-wide:fullscreen video,.vwrap.fs-wide:-webkit-full-screen video{position:absolute;left:calc(-8dvw - env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(108dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:fill}
  .vwrap.fs-manual:fullscreen video,.vwrap.fs-manual:-webkit-full-screen video{object-fit:contain;touch-action:none;will-change:transform}
  /* 双手自定义满屏：以宽屏铺满为底，双指横拉调左右宽、纵拉调上下高，单指拖动移位，
     自己把四边拉到贴满（含摄像头侧）；transform-origin 居中，缩放+移位组合 */
  .vwrap.fs-custom:fullscreen video,.vwrap.fs-custom:-webkit-full-screen video{position:absolute;left:calc(-8dvw - env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(108dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:fill;touch-action:none;will-change:transform;transform-origin:center center}
  /* 自定义调节条：全屏底部小条，宽/高滑杆精调（双指捏合为主、滑杆兜底），跟浮层一起显隐 */
  #fscustombar{position:absolute;left:50%;transform:translateX(-50%);bottom:34px;z-index:5;display:none;gap:8px;align-items:center;background:rgba(4,18,38,.88);border:1px solid rgba(125,211,252,.45);border-radius:999px;padding:5px 12px;color:#dbeafe;font-size:10px;contain:layout paint;will-change:opacity;white-space:nowrap}
  .vwrap.fs-custom:fullscreen #fscustombar,.vwrap.fs-custom:-webkit-full-screen #fscustombar{display:flex}
  #fscustombar.hide{opacity:0;pointer-events:none}
  .vwrap.fs-locked #fscustombar{display:none!important}
  #fscustombar input[type=range]{width:86px;accent-color:#38bdf8;touch-action:manipulation}
  #fscustombar button{border:1px solid rgba(140,190,255,.4);background:rgba(10,35,70,.92);color:#dbeafe;border-radius:999px;padding:3px 8px;min-height:24px;font-size:10px;cursor:pointer;touch-action:manipulation}
  /* 全屏性能：去掉 SVG 锐化滤镜和影院暗角叠层（逐帧合成最吃 GPU，是切换/操作卡顿主因），
     只留便宜的色彩层；退出全屏自动恢复原效果 */
  body.hd-sharp .vwrap:fullscreen video,body.hd-sharp .vwrap:-webkit-full-screen video{filter:contrast(1.03) saturate(1.05) brightness(1.01)}
  body.cinema.hd-sharp .vwrap:fullscreen video,body.cinema.hd-sharp .vwrap:-webkit-full-screen video{filter:contrast(1.05) saturate(1.08) brightness(1.01)}
  body.cinema .vwrap:fullscreen::after,body.cinema .vwrap:-webkit-full-screen::after{display:none}
  /* 不能给全屏容器 contain:paint / overflow:hidden：会把向左外扩进挖孔区的画面裁掉，
     左边黑边就永远修不掉（上一版正是被它裁的）。只留 layout 隔离 */
  .vwrap:fullscreen,.vwrap:-webkit-full-screen{contain:layout;overflow:visible!important}
  /* 横屏区文字做小、图标点缀，排版紧凑不占地方 */
  #cinemabar #fsbtn{padding:3px 8px;min-height:26px;font-size:10.5px;border-radius:999px}
  #fsmodebar{display:inline-flex;align-items:center;gap:3px;padding:2px 3px;font-size:10.5px}
  #fsmodebar .fsmode,#fsmodeToggle{padding:3px 7px;min-height:24px;font-size:10px;border-radius:999px;line-height:1.2}
  /* 折叠式：默认只露当前档，点开才展开三档，选完自动收起 */
  #fsmodeOpts{display:none;align-items:center;gap:4px}
  #fsmodebar.open #fsmodeOpts{display:inline-flex}
  /* 浮层不用毛玻璃 backdrop-filter（盖在视频上逐帧模糊，卡顿+点按迟钝），改实底色；
     contain 隔离重绘，opacity 只走合成层 */
  #fsoverlay{position:absolute;top:8px;right:8px;z-index:5;display:none;gap:5px;align-items:center;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 44px);background:rgba(4,18,38,.88);border:1px solid rgba(125,211,252,.45);border-radius:999px;padding:3px 4px;contain:layout paint;will-change:opacity}
  .vwrap:fullscreen #fsoverlay,.vwrap:-webkit-full-screen #fsoverlay{display:flex}
  #fsoverlay.hide{opacity:0;pointer-events:none}
  #fsoverlay button{border:1px solid rgba(140,190,255,.4);background:rgba(10,35,70,.92);color:#dbeafe;border-radius:999px;padding:4px 8px;min-height:28px;font-size:10px;line-height:1.2;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  /* 小锁：很小一个，横屏全屏时左上角半透明常驻；锁定时只剩它，点它解锁 */
  #fslock{position:absolute;top:8px;left:8px;z-index:6;display:none;width:20px;height:20px;padding:0;border-radius:50%;border:1px solid rgba(140,190,255,.35);background:rgba(4,18,38,.55);color:#dbeafe;font-size:9px;line-height:1;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;opacity:.75;contain:layout paint}
  .vwrap:fullscreen #fslock,.vwrap:-webkit-full-screen #fslock{display:block}
  .vwrap.fs-locked #fslock{opacity:1;background:rgba(2,132,199,.85);border-color:#38bdf8}
  .vwrap.fs-locked #fsoverlay{opacity:0!important;pointer-events:none!important}
  #fsoverlay button.on{background:#0284c7;color:#fff;border-color:#38bdf8;font-weight:700}
  .fsmode.on{background:#0284c7!important;color:#fff!important}
  /* 详细统计（YouTube 式）：横屏全屏左上小面板，实测数据、每秒刷新，不挡手势 */
  #fsstats{position:absolute;top:36px;left:8px;z-index:4;display:none;max-width:min(80vw,370px);background:rgba(0,0,0,.74);color:#f1f5f9;border:1px solid rgba(125,211,252,.35);border-radius:8px;padding:8px 10px;font-size:11px;line-height:1.6;pointer-events:none;white-space:pre-line;contain:layout paint}
  .vwrap:fullscreen #fsstats.show,.vwrap:-webkit-full-screen #fsstats.show{display:block}
  .vwrap.fs-locked #fsstats{display:none!important}</style>
  <span class="qnow" id="pingnow" title="当前线路延迟（实测 ping）" style="padding:4px 9px;font-size:12px"><span id="pingdot"></span><span id="pingtxt">-- ms</span></span></div>
  <div class="btnrow" id="volbar"><span class="qnow" id="volnow">🔊 音量：100%</span>
  <input type="range" class="vol" id="volslider" min="0" max="160" step="5" value="100" aria-label="音量增益"></div>`,Xf=`
    // 音量增益：WebAudio GainNode 放大到 160%（+limiter 防削波），默认 100%，记住设置。
    // 懒初始化：没动过滑杆且记住的是 100% 时不接管音频，零影响；动了/记住非 100% 才接管。
    // 音画同步的独立音轨也走同一个增益（window.__gainConnect 由同步代码创建音轨时调用）。
    (function(){
      const slider=document.getElementById('volslider'),volnow=document.getElementById('volnow');
      const el=document.getElementById('player');
      if(!el)return;
      // 分享页默认直通：每次打开先 100%+影院关，不自动接管音频（电视台保持记住的设置）。
      // 之前记住的增益/影院一打开就接管，压缩抽吸+展宽混响正是忽大忽小、口型漂移的主因；
      // 需要时用户在本页手动开，关回 100%/影院关即回到直通路。
      const isShare=location.pathname.startsWith('/s/');
      let vol=isShare?100:Math.max(0,Math.min(160,parseInt(localStorage.getItem('volgain')||'100',10)||100));
      let cinema=isShare?false:localStorage.getItem('cinema-mode')==='1';
      const cinemaBtn=document.getElementById('cinemabtn'),cinemaNow=document.getElementById('cinemanow');
      let actx=null,gainNode=null,cinemaIn=null,bypassGain=null;const connected=new WeakSet();
      const cinemaLabel=()=>{
        document.body.classList.toggle('cinema',cinema);
        if(cinemaBtn){cinemaBtn.classList.toggle('on',cinema);
          cinemaBtn.setAttribute('aria-pressed',cinema?'true':'false');
          cinemaBtn.textContent=(cinema?'✓ ':'')+'🎬 家庭影院模式：'+(cinema?'开':'关');}
        if(cinemaNow)cinemaNow.textContent=cinema?'🎬 影院音效已开（虚拟环绕）':'默认直通 · 需要时开影院';
      };
      const label=()=>{if(volnow)volnow.textContent='🔊 音量：'+vol+'%'+(vol>100?'（增益）':vol===100&&!cinema?'（直通）':'');if(slider)slider.value=vol;};
      const connect=target=>{
        if(!actx||!target||connected.has(target))return;
        try{actx.createMediaElementSource(target).connect(gainNode);connected.add(target);}catch{}
      };
      window.__gainConnect=connect;
      const routeCinema=()=>{
        if(!actx||!cinemaIn||!bypassGain)return;
        const t=actx.currentTime;
        cinemaIn.gain.setTargetAtTime(cinema?1:0,t,0.05);
        bypassGain.gain.setTargetAtTime(cinema?0.5:1,t,0.05);
      };
      const ensure=()=>{
        if(actx){if(actx.state==='suspended')actx.resume().catch(()=>{});routeCinema();return true;}
        try{
          actx=new (window.AudioContext||window.webkitAudioContext)();
          gainNode=actx.createGain();gainNode.gain.value=vol/100;
          const comp=actx.createDynamicsCompressor();
          // 压缩只走影院路且更克制（2:1、慢攻慢放），防抽吸忽大忽小；
          // 直通路完全不进压缩器，只过 -1dB limiter 防增益削波，100% 时等于原生声音
          comp.threshold.value=-20;comp.ratio.value=2;comp.knee.value=24;
          comp.attack.value=0.03;comp.release.value=0.8;
          const limiter=actx.createDynamicsCompressor();
          limiter.threshold.value=-1;limiter.ratio.value=20;limiter.knee.value=0;
          limiter.attack.value=0.001;limiter.release.value=0.12;
          comp.connect(limiter);limiter.connect(actx.destination);
          bypassGain=actx.createGain();gainNode.connect(bypassGain);bypassGain.connect(limiter);
          cinemaIn=actx.createGain();gainNode.connect(cinemaIn);
          const bass=actx.createBiquadFilter();bass.type='lowshelf';bass.frequency.value=120;bass.gain.value=2.5;
          const voice=actx.createBiquadFilter();voice.type='peaking';voice.frequency.value=2500;voice.Q.value=0.9;voice.gain.value=2;
          const treble=actx.createBiquadFilter();treble.type='highshelf';treble.frequency.value=8000;treble.gain.value=1;
          cinemaIn.connect(bass);bass.connect(voice);voice.connect(treble);
          // 立体声展宽：L'=L+k(L-R), R'=R+k(R-L)，k=0.08 弱展宽，避免中置人声被抵消只剩配音
          const split=actx.createChannelSplitter(2),merge=actx.createChannelMerger(2),k=0.08;
          const gLL=actx.createGain(),gLR=actx.createGain(),gRL=actx.createGain(),gRR=actx.createGain();
          gLL.gain.value=1+k;gLR.gain.value=-k;gRL.gain.value=-k;gRR.gain.value=1+k;
          treble.connect(split);
          split.connect(gLL,0);split.connect(gRL,0);split.connect(gLR,1);split.connect(gRR,1);
          gLL.connect(merge,0,0);gLR.connect(merge,0,0);gRL.connect(merge,0,1);gRR.connect(merge,0,1);
          const cinemaOut=actx.createGain();cinemaOut.gain.value=0.65; // 与干声直通 0.5 混合，保留原音/人声
          merge.connect(cinemaOut);cinemaOut.connect(comp);
          // 适度混响：生成 1.2s 衰减脉冲，湿声 8%，营造空间感不糊
          try{
            const len=Math.floor(actx.sampleRate*0.8),imp=actx.createBuffer(2,len,actx.sampleRate);
            for(let ch=0;ch<2;ch++){const d=imp.getChannelData(ch);
              for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
            const verb=actx.createConvolver();verb.buffer=imp;
            const wet=actx.createGain();wet.gain.value=0.01;
            treble.connect(verb);verb.connect(wet);wet.connect(cinemaOut);
          }catch{}
          routeCinema();
          connect(el);connect(window.__syncAudioEl);
          if(actx.state==='suspended')actx.resume().catch(()=>{});
          return true;
        }catch{actx=null;return false;}
      };
      const apply=()=>{
        label();localStorage.setItem('volgain',String(vol));
        if(vol===100&&!cinema&&!actx)return; // 默认不动音频链
        // 跨域直连流接 WebAudio 会被浏览器静音（无 CORS）：不接管，提示开代理
        try{const src=el.currentSrc||el.src;
          // 分享页播放直链 /p/ 带 CORS 头且元素 crossorigin=anonymous，跨线路也能接管不静音；
          // 电视台直连跨域流没有 CORS，仍不接管
          if(src&&new URL(src,location.href).origin!==location.origin&&!new URL(src,location.href).pathname.startsWith('/p/')){
            if(cinemaNow)cinemaNow.textContent='⚠️ 直连跨域流不能开影院音效，开服务器代理转发即可';
            return;}}catch{}
        if(ensure())gainNode.gain.setTargetAtTime(vol/100,actx.currentTime,0.08);
        else el.volume=Math.min(1,vol/100); // WebAudio 不可用兜底（最高 100%）
      };
      if(slider)slider.addEventListener('input',()=>{vol=Math.max(0,Math.min(160,parseInt(slider.value,10)||100));apply();});
      if(cinemaBtn)cinemaBtn.addEventListener('click',()=>{
        cinema=!cinema;localStorage.setItem('cinema-mode',cinema?'1':'0');
        cinemaLabel();
        if(cinema||actx)apply(); // 开影院接管音效链；关时切回直通
      });
      // 记住的增益/影院模式：首次播放（用户手势）时接管
      el.addEventListener('play',()=>{if(vol!==100||cinema)apply();});
      cinemaLabel();label();
      // HD 增强：锐化+轻去噪（SVG 滤镜）+对比/饱和微调，可与影院模式叠加，记住设置。
      // SVG 滤镜在 iOS Safari 上对 video 可能异常，只在非 iOS 启用锐化层，色彩层全平台。
      let hd=localStorage.getItem('hd-enhance')==='1';
      const hdBtn=document.getElementById('hdbtn');
      const hdLabel=()=>{
        const ios=/iPad|iPhone|iPod/.test(navigator.userAgent);
        document.body.classList.toggle('hd',hd);
        document.body.classList.toggle('hd-sharp',hd&&!ios);
        if(hdBtn){hdBtn.classList.toggle('on',hd);
          hdBtn.setAttribute('aria-pressed',hd?'true':'false');
          hdBtn.textContent=(hd?'✓ ':'')+'✨ HD 增强：'+(hd?'开':'关');}
      };
      if(hdBtn)hdBtn.addEventListener('click',()=>{
        hd=!hd;localStorage.setItem('hd-enhance',hd?'1':'0');hdLabel();
      });
      hdLabel();
      // 线路延迟小圆点：实测 ping 当前线路 /ping 往返 ms（2 次取最小），
      // 切线路后自动重测，每 30 秒刷新；圆点动态闪烁：绿<=400 橙401-1000 红>1000。
      // 对应关系铁律（2026-12-18 用户报切到 IDX 还显示 Cloudflare 延迟）：
      // ①一切换立即把徽章改成「新线路 测速中…」灰点，绝不残留上一条的 ms/名称；
      // ②每次测速带序号+线路 id，旧测速晚到/中途切走直接作废，不覆盖新结果；
      // ③不再等 6 秒、不再因缓冲跳过（旧版正是这两条让旧值挂很久），
      //   ping 只是个小 JSON，900ms 后测 2 次不抢视频带宽。
      const pingEl=document.getElementById('pingnow');
      const pingDot=document.getElementById('pingdot'),pingTxt=document.getElementById('pingtxt');
      if(pingEl){
        const lineNames={was:'华盛顿',sfo:'旧金山',sin:'新加坡',dal:'达拉斯',fra:'法兰克福'};
        let pingSeq=0,pingTimer=null;
        const curLineId=()=>{if(window.__lineId)return window.__lineId;
          const sv=localStorage.getItem('play-line');
          // 记住的线路已被剔除（页面上没这个按钮）时按华盛顿测，不挂旧线路名
          return (sv&&document.querySelector('[data-line="'+sv+'"]'))?sv:'was';};
        const lineNameOf=id=>{const lb=document.querySelector('[data-line="'+id+'"]');
          return (lb&&lb.dataset.name)||lineNames[id]||id;};
        const showPending=id=>{if(pingTxt)pingTxt.textContent=lineNameOf(id)+' 测速中…';
          if(pingDot){pingDot.style.background='#94a3b8';pingDot.style.boxShadow='0 0 8px #94a3b8';}
          pingEl.style.color='';pingEl.style.borderColor='';};
        const measure=async()=>{
          if(document.hidden||document.fullscreenElement||document.webkitFullscreenElement)return;
          const mySeq=++pingSeq;
          const id=curLineId();
          const base=window.__lineBase||'';
          const still=()=>mySeq===pingSeq&&curLineId()===id;
          let best=null,opaque=false;
          // 外部线路（如 IDX 预览域名）的 /ping 可能不带 CORS 头，普通跨域
          // fetch 会被浏览器拦下报测不到；失败后改 no-cors 不透明请求再测
          // 一次真实往返（读不到响应内容，但往返时间是实测的）。
          for(let i=0;i<2;i++){
            if(!still())return;
            const url=base+'/ping?via='+encodeURIComponent(id)+'&r='+Date.now()+'_'+i;
            let t0=performance.now();
            try{await fetch(url,{cache:'no-store',mode:opaque?'no-cors':'cors'});}
            catch{
              if(!still())return;
              if(opaque)break;
              opaque=true;t0=performance.now();
              try{await fetch(url+'_nc',{cache:'no-store',mode:'no-cors'});}
              catch{break;}
            }
            if(!still())return; // 测速途中切了线路：旧结果作废，绝不覆盖新线路
            const ms=Math.round(performance.now()-t0);
            if(best===null||ms<best)best=ms;
          }
          if(!still())return;
          if(best===null){if(pingTxt)pingTxt.textContent=lineNameOf(id)+' 测不到';
            if(pingDot){pingDot.style.background='#94a3b8';pingDot.style.boxShadow='0 0 8px #94a3b8';}return;}
          if(pingTxt)pingTxt.textContent=lineNameOf(id)+' '+best+' ms';
          const c=best<=400?'#22c55e':best<=1000?'#f97316':'#ef4444';
          if(pingDot){pingDot.style.background=c;pingDot.style.boxShadow='0 0 10px '+c+',0 0 4px '+c;}
          pingEl.style.color=c;
          pingEl.style.borderColor=c+'88';
        };
        window.__measurePing=measure;
        // 切线路入口（分享页/电视台 apply 里调用，点按钮的兜底监听也在下面）：
        // 立即清旧值显示新线路测速中，900ms 后只测新线路。
        window.__pingLineChanged=id=>{
          pingSeq++; // 作废在途旧测速
          showPending(id||curLineId());
          clearTimeout(pingTimer);
          pingTimer=setTimeout(measure,900);
        };
        showPending(curLineId());
        setTimeout(measure,1200);
        setInterval(measure,60000); // 主控低频：延迟60秒测
        document.addEventListener('click',e=>{
          const b=e.target.closest&&e.target.closest('[data-line]');
          if(b&&!b.disabled)window.__pingLineChanged(b.dataset.line);
        });
      }
      // 横屏全屏：点按钮进全屏并锁定横屏（安卓 Chrome 支持；iOS 不支持锁方向，
      // 走原生全屏、手动转横屏），退出全屏自动解锁方向。分享页与电视台共用。
      const fsBtn=document.getElementById('fsbtn');
      if(fsBtn){
        if(!el||el.tagName!=='VIDEO'){fsBtn.style.display='none';const mb=document.getElementById('fsmodebar');if(mb)mb.style.display='none';}
        else{
          const wrap=el.closest('.vwrap')||el;
          // 三档画面：原屏(contain完整不裁) / 填满(3200×1440=20:9舞台cover铺满) / 手动调试
          // (捏合缩放1~3倍+拖动移位，双击或点「自动」复位)。记住选择。
          let fsMode=localStorage.getItem('fs-mode')||'original';
          if(!['original','fill','wide','manual','custom'].includes(fsMode))fsMode='original';
          let mScale=1,mX=0,mY=0,rafPending=false;
          // 双手自定义：左右宽 cSX / 上下高 cSY 独立缩放 + 移位 cX/cY，记住设置下次直接满屏
          let cSX=1,cSY=1,cX=0,cY=0;
          try{const saved=JSON.parse(localStorage.getItem('fs-custom')||'null');
            if(saved){cSX=Math.max(.5,Math.min(2.5,+saved.sx||1));cSY=Math.max(.5,Math.min(2.5,+saved.sy||1));
              cX=Math.max(-500,Math.min(500,+saved.x||0));cY=Math.max(-500,Math.min(500,+saved.y||0));}}catch{}
          const saveCustom=()=>{try{localStorage.setItem('fs-custom',JSON.stringify({sx:cSX,sy:cSY,x:cX,y:cY}));}catch{}};
          // 手势位移用 rAF 合并到一帧只写一次 transform（translate3d 走 GPU 合成），
          // 避免 pointermove 高频直写样式造成拖动卡顿/跟手迟钝
          const applyTransform=()=>{
            if(rafPending)return;rafPending=true;
            requestAnimationFrame(()=>{rafPending=false;
              el.style.transform=fsMode==='custom'
                ?'translate3d('+cX+'px,'+cY+'px,0) scale('+cSX+','+cSY+')'
                :(fsMode==='manual'&&(mScale!==1||mX||mY))
                ?'translate3d('+mX+'px,'+mY+'px,0) scale('+mScale+')':'';
            });
          };
          const autoFit=()=>{if(fsMode==='custom'){cSX=1;cSY=1;cX=0;cY=0;saveCustom();syncCustomBar();}
            mScale=1;mX=0;mY=0;applyTransform();}; // 手动/自定义自动复位
          // 挖孔超扫描（JS 兜底）：env(safe-area-inset-*) 读不到时，安卓仍可能把全屏
          // 视口缩进摄像头安全区、左边留黑边。按物理屏 screen 长短边与 innerWidth/Height
          // 的差值，把填满/宽屏画面向外扩到物理边缘；探针读到 insets 就按真实值分配，
          // 读不到时差值全给摄像头侧（横屏主方向 angle 90/未知=左侧，270=右侧）。
          const readInsets=()=>{
            try{
              const p=document.createElement('div');
              p.style.cssText='position:fixed;visibility:hidden;pointer-events:none;'
                +'padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);'
                +'padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)';
              document.body.appendChild(p);
              const cs=getComputedStyle(p);
              const v={l:parseFloat(cs.paddingLeft)||0,r:parseFloat(cs.paddingRight)||0,
                t:parseFloat(cs.paddingTop)||0,b:parseFloat(cs.paddingBottom)||0};
              p.remove();return v;
            }catch{return{l:0,r:0,t:0,b:0};}
          };
          const clearOverscan=()=>{el.style.left='';el.style.top='';el.style.width='';el.style.height='';};
          const applyOverscan=()=>{
            const inFsNow=!!(document.fullscreenElement||document.webkitFullscreenElement);
            if(!inFsNow||(fsMode!=='fill'&&fsMode!=='wide'&&fsMode!=='custom')){clearOverscan();return;}
            try{
              const iw=window.innerWidth||0,ih=window.innerHeight||0;
              if(!iw||!ih||iw<ih){clearOverscan();return;} // 只处理横屏
              const sw=(screen&&screen.width)||0,sh=(screen&&screen.height)||0;
              const fullW=Math.max(sw,sh),fullH=Math.min(sw,sh);
              let ins=readInsets();
              let diffW=Math.max(0,fullW-iw),diffH=Math.max(0,fullH-ih);
              // 探针值与差值取大者（CSS env 已外扩时 JS 内联同值覆盖，不重复叠加）
              let L=Math.max(ins.l,0),R=Math.max(ins.r,0),T=Math.max(ins.t,0),B=Math.max(ins.b,0);
              if(diffW>L+R){ // env 没报全：剩余差值给摄像头侧
                const rest=diffW-(L+R);
                const angle=(screen.orientation&&screen.orientation.angle);
                if(angle===270)R+=rest;else L+=rest;
              }
              if(diffH>T+B)B+=diffH-(T+B);
              // 宽屏再大量外扩：实测差值/env 在部分机型都报 0，黑边却还在（浏览器把
              // 全屏画面缩进安全区但不报告）。宽屏档无条件向摄像头侧多扩 8% 屏宽
              // （48~120px），硬贴进左边黑边；右边同步加宽保持贴边，拉伸多一点而已
              if(fsMode==='wide'||fsMode==='custom'){
                const extra=Math.max(48,Math.min(120,Math.round(iw*0.08)));
                const ang=(screen.orientation&&screen.orientation.angle);
                if(ang===270)R+=extra;else L+=extra;
              }
              if(!L&&!R&&!T&&!B){clearOverscan();return;}
              el.style.left=(-L)+'px';el.style.top=(-T)+'px';
              el.style.width=(iw+L+R)+'px';el.style.height=(ih+T+B)+'px';
            }catch{clearOverscan();}
          };
          const modeBar=document.getElementById('fsmodebar');
          const modeToggle=document.getElementById('fsmodeToggle');
          const modeNow=document.getElementById('fsmodeNow');
          const modeNames={original:'🖼️ 原屏',fill:'🔲 填满',wide:'↔️ 宽屏',manual:'✋ 手动',custom:'🤲 自定义'};
          if(modeToggle&&modeBar)modeToggle.addEventListener('click',()=>{
            const open=modeBar.classList.toggle('open');
            modeToggle.setAttribute('aria-expanded',open?'true':'false');
          });
          // 三档按钮只查一次缓存（浮层按钮建好后补进来），切换时不再全文档 querySelectorAll
          const modeBtns=[...document.querySelectorAll('[data-fsmode]')];
          let modeInited=false;
          const setMode=m=>{
            if(modeInited&&m===fsMode){ // 同档重复点不做无用功，防操作失灵感
              if(modeBar)modeBar.classList.remove('open');
              if(modeToggle)modeToggle.setAttribute('aria-expanded','false');
              return;
            }
            modeInited=true;
            fsMode=m;try{localStorage.setItem('fs-mode',m);}catch{}
            if(modeNow)modeNow.textContent=modeNames[m]||m;
            if(modeBar)modeBar.classList.remove('open'); // 选完自动折叠收起
            if(modeToggle)modeToggle.setAttribute('aria-expanded','false');
            wrap.classList.toggle('fs-fill',m==='fill');
            wrap.classList.toggle('fs-wide',m==='wide');
            wrap.classList.toggle('fs-manual',m==='manual');
            wrap.classList.toggle('fs-custom',m==='custom');
            if(m==='manual'||m==='custom')applyTransform();else autoFit();
            if(m==='custom')syncCustomBar();
            applyOverscan();
            modeBtns.forEach(b=>{
              const on=b.dataset.fsmode===m;
              b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
            });
          };
          modeBtns.forEach(b=>
            b.addEventListener('click',()=>setMode(b.dataset.fsmode)));
          // 全屏内浮层：切三档+自动复位+退出，点画面显示、2.5秒自动隐藏
          const overlay=document.createElement('div');overlay.id='fsoverlay';
          overlay.innerHTML='<button type="button" data-fsmode="original" title="原屏：完整画面不裁切">🖼️ 原屏</button>'
            +'<button type="button" data-fsmode="fill" title="填满：按 3200×1440（20:9）比例铺满">🔲 填满</button>'
            +'<button type="button" data-fsmode="wide" title="宽屏填满：左右上下延伸到边缘拉伸铺满">↔️ 宽屏</button>'
            +'<button type="button" data-fsmode="manual" title="手动调试：拖动移位、双指缩放">✋ 手动</button>'
            +'<button type="button" data-fsmode="custom" title="双手自定义满屏：双指横拉宽、纵拉高，单指拖动">🤲 自定义</button>'
            +'<button type="button" id="fsstatsbtn" title="查看详细统计：分辨率/帧/缓冲/连接速度">📊 详细</button>'
            +'<button type="button" id="fsauto" title="自动调试复位">✨ 自动</button>'
            +'<button type="button" id="fsexit">✕ 退出</button>';
          wrap.appendChild(overlay);
          // 自定义调节条：宽/高滑杆精调 + 复位；双指捏合是主操作，滑杆兜底对齐四边
          const customBar=document.createElement('div');customBar.id='fscustombar';
          customBar.innerHTML='<span>🤲 双指横拉宽·纵拉高·单指拖</span><label>↔宽 <input type="range" id="fscustomw" min="50" max="250" step="1" aria-label="左右宽度"></label><label>↕高 <input type="range" id="fscustomh" min="50" max="250" step="1" aria-label="上下高度"></label><button type="button" id="fscustomreset">复位</button>';
          wrap.appendChild(customBar);
          const customW=customBar.querySelector('#fscustomw'),customH=customBar.querySelector('#fscustomh');
          const syncCustomBar=()=>{if(customW)customW.value=Math.round(cSX*100);if(customH)customH.value=Math.round(cSY*100);};
          if(customW)customW.addEventListener('input',e=>{e.stopPropagation();cSX=Math.max(.5,Math.min(2.5,(+customW.value||100)/100));saveCustom();applyTransform();pokeOverlay();});
          if(customH)customH.addEventListener('input',e=>{e.stopPropagation();cSY=Math.max(.5,Math.min(2.5,(+customH.value||100)/100));saveCustom();applyTransform();pokeOverlay();});
          const customReset=customBar.querySelector('#fscustomreset');
          if(customReset)customReset.addEventListener('click',e=>{e.stopPropagation();autoFit();pokeOverlay();});
          customBar.addEventListener('pointerdown',e=>e.stopPropagation());
          overlay.querySelectorAll('[data-fsmode]').forEach(b=>{modeBtns.push(b);
            b.addEventListener('click',e=>{e.stopPropagation();setMode(b.dataset.fsmode);pokeOverlay();});});
          overlay.querySelector('#fsauto').addEventListener('click',e=>{e.stopPropagation();autoFit();pokeOverlay();});
          overlay.querySelector('#fsexit').addEventListener