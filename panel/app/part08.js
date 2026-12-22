leCompare(String(ge.id))),we=le.filter(me=>!E.has(me.id)&&(qe.get(me.id)||0)<=Date.now()&&!(Number(ko(me)?.cooldownUntil)>Date.now())),ie=(we.length?we:le.filter(me=>!E.has(me.id))).find(me=>!(Kb(me)&&Ar.size>=es));if(!ie)break;let pt=await Ii(ie).catch(()=>null);if(pt){qe.delete(ie.id);try{ae.rmSync(ye.join(Te,ie.id),{recursive:!0,force:!0})}catch{}await ee.remove(ie.id),y(ie.id),Xt(ie,{name:pt.name,status:"done"},"history-claim"),console.log("\u5386\u53F2\u5E93\u9886\u53D6\u5254\u9664\uFF1A\u5DF2\u5165\u5E93\u4E0D\u518D\u4E0B\u8F7D",ie.name,"\u5386\u53F2:",pt.name,pt.source);continue}let je=N.filter(me=>me.id!==ie.id&&Os(me,ie)&&["done","queued","downloading","uploading","paused"].includes(me.status)&&(me.status==="done"||rm(me,ie))).sort((me,ge)=>(me.status==="done"?0:1)-(ge.status==="done"?0:1)||new Date(me.createdAt)-new Date(ge.createdAt)||String(me.id).localeCompare(String(ge.id)))[0];if(je){qe.delete(ie.id);try{ae.rmSync(ye.join(Te,ie.id),{recursive:!0,force:!0})}catch{}await ee.remove(ie.id),y(ie.id),Xt(ie,je,"claim"),console.log("\u9886\u53D6\u53BB\u91CD\uFF1A\u5DF2\u5254\u9664\u91CD\u590D\u6392\u961F\u4EFB\u52A1",ie.name,"\u4FDD\u7559:",je.name||je.id,je.status);continue}let Ge=U();if(Ge){let me=await Ge.$executeRawUnsafe(`UPDATE offline_tasks AS o SET status='downloading', worker_id=$2, assigned_worker=$2,
               lease_until=NOW()+($3::int * INTERVAL '1 millisecond'), heartbeat_at=NOW(),
               error='\u6392\u961F\u7ED3\u675F\uFF0C\u5F00\u59CB\u4E0B\u8F7D\u2026',
               stream_state=(CASE WHEN COALESCE(o.stream_state,'') LIKE '{%'
                 THEN o.stream_state::jsonb ELSE '{}'::jsonb END
                 || jsonb_build_object('restartPriority',
                      jsonb_build_object(
                        'phase', CASE WHEN COALESCE(o.stream_state,'') LIKE '{%'
                          AND (o.stream_state::jsonb->'restartPriority'->>'phase')='restart-queued'
                          THEN 'restart-active' ELSE 'active' END,
                        'at',(EXTRACT(EPOCH FROM NOW())*1000)::bigint,
                        'queuedAt', CASE WHEN COALESCE(o.stream_state,'') LIKE '{%'
                          THEN COALESCE((o.stream_state::jsonb->'restartPriority'->>'queuedAt')::bigint,
                            (EXTRACT(EPOCH FROM NOW())*1000)::bigint)
                          ELSE (EXTRACT(EPOCH FROM NOW())*1000)::bigint END,
                        'worker',$2)))::text,
               updated_at=NOW()
             WHERE o.id=$1 AND o.status='queued'
               AND (o.lease_until IS NULL OR o.lease_until < NOW() OR o.worker_id=$2)
               AND NOT EXISTS (
                 SELECT 1 FROM offline_tasks d
                 WHERE d.id<>o.id
                   AND d.status IN ('done','queued','downloading','uploading','paused')
                   AND ((COALESCE(o.hash,'')<>'' AND lower(COALESCE(d.hash,''))=lower(o.hash))
                        OR d.link=o.link)
                   AND (d.status='done' OR d.created_at<o.created_at
                        OR (d.created_at=o.created_at AND d.id<o.id)))`,ie.id,K,he).catch(()=>0);if(!Number(me)){E.add(ie.id);let ge=await Ua(ie).catch(()=>null);if(ge){qe.delete(ie.id);try{ae.rmSync(ye.join(Te,ie.id),{recursive:!0,force:!0})}catch{}await ee.remove(ie.id),y(ie.id),Xt(ie,ge,"claim-guard"),console.log("\u9886\u53D6\u53BB\u91CD\uFF08\u539F\u5B50\u5B88\u536B\uFF09\uFF1A\u5DF2\u5254\u9664\u91CD\u590D\u6392\u961F\u4EFB\u52A1",ie.name,"\u4FDD\u7559:",ge.name||ge.id,ge.status)}continue}}Ie.add(ie.id),et.set(ie.id,{...ie,status:"downloading",claimedAt:Date.now()}),qt(ie),Kb(ie)&&Ar.add(ie.id);let Mt=await Ua(ie).catch(()=>null);if(Mt){Ar.delete(ie.id),et.delete(ie.id),Ie.delete(ie.id),qe.delete(ie.id);try{ae.rmSync(ye.join(Te,ie.id),{recursive:!0,force:!0})}catch{}await ee.remove(ie.id),y(ie.id),Xt(ie,Mt,"post-claim"),console.log("\u9886\u53D6\u540E\u53BB\u91CD\uFF1A\u540E\u5230\u7EBF\u5254\u9664\u91CD\u590D\u4EFB\u52A1",ie.name,"\u4FDD\u7559:",Mt.name||Mt.id,Mt.status);continue}{let me=Br(ie);me&&(me.phase==="priority-queued"||me.phase==="normal-queued")&&await ci(ie,{...me,phase:me.phase==="priority-queued"?"priority-active":"normal-active"}).catch(()=>{})}ko(ie)&&await AO(ie).catch(()=>{});{let me=Ns(ie);me?.phase==="rotate-queued"&&await vd(ie,{...me,phase:"rotate-active",tried:[...new Set([...me.tried||[],K])],at:Date.now()}).catch(()=>{})}let Je=await ee.get(ie.id).catch(()=>null);if(Je&&Object.assign(ie,Je),ie.kind==="http"){let me=await ue(ie).catch(()=>({resolved:!1}));if(me.htmlNoLink){let ge=(tt.get(ie.id)||{}).chatId||Kn(ie);tt.delete(ie.id),await Or(ie,me.error,ge);continue}if(me.resolved){et.set(ie.id,{...ie,status:"downloading",claimedAt:Date.now()});let ge=await Ua(ie).catch(()=>null);if(ge){Ar.delete(ie.id),et.delete(ie.id),Ie.delete(ie.id),qe.delete(ie.id),await ee.remove(ie.id),y(ie.id),Xt(ie,ge,"post-claim"),console.log("\u5206\u4EAB\u9875\u6539\u5199\u540E\u53BB\u91CD\uFF1A\u5254\u9664\u91CD\u590D\u4EFB\u52A1",ie.name,"\u4FDD\u7559:",ge.name||ge.id);continue}}}let Ae=tt.get(ie.id)||{};if(tt.delete(ie.id),ie.status="downloading",ie.workerId=K,!Ge){let me=is(ie.streamState),ge=me.restartPriority?.phase==="restart-queued";me.restartPriority={phase:ge?"restart-active":"active",at:Date.now(),queuedAt:me.restartPriority?.queuedAt||null,worker:K},ie.streamState=JSON.stringify(me),await ee.update(ie.id,{status:"downloading",streamState:ie.streamState,error:ge?"\u91CD\u542F\u4F18\u5148\u6062\u590D\uFF1A\u65AD\u70B9\u7EED\u4F20\u4E2D\u2026":"\u6392\u961F\u7ED3\u675F\uFF0C\u5F00\u59CB\u4E0B\u8F7D\u2026"}).catch(()=>{})}console.log("\u79BB\u7EBF\u4EFB\u52A1\u51FA\u961F\u5F00\u59CB",ie.kind,ie.name,"active="+Ie.size);let vt=Ae.chatId||Kn(ie);ZO(ie,Ae.req||null,vt).catch(me=>Or(ie,me.message,vt))}let I=w,k=bd,B=pm,q=I.filter(N=>N.status==="queued"&&Pe(N)).sort((N,$)=>k(N)-k($)||B(N)-B($)||String(N.id).localeCompare(String($.id)));for(let N=0;N<q.length;N++){let $=(qe.get(q[N].id)||0)-Date.now(),Y=Br(q[N]),V=ko(q[N]),te=Ns(q[N]),we=(Co(q[N])?.phase==="restart-queued"?"\u91CD\u542F\u4F18\u5148\u6062\u590D\uFF1A":fm(q[N])?"\u6682\u505C\u81EA\u52A8\u5165\u961F\uFF1A":"")+(te?.phase==="rotate-queued"?`\u6362\u7EBF\u627E\u6E90\uFF1A\u5DF2\u627E\u8FC7 ${(te.tried||[]).length} \u6761\u7EBF\u6CA1\u627E\u5230\uFF0C\u6362\u5230\u672C\u7EBF\u7EE7\u7EED\u627E\uFF08\u7B2C ${N+1} \u4F4D\uFF09`:/找源1分钟/.test(Qb.get(q[N].id)||"")&&$>0?`\u627E\u6E901\u5206\u949F\u6CA1\u627E\u5230\u6E90\uFF0C\u5DF2\u6362\u4E0B\u4E00\u4E2A\u6392\u961F\u4EFB\u52A1\uFF1B\u8FD9\u4E2A\u6392\u961F\u7B2C ${N+1} \u4F4D\u7B49\u5F85\u518D\u627E\uFF08\u5DF2\u8F6C\u5B58/\u65AD\u70B9\u4FDD\u7559\uFF09`:Y?.phase==="priority-queued"?`\u51FA\u9519\u4F18\u5148\u91CD\u8BD5\u6392\u961F\u4E2D\uFF1A\u7B2C ${N+1} \u4F4D\uFF0C\u524D\u9762\u6B63\u5728\u4E0B\u8F7D\u7684\u4E0B\u5B8C\u5C31\u4F18\u5148\u7EED\u4F20\uFF08\u5DF2\u8F6C\u5B58\u5206\u7247\u4E0D\u91CD\u4E0B\uFF09`:V||Y?.phase==="normal-queued"?`\u5DF2\u5206\u914D\u5230\u6392\u961F\u6700\u540E\u9762\uFF1A\u7B2C ${N+1} \u4F4D\uFF08${String(V?.reason||Y?.lastError||"\u53CD\u590D\u51FA\u9519/\u627E\u4E0D\u5230\u6E90").slice(0,80)}\uFF1B\u524D\u9762\u6B63\u5E38\u4EFB\u52A1\u5148\u4E0B\uFF09`:$>0?`\u5F3A\u884C\u91CD\u8BD5 2 \u5206\u949F\u4ECD\u65E0\u8FDB\u5EA6\uFF0C\u5DF2\u6362\u4E0B\u4E00\u4E2A\u5148\u4E0B\uFF0C\u8FD9\u4E2A\u7EA6 ${Math.ceil($/6e4)} \u5206\u949F\u540E\u81EA\u52A8\u91CD\u8BD5\uFF08\u5176\u4ED6\u7EBF\u8DEF\u4E5F\u53EF\u9886\uFF09`:`\u6392\u961F\u4E2D\uFF1A${fe[K]||K}\u7B2C ${N+1} \u4F4D\uFF0C\u524D\u9762\u4EFB\u52A1\u5B8C\u6210/\u5931\u8D25/\u53D6\u6D88\u540E\u81EA\u52A8\u5F00\u59CB\uFF08\u672C\u7EBF\u6700\u591A ${He} \u4E2A\u540C\u65F6\u4E0B\u8F7D\uFF09`);q[N].error!==we&&await ee.update(q[N].id,{error:we}).catch(()=>{})}}catch(w){console.error("scheduleQueue:",w.message)}finally{g===Yb&&(km=!1),Cm&&(Cm=!1,setTimeout(()=>Lr().catch(()=>{}),300))}}async function Gc(c,g,w){tt.set(c.id,{req:g,chatId:w}),await gm(c,w),c.status="queued",await ee.update(c.id,{status:"queued",error:`\u6392\u961F\u4E2D\uFF1A\u524D\u9762\u4EFB\u52A1\u5B8C\u6210/\u5931\u8D25/\u53D6\u6D88\u540E\u81EA\u52A8\u5F00\u59CB\uFF08\u6700\u591A ${He} \u4E2A\u540C\u65F6\u4E0B\u8F7D\uFF09`}).catch(()=>{}),await Lr();let y=await ee.getLight(c.id).catch(()=>null);return y&&(c.status=y.status),c}let Qb=new Map,Tm=new Set;async function di(c,g,w,y){if(!Tm.has(c.id)){Tm.add(c.id);try{return await YO(c,g,w,y)}finally{Tm.delete(c.id)}}}async function YO(c,g,w,y){Qb.set(c.id,y||"\u627E\u6E90\u6162"),await mm(c,null).catch(()=>{});let E=fe;if(/找源1分钟/.test(y||"")){let B=await ee.get(c.id).catch(()=>null)||c,q=Ns(B)||{},N=[...new Set([...q.tried||[],K])],$=await ht(c.kind,c.link).catch(()=>[...ne]),Y=await Ye().catch(()=>({})),V=$.filter(we=>!N.includes(we)).sort((we,Le)=>(Y[we]||0)-(Y[Le]||0))[0];if(V){qe.set(c.id,Date.now()+180*1e3),await vd(B,{phase:"rotate-queued",tried:N,at:Date.now(),queuedAt:Date.now()}),await ee.update(c.id,{status:"queued",assignedWorker:V,workerId:null,speedKbs:0,error:`\u6362\u7EBF\u627E\u6E90\uFF1A${E[K]||K}\u627E\u6E901\u5206\u949F\u6CA1\u627E\u5230\uFF0C\u6362${E[V]||V}\u7EE7\u7EED\u627E\uFF08\u5DF2\u627E\u8FC7${N.length}\u6761\u7EBF\uFF09`}).catch(()=>{});let we=U();we&&await we.$executeRawUnsafe("UPDATE offline_tasks SET lease_until=NULL, heartbeat_at=NULL WHERE id=$1",c.id).catch(()=>{}),jt(c.id),tt.set(c.id,{req:g,chatId:w}),console.log("\u627E\u6E90\u6362\u7EBF",c.name,K,"->",V,"tried="+N.join(","));return}await vd(B,{phase:"exhausted",tried:N,at:Date.now(),queuedAt:Date.now()}).catch(()=>{}),qe.set(c.id,Date.now()+180*1e3),await Dc(B,"\u5404\u6761\u7EBF\u90FD\u627E\u8FC7\u4ECD\u6CA1\u627E\u5230\u6E90",180*1e3).catch(()=>{});let te=await Fe(c.kind,c.link).catch(()=>K);await ee.update(c.id,{status:"queued",assignedWorker:te,workerId:null,speedKbs:0,error:"\u5404\u6761\u7EBF\u90FD\u627E\u8FC7\u4ECD\u6CA1\u627E\u5230\u6E90\uFF0C\u5DF2\u5206\u914D\u5230\u6392\u961F\u6700\u540E\u9762\uFF1B\u524D\u9762\u6B63\u5E38\u4EFB\u52A1\u5148\u4E0B\uFF08\u5DF2\u8F6C\u5B58/\u65AD\u70B9\u4FDD\u7559\uFF09"}).catch(()=>{});let le=U();le&&await le.$executeRawUnsafe("UPDATE offline_tasks SET lease_until=NULL, heartbeat_at=NULL WHERE id=$1",c.id).catch(()=>{}),jt(c.id),tt.set(c.id,{req:g,chatId:w}),console.log("\u627E\u6E90\u5404\u7EBF\u90FD\u8BD5\u8FC7\u964D\u961F\u5C3E",c.name);return}qe.set(c.id,Date.now()+180*1e3),await Dc(c,y||"\u627E\u4E0D\u5230\u6E90/\u53CD\u590D\u65E0\u8FDB\u5EA6",180*1e3).catch(()=>{});let I=await Fe(c.kind,c.link).catch(()=>K);await ee.update(c.id,{status:"queued",assignedWorker:I,workerId:null,speedKbs:0,error:`\u5F3A\u884C\u91CD\u8BD5\u4ECD\u65E0\u6B63\u5E38\u4E0B\u8F7D\uFF0C\u5DF2\u5206\u914D\u5230\u6392\u961F\u6700\u540E\u9762\uFF1B\u524D\u9762\u6B63\u5E38\u4EFB\u52A1\u5148\u4E0B\uFF08${y||"\u627E\u6E90\u6162"}\uFF09`}).catch(()=>{});let k=U();k&&await k.$executeRawUnsafe("UPDATE offline_tasks SET lease_until=NULL, heartbeat_at=NULL WHERE id=$1",c.id).catch(()=>{}),jt(c.id),tt.set(c.id,{req:g,chatId:w}),console.log("\u79BB\u7EBF\u4EFB\u52A1\u5F3A\u91CD\u8BD5\u65E0\u8FDB\u5EA6\uFF0C\u6362\u4E0B\u4E00\u4E2A\u4EFB\u52A1",c.kind,c.name)}function jt(c){St.delete(c),Ar.delete(c),et.delete(c),Ie.delete(c)&&console.log("\u79BB\u7EBF\u4EFB\u52A1\u91CA\u653E\u540D\u989D",c,"active="+Ie.size),tt.delete(c),setTimeout(()=>Lr().catch(()=>{}),500)}async function e_(c,g,w){let y=ba(c);if(y.size&&tr(y.size))throw new Error(`\u6587\u4EF6 ${s(y.size)} \u8D85\u8FC7\u4E0A\u9650 ${ct}`);let E=It();if(!E.ok)throw new Error(E.error);if(y.kind==="http"){let te=await D(y.url,y.name);if(te.htmlNoLink)throw new Error(te.error);te.resolved?(y.originalUrl=y.url,y.url=te.link,te.name&&(y.name=te.name),y.size=null):(te.name&&(y.name=te.name),te.size&&!y.size&&(y.size=te.size))}await ts();let I=await ee.findSameAddress(y);if(y.originalUrl){let te=await ee.findSameAddress({kind:"http",url:y.originalUrl,hash:null}).catch(()=>[]),le=new Set(I.map(we=>we.id));I=I.concat(te.filter(we=>!le.has(we.id)))}let k=te=>Os(te,y)||y.originalUrl&&li(te)===li({link:y.originalUrl}),B=(te,le)=>new Date(te.createdAt)-new Date(le.createdAt)||String(te.id).localeCompare(String(le.id)),q=await Ii(y).catch(()=>null)||(y.originalUrl?await Ii({...y,url:y.originalUrl,link:y.originalUrl}).catch(()=>null):null);if(q)return Xt(y,{name:q.name,status:"done"},"submit-history"),await ja().catch(()=>{}),{task:{id:q.taskId||"history:"+q.shareCode,name:q.name,shareCode:q.shareCode,status:"done"},duplicate:!0,alreadyDone:!0,history:q};let N=I.filter(te=>te.status==="done"&&k(te)).sort(B)[0];if(N)return Xt(y,N,"submit-done"),await Ls(),{task:N,duplicate:!0,alreadyDone:!0};let $=I.filter(te=>k(te)&&["downloading","uploading","queued"].includes(te.status)).sort(B)[0];if($){Xt(y,$,"submit-existing"),await gm($,w);let te=tt.get($.id);return te&&(te.chatId=w),{task:$,duplicate:!0}}let Y=I.filter(te=>k(te)&&["failed","cancelled","paused"].includes(te.status)).sort((te,le)=>(Number(le.uploadedBytes)||0)-(Number(te.uploadedBytes)||0)||B(te,le))[0];if(Y){let te=ye.join(Te,Y.id),le=Y.size||y.size;if(!Rr(Y.kind)||!Un(le)){let Le=rr(le,fn(te));if(Le){let ie="\u4E0B\u8F7D\u5931\u8D25\uFF1A\u670D\u52A1\u5668\u78C1\u76D8\u7A7A\u95F4\u4E0D\u8DB3\u3002"+Le;throw rs({...Y,size:le},te),await ee.update(Y.id,{error:ie,progress:0}),new Error(ie)}}if(y.originalUrl&&Y.link!==y.url){let Le=await ee.get(Y.id).catch(()=>null);Le&&Object.assign(Y,Le),Y.link=y.url,Y.name=o(y.name),Y.size=y.size||null,Y.uploadedBytes=0,Y.chunkCount=0,Y.chunksJson="[]",Y.mode="",await ee.update(Y.id,{link:Y.link,name:Y.name,size:Y.size,uploadedBytes:0,chunkCount:0,chunksJson:"[]",mode:"",progress:0}).catch(()=>{}),await Xn(Y,ie=>{ie.sharePage={from:y.originalUrl,at:Date.now()}}).catch(()=>{})}Y.status="downloading",await ci(Y,{failures:0,phase:"manual-active"}).catch(()=>{}),le&&(Y.size=le);let we=Y.mode==="stream"&&le?Math.min(99,Math.round((Y.uploadedBytes||0)/le*100)):le?Math.min(99,Math.round(fn(te)/le*100)):0;return await ee.update(Y.id,{status:"downloading",progress:we,error:Y.mode==="stream"?"\u91CD\u8BD5\u4E2D\uFF1A\u4ECE\u5DF2\u8F6C\u5B58\u5904\u7EED\u4F20\u2026":"\u91CD\u8BD5\u4E2D\uFF1A\u7EED\u4F20\u5DF2\u4E0B\u90E8\u5206\u2026"}),Y.assignedWorker=await Fe(Y.kind,Y.link),await ee.update(Y.id,{assignedWorker:Y.assignedWorker}).catch(()=>{}),await Gc(Y,g,w),{task:Y,retried:!0}}if(!Rr(y.kind)){let te=rr(y.size);if(te)throw new Error(te)}let V={id:Ki.randomUUID(),link:y.url,kind:y.kind,name:o(y.name),size:y.size,hash:y.hash||"",status:"downloading",streamState:y.originalUrl?JSON.stringify({sharePage:{from:y.originalUrl,at:Date.now()}}):"",assignedWorker:await Fe(y.kind,y.url)};return await ee.create(V),console.log("\u79BB\u7EBF\u4EFB\u52A1\u5DF2\u5EFA",V.kind,V.hash||"",V.name),await Gc(V,g,w),{task:V}}async function JO(c,g,w,y={}){let{links:E,skippedOwn:I}=mV(c,{ownHosts:y.ownHosts||[]});X(E);let k=[],B=new Map;for(let N of E){let $=li({link:N});if($&&B.has($)){let V=B.get($),te=V.task&&V.task.name||"";if(!te)try{te=ba(N).name}catch{}Xt({name:te},V.task||null,"batch"),k.push({link:N,task:V.task||null,duplicate:!0,batchDuplicate:!0,alreadyDone:!!V.alreadyDone,error:V.error||void 0});continue}let Y;try{Y={link:N,...await e_(N,g,w)}}catch(V){Y={link:N,error:V.message}}$&&B.set($,Y),k.push(Y)}for(let N of I)k.push({link:N,skippedOwn:!0});let q={total:k.length,started:0,queued:0,duplicate:0,alreadyDone:0,retried:0,skippedOwn:0,errors:0};for(let N of k)N.skippedOwn?q.skippedOwn++:N.error&&!N.batchDuplicate?q.errors++:N.alreadyDone?q.alreadyDone++:N.duplicate?q.duplicate++:N.retried?q.retried++:N.task&&N.task.status==="queued"?q.queued++:q.started++;return{total:k.length,links:E,results:k,summary:q}}async function ZO(c,g,w){if(c._light){let y=await ee.get(c.id).catch(()=>null);y&&Object.assign(c,y)}if(c.kind==="video")Sm(c,g,w).catch(y=>Or(c,y.message,w));else if(c.kind==="ed2k"){if(!await xb())throw new Error(de.error||"\u7535\u9A74\u5F15\u64CE\u6CA1\u8D77\u6765");let y=await ir(["--remote","add",c.link]);if(!y.ok)throw new Error("njMule \u6DFB\u52A0\u5931\u8D25\uFF1A"+y.out.slice(0,200));let E=ns(c);await ee.update(c.id,{status:"downloading",...E?{mode:"stream"}:{},error:E?"\u7535\u9A74\u627E\u6E90\u4E2D 0/60\u79D2\uFF1A\u8FB9\u4E0B\u8FB9\u8F6C\u5B58\uFF0C\u8FDE\u7EED\u524D\u7F00\u6EE1 4MB \u5C31\u8F6C\u5B58\u7535\u62A5\uFF1B\u6EE11\u5206\u949F\u6CA1\u627E\u5230\u5C31\u6362\u7EBF":"\u7535\u9A74\u627E\u6E90\u4E2D 0/60\u79D2\uFF1A\u5DF2\u4EA4\u7ED9\u7535\u9A74\u5F15\u64CE\uFF0C\u6B63\u5728\u8FDE\u63A5\u670D\u52A1\u5668/Kad \u627E\u6E90\uFF1B\u6EE11\u5206\u949F\u6CA1\u627E\u5230\u5C31\u6362\u7EBF"})}else if(c.kind!=="ed2k"&&Rr(c.kind)&&(c.mode==="stream"||Un(c.size)||c.kind==="http"&&/^https?:/i.test(c.link)&&!c.size||(c.kind==="magnet-bt"||c.kind==="torrent")&&!on("aria2c")))Hc(c,g,w);else if(on("aria2c"))de.aria2=!0,Ao(c,g,w);else if(c.kind==="http"&&/^https?:/i.test(c.link))jO(c,g,w);else{await ee.update(c.id,{error:"\u79BB\u7EBF\u5F15\u64CE\u5B89\u88C5\u4E2D\uFF0C\u88C5\u597D\u81EA\u52A8\u5F00\u59CB\u4E0B\u8F7D\u2026"}).catch(()=>{}),Om().catch(()=>{});for(let y=0;y<60&&!on("aria2c");y++)await new Promise(E=>setTimeout(E,5e3));if(!on("aria2c"))throw new Error("aria2 \u5F15\u64CE\u5B89\u88C5\u8D85\u65F6\uFF0C\u91CD\u542F\u5B9E\u4F8B\u6216\u7A0D\u540E\u518D\u53D1\u4E00\u6B21\u5730\u5740");de.aria2=!0,Ao(c,g,w)}}let OK=9728e3;function t_(c){if(!c||c.length<27)return null;let g=5,w=c.subarray(g,g+16).toString("hex");g+=16;let y=c.readUInt16LE(g);if(g+=2+y*16,g+4>c.length)return null;let E=c.readUInt32LE(g);g+=4;let I=new Map,k=null,B=null;for(let N=0;N<E&&g+3<=c.length;N++){let $=c[g],Y=c.readUInt16LE(g+1);if(g+=3,g+Y>c.length)break;let V=c.subarray(g,g+Y);g+=Y;let te=null,le=we=>{if(g+we>c.length)throw new Error("truncated")};try{if($===1)le(16),g+=16;else if($===2){le(2);let we=c.readUInt16LE(g);g+=2,le(we),te=c.subarray(g,g+we).toString("utf8"),g+=we}else if($===3)le(4),te=c.readUInt32LE(g),g+=4;else if($===4)le(4),g+=4;else if($===5||$===9)le(1),te=c[g],g+=1;else if($===6){le(2);let we=c.readUInt16LE(g);g+=2+Math.floor(we/8)+1}else if($===7){le(4);let we=c.readUInt32LE(g);g+=4+we}else if($===8)le(2),te=c.readUInt16LE(g),g+=2;else if($===10){le(2);let we=c.readUInt16LE(g);g+=2+we}else if($===11)le(8),te=Number(c.readBigUInt64LE(g)),g+=8;else if($>=17&&$<=32){let we=$-16;le(we),te=c.subarray(g,g+we).toString("utf8"),g+=we}else break}catch{break}if(Y===1&&V[0]===1&&typeof te=="string"&&(B=te),Y===1&&(V[0]===2||V[0]===17)&&typeof te=="number"&&(k=te),Y>1&&typeof te=="number"&&(V[0]===9||V[0]===10)){let we=V.subarray(1).toString("ascii"),Le=I.get(we)||{};I.set(we,Le),V[0]===9?Le.start=te:Le.end=te}}let q=[...I.values()].filter(N=>N.start!=null).sort((N,$)=>N.start-$.start);return{hash:w,nParts:y,size:k,name:B,gaps:q,prefix:q.length?q[0].start:k}}function QO(c){let g=[ye.join(Fn,"temp"),Fn],w=new Set;for(let y of g){let E=[];try{E=ae.readdirSync(y,{withFileTypes:!0})}catch{continue}let I=[y,...E.filter(k=>k.isDirectory()).map(k=>ye.join(y,k.name))];for(let k of I){if(w.has(k))continue;w.add(k);let B=[];try{B=ae.readdirSync(k)}catch{continue}for(let q of B.filter(N=>N.endsWith(".part.met")))try{let N=t_(ae.readFileSync(ye.join(k,q)));if(N&&N.hash===String(c).toLowerCase())return{meta:N,partPath:ye.join(k,q.slice(0,-4))}}catch{}}}return null}let Oo=new Map;function eL(c,g,w){return!w||g%4096||!on("fallocate")?Promise.resolve(!1):new Promise(y=>wc("fallocate",["--punch-hole","--keep-size","-o",String(g),"-l",String(w),c],{timeout:3e4},E=>y(!E)))}async function Im(c,g,w,y){if(c._light&&Number(c.uploadedBytes||0)>0){let B=await ee.get(c.id).catch(()=>null);B&&Object.assign(c,B)}let E=Oo.get(c.id);if(!E){let B=Sd(c);E=new Wa(c,c.name,c.size,B),Oo.set(c.id,E)}if(E.gapUnknown)throw new Error("\u6709\u4E00\u6574\u7247\u5206\u7247\u8BB0\u5F55\u4E22\u5931\u4E14\u4F4D\u7F6E\u4E0D\u660E\uFF0C\u5DF2\u4E2D\u6B62\u907F\u514D\u751F\u6210\u635F\u574F\u6587\u4EF6");let I=y?c.size:Math.floor(w/i)*i;if(I>E.uploaded){let B=ae.openSync(g,"r");try{let q=E.uploaded;for(;q<I;){let N=Math.min(i,I-q),$=Buffer.alloc(N),Y=ae.readSync(B,$,0,N,q);if(Y<=0)throw new Error("\u8BFB .part \u6587\u4EF6\u5931\u8D25\uFF0C\u504F\u79FB "+q);await E.write($.subarray(0,Y)),q+=Y}}finally{ae.closeSync(B)}}let k=Math.floor(E.uploaded/i)*i;return k>(E.punchedTo||0)&&await eL(g,E.punchedTo||0,k-(E.punchedTo||0))&&(E.punchedTo=k),E}let Am=!1,os=new Map;async function Rm(){if(!Am){Am=!0;try{let c=[];for(let w of[...Ie]){let y=et.get(w);if(!y||y.kind!=="ed2k")continue;let E=await ee.getLight(w).catch(()=>null);E&&E.kind==="ed2k"&&E.status==="downloading"&&c.push({...y,...E,link:E.link||y.link,claimedAt:y.claimedAt})}if(!c.length||!await xb())return;let g=await ir(["--remote","downloads"]);for(let w of c){let y=ye.join(yt,w.name);if(!(ae.existsSync(y)&&(!w.size||ae.statSync(y).size===w.size))){let k=w.size&&ae.readdirSync(yt).map(B=>ye.join(yt,B)).find(B=>{try{return ae.statSync(B).isFile()&&ae.statSync(B).size===w.size}catch{return!1}});k&&(y=k)}if(ae.existsSync(y)&&(!w.size||ae.statSync(y).size===w.size)){try{let k;if(ns(w)&&(w.uploadedBytes>0||Oo.has(w.id))){let B=await Im(w,y,w.size,!0);k=await Uc(w,B,w.name,w.size,null),Oo.delete(w.id);try{ae.unlinkSync(y)}catch{}await ee.update(w.id,{status:"done",progress:100,shareCode:k.shortCode,error:""}),jt(w.id)}else k=await Mc(w,[{path:y,name:w.name}],null);await ui(w,`\u2705 \u79BB\u7EBF\u4E0B\u8F7D\u5B8C\u6210\uFF1A${k.fileName}\uFF08${s(k.sizeBytes)}\uFF09
\u25B6\uFE0F \u64AD\u653E\u5730\u5740\uFF1A${h(k.shortCode,null)}
\u2B07\uFE0F \u4E0B\u8F7D\u5730\u5740\uFF1A${f(k.shortCode,null)}
\u{1F517} \u5206\u4EAB\u9875\uFF1A${m(k.shortCode,null)}`,Kn(w)),ir(["--remote","cancel",w.hash]).catch(()=>{}),console.log("\u79BB\u7EBF\u5B8C\u6210",w.name,k.shortCode)}catch(k){await Or(w,"\u8F6C\u5B58\u7535\u62A5\u5931\u8D25\uFF1A"+k.message)}continue}if(ns(w)&&w.hash&&w.size)try{let k=QO(w.hash);if(k&&k.meta.prefix!=null&&ae.existsSync(k.partPath)){let B=await Im(w,k.partPath,k.meta.prefix,!1);w.uploadedBytes=B.uploaded,w.chunkCount=B.chunks.length,B.uploaded>0&&await ee.update(w.id,{mode:"stream",error:`\u7535\u9A74\u8FB9\u4E0B\u8FB9\u8F6C\u5B58\u4E2D\uFF1A\u8FDE\u7EED\u524D\u7F00 ${nt(k.meta.prefix)}\uFF0C\u5DF2\u8F6C\u5B58 ${nt(B.uploaded)}\uFF08${B.chunks.length} \u7247\uFF09/ \u5171 ${nt(w.size)}\uFF0C\u5DF2\u8F6C\u5B58\u90E8\u5206\u5DF2\u91CA\u653E\u78C1\u76D8`}).catch(()=>{})}}catch(k){console.error("\u7535\u9A74\u8FB9\u4E0B\u8FB9\u8F6C\u5B58\u5931\u8D25:",w.name,k.message)}let E=g.out.split(`
`),I=E.findIndex(k=>w.hash&&k.toLowerCase().includes(w.hash)||k.includes(w.name));if(I>=0){let k=E.slice(I,I+3).join(" "),B=k.match(/(\d+(?:\.\d+)?)\s*%/),q=k.match(/(\d+)\s*\/\s*(\d+)(?!\s*%)/),N=k.match(/([\d.]+)\s*(KB|MB|KiB|MiB)\/s/i),$={speedKbs:N?Math.round(Bs(N[1]+N[2]+"/s")):0};B&&($.progress=Math.min(99,Number(B[1])));let Y=ns(w)&&w.uploadedBytes>0?`\uFF0C\u5DF2\u8F6C\u5B58 ${nt(w.uploadedBytes)}\uFF08${w.chunkCount||0} \u7247\uFF09`:"",V=Math.max(0,Math.round((Date.now()-(w.claimedAt||Date.now()))/1e3));$.error=q&&Number(q[1])>0?`\u7535\u9A74\u4E0B\u8F7D\u4E2D\uFF1A\u5DF2\u8FDE\u63A5 ${q[2]} \u4E2A\u6E90\uFF08${q[1]} \u4E2A\u6B63\u5728\u53D1\u9001\uFF09${N?"\uFF0C\u901F\u5EA6 "+N[1]+N[2]+"/s":""}${B?"\uFF0C\u5DF2\u4E0B "+B[1]+"%":"\uFF0C\u8FD8\u6CA1\u5F00\u59CB\u4E0B\u6587\u4EF6"}${Y}`:`\u7535\u9A74\u627E\u6E90\u4E2D ${Math.min(V,60)}/60\u79D2\uFF1A${q?"\u5DF2\u8FDE\u63A5 "+q[2]+" \u4E2A\u6E90\uFF080 \u4E2A\u6B63\u5728\u53D1\u9001\uFF09":"\u5DF2\u8FDE\u4E0A\u7535\u9A74\u7F51\u7EDC\uFF0C\u6B63\u5728\u627E\u6E90"}${B?"\uFF0C\u5DF2\u4E0B "+B[1]+"%":"\uFF0C\u8FD8\u6CA1\u5F00\u59CB\u4E0B\u6587\u4EF6"}${Y}\uFF1B\u6EE11\u5206\u949F\u6CA1\u627E\u5230\u5C31\u6362\u7EBF`,await ee.update(w.id,$);{let te=Math.round((B?Number(B[1])/100:0)*(w.size||0))+(w.uploadedBytes||0);os.has(w.id)||os.set(w.id,ai(w,async()=>{await ir(["--remote","cancel",w.hash]).catch(()=>{}),await ir(["--remote","add",w.link]).catch(()=>{})},{probe:!0,probeStartedAt:w.claimedAt||Date.now()}));{let le=os.get(w.id).tick(te,te>(w.uploadedBytes||0));if(le==="requeue"||le==="rotate"){os.delete(w.id),await ir(["--remote","cancel",w.hash]).catch(()=>{}),Oo.delete(w.id),await di(w,null,Kn(w),le==="rotate"?"\u7535\u9A74\u627E\u6E901\u5206\u949F\u6CA1\u627E\u5230\u6E90\uFF0C\u5DF2\u6362\u4E0B\u4E00\u4E2A\u6392\u961F\u4EFB\u52A1":"\u7535\u9A74\u5F3A\u884C\u91CD\u8BD5 2 \u5206\u949F\u4ECD\u65E0\u8FDB\u5EA6");continue}}}}else{{let k=Math.max(0,Math.round((Date.now()-(w.claimedAt||Date.now()))/1e3));await ee.update(w.id,{error:`\u7535\u9A74\u627E\u6E90\u4E2D ${Math.min(k,60)}/60\u79D2\uFF1A\u4EFB\u52A1\u5DF2\u4EA4\u7ED9\u7535\u9A74\u5F15\u64CE\uFF0C\u6B63\u5728\u8FDE\u63A5\u670D\u52A1\u5668/Kad \u627E\u6E90\uFF1B\u6EE11\u5206\u949F\u6CA1\u627E\u5230\u5C31\u6362\u7EBF`}).catch(()=>{})}os.has(w.id)||os.set(w.id,ai(w,async()=>{await ir(["--remote","cancel",w.hash]).catch(()=>{}),await ir(["--remote","add",w.link]).catch(()=>{})},{probe:!0,probeStartedAt:w.claimedAt||Date.now()}));{let k=os.get(w.id).tick(w.uploadedBytes||0,!1);if(k==="requeue"||k==="rotate"){os.delete(w.id),await ir(["--remote","cancel",w.hash]).catch(()=>{}),Oo.delete(w.id),await di(w,null,Kn(w),k==="rotate"?"\u7535\u9A74\u627E\u6E901\u5206\u949F\u6CA1\u627E\u5230\u6E90\uFF0C\u5DF2\u6362\u4E0B\u4E00\u4E2A\u6392\u961F\u4EFB\u52A1":"\u7535\u9A74\u5F3A\u884C\u91CD\u8BD5 2 \u5206\u949F\u4ECD\u65E0\u8FDB\u5EA6");continue}}}}}catch(c){console.error("offline poll:",c.message)}finally{Am=!1}}}let Bm=!1;async function Om(){if(!Bm){Bm=!0;try{if(on("aria2c")||(console.log("\u5B89\u88C5 aria2\u2026"),await new Promise(c=>wc("bash",["-c","apt-get update -qq && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends aria2 xz-utils python3 && apt-get clean && rm -rf /var/lib/apt/lists/*"],{timeout:6e5},(g,w,y)=>{g&&console.error("aria2 \u5B89\u88C5\u5931\u8D25:",String(y||g.message).slice(-300)),c()}))),!Oe()){console.log("\u4E0B\u8F7D njMule \u7535\u9A74\u5F15\u64CE\u2026");let c=ye.join(n,"njmule");ae.mkdirSync(c,{recursive:!0});let g=ye.join(ln,"njmule.tar.xz");if(ae.mkdirSync(ln,{recursive:!0}),await yd("https://github.com/njMule/njMule/releases/download/v0.9.0/njmule-0.9.0-linux-x64-static.tar.xz",g)){await new Promise(y=>wc("tar",["-xJf",g,"-C",c],{timeout:12e4},(E,I,k)=>{E&&console.error("njMule \u89E3\u538B\u5931\u8D25:",String(k||E.message).slice(-300)),y()}));let w=ye.join(c,"njmule-0.9.0-linux-x64-static","njmule");ae.existsSync(w)&&(ae.copyFileSync(w,ye.join(c,"njmule")),ae.chmodSync(ye.join(c,"njmule"),493)),ae.rmSync(g,{force:!0}),ae.rmSync(ye.join(c,"njmule-0.9.0-linux-x64-static"),{recursive:!0,force:!0})}else console.error("njMule \u4E0B\u8F7D\u5931\u8D25")}await Em().catch(c=>console.error("yt-dlp \u9884\u88C5\u5931\u8D25\uFF08\u53D1\u89C6\u9891\u5730\u5740\u65F6\u4F1A\u518D\u8BD5\uFF09:",c.message)),console.log("\u79BB\u7EBF\u5F15\u64CE\u5C31\u7EEA: aria2="+on("aria2c")+" njmule="+!!Oe()+" yt-dlp="+!!Ro())}catch(c){console.error("\u5F15\u64CE\u5B89\u88C5\u5931\u8D25:",c.message)}finally{Bm=!1}}}async function n_(){for(let c of[...Ie]){let g;try{g=await ee.getLight(c)}catch{continue}if(!g||["paused","cancelled","done","failed"].includes(g.status)){await Wr(g||et.get(c)||{id:c}).catch(()=>{}),g||ae.rmSync(ye.join(Te,c),{recursive:!0,force:!0}),jt(c);continue}if(["downloading","uploading","queued"].includes(g.status)){let w=await Ua(g).catch(()=>null);if(w){await Wr(g).catch(()=>{}),qe.delete(c);try{ae.rmSync(ye.join(Te,c),{recursive:!0,force:!0})}catch{}await ee.remove(c),Xt(g,w,"reconcile"),console.log("\u5BF9\u8D26\u53BB\u91CD\uFF1A\u540E\u5230\u7EBF\u505C\u5F15\u64CE\u5254\u9664\u91CD\u590D\u4EFB\u52A1",g.name,"\u4FDD\u7559:",w.name||w.id,w.status),jt(c)}}}}async function tL(){setTimeout(()=>Om().catch(()=>{}),se?5e3:6e4),de.amule=!!Oe(),de.aria2=on("aria2c"),ae.mkdirSync(Te,{recursive:!0}),await Tb().catch(()=>{}),await za(!0).catch(()=>{}),await ts();for(let g of(await ee.list(500).catch(()=>[])).filter(w=>w.status==="failed"&&w.size)){let w=ye.join(Te,g.id),y=rr(g.size,fn(w));if(y&&/未知错误|退出码|磁盘|空间|下不下/.test(g.error||"")){rs(g,w);let E=Rr(g.kind)&&Un(g.size)?`\u6587\u4EF6 ${nt(g.size)} \u6BD4\u8F83\u5927\uFF0C\u4E4B\u524D\u56E0\u670D\u52A1\u5668\u7A7A\u95F4\u4E0D\u8DB3\u5931\u8D25\u3002\u73B0\u5728\u652F\u6301\u8FB9\u4E0B\u8FB9\u8F6C\u5B58\uFF0C\u70B9\u91CD\u8BD5\u5373\u53EF\u987A\u5E8F\u4E0B\u8F7D\u3001\u6EE1 4MB \u8F6C\u5B58\u7535\u62A5`:"\u4E0B\u8F7D\u5931\u8D25\uFF1A\u670D\u52A1\u5668\u78C1\u76D8\u7A7A\u95F4\u4E0D\u8DB3\u3002"+y;await ee.update(g.id,{progress:0,error:E}).catch(()=>{})}}await Ls().catch(()=>{});let c=await ee.list(200).catch(()=>[]);for(let g of c.filter(w=>Pe(w)&&Co(w)?.phase!=="restart-queued"&&(["downloading","queued","uploading"].includes(w.status)||w.status==="failed"&&/引擎安装|引擎启动|安装超时/.test(w.error||"")||w.status==="failed"&&/文件已经存在|退出码 ?13/.test(w.error||"")||w.status==="failed"&&w.mode==="stream"&&/分片数对不上|位置不明|转存大小对不上|合并分片/.test(w.error||""))))await ee.update(g.id,{status:"queued",error:`\u6392\u961F\u4E2D\uFF1A\u91CD\u542F\u540E\u6062\u590D\uFF0C\u524D\u9762\u4EFB\u52A1\u5B8C\u6210/\u5931\u8D25/\u53D6\u6D88\u540E\u81EA\u52A8\u5F00\u59CB\uFF08\u6700\u591A ${He} \u4E2A\u540C\u65F6\u4E0B\u8F7D\uFF09`}).catch(()=>{});se||(await xd().catch(g=>console.error("\u8865\u53D1\u5B8C\u6210\u901A\u77E5\u51FA\u9519:",g.message)),setInterval(()=>xd().catch(()=>{}),6e4).unref?.()),await be().catch(()=>{}),setInterval(()=>be().catch(()=>{}),6e4).unref?.(),setInterval(async()=>{try{if(await n_(),!se){let g=U();if(g){let w=await g.$queryRawUnsafe(`SELECT id, kind, link FROM offline_tasks
               WHERE status IN ('downloading','uploading') AND COALESCE(assigned_worker,'') IN ('sin','idx','idx-tw','idx-fr','vps-us','cf-http','vps-film')
                 AND lease_until IS NOT NULL AND lease_until < NOW() - INTERVAL '2 minutes'`).catch(()=>[]);for(let y of w||[]){let E=await Fe(y.kind,y.link,{excludeCf:!0}).catch(()=>"idx");await g.$executeRawUnsafe(`UPDATE offline_tasks SET status='queued', assigned_worker=$2, worker_id='',
                   lease_until=NULL, error='\u4E0B\u8F7D\u7EBF\u6389\u7EBF\uFF0C\u5DF2\u6362\u7EBF\u63A5\u7BA1\u7EED\u4F20\u2026', updated_at=NOW()
                 WHERE id=$1 AND status IN ('downloading','uploading')`,y.id,E).catch(()=>{})}}}}catch{}},2e4).unref?.(),setTimeout(()=>Lr().catch(()=>{}),8e3),setInterval(Rm,15e3),setInterval(()=>Bc().catch(()=>{}),5e3).unref?.(),setInterval(()=>Lr({force:!1}).catch(()=>{}),12e4),setInterval(()=>{Ie.size<He&&Lr({force:!1}).catch(()=>{})},1e4).unref?.(),setInterval(async()=>{await dm().catch(()=>{}),await za().catch(()=>0)&&Lr().catch(()=>{})},3e4).unref?.(),Rm().catch(()=>{})}async function nL(c,g,w,y){if(!c||c.length<10)throw new Error("\u79CD\u5B50\u6587\u4EF6\u662F\u7A7A\u7684");if(c.length>5*1024*1024)throw new Error("\u79CD\u5B50\u6587\u4EF6\u592A\u5927\u4E86\uFF08\u4E0A\u9650 5MB\uFF09");let E=Iv(c);if(E.size&&tr(E.size))throw new Error(`\u79CD\u5B50\u5185\u5BB9 ${s(E.size)} \u8D85\u8FC7\u4E0A\u9650 ${ct}`);let I=It();if(!I.ok)throw new Error(I.error);await ts();let k={link:"torrent-file:"+c.toString("base64"),name:o(E.name||g),size:E.size},B=await Ii(k).catch(()=>null);if(B)return Xt(k,{name:B.name,status:"done"},"submit-torrent-history"),await ja().catch(()=>{}),{task:{id:B.taskId||"history:"+B.shareCode,name:B.name,shareCode:B.shareCode,status:"done"},duplicate:!0,alreadyDone:!0,history:B};let q=await ee.findSameAddress(k),N=q.find(V=>V.status==="done"&&Os(V,k));if(N)return Xt(k,N,"submit-torrent-done"),await Ls(),{task:N,duplicate:!0,alreadyDone:!0};let $=q.find(V=>Os(V,k)&&["downloading","uploading","queued"].includes(V.status));if($){Xt(k,$,"submit-torrent-existing"),await gm($,y);let V=tt.get($.id);return V&&(V.chatId=y),{task:$,duplicate:!0}}let Y={id:Ki.randomUUID(),link:k.link,kind:"torrent",name:o(E.name||g),size:E.size,hash:"",status:"downloading",assignedWorker:await Fe("torrent")};return await ee.create(Y),await Gc(Y,w,y),{task:Y}}async function r_(c,g,w){let y=await ee.list(200),E=y.find(N=>N.id===c);if(!E)return{ok:!1,error:"\u4EFB\u52A1\u4E0D\u5B58\u5728"};if(Ee.has(c)||["downloading","uploading","queued"].includes(E.status))return{ok:!1,error:"\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u5728\u4E0B\u8F7D\u4E86"};if(E.status==="done")return{ok:!1,error:"\u8FD9\u4E2A\u4EFB\u52A1\u5DF2\u7ECF\u5B8C\u6210\u4E86"};let I=await Ii(E).catch(()=>null);if(I)return Xt(E,{name:I.name,status:"done"},"retry-history"),await Wr(E).catch(()=>{}),ae.rmSync(ye.join(Te,E.id),{recursive:!0,force:!0}),await ee.remove(E.id),jt(E.id),{ok:!1,alreadyDone:!0,history:I,error:"\u8FD9\u4E2A\u6587\u4EF6\u5386\u53F2\u5E93/\u5F71\u89C6\u7AD9\u5DF2\u7ECF\u6709\u4E86\uFF0C\u91CD\u590D\u4EFB\u52A1\u5DF2\u81EA\u52A8\u5254\u9664\uFF0C\u4E0D\u518D\u4E0B\u8F7D"};let k=y.find(N=>N.id!==E.id&&N.status==="done"&&Os(N,E));if(k)return Xt(E,k,"retry-done"),await Wr(E).catch(()=>{}),ae.rmSync(ye.join(Te,E.id),{recursive:!0,force:!0}),await ee.remove(E.id),jt(E.id),{ok:!1,alreadyDone:!0,error:"\u8FD9\u4E2A\u5730\u5740\u5DF2\u7ECF\u4E0B\u8F7D\u5B8C\u6210\u4E86\uFF0C\u91CD\u590D\u4EFB\u52A1\u5DF2\u81EA\u52A8\u53D6\u6D88\u5254\u9664\uFF0C\u770B\u300C\u5DF2\u4E0B\u8F7D\u5B8C\u6210\u300D\u91CC\u7684\u64AD\u653E/\u4E0B\u8F7D"};await ts();let B=ye.join(Te,E.id);if(!Rr(E.kind)||!Un(E.size)){let N=rr(E.size,fn(B));if(N){let $="\u4E0B\u8F7D\u5931\u8D25\uFF1A\u670D\u52A1\u5668\u78C1\u76D8\u7A7A\u95F4\u4E0D\u8DB3\u3002"+N;return rs(E,B),await ee.update(E.id,{error:$,progress:0}),{ok:!1,error:$}}}E.status="downloading",await ci(E,{failures:0,phase:"manual-active"}).catch(()=>{}),E.assignedWorker=await Fe(E.kind,E.link);let q=E.mode==="stream"&&E.size?Math.min(99,Math.round((E.uploadedBytes||0)/E.size*100)):E.size?Math.min(99,Math.round(fn(B)/E.size*100)):0;return await ee.update(E.id,{status:"downloading",progress:q,assignedWorker:E.assignedWorker,error:E.mode==="stream"?"\u91CD\u8BD5\u4E2D\uFF1A\u4ECE\u5DF2\u8F6C\u5B58\u5904\u7EED\u4F20\u2026":"\u91CD\u8BD5\u4E2D\uFF1A\u7EED\u4F20\u5DF2\u4E0B\u90E8\u5206\u2026"}),await Gc(E,g,w),{ok:!0,task:E}}async function Wr(c){let g=Ee.get(c.id);g&&(g.stream?g.destroy():g.kill(),Ee.delete(c.id)),c.kind==="ed2k"&&c.hash&&de.amuleRunning&&await ir(["--remote","cancel",c.hash]).catch(()=>{}),Oo.delete(c.id),tt.delete(c.id)}async function rL(c){let g=await ee.getLight(c).catch(()=>null);if(!g||!["downloading","queued","uploading"].includes(g.status))return{ok:!1,error:"\u53EA\u6709\u6392\u961F/\u4E0B\u8F7D\u4E2D\u7684\u4EFB\u52A1\u80FD\u6682\u505C"};let w=Pe(g)||g.workerId===K;w&&await Wr(g),await mm(g,null).catch(()=>{}),await ee.update(c,{status:"paused",speedKbs:0,...w?{workerId:null}:{},error:"\u5DF2\u6682\u505C\uFF0C\u9A6C\u4E0A\u81EA\u52A8\u52A0\u5165\u6392\u961F\uFF08\u65AD\u70B9/\u5DF2\u8F6C\u5B58\u90E8\u5206\u4FDD\u7559\uFF09"}),w&&await Fc(c),jt(c);let y=await za(!0).catch(()=>0);return await Lr().catch(()=>{}),{ok:!0,queued:y,autoQueued:y>0}}async function iL(){kd=!0;let c=0;try{let w=await ee.list(500).catch(()=>[]);for(let y of w){if(!["downloading","queued","uploading"].includes(y.status))continue;let E=Pe(y)||y.workerId===K;E&&await Wr(y).catch(()=>{}),qe.delete(y.id),await ee.update(y.id,{status:"paused",speedKbs:0,...E?{workerId:null}:{},error:"\u5DF2\u4E00\u952E\u5168\u90E8\u6682\u505C\uFF0C\u9A6C\u4E0A\u81EA\u52A8\u52A0\u5165\u6392\u961F\uFF08\u65AD\u70B9/\u5DF2\u8F6C\u5B58\u90E8\u5206\u4FDD\u7559\uFF09"}).catch(()=>{}),E&&await Fc(y.id),Ar.delete(y.id),et.delete(y.id),Ie.delete(y.id),tt.delete(y.id),c++}}finally{kd=!1}let g=await za(!0).catch(()=>0);return await Lr().catch(()=>{}),{ok:!0,paused:c,queued:g}}async function sL(c,g){let w=(await ee.list(200).catch(()=>[])).filter(I=>["cancelled","failed"].includes(I.status)).sort((I,k)=>new Date(I.createdAt)-new Date(k.createdAt)),y=0,E=0;for(let I of w)qe.delete(I.id),(await r_(I.id,c,g).catch(B=>({ok:!1,error:B.message}))).ok?y++:E++;return{ok:!0,resumed:y,skipped:E,total:w.length}}async function oL(c){let g=await ee.getLight(c).catch(()=>null);return!g||g.status==="done"?!1:(Pe(g)&&await Wr(g),await ee.update(c,{status:"cancelled",error:g.mode==="stream"&&(g.uploadedBytes>0||g.chunkCount>0)?`\u5DF2\u53D6\u6D88\u3002\u539F\u59CB\u5730\u5740\u4FDD\u7559\uFF0C\u5DF2\u8F6C\u5B58 ${nt(g.uploadedBytes)}\uFF08${g.chunkCount} \u7247\uFF09\u5728\u7535\u62A5\u4F1A\u8BDD\uFF1B\u70B9\u300C\u7EE7\u7EED\u300D\u53EF\u4ECE\u5DF2\u8F6C\u5B58\u5904\u7EED\u4F20\uFF0C\u70B9\u300C\u5220\u9664\u4EFB\u52A1\u300D\u624D\u79FB\u9664`:"\u5DF2\u53D6\u6D88\u3002\u539F\u59CB\u5730\u5740\u4FDD\u7559\uFF0C\u70B9\u300C\u7EE7\u7EED\u300D\u53EF\u91CD\u65B0\u4E0B\u8F7D\uFF0C\u70B9\u300C\u5220\u9664\u4EFB\u52A1\u300D\u624D\u79FB\u9664"}),jt(c),!0)}function i_(c){if(!c||c.kind!=="http"||c.status==="done"||c.shareCode)return!1;let g=String(c.name||"").trim(),w=String(c.link||"").trim();if(/^announce(\.php)?(&tr=.*)?$/i.test(g)||/^https?:\/\/[^/]+\/announce(\.php)?(&tr=.*)?$/i.test(w))return!0;try{let y=new URL(w),E=va(ye.basename(y.pathname))||"";if(/^announce(\.php)?$/i.test(E.split("&")[0])&&(/[?&]tr=|&tr=/.test(w)||/tracker/i.test(y.hostname)||/^\/announce(\.php)?$/i.test(y.pathname)))return!0}catch{}return!1}async function aL(c=!0){let w=(await ee.list(500).catch(()=>[])).filter(i_),y=w.slice(0,10).map(k=>({id:k.id,name:k.name,kind:k.kind,status:k.status,link:String(k.link||"").slice(0,120)}));if(c)return{ok:!0,dryRun:!0,matched:w.length,sample:y};let E=0,I=[];for(let k of w){let B=await s_(k.id).catch(q=>({ok:!1,error:q.message}));B.ok?E++:I.push({id:k.id,error:B.error||""}),await new Promise(q=>setTimeout(q,50))}return{ok:I.length===0,dryRun:!1,matched:w.length,deleted:E,failed:I,sample:y}}async function s_(c){let g=await ee.getLight(c).catch(()=>null);return g?(Pe(g)&&await Wr(g),ae.rmSync(ye.join(Te,c),{recursive:!0,force:!0}),await ee.remove(c),jt(c),{ok:!0}):{ok:!1,error:"\u4EFB\u52A1\u4E0D\u5B58\u5728"}}return{parseLink:ba,parseTorrent:Iv,createTask:e_,createTasks:JO,extractDownloadLinks:TB,createTorrentTask:nL,listTasks:async()=>{let c=await ee.list(200);return de.taskDiag=c.filter(g=>g.mode==="stream").map(g=>{let w=Bn(g.chunksJson,[]);return{status:g.status,size:g.size,uploadedBytes:g.uploadedBytes,chunkCount:g.chunkCount,chunksSum:w.reduce((y,E)=>y+(Number(E.size)||0),0),lastChunkSize:w.length&&Number(w[w.length-1].size)||null}}),c},cancelTask:oL,retryTask:r_,pauseTask:rL,pauseAll:iL,resumeAll:sL,deleteTask:s_,init:tL,cfClaim:Ab,cfChunk:Rb,cfFinish:Bb,cfFail:Ob,cfHeartbeat:bm,cleanupTrackerFragments:aL,isTrackerFragment:i_,taskCounts:()=>ee.counts(),dedupeLog:c=>mb(c),dedupeCount:()=>gb(),totalSpeed:()=>ee.totalSpeed(),health:()=>({workerId:K,workerMode:se,downloadWorkerRoute:st(),ed2k:!!Oe(),ed2kRunning:de.amuleRunning,aria2:on("aria2c"),ytdlp:!!Ro(),ytdlpImpersonate:!!(Ro()&&Ro().impersonate),lineProxy:!!(e.getLineProxy&&e.getLineProxy()&&e.getLineProxy().secret),error:de.error||void 0,streaming:[...Ee.values()].filter(c=>c&&c.stream).length,active:Ie.size,cap:He,maxConcurrent:He,workerCaps:en,autoWorkers:ne,cfWorker:J,cfCap:en[J],cfLastSeenAgoS:P?Math.round((Date.now()-P)/1e3):null,vpsFilmWorker:Z,vpsFilmCap:en[Z],vpsFilmLastSeenAgoS:C?Math.round((Date.now()-C)/1e3):null,totalCap:ne.reduce((c,g)=>c+(en[g]||0),0),activeStream:Ar.size,maxStreamConcurrent:es,streamStoreMB:Math.round([...ya.byTask.values()].reduce((c,g)=>c+(g.bytes||0),0)/1048576),streamStores:ya.byTask.size,rssMB:Math.round(process.memoryUsage().rss/1048576),streamPeers:de.streamPeers||0,streamDownloadedMB:de.streamDownloadedMB||0,streamSpeedKBs:de.streamSpeedKBs||0,streamStage:de.streamStage||"",streamPieceLen:de.streamPieceLen||0,streamTasks:de.taskDiag||[],dedupedDone:de.dedupedDone||0,lastDedupe:de.lastDedupe||null,lastPausedAutoQueue:de.lastPausedAutoQueue||null,lastRestartRecovery:de.lastRestartRecovery||null,notifyBacklog:de.notifyBacklog||{pending:0,oldestMin:0,lastSweepAt:null,lastSent:0},historyAudit:de.historyAudit||null,activeDetails:[...Ie].map(c=>{let g=et.get(c)||{},w=Ee.get(c);return{kind:g.kind||"?",status:g.status||"?",size:g.size||null,progress:Math.round(g.progress||0),uploadedBytes:g.uploadedBytes||0,engine:w?w.stream?"stream":"aria2/fetch":g.kind==="ed2k"?"ed2k":"probing",claimedAgoS:g.claimedAt?Math.round((Date.now()-g.claimedAt)/1e3):null,probeElapsedS:g.probeElapsedS??null,speedKbs:g.speedKbs||0,btDiag:w&&w.btDiag||null,btTrackers:p.length,dhtNodes:(()=>{try{return b&&b.dht?b.dht.nodes.length:null}catch{return null}})(),ageMin:g.createdAt?Math.round((Date.now()-new Date(g.createdAt))/6e4):null}}),lastScheduleAgoS:de.lastScheduleAt?Math.round((Date.now()-de.lastScheduleAt)/1e3):null,maxMB:r,maxLabel:ct,bigExclusiveGB:5,disk:nr(n),tmpDisk:nr("/tmp"),lastCleanup:de.lastCleanup||null}),_test:{spaceError:rr,dirDiskBytes:fn,parseAria2Summary:Da,isFilePhase:xo,aria2ErrorZh:_o,shouldStream:Un,ChunkUploader:Wa,repairGap:ym,reloadPersistedChunks:wm,shardLock:pe,EvictStore:ya,taskStore:ee,runHttpStream:Hb,runBtStream:zb,startStream:Hc,enqueueTask:Gc,scheduleQueue:Lr,releaseTask:jt,activeTasks:Ie,activeTaskInfo:et,reconcileActiveTasks:n_,running:Ee,MAX_CONCURRENT:He,MAX_STREAM_CONCURRENT:es,startStream:Hc,notifyDoneOnce:ui,resendLostDoneNotifications:xd,saveStreamState:Io,taskCounts:()=>ee.counts(),parsePartMet:t_,ed2kTransferPrefix:Im,isEd2kStream:ns,taskKey:li,sameTaskKey:Os,normalizeBtih:yc,btihBase32:IB,findDuplicateKeeper:Ua,dedupeDoneDuplicates:Ls,noteDedupe:Xt,listDedupeLog:mb,dedupeCount:gb,findHistoricalDuplicate:Ii,auditHistoricalDuplicates:ja,normalizeHistoryName:yb,historyFileKey:wd,overMax:tr,MAX_LABEL:ct,isBigTask:KO,BIG_BYTES:Xb,runVideo:Sm,ensureYtDlp:Em,ytdlpCmd:Ro,cleanupStale:ts,assignWorker:Fe,onlineWorkers:ht,cfClaim:Ab,cfChunk:Rb,cfFinish:Bb,cfFail:Ob,cfEligible:z,CF_WORKER:J,p2pEligible:G,VPS_FILM:Z,workerLoads:Ye,rebalanceQueuedAssignments:Ir,AUTO_WORKERS:ne,WORKER_CAPS:en,WORKER_NAMES:fe,recoverAria2Exit13:Wb,mine:Pe,WORKER_ID:K,WORKER_MODE:se,makeStallTracker:ai,STALL_DETECT_MS:Ac,FORCE_RETRY_MS:$t,requeueStalled:di,cooldownUntil:qe,failTask:Or,isEngineDestroyedError:um,isTelegramRateLimit:Ha,destroyBtClient:RO,uploadLocalFile:Eb,resolveTaskSharePage:ue,resolveShareCached:D,sharePageOf:oe,probeWatch:St,probeWatchdogTick:Bc,registerProbeWatch:qt,poll:Rm,promoteDueAutoRetries:dm,promotePausedTasks:za,pausedAutoQueueOf:fm,recoverRestartTasks:Tb,restartPriorityOf:Co,queueRankOf:bd,queueTimeOf:pm,queueDemotionOf:ko,setQueueDemotion:Dc,sourceProbeOf:Ns,setSourceProbe:vd,autoRetryOf:Br,isHardFailure:cm,setAutoRetry:ci,AUTO_RETRY_DELAY_MS:lm,SOURCE_PROBE_MS:Ot,parseSpeedKBs:Bs,BT_TRACKERS:p,BT_PORT:T,btAnnounceOpts:j,ensureBtClient:L,getBtClient:A}}}});var OB=M((BQ,vc)=>{"use strict";var ao=require("fs"),Rv=require("path"),yV=require("crypto"),{spawn:vV,execFile:BB}=require("child_process"),mp=[1080,720,480],bV={1080:{crf:20,maxrate:"6000k",bufsize:"12000k",audio:"160k"},720:{crf:22,maxrate:"2500k",bufsize:"5000k",audio:"128k"},480:{crf:23,maxrate:"1200k",bufsize:"2400k",audio:"96k"}},_V="https://johnvansickle.com/ffmpeg/releases/ffmpeg-release-amd64-static.tar.xz";function Bv(t){let e=String(t||""),n=e.match(/Duration:\s*(\d+):(\d+):([\d.]+)/),r=e.match(/Video:[^\n]*?(\d{2,5})x(\d{2,5})/),i=(e.match(/Video:\s*([a-z0-9_]+)/i)||[])[1]?.toLowerCase()||"",s=(e.match(/Audio:\s*([a-z0-9_]+)/i)||[])[1]?.toLowerCase()||"",o=(e.match(/Audio:[^\n]*?,\s*(\d+(?:\.\d+)?)\s*(?:Hz|kHz)[^\n]*?,\s*([^,\n]+)/i)||[])[2]?.trim().toLowerCase()||"",a=o==="mono"?1:o==="stereo"?2:o?(parseInt(o,10)||0)+(o.includes(".1")?1:0):0,d=(e.match(/Video:[^\n]*?,\s*([a-z0-9_]+)(?:\([^)]*\))?,\s*\d{2,5}x\d{2,5}/i)||[])[1]?.toLowerCase()||"",u=(e.match(/Input #0,\s*([^,]+),/)||[])[1]?.toLowerCase()||"",l=[];return i&&i!=="h264"&&l.push("\u89C6\u9891\u7F16\u7801 "+i),d&&d!=="yuv420p"&&l.push("\u50CF\u7D20\u683C\u5F0F "+d),s&&!["aac","mp3"].includes(s)&&l.push("\u97F3\u9891\u7F16\u7801 "+s),a>2&&l.push("\u97F3\u9891\u58F0\u9053 "+o),u&&!/(mp4|mov|m4a)/.test(u)&&l.push("\u5BB9\u5668 "+u),{durationS:n?Number(n[1])*3600+Number(n[2])*60+Number(n[3]):0,width:r?Number(r[1]):0,height:r?Number(r[2]):0,vcodec:i,acodec:s,achannels:a,pixFmt:d,container:u,compatible:l.length===0,incompatReasons:l}}function Ov(t){let e=[...String(t||"").matchAll(/time=(\d+):(\d+):([\d.]+)/g)];if(!e.length)return 0;let n=e[e.length-1];return Number(n[1])*3600+Number(n[2])*60+Number(n[3])}function gp(t,e){let n=bV[e];return["-hide_banner","-loglevel","info","-nostdin","-threads","1","-filter_threads","1","-reconnect","1","-reconnect_streamed","1","-reconnect_delay_max","5","-rw_timeout","60000000","-i",t,"-map","0:v:0","-map","0:a:0?","-sn","-dn","-vf",`scale=w=-2:h='min(${e},ih)':flags=bilinear`,"-c:v","libx264","-preset","ultrafast","-x264-params","threads=1:lookahead-threads=1:sliced-threads=0:ref=1:bframes=0:rc-lookahead=0","-profile:v","high","-level","4.1","-pix_fmt","yuv420p","-crf",String(n.crf),"-maxrate",n.maxrate,"-bufsize",n.bufsize,"-g","60","-keyint_min","60","-sc_threshold","0","-threads","1","-af","aresample=async=1000:first_pts=0,acompressor=threshold=0.14:ratio=2:attack=25:release=400:makeup=1.35,alimiter=limit=0.92:attack=5:release=100,aresample=48000","-c:a","aac","-b:a",n.audio,"-ac","2","-ar","48000","-fps_mode","cfr","-avoid_negative_ts","make_zero","-max_muxing_queue_size","1024","-movflags","frag_keyframe+empty_moov+default_base_moof","-frag_duration","4000000","-min_frag_duration","2000000","-f","mp4","pipe:1"]}var{createShardLock:xV}=Td();vc.exports=function(e){let{DATA_DIR:n,CHUNK_BYTES:r,sendChunkToTelegram:i,getPrisma:s,listShares:o,mediaKind:a}=e,d=e.shardLock||xV({getPrisma:s,ownerId:e.workerId||"was"}),u=e.inputUrlFor,l=e.isDownloadBusy||(()=>0),f=Rv.join(n,"ffmpeg"),m=Rv.join(f,"ffmpeg"),h=new Map,_=e.workerId||"was",v=String(process.env.TRANSCODE_WORKER||""),S=!!v&&v===_,R=!(process.env.TRANSCODE_ENABLED==="1"||S),O=[],F=new Set,H=null,re="",U=null,K=null,se=null,ne=X=>["/usr/bin/","/usr/local/bin/","/bin/"].some(oe=>ao.existsSync(oe+X)),J=()=>ao.existsSync(m)?m:ne("ffmpeg")?"ffmpeg":null,Z=(X,oe)=>X+":"+oe,G=new Map,C={async get(X,oe,ue){return(await this.list(X,ue)).find(he=>he.quality===Number(oe))||null},async list(X,{withChunks:oe=!0}={}){let ue=G.get(X);if(ue&&Date.now()-ue.at<3e5)return ue.rows;let fe=s(),he;if(fe){let pe=oe?"id,share_code,quality,status,progress,size,chunks_json,error,attempts,updated_at":"id,share_code,quality,status,progress,size,'' AS chunks_json,error,attempts,updated_at";he=(await fe.$queryRawUnsafe(`SELECT ${pe} FROM file_variants WHERE share_code=$1 ORDER BY quality DESC`,X).catch(()=>[])).map(p)}else he=[...h.values()].filter(pe=>pe.shareCode===X);return oe&&he.length&&he.every(pe=>pe.status==="done")&&G.set(X,{at:Date.now(),rows:he}),he},async upsert(X){G.delete(X.shareCode);let oe=s();return oe?await oe.$executeRawUnsafe(`INSERT INTO file_variants (id,share_code,quality,status,progress,size,chunks_json,error,attempts,created_at,updated_at)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW(),NOW())
           ON CONFLICT (share_code,quality) DO UPDATE SET status=$4,progress=$5,size=$6,chunks_json=$7,error=$8,attempts=$9,updated_at=NOW()`,X.id||yV.randomUUID(),X.shareCode,X.quality,X.status,X.progress||0,X.size!=null?BigInt(Math.round(X.size)):null,X.chunksJson||"",X.error||"",X.attempts||0):h.set(Z(X.shareCode,X.quality),{...X}),X}};function p(X){return{id:X.id,shareCode:X.share_code,quality:Number(X.quality),status:X.status,progress:Number(X.progress||0),size:X.size!=null?Number(X.size):null,chunksJson:X.chunks_json||"",error:X.error||"",attempts:Number(X.attempts||0),updatedAt:X.updated_at?new Date(X.updated_at).getTime():0}}async function b(){return J()?J():K||(K=(async()=>{try{let X=ao.statfsSync(n),oe=X.bavail*X.bsize/1048576;if(oe<220)throw new Error(`\u6301\u4E45\u5377\u53EA\u5269 ${Math.round(oe)}MB\uFF0C\u88C5\u4E0D\u4E0B ffmpeg\uFF0C\u8F6C\u7801\u8DF3\u8FC7`);ao.mkdirSync(f,{recursive:!0});let ue=Rv.join(f,"ffmpeg.tar.xz");console.log("\u4E0B\u8F7D ffmpeg \u9759\u6001\u5305\u2026");let fe=await fetch(_V,{signal:AbortSignal.timeout(3e5)});if(!fe.ok)throw new Error("ffmpeg \u4E0B\u8F7D\u5931\u8D25 HTTP "+fe.status);return ao.writeFileSync(ue,Buffer.from(await fe.arrayBuffer())),await new Promise((he,pe)=>BB("tar",["-xJf",ue,"-C",f,"--strip-components=1","--wildcards","*/ffmpeg"],{timeout:18e4},st=>st?pe(st):he())),ao.rmSync(ue,{force:!0}),ao.existsSync(m)&&ao.chmodSync(m,493),console.log("ffmpeg \u5C31\u7EEA:",J()),J()}catch(X){return console.error("ffmpeg \u5B89\u88C5\u5931\u8D25:",X.message),null}finally{K=null}})(),K)}function T(X,oe){return new Promise(ue=>{BB(X,["-hide_banner","-rw_timeout","30000000","-i",oe],{timeout:45e3},(fe,he,pe)=>ue(Bv(String(pe||"")+String(he||""))))})}async function A(X,{force:oe=!1,priority:ue=!1}={}){if(!X||a(X.fileName,X.mimeType)!=="video")return[];if(R)return C.list(X.shortCode,{withChunks:!1}).catch(()=>[]);let fe=[];for(let he of mp){let pe=await C.get(X.shortCode,he,{withChunks:!1}).catch(()=>null);if(pe&&pe.status==="skipped"&&!(he===1080&&!String(pe.error||"").startsWith("compat-v2"))){fe.push(pe);continue}if(pe&&pe.status==="done"&&pe.error==="audio-v2"){fe.push(pe);continue}if(pe&&pe.status==="done"&&(pe.attempts||0)<8){if(!F.has(Z(X.shortCode,he))&&!(H&&H.code===X.shortCode&&H.quality===he)){let Ne={code:X.shortCode,quality:he,row:X,regenerate:!0};ue?O.unshift(Ne):O.push(Ne),F.add(Z(X.shortCode,he))}fe.push(pe);continue}if(pe&&(pe.status==="running"||pe.status==="queued")){if(pe.status==="queued"&&!F.has(Z(X.shortCode,he))&&!(H&&H.code===X.shortCode&&H.quality===he))ue?O.unshift({code:X.shortCode,quality:he,row:X}):O.push({code:X.shortCode,quality:he,row:X}),F.add(Z(X.shortCode,he));else if(ue&&pe.status==="queued"){let Ne=O.findIndex(be=>be.code===X.shortCode&&be.quality===he);Ne>0&&O.unshift(O.splice(Ne,1)[0])}fe.push(pe);continue}if(pe&&pe.status==="failed"&&(pe.attempts||0)>=3&&!oe&&!(ue&&Date.now()-(pe.updatedAt||0)>5*6e4)){fe.push(pe);continue}let st=pe||{shareCode:X.shortCode,quality:he,attempts:0};if(st.status="queued",st.error="",st.progress=pe?.progress||0,await C.upsert(st).catch(()=>{}),!(H&&H.code===X.shortCode&&H.quality===he))if(F.has(Z(X.shortCode,he))){if(ue){let Ne=O.findIndex(be=>be.code===X.shortCode&&be.quality===he);Ne>0&&O.unshift(O.splice(Ne,1)[0])}}else ue?O.unshift({code:X.shortCode,quality:he,row:X}):O.push({code:X.shortCode,quality:he,row:X}),F.add(Z(X.shortCode,he));fe.push(st)}return L(1e3),fe}function L(X=5e3){se||(se=setTimeout(()=>{se=null,j().catch(oe=>console.error("transcode pump:",oe.message))},X),se.unref&&se.unref())}async function j(){if(R){re="paused-by-user";return}if(H||!O.length)return;let X=l(),oe=typeof X=="object"&&X.streaming||0,ue=typeof X=="object"?X.active||0:X,fe=Ut=>!Ut.lockSkipUntil||Ut.lockSkipUntil<Date.now(),he=O.findIndex(Ut=>Ut.quality===1080&&fe(Ut));if(he<0&&(he=O.findIndex(Ut=>Ut.quality===720&&fe(Ut))),he<0&&(he=O.findIndex(fe)),he<0){re="shard-lock-held-by-other-line",L(3e4);return}let pe=he>=0?O[he].quality:O[0].quality,st=process.memoryUsage().rss/1048576,Ne=oe<=1&&ue<=1&&st<450;if(!S&&(oe>0||ue>=2)&&!Ne){re=`download-busy streaming=${oe} active=${ue} rss=${Math.round(st)}MB next=${pe}`,L(3e4);return}if(st>(S?1200:620)){re="rss-high",L(3e4);return}re="";let be=he>0?O.splice(he,1)[0]:O.shift();F.delete(Z(be.code,be.quality)),H={code:be.code,quality:be.quality,progress:0,startedAt:Date.now(),phase:"probe",outputBytes:0};try{let Ut=await C.get(be.code,be.quality,{withChunks:!1}).catch(()=>null);!be.regenerate&&Ut?.status==="done"?console.log("\u8F6C\u7801\u8DF3\u8FC7\uFF1A\u8FD9\u4E00\u6863\u5DF2\u8865\u597D\uFF0C\u4E0D\u91CD\u590D\u8F6C",be.code,be.quality):(await d.withLock(`transcode:${be.code}:${be.quality}`,3e5,()=>z(be))).skipped&&(console.log("\u8F6C\u7801\u8DF3\u8FC7\uFF1A\u53E6\u4E00\u6761\u7EBF\u6B63\u5728\u8865\u540C\u4E00\u6863\u4F4D\uFF0C\u7B49\u987A\u5E8F\u63A5\u7BA1",be.code,be.quality),F.has(Z(be.code,be.quality))||(O.push(be),F.add(Z(be.code,be.quality))),be.lockSkipUntil=Date.now()+6e4,re="shard-lock-held-by-other-line",L(2e3))}catch(Ut){console.error("transcode job:",Ut.message)}finally{H=null,L(2e3)}}async function z({code:X,quality:oe,row:ue,regenerate:fe=!1}){let he=await C.get(X,oe).catch(()=>null),pe=(he?.attempts||0)+1,st=await b();if(st||(await new Promise(Oe=>setTimeout(Oe,15e3)),st=await b()),!st){await C.upsert({shareCode:X,quality:oe,status:"queued",progress:0,error:"ffmpeg \u6B63\u5728\u5B89\u88C5\uFF0C\u88C5\u597D\u81EA\u52A8\u5F00\u59CB",attempts:pe-1}).catch(()=>{}),F.has(Z(X,oe))||(O.push({code:X,quality:oe,row:ue,regenerate:fe}),F.add(Z(X,oe))),L(6e4);return}let Ne=u(ue),be=await T(st,Ne);if(oe===1080){if(be.compatible&&be.height&&be.height<=1080){await C.upsert({shareCode:X,quality:oe,status:"skipped",progress:100,error:"compat-v2:\u539F\u753B\u5DF2\u517C\u5BB9\uFF08H.264+\u53CC\u58F0\u9053AAC\uFF09\uFF0C\u4E0D\u7528\u517C\u5BB9\u6863",attempts:0}).catch(()=>{});return}console.log(`\u517C\u5BB9\u6863\u9700\u8981\u751F\u6210 ${X}:`,be.incompatReasons.join("\u3001")||"\u539F\u753B "+be.height+"p \u8D85 1080")}else if(be.height&&be.height<=oe){await C.upsert({shareCode:X,quality:oe,status:"skipped",progress:100,error:`\u539F\u753B\u53EA\u6709 ${be.height}p\uFF0C\u4E0D\u7528\u751F\u6210 ${oe}p`,attempts:0}).catch(()=>{});return}fe||await C.upsert({shareCode:X,quality:oe,status:"running",progress:0,error:"",attempts:pe}).catch(()=>{}),H&&(H.phase="transcoding"),console.log(`\u8F6C\u7801\u5F00\u59CB ${X} ${oe}p \u539F\u753B ${be.width}x${be.height} \u65F6\u957F ${Math.round(be.durationS)}s`);let Ut=String(ue.fileName||"video").replace(/\.[a-z0-9]+$/i,""),xt=oe===1080?`${Ut}_\u517C\u5BB9\u6863.mp4`:`${Ut}_${oe}p.mp4`,wt=[],Qi=0,Ye=vV(ne("nice")?"nice":st,ne("nice")?["-n","19",st,...gp(Ne,oe)]:gp(Ne,oe),{stdio:["ignore","pipe","pipe"]}),ht="",vo=0,Fe=Date.now();Ye.stderr.on("data",Oe=>{Fe=Date.now(),ht=(ht+Oe.toString()).slice(-4e3);let de=Ov(ht);be.durationS>0&&de>0&&(H.progress=Math.min(99,Math.round(de/be.durationS*100)),Date.now()-vo>3e4&&(vo=Date.now(),fe||C.upsert({shareCode:X,quality:oe,status:"running",progress:H.progress,attempts:pe}).catch(()=>{})))});let Et=[],Ir=0,Pe=null,It=async Oe=>{for(;Ir>=r||Oe&&Ir>0;){let de=Math.min(r,Ir),xe=[],Ee=de;for(;Ee>0;){let lt=Et[0];lt.length<=Ee?(xe.push(lt),Et.shift(),Ee-=lt.length):(xe.push(lt.subarray(0,Ee)),Et[0]=lt.subarray(Ee),Ee=0)}Ir-=de;let en=Buffer.concat(xe,de),He=null;for(let lt=0;lt<4;lt++)try{wt.push(await i(en,xt,"video/mp4")),He=null;break}catch(es){He=es,await new Promise(Ie=>setTimeout(Ie,3e3*(lt+1)))}if(He)throw He;Qi+=de}},ln=null,Te=!1,At=S?setInterval(()=>{try{let Oe=l(),de=typeof Oe=="object"?Oe.active||0:Oe,xe=typeof Oe=="object"&&(Oe.cap||Oe.maxConcurrent)||2;!Te&&de>=xe?(Te=!0,H&&(H.pausedForDownload=!0),Ye.kill("SIGSTOP"),console.log(`\u8F6C\u7801\u6682\u505C\u8BA9\u4E0B\u8F7D ${X} ${oe}p active=${de}/${xe}`)):Te&&de<xe&&(Te=!1,H&&(H.pausedForDownload=!1),Fe=Date.now(),Ye.kill("SIGCONT"),console.log(`\u8F6C\u7801\u6062\u590D ${X} ${oe}p active=${de}/${xe}`)),Te&&(Fe=Date.now())}catch{}},1e4):null;At?.unref&&At.unref();let Fn=setInterval(()=>{if(!Te&&Date.now()-Fe>18e4&&!Pe){Pe=new Error("\u8F6C\u7801\u5361\u4F4F 180 \u79D2\u65E0\u8F93\u51FA\uFF08\u8F93\u5165\u5206\u7247\u62FC\u88C5\u6216\u89E3\u7801\u6302\u8D77\uFF09\uFF0C\u5DF2\u7EC8\u6B62");try{Ye.kill("SIGKILL")}catch{}}},15e3);Fn.unref&&Fn.unref();let yt=await new Promise(Oe=>{let de=Promise.resolve();Ye.stdout.on("data",xe=>{Fe=Date.now(),H&&(H.outputBytes=(H.outputBytes||0)+xe.length),Et.push(Buffer.from(xe)),Ir+=xe.length,Ir>=r&&!Pe&&(Ye.stdout.pause(),de=de.then(()=>It(!1)).catch(Ee=>{Pe=Ee,Ye.kill("SIGKILL")}).finally(()=>{Ye.killed||Ye.stdout.resume()}))}),Ye.on("error",xe=>{Pe=Pe||xe,Oe(-1)}),Ye.on("close",async(xe,Ee)=>{if(ln=Ee||null,clearInterval(Fn),At&&clearInterval(At),await de.catch(()=>{}),!Pe&&xe===0)try{await It(!0)}catch(en){Pe=en}Oe(xe)})});if(Pe||yt!==0||!wt.length||Qi<1024){let Oe=Pe?Pe.message:`\u8F6C\u7801\u5931\u8D25\uFF08ffmpeg \u9000\u51FA\u7801 ${yt}${ln?" \u4FE1\u53F7 "+ln+(ln==="SIGKILL"?" \u7591\u4F3C\u5185\u5B58\u4E0D\u8DB3\u88AB\u6740":""):""}\uFF09`+(ht?"\uFF1A"+ht.slice(-300).replace(/\s+/g," "):"");U={code:X,quality:oe,attempts:pe,exitCode:yt,signal:ln,progress:H?.progress||0,error:Oe.slice(0,400),at:new Date().toISOString()},console.error(`\u8F6C\u7801\u5931\u8D25 ${X} ${oe}p:`,Oe),fe&&he&&he.status==="done"?await C.upsert({...he,attempts:pe}).catch(()=>{}):await C.upsert({shareCode:X,quality:oe,status:"failed",progress:H?.progress||0,error:Oe.slice(0,300),attempts:pe}).catch(()=>{});return}await C.upsert({shareCode:X,quality:oe,status:"done",progress:100,size:Qi,chunksJson:JSON.stringify(wt),error:"audio-v2",attempts:pe}).catch(()=>{}),console.log(`\u8F6C\u7801\u5B8C\u6210 ${X} ${oe}p ${Math.round(Qi/1048576)}MB ${wt.length} \u7247`)}async function P(X){let oe=await C.list(X.shortCode,{withChunks:!1}).catch(()=>[]),ue=new Map(oe.map(fe=>[fe.quality,fe]));return mp.map(fe=>ue.get(fe)||{shareCode:X.shortCode,quality:fe,status:"none",progress:0})}async function x(X){let oe=await o(X).catch(()=>[]);for(let ue of oe.filter(fe=>a(fe.fileName,fe.mimeType)==="video"&&Number(fe.sizeBytes||0)>=5*1048576))await A(ue).catch(()=>{})}async function D(){if(R){re="paused-by-user",console.log("\u8F6C\u7801\u5728\u672C\u7EBF\u6682\u505C\uFF08TRANSCODE_WORKER="+(v||"\u672A\u8BBE")+" \u672C\u7EBF="+_+"\uFF09");return}let X=s();X&&await X.$executeRawUnsafe("UPDATE file_variants SET status='queued', progress=0 WHERE status='running'").catch(()=>{}),console.log("\u8F6C\u7801\u5728\u672C\u7EBF\u542F\u7528 worker="+_+"\uFF08\u5355\u4EFB\u52A1/\u4E0B\u8F7D\u4F18\u5148/\u6162\u6162\u8F6C\uFF09"),setTimeout(()=>x(S?60:20).catch(oe=>console.error("transcode init scan:",oe.message)),S?3e4:45e3).unref?.(),S&&setInterval(()=>x(60).catch(()=>{}),5*6e4).unref?.(),L(S?35e3:6e4),setInterval(()=>{O.length&&!H&&L(1e3)},2e4).unref?.()}return{QUALITIES:mp,enqueueShare:A,variantsFor:P,init:D,getVariant:(X,oe)=>C.get(X,oe),health:()=>({ffmpeg:!!J(),paused:R,worker:_,transcodeWorker:v||null,enabledHere:!R,queued:O.length,waitReason:R?"paused-by-user":H?"":re,queueQualities:O.map(X=>X.quality),lastFailure:U,nextQuality:O.length?O.some(X=>X.quality===1080)?1080:O.some(X=>X.quality===720)?720:O[0].quality:null,running:H?{code:H.code,quality:H.quality,progress:H.progress,phase:H.phase||"",pausedForDownload:!!H.pausedForDownload,outputMB:Math.round((H.outputBytes||0)/1048576*10)/10,runningS:Math.round((Date.now()-H.startedAt)/1e3)}:null}),_test:{parseProbe:Bv,parseProgressTime:Ov,ffmpegArgs:gp,vstore:C,queue:O}}};vc.exports.QUALITIES=mp;vc.exports.parseProbe=Bv;vc.exports.parseProgressTime=Ov;vc.exports.ffmpegArgs=gp});var Lv=M((OQ,LB)=>{"use strict";LB.exports="data:image/webp;base64,UklGRnoLAABXRUJQVlA4IG4LAACQMgCdASqAAIAAPmEukkckIqGhJZRreIAMCWIcAPhEUFYL7JZv/XrnmMY/rrk+sT9Pb4fzd+bd6YP9b6QHU27zl/hKCz1G/FZhVd1EHc+rAfoHsAeKR9J/kB71/q3/y+4n+vP/A9af2Bfsp7Kv7VLuAFlmiNTDmH0BCbcsRwbebuljS5nm9+zaxmuAdrINDBrIGByNElrSBfyGX++7N3Uq0ooMv9yze2pEcqrX4wNkvBwRKQ1Qr07P24Ld53CcFh8HhcosmHMfvL6hZ5pnUNgTfmxGQJs34kHS+M8XjrrI4QtNge9XJEhIsA0QhSis2pIT8oBm9dGow+6nl2sGL44PpwwFJ24AQookWfZ2xfLCr6sUSbBoJ6ptL3IO+fAdqNxmymWY0qNJiM78VSLJhfsrFL2Z5DBFanbxFudsemollFCLJIVBjP09Zz8oVFd9gAvItyeGtttgtmGEhJbpnMMk/sY6OYvd3K96oXTrMOXQOqRD8iyN5YF5iZ+myDlwoXGn+B//F5pZlEAypBorc8vebS2eAhinDWnngCX7AAD+/0hTx0W8DR3ZRH8Ccea+fH+kMyY26ZunJwGzL5f3dybKDdDIjKxmeTdyf8WDCuG2DOjYp03zUrurY/9LMwC1u/QS684+KWH9Vo5Sgdb9PlQ+53uc8IJFqYE5+cLdWlC8QkigmjyMBZBMUWrxAGd1kRODnM3sT2CBW4lrbZW6waZw65CyXtJYZuzLMYLLZBsfxRuLf/gHqD7kbsVN02WgNySNYToTD2yvHLIJApyvDsabWiP+IaFHXZ1FZNAgHYqhFN0ggl8tRtxglPvOPmY+mx11QTF0RRnW8y9iA6Uf8D/lO3GIZvPNnXzZVAClSrLtszdjz8wesJeZdRUzj2jZeo0zj5dYSDjFfACF/p+JcmDnRYZZQzw5akZpzVtBUUJzMGy5mMMDKIAGS2kcxFnazsZC8FGAKDXivuFpu9p7P9zoP0IhI6iKp5x0jpK8l2fYOoAV9TDGeV2yMdj6AgNQ5+amsbgaOQW0xgy1yw4ZYpuxdP4DygW1h4RXPfnS1J15+jX2ABXjZwEpMO2of8vJJZ0Apb5qd/5mr9avilDaMEO8UlBMS3fKkjaK7aKwyZAWdlC3jE+X6gpVUG9esUvfXXd9cxvz1JpnrsFjOkxRQhgEorL4FXgyYoFhLaUoRNR/B+6p0cnJZXEz+ztn6U8TSa3GUU34LzCZfV6ZWixbaOT+DoJGP7drr/oTkDhCO4084c0m5qWjawTbXia+/itH9pAijzhXoGQqbRrdMxPwzaX9A4WiOQuSln/j9W7af29RdW0ZGrEVIqYXVOStqehqe0iaw8f8RDGNeZfmnRSRhkTMdoCn/D+lYwYN8DWrhhFobKDsJGMBaGe4akYpkAMsRUe75ynaI1r+To2YFOefl/QtQ6t1k+rzbNzAbodzBcb5c4wDAZe52+R6PATePZ0/i6QHEPYXNI4L6PaT6Ym91kCt8X5pG8zUvJyghKm/T9+6+alDVlwvjw10DH0dgL+YP96j8Az6RMujZgxqPbDWp2tYp8sQfzPNfM/lX1N9gBvru8xPzT5FHRNXfrCUug3Bf0/9P+pBlC5Ch0Unss3J40buCnrEQLR7xLmeCyegA5OatVa4TfVbmxPR7mkTWEcDHV/TWAm8Z71sIyhPqpLLu6JxvgfhJ/U1NxQJGvGpR1DcGBs7ZPSdR5iBrI1mXrUPP0ZfjVjVHtqTuV4u2cFEL1cULP1dsIOvv8Cyp3TwXfUDijGLTAzbYc1JwulAvYmHicV7zH06xgeZ1xXLSbfvWQwlE0oZ0+B+0ZzLACCXgPwUuwsqY/GBHcq1eneu32kff/b/VBnUjUPbEzmY3HxxZF+f5AtivWkpdgrg98VY6CeFZ4BdD9aRtdnW9FypQ3ireNXc207ATh8Z6szpfLSZfhH60VUA19cu6FX3Yj3Nfx9w3GZV/GF2NCMJkK35tQpl9UkHy5Ertwgf53fHEpELDmZlQ3uHbxtF7QTkhptN3vUwfKKJ29RahJlTw2X2rBMd2JmCxkyhl3GXOL1NYbigJzBnGAw/SYEpB7ZiREOqs+gaCMYWV+oAedTdTlCWpSjXjHizMGfGiPvYPEmKQTSRD9Dvt6sh/P5PmDCGO+yNjbUCGUZx6kgXNWm/zobAt/AC7qJzvB47yU7g+w/CfqJMq1LsxZBByiTQjt3/JmBoy2O7EUpxhtwXhADDoqcafyO3LmqjahEkws5ZL98lsGl4vl08XVuDLN/jaoLODe664jc8mt6q6SR2C9E1fKOPcRETYbeawFU8CGuu/+yADsy2gMYPLafsJy8YosIZlYYyL6hFiDc2k90hAdizVfH+Sb70+Lql9ZMZ/Od1ew6+gJ5IT3ALfTESz6AC1w8CZR/KHoYBpkPjE4H0gdd6L0lHulFEeTeirIU698QLIkEcku6XVtmRADLbahOlwtseWlv0vao7daP5R2fHNa5r9vhKWcUy9XPOPAFVAN0xclECKSa4j/aRbI1OIBV4GU41aeEwYx2jD/a9C292MgdIuH/akRCg7P6Gz9svNOqtHTV1y/IkPWH/+fgWytOeIyn8s+Oeygx/2sgrz0I/Fi8gYPRajbWkZhqD1kbi3/f07vCWm2nE1R5KGW/oGm0+3ClJgeMnVHSRWqxkNvpPY8XKnQxiIycvLP1cxJmOXQi9j84cLRuUxKpJuhytA3wgKXWP8RHqtN0ctwxVp/uqYlo3M5g0b94exD/EPjO5U/PdQyf7QLQ1i1pbVbkO4IuddOcTQhUjRT7t0ypaIsq+rjwVOeEGC/e+A3dn0orhEsSaAtgSiABIOFC4mpkFE7EUTEZ4ZdvTlRHvM4SE+sFbqdRcWYb0HaWdMJ5M6bkPlcZcAkZ8Gj/4zRSwIPsZUJb9b4y+5fSJrWMaMIwXi/Qm4g9UALXm+zB4oAC903k7+zBIeDnK/XLlvs8SePQkZXXjZYVo7HlNKXmEMlVO9xmabYpBD8Yph38nCwF99Kz/GlnJYN9IQwR45oSrXJRmDKTn1ziYpdUY+X5oJ8EIqbecFINsLGevu/izWUf0/9vstNY1h/vEVZJqv1l34lYl16JurwJfVSu+QotBno2ipkhoPPA1cSSMktdMKC4vvt4PBs6kHUVMsPkKajkLQ0+5ScGI6QPCjSnHWMLthF28hsAjpXiCjOeoZuqdvEXmBl/VVDQXTLje54gK591YNq3qDVIX4dorgNTKrObIBXy4/c2JrjwdG50jiElXacla9Zt83rs1BLCKdk5jkRFmJd7L51mEy5kHkwKq2Bntcv2QpDibm+k9/RrlAUvz7anubbF1EdwB5tAb78rOP2YBwAVqWemgheC27oTBIGbo0jbhFcCfVeOi+dpjLxDLnm5PBhZcFmCya3p+EG5Y0GZQViraGjBLe3nFrdOHVnTkKIMrGhHy2W9VYFiVKZIPSIJRicUHdAaRDwU7u4dKWmqzV61tDANKglglaYbGB1s3V1NbHQ6cS2d/imru9uyvyCNT2KCrAtnboOobnPzAX5EsmvXXcd5Niw6Ez0ETg4+RPLFhZ1peKV7P0GP2p9AXZhtMgjbl9bmJWVhyPuhzBXyjZXq/5J2Ts3DAoxmv966mV4HbE2/RoJ3bloY/NsaFhwC75GuwXH9GENcMhsac2hwgcOL79kRQNhG+EXMvN3sBlWl7/JyTkQzJc8e/iXNOYcsW0iL9KU2oCiirpkS42CIRzJvcj0FYR95Kt4RrGyNh2NHAhM5KEkX5/ciDzRsGYxGIp8UBNydSgbbbPXd1lZ4k/3wK0TnYCKB9XOc63OZQ2cbzxzs919rAH8O0l82u5B3PD4bJ7XPB0/7f7Be5e5SL09OO7oeZxk4Qy9otdBz6GDr9stW3nmMdQhMLcAAA"});var Nv=M((LQ,NB)=>{var EV=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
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
  <input type="range" class="vol" id="volslider" min="0" max="160" step="5" value="100" aria-label="\u97F3\u91CF\u589E\u76CA"></div>`,SV=`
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
            if(now-lastTap<350&&pointers.si