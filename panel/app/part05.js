n,bigExclusiveGB:5,lastNoSourceAutoClean:ue.lastNoSourceAutoClean||null,sourceProbeLine:ue.sourceProbeLine||null,disk:vn(a),tmpDisk:vn("/tmp"),lastCleanup:ue.lastCleanup||null}),_test:{btTrackersFor:Ze,sanitizeMagnetForWorker:ne,sanitizeTorrentBuffer:xe,aria2ExcludeTrackersFor:_e,isDeadTracker:Ie,DEAD_TRACKER_HOSTS:De,makeStallTracker:Mn,spaceError:Sn,dirDiskBytes:Sa,parseAria2Summary:mu,isFilePhase:Il,aria2ErrorZh:Rl,shouldStream:ja,aria2KeepDownloadOf:Wo,BT_PORT:et,ARIA2_PORT:ht,ChunkUploader:mo,repairGap:Xl,reloadPersistedChunks:Vl,shardLock:ct,EvictStore:Ur,taskStore:$,runHttpStream:ac,runBtStream:nc,startStream:os,enqueueTask:Or,scheduleQueue:Xt,releaseTask:mt,activeTasks:Je,activeTaskInfo:Wt,reconcileActiveTasks:sp,running:gt,MAX_CONCURRENT:va,MAX_STREAM_CONCURRENT:Gs,startStream:os,notifyDoneOnce:Ua,resendLostDoneNotifications:oi,ensureAutoRepair:Zl,verifyShareChunks:Vu,saveStreamState:ir,taskCounts:()=>$.counts(),parsePartMet:rp,ed2kTransferPrefix:lc,isEd2kStream:Ko,smallStateOf:Js,backfillStateSmall:ip,taskKey:tn,sameTaskKey:ar,normalizeBtih:Ao,btihBase32:vm,findDuplicateKeeper:lo,dedupeDoneDuplicates:nr,noteDedupe:xt,listDedupeLog:vu,dedupeCount:Su,findHistoricalDuplicate:xn,auditHistoricalDuplicates:uo,normalizeHistoryName:Eu,historyFileKey:ti,overMax:kn,MAX_LABEL:en,isBigTask:vg,BIG_BYTES:Qu,runVideo:rc,ensureYtDlp:li,ytdlpCmd:Rr,cleanupStale:qo,assignWorker:Dt,onlineWorkers:Vs,ukSfoTrafficState:he,ukSfoCapWatchdog:le,UK_SFO_DAILY_CAP_BYTES:G,UK_SFO_CLAIM_BYTES:j,UK_SFO_STOP_BYTES:I,cfClaim:Ou,cfChunk:Bu,cfFinish:Du,cfFail:$u,cfEligible:Qe,CF_WORKER:te,p2pEligible:re,VPS_FILM:oe,UK_SFO:M,workerLoads:El,rebalanceQueuedAssignments:Tl,AUTO_WORKERS:Z,WORKER_CAPS:wt,WORKER_NAMES:lt,recoverAria2Exit13:Xu,mine:Pa,WORKER_ID:_,WORKER_MODE:K,makeStallTracker:Mn,STALL_DETECT_MS:cu,FORCE_RETRY_MS:_l,requeueStalled:nn,cooldownUntil:At,classifyFailedCleanup:ls,isNoSourceDead:go,isNoSourceAutoClean:ui,autoCleanupNoSource:wc,NO_SOURCE_GRACE_MS:gp,NO_SOURCE_AUTO_CLEAN_MODE:di,isRescueTask:fc,isRescuableError:up,isSharePageBadError:pp,listFailedCleanup:cr,cleanupFailedTasks:hp,requeueFailedTasks:fp,requeueRescueTasks:mp,failTask:Ea,isEngineDestroyedError:Ul,isTelegramRateLimit:po,destroyBtClient:ng,uploadLocalFile:Au,resolveTaskSharePage:Tr,resolveShareCached:Ja,sharePageOf:oo,probeWatch:_r,probeWatchdogTick:pu,registerProbeWatch:uu,poll:dc,promoteDueAutoRetries:zl,promotePausedTasks:fo,pausedAutoQueueOf:Hl,recoverRestartTasks:Ru,restartPriorityOf:or,queueRankOf:ri,queueTimeOf:ql,queueDemotionOf:Nr,setQueueDemotion:Jo,sourceProbeOf:rr,setSourceProbe:Qo,autoRetryOf:$t,isHardFailure:jl,isLegacySpaceOrExit1:Zo,setAutoRetry:ua,AUTO_RETRY_DELAY_MS:Pl,SOURCE_PROBE_MS:Al,parseSpeedKBs:Cr,calibratedSpeedKbs:Zs,BT_TRACKERS:Ce,btAnnounceOpts:na,ensureBtClient:Jt,getBtClient:Ot}}}});var Tm=it((dk,Co)=>{"use strict";var mr=require("fs"),dd=require("path"),bb=require("crypto"),{spawn:yb,execFile:Em}=require("child_process"),Ai=[1080,720,480],kb={1080:{crf:20,maxrate:"6000k",bufsize:"12000k",audio:"160k"},720:{crf:22,maxrate:"2500k",bufsize:"5000k",audio:"128k"},480:{crf:23,maxrate:"1200k",bufsize:"2400k",audio:"96k"}},vb="https://johnvansickle.com/ffmpeg/releases/ffmpeg-release-amd64-static.tar.xz";function ud(e){let t=String(e||""),a=t.match(/Duration:\s*(\d+):(\d+):([\d.]+)/),r=t.match(/Video:[^\n]*?(\d{2,5})x(\d{2,5})/),o=(t.match(/Video:\s*([a-z0-9_]+)/i)||[])[1]?.toLowerCase()||"",c=(t.match(/Audio:\s*([a-z0-9_]+)/i)||[])[1]?.toLowerCase()||"",u=(t.match(/Audio:[^\n]*?,\s*(\d+(?:\.\d+)?)\s*(?:Hz|kHz)[^\n]*?,\s*([^,\n]+)/i)||[])[2]?.trim().toLowerCase()||"",p=u==="mono"?1:u==="stereo"?2:u?(parseInt(u,10)||0)+(u.includes(".1")?1:0):0,f=(t.match(/Video:[^\n]*?,\s*([a-z0-9_]+)(?:\([^)]*\))?,\s*\d{2,5}x\d{2,5}/i)||[])[1]?.toLowerCase()||"",w=(t.match(/Input #0,\s*([^,]+),/)||[])[1]?.toLowerCase()||"",k=[];return o&&o!=="h264"&&k.push("\u89C6\u9891\u7F16\u7801 "+o),f&&f!=="yuv420p"&&k.push("\u50CF\u7D20\u683C\u5F0F "+f),c&&!["aac","mp3"].includes(c)&&k.push("\u97F3\u9891\u7F16\u7801 "+c),p>2&&k.push("\u97F3\u9891\u58F0\u9053 "+u),w&&!/(mp4|mov|m4a)/.test(w)&&k.push("\u5BB9\u5668 "+w),{durationS:a?Number(a[1])*3600+Number(a[2])*60+Number(a[3]):0,width:r?Number(r[1]):0,height:r?Number(r[2]):0,vcodec:o,acodec:c,achannels:p,pixFmt:f,container:w,compatible:k.length===0,incompatReasons:k}}function pd(e){let t=[...String(e||"").matchAll(/time=(\d+):(\d+):([\d.]+)/g)];if(!t.length)return 0;let a=t[t.length-1];return Number(a[1])*3600+Number(a[2])*60+Number(a[3])}function Ci(e,t){let a=kb[t];return["-hide_banner","-loglevel","info","-nostdin","-threads","1","-filter_threads","1","-reconnect","1","-reconnect_streamed","1","-reconnect_delay_max","5","-rw_timeout","60000000","-i",e,"-map","0:v:0","-map","0:a:0?","-sn","-dn","-vf",`scale=w=-2:h='min(${t},ih)':flags=bilinear`,"-c:v","libx264","-preset","ultrafast","-x264-params","threads=1:lookahead-threads=1:sliced-threads=0:ref=1:bframes=0:rc-lookahead=0","-profile:v","high","-level","4.1","-pix_fmt","yuv420p","-crf",String(a.crf),"-maxrate",a.maxrate,"-bufsize",a.bufsize,"-g","60","-keyint_min","60","-sc_threshold","0","-threads","1","-af","aresample=async=1000:first_pts=0,acompressor=threshold=0.14:ratio=2:attack=25:release=400:makeup=1.35,alimiter=limit=0.92:attack=5:release=100,aresample=48000","-c:a","aac","-b:a",a.audio,"-ac","2","-ar","48000","-fps_mode","cfr","-avoid_negative_ts","make_zero","-max_muxing_queue_size","1024","-movflags","frag_keyframe+empty_moov+default_base_moof","-frag_duration","4000000","-min_frag_duration","2000000","-f","mp4","pipe:1"]}var{createShardLock:Sb}=bi();Co.exports=function(t){let{DATA_DIR:a,CHUNK_BYTES:r,sendChunkToTelegram:o,getPrisma:c,listShares:u,mediaKind:p}=t,f=t.shardLock||Sb({getPrisma:c,ownerId:t.workerId||"was"}),w=t.inputUrlFor,k=t.isDownloadBusy||(()=>0),S=dd.join(a,"ffmpeg"),N=dd.join(S,"ffmpeg"),T=new Map,R=t.workerId||"was",B=String(process.env.TRANSCODE_WORKER||""),H=process.env.TRANSCODE_ENABLED==="1"&&R!=="idx",O=!H,W=[],X=new Set,U=null,ke="",F=null,_=null,K=null,Z=P=>["/usr/bin/","/usr/local/bin/","/bin/"].some(le=>mr.existsSync(le+P)),te=()=>mr.existsSync(N)?N:Z("ffmpeg")?"ffmpeg":null,oe=(P,le)=>P+":"+le,M=new Map,z={async get(P,le,Ce){return(await this.list(P,Ce)).find(Ie=>Ie.quality===Number(le))||null},async list(P,{withChunks:le=!0}={}){let Ce=M.get(P);if(Ce&&Date.now()-Ce.at<3e5)return Ce.rows;let De=c(),Ie;if(De){let Le=le?"id,share_code,quality,status,progress,size,chunks_json,error,attempts,updated_at":"id,share_code,quality,status,progress,size,'' AS chunks_json,error,attempts,updated_at";Ie=(await De.$queryRawUnsafe(`SELECT ${Le} FROM file_variants WHERE share_code=$1 ORDER BY quality DESC`,P).catch(()=>[])).map(re)}else Ie=[...T.values()].filter(Le=>Le.shareCode===P);return le&&Ie.length&&Ie.every(Le=>Le.status==="done")&&M.set(P,{at:Date.now(),rows:Ie}),Ie},async upsert(P){M.delete(P.shareCode);let le=c();return le?await le.$executeRawUnsafe(`INSERT INTO file_variants (id,share_code,quality,status,progress,size,chunks_json,error,attempts,created_at,updated_at)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW(),NOW())
           ON CONFLICT (share_code,quality) DO UPDATE SET status=$4,progress=$5,size=$6,chunks_json=$7,error=$8,attempts=$9,updated_at=NOW()`,P.id||bb.randomUUID(),P.shareCode,P.quality,P.status,P.progress||0,P.size!=null?BigInt(Math.round(P.size)):null,P.chunksJson||"",P.error||"",P.attempts||0):T.set(oe(P.shareCode,P.quality),{...P}),P}};function re(P){return{id:P.id,shareCode:P.share_code,quality:Number(P.quality),status:P.status,progress:Number(P.progress||0),size:P.size!=null?Number(P.size):null,chunksJson:P.chunks_json||"",error:P.error||"",attempts:Number(P.attempts||0),updatedAt:P.updated_at?new Date(P.updated_at).getTime():0}}async function D(){return te()?te():_||(_=(async()=>{try{let P=mr.statfsSync(a),le=P.bavail*P.bsize/1048576;if(le<220)throw new Error(`\u6301\u4E45\u5377\u53EA\u5269 ${Math.round(le)}MB\uFF0C\u88C5\u4E0D\u4E0B ffmpeg\uFF0C\u8F6C\u7801\u8DF3\u8FC7`);mr.mkdirSync(S,{recursive:!0});let Ce=dd.join(S,"ffmpeg.tar.xz");console.log("\u4E0B\u8F7D ffmpeg \u9759\u6001\u5305\u2026");let De=await fetch(vb,{signal:AbortSignal.timeout(3e5)});if(!De.ok)throw new Error("ffmpeg \u4E0B\u8F7D\u5931\u8D25 HTTP "+De.status);return mr.writeFileSync(Ce,Buffer.from(await De.arrayBuffer())),await new Promise((Ie,Le)=>Em("tar",["-xJf",Ce,"-C",S,"--strip-components=1","--wildcards","*/ffmpeg"],{timeout:18e4},Ze=>Ze?Le(Ze):Ie())),mr.rmSync(Ce,{force:!0}),mr.existsSync(N)&&mr.chmodSync(N,493),console.log("ffmpeg \u5C31\u7EEA:",te()),te()}catch(P){return console.error("ffmpeg \u5B89\u88C5\u5931\u8D25:",P.message),null}finally{_=null}})(),_)}function Y(P,le){return new Promise(Ce=>{Em(P,["-hide_banner","-rw_timeout","30000000","-i",le],{timeout:45e3},(De,Ie,Le)=>Ce(ud(String(Le||"")+String(Ie||""))))})}async function ce(P,{force:le=!1,priority:Ce=!1}={}){if(!P||p(P.fileName,P.mimeType)!=="video")return[];if(O)return z.list(P.shortCode,{withChunks:!1}).catch(()=>[]);let De=[];for(let Ie of Ai){let Le=await z.get(P.shortCode,Ie,{withChunks:!1}).catch(()=>null);if(Le&&Le.status==="skipped"&&!(Ie===1080&&!String(Le.error||"").startsWith("compat-v2"))){De.push(Le);continue}if(Le&&Le.status==="done"&&Le.error==="audio-v2"){De.push(Le);continue}if(Le&&Le.status==="done"&&(Le.attempts||0)<8){if(!X.has(oe(P.shortCode,Ie))&&!(U&&U.code===P.shortCode&&U.quality===Ie)){let C={code:P.shortCode,quality:Ie,row:P,regenerate:!0};Ce?W.unshift(C):W.push(C),X.add(oe(P.shortCode,Ie))}De.push(Le);continue}if(Le&&(Le.status==="running"||Le.status==="queued")){if(Le.status==="queued"&&!X.has(oe(P.shortCode,Ie))&&!(U&&U.code===P.shortCode&&U.quality===Ie))Ce?W.unshift({code:P.shortCode,quality:Ie,row:P}):W.push({code:P.shortCode,quality:Ie,row:P}),X.add(oe(P.shortCode,Ie));else if(Ce&&Le.status==="queued"){let C=W.findIndex(ne=>ne.code===P.shortCode&&ne.quality===Ie);C>0&&W.unshift(W.splice(C,1)[0])}De.push(Le);continue}if(Le&&Le.status==="failed"&&(Le.attempts||0)>=3&&!le&&!(Ce&&Date.now()-(Le.updatedAt||0)>5*6e4)){De.push(Le);continue}let Ze=Le||{shareCode:P.shortCode,quality:Ie,attempts:0};if(Ze.status="queued",Ze.error="",Ze.progress=Le?.progress||0,await z.upsert(Ze).catch(()=>{}),!(U&&U.code===P.shortCode&&U.quality===Ie))if(X.has(oe(P.shortCode,Ie))){if(Ce){let C=W.findIndex(ne=>ne.code===P.shortCode&&ne.quality===Ie);C>0&&W.unshift(W.splice(C,1)[0])}}else Ce?W.unshift({code:P.shortCode,quality:Ie,row:P}):W.push({code:P.shortCode,quality:Ie,row:P}),X.add(oe(P.shortCode,Ie));De.push(Ze)}return G(1e3),De}function G(P=5e3){K||(K=setTimeout(()=>{K=null,Se().catch(le=>console.error("transcode pump:",le.message))},P),K.unref&&K.unref())}async function Se(){if(O){ke="no-executor";return}if(U||!W.length)return;let P=k(),le=typeof P=="object"&&P.streaming||0,Ce=typeof P=="object"?P.active||0:P,De=ge=>!ge.lockSkipUntil||ge.lockSkipUntil<Date.now(),Ie=W.findIndex(ge=>ge.quality===1080&&De(ge));if(Ie<0&&(Ie=W.findIndex(ge=>ge.quality===720&&De(ge))),Ie<0&&(Ie=W.findIndex(De)),Ie<0){ke="shard-lock-held-by-other-line",G(3e4);return}let Le=Ie>=0?W[Ie].quality:W[0].quality,Ze=process.memoryUsage().rss/1048576,C=le<=1&&Ce<=1&&Ze<450;if(!H&&(le>0||Ce>=2)&&!C){ke=`download-busy streaming=${le} active=${Ce} rss=${Math.round(Ze)}MB next=${Le}`,G(3e4);return}if(Ze>(H?1200:620)){ke="rss-high",G(3e4);return}ke="";let ne=Ie>0?W.splice(Ie,1)[0]:W.shift();X.delete(oe(ne.code,ne.quality)),U={code:ne.code,quality:ne.quality,progress:0,startedAt:Date.now(),phase:"probe",outputBytes:0};try{let ge=await z.get(ne.code,ne.quality,{withChunks:!1}).catch(()=>null);!ne.regenerate&&ge?.status==="done"?console.log("\u8F6C\u7801\u8DF3\u8FC7\uFF1A\u8FD9\u4E00\u6863\u5DF2\u8865\u597D\uFF0C\u4E0D\u91CD\u590D\u8F6C",ne.code,ne.quality):(await f.withLock(`transcode:${ne.code}:${ne.quality}`,3e5,()=>j(ne))).skipped&&(console.log("\u8F6C\u7801\u8DF3\u8FC7\uFF1A\u53E6\u4E00\u6761\u7EBF\u6B63\u5728\u8865\u540C\u4E00\u6863\u4F4D\uFF0C\u7B49\u987A\u5E8F\u63A5\u7BA1",ne.code,ne.quality),X.has(oe(ne.code,ne.quality))||(W.push(ne),X.add(oe(ne.code,ne.quality))),ne.lockSkipUntil=Date.now()+6e4,ke="shard-lock-held-by-other-line",G(2e3))}catch(ge){console.error("transcode job:",ge.message)}finally{U=null,G(2e3)}}async function j({code:P,quality:le,row:Ce,regenerate:De=!1}){let Ie=await z.get(P,le).catch(()=>null),Le=(Ie?.attempts||0)+1,Ze=await D();if(Ze||(await new Promise(lt=>setTimeout(lt,15e3)),Ze=await D()),!Ze){await z.upsert({shareCode:P,quality:le,status:"queued",progress:0,error:"ffmpeg \u6B63\u5728\u5B89\u88C5\uFF0C\u88C5\u597D\u81EA\u52A8\u5F00\u59CB",attempts:Le-1}).catch(()=>{}),X.has(oe(P,le))||(W.push({code:P,quality:le,row:Ce,regenerate:De}),X.add(oe(P,le))),G(6e4);return}let C=w(Ce),ne=await Y(Ze,C);if(le===1080){if(ne.compatible&&ne.height&&ne.height<=1080){await z.upsert({shareCode:P,quality:le,status:"skipped",progress:100,error:"compat-v2:\u539F\u753B\u5DF2\u517C\u5BB9\uFF08H.264+\u53CC\u58F0\u9053AAC\uFF09\uFF0C\u4E0D\u7528\u517C\u5BB9\u6863",attempts:0}).catch(()=>{});return}console.log(`\u517C\u5BB9\u6863\u9700\u8981\u751F\u6210 ${P}:`,ne.incompatReasons.join("\u3001")||"\u539F\u753B "+ne.height+"p \u8D85 1080")}else if(ne.height&&ne.height<=le){await z.upsert({shareCode:P,quality:le,status:"skipped",progress:100,error:`\u539F\u753B\u53EA\u6709 ${ne.height}p\uFF0C\u4E0D\u7528\u751F\u6210 ${le}p`,attempts:0}).catch(()=>{});return}De||await z.upsert({shareCode:P,quality:le,status:"running",progress:0,error:"",attempts:Le}).catch(()=>{}),U&&(U.phase="transcoding"),console.log(`\u8F6C\u7801\u5F00\u59CB ${P} ${le}p \u539F\u753B ${ne.width}x${ne.height} \u65F6\u957F ${Math.round(ne.durationS)}s`);let ge=String(Ce.fileName||"video").replace(/\.[a-z0-9]+$/i,""),we=le===1080?`${ge}_\u517C\u5BB9\u6863.mp4`:`${ge}_${le}p.mp4`,xe=[],_e=0,Be=yb(Z("nice")?"nice":Ze,Z("nice")?["-n","19",Ze,...Ci(C,le)]:Ci(C,le),{stdio:["ignore","pipe","pipe"]}),et="",ht=0,Ot=Date.now();Be.stderr.on("data",lt=>{Ot=Date.now(),et=(et+lt.toString()).slice(-4e3);let St=pd(et);ne.durationS>0&&St>0&&(U.progress=Math.min(99,Math.round(St/ne.durationS*100)),Date.now()-ht>3e4&&(ht=Date.now(),De||z.upsert({shareCode:P,quality:le,status:"running",progress:U.progress,attempts:Le}).catch(()=>{})))});let Jt=[],na=0,Qe=null,_t=async lt=>{for(;na>=r||lt&&na>0;){let St=Math.min(r,na),ct=[],Bt=St;for(;Bt>0;){let ka=Jt[0];ka.length<=Bt?(ct.push(ka),Jt.shift(),Bt-=ka.length):(ct.push(ka.subarray(0,Bt)),Jt[0]=ka.subarray(Bt),Bt=0)}na-=St;let Na=Buffer.concat(ct,St),Zn=null;for(let ka=0;ka<4;ka++)try{xe.push(await o(Na,we,"video/mp4")),Zn=null;break}catch(Bn){Zn=Bn,await new Promise(Qa=>setTimeout(Qa,3e3*(ka+1)))}if(Zn)throw Zn;_e+=St}},Ya=null,Ja=!1,ro=H?setInterval(()=>{try{let lt=k(),St=typeof lt=="object"?lt.active||0:lt,ct=typeof lt=="object"&&(lt.cap||lt.maxConcurrent)||2;!Ja&&St>=ct?(Ja=!0,U&&(U.pausedForDownload=!0),Be.kill("SIGSTOP"),console.log(`\u8F6C\u7801\u6682\u505C\u8BA9\u4E0B\u8F7D ${P} ${le}p active=${St}/${ct}`)):Ja&&St<ct&&(Ja=!1,U&&(U.pausedForDownload=!1),Ot=Date.now(),Be.kill("SIGCONT"),console.log(`\u8F6C\u7801\u6062\u590D ${P} ${le}p active=${St}/${ct}`)),Ja&&(Ot=Date.now())}catch{}},1e4):null;ro?.unref&&ro.unref();let oo=setInterval(()=>{if(!Ja&&Date.now()-Ot>18e4&&!Qe){Qe=new Error("\u8F6C\u7801\u5361\u4F4F 180 \u79D2\u65E0\u8F93\u51FA\uFF08\u8F93\u5165\u5206\u7247\u62FC\u88C5\u6216\u89E3\u7801\u6302\u8D77\uFF09\uFF0C\u5DF2\u7EC8\u6B62");try{Be.kill("SIGKILL")}catch{}}},15e3);oo.unref&&oo.unref();let Tr=await new Promise(lt=>{let St=Promise.resolve();Be.stdout.on("data",ct=>{Ot=Date.now(),U&&(U.outputBytes=(U.outputBytes||0)+ct.length),Jt.push(Buffer.from(ct)),na+=ct.length,na>=r&&!Qe&&(Be.stdout.pause(),St=St.then(()=>_t(!1)).catch(Bt=>{Qe=Bt,Be.kill("SIGKILL")}).finally(()=>{Be.killed||Be.stdout.resume()}))}),Be.on("error",ct=>{Qe=Qe||ct,lt(-1)}),Be.on("close",async(ct,Bt)=>{if(Ya=Bt||null,clearInterval(oo),ro&&clearInterval(ro),await St.catch(()=>{}),!Qe&&ct===0)try{await _t(!0)}catch(Na){Qe=Na}lt(ct)})});if(Qe||Tr!==0||!xe.length||_e<1024){let lt=Qe?Qe.message:`\u8F6C\u7801\u5931\u8D25\uFF08ffmpeg \u9000\u51FA\u7801 ${Tr}${Ya?" \u4FE1\u53F7 "+Ya+(Ya==="SIGKILL"?" \u7591\u4F3C\u5185\u5B58\u4E0D\u8DB3\u88AB\u6740":""):""}\uFF09`+(et?"\uFF1A"+et.slice(-300).replace(/\s+/g," "):"");F={code:P,quality:le,attempts:Le,exitCode:Tr,signal:Ya,progress:U?.progress||0,error:lt.slice(0,400),at:new Date().toISOString()},console.error(`\u8F6C\u7801\u5931\u8D25 ${P} ${le}p:`,lt),De&&Ie&&Ie.status==="done"?await z.upsert({...Ie,attempts:Le}).catch(()=>{}):await z.upsert({shareCode:P,quality:le,status:"failed",progress:U?.progress||0,error:lt.slice(0,300),attempts:Le}).catch(()=>{});return}await z.upsert({shareCode:P,quality:le,status:"done",progress:100,size:_e,chunksJson:JSON.stringify(xe),error:"audio-v2",attempts:Le}).catch(()=>{}),console.log(`\u8F6C\u7801\u5B8C\u6210 ${P} ${le}p ${Math.round(_e/1048576)}MB ${xe.length} \u7247`)}async function I(P){let le=await z.list(P.shortCode,{withChunks:!1}).catch(()=>[]),Ce=new Map(le.map(De=>[De.quality,De]));return Ai.map(De=>Ce.get(De)||{shareCode:P.shortCode,quality:De,status:"none",progress:0})}async function Q(P){let le=await u(P).catch(()=>[]);for(let Ce of le.filter(De=>p(De.fileName,De.mimeType)==="video"&&Number(De.sizeBytes||0)>=5*1048576))await ce(Ce).catch(()=>{})}async function he(){if(O){ke="no-executor",console.log("\u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF082026-12-23 \u5DF2\u4ECE idx \u632A\u8D70\u5F85\u5B9A\u65B0\u5BB6\uFF0C\u672C\u7EBF="+R+" \u4E0D\u9886\u8F6C\u7801\uFF09");return}let P=c();P&&await P.$executeRawUnsafe("UPDATE file_variants SET status='queued', progress=0 WHERE status='running'").catch(()=>{}),console.log("\u8F6C\u7801\u5728\u672C\u7EBF\u542F\u7528 worker="+R+"\uFF08\u5355\u4EFB\u52A1/\u4E0B\u8F7D\u4F18\u5148/\u6162\u6162\u8F6C\uFF09"),setTimeout(()=>Q(H?60:20).catch(le=>console.error("transcode init scan:",le.message)),H?3e4:45e3).unref?.(),H&&setInterval(()=>Q(60).catch(()=>{}),5*6e4).unref?.(),G(H?35e3:6e4),setInterval(()=>{W.length&&!U&&G(1e3)},2e4).unref?.()}return{QUALITIES:Ai,enqueueShare:ce,variantsFor:I,init:he,getVariant:(P,le)=>z.get(P,le),health:()=>({ffmpeg:!!te(),paused:O,worker:R,transcodeWorker:B||null,enabledHere:!O,executor:O?null:R,note:O?"\u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF082026-12-23 \u5DF2\u4ECE idx \u632A\u8D70\uFF0C\u5F85\u5B9A\u65B0\u5BB6\uFF1B\u5DF2\u6709\u6863\u4F4D\u7167\u5E38\u64AD\uFF0C\u539F\u753B\u4E0D\u53D7\u5F71\u54CD\uFF09":"",queued:W.length,waitReason:O?"no-executor":U?"":ke,queueQualities:W.map(P=>P.quality),lastFailure:F,nextQuality:W.length?W.some(P=>P.quality===1080)?1080:W.some(P=>P.quality===720)?720:W[0].quality:null,running:U?{code:U.code,quality:U.quality,progress:U.progress,phase:U.phase||"",pausedForDownload:!!U.pausedForDownload,outputMB:Math.round((U.outputBytes||0)/1048576*10)/10,runningS:Math.round((Date.now()-U.startedAt)/1e3)}:null}),_test:{parseProbe:ud,parseProgressTime:pd,ffmpegArgs:Ci,vstore:z,queue:W}}};Co.exports.QUALITIES=Ai;Co.exports.parseProbe=ud;Co.exports.parseProgressTime=pd;Co.exports.ffmpegArgs=Ci});var fd=it((uk,_m)=>{"use strict";_m.exports="data:image/webp;base64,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"});var md=it((pk,Am)=>{var xb=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="hdsharpen" x="-5%" y="-5%" width="110%" height="110%">
    <feGaussianBlur stdDeviation="0.25" result="dn"/>
    <feConvolveMatrix in="dn" order="3" preserveAlpha="true"
      kernelMatrix="0 -0.08 0 -0.08 1.32 -0.08 0 -0.08 0"/>
  </filter></defs></svg>
  <div class="btnrow" id="cinemabar">
  <button type="button" class="qbtn" id="cinemabtn" aria-pressed="false">\u{1F3AC} \u5BB6\u5EAD\u5F71\u9662\u6A21\u5F0F\uFF1A\u5173</button>
  <button type="button" class="qbtn" id="hdbtn" aria-pressed="false">\u2728 HD \u589E\u5F3A\uFF1A\u5173</button>
  <button type="button" class="qbtn" id="fsbtn" aria-pressed="false" title="\u5168\u5C4F\u5E76\u81EA\u52A8\u8F6C\u6A2A\u5C4F\uFF0C\u9000\u51FA\u6062\u590D">\u26F6 \u6A2A\u5C4F\u5168\u5C4F</button>
  <span class="qnow" id="fsmodebar" title="\u5168\u5C4F\u753B\u9762\u6A21\u5F0F\uFF08\u70B9\u5F00\u6298\u53E0\u9009\u62E9\uFF09"><button type="button" class="qbtn" id="fsmodeToggle" aria-expanded="false" title="\u753B\u9762\u6A21\u5F0F\uFF0C\u70B9\u5F00\u9009\u62E9">\u{1F39E}\uFE0F <span id="fsmodeNow">\u539F\u5C4F</span> \u25BE</button><span id="fsmodeOpts">
  <button type="button" class="qbtn fsmode" data-fsmode="original" title="\u539F\u5C4F\uFF1A\u5B8C\u6574\u753B\u9762\u4E0D\u88C1\u5207">\u{1F5BC}\uFE0F \u539F\u5C4F</button><button type="button" class="qbtn fsmode" data-fsmode="fill" title="\u586B\u6EE1\uFF1A\u6309 3200\xD71440\uFF0820:9\uFF09\u6BD4\u4F8B\u94FA\u6EE1">\u{1F532} \u586B\u6EE1</button><button type="button" class="qbtn fsmode" data-fsmode="wide" title="\u5BBD\u5C4F\u586B\u6EE1\uFF1A\u5DE6\u53F3\u4E0A\u4E0B\u5EF6\u4F38\u5230\u8FB9\u7F18\u62C9\u4F38\u94FA\u6EE1\uFF08\u53EF\u80FD\u8F7B\u5FAE\u53D8\u5F62\uFF09">\u2194\uFE0F \u5BBD\u5C4F</button><button type="button" class="qbtn fsmode" data-fsmode="manual" title="\u624B\u52A8\u8C03\u8BD5\uFF1A\u62D6\u52A8\u79FB\u4F4D\u3001\u53CC\u6307\u7F29\u653E">\u270B \u624B\u52A8</button><button type="button" class="qbtn fsmode" data-fsmode="custom" title="\u53CC\u624B\u81EA\u5B9A\u4E49\u6EE1\u5C4F\uFF1A\u53CC\u6307\u6A2A\u5411\u62C9\u5BBD\u3001\u7EB5\u5411\u62C9\u9AD8\uFF0C\u5355\u6307\u62D6\u52A8\u4E0A\u4E0B\u5DE6\u53F3">\u{1F932} \u81EA\u5B9A\u4E49</button></span></span>
  <span class="qnow" id="cinemanow">\u865A\u62DF\u73AF\u7ED5 \xB7 \u4F4E\u97F3\u589E\u5F3A \xB7 \u4EBA\u58F0\u6E05\u6670</span>
  <style>@keyframes pingdot{0%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.72)}100%{opacity:1;transform:scale(1.18)}}
  #pingdot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#94a3b8;box-shadow:0 0 8px #94a3b8;animation:pingdot 1s ease-in-out infinite;vertical-align:middle;margin-right:6px}
  /* \u5168\u5C4F\u5BB9\u5668\u6E05\u6389\u5361\u7247\u8D1F\u8FB9\u8DDD/\u5185\u8FB9\u8DDD\uFF08.sharecard .vwrap margin:-18/-10px \u5728\u5168\u5C4F\u4ECD\u751F\u6548\uFF0C
     \u4F1A\u628A\u753B\u9762\u9876\u504F\u7559\u9ED1\u8FB9\uFF09\uFF0C\u5F3A\u5236\u8D34\u6EE1\u89C6\u53E3\u56DB\u8FB9\uFF1B\u914D\u5408 viewport-fit=cover \u5EF6\u4F38\u8FDB\u6316\u5B54\u533A */
  .vwrap:fullscreen,.vwrap:-webkit-full-screen{background:#000;display:flex;align-items:center;justify-content:center;position:fixed;inset:0;margin:0!important;padding:0!important;border:none;border-radius:0;width:100vw;width:100dvw;height:100vh;height:100dvh;max-width:none;max-height:none;overflow:visible!important}
  .vwrap:fullscreen video,.vwrap:-webkit-full-screen video{width:100%;height:100%;max-width:none;max-height:none!important;margin:0;padding:0;border:none;border-radius:0;object-fit:contain;background:#000}
  /* \u586B\u6EE1\uFF1A\u6309\u7528\u6237\u624B\u673A 3200\xD71440\uFF0820:9\uFF09\u6A2A\u5C4F\u6BD4\u4F8B\uFF0C\u753B\u9762 cover \u76F4\u63A5\u94FA\u6EE1\u5B9E\u9645\u5C4F\u5E55\u56DB\u8FB9\u88C1\u5207\u4E0D\u53D8\u5F62\u3002
     \u4E0D\u518D\u7528 min() \u821E\u53F0\u5C45\u4E2D\u2014\u2014\u89C6\u53E3\u56E0\u6316\u5B54/\u5BFC\u822A\u680F\u7565\u504F\u79BB 20:9 \u65F6\u821E\u53F0\u4F1A\u7F29\u4E00\u5708\u7559\u9ED1\u8FB9 */
  /* \u6316\u5B54\u8D85\u626B\u63CF\uFF1A\u5B89\u5353\u6A2A\u5C4F\u5168\u5C4F\u4F1A\u628A\u89C6\u53E3\u7F29\u8FDB\u524D\u7F6E\u6444\u50CF\u5934\u5B89\u5168\u533A\uFF0C\u5DE6\u8FB9\u7559\u4E00\u6761\u9ED1\u8FB9\uFF0C
     viewport-fit=cover \u5728\u90E8\u5206\u673A\u578B/\u6D4F\u89C8\u5668\u4E0D\u751F\u6548\u3002\u7528 env(safe-area-inset-*) \u628A\u753B\u9762
     \u5411\u56DB\u8FB9\u5404\u5916\u6269\u5B89\u5168\u533A\u5BBD\u5EA6\u8D34\u5230\u7269\u7406\u8FB9\u7F18\uFF1Benv \u8BFB\u4E0D\u5230\u65F6 JS \u518D\u6309 screen \u4E0E inner \u5DEE\u503C\u5916\u6269 */
  .vwrap.fs-fill:fullscreen video,.vwrap.fs-fill:-webkit-full-screen video{position:absolute;left:calc(-1*env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(100dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:cover}
  /* \u5BBD\u5C4F\u586B\u6EE1\uFF1A\u753B\u9762\u5927\u91CF\u5411\u5DE6\u5916\u6269\uFF088dvw\uFF09+\u6316\u5B54\u8D85\u626B\u63CF\uFF0C\u786C\u8D34\u8FDB\u524D\u7F6E\u6444\u50CF\u5934\u90A3\u4FA7\u9ED1\u8FB9\uFF0C
     \u53F3\u8FB9\u4FDD\u6301\u8D34\u8FB9\uFF08left \u8D1F\u591A\u5C11 width \u5C31\u52A0\u591A\u5C11\uFF09\uFF1BJS \u518D\u6309\u5B9E\u6D4B\u5DEE\u503C+8% \u5916\u6269\u5185\u8054\u8986\u76D6 */
  .vwrap.fs-wide:fullscreen video,.vwrap.fs-wide:-webkit-full-screen video{position:absolute;left:calc(-8dvw - env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(108dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:fill}
  .vwrap.fs-manual:fullscreen video,.vwrap.fs-manual:-webkit-full-screen video{object-fit:contain;touch-action:none;will-change:transform}
  /* \u53CC\u624B\u81EA\u5B9A\u4E49\u6EE1\u5C4F\uFF1A\u4EE5\u5BBD\u5C4F\u94FA\u6EE1\u4E3A\u5E95\uFF0C\u53CC\u6307\u6A2A\u62C9\u8C03\u5DE6\u53F3\u5BBD\u3001\u7EB5\u62C9\u8C03\u4E0A\u4E0B\u9AD8\uFF0C\u5355\u6307\u62D6\u52A8\u79FB\u4F4D\uFF0C
     \u81EA\u5DF1\u628A\u56DB\u8FB9\u62C9\u5230\u8D34\u6EE1\uFF08\u542B\u6444\u50CF\u5934\u4FA7\uFF09\uFF1Btransform-origin \u5C45\u4E2D\uFF0C\u7F29\u653E+\u79FB\u4F4D\u7EC4\u5408 */
  .vwrap.fs-custom:fullscreen video,.vwrap.fs-custom:-webkit-full-screen video{position:absolute;left:calc(-8dvw - env(safe-area-inset-left,0px));top:calc(-1*env(safe-area-inset-top,0px));width:calc(108dvw + env(safe-area-inset-left,0px) + env(safe-area-inset-right,0px));height:calc(100dvh + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));object-fit:fill;touch-action:none;will-change:transform;transform-origin:center center}
  /* \u81EA\u5B9A\u4E49\u8C03\u8282\u6761\uFF1A\u5168\u5C4F\u5E95\u90E8\u5C0F\u6761\uFF0C\u5BBD/\u9AD8\u6ED1\u6746\u7CBE\u8C03\uFF08\u53CC\u6307\u634F\u5408\u4E3A\u4E3B\u3001\u6ED1\u6746\u515C\u5E95\uFF09\uFF0C\u8DDF\u6D6E\u5C42\u4E00\u8D77\u663E\u9690 */
  #fscustombar{position:absolute;left:50%;transform:translateX(-50%);bottom:34px;z-index:5;display:none;gap:8px;align-items:center;background:rgba(4,18,38,.88);border:1px solid rgba(125,211,252,.45);border-radius:999px;padding:5px 12px;color:#dbeafe;font-size:10px;contain:layout paint;will-change:opacity;white-space:nowrap}
  .vwrap.fs-custom:fullscreen #fscustombar,.vwrap.fs-custom:-webkit-full-screen #fscustombar{display:flex}
  #fscustombar.hide{opacity:0;pointer-events:none}
  .vwrap.fs-locked #fscustombar{display:none!important}
  #fscustombar input[type=range]{width:86px;accent-color:#38bdf8;touch-action:manipulation}
  #fscustombar button{border:1px solid rgba(140,190,255,.4);background:rgba(10,35,70,.92);color:#dbeafe;border-radius:999px;padding:3px 8px;min-height:24px;font-size:10px;cursor:pointer;touch-action:manipulation}
  /* \u5168\u5C4F\u6027\u80FD\uFF1A\u53BB\u6389 SVG \u9510\u5316\u6EE4\u955C\u548C\u5F71\u9662\u6697\u89D2\u53E0\u5C42\uFF08\u9010\u5E27\u5408\u6210\u6700\u5403 GPU\uFF0C\u662F\u5207\u6362/\u64CD\u4F5C\u5361\u987F\u4E3B\u56E0\uFF09\uFF0C
     \u53EA\u7559\u4FBF\u5B9C\u7684\u8272\u5F69\u5C42\uFF1B\u9000\u51FA\u5168\u5C4F\u81EA\u52A8\u6062\u590D\u539F\u6548\u679C */
  body.hd-sharp .vwrap:fullscreen video,body.hd-sharp .vwrap:-webkit-full-screen video{filter:contrast(1.03) saturate(1.05) brightness(1.01)}
  body.cinema.hd-sharp .vwrap:fullscreen video,body.cinema.hd-sharp .vwrap:-webkit-full-screen video{filter:contrast(1.05) saturate(1.08) brightness(1.01)}
  body.cinema .vwrap:fullscreen::after,body.cinema .vwrap:-webkit-full-screen::after{display:none}
  /* \u4E0D\u80FD\u7ED9\u5168\u5C4F\u5BB9\u5668 contain:paint / overflow:hidden\uFF1A\u4F1A\u628A\u5411\u5DE6\u5916\u6269\u8FDB\u6316\u5B54\u533A\u7684\u753B\u9762\u88C1\u6389\uFF0C
     \u5DE6\u8FB9\u9ED1\u8FB9\u5C31\u6C38\u8FDC\u4FEE\u4E0D\u6389\uFF08\u4E0A\u4E00\u7248\u6B63\u662F\u88AB\u5B83\u88C1\u7684\uFF09\u3002\u53EA\u7559 layout \u9694\u79BB */
  .vwrap:fullscreen,.vwrap:-webkit-full-screen{contain:layout;overflow:visible!important}
  /* \u6A2A\u5C4F\u533A\u6587\u5B57\u505A\u5C0F\u3001\u56FE\u6807\u70B9\u7F00\uFF0C\u6392\u7248\u7D27\u51D1\u4E0D\u5360\u5730\u65B9 */
  #cinemabar #fsbtn{padding:3px 8px;min-height:26px;font-size:10.5px;border-radius:999px}
  #fsmodebar{display:inline-flex;align-items:center;gap:3px;padding:2px 3px;font-size:10.5px}
  #fsmodebar .fsmode,#fsmodeToggle{padding:3px 7px;min-height:24px;font-size:10px;border-radius:999px;line-height:1.2}
  /* \u6298\u53E0\u5F0F\uFF1A\u9ED8\u8BA4\u53EA\u9732\u5F53\u524D\u6863\uFF0C\u70B9\u5F00\u624D\u5C55\u5F00\u4E09\u6863\uFF0C\u9009\u5B8C\u81EA\u52A8\u6536\u8D77 */
  #fsmodeOpts{display:none;align-items:center;gap:4px}
  #fsmodebar.open #fsmodeOpts{display:inline-flex}
  /* \u6D6E\u5C42\u4E0D\u7528\u6BDB\u73BB\u7483 backdrop-filter\uFF08\u76D6\u5728\u89C6\u9891\u4E0A\u9010\u5E27\u6A21\u7CCA\uFF0C\u5361\u987F+\u70B9\u6309\u8FDF\u949D\uFF09\uFF0C\u6539\u5B9E\u5E95\u8272\uFF1B
     contain \u9694\u79BB\u91CD\u7ED8\uFF0Copacity \u53EA\u8D70\u5408\u6210\u5C42 */
  #fsoverlay{position:absolute;top:8px;right:8px;z-index:5;display:none;gap:5px;align-items:center;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 44px);background:rgba(4,18,38,.88);border:1px solid rgba(125,211,252,.45);border-radius:999px;padding:3px 4px;contain:layout paint;will-change:opacity}
  .vwrap:fullscreen #fsoverlay,.vwrap:-webkit-full-screen #fsoverlay{display:flex}
  #fsoverlay.hide{opacity:0;pointer-events:none}
  #fsoverlay button{border:1px solid rgba(140,190,255,.4);background:rgba(10,35,70,.92);color:#dbeafe;border-radius:999px;padding:4px 8px;min-height:28px;font-size:10px;line-height:1.2;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  /* \u5C0F\u9501\uFF1A\u5F88\u5C0F\u4E00\u4E2A\uFF0C\u6A2A\u5C4F\u5168\u5C4F\u65F6\u5DE6\u4E0A\u89D2\u534A\u900F\u660E\u5E38\u9A7B\uFF1B\u9501\u5B9A\u65F6\u53EA\u5269\u5B83\uFF0C\u70B9\u5B83\u89E3\u9501 */
  #fslock{position:absolute;top:8px;left:8px;z-index:6;display:none;width:20px;height:20px;padding:0;border-radius:50%;border:1px solid rgba(140,190,255,.35);background:rgba(4,18,38,.55);color:#dbeafe;font-size:9px;line-height:1;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;opacity:.75;contain:layout paint}
  .vwrap:fullscreen #fslock,.vwrap:-webkit-full-screen #fslock{display:block}
  .vwrap.fs-locked #fslock{opacity:1;background:rgba(2,132,199,.85);border-color:#38bdf8}
  .vwrap.fs-locked #fsoverlay{opacity:0!important;pointer-events:none!important}
  #fsoverlay button.on{background:#0284c7;color:#fff;border-color:#38bdf8;font-weight:700}
  .fsmode.on{background:#0284c7!important;color:#fff!important}
  /* \u8BE6\u7EC6\u7EDF\u8BA1\uFF08YouTube \u5F0F\uFF09\uFF1A\u6A2A\u5C4F\u5168\u5C4F\u5DE6\u4E0A\u5C0F\u9762\u677F\uFF0C\u5B9E\u6D4B\u6570\u636E\u3001\u6BCF\u79D2\u5237\u65B0\uFF0C\u4E0D\u6321\u624B\u52BF */
  #fsstats{position:absolute;top:36px;left:8px;z-index:4;display:none;max-width:min(80vw,370px);background:rgba(0,0,0,.74);color:#f1f5f9;border:1px solid rgba(125,211,252,.35);border-radius:8px;padding:8px 10px;font-size:11px;line-height:1.6;pointer-events:none;white-space:pre-line;contain:layout paint}
  .vwrap:fullscreen #fsstats.show,.vwrap:-webkit-full-screen #fsstats.show{display:block}
  .vwrap.fs-locked #fsstats{display:none!important}</style>
  <span class="qnow" id="pingnow" title="\u5F53\u524D\u7EBF\u8DEF\u5EF6\u8FDF\uFF08\u5B9E\u6D4B ping\uFF09" style="padding:4px 9px;font-size:12px"><span id="pingdot"></span><span id="pingtxt">-- ms</span></span></div>
  <div class="btnrow" id="volbar"><span class="qnow" id="volnow">\u{1F50A} \u97F3\u91CF\uFF1A100%</span>
  <input type="range" class="vol" id="volslider" min="0" max="160" step="5" value="100" aria-label="\u97F3\u91CF\u589E\u76CA"></div>`,Eb=`
    // \u97F3\u91CF\u589E\u76CA\uFF1AWebAudio GainNode \u653E\u5927\u5230 160%\uFF08+limiter \u9632\u524A\u6CE2\uFF09\uFF0C\u9ED8\u8BA4 100%\uFF0C\u8BB0\u4F4F\u8BBE\u7F6E\u3002
    // \u61D2\u521D\u59CB\u5316\uFF1A\u6CA1\u52A8\u8FC7\u6ED1\u6746\u4E14\u8BB0\u4F4F\u7684\u662F 100% \u65F6\u4E0D\u63A5\u7BA1\u97F3\u9891\uFF0C\u96F6\u5F71\u54CD\uFF1B\u52A8\u4E86/\u8BB0\u4F4F\u975E 100% \u624D\u63A5\u7BA1\u3002
    // \u97F3\u753B\u540C\u6B65\u7684\u72EC\u7ACB\u97F3\u8F68\u4E5F\u8D70\u540C\u4E00\u4E2A\u589E\u76CA\uFF08window.__gainConnect \u7531\u540C\u6B65\u4EE3\u7801\u521B\u5EFA\u97F3\u8F68\u65F6\u8C03\u7528\uFF09\u3002
    (function(){
      const slider=document.getElementById('volslider'),volnow=document.getElementById('volnow');
      const el=document.getElementById('player');
      if(!el)return;
      // \u5206\u4EAB\u9875\u9ED8\u8BA4\u76F4\u901A\uFF1A\u6BCF\u6B21\u6253\u5F00\u5148 100%+\u5F71\u9662\u5173\uFF0C\u4E0D\u81EA\u52A8\u63A5\u7BA1\u97F3\u9891\uFF08\u7535\u89C6\u53F0\u4FDD\u6301\u8BB0\u4F4F\u7684\u8BBE\u7F6E\uFF09\u3002
      // \u4E4B\u524D\u8BB0\u4F4F\u7684\u589E\u76CA/\u5F71\u9662\u4E00\u6253\u5F00\u5C31\u63A5\u7BA1\uFF0C\u538B\u7F29\u62BD\u5438+\u5C55\u5BBD\u6DF7\u54CD\u6B63\u662F\u5FFD\u5927\u5FFD\u5C0F\u3001\u53E3\u578B\u6F02\u79FB\u7684\u4E3B\u56E0\uFF1B
      // \u9700\u8981\u65F6\u7528\u6237\u5728\u672C\u9875\u624B\u52A8\u5F00\uFF0C\u5173\u56DE 100%/\u5F71\u9662\u5173\u5373\u56DE\u5230\u76F4\u901A\u8DEF\u3002
      const isShare=location.pathname.startsWith('/s/');
      let vol=isShare?100:Math.max(0,Math.min(160,parseInt(localStorage.getItem('volgain')||'100',10)||100));
      let cinema=isShare?false:localStorage.getItem('cinema-mode')==='1';
      const cinemaBtn=document.getElementById('cinemabtn'),cinemaNow=document.getElementById('cinemanow');
      let actx=null,gainNode=null,cinemaIn=null,bypassGain=null;const connected=new WeakSet();
      const cinemaLabel=()=>{
        document.body.classList.toggle('cinema',cinema);
        if(cinemaBtn){cinemaBtn.classList.toggle('on',cinema);
          cinemaBtn.setAttribute('aria-pressed',cinema?'true':'false');
          cinemaBtn.textContent=(cinema?'\u2713 ':'')+'\u{1F3AC} \u5BB6\u5EAD\u5F71\u9662\u6A21\u5F0F\uFF1A'+(cinema?'\u5F00':'\u5173');}
        if(cinemaNow)cinemaNow.textContent=cinema?'\u{1F3AC} \u5F71\u9662\u97F3\u6548\u5DF2\u5F00\uFF08\u865A\u62DF\u73AF\u7ED5\uFF09':'\u9ED8\u8BA4\u76F4\u901A \xB7 \u9700\u8981\u65F6\u5F00\u5F71\u9662';
      };
      const label=()=>{if(volnow)volnow.textContent='\u{1F50A} \u97F3\u91CF\uFF1A'+vol+'%'+(vol>100?'\uFF08\u589E\u76CA\uFF09':vol===100&&!cinema?'\uFF08\u76F4\u901A\uFF09':'');if(slider)slider.value=vol;};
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
          // \u538B\u7F29\u53EA\u8D70\u5F71\u9662\u8DEF\u4E14\u66F4\u514B\u5236\uFF082:1\u3001\u6162\u653B\u6162\u653E\uFF09\uFF0C\u9632\u62BD\u5438\u5FFD\u5927\u5FFD\u5C0F\uFF1B
          // \u76F4\u901A\u8DEF\u5B8C\u5168\u4E0D\u8FDB\u538B\u7F29\u5668\uFF0C\u53EA\u8FC7 -1dB limiter \u9632\u589E\u76CA\u524A\u6CE2\uFF0C100% \u65F6\u7B49\u4E8E\u539F\u751F\u58F0\u97F3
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
          // \u7ACB\u4F53\u58F0\u5C55\u5BBD\uFF1AL'=L+k(L-R), R'=R+k(R-L)\uFF0Ck=0.08 \u5F31\u5C55\u5BBD\uFF0C\u907F\u514D\u4E2D\u7F6E\u4EBA\u58F0\u88AB\u62B5\u6D88\u53EA\u5269\u914D\u97F3
          const split=actx.createChannelSplitter(2),merge=actx.createChannelMerger(2),k=0.08;
          const gLL=actx.createGain(),gLR=actx.createGain(),gRL=actx.createGain(),gRR=actx.createGain();
          gLL.gain.value=1+k;gLR.gain.value=-k;gRL.gain.value=-k;gRR.gain.value=1+k;
          treble.connect(split);
          split.connect(gLL,0);split.connect(gRL,0);split.connect(gLR,1);split.connect(gRR,1);
          gLL.connect(merge,0,0);gLR.connect(merge,0,0);gRL.connect(merge,0,1);gRR.connect(merge,0,1);
          const cinemaOut=actx.createGain();cinemaOut.gain.value=0.65; // \u4E0E\u5E72\u58F0\u76F4\u901A 0.5 \u6DF7\u5408\uFF0C\u4FDD\u7559\u539F\u97F3/\u4EBA\u58F0
          merge.connect(cinemaOut);cinemaOut.connect(comp);
          // \u9002\u5EA6\u6DF7\u54CD\uFF1A\u751F\u6210 1.2s \u8870\u51CF\u8109\u51B2\uFF0C\u6E7F\u58F0 8%\uFF0C\u8425\u9020\u7A7A\u95F4\u611F\u4E0D\u7CCA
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
        if(vol===100&&!cinema&&!actx)return; // \u9ED8\u8BA4\u4E0D\u52A8\u97F3\u9891\u94FE
        // \u8DE8\u57DF\u76F4\u8FDE\u6D41\u63A5 WebAudio \u4F1A\u88AB\u6D4F\u89C8\u5668\u9759\u97F3\uFF08\u65E0 CORS\uFF09\uFF1A\u4E0D\u63A5\u7BA1\uFF0C\u63D0\u793A\u5F00\u4EE3\u7406
        try{const src=el.currentSrc||el.src;
          // \u5206\u4EAB\u9875\u64AD\u653E\u76F4\u94FE /p/ \u5E26 CORS \u5934\u4E14\u5143\u7D20 crossorigin=anonymous\uFF0C\u8DE8\u7EBF\u8DEF\u4E5F\u80FD\u63A5\u7BA1\u4E0D\u9759\u97F3\uFF1B
          // \u7535\u89C6\u53F0\u76F4\u8FDE\u8DE8\u57DF\u6D41\u6CA1\u6709 CORS\uFF0C\u4ECD\u4E0D\u63A5\u7BA1
          if(src&&new URL(src,location.href).origin!==location.origin&&!new URL(src,location.href).pathname.startsWith('/p/')){
            if(cinemaNow)cinemaNow.textContent='\u26A0\uFE0F \u76F4\u8FDE\u8DE8\u57DF\u6D41\u4E0D\u80FD\u5F00\u5F71\u9662\u97F3\u6548\uFF0C\u5F00\u670D\u52A1\u5668\u4EE3\u7406\u8F6C\u53D1\u5373\u53EF';
            return;}}catch{}
        if(ensure())gainNode.gain.setTargetAtTime(vol/100,actx.currentTime,0.08);
        else el.volume=Math.min(1,vol/100); // WebAudio \u4E0D\u53EF\u7528\u515C\u5E95\uFF08\u6700\u9AD8 100%\uFF09
      };
      if(slider)slider.addEventListener('input',()=>{vol=Math.max(0,Math.min(160,parseInt(slider.value,10)||100));apply();});
      if(cinemaBtn)cinemaBtn.addEventListener('click',()=>{
        cinema=!cinema;localStorage.setItem('cinema-mode',cinema?'1':'0');
        cinemaLabel();
        if(cinema||actx)apply(); // \u5F00\u5F71\u9662\u63A5\u7BA1\u97F3\u6548\u94FE\uFF1B\u5173\u65F6\u5207\u56DE\u76F4\u901A
      });
      // \u8BB0\u4F4F\u7684\u589E\u76CA/\u5F71\u9662\u6A21\u5F0F\uFF1A\u9996\u6B21\u64AD\u653E\uFF08\u7528\u6237\u624B\u52BF\uFF09\u65F6\u63A5\u7BA1
      el.addEventListener('play',()=>{if(vol!==100||cinema)apply();});
      cinemaLabel();label();
      // HD \u589E\u5F3A\uFF1A\u9510\u5316+\u8F7B\u53BB\u566A\uFF08SVG \u6EE4\u955C\uFF09+\u5BF9\u6BD4/\u9971\u548C\u5FAE\u8C03\uFF0C\u53EF\u4E0E\u5F71\u9662\u6A21\u5F0F\u53E0\u52A0\uFF0C\u8BB0\u4F4F\u8BBE\u7F6E\u3002
      // SVG \u6EE4\u955C\u5728 iOS Safari \u4E0A\u5BF9 video \u53EF\u80FD\u5F02\u5E38\uFF0C\u53EA\u5728\u975E iOS \u542F\u7528\u9510\u5316\u5C42\uFF0C\u8272\u5F69\u5C42\u5168\u5E73\u53F0\u3002
      let hd=localStorage.getItem('hd-enhance')==='1';
      const hdBtn=document.getElementById('hdbtn');
      const hdLabel=()=>{
        const ios=/iPad|iPhone|iPod/.test(navigator.userAgent);
        document.body.classList.toggle('hd',hd);
        document.body.classList.toggle('hd-sharp',hd&&!ios);
        if(hdBtn){hdBtn.classList.toggle('on',hd);
          hdBtn.setAttribute('aria-pressed',hd?'true':'false');
          hdBtn.textContent=(hd?'\u2713 ':'')+'\u2728 HD \u589E\u5F3A\uFF1A'+(hd?'\u5F00':'\u5173');}
      };
      if(hdBtn)hdBtn.addEventListener('click',()=>{
        hd=!hd;localStorage.setItem('hd-enhance',hd?'1':'0');hdLabel();
      });
      hdLabel();
      // \u7EBF\u8DEF\u5EF6\u8FDF\u5C0F\u5706\u70B9\uFF1A\u5B9E\u6D4B ping \u5F53\u524D\u7EBF\u8DEF /ping \u5F80\u8FD4 ms\uFF082 \u6B21\u53D6\u6700\u5C0F\uFF09\uFF0C
      // \u5207\u7EBF\u8DEF\u540E\u81EA\u52A8\u91CD\u6D4B\uFF0C\u6BCF 30 \u79D2\u5237\u65B0\uFF1B\u5706\u70B9\u52A8\u6001\u95EA\u70C1\uFF1A\u7EFF<=400 \u6A59401-1000 \u7EA2>1000\u3002
      // \u5BF9\u5E94\u5173\u7CFB\u94C1\u5F8B\uFF082026-12-18 \u7528\u6237\u62A5\u5207\u5230 IDX \u8FD8\u663E\u793A Cloudflare \u5EF6\u8FDF\uFF09\uFF1A
      // \u2460\u4E00\u5207\u6362\u7ACB\u5373\u628A\u5FBD\u7AE0\u6539\u6210\u300C\u65B0\u7EBF\u8DEF \u6D4B\u901F\u4E2D\u2026\u300D\u7070\u70B9\uFF0C\u7EDD\u4E0D\u6B8B\u7559\u4E0A\u4E00\u6761\u7684 ms/\u540D\u79F0\uFF1B
      // \u2461\u6BCF\u6B21\u6D4B\u901F\u5E26\u5E8F\u53F7+\u7EBF\u8DEF id\uFF0C\u65E7\u6D4B\u901F\u665A\u5230/\u4E2D\u9014\u5207\u8D70\u76F4\u63A5\u4F5C\u5E9F\uFF0C\u4E0D\u8986\u76D6\u65B0\u7ED3\u679C\uFF1B
      // \u2462\u4E0D\u518D\u7B49 6 \u79D2\u3001\u4E0D\u518D\u56E0\u7F13\u51B2\u8DF3\u8FC7\uFF08\u65E7\u7248\u6B63\u662F\u8FD9\u4E24\u6761\u8BA9\u65E7\u503C\u6302\u5F88\u4E45\uFF09\uFF0C
      //   ping \u53EA\u662F\u4E2A\u5C0F JSON\uFF0C900ms \u540E\u6D4B 2 \u6B21\u4E0D\u62A2\u89C6\u9891\u5E26\u5BBD\u3002
      const pingEl=document.getElementById('pingnow');
      const pingDot=document.getElementById('pingdot'),pingTxt=document.getElementById('pingtxt');
      if(pingEl){
        const lineNames={was:'\u534E\u76DB\u987F',sfo:'\u65E7\u91D1\u5C71',sin:'\u65B0\u52A0\u5761',dal:'\u8FBE\u62C9\u65AF',fra:'\u6CD5\u5170\u514B\u798F'};
        let pingSeq=0,pingTimer=null;
        const curLineId=()=>{if(window.__lineId)return window.__lineId;
          const sv=localStorage.getItem('play-line');
          // \u8BB0\u4F4F\u7684\u7EBF\u8DEF\u5DF2\u88AB\u5254\u9664\uFF08\u9875\u9762\u4E0A\u6CA1\u8FD9\u4E2A\u6309\u94AE\uFF09\u65F6\u6309\u534E\u76DB\u987F\u6D4B\uFF0C\u4E0D\u6302\u65E7\u7EBF\u8DEF\u540D
          return (sv&&document.querySelector('[data-line="'+sv+'"]'))?sv:'was';};
        const lineNameOf=id=>{const lb=document.querySelector('[data-line="'+id+'"]');
          return (lb&&lb.dataset.name)||lineNames[id]||id;};
        const showPending=id=>{if(pingTxt)pingTxt.textContent=lineNameOf(id)+' \u6D4B\u901F\u4E2D\u2026';
          if(pingDot){pingDot.style.background='#94a3b8';pingDot.style.boxShadow='0 0 8px #94a3b8';}
          pingEl.style.color='';pingEl.style.borderColor='';};
        const measure=async()=>{
          if(document.hidden||document.fullscreenElement||document.webkitFullscreenElement)return;
          const mySeq=++pingSeq;
          const id=curLineId();
          const base=window.__lineBase||'';
          const still=()=>mySeq===pingSeq&&curLineId()===id;
          let best=null,opaque=false;
          // \u5916\u90E8\u7EBF\u8DEF\uFF08\u5982 IDX \u9884\u89C8\u57DF\u540D\uFF09\u7684 /ping \u53EF\u80FD\u4E0D\u5E26 CORS \u5934\uFF0C\u666E\u901A\u8DE8\u57DF
          // fetch \u4F1A\u88AB\u6D4F\u89C8\u5668\u62E6\u4E0B\u62A5\u6D4B\u4E0D\u5230\uFF1B\u5931\u8D25\u540E\u6539 no-cors \u4E0D\u900F\u660E\u8BF7\u6C42\u518D\u6D4B
          // \u4E00\u6B21\u771F\u5B9E\u5F80\u8FD4\uFF08\u8BFB\u4E0D\u5230\u54CD\u5E94\u5185\u5BB9\uFF0C\u4F46\u5F80\u8FD4\u65F6\u95F4\u662F\u5B9E\u6D4B\u7684\uFF09\u3002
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
            if(!still())return; // \u6D4B\u901F\u9014\u4E2D\u5207\u4E86\u7EBF\u8DEF\uFF1A\u65E7\u7ED3\u679C\u4F5C\u5E9F\uFF0C\u7EDD\u4E0D\u8986\u76D6\u65B0\u7EBF\u8DEF
            const ms=Math.round(performance.now()-t0);
            if(best===null||ms<best)best=ms;
          }
          if(!still())return;
          if(best===null){if(pingTxt)pingTxt.textContent=lineNameOf(id)+' \u6D4B\u4E0D\u5230';
            if(pingDot){pingDot.style.background='#94a3b8';pingDot.style.boxShadow='0 0 8px #94a3b8';}return;}
          if(pingTxt)pingTxt.textContent=lineNameOf(id)+' '+best+' ms';
          const c=best<=400?'#22c55e':best<=1000?'#f97316':'#ef4444';
          if(pingDot){pingDot.style.background=c;pingDot.style.boxShadow='0 0 10px '+c+',0 0 4px '+c;}
          pingEl.style.color=c;
          pingEl.style.borderColor=c+'88';
        };
        window.__measurePing=measure;
        // \u5207\u7EBF\u8DEF\u5165\u53E3\uFF08\u5206\u4EAB\u9875/\u7535\u89C6\u53F0 apply \u91CC\u8C03\u7528\uFF0C\u70B9\u6309\u94AE\u7684\u515C\u5E95\u76D1\u542C\u4E5F\u5728\u4E0B\u9762\uFF09\uFF1A
        // \u7ACB\u5373\u6E05\u65E7\u503C\u663E\u793A\u65B0\u7EBF\u8DEF\u6D4B\u901F\u4E2D\uFF0C900ms \u540E\u53EA\u6D4B\u65B0\u7EBF\u8DEF\u3002
        window.__pingLineChanged=id=>{
          pingSeq++; // \u4F5C\u5E9F\u5728\u9014\u65E7\u6D4B\u901F
          showPending(id||curLineId());
          clearTimeout(pingTimer);
          pingTimer=setTimeout(measure,900);
        };
        showPending(curLineId());
        setTimeout(measure,1200);
        setInterval(measure,60000); // \u4E3B\u63A7\u4F4E\u9891\uFF1A\u5EF6\u8FDF60\u79D2\u6D4B
        document.addEventListener('click',e=>{
          const b=e.target.closest&&e.target.closest('[data-line]');
          if(b&&!b.disabled)window.__pingLineChanged(b.dataset.line);
        });
      }
      // \u6A2A\u5C4F\u5168\u5C4F\uFF1A\u70B9\u6309\u94AE\u8FDB\u5168\u5C4F\u5E76\u9501\u5B9A\u6A2A\u5C4F\uFF08\u5B89\u5353 Chrome \u652F\u6301\uFF1BiOS \u4E0D\u652F\u6301\u9501\u65B9\u5411\uFF0C
      // \u8D70\u539F\u751F\u5168\u5C4F\u3001\u624B\u52A8\u8F6C\u6A2A\u5C4F\uFF09\uFF0C\u9000\u51FA\u5168\u5C4F\u81EA\u52A8\u89E3\u9501\u65B9\u5411\u3002\u5206\u4EAB\u9875\u4E0E\u7535\u89C6\u53F0\u5171\u7528\u3002
      const fsBtn=document.getElementById('fsbtn');
      if(fsBtn){
        if(!el||el.tagName!=='VIDEO'){fsBtn.style.display='none';const mb=document.getElementById('fsmodebar');if(mb)mb.style.display='none';}
        else{
          const wrap=el.closest('.vwrap')||el;
          // \u4E09\u6863\u753B\u9762\uFF1A\u539F\u5C4F(contain\u5B8C\u6574\u4E0D\u88C1) / \u586B\u6EE1(3200\xD71440=20:9\u821E\u53F0cover\u94FA\u6EE1) / \u624B\u52A8\u8C03\u8BD5
          // (\u634F\u5408\u7F29\u653E1~3\u500D+\u62D6\u52A8\u79FB\u4F4D\uFF0C\u53CC\u51FB\u6216\u70B9\u300C\u81EA\u52A8\u300D\u590D\u4F4D)\u3002\u8BB0\u4F4F\u9009\u62E9\u3002
          let fsMode=localStorage.getItem('fs-mode')||'original';
          if(!['original','fill','wide','manual','custom'].includes(fsMode))fsMode='original';
          let mScale=1,mX=0,mY=0,rafPending=false;
          // \u53CC\u624B\u81EA\u5B9A\u4E49\uFF1A\u5DE6\u53F3\u5BBD cSX / \u4E0A\u4E0B\u9AD8 cSY \u72EC\u7ACB\u7F29\u653E + \u79FB\u4F4D cX/cY\uFF0C\u8BB0\u4F4F\u8BBE\u7F6E\u4E0B\u6B21\u76F4\u63A5\u6EE1\u5C4F
          let cSX=1,cSY=1,cX=0,cY=0;
          try{const saved=JSON.parse(localStorage.getItem('fs-custom')||'null');
            if(saved){cSX=Math.max(.5,Math.min(2.5,+saved.sx||1));cSY=Math.max(.5,Math.min(2.5,+saved.sy||1));
              cX=Math.max(-500,Math.min(500,+saved.x||0));cY=Math.max(-500,Math.min(500,+saved.y||0));}}catch{}
          const saveCustom=()=>{try{localStorage.setItem('fs-custom',JSON.stringify({sx:cSX,sy:cSY,x:cX,y:cY}));}catch{}};
          // \u624B\u52BF\u4F4D\u79FB\u7528 rAF \u5408\u5E76\u5230\u4E00\u5E27\u53EA\u5199\u4E00\u6B21 transform\uFF08translate3d \u8D70 GPU \u5408\u6210\uFF09\uFF0C
          // \u907F\u514D pointermove \u9AD8\u9891\u76F4\u5199\u6837\u5F0F\u9020\u6210\u62D6\u52A8\u5361\u987F/\u8DDF\u624B\u8FDF\u949D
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
            mScale=1;mX=0;mY=0;applyTransform();}; // \u624B\u52A8/\u81EA\u5B9A\u4E49\u81EA\u52A8\u590D\u4F4D
          // \u6316\u5B54\u8D85\u626B\u63CF\uFF08JS \u515C\u5E95\uFF09\uFF1Aenv(safe-area-inset-*) \u8BFB\u4E0D\u5230\u65F6\uFF0C\u5B89\u5353\u4ECD\u53EF\u80FD\u628A\u5168\u5C4F
          // \u89C6\u53E3\u7F29\u8FDB\u6444\u50CF\u5934\u5B89\u5168\u533A\u3001\u5DE6\u8FB9\u7559\u9ED1\u8FB9\u3002\u6309\u7269\u7406\u5C4F screen \u957F\u77ED\u8FB9\u4E0E innerWidth/Height
          // \u7684\u5DEE\u503C\uFF0C\u628A\u586B\u6EE1/\u5BBD\u5C4F\u753B\u9762\u5411\u5916\u6269\u5230\u7269\u7406\u8FB9\u7F18\uFF1B\u63A2\u9488\u8BFB\u5230 insets \u5C31\u6309\u771F\u5B9E\u503C\u5206\u914D\uFF0C
          // \u8BFB\u4E0D\u5230\u65F6\u5DEE\u503C\u5168\u7ED9\u6444\u50CF\u5934\u4FA7\uFF08\u6A2A\u5C4F\u4E3B\u65B9\u5411 angle 90/\u672A\u77E5=\u5DE6\u4FA7\uFF0C270=\u53F3\u4FA7\uFF09\u3002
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
              if(!iw||!ih||iw<ih){clearOverscan();return;} // \u53EA\u5904\u7406\u6A2A\u5C4F
              const sw=(screen&&screen.width)||0,sh=(screen&&screen.height)||0;
              const fullW=Math.max(sw,sh),fullH=Math.min(sw,sh);
              let ins=readInsets();
              let diffW=Math.max(0,fullW-iw),diffH=Math.max(0,fullH-ih);
              // \u63A2\u9488\u503C\u4E0E\u5DEE\u503C\u53D6\u5927\u8005\uFF08CSS env \u5DF2\u5916\u6269\u65F6 JS \u5185\u8054\u540C\u503C\u8986\u76D6\uFF0C\u4E0D\u91CD\u590D\u53E0\u52A0\uFF09
              let L=Math.max(ins.l,0),R=Math.max(ins.r,0),T=Math.max(ins.t,0),B=Math.max(ins.b,0);
              if(diffW>L+R){ // env \u6CA1\u62A5\u5168\uFF1A\u5269\u4F59\u5DEE\u503C\u7ED9\u6444\u50CF\u5934\u4FA7
                const rest=diffW-(L+R);
                const angle=(screen.orientation&&screen.orientation.angle);
                if(angle===270)R+=rest;else L+=rest;
              }
              if(diffH>T+B)B+=diffH-(T+B);
              // \u5BBD\u5C4F\u518D\u5927\u91CF\u5916\u6269\uFF1A\u5B9E\u6D4B\u5DEE\u503C/env \u5728\u90E8\u5206\u673A\u578B\u90FD\u62A5 0\uFF0C\u9ED1\u8FB9\u5374\u8FD8\u5728\uFF08\u6D4F\u89C8\u5668\u628A
              // \u5168\u5C4F\u753B\u9762\u7F29\u8FDB\u5B89\u5168\u533A\u4F46\u4E0D\u62A5\u544A\uFF09\u3002\u5BBD\u5C4F\u6863\u65E0\u6761\u4EF6\u5411\u6444\u50CF\u5934\u4FA7\u591A\u6269 8% \u5C4F\u5BBD
              // \uFF0848~120px\uFF09\uFF0C\u786C\u8D34\u8FDB\u5DE6\u8FB9\u9ED1\u8FB9\uFF1B\u53F3\u8FB9\u540C\u6B65\u52A0\u5BBD\u4FDD\u6301\u8D34\u8FB9\uFF0C\u62C9\u4F38\u591A\u4E00\u70B9\u800C\u5DF2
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
          const modeNames={original:'\u{1F5BC}\uFE0F \u539F\u5C4F',fill:'\u{1F532} \u586B\u6EE1',wide:'\u2194\uFE0F \u5BBD\u5C4F',manual:'\u270B \u624B\u52A8',custom:'\u{1F932} \u81EA\u5B9A\u4E49'};
          if(modeToggle&&modeBar)modeToggle.addEventListener('click',()=>{
            const open=modeBar.classList.toggle('open');
            modeToggle.setAttribute('aria-expanded',open?'true':'false');
          });
          // \u4E09\u6863\u6309\u94AE\u53EA\u67E5\u4E00\u6B21\u7F13\u5B58\uFF08\u6D6E\u5C42\u6309\u94AE\u5EFA\u597D\u540E\u8865\u8FDB\u6765\uFF09\uFF0C\u5207\u6362\u65F6\u4E0D\u518D\u5168\u6587\u6863 querySelectorAll
          const modeBtns=[...document.querySelectorAll('[data-fsmode]')];
          let modeInited=false;
          const setMode=m=>{
            if(modeInited&&m===fsMode){ // \u540C\u6863\u91CD\u590D\u70B9\u4E0D\u505A\u65E0\u7528\u529F\uFF0C\u9632\u64CD\u4F5C\u5931\u7075\u611F
              if(modeBar)modeBar.classList.remove('open');
              if(modeToggle)modeToggle.setAttribute('aria-expanded','false');
              return;
            }
            modeInited=true;
            fsMode=m;try{localStorage.setItem('fs-mode',m);}catch{}
            if(modeNow)modeNow.textContent=modeNames[m]||m;
            if(modeBar)modeBar.classList.remove('open'); // \u9009\u5B8C\u81EA\u52A8\u6298\u53E0\u6536\u8D77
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
          // \u5168\u5C4F\u5185\u6D6E\u5C42\uFF1A\u5207\u4E09\u6863+\u81EA\u52A8\u590D\u4F4D+\u9000\u51FA\uFF0C\u70B9\u753B\u9762\u663E\u793A\u30012.5\u79D2\u81EA\u52A8\u9690\u85CF
          const overlay=document.createElement('div');overlay.id='fsoverlay';
          overlay.innerHTML='<button type="button" data-fsmode="original" title="\u539F\u5C4F\uFF1A\u5B8C\u6574\u753B\u9762\u4E0D\u88C1\u5207">\u{1F5BC}\uFE0F \u539F\u5C4F</button>'
            +'<button type="button" data-fsmode="fill" title="\u586B\u6EE1\uFF1A\u6309 3200\xD71440\uFF0820:9\uFF09\u6BD4\u4F8B\u94FA\u6EE1">\u{1F532} \u586B\u6EE1</button>'
            +'<button type="button" data-fsmode="wide" title="\u5BBD\u5C4F\u586B\u6EE1\uFF1A\u5DE6\u53F3\u4E0A\u4E0B\u5EF6\u4F38\u5230\u8FB9\u7F18\u62C9\u4F38\u94FA\u6EE1">\u2194\uFE0F \u5BBD\u5C4F</button>'
            +'<button type="button" data-fsmode="manual" title="\u624B\u52A8\u8C03\u8BD5\uFF1A\u62D6\u52A8\u79FB\u4F4D\u3001\u53CC\u6307\u7F29\u653E">\u270B \u624B\u52A8</button>'
            +'<button type="button" data-fsmode="custom" title="\u53CC\u624B\u81EA\u5B9A\u4E49\u6EE1\u5C4F\uFF1A\u53CC\u6307\u6A2A\u62C9\u5BBD\u3001\u7EB5\u62C9\u9AD8\uFF0C\u5355\u6307\u62D6\u52A8">\u{1F932} \u81EA\u5B9A\u4E49</button>'
            +'<button type="button" id="fsstatsbtn" title="\u67E5\u770B\u8BE6\u7EC6\u7EDF\u8BA1\uFF1A\u5206\u8FA8\u7387/\u5E27/\u7F13\u51B2/\u8FDE\u63A5\u901F\u5EA6">\u{1F4CA} \u8BE6\u7EC6</button>'
            +'<button type="button" id="fsauto" title="\u81EA\u52A8\u8C03\u8BD5\u590D\u4F4D">\u2728 \u81EA\u52A8</button>'
            +'<button type="button" id="fsexit">\u2715 \u9000\u51FA</button>';
          wrap.appendChild(overlay);
          // \u81EA\u5B9A\u4E49\u8C03\u8282\u6761\uFF1A\u5BBD/\u9AD8\u6ED1\u6746\u7CBE\u8C03 + \u590D\u4F4D\uFF1B\u53CC\u6307\u634F\u5408\u662F\u4E3B\u64CD\u4F5C\uFF0C\u6ED1\u6746\u515C\u5E95\u5BF9\u9F50\u56DB\u8FB9
          const customBar=document.createElement('div');customBar.id='fscustombar';
          customBar.innerHTML='<span>\u{1F932} \u53CC\u6307\u6A2A\u62C9\u5BBD\xB7\u7EB5\u62C9\u9AD8\xB7\u5355\u6307\u62D6</span><label>\u2194\u5BBD <input type="range" id="fscustomw" min="50" max="250" step="1" aria-label="\u5DE6\u53F3\u5BBD\u5EA6"></label><label>\u2195\u9AD8 <input type="range" id="fscustomh" min="50" max="250" step="1" aria-label="\u4E0A\u4E0B\u9AD8\u5EA6"></label><button type="button" id="fscustomreset">\u590D\u4F4D</button>';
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
          overlay.querySelector('#fsexit').addEventListener('click',e=>{e.stopPropagation();fsBtn.click();});
          // \u5C0F\u9501\uFF08\u5DE6\u4E0A\u89D2\uFF0C\u5F88\u5C0F\u4E00\u4E2A\uFF09\uFF1A\u70B9\u9501\u540E\u9501\u5B9A\u89C2\u770B\u2014\u2014\u9690\u85CF\u539F\u751F\u63A7\u5236\u6761\u548C\u6D6E\u5C42\uFF0C
          // \u753B\u9762\u70B9\u6309/\u62D6\u52A8\u5168\u90E8\u62E6\u622A\u9632\u8BEF\u89E6\u6682\u505C\u5FEB\u8FDB\uFF0C\u53EA\u5269\u5C0F\u9501\uFF0C\u70B9\u5B83\u89E3\u9501\uFF1B\u6A2A\u5C4F\u65B9\u5411\u4FDD\u6301\u9501\u5B9A
          const lockBtn=document.createElement('button');
          lockBtn.type='button';lockBtn.id='fslock';lockBtn.textContent='\u{1F513}';
          lockBtn.title='\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B';lockBtn.setAttribute('aria-label','\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B');
          lockBtn.setAttribute('aria-pressed','false');
          wrap.appendChild(lockBtn);
          let fsLocked=false,controlsWereOn=true;
          const setLocked=on=>{
            fsLocked=on;
            wrap.classList.toggle('fs-locked',on);
            lockBtn.textContent=on?'\u{1F512}':'\u{1F513}';
            lockBtn.title=on?'\u89E3\u9501':'\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B';
            lockBtn.setAttribute('aria-label',on?'\u89E3\u9501':'\u9501\u5B9A\u5C4F\u5E55\u89C2\u770B');
            lockBtn.setAttribute('aria-pressed',on?'true':'false');
            if(on){controlsWereOn=!!el.controls;el.controls=false;overlay.classList.add('hide');}
            else{el.controls=controlsWereOn;pokeOverlay();}
          };
          lockBtn.addEventListener('click',e=>{e.stopPropagation();setLocked(!fsLocked);});
          lockBtn.addEventListener('pointerdown',e=>e.stopPropagation());
          // \u9501\u5B9A\u65F6\u5728\u6355\u83B7\u9636\u6BB5\u62E6\u6389\u753B\u9762\u624B\u52BF\uFF08\u5C0F\u9501\u9664\u5916\uFF09\uFF0C\u9632\u8BEF\u89E6
          ['pointerdown','click','dblclick','touchstart'].forEach(ev=>
            wrap.addEventListener(ev,e=>{
              if(!fsLocked||e.target===lockBtn)return;
              e.preventDefault();e.stopPropagation();
            },true));
          let overlayTimer=null,lastPoke=0;
          const pokeOverlay=()=>{
            if(fsLocked)return;
            const now=Date.now();
            overlay.classList.remove('hide');customBar.classList.remove('hide');
            if(now-lastPoke<400)return; // \u8282\u6D41\uFF1A\u8FDE\u70B9\u4E0D\u53CD\u590D\u6E05/\u8BBE\u5B9A\u65F6\u5668
            lastPoke=now;clearTimeout(overlayTimer);
            overlayTimer=setTimeout(()=>{overlay.classList.add('hide');customBar.classList.add('hide');},2500);
          };
          wrap.addEventListener('pointerdown',pokeOverlay,{passive:true});

          // \u8BE6\u7EC6\u7EDF\u8BA1\uFF08\u53C2\u8003 YouTube\u300C\u7EDF\u8BA1\u4FE1\u606F\u300D\uFF09\uFF1A\u6A2A\u5C4F\u5168\u5C4F\u6D6E\u5C42\u70B9\u300C\u{1F4CA} \u8BE6\u7EC6\u300D\u5F00\u5173\uFF0C
          // \u5206\u8FA8\u7387/\u5E27/\u4E22\u5E27/\u7F13\u51B2/\u8FDE\u63A5\u901F\u5EA6\u5168\u662F\u6D4F\u89C8\u5668\u5B9E\u6D4B\uFF0C\u6D4B\u4E0D\u5230\u7684\u5982\u5B9E\u5199\u6D4B\u4E0D\u5230\uFF0C\u4E0D\u7F16\u6570\u3002
          const inFs=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
          const statsEl=document.createElement('div');statsEl.id='fsstats';
          wrap.appendChild(statsEl);
          const statsBtn=overlay.querySelector('#fsstatsbtn');
          let statsOn=false;try{statsOn=localStorage.getItem('fs-stats')==='1';}catch{}
          let statsTimer=null,prevFrames=null,prevFrameAt=0,prevResBytes=null,prevResAt=0,lastFps=null,lastSpeed=null;
          try{if(performance.setResourceTimingBufferSize)performance.setResourceTimingBufferSize(500);}catch{}
          const fmtT=t=>{if(!isFinite(t)||t<0)return '--:--';t=Math.floor(t);
            const h=Math.floor(t/3600),m=Math.floor(t%3600/60),ss=t%60;
            return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0');};
          const resBytes=()=>{
            try{let sum=0,any=false;
              for(const e of performance.getEntriesByType('resource')){
                if(!(e.name.includes('/p/')||e.name.includes('/tv/proxy')||e.name.includes('.m3u8')||e.name.includes('.ts')||e.name.includes('.m4s')))continue;
                const b=e.transferSize||e.encodedBodySize||0;if(b>0){sum+=b;any=true;}
              }
              return any?sum:null;
            }catch{return null;}
          };
          const updateStats=()=>{
            if(!statsOn||fsLocked)return;
            const now=performance.now();
            let fps=lastFps;
            try{const q=el.getVideoPlaybackQuality&&el.getVideoPlaybackQuality();
              if(q){if(prevFrames!==null&&now>prevFrameAt&&!el.paused){
                  const f=(q.totalVideoFrames-prevFrames)/((now-prevFrameAt)/1000);
                  if(f>=0&&f<240)fps=Math.round(f);}
                prevFrames=q.totalVideoFrames;prevFrameAt=now;lastFps=fps;
                var totalFrames=q.totalVideoFrames,droppedFrames=q.droppedVideoFrames;
              }}catch{}
            const rb=resBytes();
            if(rb!==null&&prevResBytes!==null&&now>prevResAt){
              const d=rb-prevResBytes;
              lastSpeed=d>=0?d*8/((now-prevResAt)/1000):null; // \u6761\u76EE\u88AB\u6DD8\u6C70\u65F6\u672C\u79D2\u4E0D\u62A5\u5047\u6570
            }
            if(rb!==null){prevResBytes=rb;prevResAt=now;}
            let ahead=0;try{for(let i=0;i<el.buffered.length;i++){
              if(el.buffered.start(i)<=el.currentTime+0.5&&el.buffered.end(i)>el.currentTime)
                ahead=Math.max(ahead,el.buffered.end(i)-el.currentTime);}}catch{}
            const rect=el.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
            const qnow=document.getElementById('qnow');
            const lineBtn=document.querySelector('[data-line].on');
            const src=el.currentSrc||el.src||'';
            const fmt=(src.includes('.m3u8')||src.includes('/tv/proxy'))?'HLS \u76F4\u64AD':src.includes('/p/')?'MP4 \u76F4\u94FE':'--';
            const conn=navigator.connection||{};
            const state=el.ended?'\u5DF2\u7ED3\u675F':el.paused?'\u6682\u505C':el.readyState<3?'\u7F13\u51B2\u4E2D':'\u64AD\u653E\u4E2D';
            const lines=[
              '\u{1F4CA} \u8BE6\u7EC6\u7EDF\u8BA1',
              '\u5206\u8FA8\u7387 '+(el.videoWidth?el.videoWidth+'\xD7'+el.videoHeight:'\u6D4B\u4E0D\u5230')
                +(qnow?' \xB7 '+qnow.textContent.replace('\u5F53\u524D\uFF1A','\u6863\u4F4D '):'')
                +' \xB7 \u753B\u9762 '+(modeNames[fsMode]||fsMode),
              '\u663E\u793A '+Math.round(rect.width*dpr)+'\xD7'+Math.round(rect.height*dpr)
                +'\uFF08\u89C6\u53E3 '+Math.round(rect.width)+'\xD7'+Math.round(rect.height)+' \xD7'+dpr+'\uFF09',
              '\u5E27\u7387 '+(fps===null||fps===undefined?'\u6D4B\u4E0D\u5230':fps+' fps')
                +(typeof totalFrames==='number'?' \xB7 \u603B\u5E27 '+totalFrames+' / \u4E22\u5E27 '+(droppedFrames||0):''),
              '\u7F13\u51B2 '+ahead.toFixed(1)+'s \xB7 \u8FDB\u5EA6 '+fmtT(el.currentTime)
                +(isFinite(el.duration)&&el.duration?' / '+fmtT(el.duration):'\uFF08\u76F4\u64AD\uFF09')
                +' \xB7 \u500D\u901F '+el.playbackRate+'x',
              '\u8FDE\u63A5\u901F\u5EA6 '+(lastSpeed===null?'\u6D4B\u4E0D\u5230\uFF08\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B\u4E0B\u8F7D\u91CF\uFF09'
                :(lastSpeed>=1e6?(lastSpeed/1e6).toFixed(2)+' Mbps':Math.round(lastSpeed/1e3)+' Kbps')+'\uFF08\u5B9E\u6D4B\u4E0B\u8F7D\uFF09'),
              '\u7F51\u7EDC '+(conn.effectiveType||'\u6D4B\u4E0D\u5230')
                +(conn.downlink?' \xB7 \u4E0B\u884C\u4F30\u8BA1 '+conn.downlink+' Mbps':'')
                +(conn.rtt?' \xB7 RTT '+conn.rtt+'ms':''),
              '\u683C\u5F0F '+fmt+' \xB7 \u97F3\u91CF '+Math.round((el.muted?0:el.volume)*100)+'% \xB7 '+state
                +(lineBtn&&lineBtn.dataset.name?' \xB7 \u7EBF\u8DEF '+lineBtn.dataset.name:''),
              '\u65F6\u95F4 '+new Date().toLocaleString('zh-CN',{hour12:false}),
            ];
            statsEl.textContent=lines.join('\\n');
          };
          const startStats=()=>{if(statsTimer||!statsOn)return;
            prevFrames=null;prevResBytes=null;lastFps=null;lastSpeed=null;
            updateStats();statsTimer=setInterval(updateStats,1000);};
          const stopStats=()=>{if(statsTimer){clearInterval(statsTimer);statsTimer=null;}};
          const setStats=on=>{
            statsOn=on;try{localStorage.setItem('fs-stats',on?'1':'0');}catch{}
            statsEl.classList.toggle('show',on);
            if(statsBtn){statsBtn.classList.toggle('on',on);
              statsBtn.setAttribute('aria-pressed',on?'true':'false');}
            if(on&&inFs())startStats();else stopStats();
          };
          if(statsBtn)statsBtn.addEventListener('click',e=>{
            e.stopPropagation();setStats(!statsOn);pokeOverlay();});
          setStats(statsOn);
          // \u624B\u52A8\u8C03\u8BD5\u624B\u52BF\uFF1A\u5355\u6307\u62D6\u52A8\u3001\u53CC\u6307\u634F\u5408\u7F29\u653E\u3001\u53CC\u51FB\u81EA\u52A8\u590D\u4F4D\uFF08\u4EC5\u5168\u5C4F+\u624B\u52A8\u6863\uFF09
          const pointers=new Map();let pinchDist=0,pinchDX=0,pinchDY=0,pinchMid=null,lastTap=0;
          el.addEventListener('pointerdown',e=>{
            if(fsLocked||(fsMode!=='manual'&&fsMode!=='custom')||!inFs())return;
            try{el.setPointerCapture(e.pointerId);}catch{}
            pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
            if(pointers.size===2){
              const p=[...pointers.values()];
              pinchDist=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
              pinchDX=Math.abs(p[0].x-p[1].x);pinchDY=Math.abs(p[0].y-p[1].y);
              pinchMid={x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2};
            }
            const now=Date.now();
            if(now-lastTap<350&&pointers.size===1)autoFit();
            lastTap=now;
          });
          el.addEventListener('pointermove',e=>{
            if(fsLocked||(fsMode!=='manual'&&fsMode!=='custom')||!inFs()||!pointers.has(e.pointerId))return;
            const prev=pointers.get(e.pointerId);
            pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
            if(pointers.size===1){
              if(fsMode==='custom'){cX+=e.clientX-prev.x;cY+=e.clientY-prev.y;}
              else{mX+=e.clientX-prev.x;mY+=e.clientY-prev.y;}
            }
            else if(pointers.size===2){
              const p=[...pointers.values()];
              if(fsMode==='custom'){
                // \u53CC\u624B\u81EA\u5B9A\u4E49\uFF1A\u4E24\u6307\u6A2A\u5411\u8DDD\u79BB\u53D8=\u8C03\u5DE6\u53F3\u5BBD\uFF0C\u7EB5\u5411\u8DDD\u79BB\u53D8=\u8C03\u4E0A\u4E0B\u9AD8\uFF0C
                // \u53CC\u6307\u4E2D\u70B9\u79FB\u52A8=\u6574\u4F53\u62D6\u52A8\uFF0C\u56DB\u8FB9\u81EA\u5DF1\u62C9\u5230\u8D34\u6EE1
                const dx=Math.abs(p[0].x-p[1].x),dy=Math.abs(p[0].y-p[1].y);
                if(pinchDX>20&&dx>0)cSX=Math.max(.5,Math.min(2.5,cSX*dx/pinchDX));
                if(pinchDY>20&&dy>0)cSY=Math.max(.5,Math.min(2.5,cSY*dy/pinchDY));
                pinchDX=dx;pinchDY=dy;
                const mid={x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2};
                if(pinchMid){cX+=mid.x-pinchMid.x;cY+=mid.y-pinchMid.y;}
                pinchMid=mid;syncCustomBar();
              }else{
                const d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
                if(pinchDist>0)mScale=Math.max(1,Math.min(3,mScale*d/pinchDist));
                pinchDist=d;
              }
            }
            applyTransform();
          });
          const endPointer=e=>{pointers.delete(e.pointerId);pinchDist=0;pinchDX=0;pinchDY=0;pinchMid=null;if(fsMode==='custom')saveCustom();};
          el.addEventListener('pointerup',endPointer);
          el.addEventListener('pointercancel',endPointer);
          setMode(fsMode);
          const fsLabel=()=>{
            const on=!!(document.fullscreenElement||document.webkitFullscreenElement);
            fsBtn.classList.toggle('on',on);
            fsBtn.setAttribute('aria-pressed',on?'true':'false');
            fsBtn.textContent=on?'\u2713 \u26F6 \u6A2A\u5C4F\u5168\u5C4F\uFF1A\u5F00':'\u26F6 \u6A2A\u5C4F\u5168\u5C4F';
          };
          let fsBusy=false;
          fsBtn.addEventListener('click',async()=>{
            if(fsBusy)return; // \u9632\u8FDE\u70B9\u6392\u961F\u8FDB/\u9000\u5168\u5C4F\u4E92\u76F8\u6253\u67B6\uFF08\u64CD\u4F5C\u5931\u7075\u611F\u6765\u6E90\uFF09
            fsBusy=true;
            try{
              if(document.fullscreenElement||document.webkitFullscreenElement){
                if(fsLocked)setLocked(false);
                if(document.exitFullscreen)await document.exitFullscreen();
                else if(document.webkitExitFullscreen)document.webkitExitFullscreen();
                return;
              }
              if(wrap.requestFullscreen)await wrap.requestFullscreen();
              else if(wrap.webkitRequestFullscreen)wrap.webkitRequestFullscreen();
              else if(el.webkitEnterFullscreen){el.webkitEnterFullscreen();return;} // iOS \u539F\u751F\u5168\u5C4F
              else return;
              // \u5168\u5C4F\u540E\u9501\u6A2A\u5C4F\uFF1B\u4E0D await \u7B49\u5B83\uFF08\u90E8\u5206\u673A\u578B lock \u8FDF\u8FDF\u4E0D\u8FD4\u56DE\u4F1A\u62D6\u4F4F\u540E\u7EED\u64CD\u4F5C\uFF09\uFF0C
              // \u4E0D\u652F\u6301/\u88AB\u62D2\u5C31\u4FDD\u6301\u5168\u5C4F\u4E0D\u62A5\u9519
              try{const p=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');
                if(p&&p.catch)p.catch(()=>{});}catch{}
            }catch{}finally{fsBusy=false;}
            fsLabel();
          });
          const onFsChange=()=>{
            // \u5EF6\u5230\u4E0B\u4E00\u5E27\u518D\u66F4\u65B0 UI\uFF0C\u907F\u5F00\u5168\u5C4F\u5207\u6362\u52A8\u753B\u671F\u95F4\u7684\u4E3B\u7EBF\u7A0B\u62A2\u5360\uFF0C\u51CF\u5C11\u5361\u987F
            requestAnimationFrame(()=>{fsLabel();pokeOverlay();applyOverscan();});
            setTimeout(applyOverscan,350); // \u9501\u6A2A\u5C4F\u65CB\u8F6C\u843D\u5B9A\u540E\u518D\u6309\u65B0\u5C3A\u5BF8\u5916\u6269\u4E00\u6B21
            if(document.fullscreenElement||document.webkitFullscreenElement)startStats();
            else stopStats();
            if(!(document.fullscreenElement||document.webkitFullscreenElement)){
              if(fsLocked)setLocked(false);
              pointers.clear();pinchDist=0;pinchDX=0;pinchDY=0;pinchMid=null;
              try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch{}
            }
          };
          document.addEventListener('fullscreenchange',onFsChange);
          document.addEventListener('webkitfullscreenchange',onFsChange);
          window.addEventListener('resize',applyOverscan);
          window.addEventListener('orientationchange',()=>setTimeout(applyOverscan,350));
    