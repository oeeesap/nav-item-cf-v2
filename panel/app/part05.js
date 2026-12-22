:uc,FORCE_RETRY_MS:pc,requeueStalled:Ca,cooldownUntil:mt,failTask:ea,isEngineDestroyedError:Fo,isTelegramRateLimit:dr,destroyBtClient:$u,uploadLocalFile:Lc,resolveTaskSharePage:Pe,resolveShareCached:Ct,sharePageOf:re,probeWatch:_n,probeWatchdogTick:mc,registerProbeWatch:hc,poll:ii,promoteDueAutoRetries:zo,promotePausedTasks:ur,pausedAutoQueueOf:qo,recoverRestartTasks:Oc,restartPriorityOf:Rn,queueRankOf:Es,queueTimeOf:Wo,queueDemotionOf:Nn,setQueueDemotion:Fr,sourceProbeOf:mn,setSourceProbe:xs,autoRetryOf:Zt,isHardFailure:jo,setAutoRetry:Ea,AUTO_RETRY_DELAY_MS:Po,SOURCE_PROBE_MS:_o,parseSpeedKBs:bs,BT_TRACKERS:Z,BT_PORT:ge,btAnnounceOpts:Ie,ensureBtClient:ie,getBtClient:de}}}});var Ld=ft(function(om,Sr){var It=require("fs"),vr=require("path"),Ad=require("crypto"),{spawn:Uf,execFile:_d}=require("child_process"),Ps=[1080,720,480],Pf={1080:{crf:20,maxrate:"6000k",bufsize:"12000k",audio:"160k"},720:{crf:22,maxrate:"2500k",bufsize:"5000k",audio:"128k"},480:{crf:23,maxrate:"1200k",bufsize:"2400k",audio:"96k"}};function Li(t){let e=String(t||""),n=e.match(/Duration:\s*(\d+):(\d+):([\d.]+)/),o=e.match(/Video:[^\n]*?(\d{2,5})x(\d{2,5})/),i=(e.match(/Video:\s*([a-z0-9_]+)/i)||[])[1]?.toLowerCase()||"",d=(e.match(/Audio:\s*([a-z0-9_]+)/i)||[])[1]?.toLowerCase()||"",p=(e.match(/Audio:[^\n]*?,\s*(\d+(?:\.\d+)?)\s*(?:Hz|kHz)[^\n]*?,\s*([^,\n]+)/i)||[])[2]?.trim().toLowerCase()||"",m=p==="mono"?1:p==="stereo"?2:p?(parseInt(p,10)||0)+(p.includes(".1")?1:0):0,g=(e.match(/Video:[^\n]*?,\s*([a-z0-9_]+)(?:\([^)]*\))?,\s*\d{2,5}x\d{2,5}/i)||[])[1]?.toLowerCase()||"",b=(e.match(/Input #0,\s*([^,]+),/)||[])[1]?.toLowerCase()||"",w=[];if(i&&i!=="h264")w.push("视频编码 "+i);if(g&&g!=="yuv420p")w.push("像素格式 "+g);if(d&&!["aac","mp3"].includes(d))w.push("音频编码 "+d);if(m>2)w.push("音频声道 "+p);if(b&&!/(mp4|mov|m4a)/.test(b))w.push("容器 "+b);return{durationS:n?Number(n[1])*3600+Number(n[2])*60+Number(n[3]):0,width:o?Number(o[1]):0,height:o?Number(o[2]):0,vcodec:i,acodec:d,achannels:m,pixFmt:g,container:b,compatible:w.length===0,incompatReasons:w}}function Ii(t){let e=[...String(t||"").matchAll(/time=(\d+):(\d+):([\d.]+)/g)];if(!e.length)return 0;let n=e[e.length-1];return Number(n[1])*3600+Number(n[2])*60+Number(n[3])}function js(t,e){let n=Pf[e];return["-hide_banner","-loglevel","info","-nostdin","-threads","1","-filter_threads","1","-reconnect","1","-reconnect_streamed","1","-reconnect_delay_max","5","-rw_timeout","60000000","-i",t,"-map","0:v:0","-map","0:a:0?","-sn","-dn","-vf",`scale=w=-2:h='min(${e},ih)':flags=bilinear`,"-c:v","libx264","-preset","ultrafast","-x264-params","threads=1:lookahead-threads=1:sliced-threads=0:ref=1:bframes=0:rc-lookahead=0","-profile:v","high","-level","4.1","-pix_fmt","yuv420p","-crf",String(n.crf),"-maxrate",n.maxrate,"-bufsize",n.bufsize,"-g","60","-keyint_min","60","-sc_threshold","0","-threads","1","-af","aresample=async=1000:first_pts=0,acompressor=threshold=0.14:ratio=2:attack=25:release=400:makeup=1.35,alimiter=limit=0.92:attack=5:release=100,aresample=48000","-c:a","aac","-b:a",n.audio,"-ac","2","-ar","48000","-fps_mode","cfr","-avoid_negative_ts","make_zero","-max_muxing_queue_size","1024","-movflags","frag_keyframe+empty_moov+default_base_moof","-frag_duration","4000000","-min_frag_duration","2000000","-f","mp4","pipe:1"]}var{createShardLock:jf}=Ns();Sr.exports=function(e){let{DATA_DIR:n,CHUNK_BYTES:o,sendChunkToTelegram:i,getPrisma:d,listShares:p,mediaKind:m}=e,g=e.shardLock||jf({getPrisma:d,ownerId:e.workerId||"was"}),b=e.inputUrlFor,w=e.isDownloadBusy||(()=>0),C=vr.join(n,"ffmpeg"),B=vr.join(C,"ffmpeg"),E=new Map,P=e.workerId||"was",I=String(process.env.TRANSCODE_WORKER||""),ae=!!I&&I===P,z=!(process.env.TRANSCODE_ENABLED==="1"||ae),X=[],H=new Set,G=null,Le="",O=null,M=null,oe=null,q=(F)=>["/usr/bin/","/usr/local/bin/","/bin/"].some((re)=>It.existsSync(re+F)),U=()=>It.existsSync(B)?B:q("ffmpeg")?"ffmpeg":null,V=(F,re)=>F+":"+re,_=new Map,A={async get(F,re,Pe){return(await this.list(F,Pe)).find((pe)=>pe.quality===Number(re))||null},async list(F,{withChunks:re=!0}={}){let Pe=_.get(F);if(Pe&&Date.now()-Pe.at<300000)return Pe.rows;let ve=d(),pe;if(ve){let ue=re?"id,share_code,quality,status,progress,size,chunks_json,error,attempts,updated_at":"id,share_code,quality,status,progress,size,'' AS chunks_json,error,attempts,updated_at";pe=(await ve.$queryRawUnsafe(`SELECT ${ue} FROM file_variants WHERE share_code=$1 ORDER BY quality DESC`,F).catch(()=>[])).map(Z)}else pe=[...E.values()].filter((ue)=>ue.shareCode===F);if(re&&pe.length&&pe.every((ue)=>ue.status==="done"))_.set(F,{at:Date.now(),rows:pe});return pe},async upsert(F){_.delete(F.shareCode);let re=d();if(re)await re.$executeRawUnsafe(`INSERT INTO file_variants (id,share_code,quality,status,progress,size,chunks_json,error,attempts,created_at,updated_at)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW(),NOW())
           ON CONFLICT (share_code,quality) DO UPDATE SET status=$4,progress=$5,size=$6,chunks_json=$7,error=$8,attempts=$9,updated_at=NOW()`,F.id||Ad.randomUUID(),F.shareCode,F.quality,F.status,F.progress||0,F.size!=null?BigInt(Math.round(F.size)):null,F.chunksJson||"",F.error||"",F.attempts||0);else E.set(V(F.shareCode,F.quality),{...F});return F}};function Z(F){return{id:F.id,shareCode:F.share_code,quality:Number(F.quality),status:F.status,progress:Number(F.progress||0),size:F.size!=null?Number(F.size):null,chunksJson:F.chunks_json||"",error:F.error||"",attempts:Number(F.attempts||0),updatedAt:F.updated_at?new Date(F.updated_at).getTime():0}}async function K(){if(U())return U();if(M)return M;return M=(async()=>{try{let F=It.statfsSync(n),re=F.bavail*F.bsize/1048576;if(re<220)throw Error(`持久卷只剩 ${Math.round(re)}MB，装不下 ffmpeg，转码跳过`);It.mkdirSync(C,{recursive:!0});let Pe=vr.join(C,"ffmpeg.tar.xz");console.log("下载 ffmpeg 静态包…");let ve=await fetch("https://johnvansickle.com/ffmpeg/releases/ffmpeg-release-amd64-static.tar.xz",{signal:AbortSignal.timeout(300000)});if(!ve.ok)throw Error("ffmpeg 下载失败 HTTP "+ve.status);if(It.writeFileSync(Pe,Buffer.from(await ve.arrayBuffer())),await new Promise((pe,ue)=>_d("tar",["-xJf",Pe,"-C",C,"--strip-components=1","--wildcards","*/ffmpeg"],{timeout:180000},(Ze)=>Ze?ue(Ze):pe())),It.rmSync(Pe,{force:!0}),It.existsSync(B))It.chmodSync(B,493);return console.log("ffmpeg 就绪:",U()),U()}catch(F){return console.error("ffmpeg 安装失败:",F.message),null}finally{M=null}})(),M}function ge(F,re){return new Promise((Pe)=>{_d(F,["-hide_banner","-rw_timeout","30000000","-i",re],{timeout:45000},(ve,pe,ue)=>Pe(Li(String(ue||"")+String(pe||""))))})}async function de(F,{force:re=!1,priority:Pe=!1}={}){if(!F||m(F.fileName,F.mimeType)!=="video")return[];if(z)return A.list(F.shortCode,{withChunks:!1}).catch(()=>[]);let ve=[];for(let pe of Ps){let ue=await A.get(F.shortCode,pe,{withChunks:!1}).catch(()=>null);if(ue&&ue.status==="skipped"&&!(pe===1080&&!String(ue.error||"").startsWith("compat-v2"))){ve.push(ue);continue}if(ue&&ue.status==="done"&&ue.error==="audio-v2"){ve.push(ue);continue}if(ue&&ue.status==="done"&&(ue.attempts||0)<8){if(!H.has(V(F.shortCode,pe))&&!(G&&G.code===F.shortCode&&G.quality===pe)){let pt={code:F.shortCode,quality:pe,row:F,regenerate:!0};if(Pe)X.unshift(pt);else X.push(pt);H.add(V(F.shortCode,pe))}ve.push(ue);continue}if(ue&&(ue.status==="running"||ue.status==="queued")){if(ue.status==="queued"&&!H.has(V(F.shortCode,pe))&&!(G&&G.code===F.shortCode&&G.quality===pe)){if(Pe)X.unshift({code:F.shortCode,quality:pe,row:F});else X.push({code:F.shortCode,quality:pe,row:F});H.add(V(F.shortCode,pe))}else if(Pe&&ue.status==="queued"){let pt=X.findIndex((ke)=>ke.code===F.shortCode&&ke.quality===pe);if(pt>0)X.unshift(X.splice(pt,1)[0])}ve.push(ue);continue}if(ue&&ue.status==="failed"&&(ue.attempts||0)>=3&&!re&&!(Pe&&Date.now()-(ue.updatedAt||0)>300000)){ve.push(ue);continue}let Ze=ue||{shareCode:F.shortCode,quality:pe,attempts:0};if(Ze.status="queued",Ze.error="",Ze.progress=ue?.progress||0,await A.upsert(Ze).catch(()=>{}),!(G&&G.code===F.shortCode&&G.quality===pe))if(H.has(V(F.shortCode,pe))){if(Pe){let pt=X.findIndex((ke)=>ke.code===F.shortCode&&ke.quality===pe);if(pt>0)X.unshift(X.splice(pt,1)[0])}}else{if(Pe)X.unshift({code:F.shortCode,quality:pe,row:F});else X.push({code:F.shortCode,quality:pe,row:F});H.add(V(F.shortCode,pe))}ve.push(Ze)}return ie(1000),ve}function ie(F=5000){if(oe)return;if(oe=setTimeout(()=>{oe=null,Ie().catch((re)=>console.error("transcode pump:",re.message))},F),oe.unref)oe.unref()}async function Ie(){if(z){Le="paused-by-user";return}if(G||!X.length)return;let F=w(),re=typeof F==="object"?F.streaming||0:0,Pe=typeof F==="object"?F.active||0:F,ve=(lt)=>!lt.lockSkipUntil||lt.lockSkipUntil<Date.now(),pe=X.findIndex((lt)=>lt.quality===1080&&ve(lt));if(pe<0)pe=X.findIndex((lt)=>lt.quality===720&&ve(lt));if(pe<0)pe=X.findIndex(ve);if(pe<0){Le="shard-lock-held-by-other-line",ie(30000);return}let ue=pe>=0?X[pe].quality:X[0].quality,Ze=process.memoryUsage().rss/1048576,pt=re<=1&&Pe<=1&&Ze<450;if(!ae&&(re>0||Pe>=2)&&!pt){Le=`download-busy streaming=${re} active=${Pe} rss=${Math.round(Ze)}MB next=${ue}`,ie(30000);return}if(Ze>(ae?1200:620)){Le="rss-high",ie(30000);return}Le="";let ke=pe>0?X.splice(pe,1)[0]:X.shift();H.delete(V(ke.code,ke.quality)),G={code:ke.code,quality:ke.quality,progress:0,startedAt:Date.now(),phase:"probe",outputBytes:0};try{let lt=await A.get(ke.code,ke.quality,{withChunks:!1}).catch(()=>null);if(!ke.regenerate&&lt?.status==="done")console.log("转码跳过：这一档已补好，不重复转",ke.code,ke.quality);else if((await g.withLock(`transcode:${ke.code}:${ke.quality}`,300000,()=>we(ke))).skipped){if(console.log("转码跳过：另一条线正在补同一档位，等顺序接管",ke.code,ke.quality),!H.has(V(ke.code,ke.quality)))X.push(ke),H.add(V(ke.code,ke.quality));ke.lockSkipUntil=Date.now()+60000,Le="shard-lock-held-by-other-line",ie(2000)}}catch(lt){console.error("transcode job:",lt.message)}finally{G=null,ie(2000)}}async function we({code:F,quality:re,row:Pe,regenerate:ve=!1}){let pe=await A.get(F,re).catch(()=>null),ue=(pe?.attempts||0)+1,Ze=await K();if(!Ze)await new Promise((Ye)=>setTimeout(Ye,15000)),Ze=await K();if(!Ze){if(await A.upsert({shareCode:F,quality:re,status:"queued",progress:0,error:"ffmpeg 正在安装，装好自动开始",attempts:ue-1}).catch(()=>{}),!H.has(V(F,re)))X.push({code:F,quality:re,row:Pe,regenerate:ve}),H.add(V(F,re));ie(60000);return}let pt=b(Pe),ke=await ge(Ze,pt);if(re===1080){if(ke.compatible&&ke.height&&ke.height<=1080){await A.upsert({shareCode:F,quality:re,status:"skipped",progress:100,error:"compat-v2:原画已兼容（H.264+双声道AAC），不用兼容档",attempts:0}).catch(()=>{});return}console.log(`兼容档需要生成 ${F}:`,ke.incompatReasons.join("、")||"原画 "+ke.height+"p 超 1080")}else if(ke.height&&ke.height<=re){await A.upsert({shareCode:F,quality:re,status:"skipped",progress:100,error:`原画只有 ${ke.height}p，不用生成 ${re}p`,attempts:0}).catch(()=>{});return}if(!ve)await A.upsert({shareCode:F,quality:re,status:"running",progress:0,error:"",attempts:ue}).catch(()=>{});if(G)G.phase="transcoding";console.log(`转码开始 ${F} ${re}p 原画 ${ke.width}x${ke.height} 时长 ${Math.round(ke.durationS)}s`);let lt=String(Pe.fileName||"video").replace(/\.[a-z0-9]+$/i,""),Tn=re===1080?`${lt}_兼容档.mp4`:`${lt}_${re}p.mp4`,dn=[],nr=0,Dt=Uf(q("nice")?"nice":Ze,q("nice")?["-n","19",Ze,...js(pt,re)]:js(pt,re),{stdio:["ignore","pipe","pipe"]}),$a="",ws=0,dt=Date.now();Dt.stderr.on("data",(Ye)=>{dt=Date.now(),$a=($a+Ye.toString()).slice(-4000);let Y=Ii($a);if(ke.durationS>0&&Y>0){if(G.progress=Math.min(99,Math.round(Y/ke.durationS*100)),Date.now()-ws>30000){if(ws=Date.now(),!ve)A.upsert({shareCode:F,quality:re,status:"running",progress:G.progress,attempts:ue}).catch(()=>{})}}});let Cn=[],Ja=0,et=null,Or=async(Ye)=>{while(Ja>=o||Ye&&Ja>0){let Y=Math.min(o,Ja),Ee=[],De=Y;while(De>0){let va=Cn[0];if(va.length<=De)Ee.push(va),Cn.shift(),De-=va.length;else Ee.push(va.subarray(0,De)),Cn[0]=va.subarray(De),De=0}Ja-=Y;let ia=Buffer.concat(Ee,Y),At=null;for(let va=0;va<4;va++)try{dn.push(await i(ia,Tn,"video/mp4")),At=null;break}catch(rr){At=rr,await new Promise((We)=>setTimeout(We,3000*(va+1)))}if(At)throw At;nr+=Y}},_t=null,Fe=!1,$r=ae?setInterval(()=>{try{let Ye=w(),Y=typeof Ye==="object"?Ye.active||0:Ye,Ee=typeof Ye==="object"?Ye.cap||Ye.maxConcurrent||2:2;if(!Fe&&Y>=Ee){if(Fe=!0,G)G.pausedForDownload=!0;Dt.kill("SIGSTOP"),console.log(`转码暂停让下载 ${F} ${re}p active=${Y}/${Ee}`)}else if(Fe&&Y<Ee){if(Fe=!1,G)G.pausedForDownload=!1;dt=Date.now(),Dt.kill("SIGCONT"),console.log(`转码恢复 ${F} ${re}p active=${Y}/${Ee}`)}if(Fe)dt=Date.now()}catch{}},1e4):null;if($r?.unref)$r.unref();let Qt=setInterval(()=>{if(!Fe&&Date.now()-dt>180000&&!et){et=Error("转码卡住 180 秒无输出（输入分片拼装或解码挂起），已终止");try{Dt.kill("SIGKILL")}catch{}}},15000);if(Qt.unref)Qt.unref();let un=await new Promise((Ye)=>{let Y=Promise.resolve();Dt.stdout.on("data",(Ee)=>{if(dt=Date.now(),G)G.outputBytes=(G.outputBytes||0)+Ee.length;if(Cn.push(Buffer.from(Ee)),Ja+=Ee.length,Ja>=o&&!et)Dt.stdout.pause(),Y=Y.then(()=>Or(!1)).catch((De)=>{et=De,Dt.kill("SIGKILL")}).finally(()=>{if(!Dt.killed)Dt.stdout.resume()})}),Dt.on("error",(Ee)=>{et=et||Ee,Ye(-1)}),Dt.on("close",async(Ee,De)=>{if(_t=De||null,clearInterval(Qt),$r)clearInterval($r);if(await Y.catch(()=>{}),!et&&Ee===0)try{await Or(!0)}catch(ia){et=ia}Ye(Ee)})});if(et||un!==0||!dn.length||nr<1024){let Ye=et?et.message:`转码失败（ffmpeg 退出码 ${un}${_t?" 信号 "+_t+(_t==="SIGKILL"?" 疑似内存不足被杀":""):""}）`+($a?"："+$a.slice(-300).replace(/\s+/g," "):"");if(O={code:F,quality:re,attempts:ue,exitCode:un,signal:_t,progress:G?.progress||0,error:Ye.slice(0,400),at:new Date().toISOString()},console.error(`转码失败 ${F} ${re}p:`,Ye),ve&&pe&&pe.status==="done")await A.upsert({...pe,attempts:ue}).catch(()=>{});else await A.upsert({shareCode:F,quality:re,status:"failed",progress:G?.progress||0,error:Ye.slice(0,300),attempts:ue}).catch(()=>{});return}await A.upsert({shareCode:F,quality:re,status:"done",progress:100,size:nr,chunksJson:JSON.stringify(dn),error:"audio-v2",attempts:ue}).catch(()=>{}),console.log(`转码完成 ${F} ${re}p ${Math.round(nr/1048576)}MB ${dn.length} 片`)}async function _e(F){let re=await A.list(F.shortCode,{withChunks:!1}).catch(()=>[]),Pe=new Map(re.map((ve)=>[ve.quality,ve]));return Ps.map((ve)=>Pe.get(ve)||{shareCode:F.shortCode,quality:ve,status:"none",progress:0})}async function Qe(F){let re=await p(F).catch(()=>[]);for(let Pe of re.filter((ve)=>m(ve.fileName,ve.mimeType)==="video"&&Number(ve.sizeBytes||0)>=5242880))await de(Pe).catch(()=>{})}async function Ct(){if(z){Le="paused-by-user",console.log("转码在本线暂停（TRANSCODE_WORKER="+(I||"未设")+" 本线="+P+"）");return}let F=d();if(F)await F.$executeRawUnsafe("UPDATE file_variants SET status='queued', progress=0 WHERE status='running'").catch(()=>{});if(console.log("转码在本线启用 worker="+P+"（单任务/下载优先/慢慢转）"),setTimeout(()=>Qe(ae?60:20).catch((re)=>console.error("transcode init scan:",re.message)),ae?30000:45000).unref?.(),ae)setInterval(()=>Qe(60).catch(()=>{}),300000).unref?.();ie(ae?35000:60000),setInterval(()=>{if(X.length&&!G)ie(1000)},20000).unref?.()}return{QUALITIES:Ps,enqueueShare:de,variantsFor:_e,init:Ct,getVariant:(F,re)=>A.get(F,re),health:()=>({ffmpeg:!!U(),paused:z,worker:P,transcodeWorker:I||null,enabledHere:!z,queued:X.length,waitReason:z?"paused-by-user":G?"":Le,queueQualities:X.map((F)=>F.quality),lastFailure:O,nextQuality:X.length?X.some((F)=>F.quality===1080)?1080:X.some((F)=>F.quality===720)?720:X[0].quality:null,running:G?{code:G.code,quality:G.quality,progress:G.progress,phase:G.phase||"",pausedForDownload:!!G.pausedForDownload,outputMB:Math.round((G.outputBytes||0)/1048576*10)/10,runningS:Math.round((Date.now()-G.startedAt)/1000)}:null}),_test:{parseProbe:Li,parseProgressTime:Ii,ffmpegArgs:js,vstore:A,queue:X}}};Sr.exports.QUALITIES=Ps;Sr.exports.parseProbe=Li;Sr.exports.parseProgressTime=Ii;Sr.exports.ffmpegArgs=js});var Ni=ft(function(im,Id){Id.exports="data:image/webp;base64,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"});var Ri=ft(function(cm,Nd){Nd.exports={cinemaBarHtml:`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="hdsharpen" x="-5%" y="-5%" width="110%" height="110%">
    <feGaussianBlur stdDeviation="0.25" result="dn"/>
    <feConvolveMatrix in="dn" order="3" preserveAlpha="true"
      kernelMatrix="0 -0.08 0 -0.08 1.32 -0.08 0 -0.08 0"/>
  </filter></defs></svg>
  <div class="btnrow" id="cinemabar">
  <button type="button" class="qbtn" id="cinemabtn" aria-pressed="false">\uD83C\uDFAC 家庭影院模式：关</button>
  <button type="button" class="qbtn" id="hdbtn" aria-pressed="false">✨ HD 增强：关</button>
  <button type="button" class="qbtn" id="fsbtn" aria-pressed="false" title="全屏并自动转横屏，退出恢复">⛶ 横屏全屏</button>
  <span class="qnow" id="fsmodebar" title="全屏画面模式（点开折叠选择）"><button type="button" class="qbtn" id="fsmodeToggle" aria-expanded="false" title="画面模式，点开选择">\uD83C\uDF9E️ <span id="fsmodeNow">原屏</span> ▾</button><span id="fsmodeOpts">
  <button type="button" class="qbtn fsmode" data-fsmode="original" title="原屏：完整画面不裁切">\uD83D\uDDBC️ 原屏</button><button type="button" class="qbtn fsmode" data-fsmode="fill" title="填满：按 3200×1440（20:9）比例铺满">\uD83D\uDD32 填满</button><button type="button" class="qbtn fsmode" data-fsmode="wide" title="宽屏填满：左右上下延伸到边缘拉伸铺满（可能轻微变形）">↔️ 宽屏</button><button type="button" class="qbtn fsmode" data-fsmode="manual" title="手动调试：拖动移位、双指缩放">✋ 手动</button><button type="button" class="qbtn fsmode" data-fsmode="custom" title="双手自定义满屏：双指横向拉宽、纵向拉高，单指拖动上下左右">\uD83E\uDD32 自定义</button></span></span>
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
  <div class="btnrow" id="volbar"><span class="qnow" id="volnow">\uD83D\uDD0A 音量：100%</span>
  <input type="range" class="vol" id="volslider" min="0" max="160" step="5" value="100" aria-label="音量增益"></div>`,cinemaScript:`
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
          cinemaBtn.textContent=(cinema?'✓ ':'')+'\uD83C\uDFAC 家庭影院模式：'+(cinema?'开':'关');}
        if(cinemaNow)cinemaNow.textContent=cinema?'\uD83C\uDFAC 影院音效已开（虚拟环绕）':'默认直通 · 需要时开影院';
      };
      const label=()=>{if(volnow)volnow.textContent='\uD83D\uDD0A 音量：'+vol+'%'+(vol>100?'（增益）':vol===100&&!cinema?'（直通）':'');if(slider)slider.value=vol;};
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
          const modeNames={original:'\uD83D\uDDBC️ 原屏',fill:'\uD83D\uDD32 填满',wide:'↔️ 宽屏',manual:'✋ 手动',custom:'\uD83E\uDD32 自定义'};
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
              if(modeToggle)modeTogg