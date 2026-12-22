e>=1)seek();else el.addEventListener('loadedmetadata',seek,{once:true});}
    })();
    ${jh}
    // 播放线路选择：记住选择；切线路保持进度/播放状态。
    // 切换慢优化（2026-12-18 用户报外部线路切换全过程反应慢）：
    // ①打开播放设置/手指碰到线路按钮就预热各线路连接（preconnect+ping），
    //   点下去时 DNS/TLS 已建好，不再从零握手（外部线路多一跳网关最吃这个）；
    // ②点同一条线路不重载；③立即给「正在切换」反馈+按钮转圈态；
    // ④新地址带 #t=进度 且立刻 play，不等 loadedmetadata 才播；
    // ⑤连点多条线路只认最后一次（序号作废旧回调，不堆监听器）；
    // ⑥KMPlayer/VLC/IINA/PotPlayer 与复制地址同步跟随当前线路+画质。
    (function(){
      const bar=document.getElementById('linebar'),el=document.getElementById('player');
      window.__lineBase='';window.__curQ='';window.__lineId='was';
      if(!bar||!el)return;
      const code=${JSON.stringify(n.shortCode)};
      const escH=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      const flag=cc=>cc?'<img src="https://flagcdn.com/w40/'+cc+'.png" alt="" style="width:20px;height:14px;object-fit:cover;border-radius:3px;vertical-align:-2px;margin-right:4px">':'<span style="margin-right:4px">🌐</span>';
      const warmed=new Map(),preconnected=new Set();
      const warm=(host,pingIt)=>{
        if(!host)return;
        if(!preconnected.has(host)){preconnected.add(host);
          try{const l=document.createElement('link');l.rel='preconnect';l.href='https://'+host;l.crossOrigin='anonymous';document.head.appendChild(l);}catch(e){}}
        if(!pingIt)return; // 全部线路只预建连接；ping 预热只给手指碰到的那条，
        // 11 条一起 ping 会跟正在播的视频抢带宽，反而越切越慢
        const now=Date.now();
        if(now-(warmed.get(host)||0)<60000)return;
        warmed.set(host,now);
        try{fetch('https://'+host+'/ping?warm=1',{mode:'no-cors',cache:'no-store',keepalive:true}).catch(()=>{});}catch(e){}
      };
      const warmAll=()=>{let i=0;
        bar.querySelectorAll('[data-line]').forEach(b=>{
          if(b.dataset.host&&!b.disabled)setTimeout(()=>warm(b.dataset.host,false),(i++)*120);});};
      window.__warmLines=warmAll;
      const ctlhead=document.getElementById('ctlhead');
      if(ctlhead)ctlhead.addEventListener('pointerdown',warmAll,{passive:true});
      bar.addEventListener('pointerover',e=>{const b=e.target.closest('.qbtn');
        if(b)warm(b.dataset.host,false);},{passive:true});
      bar.addEventListener('pointerdown',e=>{const b=e.target.closest('.qbtn');
        if(b)warm(b.dataset.host,true);},{passive:true});
      const extUrl=()=>{
        const base=window.__lineBase||location.origin;
        return base+'/p/'+code+'?via='+encodeURIComponent(window.__lineId||'was')
          +(window.__curQ?'&q='+window.__curQ:'');
      };
      const syncExt=()=>{
        const url=extUrl();window.__curPlayUrl=url;
        const set=(id,href)=>{const a=document.getElementById(id);if(a)a.href=href;};
        set('extVlc','vlc://'+url);
        set('extIina','iina://weblink?url='+encodeURIComponent(url));
        set('extPot','potplayer://'+url);
        try{const u=new URL(url);
          set('extKm','intent://'+u.host+u.pathname+u.search
            +'#Intent;scheme='+u.protocol.replace(':','')
            +';action=android.intent.action.VIEW;type='
            +(el.tagName==='AUDIO'?'audio/*':'video/*')
            +';package=com.kmplayer;end');
        }catch(e){set('extKm','kmplayer://'+url);}
      };
      window.__syncExtPlayers=syncExt;
      let seq=0;
      // 切线保进度：出错后 currentTime 可能清零，持续记最后真实进度+播放意图
      window.__lastPlayTime=0;window.__intendPlaying=false;
      el.addEventListener('timeupdate',()=>{if(el.currentTime>0)window.__lastPlayTime=el.currentTime;});
      el.addEventListener('playing',()=>{window.__intendPlaying=true;});
      el.addEventListener('pause',()=>{if(!el.ended)window.__intendPlaying=false;});
      const apply=(id,reload)=>{
        const b=bar.querySelector('[data-line="'+id+'"]');
        if(!b||b.disabled)return false;
        if(reload&&id===window.__lineId&&el.src)return true; // 同线路不重载
        const mySeq=++seq;
        window.__lineBase=b.dataset.host?'https://'+b.dataset.host:'';window.__lineId=id;
        bar.querySelectorAll('.qbtn').forEach(x=>{const on=x===b;
          x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');
          x.classList.toggle('switching',on&&!!reload);
          x.innerHTML=(on?(reload?'⏳ ':'✓ '):'')+flag(x.dataset.cc)+escH(x.dataset.name||x.dataset.line)+(x.disabled?'（待开通）':x.dataset.health==='0'?' ⚠️连不上':'');});
        const ln=document.getElementById('linenow');
        const lineLabel=flag(b.dataset.cc)+escH(b.dataset.country)+(b.dataset.city?' · '+escH(b.dataset.city):'')+' · '+escH(b.dataset.name||id)+(b.dataset.ip?' · '+escH(b.dataset.ip):'');
        if(ln)ln.innerHTML=(reload?'⏳ 正在切换到：':'当前线路：')+lineLabel;
        localStorage.setItem('play-line',id);
        if(window.__pingLineChanged)window.__pingLineChanged(id); // 延迟徽章立即对应新线路
        syncExt();
        if(reload){
          warm(b.dataset.host,true);
          const curT=el.currentTime||0,t=curT>1?curT:(window.__lastPlayTime||0),wasPlaying=(!el.paused&&!el.ended)||window.__intendPlaying,rate=el.playbackRate;
          const done=ok=>{
            if(mySeq!==seq)return;
            b.classList.remove('switching');
            b.innerHTML='✓ '+flag(b.dataset.cc)+escH(b.dataset.name||id)+(b.dataset.health==='0'?' ⚠️连不上':'');
            if(ln)ln.innerHTML=(ok?'当前线路：':'⏳ 线路较慢，仍在缓冲：')+lineLabel;
          };
          const onReady=()=>{
            if(mySeq!==seq)return;
            try{if(t>0.5&&Math.abs(el.currentTime-t)>1.5)el.currentTime=t;}catch(e){}
            el.playbackRate=rate;
            if(wasPlaying)el.play().catch(()=>{});
            done(true);
          };
          el.addEventListener('canplay',onReady,{once:true});
          setTimeout(()=>{if(mySeq===seq&&el.readyState<3)done(false);},8000);
          el.src=extUrl()+(t>0.5?'#t='+t.toFixed(3):'');
          el.load();
          if(wasPlaying)el.play().catch(()=>{}); // 不等元数据，浏览器边拉边播
        }
        return true;
      };
      const saved=localStorage.getItem('play-line');
      // 内联脚本已把记住的线路设为首源时只同步 UI，不再重载一遍
      // 记住的线路已被剔除时回落华盛顿并清掉旧记录，不卡死
      if(saved&&saved!=='was'&&apply(saved,window.__initialLine!==saved)){}
      else{if(saved&&saved!=='was'){localStorage.setItem('play-line','was');
        window.__lineId='was';window.__lineBase='';
        if(window.__pingLineChanged)window.__pingLineChanged('was');}
        syncExt();}
      bar.addEventListener('click',e=>{const b=e.target.closest('.qbtn');
        if(b&&!b.disabled)apply(b.dataset.line,true);});
    })();
    // 分辨率切换：保持播放进度和播放状态；未生成好的档位轮询状态，好了自动可点
    const player=document.getElementById('player'),qbar=document.getElementById('qbar');
    if(player&&qbar){
      const code=${JSON.stringify(n.shortCode)};
      let curQ='';
      const qName=q=>q==='1080'?'兼容档':q?q+'p':'原画';
      const mark=q=>{curQ=q;
        qbar.querySelectorAll('.qbtn').forEach(b=>{
          const on=b.dataset.q===q;
          b.classList.toggle('on',on);
          b.setAttribute('aria-pressed',on?'true':'false');
          const base=b.dataset.q?b.textContent.replace(/^✓ /,''):qName('');
          if(!b.disabled||!b.dataset.q)b.textContent=(on?'✓ ':'')+(b.dataset.q?qName(b.dataset.q):base);
        });
        const qn=document.getElementById('qnow');
        if(qn)qn.textContent='当前：'+qName(q);};
      mark('');
      qbar.addEventListener('click',e=>{
        const b=e.target.closest('.qbtn');if(!b||b.disabled)return;
        const q=b.dataset.q,curT=player.currentTime||0,t=curT>1?curT:(window.__lastPlayTime||0),wasPlaying=!player.paused||window.__intendPlaying;
        if(q===curQ&&player.src)return; // 同档位不重载
        window.__curQ=q;mark(q);
        if(window.__syncExtPlayers)window.__syncExtPlayers();
        const qn=document.getElementById('qnow');
        if(qn)qn.textContent='正在切换：'+qName(q)+'…';
        b.classList.add('switching');
        document.body.classList.remove('ui-hidden');
        let done=false;
        const finish=()=>{if(done)return;done=true;b.classList.remove('switching');
          if(qn)qn.textContent='当前：'+qName(q);
          try{if(Math.abs(player.currentTime-t)>1)player.currentTime=t;}catch{}
          if(wasPlaying)player.play().catch(()=>{});};
        player.addEventListener('loadedmetadata',finish,{once:true});
        player.addEventListener('canplay',finish,{once:true});
        setTimeout(finish,6000);
        player.src=(window.__lineBase||'')+'/p/'+code+'?via='+encodeURIComponent(window.__lineId||'was')+(q?'&q='+q:'')+(t>0.5?'#t='+t.toFixed(3):'');
        player.load();
        if(wasPlaying)player.play().catch(()=>{});
      });
      const label=v=>{const n=v.quality===1080?'兼容档':v.quality+'p';
        return v.status==='done'?n
        :v.status==='skipped'?(v.quality===1080?'兼容档（原画已兼容）':n+'（原画更低）')
        :v.status==='running'?n+' 生成中 '+(v.progress||0)+'%'
        :v.status==='failed'?n+'（未生成）':n+'（未生成）';};
      const poll=async()=>{
        try{
          const r=await fetch('/api/variants/'+code);const j=await r.json();
          if(!j.ok)return;
          let pending=false;
          for(const v of j.variants){
            const b=qbar.querySelector('[data-q="'+v.quality+'"]');if(!b)continue;
            b.textContent=(String(v.quality)===curQ?'✓ ':'')+label(v);b.disabled=v.status!=='done';
            if(v.status==='running')pending=true; // 转码暂停时排队档不会生成，不再轮询打扰主控
          }
          const cv=j.variants.find(v=>v.quality===1080);
          if(cv&&cv.status==='done'&&window.__origStuck&&!curQ){
            const cb=qbar.querySelector('[data-q="1080"]');
            if(cb&&!cb.disabled){const qn=document.getElementById('qnow');
              if(qn)qn.textContent='兼容档已生成好，自动切换播放';cb.click();return;}
          }
          if(pending)setTimeout(poll,10000);
        }catch{setTimeout(poll,15000);}
      };
      setTimeout(poll,8000); // 兼容档生成好且原画卡住时要能自动切，不只更新按钮
      // 解码失败自动切兼容档：原画编码手机解不了时，不用用户自己找按钮
      let autoCompatTried=false;
      player.addEventListener('error',()=>{
        const err=player.error;if(!err||autoCompatTried||curQ)return;
        if(err.code!==3&&err.code!==4)return; // 3=解码错误 4=格式不支持
        autoCompatTried=true;window.__origStuck=true;
        const cb=qbar.querySelector('[data-q="1080"]');
        const qn=document.getElementById('qnow');
        if(cb&&!cb.disabled){if(qn)qn.textContent='原画解码不支持，已自动切兼容档';cb.click();}
        else if(qn)qn.textContent='原画解码不支持，兼容档生成中，好了点兼容档';
      });
      // Edge 显示 0:00/0:00、Firefox file is corrupt 有时不发 error 事件：
      // 10 秒还没拿到时长/可播，就判原画卡住，有兼容档自动切、没好等轮询切。
      setTimeout(()=>{
        if(curQ||player.ended)return;
        const ok=isFinite(player.duration)&&player.duration>0&&player.readyState>=1;
        if(ok)return;
        window.__origStuck=true;
        const cb=qbar.querySelector('[data-q="1080"]');
        const qn=document.getElementById('qnow');
        if(cb&&!cb.disabled){if(qn)qn.textContent='原画在此浏览器播不了，已自动切兼容档';cb.click();}
        else if(qn)qn.textContent='原画在此浏览器播不了，兼容档生成中，好了自动切换';
      },10000);
      // 音画同步微调：原文件时间戳正常时不用动；手机解码漂移/源片固定偏移时，
      // 启用独立音轨（同地址）按偏移播放，视频静音，漂移超 0.35s 自动校正。
      // 正偏移=声音延后，负偏移=声音提前；按文件记住，下次打开自动生效。
      const syncbar=document.getElementById('syncbar'),syncnow=document.getElementById('syncnow');
      let syncOff=parseFloat(localStorage.getItem('avsync:'+code)||'0')||0;
      let syncAudio=null;
      let syncOn=false;
      const syncLabel=()=>{if(syncnow)syncnow.textContent='音画同步：'+(syncOff>0?'+':'')+syncOff.toFixed(1)+'s'+(syncOff?(syncOn?'（已微调）':'（点提前/延后生效）'):'（原生）');};
      // 柔和校正：小漂移只微调音轨速度（±2%，听不出）慢慢追回，不跳进度；
      // 大漂移才 seek。旧版每2秒超0.35s就硬跳，听感就是声音一顿一顿/忽大忽小。
      const syncAlign=force=>{
        if(!syncAudio)return;
        const target=Math.max(0,(player.currentTime||0)+syncOff);
        const drift=syncAudio.currentTime-target;
        if(force||Math.abs(drift)>0.6){try{syncAudio.currentTime=target;}catch{}syncAudio.playbackRate=player.playbackRate;}
        else if(Math.abs(drift)>0.08)syncAudio.playbackRate=player.playbackRate*(drift>0?0.98:1.02);
        else syncAudio.playbackRate=player.playbackRate;
      };
      const syncEnable=()=>{
        if(syncAudio||!syncOff)return;
        syncOn=true;syncLabel();
        syncAudio=document.createElement('audio');
        syncAudio.crossOrigin='anonymous';
        syncAudio.preload='auto';syncAudio.src=player.currentSrc||player.src;
        syncAudio.style.display='none';document.body.appendChild(syncAudio);
        window.__syncAudioEl=syncAudio;
        if(window.__gainConnect)window.__gainConnect(syncAudio); // 独立音轨也走音量增益
        player.muted=true;
        syncAudio.addEventListener('loadedmetadata',()=>{syncAlign(true);if(!player.paused)syncAudio.play().catch(()=>{});});
        player.addEventListener('play',()=>{syncAlign(true);syncAudio.play().catch(()=>{});});
        player.addEventListener('pause',()=>syncAudio.pause());
        player.addEventListener('waiting',()=>syncAudio.pause());
        player.addEventListener('stalled',()=>syncAudio.pause());
        player.addEventListener('playing',()=>{syncAlign(true);syncAudio.play().catch(()=>{});});
        player.addEventListener('seeked',()=>syncAlign(true));
        player.addEventListener('ratechange',()=>{syncAudio.playbackRate=player.playbackRate;});
        setInterval(()=>{if(syncAudio&&!player.paused&&!syncAudio.paused)syncAlign(false);},500);
      };
      const syncApply=()=>{
        syncLabel();
        localStorage.setItem('avsync:'+code,String(syncOff));
        if(!syncOff){syncOn=false;syncLabel();if(syncAudio){syncAudio.pause();syncAudio.remove();syncAudio=null;window.__syncAudioEl=null;}player.muted=false;return;}
        syncEnable();syncAlign(true);
        if(syncAudio&&!player.paused)syncAudio.play().catch(()=>{});
      };
      if(syncbar)syncbar.addEventListener('click',e=>{
        const b=e.target.closest('[data-sync]');if(!b)return;
        syncOff=b.dataset.sync==='reset'?0:Math.max(-3,Math.min(3,Math.round((syncOff+parseFloat(b.dataset.sync))*10)/10));
        syncApply();
      });
      syncLabel(); // 记住的偏移不自动启用独立音轨：默认原生音画一体，点提前/延后才启用
      // 切分辨率时独立音轨跟着换源
      qbar.addEventListener('click',()=>{if(syncAudio)setTimeout(()=>{syncAudio.src=player.src;syncAudio.load();},50);});
      const linebarEl=document.getElementById('linebar');
      if(linebarEl)linebarEl.addEventListener('click',()=>{if(syncAudio)setTimeout(()=>{syncAudio.src=player.src;syncAudio.load();},50);});
      // YouTube 式缓冲/卡顿自恢复：浏览器用 Range 分段预取（等效 MSE 分段拉取，
      // 但音视频同轨原生解码，iOS 也能播）；显示已缓冲秒数，卡住超 6 秒自动
      // 同地址同进度重连一次（最多 3 次），不降清晰度、不切线路。
      const bufnow=document.getElementById('bufnow');
      const bufLabel=()=>{if(!bufnow)return;let ahead=0;
        try{for(let i=0;i<player.buffered.length;i++){
          if(player.buffered.start(i)<=player.currentTime+0.5&&player.buffered.end(i)>player.currentTime)
            ahead=Math.max(ahead,player.buffered.end(i)-player.currentTime);}}catch{}
        bufnow.textContent='缓冲 '+ahead.toFixed(0)+'s';};
      player.addEventListener('progress',bufLabel);
      player.addEventListener('timeupdate',bufLabel);
      let stallTimer=null,stallRetries=0,stallAt=0;
      player.addEventListener('waiting',()=>{
        if(player.paused||stallTimer)return;stallAt=player.currentTime;
        stallTimer=setTimeout(()=>{stallTimer=null;
          if(player.paused||player.ended)return;
          if(Math.abs(player.currentTime-stallAt)>0.5||stallRetries>=3)return;
          stallRetries++;const t=player.currentTime,src=player.currentSrc||player.src;
          const qn=document.getElementById('qnow');
          if(qn)qn.textContent='缓冲卡住，正在重连（第 '+stallRetries+' 次）…';
          player.src=src;player.load();
          player.addEventListener('loadedmetadata',function h(){player.removeEventListener('loadedmetadata',h);
            try{player.currentTime=t;}catch{}player.play().catch(()=>{});});
        },6000);
      });
      player.addEventListener('playing',()=>{if(stallTimer){clearTimeout(stallTimer);stallTimer=null;}bufLabel();});
    }</script>`))});ae.get("/api/line-traffic",(t,e)=>{let n=ja.sample();e.json({ok:!0,caps:n.caps,lineStatus:n.lineStatus,since:n.since})});ae.get("/api/variants/:code",async(t,e)=>{let n=await dt.byCode(t.params.code).catch(()=>null);if(!n)return e.status(404).json({ok:!1,error:"not found"});ic&&Qa.enqueueShare(n,{priority:!0}).catch(()=>{});let o=await Qa.variantsFor(n).catch(()=>[]);e.json({ok:!0,variants:o.map(i=>({quality:i.quality,status:i.status,progress:i.progress||0,size:i.size!=null?String(i.size):null,error:i.error||""}))})});var Gs=new Map;async function mu(t){let e=Gs.get(t);if(e&&e.exp>Date.now())return e.row;let n=await dt.byCode(t).catch(()=>null);return n&&(Gs.set(t,{row:n,exp:Date.now()+6e4}),Gs.size>500&&Gs.clear()),n}var Ys=new Map;async function gu(t,e){let n=Number(e.query.q||0);if(!n)return null;if(!Qa.QUALITIES.includes(n))return{error:"不支持的分辨率档位"};let o=`${t.shortCode}:${n}`,i=Ys.get(o);if(i&&i.exp>Date.now())return i.vs;let d=await Qa.getVariant(t.shortCode,n).catch(()=>null);if(!d||d.status!=="done")return{error:d?.status==="skipped"?n===1080?"原画已兼容，不用兼容档":`原画分辨率更低，没有 ${n}p 档`:`${n===1080?"兼容档":n+"p"} 还在生成中，稍后再试`};let p=null;try{p=JSON.parse(d.chunksJson||"null")}catch{}if(!Array.isArray(p)||!p.length)return{error:`${n}p 记录不完整`};let m={chunks:p,size:d.size,quality:n,fileName:String(t.fileName||"video").replace(/\.[a-z0-9]+$/i,"")+(n===1080?"_兼容档.mp4":`_${n}p.mp4`)};return Ys.set(o,{vs:m,exp:Date.now()+6e4}),Ys.size>500&&Ys.clear(),m}ae.get("/d/:code",async(t,e)=>{let n=await dt.byCode(t.params.code).catch(()=>null);if(!n)return e.status(404).send("not found");if(!be)return e.status(500).send("BOT_TOKEN not configured");let o=await gu(n,t);if(o?.error)return e.status(404).send(o.error);let i=o?.chunks||vr(n)||[{fileId:n.telegramFileId,chatId:n.chatId,messageId:n.messageId}],d=await Sr(i[0].fileId,i[0].chatId??n.chatId,i[0].messageId??n.messageId,i[0].backup).catch(()=>null);if(!d)return e.status(502).send("文件取回失败（机器人直发超过 20MB 的文件电报不让 bot 下载，请改用网页分片上传；或原文件已删除）");await dt.incDownloads(n.shortCode),e.setHeader("Content-Type",o?"video/mp4":n.mimeType||"application/octet-stream"),e.setHeader("Content-Disposition",`attachment; filename*=UTF-8''${encodeURIComponent(Wn(o?.fileName||n.fileName))}`);let p=o?.size??n.sizeBytes;p!=null&&e.setHeader("Content-Length",String(p));try{for(let m=0;m<i.length;m++){let g=m===0?d:await Sr(i[m].fileId,i[m].chatId??n.chatId,i[m].messageId,i[m].backup).catch(()=>null);if(!g)throw new Error("chunk "+(m+1)+" fetch failed");let b=g.body.getReader();for(;;){let{done:w,value:T}=await b.read();if(w)break;e.write(Buffer.from(T))}}e.end()}catch(m){console.error("download error:",m.message),e.end()}});ae.all("/p/:code",async(t,e)=>{if(t.method!=="GET"&&t.method!=="HEAD")return e.status(405).send("method not allowed");let n=await mu(t.params.code);if(!n||n.expiresAt&&new Date(n.expiresAt)<new Date)return e.status(404).send("not found");if(!be)return e.status(500).send("BOT_TOKEN not configured");let o=await gu(n,t);if(o?.error)return e.status(404).send(o.error);let i=o?.chunks||vr(n)||[{fileId:n.telegramFileId,chatId:n.chatId,messageId:n.messageId}],d=o?.size??(n.sizeBytes!=null?Number(n.sizeBytes):null),p=eh(i,d||0,pn),m=d??p.reduce((x,B)=>x+B,0);e.setHeader("Content-Type",o?"video/mp4":Qf(n.fileName,n.mimeType)),e.setHeader("Content-Disposition",`inline; filename*=UTF-8''${encodeURIComponent(Wn(o?.fileName||n.fileName))}`),e.setHeader("Accept-Ranges","bytes"),e.setHeader("Access-Control-Allow-Origin","*"),e.setHeader("Timing-Allow-Origin","*"),e.setHeader("Access-Control-Expose-Headers","Content-Length, Content-Range, Accept-Ranges"),e.setHeader("X-Accel-Buffering","no"),e.setHeader("Cache-Control",o?"public, max-age=3600":"public, max-age=86400, immutable");let g=`"${n.shortCode}-${o?.quality||"orig"}-${m}"`;if(e.setHeader("ETag",g),!t.headers.range&&t.headers["if-none-match"]===g)return e.status(304).end();try{e.socket?.setNoDelay(!0)}catch{}if(!m){if(t.method==="HEAD")return e.end();try{for(let x of i){let B=await Sr(x.fileId,x.chatId??n.chatId,x.messageId,x.backup).catch(()=>null);if(!B)throw new Error("chunk fetch failed");let N=B.body.getReader();for(;;){let{done:te,value:z}=await N.read();if(te)break;e.write(Buffer.from(z))||await new Promise(W=>e.once("drain",W))}}e.end()}catch(x){console.error("play error:",x.message),e.end()}return}let b=Zf(t.headers.range,m)||(t.method==="GET"&&m>jd?{start:0,end:jd-1}:null);if(b==="invalid")return e.setHeader("Content-Range",`bytes */${m}`),e.status(416).send("range not satisfiable");let{start:w,end:T}=b||{start:0,end:m-1};if(b&&(e.status(206),e.setHeader("Content-Range",`bytes ${w}-${T}/${m}`)),e.setHeader("Content-Length",String(T-w+1)),t.method==="HEAD")return e.end();try{e.flushHeaders()}catch{}let O=new AbortController;e.on("close",()=>{e.writableEnded||O.abort()});try{let x=th(p,w,T),B=$=>({start:$.offset,end:$.offset+$.length-1}),N=$=>{let D=i[$.index];return Sr(D.fileId,D.chatId??n.chatId,D.messageId??n.messageId,D.backup,B($),O.signal).catch(()=>null)},te=async $=>{let D=await N($);if(!D)throw new Error("chunk "+($.index+1)+" fetch failed");let re=Buffer.from(await D.arrayBuffer()),F=D._rangeHonored?re.subarray(0,$.length):re.subarray($.offset,$.offset+$.length);if(F.length<$.length)throw new Error("chunk "+($.index+1)+" short read");return F},z=async $=>{if(e.destroyed)throw new Error("client gone");for(let D=0;D<$.length;D+=256*1024){if(e.destroyed)throw new Error("client gone");e.write($.subarray(D,D+256*1024))||await new Promise(re=>e.once("drain",re))}},W=2,q=new Map,K=$=>{if($<x.length&&!q.has($)){let D=te(x[$]);D.catch(()=>{}),q.set($,D)}},Ee=$=>{for(let D=$+1;D<=Math.min($+W,x.length-1);D++)K(D)};for(let $=0;$<x.length;$++){if(e.destroyed)return;if($>0&&Ee($),q.has($)){let D=await q.get($);q.delete($),await z(D)}else{let D=x[$],re=await N(D);if(!re)throw new Error("chunk "+(D.index+1)+" fetch failed");let F=!0;if(await ah(re.body.getReader(),re._rangeHonored?0:D.offset,D.length,async j=>{await z(j),F&&(F=!1,Ee($))})<D.length)throw new Error("chunk "+(D.index+1)+" short read")}}e.end()}catch(x){O.signal.aborted||console.error("play error:",x.message);try{e.end()}catch{}}});ae.get("/api/files",ht,async(t,e)=>{let n=await dt.list(200).catch(()=>[]);e.json(n.map(o=>({code:o.shortCode,name:o.fileName,size:o.sizeBytes?.toString()??null,downloads:o.downloads,url:kt(o.shortCode,t),createdAt:o.createdAt,downloadWorker:o.downloadWorker||null})))});ae.delete("/api/files/:code",async(t,e)=>{if(!Za(t))return e.status(401).json({error:"需要管理密码"});let n=await dt.remove(t.params.code);e.json({ok:!!n})});ae.all("/ping",(t,e)=>{if(e.setHeader("Access-Control-Allow-Origin","*"),e.setHeader("Access-Control-Allow-Methods","GET, HEAD, OPTIONS"),e.setHeader("Access-Control-Allow-Headers","*"),e.setHeader("Timing-Allow-Origin","*"),e.setHeader("Cache-Control","no-store"),t.method==="OPTIONS")return e.status(204).end();e.json({ok:!0,t:Date.now()})});ae.post("/api/download-line",ht,(t,e)=>{let n=String(t.body?.id||"local");if(n!=="local"&&n!=="was"&&!Vi().some(o=>o.id===n))return e.status(400).json({error:"这条线路不存在"});S.downloadLineId=n==="was"?"local":n;try{qe()}catch{}gn().catch(()=>{}),e.json({ok:!0,id:S.downloadLineId,name:Tt()?Tt().name:"华盛顿（本机直连）"})});ae.all("/dl-fetch",async(t,e)=>{try{let n=Buffer.from(String(t.query.u||""),"base64url").toString("utf8"),o=Number(t.query.exp||0),i=String(t.query.sig||"")===Ji(n,o)||!!Pa&&String(t.query.sig||"")===fo(n,o);if(!n||!o||o<Date.now()||!i)return e.status(403).send("链接签名无效或已过期");let d=new URL(n);if(!/^https?:$/.test(d.protocol))return e.status(400).send("只支持 http/https 直链");let p=d.hostname.toLowerCase();if(p==="localhost"||p.endsWith(".local")||p.endsWith(".internal")||/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(p)||/^172\.(1[6-9]|2\d|3[01])\./.test(p))return e.status(400).send("不能取内网地址");let m={"User-Agent":"Mozilla/5.0"};t.headers.range&&(m.Range=t.headers.range),t.headers["if-range"]&&(m["If-Range"]=t.headers["if-range"]);let g=await fetch(n,{method:t.method==="HEAD"?"HEAD":"GET",headers:m,redirect:"follow"});for(let w of["content-type","content-length","content-range","accept-ranges","content-disposition","etag","last-modified"]){let T=g.headers.get(w);T&&e.setHeader(w,T)}if(e.status(g.status),t.method==="HEAD"||!g.body)return e.end();let b=g.body.getReader();for(t.on("close",()=>b.cancel().catch(()=>{}));;){let{done:w,value:T}=await b.read();if(w)break;e.write(Buffer.from(T))||await new Promise(O=>e.once("drain",O))}e.end()}catch(n){e.headersSent?e.end():e.status(502).send("取源失败："+n.message)}});function ko(t){let e=String(process.env.CF_HTTP_KEY||S.cfHttpKey||""),n=String(t.headers["x-cf-http-key"]||"");if(!e||n.length!==e.length)return!1;try{return rt.timingSafeEqual(Buffer.from(n),Buffer.from(e))}catch{return!1}}ae.post("/api/cf-http/claim",async(t,e)=>{if(!ko(t))return e.status(401).json({error:"密钥不对"});try{e.json(await We.cfClaim())}catch(n){e.status(500).json({error:n.message})}});ae.post("/api/cf-http/chunk",oo.raw({type:"*/*",limit:"5mb"}),async(t,e)=>{if(!ko(t))return e.status(401).json({error:"密钥不对"});try{let n=await We.cfChunk(String(t.headers["x-task-id"]||""),Number(t.headers["x-offset"]),Buffer.isBuffer(t.body)?t.body:Buffer.alloc(0),{totalSize:Number(t.headers["x-total-size"])||null,name:t.headers["x-file-name"]?decodeURIComponent(String(t.headers["x-file-name"])):"",speedKbs:Number(t.headers["x-speed-kbs"])||0,contentType:String(t.headers["x-source-content-type"]||"")});e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ae.post("/api/cf-http/finish",async(t,e)=>{if(!ko(t))return e.status(401).json({error:"密钥不对"});try{let n=await We.cfFinish(String(t.body?.taskId||""),{totalSize:Number(t.body?.totalSize)||null,name:String(t.body?.name||"")});e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ae.post("/api/cf-http/fail",async(t,e)=>{if(!ko(t))return e.status(401).json({error:"密钥不对"});try{let n=await We.cfFail(String(t.body?.taskId||""),String(t.body?.error||""));e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ae.post("/api/download-worker",(t,e)=>{if(!Za(t)||!wn(t))return e.status(401).json({error:"先登录"});let n=String(t.body?.route||"auto");if(!["auto","was","vps-us","idx","idx-tw","idx-fr","cf-http","vps-film"].includes(n))return e.status(400).json({error:"下载机器不对"});S.downloadWorkerRoute=n;try{qe()}catch{}gn().catch(()=>{}),e.json({ok:!0,route:n,name:n==="vps-us"?"美国VPS第三线":n==="idx-tw"?"idx路线-tw":n==="idx-fr"?"idx路线-fr":n==="cf-http"?"cf-http线":n==="vps-film"?"🎬 影视VPS线":n==="idx"?"IDX试用线":n==="was"?"华盛顿原线":"自动分流"})});ae.get("/health",async(t,e)=>{(!ca.infoAt||Date.now()-Date.parse(ca.infoAt)>3e5)&&eo().catch(()=>{}),at&&(!Fn.infoAt||Date.now()-Date.parse(Fn.infoAt)>3e5)&&to().catch(()=>{}),nc();let n=await We.taskCounts().catch(()=>({byStatus:{},last:null})),o=n.byStatus||{},i=n.last||null;e.json({ok:!0,prisma:!!ee,bot:!!be,botUsername:tt||null,bot2:!!at,bot2Username:ea||null,bot2Owner:!!Ua,webhook2Info:Fn.info,storageChat:!!pe,storageKind:un(),storageTitle:pt||null,ownerChat:!!ft,dualChannel:lo(),backupChat:!!ge,backupTitle:vt||null,addressChat:Ya(),addressTitle:Ct||null,mirror:{running:De.running,total:De.total,done:De.done,failed:De.failed,finishedAt:De.finishedAt},configured:!!ee&&!!be,readyForWebUpload:!!ee&&!!be&&!!pe,offline:{...We.health(),tasks:o,lastTask:i},traffic:ja.sample(),dbProvider:At(process.env.DATABASE_URL||S.databaseUrl||""),dbPoolLimit:rs,configSync:ln,ledgerPromote:{available:!0,allowAivenProduction:co(),hasRollback:!!S.prevDatabaseUrlEnc},shadowLedger:Jt.health(),ledgerBackup:{lastOkAt:Me.lastOkAt,lastFile:Me.lastFile,counts:Me.lastCounts,channelOk:Me.channelOk,channels:Me.channels,running:Me.running,...Me.lastError?{lastError:Me.lastError}:{}},transcode:Qa.health(),shareDup:await dt.dupStats().catch(()=>null),webhookHost:ec||S.publicHost||null,linkHost:xa,webhookInfo:ca.info,webhookInfoAt:ca.infoAt,lastUpdates:ca.lastUpdates,customLines:hn().length,downloadLine:Tt()?Tt().name:"local",panelLock:Ea(),workerId:Tr,workerMode:Er,standby:uo,downloadWorkerRoute:S.downloadWorkerRoute||"auto",memMB:Math.round(process.memoryUsage().rss/1048576),heapMB:Math.round(process.memoryUsage().heapUsed/1048576),uptimeS:Math.round(process.uptime()),...da?{prismaError:da}:{}})});function uc(t){let e=String(process.env.MOVIE_REFRESH_KEY||S.movieRefreshKey||""),n=String(t.headers["x-refresh-key"]||"");if(!e||n.length!==e.length)return!1;try{return rt.timingSafeEqual(Buffer.from(n),Buffer.from(e))}catch{return!1}}var Xh=new Map;ae.post("/api/poster-store",async(t,e)=>{try{if(!uc(t))return e.status(401).json({error:"密钥不对"});if(!be||!pe)return e.status(503).json({error:"源站机器人/频道未配置"});let n=new URL(String(t.body?.url||""));if(n.protocol!=="https:"||n.hostname!=="image.tmdb.org"||!/^\/t\/p\/(w342|w500|w780|w1280)\//.test(n.pathname))return e.status(400).json({error:"只收 TMDB 海报/背景图地址"});let o=await ph(Xh,n.pathname,async()=>{let i=await fetch(n,{signal:AbortSignal.timeout(3e4)});if(!i.ok)throw new Error("TMDB 图片下载失败 "+i.status);let d=Buffer.from(await i.arrayBuffer());if(!d.length||d.length>4*1024*1024)throw new Error("图片大小不对");let p="poster-"+rt.createHash("sha256").update(n.pathname).digest("hex").slice(0,16)+".jpg";return cs(d,p,"image/jpeg")});e.json({ok:!0,...o})}catch(n){e.status(500).json({error:String(n.message||n).slice(0,200)})}});ae.get("/api/poster-file",async(t,e)=>{try{if(!uc(t))return e.status(401).json({error:"密钥不对"});let n=String(t.query.fileId||"");if(!n)return e.status(400).json({error:"缺 fileId"});let o=null;try{o=t.query.backup?JSON.parse(String(t.query.backup)):null}catch{}let i=await Sr(n,t.query.chatId||null,t.query.messageId?Number(t.query.messageId):null,o,null,null);if(!i)return e.status(404).json({error:"海报分片取不到"});let d=Buffer.from(await i.arrayBuffer());e.setHeader("Content-Type","image/jpeg"),e.setHeader("Cache-Control","private, max-age=604800"),e.end(d)}catch(n){e.headersSent||e.status(500).json({error:String(n.message||n).slice(0,200)})}});var pc=t=>Za(t)&&wn(t)||bo(t.body?.adminPassword);ae.get("/api/lines",async(t,e)=>{if(!pc(t))return e.status(401).json({error:"需要先登录或填管理密码"});let n=(await Kn().catch(()=>hn())).filter(o=>o.custom);e.json({ok:!0,lines:n})});ae.post("/api/lines",async(t,e)=>{try{if(!pc(t))return e.status(401).json({error:"管理密码不对（或先登录首页再添加）"});let{name:n,host:o}=Yi(t.body?.name,t.body?.host);if(br({name:n}))return e.status(400).json({error:"这条线路已剔除，不再添加"});let i=Array.isArray(S.customLines)?S.customLines:[];if(i.length>=10)return e.status(400).json({error:"自定义线路最多 10 条，先删一条再加"});if(i.some(b=>String(b.host).toLowerCase()===o.toLowerCase()))return e.status(400).json({error:"这个域名已经加过了"});if(po().some(b=>b.host&&b.host.toLowerCase()===o.toLowerCase()))return e.status(400).json({error:"这个域名是已有线路，不用重复加"});let d={id:"custom-"+rt.randomBytes(4).toString("hex"),name:n,host:o};S.customLines=[...i,d],qe(),gn().catch(()=>{});let p={ok:!1,error:"没连通"},m=Date.now();try{let b=new AbortController,w=setTimeout(()=>b.abort(),8e3),T=await fetch(`https://${o}/ping?r=${Date.now()}`,{signal:b.signal,redirect:"follow"});clearTimeout(w);let O=await T.json().catch(()=>null);p=T.ok&&O?.ok?{ok:!0,ms:Date.now()-m}:{ok:!1,error:`外部域名返回 HTTP ${T.status}，反代可能没转发到源站`}}catch(b){p={ok:!1,error:b.name==="AbortError"?"连接超时（8秒）":b.message}}let g=(await Kn().catch(()=>[])).find(b=>b.id===d.id)||{...d,country:"外部线路"};e.json({ok:!0,line:g,test:p})}catch(n){e.status(400).json({error:n.message})}});ae.delete("/api/lines/:id",(t,e)=>{if(!pc(t))return e.status(401).json({error:"管理密码不对（或先登录首页再删除）"});let n=Array.isArray(S.customLines)?S.customLines:[],o=n.find(d=>String(d.id)===t.params.id),i=n.filter(d=>String(d.id)!==t.params.id);if(i.length===n.length)return e.status(404).json({error:"这条线路不存在"});if(S.customLines=i,o&&String(S.downloadLineId||"")===String(o.id)&&(S.downloadLineId="local"),o&&String(o.id).startsWith("custom-seed-")){let d=Array.isArray(S.deletedSeedCustomLineHosts)?S.deletedSeedCustomLineHosts:[];d.some(p=>String(p).toLowerCase()===String(o.host).toLowerCase())||(S.deletedSeedCustomLineHosts=[...d,String(o.host)])}qe(),gn().catch(()=>{}),e.json({ok:!0})});ae.get("/setup",async(t,e)=>{let n=[];try{n=Ke.readdirSync(Ma).filter(d=>d.endsWith(".tgfsbak")).sort().reverse().slice(0,14)}catch{}let o=(await Kn().catch(()=>hn())).filter(d=>d.custom),i=(d,p)=>`<div class="row"><span>${p}</span><span>${d?"✅ 已配置":"❌ 未配置"}</span></div>`;e.send(Xn("配置",`<div class="topbar"><div class="brand"><img class="logo" src="${Yn}" alt="极速影音中心"><span>极速影音中心<small>离线下载 · 高清播放 · 电视直播</small></span></div><nav class="nav"><a href="/">回首页</a></nav></div><div class="card">
    ${i(!!ee,"Prisma 数据库")}${i(!!be,"电报机器人")}${i(!!at,"第二入口机器人"+(ea?" @"+oe(ea):"")+"（只发地址下载）")}${i(!!pe,"分片存档："+gr())}${i(lo(),"双频道备份："+jn())}${i(Ya(),"地址频道（只收地址）："+Pn())}${i(Ea(),"面板第二层锁："+(Ea()?"已启用（登录后还要输第二层密码）":"未启用（在下面设置）"))}${i(!!ee,"生产账本："+At(process.env.DATABASE_URL||S.databaseUrl||"")+(At(process.env.DATABASE_URL||S.databaseUrl||"")==="aiven"?"（Aiven 已是生产账本，影子同步已停）":"（Aiven 只是影子，未切生产）"))}${i(Jt.health().configured,"Aiven 影子账本："+Jt.health().state+(Jt.health().verifyOk?"，校验通过":""))}${i(!!Me.lastOkAt,"账本备份："+(Me.lastOkAt?"上次 "+Me.lastOkAt.slice(0,16).replace("T"," ")+" UTC":"还没备过（开机后自动备）"))}
    ${da?`<p><small>❌ Prisma 没连上：${oe(da)}</small></p>`:""}
    <form id="f">
      <label><small>${Pe?"管理密码（验证身份）":"设置管理密码（至少4位，记住它）"}</small></label>
      <input type="password" name="adminPassword" required autocomplete="current-password">
      <label><small>${At(process.env.DATABASE_URL||S.databaseUrl||"")==="aiven"?"生产账本连接串（当前 Aiven，留空=不改；切回 Supabase 用下面 Aiven 卡的回滚按钮，别手填长串）":"生产账本连接串（当前 Supabase，留空=不改；⚠️ Aiven 是影子账本，不要填这里，填下面影子卡）"}</small></label>
      <input type="password" name="databaseUrl" placeholder="postgres://…@db.prisma.io:5432/postgres?sslmode=require" autocomplete="off">
      <label><small>机器人 BOT_TOKEN（@BotFather 给的，留空=不改）</small></label>
      <input type="password" name="botToken" placeholder="123456:ABC…" autocomplete="off">
      <label><small>第二入口机器人 BOT_TOKEN（可选，如 @second_bot 在 @BotFather 里的 token；填了它也能私聊发磁力/电驴/迅雷/http 地址和种子排队下载，完成地址回它私聊；分片仍存主机器人频道。注意：每个机器人只能有一个 webhook，保存后它的 webhook 会改绑到这里，原来绑在别处的服务就收不到它的消息了，确认它没在别处用再填。留空=不改，填 clear=解除接入）</small></label>
      <input type="password" name="botToken2" placeholder="123456:ABC… 或 clear" autocomplete="off">
      <label><small>分片存档频道/群 chat id（负数 id，留空=不改；更简单：建频道后把机器人加为管理员，会自动切换，不用填这里）</small></label>
      <input name="storageChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>第二备份频道 chat id（防一个频道被封；留空=不改。更简单：再建一个私密频道把机器人加为管理员，会自动接为备份频道并后台镜像旧分片，不用填这里。两个频道自动删除都要关闭）</small></label>
      <input name="backupChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>地址频道 chat id（只收完成地址、不存分片；留空=不改。更简单：建私密频道起名带「地址」（如 ℡panelbot机器人-地址）、把机器人${tt?" @"+oe(tt):""}（认准这个用户名，别加同名的其他机器人）加为管理员给发消息权限，会自动接通，不用填这里，也不会抢主/备份频道）</small></label>
      <input name="addressChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>🔒 面板第二层密码（更牢固：登录管理密码后，还要输这一层才能看见下载/播放/电视台；分享链接不受影响。设一个和管理密码不一样的，至少4位，记牢。留空=不改，填 clear=清除第二层）</small></label>
      <input type="password" name="panelPassword" placeholder="留空不改 / clear 清除" autocomplete="new-password">
      <label><small>🌐 对外域名（当前 ${oe(xa)}；分享/播放/下载地址都按它现拼，账本只存短码。万一原域名被封，把新域名填这里保存，全站显示自动替换，不用改账本。留空=不改）</small></label>
      <input name="linkHost" placeholder="如 new.example.com（不用写 https://）" autocomplete="off">
      <label><small>🎬 独立影视站地址（入库完成立刻触发它自动匹配海报；如 https://movie-site-xxxx.was.unikraft.app，留空=不改）</small></label>
      <input name="movieSiteUrl" placeholder="https://影视站域名" autocomplete="off">
      <label><small>🎬 影视站即时触发密钥（与影视站 /setup 的 REFRESH_KEY 填同一个；留空=不改）</small></label>
      <input type="password" name="movieRefreshKey" placeholder="留空不改" autocomplete="off">
      <label><small>☁️ cf-http 下载线密钥（Cloudflare Worker 内部接口密钥，与 Worker 的 CF_HTTP_KEY secret 填同一个；机器人/账本密钥不进 Worker。留空=不改）</small></label>
      <input type="password" name="cfHttpKey" placeholder="留空不改" autocomplete="off">
      <button>保存并重启生效</button>
    </form><p id="out"></p>
    <p><small>保存后会自动建表、自动把 webhook 绑到本域名。之后给机器人发文件，它就回分享链接。</small></p></div>
    <div class="card"><div class="sec"><span class="chip">🗄️</span>账本备份（防 Prisma 出事）</div>
    <p><small>每 12 小时自动把账本（文件/分片记录、离线任务、转码档、电视台）和机器人配置加密备份一份，存服务器持久卷并发送到备份频道。Prisma 被删时：新开一个 Prisma 库，把直连串填到上面保存（自动建表），再在这里上传频道里的备份文件恢复，只补缺失、不覆盖现有记录。备份用管理密码加密，<b>管理密码忘了备份解不开</b>，密码要记牢；频道里的备份文件别删。</small></p>
    <p><small id="bkst">${Me.lastOkAt?"上次备份："+oe(Me.lastFile||"")+"（"+oe(Me.lastOkAt.slice(0,16).replace("T"," "))+" UTC）":"还没备份过，开机 2 分钟后会自动备第一份，也可以现在手动备。"}</small></p>
    <form id="bkf">
      <label><small>管理密码（已登录可留空）</small></label>
      <input type="password" name="bkPassword" autocomplete="current-password">
      <button type="button" id="bknow">立即备份一份</button>
      <button type="button" id="bkdl">下载最新备份</button>
      <label><small>恢复（不用上传）：从服务器本地备份恢复，选一份点恢复（默认最新）</small></label>
      <select name="bkLocalFile">${n.map((d,p)=>`<option value="${oe(d)}">${oe(d)}${p===0?"（最新）":""}</option>`).join("")||'<option value="">本地还没有备份</option>'}</select>
      <button type="button" id="bklocal">从服务器本地备份恢复</button>
      <label><small>或恢复：选择备份文件（.tgfsbak，从备份频道下载的那个）</small></label>
      <input type="file" name="bkFile" accept=".tgfsbak">
      <button type="button" id="bkrestore">上传并恢复账本</button>
    </form><p id="bkout"></p></div>
    <div class="card"><div class="sec"><span class="chip">🪞</span>${At(process.env.DATABASE_URL||S.databaseUrl||"")==="aiven"?"Aiven 生产账本（影子同步已停）":"Aiven 影子账本（不切生产）"}</div>
    <p><small>把 Aiven Free PostgreSQL 的 Service URI 填这里（和上面生产连接串分开，千万别填错格）。加密存服务器持久卷、不回显；保存后点“导入/同步快照”，优先用本地最新账本备份导入，不烧 Supabase 流量；校验行数/shareCode/分片后，每 5 分钟只读回放压测。同步时流量数字也一并存进影子账本（就几个数字，不占地方），主控丢了也能补回。连接池固定 3，未来三线+影视总计不超过 12。</small></p>
    <p><small><b>切 Aiven 为生产：</b>先点上面账本备份「立即备份一份」，再点「导入/同步快照并校验」，校验通过且计数与生产一致才能切（不一致会拒绝并报数，不硬切）。切后主控生产账本=Aiven，Supabase 保留只读回滚（旧串加密存本机，可一键切回）；<b>但各下载线和影视站还要逐个换成同一条 Aiven 连接串，否则会和主控分叉。</b>切换需在本卡填管理密码并二次确认，保存后自动重启生效，不用手填长串。</small></p>
    <form id="shf"><label><small>管理密码（保存/同步已登录可留空；切Aiven为生产/切回Supabase必须填）</small></label><input type="password" name="shPassword" autocomplete="current-password">
    <label><small>Aiven 影子连接串（留空=不改；填 clear=清除影子配置）</small></label><input type="password" name="shadowDatabaseUrl" placeholder="postgres://…aivencloud.com…?sslmode=require" autocomplete="off">
    <button type="button" id="shsave">保存影子连接串</button><button type="button" id="shimport">导入/同步快照并校验</button><button type="button" id="shcheck">立即只读回放检查</button>${At(process.env.DATABASE_URL||S.databaseUrl||"")==="aiven"?"":'<button type="button" id="shpromote">切Aiven为生产账本</button>'}${S.prevDatabaseUrlEnc?'<button type="button" id="shrollback">切回Supabase（回滚）</button>':""}</form><p id="shout"></p></div>
    <div class="card"><div class="sec"><span class="chip">🌐</span>自定义外部线路</div>
    <p><small>把外部节点（比如 VPN 服务器上跑的反代）的域名加进来，保存后分享页和电视台的线路列表里就能切换，延迟真实实测。外部节点要先做好 HTTP 反代转发到源站 https://${xa}（保留 Range 和路径，/ping、/p/、/tv/proxy 都要能通）；只有 VPN 没有反代是接不进来的。</small></p>
    <div id="clines">${o.map(d=>`<div class="row"><div>${kr(d.cc)}<b>${oe(d.name)}</b> <small>${oe(d.country)}${d.city?" · "+oe(d.city):""}${d.ip?" · "+oe(d.ip):""}</small><br><small>https://${oe(d.host)}${d.note?" · "+oe(d.note):""}</small></div><button type="button" data-delline="${oe(d.id)}" data-linename="${oe(d.name)}">删除</button></div>`).join("")||"<p><small>还没有自定义线路，在下面添加。</small></p>"}</div>
    <form id="lf">
      <label><small>线路名称（如：香港VPN、日本节点）</small></label>
      <input name="lineName" placeholder="香港VPN" maxlength="20" required>
      <label><small>反代域名（如 line.example.com，要 https 能打开）</small></label>
      <input name="lineHost" placeholder="line.example.com" required autocomplete="off">
      <label><small>管理密码（已登录可留空）</small></label>
      <input type="password" name="linePassword" autocomplete="current-password">
      <button>添加线路</button>
    </form><p id="lout"></p></div>
    <script>

    const shShow=sh=>{const pr=sh.progress||{};shout.textContent=(sh.state==='verified'?'✅':sh.state==='error'||sh.state==='verify-failed'?'❌':'⏳')
      +' 影子账本 '+sh.state+(pr.totalRows?('，进度 '+(pr.doneRows||0)+'/'+pr.totalRows+(pr.table?'（'+pr.table+'）':'')):'')
      +'，校验 '+(sh.verifyOk?'通过':'未通过/未导入')+'，文件 '+((sh.counts&&sh.counts.FileShare)??'-')+' 条，任务 '+((sh.counts&&sh.counts.offline_tasks)??'-')+' 条'
      +(sh.importElapsedS!=null?'，耗时 '+sh.importElapsedS+' 秒':'')+(sh.lastError?'；原因：'+sh.lastError:'');};
    const shCall=async action=>{shout.textContent='影子账本处理中…别重复点';
      try{
        const r=await fetch('/api/shadow-ledger',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,adminPassword:document.querySelector('[name=shPassword]').value,shadowDatabaseUrl:document.querySelector('[name=shadowDatabaseUrl]').value})});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        if(!j.ok){shout.textContent='❌ 影子账本失败（HTTP '+r.status+'）：'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim().slice(0,200)||'服务器没返回原因');return;}
        shShow(j.shadow);
        if(action==='import'){for(let i=0;i<200&&j.shadow.state==='syncing';i++){await new Promise(r2=>setTimeout(r2,3000));
          const r3=await fetch('/api/shadow-ledger',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'status',adminPassword:document.querySelector('[name=shPassword]').value})});
          j=await r3.json().catch(()=>j);if(j.shadow)shShow(j.shadow);}}
      }catch(e){shout.textContent='❌ 影子账本请求中断：'+e.message+'。后台可能还在跑，刷新页面看影子状态，别重复点导入。';}};
    shsave.onclick=()=>shCall('save');shimport.onclick=()=>shCall('import');shcheck.onclick=()=>shCall('check');
    const shSwitch=async(action,label)=>{
      const pw=document.querySelector('[name=shPassword]').value||prompt('输入管理密码（切换账本需要）')||'';
      if(!pw){shout.textContent='❌ 没填管理密码，已取消切换';return;}
      if(!confirm(label+'？切后主控生产账本随之切换并自动重启生效。各下载线和影视站还要逐个换同一条连接串，否则分叉。'))return;
      if(!confirm('再次确认：'+label+'？影子计数与生产不一致会被拒绝，不会硬切。'))return;
      shout.textContent=label+'处理中…别重复点';
      try{
        const r=await fetch('/api/shadow-ledger',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,adminPassword:pw})});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        shout.textContent=j.ok?('✅ '+j.msg):('❌ '+label+'失败（HTTP '+r.status+'）：'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim().slice(0,300)||'服务器没返回原因'));
      }catch(e){shout.textContent='❌ 请求中断：'+e.message+'。可能已保存并在重启，稍等刷新页面看生产账本是哪家，别重复点。';}};
    const shp=document.getElementById('shpromote');if(shp)shp.onclick=()=>shSwitch('promote','切Aiven为生产账本');
    const shr=document.getElementById('shrollback');if(shr)shr.onclick=()=>shSwitch('rollback','切回Supabase');
    const bkPw=()=>document.querySelector('[name=bkPassword]').value;
    bknow.onclick=async()=>{bkout.textContent='备份中…（导出账本+双频道发送，可能要几十秒，别重复点）';
      try{
        const r=await fetch('/api/backup-now',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({adminPassword:bkPw()})});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        const ch=j.channels||{};
        const chText='主频道'+(ch.primary?'✅':'❌'+(ch.errors&&ch.errors.primary?'（'+ch.errors.primary+'）':''))+' 备份频道'+(ch.backup?'✅':'❌'+(ch.errors&&ch.errors.backup?'（'+ch.errors.backup+'）':''));
        bkout.textContent=j.ok?('✅ 已备份 '+j.file+'，文件记录 '+(j.counts&&j.counts.FileShare)+' 条，'+chText)
          :('❌ 备份失败（HTTP '+r.status+'）：'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim().slice(0,200)||'服务器没返回原因')+'。刷新页面看上次备份时间，刚更新过就是已备好、只是响应没回来。');
      }catch(e){bkout.textContent='❌ 备份请求中断：'+e.message+'。刷新页面看上次备份时间，刚更新过就是已备好；没更新再点一次。';}};
    bkdl.onclick=async()=>{bkout.textContent='下载中…';
      const r=await fetch('/api/backup-download',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({adminPassword:bkPw()})});
      if(!r.ok){const j=await r.json().catch(()=>({}));bkout.textContent='❌ '+(j.error||'下载失败');return;}
      const blob=await r.blob();const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);a.download=(r.headers.get('content-disposition')||'').split('filename=')[1]||'ledger-backup.tgfsbak';
      a.click();URL.revokeObjectURL(a.href);bkout.textContent='✅ 已下载，存好这个文件。';};
    bklocal.onclick=async()=>{const f=document.querySelector('[name=bkLocalFile]').value;
      if(!confirm('确定从服务器本地备份'+(f?' '+f:'')+'恢复账本吗？只补缺失记录和流量，不覆盖现有数据。'))return;
      bkout.textContent='恢复中…（批量补回，可能要等几十秒，别重复点）';
      try{
        const r=await fetch('/api/backup-restore-local',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({adminPassw