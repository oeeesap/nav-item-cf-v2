996\u6E90\u65F6\u53EA\u540C\u6B65 UI\uFF0C\u4E0D\u518D\u91CD\u8F7D\u4E00\u904D\uFF1B
      // \u8BB0\u4F4F\u7684\u662F\u65E7\u672C\u673A/\u5DF2\u5254\u9664\u7EBF\u8DEF\u65F6\u6539\u9009\u7B2C\u4E00\u6761\u5916\u90E8\u7EBF\uFF0C\u7EDD\u4E0D\u56DE\u9000\u672C\u673A\u64AD\u653E
      if(saved&&apply(saved,window.__initialLine!==saved)){}
      else{const first=bar.querySelector('[data-line]:not([disabled])');
        if(first)apply(first.dataset.line,window.__initialLine!==first.dataset.line);
        else syncExt();}
      bar.addEventListener('click',e=>{const b=e.target.closest('.qbtn');if(!b)return;
        if(b.dataset.hostBan){showHostBan();return;}
        if(!b.disabled)apply(b.dataset.line,true);});
    })();
    // \u5206\u8FA8\u7387\u5207\u6362\uFF1A\u4FDD\u6301\u64AD\u653E\u8FDB\u5EA6\u548C\u64AD\u653E\u72B6\u6001\uFF1B\u672A\u751F\u6210\u597D\u7684\u6863\u4F4D\u8F6E\u8BE2\u72B6\u6001\uFF0C\u597D\u4E86\u81EA\u52A8\u53EF\u70B9
    const player=document.getElementById('player'),qbar=document.getElementById('qbar');
    if(player&&qbar){
      const code=${JSON.stringify(n.shortCode)};
      let curQ='';
      const qName=q=>q==='1080'?'\u517C\u5BB9\u6863':q?q+'p':'\u539F\u753B';
      const mark=q=>{curQ=q;
        qbar.querySelectorAll('.qbtn').forEach(b=>{
          const on=b.dataset.q===q;
          b.classList.toggle('on',on);
          b.setAttribute('aria-pressed',on?'true':'false');
          const base=b.dataset.q?b.textContent.replace(/^\u2713 /,''):qName('');
          if(!b.disabled||!b.dataset.q)b.textContent=(on?'\u2713 ':'')+(b.dataset.q?qName(b.dataset.q):base);
        });
        const qn=document.getElementById('qnow');
        if(qn)qn.textContent='\u5F53\u524D\uFF1A'+qName(q);};
      mark('');
      qbar.addEventListener('click',e=>{
        const b=e.target.closest('.qbtn');if(!b||b.disabled)return;
        if(!window.__lineBase){if(window.__showHostBan)window.__showHostBan();return;}
        const q=b.dataset.q,curT=player.currentTime||0,t=curT>1?curT:(window.__lastPlayTime||0),wasPlaying=!player.paused||window.__intendPlaying;
        if(q===curQ&&player.src)return; // \u540C\u6863\u4F4D\u4E0D\u91CD\u8F7D
        window.__curQ=q;mark(q);
        if(window.__syncExtPlayers)window.__syncExtPlayers();
        const qn=document.getElementById('qnow');
        if(qn)qn.textContent='\u6B63\u5728\u5207\u6362\uFF1A'+qName(q)+'\u2026';
        b.classList.add('switching');
        document.body.classList.remove('ui-hidden');
        let done=false;
        const finish=()=>{if(done)return;done=true;b.classList.remove('switching');
          if(qn)qn.textContent='\u5F53\u524D\uFF1A'+qName(q);
          try{if(Math.abs(player.currentTime-t)>1)player.currentTime=t;}catch{}
          if(wasPlaying)player.play().catch(()=>{});};
        player.addEventListener('loadedmetadata',finish,{once:true});
        player.addEventListener('canplay',finish,{once:true});
        setTimeout(finish,6000);
        player.src=window.__lineBase+'/p/'+code+'?via='+encodeURIComponent(window.__lineId||'')+(q?'&q='+q:'')+(t>0.5?'#t='+t.toFixed(3):'');
        player.load();
        if(wasPlaying)player.play().catch(()=>{});
      });
      const label=v=>{const n=v.quality===1080?'\u517C\u5BB9\u6863':v.quality+'p';
        return v.status==='done'?n
        :v.status==='skipped'?(v.quality===1080?'\u517C\u5BB9\u6863\uFF08\u539F\u753B\u5DF2\u517C\u5BB9\uFF09':n+'\uFF08\u539F\u753B\u66F4\u4F4E\uFF09')
        :v.status==='running'?n+' \u751F\u6210\u4E2D '+(v.progress||0)+'%'
        :v.status==='failed'?n+'\uFF08\u672A\u751F\u6210\uFF09':n+'\uFF08\u672A\u751F\u6210\uFF09';};
      const poll=async()=>{
        try{
          const r=await fetch('/api/variants/'+code);const j=await r.json();
          if(!j.ok)return;
          let pending=false;
          for(const v of j.variants){
            const b=qbar.querySelector('[data-q="'+v.quality+'"]');if(!b)continue;
            b.textContent=(String(v.quality)===curQ?'\u2713 ':'')+label(v);b.disabled=v.status!=='done';
            if(v.status==='running')pending=true; // \u8F6C\u7801\u6682\u505C\u65F6\u6392\u961F\u6863\u4E0D\u4F1A\u751F\u6210\uFF0C\u4E0D\u518D\u8F6E\u8BE2\u6253\u6270\u4E3B\u63A7
          }
          const cv=j.variants.find(v=>v.quality===1080);
          if(cv&&cv.status==='done'&&window.__origStuck&&!curQ){
            const cb=qbar.querySelector('[data-q="1080"]');
            if(cb&&!cb.disabled){const qn=document.getElementById('qnow');
              if(qn)qn.textContent='\u517C\u5BB9\u6863\u5DF2\u751F\u6210\u597D\uFF0C\u81EA\u52A8\u5207\u6362\u64AD\u653E';cb.click();return;}
          }
          if(pending)setTimeout(poll,10000);
        }catch{setTimeout(poll,15000);}
      };
      setTimeout(poll,8000); // \u517C\u5BB9\u6863\u751F\u6210\u597D\u4E14\u539F\u753B\u5361\u4F4F\u65F6\u8981\u80FD\u81EA\u52A8\u5207\uFF0C\u4E0D\u53EA\u66F4\u65B0\u6309\u94AE
      // \u89E3\u7801\u5931\u8D25\u81EA\u52A8\u5207\u517C\u5BB9\u6863\uFF1A\u539F\u753B\u7F16\u7801\u624B\u673A\u89E3\u4E0D\u4E86\u65F6\uFF0C\u4E0D\u7528\u7528\u6237\u81EA\u5DF1\u627E\u6309\u94AE
      let autoCompatTried=false;
      player.addEventListener('error',()=>{
        const err=player.error;if(!err||autoCompatTried||curQ)return;
        if(err.code!==3&&err.code!==4)return; // 3=\u89E3\u7801\u9519\u8BEF 4=\u683C\u5F0F\u4E0D\u652F\u6301
        autoCompatTried=true;window.__origStuck=true;
        const cb=qbar.querySelector('[data-q="1080"]');
        const qn=document.getElementById('qnow');
        if(cb&&!cb.disabled){if(qn)qn.textContent='\u539F\u753B\u89E3\u7801\u4E0D\u652F\u6301\uFF0C\u5DF2\u81EA\u52A8\u5207\u517C\u5BB9\u6863';cb.click();}
        else if(qn)qn.textContent='\u539F\u753B\u89E3\u7801\u4E0D\u652F\u6301\uFF0C\u517C\u5BB9\u6863\u751F\u6210\u4E2D\uFF0C\u597D\u4E86\u70B9\u517C\u5BB9\u6863';
      });
      // Edge \u663E\u793A 0:00/0:00\u3001Firefox file is corrupt \u6709\u65F6\u4E0D\u53D1 error \u4E8B\u4EF6\uFF1A
      // 10 \u79D2\u8FD8\u6CA1\u62FF\u5230\u65F6\u957F/\u53EF\u64AD\uFF0C\u5C31\u5224\u539F\u753B\u5361\u4F4F\uFF0C\u6709\u517C\u5BB9\u6863\u81EA\u52A8\u5207\u3001\u6CA1\u597D\u7B49\u8F6E\u8BE2\u5207\u3002
      setTimeout(()=>{
        if(curQ||player.ended)return;
        const ok=isFinite(player.duration)&&player.duration>0&&player.readyState>=1;
        if(ok)return;
        window.__origStuck=true;
        const cb=qbar.querySelector('[data-q="1080"]');
        const qn=document.getElementById('qnow');
        if(cb&&!cb.disabled){if(qn)qn.textContent='\u539F\u753B\u5728\u6B64\u6D4F\u89C8\u5668\u64AD\u4E0D\u4E86\uFF0C\u5DF2\u81EA\u52A8\u5207\u517C\u5BB9\u6863';cb.click();}
        else if(qn)qn.textContent='\u539F\u753B\u5728\u6B64\u6D4F\u89C8\u5668\u64AD\u4E0D\u4E86\uFF0C\u517C\u5BB9\u6863\u751F\u6210\u4E2D\uFF0C\u597D\u4E86\u81EA\u52A8\u5207\u6362';
      },10000);
      // \u97F3\u753B\u540C\u6B65\u5FAE\u8C03\uFF1A\u539F\u6587\u4EF6\u65F6\u95F4\u6233\u6B63\u5E38\u65F6\u4E0D\u7528\u52A8\uFF1B\u624B\u673A\u89E3\u7801\u6F02\u79FB/\u6E90\u7247\u56FA\u5B9A\u504F\u79FB\u65F6\uFF0C
      // \u542F\u7528\u72EC\u7ACB\u97F3\u8F68\uFF08\u540C\u5730\u5740\uFF09\u6309\u504F\u79FB\u64AD\u653E\uFF0C\u89C6\u9891\u9759\u97F3\uFF0C\u6F02\u79FB\u8D85 0.35s \u81EA\u52A8\u6821\u6B63\u3002
      // \u6B63\u504F\u79FB=\u58F0\u97F3\u5EF6\u540E\uFF0C\u8D1F\u504F\u79FB=\u58F0\u97F3\u63D0\u524D\uFF1B\u6309\u6587\u4EF6\u8BB0\u4F4F\uFF0C\u4E0B\u6B21\u6253\u5F00\u81EA\u52A8\u751F\u6548\u3002
      const syncbar=document.getElementById('syncbar'),syncnow=document.getElementById('syncnow');
      let syncOff=parseFloat(localStorage.getItem('avsync:'+code)||'0')||0;
      let syncAudio=null;
      let syncOn=false;
      const syncLabel=()=>{if(syncnow)syncnow.textContent='\u97F3\u753B\u540C\u6B65\uFF1A'+(syncOff>0?'+':'')+syncOff.toFixed(1)+'s'+(syncOff?(syncOn?'\uFF08\u5DF2\u5FAE\u8C03\uFF09':'\uFF08\u70B9\u63D0\u524D/\u5EF6\u540E\u751F\u6548\uFF09'):'\uFF08\u539F\u751F\uFF09');};
      // \u67D4\u548C\u6821\u6B63\uFF1A\u5C0F\u6F02\u79FB\u53EA\u5FAE\u8C03\u97F3\u8F68\u901F\u5EA6\uFF08\xB12%\uFF0C\u542C\u4E0D\u51FA\uFF09\u6162\u6162\u8FFD\u56DE\uFF0C\u4E0D\u8DF3\u8FDB\u5EA6\uFF1B
      // \u5927\u6F02\u79FB\u624D seek\u3002\u65E7\u7248\u6BCF2\u79D2\u8D850.35s\u5C31\u786C\u8DF3\uFF0C\u542C\u611F\u5C31\u662F\u58F0\u97F3\u4E00\u987F\u4E00\u987F/\u5FFD\u5927\u5FFD\u5C0F\u3002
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
        if(window.__gainConnect)window.__gainConnect(syncAudio); // \u72EC\u7ACB\u97F3\u8F68\u4E5F\u8D70\u97F3\u91CF\u589E\u76CA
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
      syncLabel(); // \u8BB0\u4F4F\u7684\u504F\u79FB\u4E0D\u81EA\u52A8\u542F\u7528\u72EC\u7ACB\u97F3\u8F68\uFF1A\u9ED8\u8BA4\u539F\u751F\u97F3\u753B\u4E00\u4F53\uFF0C\u70B9\u63D0\u524D/\u5EF6\u540E\u624D\u542F\u7528
      // \u5207\u5206\u8FA8\u7387\u65F6\u72EC\u7ACB\u97F3\u8F68\u8DDF\u7740\u6362\u6E90
      qbar.addEventListener('click',()=>{if(syncAudio)setTimeout(()=>{syncAudio.src=player.src;syncAudio.load();},50);});
      const linebarEl=document.getElementById('linebar');
      if(linebarEl)linebarEl.addEventListener('click',()=>{if(syncAudio)setTimeout(()=>{syncAudio.src=player.src;syncAudio.load();},50);});
      // YouTube \u5F0F\u7F13\u51B2/\u5361\u987F\u81EA\u6062\u590D\uFF1A\u6D4F\u89C8\u5668\u7528 Range \u5206\u6BB5\u9884\u53D6\uFF08\u7B49\u6548 MSE \u5206\u6BB5\u62C9\u53D6\uFF0C
      // \u4F46\u97F3\u89C6\u9891\u540C\u8F68\u539F\u751F\u89E3\u7801\uFF0CiOS \u4E5F\u80FD\u64AD\uFF09\uFF1B\u663E\u793A\u5DF2\u7F13\u51B2\u79D2\u6570\uFF0C\u5361\u4F4F\u8D85 6 \u79D2\u81EA\u52A8
      // \u540C\u5730\u5740\u540C\u8FDB\u5EA6\u91CD\u8FDE\u4E00\u6B21\uFF08\u6700\u591A 3 \u6B21\uFF09\uFF0C\u4E0D\u964D\u6E05\u6670\u5EA6\u3001\u4E0D\u5207\u7EBF\u8DEF\u3002
      const bufnow=document.getElementById('bufnow');
      const bufLabel=()=>{if(!bufnow)return;let ahead=0;
        try{for(let i=0;i<player.buffered.length;i++){
          if(player.buffered.start(i)<=player.currentTime+0.5&&player.buffered.end(i)>player.currentTime)
            ahead=Math.max(ahead,player.buffered.end(i)-player.currentTime);}}catch{}
        bufnow.textContent='\u7F13\u51B2 '+ahead.toFixed(0)+'s';};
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
          if(qn)qn.textContent='\u7F13\u51B2\u5361\u4F4F\uFF0C\u6B63\u5728\u91CD\u8FDE\uFF08\u7B2C '+stallRetries+' \u6B21\uFF09\u2026';
          player.src=src;player.load();
          player.addEventListener('loadedmetadata',function h(){player.removeEventListener('loadedmetadata',h);
            try{player.currentTime=t;}catch{}player.play().catch(()=>{});});
        },6000);
      });
      player.addEventListener('playing',()=>{if(stallTimer){clearTimeout(stallTimer);stallTimer=null;}bufLabel();});
    }</script>`))});ne.get(__d("X0cOoYN4NUgVCwq6zXI6TxM="),(t,e)=>{let n=ka.sample();e.json({ok:!0,caps:n.caps,lineStatus:n.lineStatus,since:n.since})});ne.get(__d("X0cOoYNiPVQZRxC83ztmRR9CGw=="),async(t,e)=>{let n=await Lt.byCode(t.params.code).catch(()=>null);if(!n)return e.status(404).json({ok:!1,error:"not found"});Qs&&Ln.enqueueShare(n,{priority:!0}).catch(()=>{});let o=await Ln.variantsFor(n).catch(()=>[]);e.json({ok:!0,transcodeNote:Qs?"":"\u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF0C\u517C\u5BB9\u6863/720p/480p \u6392\u961F\u7B49\u5F85\uFF08\u539F\u753B\u7167\u5E38\u64AD\uFF09",variants:o.map(i=>({quality:i.quality,status:i.status,progress:i.progress||0,size:i.size!=null?String(i.size):null,error:i.error||""}))})});var Hs=new Map;async function Jp(t){let e=Hs.get(t);if(e&&e.exp>Date.now())return e.row;let n=await Lt.byCode(t).catch(()=>null);return n&&(Hs.set(t,{row:n,exp:Date.now()+6e4}),Hs.size>500&&Hs.clear()),n}var qs=new Map;async function Qp(t,e){let n=Number(e.query.q||0);if(!n)return null;if(!Ln.QUALITIES.includes(n))return{error:"\u4E0D\u652F\u6301\u7684\u5206\u8FA8\u7387\u6863\u4F4D"};let o=`${t.shortCode}:${n}`,i=qs.get(o);if(i&&i.exp>Date.now())return i.vs;let d=await Ln.getVariant(t.shortCode,n).catch(()=>null);if(!d||d.status!=="done")return{error:d?.status==="skipped"?n===1080?"\u539F\u753B\u5DF2\u517C\u5BB9\uFF0C\u4E0D\u7528\u517C\u5BB9\u6863":`\u539F\u753B\u5206\u8FA8\u7387\u66F4\u4F4E\uFF0C\u6CA1\u6709 ${n}p \u6863`:`${n===1080?"\u517C\u5BB9\u6863":n+"p"} \u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF0C\u6392\u961F\u7B49\u5F85\u4E2D\uFF0C\u5148\u770B\u539F\u753B`};let p=null;try{p=JSON.parse(d.chunksJson||"null")}catch{}if(!Array.isArray(p)||!p.length)return{error:`${n}p \u8BB0\u5F55\u4E0D\u5B8C\u6574`};let m={chunks:p,size:d.size,quality:n,fileName:String(t.fileName||"video").replace(/\.[a-z0-9]+$/i,"")+(n===1080?"_\u517C\u5BB9\u6863.mp4":`_${n}p.mp4`)};return qs.set(o,{vs:m,exp:Date.now()+6e4}),qs.size>500&&qs.clear(),m}ne.get("/d/:code",async(t,e)=>{let n=await Lt.byCode(t.params.code).catch(()=>null);if(!n)return e.status(404).send("not found");if(!Ne)return e.status(500).send("BOT_TOKEN not configured");let o=await Qp(n,t);if(o?.error)return e.status(404).send(o.error);let i=o?.chunks||ao(n)||[{fileId:n.telegramFileId,chatId:n.chatId,messageId:n.messageId}],d=await no(i[0].fileId,i[0].chatId??n.chatId,i[0].messageId??n.messageId,i[0].backup).catch(()=>null);if(!d)return e.status(502).send("\u6587\u4EF6\u53D6\u56DE\u5931\u8D25\uFF08\u673A\u5668\u4EBA\u76F4\u53D1\u8D85\u8FC7 20MB \u7684\u6587\u4EF6\u7535\u62A5\u4E0D\u8BA9 bot \u4E0B\u8F7D\uFF0C\u8BF7\u6539\u7528\u7F51\u9875\u5206\u7247\u4E0A\u4F20\uFF1B\u6216\u539F\u6587\u4EF6\u5DF2\u5220\u9664\uFF09");await Lt.incDownloads(n.shortCode),e.setHeader("Content-Type",o?"video/mp4":n.mimeType||"application/octet-stream"),e.setHeader("Content-Disposition",`attachment; filename*=UTF-8''${encodeURIComponent(Tr(o?.fileName||n.fileName))}`);let p=o?.size??n.sizeBytes;p!=null&&e.setHeader("Content-Length",String(p));try{for(let m=0;m<i.length;m++){let g=m===0?d:await no(i[m].fileId,i[m].chatId??n.chatId,i[m].messageId,i[m].backup).catch(()=>null);if(!g)throw new Error("chunk "+(m+1)+" fetch failed");let w=g.body.getReader();for(;;){let{done:b,value:A}=await w.read();if(b)break;e.write(Buffer.from(A))}}e.end()}catch(m){console.error("download error:",m.message),e.end()}});ne.all("/p/:code",async(t,e)=>{if(t.method!=="GET"&&t.method!=="HEAD")return e.status(405).send("method not allowed");let n=await Jp(t.params.code);if(!n||n.expiresAt&&new Date(n.expiresAt)<new Date)return e.status(404).send("not found");if(!Ne)return e.status(500).send("BOT_TOKEN not configured");let o=await Qp(n,t);if(o?.error)return e.status(404).send(o.error);let i=o?.chunks||ao(n)||[{fileId:n.telegramFileId,chatId:n.chatId,messageId:n.messageId}],d=o?.size??(n.sizeBytes!=null?Number(n.sizeBytes):null),p=Vm(i,d||0,Wn),m=d??p.reduce((T,C)=>T+C,0);e.setHeader("Content-Type",o?"video/mp4":Xm(n.fileName,n.mimeType)),e.setHeader("Content-Disposition",`inline; filename*=UTF-8''${encodeURIComponent(Tr(o?.fileName||n.fileName))}`),e.setHeader("Accept-Ranges","bytes"),e.setHeader("Access-Control-Allow-Origin","*"),e.setHeader("Timing-Allow-Origin","*"),e.setHeader("Access-Control-Expose-Headers","Content-Length, Content-Range, Accept-Ranges"),e.setHeader("X-Accel-Buffering","no"),e.setHeader("Cache-Control",o?"public, max-age=3600":"public, max-age=86400, immutable");let g=`"${n.shortCode}-${o?.quality||"orig"}-${m}"`;if(e.setHeader("ETag",g),!t.headers.range&&t.headers["if-none-match"]===g)return e.status(304).end();try{e.socket?.setNoDelay(!0)}catch{}if(!m){if(t.method==="HEAD")return e.end();try{for(let T of i){let C=await no(T.fileId,T.chatId??n.chatId,T.messageId,T.backup).catch(()=>null);if(!C)throw new Error("chunk fetch failed");let R=C.body.getReader();for(;;){let{done:J,value:Q}=await R.read();if(J)break;e.write(Buffer.from(Q))||await new Promise(j=>e.once("drain",j))}}e.end()}catch(T){console.error("play error:",T.message),e.end()}return}let w=Gm(t.headers.range,m)||(t.method==="GET"&&m>mp?{start:0,end:mp-1}:null);if(w==="invalid")return e.setHeader("Content-Range",`bytes */${m}`),e.status(416).send("range not satisfiable");let{start:b,end:A}=w||{start:0,end:m-1};if(w&&(e.status(206),e.setHeader("Content-Range",`bytes ${b}-${A}/${m}`)),e.setHeader("Content-Length",String(A-b+1)),t.method==="HEAD")return e.end();try{e.flushHeaders()}catch{}let B=new AbortController;e.on("close",()=>{e.writableEnded||B.abort()});try{let T=Ym(p,b,A),C=O=>({start:O.offset,end:O.offset+O.length-1}),R=O=>{let D=i[O.index];return no(D.fileId,D.chatId??n.chatId,D.messageId??n.messageId,D.backup,C(O),B.signal).catch(()=>null)},J=async O=>{let D=await R(O);if(!D)throw new Error("chunk "+(O.index+1)+" fetch failed");let he=Buffer.from(await D.arrayBuffer()),X=D._rangeHonored?he.subarray(0,O.length):he.subarray(O.offset,O.offset+O.length);if(X.length<O.length)throw new Error("chunk "+(O.index+1)+" short read");return X},Q=async O=>{if(e.destroyed)throw new Error("client gone");for(let D=0;D<O.length;D+=256*1024){if(e.destroyed)throw new Error("client gone");e.write(O.subarray(D,D+256*1024))||await new Promise(he=>e.once("drain",he))}},j=2,z=new Map,ee=O=>{if(O<T.length&&!z.has(O)){let D=J(T[O]);D.catch(()=>{}),z.set(O,D)}},Le=O=>{for(let D=O+1;D<=Math.min(O+j,T.length-1);D++)ee(D)};for(let O=0;O<T.length;O++){if(e.destroyed)return;if(O>0&&Le(O),z.has(O)){let D=await z.get(O);z.delete(O),await Q(D)}else{let D=T[O],he=await R(D);if(!he)throw new Error("chunk "+(D.index+1)+" fetch failed");let X=!0;if(await Jm(he.body.getReader(),he._rangeHonored?0:D.offset,D.length,async q=>{await Q(q),X&&(X=!1,Le(O))})<D.length)throw new Error("chunk "+(D.index+1)+" short read")}}e.end()}catch(T){B.signal.aborted||console.error("play error:",T.message);try{e.end()}catch{}}});ne.get(__d("X0cOoYNyNUoVVQ=="),rt,async(t,e)=>{let n=await Lt.list(200).catch(()=>[]);e.json(n.map(o=>({code:o.shortCode,name:o.fileName,size:o.sizeBytes?.toString()??null,downloads:o.downloads,url:Mt(o.shortCode,t),createdAt:o.createdAt,downloadWorker:o.downloadWorker||null})))});ne.delete(__d("X0cOoYNyNUoVVVHyz3s4Qw=="),async(t,e)=>{if(!Nn(t))return e.status(401).json({error:"\u9700\u8981\u7BA1\u7406\u5BC6\u7801"});let n=await Lt.remove(t.params.code);e.json({ok:!!n})});ne.all(__d("X1YXpss="),(t,e)=>{if(e.setHeader("Access-Control-Allow-Origin","*"),e.setHeader("Access-Control-Allow-Methods","GET, HEAD, OPTIONS"),e.setHeader("Access-Control-Allow-Headers","*"),e.setHeader("Timing-Allow-Origin","*"),e.setHeader("Cache-Control","no-store"),t.method==="OPTIONS")return e.status(204).end();e.json({ok:!0,t:Date.now()})});ne.post(__d("X0cOoYNwM1EeShGpyDkwTx5D"),rt,(t,e)=>{let n=String(t.body?.id||"local");if(n!=="local"&&n!=="was"&&!oc().some(o=>o.id===n))return e.status(400).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u4E0D\u5B58\u5728"});S.downloadLineId=n==="was"?"local":n;try{je()}catch{}Jn().catch(()=>{}),e.json({ok:!0,id:S.downloadLineId,name:qt()?qt().name:"\u534E\u76DB\u987F\uFF08\u672C\u673A\u76F4\u8FDE\uFF09"})});ne.all("/dl-fetch",async(t,e)=>{try{let n=Buffer.from(String(t.query.u||""),"base64url").toString("utf8"),o=Number(t.query.exp||0),i=String(t.query.sig||"")===sc(n,o)||!!dn&&String(t.query.sig||"")===ii(n,o);if(!n||!o||o<Date.now()||!i)return e.status(403).send("\u94FE\u63A5\u7B7E\u540D\u65E0\u6548\u6216\u5DF2\u8FC7\u671F");let d=new URL(n);if(!/^https?:$/.test(d.protocol))return e.status(400).send("\u53EA\u652F\u6301 http/https \u76F4\u94FE");let p=d.hostname.toLowerCase();if(p==="localhost"||p.endsWith(".local")||p.endsWith(".internal")||/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(p)||/^172\.(1[6-9]|2\d|3[01])\./.test(p))return e.status(400).send("\u4E0D\u80FD\u53D6\u5185\u7F51\u5730\u5740");let m={"User-Agent":"Mozilla/5.0"};t.headers.range&&(m.Range=t.headers.range),t.headers["if-range"]&&(m["If-Range"]=t.headers["if-range"]);let g=await fetch(n,{method:t.method==="HEAD"?"HEAD":"GET",headers:m,redirect:"follow"});for(let b of["content-type","content-length","content-range","accept-ranges","content-disposition","etag","last-modified"]){let A=g.headers.get(b);A&&e.setHeader(b,A)}if(e.status(g.status),t.method==="HEAD"||!g.body)return e.end();let w=g.body.getReader();for(t.on("close",()=>w.cancel().catch(()=>{}));;){let{done:b,value:A}=await w.read();if(b)break;e.write(Buffer.from(A))||await new Promise(B=>e.once("drain",B))}e.end()}catch(n){e.headersSent?e.end():e.status(502).send("\u53D6\u6E90\u5931\u8D25\uFF1A"+n.message)}});function fi(t){let e=String(process.env.CF_HTTP_KEY||S.cfHttpKey||""),n=String(t.headers["x-cf-http-key"]||"");if(!e||n.length!==e.length)return!1;try{return It.timingSafeEqual(Buffer.from(n),Buffer.from(e))}catch{return!1}}ne.post(__d("X0cOoYN3OgsYUgq4g3cwRxlL"),async(t,e)=>{if(!fi(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{e.json(await He.cfClaim())}catch(n){e.status(500).json({error:n.message})}});ne.post(__d("X0cOoYN3OgsYUgq4g3c0Ux5N"),ei.raw({type:"*/*",limit:"5mb"}),async(t,e)=>{if(!fi(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let n=await He.cfChunk(String(t.headers["x-task-id"]||""),Number(t.headers["x-offset"]),Buffer.isBuffer(t.body)?t.body:Buffer.alloc(0),{totalSize:Number(t.headers["x-total-size"])||null,name:t.headers["x-file-name"]?decodeURIComponent(String(t.headers["x-file-name"])):"",speedKbs:Number(t.headers["x-speed-kbs"])||0,contentType:String(t.headers["x-source-content-type"]||"")});e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ne.post(__d("X0cOoYN3OgsYUgq4g3I1SBlVFg=="),async(t,e)=>{if(!fi(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let n=await He.cfFinish(String(t.body?.taskId||""),{totalSize:Number(t.body?.totalSize)||null,name:String(t.body?.name||"")});e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ne.post(__d("X0cOoYN3OgsYUgq4g3I9Txw="),async(t,e)=>{if(!fi(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let n=await He.cfFail(String(t.body?.taskId||""),String(t.body?.error||""));e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ne.post(__d("X0cOoYNwM1EeShGpyDkrSQJNG7o="),(t,e)=>{if(!Nn(t)||!Zn(t))return e.status(401).json({error:"\u5148\u767B\u5F55"});let n=String(t.body?.route||"auto");if(!["auto","was","vps-us","idx","idx-tw","idx-fr","cf-http","vps-film","uk-test"].includes(n))return e.status(400).json({error:"\u4E0B\u8F7D\u673A\u5668\u4E0D\u5BF9"});S.downloadWorkerRoute=n;try{je()}catch{}Jn().catch(()=>{}),e.json({ok:!0,route:n,name:n==="vps-us"?"\u7F8E\u56FDVPS\u7B2C\u4E09\u7EBF":n==="idx-tw"?"idx\u8DEF\u7EBF-tw":n==="idx-fr"?"idx\u8DEF\u7EBF-fr":n==="cf-http"?"cf-http\u7EBF":n==="vps-film"?"\u{1F3AC} \u5F71\u89C6VPS\u7EBF":n==="uk-test"?"\u65E7\u91D1\u5C71\u7EBF":n==="idx"?"IDX\u8BD5\u7528\u7EBF":n==="was"?"\u534E\u76DB\u987F\u539F\u7EBF":"\u81EA\u52A8\u5206\u6D41"})});ne.post(__d("X0cOoYN2M0kEVQq6zWRxRRZB"),(t,e)=>{if(!bg(t.headers["x-bootstrap-token"]).ok)return e.status(403).json({error:"forbidden"});let n=S;try{n=JSON.parse(Ye.readFileSync(ec,"utf8"))}catch{}e.set("Cache-Control","no-store"),e.json(n)});ne.get(__d("X04bqcBgNA=="),async(t,e)=>{(!La.infoAt||Date.now()-Date.parse(La.infoAt)>3e5)&&Gs().catch(()=>{}),bt&&(!Sr.infoAt||Date.now()-Date.parse(Sr.infoAt)>3e5)&&Vs().catch(()=>{}),pc();let n=await He.taskCounts().catch(()=>({byStatus:{},last:null})),o=n.byStatus||{},i=n.last||null;e.json({ok:!0,prisma:!!re,bot:!!Ne,botUsername:yt||null,bot2:!!bt,bot2Username:ba||null,bot2Owner:!!cn,webhook2Info:Sr.info,storageChat:!!Ee,storageKind:Fn(),storageTitle:Dt||null,ownerChat:!!Ot,dualChannel:ni(),backupChat:!!Ie,backupTitle:Pt||null,addressChat:An(),addressTitle:Ft||null,mirror:{running:Re.running,total:Re.total,done:Re.done,failed:Re.failed,startedAt:Re.startedAt,finishedAt:Re.finishedAt,lastError:Re.lastError||null,errors:Re.errors},configured:!!re&&!!Ne,readyForWebUpload:!!re&&!!Ne&&!!Ee,offline:{...He.health(),tasks:o,lastTask:i},testLine:await Promise.race([Yn.healthAsync(),new Promise(d=>setTimeout(()=>d(Yn.health()),3e3))]),traffic:ka.sample(),trafficAll:await Yp().catch(()=>null),dbProvider:Ra(process.env.DATABASE_URL||S.databaseUrl||""),dbPoolLimit:Wo,configSync:qn,ledgerPromote:{available:!0,allowAivenProduction:ai(),hasRollback:!!S.prevDatabaseUrlEnc},shadowLedger:ut.health(),ledgerIntegrate:{running:Se.running,stage:Se.stage,startedAt:Se.startedAt,finishedAt:Se.finishedAt,file:Se.file,counts:Se.counts,results:Se.results,newestComplete:Se.newestComplete,lastError:Se.lastError||null},ledgerBackup:{lastOkAt:_e.lastOkAt,lastFile:_e.lastFile,counts:_e.lastCounts,channelOk:_e.channelOk,channels:_e.channels,running:_e.running,pending:S.ledgerBackupPending||null,..._e.lastError?{lastError:_e.lastError}:{}},transcode:Ln.health(),shareDup:await Lt.dupStats().catch(()=>null),webhookHost:cc||S.publicHost||null,linkHost:Ka,webhookInfo:La.info,webhookInfoAt:La.infoAt,lastUpdates:La.lastUpdates,customLines:Cn().length,movieRefresh:{...Ha,...(()=>{let d=Bp();return{configured:!!(d.base&&d.key),urlConfigured:!!d.base,keyConfigured:!!d.key}})()},downloadLine:qt()?qt().name:"local",panelLock:Xa(),workerId:In,workerMode:Qn,standby:ri,downloadWorkerRoute:S.downloadWorkerRoute||"auto",bundleVersion:process.env.BUNDLE_VERSION||null,signatureOk:process.env.SIGNATURE_OK==="1"?!0:process.env.SIGNATURE_OK==="0"?!1:null,memMB:Math.round(process.memoryUsage().rss/1048576),heapMB:Math.round(process.memoryUsage().heapUsed/1048576),uptimeS:Math.round(process.uptime()),...Na?{prismaError:Na}:{}})});function hi(t){let e=String(process.env.MOVIE_REFRESH_KEY||S.movieRefreshKey||""),n=String(t.headers[__d("CAsMrcpmOVUYCxWt1Q==")]||"");if(!e||n.length!==e.length)return!1;try{return It.timingSafeEqual(Buffer.from(n),Buffer.from(e))}catch{return!1}}var Fg=new Map;ne.post(__d("X0cOoYNkM1UEQwzl32AzVBU="),async(t,e)=>{try{if(!hi(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});if(!Ne||!Ee)return e.status(503).json({error:"\u6E90\u7AD9\u673A\u5668\u4EBA/\u9891\u9053\u672A\u914D\u7F6E"});if(t.body?.dataBase64){let i=Buffer.from(String(t.body.dataBase64),"base64");if(!i.length||i.length>4*1024*1024)return e.status(400).json({error:"\u56FE\u7247\u5927\u5C0F\u4E0D\u5BF9\uFF08\u6700\u59274MB\uFF09"});let d=i[0]===255&&i[1]===216,p=i[0]===137&&i[1]===80,m=i.slice(0,4).toString()==="RIFF"&&i.slice(8,12).toString()==="WEBP";if(!d&&!p&&!m)return e.status(400).json({error:"\u53EA\u6536 JPG/PNG/WebP \u56FE\u7247"});let g=p?"png":m?"webp":"jpg",w=p?"image/png":m?"image/webp":"image/jpeg",b="poster-custom-"+It.createHash("sha256").update(i).digest("hex").slice(0,16)+"."+g,A=await ro(i,b,w);return e.json({ok:!0,...A})}let n=new URL(String(t.body?.url||""));if(n.protocol!=="https:"||n.hostname!=="image.tmdb.org"||!/^\/t\/p\/(w342|w500|w780|w1280)\//.test(n.pathname))return e.status(400).json({error:"\u53EA\u6536 TMDB \u6D77\u62A5/\u80CC\u666F\u56FE\u5730\u5740"});let o=await cg(Fg,n.pathname,async()=>{let i=await fetch(n,{signal:AbortSignal.timeout(3e4)});if(!i.ok)throw new Error("TMDB \u56FE\u7247\u4E0B\u8F7D\u5931\u8D25 "+i.status);let d=Buffer.from(await i.arrayBuffer());if(!d.length||d.length>4*1024*1024)throw new Error("\u56FE\u7247\u5927\u5C0F\u4E0D\u5BF9");let p="poster-"+It.createHash("sha256").update(n.pathname).digest("hex").slice(0,16)+".jpg";return ro(d,p,"image/jpeg")});e.json({ok:!0,...o})}catch(n){e.status(500).json({error:String(n.message||n).slice(0,200)})}});ne.get(__d("X0cOoYNkM1UEQwzlyn0wQw=="),async(t,e)=>{try{if(!hi(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});let n=String(t.query.fileId||"");if(!n)return e.status(400).json({error:"\u7F3A fileId"});let o=null;try{o=t.query.backup?JSON.parse(String(t.query.backup)):null}catch{}let i=await no(n,t.query.chatId||null,t.query.messageId?Number(t.query.messageId):null,o,null,null);if(!i)return e.status(404).json({error:"\u6D77\u62A5\u5206\u7247\u53D6\u4E0D\u5230"});let d=Buffer.from(await i.arrayBuffer());e.setHeader("Content-Type","image/jpeg"),e.setHeader("Cache-Control","private, max-age=604800"),e.end(d)}catch(n){e.headersSent||e.status(500).json({error:String(n.message||n).slice(0,200)})}});ne.get(__d("X0cOoYNkMEcJCxKhwnEvCwNOH7rJcA=="),(t,e)=>{if(!hi(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});let n=Cn().map(o=>({name:o.name,base:`https://${o.host}`,cc:o.cc,country:o.country,city:o.city,note:o.note}));e.json({ok:!0,lines:n})});var bc=t=>Nn(t)&&Zn(t)||Cr(t.body?.adminPassword);ne.get(__d("X0cOoYN4NUgVVQ=="),async(t,e)=>{if(!bc(t))return e.status(401).json({error:"\u9700\u8981\u5148\u767B\u5F55\u6216\u586B\u7BA1\u7406\u5BC6\u7801"});let n=(await _r().catch(()=>Cn())).filter(o=>o.custom);e.json({ok:!0,lines:n})});ne.post(__d("X0cOoYN4NUgVVQ=="),async(t,e)=>{try{if(!bc(t))return e.status(401).json({error:"\u7BA1\u7406\u5BC6\u7801\u4E0D\u5BF9\uFF08\u6216\u5148\u767B\u5F55\u9996\u9875\u518D\u6DFB\u52A0\uFF09"});let{name:n,host:o}=rc(t.body?.name,t.body?.host);if(Zr({name:n}))return e.status(400).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u5DF2\u5254\u9664\uFF0C\u4E0D\u518D\u6DFB\u52A0"});let i=Array.isArray(S.customLines)?S.customLines:[];if(i.some(w=>String(w.host).toLowerCase()===o.toLowerCase()))return e.status(400).json({error:"\u8FD9\u4E2A\u57DF\u540D\u5DF2\u7ECF\u52A0\u8FC7\u4E86"});if(si().some(w=>w.host&&w.host.toLowerCase()===o.toLowerCase()))return e.status(400).json({error:"\u8FD9\u4E2A\u57DF\u540D\u662F\u5DF2\u6709\u7EBF\u8DEF\uFF0C\u4E0D\u7528\u91CD\u590D\u52A0"});let d={id:"custom-"+It.randomBytes(4).toString("hex"),name:n,host:o};S.customLines=[...i,d],je(),Jn().catch(()=>{});let p={ok:!1,error:"\u6CA1\u8FDE\u901A"},m=Date.now();try{let w=new AbortController,b=setTimeout(()=>w.abort(),8e3),A=await fetch(`https://${o}/ping?r=${Date.now()}`,{signal:w.signal,redirect:"follow"});clearTimeout(b);let B=await A.json().catch(()=>null);p=A.ok&&B?.ok?{ok:!0,ms:Date.now()-m}:{ok:!1,error:`\u5916\u90E8\u57DF\u540D\u8FD4\u56DE HTTP ${A.status}\uFF0C\u53CD\u4EE3\u53EF\u80FD\u6CA1\u8F6C\u53D1\u5230\u6E90\u7AD9`}}catch(w){p={ok:!1,error:w.name==="AbortError"?"\u8FDE\u63A5\u8D85\u65F6\uFF088\u79D2\uFF09":w.message}}let g=(await _r().catch(()=>[])).find(w=>w.id===d.id)||{...d,country:"\u5916\u90E8\u7EBF\u8DEF"};e.json({ok:!0,line:g,test:p})}catch(n){e.status(400).json({error:n.message})}});ne.delete(__d("X0cOoYN4NUgVVVHyxXA="),(t,e)=>{if(!bc(t))return e.status(401).json({error:"\u7BA1\u7406\u5BC6\u7801\u4E0D\u5BF9\uFF08\u6216\u5148\u767B\u5F55\u9996\u9875\u518D\u5220\u9664\uFF09"});let n=Array.isArray(S.customLines)?S.customLines:[],o=n.find(d=>String(d.id)===t.params.id),i=n.filter(d=>String(d.id)!==t.params.id);if(i.length===n.length)return e.status(404).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u4E0D\u5B58\u5728"});if(S.customLines=i,o&&String(S.downloadLineId||"")===String(o.id)&&(S.downloadLineId="local"),o&&String(o.id).startsWith("custom-seed-")){let d=Array.isArray(S.deletedSeedCustomLineHosts)?S.deletedSeedCustomLineHosts:[];d.some(p=>String(p).toLowerCase()===String(o.host).toLowerCase())||(S.deletedSeedCustomLineHosts=[...d,String(o.host)])}je(),Jn().catch(()=>{}),e.json({ok:!0})});ne.get(__d("X1UbvNlk"),async(t,e)=>{let n=[];try{n=Ye.readdirSync(Wa).filter(w=>w.endsWith(".tgfsbak")).sort().reverse().slice(0,14)}catch{}let o=(await _r().catch(()=>Cn())).filter(w=>w.custom),i=ut.health(),d=i.slots.map(w=>`<details class="foldslot"><summary><b>${ce(w.label)}</b> <small>${ce(w.accountHint||"")} \u72B6\u6001 ${ce(w.state)}${w.sameAsProduction?"\uFF08\u5C31\u662F\u751F\u4EA7\u5E93\uFF0C\u8F6E\u6362\u81EA\u52A8\u8DF3\u8FC7\uFF09":""} \u6821\u9A8C ${w.verifyOk?"\u901A\u8FC7":"\u672A\u901A\u8FC7/\u672A\u5BFC\u5165"} \u6587\u4EF6 ${(w.counts&&w.counts.FileShare)??"-"} \u4E0A\u6B21\u540C\u6B65 ${w.lastSyncAt?ce(w.lastSyncAt.slice(0,16).replace("T"," ")):"\u65E0"}${w.lastError?" \u274C"+ce(w.lastError):""}</small></summary>
    <label><small>\u8D26\u53F7\u5907\u6CE8\uFF08\u5982 xch666000@gmail.com\uFF0C\u53EA\u8BB0\u8D26\u53F7\u4E0D\u8BB0\u5BC6\u7801\uFF09</small></label><input name="shHint_${w.id}" value="${ce(w.accountHint||"")}" autocomplete="off">
    <label><small>\u8FDE\u63A5\u4E32\uFF08\u7559\u7A7A=\u4E0D\u6539\uFF1B\u586B clear=\u6E05\u9664\u672C\u69FD\uFF09</small></label><input type="password" name="shUrl_${w.id}" placeholder="postgres://\u2026aivencloud.com\u2026?sslmode=require" autocomplete="off">
    <button type="button" data-shact="save" data-slot="${w.id}" data-slotlabel="${ce(w.label)}">\u4FDD\u5B58\u672C\u69FD</button><button type="button" data-shact="import" data-slot="${w.id}">\u540C\u6B65\u6821\u9A8C\u672C\u69FD</button><button type="button" data-shact="check" data-slot="${w.id}">\u56DE\u653E\u68C0\u67E5</button><button type="button" data-shact="promote" data-slot="${w.id}">\u5207\u672C\u69FD\u4E3A\u751F\u4EA7</button>
    <details><summary><small>\u81EA\u52A8\u586B\u5165\uFF08\u4E0D\u7528\u624B\u586B\u957F\u4E32\uFF09\uFF1AAiven API</small></summary>
    <label><small>Aiven \u9879\u76EE\u540D</small></label><input name="shProj_${w.id}" placeholder="\u5982 xch666000-111d" autocomplete="off">
    <label><small>Aiven \u670D\u52A1\u540D</small></label><input name="shSvc_${w.id}" placeholder="\u5982 pg-724b54b" autocomplete="off">
    <label><small>Aiven API token\uFF08\u53EA\u7528\u4E00\u6B21\u53D6\u8FDE\u63A5\u4E32\uFF0C\u4E0D\u4FDD\u5B58\uFF09</small></label><input type="password" name="shTok_${w.id}" autocomplete="off">
    <button type="button" data-shact="aiven-fetch" data-slot="${w.id}" data-slotlabel="${ce(w.label)}" data-configured="${w.configured?1:0}">API \u81EA\u52A8\u586B\u5165\u672C\u69FD</button></details></details>`).join(""),p=i.slots.filter(w=>w.configured).length,m=i.slots.filter(w=>w.verifyOk).length,g=(w,b)=>`<div class="row"><span>${b}</span><span>${w?"\u2705 \u5DF2\u914D\u7F6E":"\u274C \u672A\u914D\u7F6E"}</span></div>`;e.send(Ar("\u914D\u7F6E",`<div class="topbar"><div class="brand"><img class="logo" src="${Lr}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span></div><nav class="nav"><a href="/">\u56DE\u9996\u9875</a></nav></div><div class="card">
    ${g(!!re,"Prisma \u6570\u636E\u5E93")}${g(!!Ne,"\u7535\u62A5\u673A\u5668\u4EBA")}${g(!!bt,"\u7B2C\u4E8C\u5165\u53E3\u673A\u5668\u4EBA"+(ba?" @"+ce(ba):"")+"\uFF08\u53EA\u53D1\u5730\u5740\u4E0B\u8F7D\uFF09")}${g(!!Ee,"\u5206\u7247\u5B58\u6863\uFF1A"+Jr())}${g(ni(),"\u53CC\u9891\u9053\u5907\u4EFD\uFF1A"+vr())}${g(An(),"\u5730\u5740\u9891\u9053\uFF08\u53EA\u6536\u5730\u5740\uFF09\uFF1A"+kr())}${g(Xa(),"\u9762\u677F\u7B2C\u4E8C\u5C42\u9501\uFF1A"+(Xa()?"\u5DF2\u542F\u7528\uFF08\u767B\u5F55\u540E\u8FD8\u8981\u8F93\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF09":"\u672A\u542F\u7528\uFF08\u5728\u4E0B\u9762\u8BBE\u7F6E\uFF09"))}${g(!!re,"\u751F\u4EA7\u8D26\u672C\uFF1A"+Ra(process.env.DATABASE_URL||S.databaseUrl||"")+(Ra(process.env.DATABASE_URL||S.databaseUrl||"")==="aiven"?"\uFF08Aiven \u5DF2\u662F\u751F\u4EA7\u8D26\u672C\uFF0C\u5F71\u5B50\u540C\u6B65\u5DF2\u505C\uFF09":"\uFF08Aiven \u53EA\u662F\u5F71\u5B50\uFF0C\u672A\u5207\u751F\u4EA7\uFF09"))}${g(ut.health().configured,"Aiven \u5F71\u5B50\u8D26\u672C\uFF1A"+ut.health().state+(ut.health().verifyOk?"\uFF0C\u6821\u9A8C\u901A\u8FC7":""))}${g(!!_e.lastOkAt,"\u8D26\u672C\u5907\u4EFD\uFF1A"+(_e.lastOkAt?"\u4E0A\u6B21 "+_e.lastOkAt.slice(0,16).replace("T"," ")+" UTC":"\u8FD8\u6CA1\u5907\u8FC7\uFF08\u5F00\u673A\u540E\u81EA\u52A8\u5907\uFF09"))}
    ${Na?`<p><small>\u274C Prisma \u6CA1\u8FDE\u4E0A\uFF1A${ce(Na)}</small></p>`:""}
    <form id="f">
      <label><small>${pn()?"\u7BA1\u7406\u5BC6\u7801\uFF08\u9A8C\u8BC1\u8EAB\u4EFD\uFF0C\u53EA\u5B58\u54C8\u5E0C\u4E0D\u5B58\u660E\u6587\uFF09":"\u8BBE\u7F6E\u7BA1\u7406\u5BC6\u7801\uFF08\u81F3\u5C114\u4F4D\uFF0C\u8BB0\u4F4F\u5B83\uFF09"}</small></label>
      <input type="password" name="adminPassword" required autocomplete="current-password">
      <label><small>\u{1F511} \u6539\u7BA1\u7406\u5BC6\u7801\uFF08\u53EF\u9009\uFF0C\u81F3\u5C114\u4F4D\uFF1B\u586B\u4E86\u5C31\u6362\u65B0\u5BC6\u7801\uFF0C\u65E7\u767B\u5F55\u81EA\u52A8\u5931\u6548\u8981\u91CD\u65B0\u767B\u5F55\uFF0C\u65E7\u5907\u4EFD\u4ECD\u7528\u65E7\u5BC6\u7801\u89E3\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="newAdminPassword" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="new-password">
      <label><small>${Ra(process.env.DATABASE_URL||S.databaseUrl||"")==="aiven"?"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D Aiven\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u5207\u56DE Supabase \u7528\u4E0B\u9762 Aiven \u5361\u7684\u56DE\u6EDA\u6309\u94AE\uFF0C\u522B\u624B\u586B\u957F\u4E32\uFF09":Qn?"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D\u672A\u63A5\u8D26\u672C\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u4E0B\u8F7D\u7EBF/\u6D4B\u8BD5\u7EBF\u76F4\u63A5\u586B\u4E3B\u63A7\u751F\u4EA7 Aiven \u4E32\uFF0C\u7BA1\u7406\u5BC6\u7801\u4E00\u8D77\u586B\u4FDD\u5B58\uFF09":"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D Supabase\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u26A0\uFE0F Aiven \u662F\u5F71\u5B50\u8D26\u672C\uFF0C\u4E0D\u8981\u586B\u8FD9\u91CC\uFF0C\u586B\u4E0B\u9762\u5F71\u5B50\u5361\uFF09"}</small></label>
      <input type="password" name="databaseUrl" placeholder="postgres://\u2026aivencloud.com\u2026?sslmode=require" autocomplete="off">
      <label><small>\u673A\u5668\u4EBA BOT_TOKEN\uFF08@BotFather \u7ED9\u7684\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="botToken" placeholder="123456:ABC\u2026" autocomplete="off">
      <label><small>\u7B2C\u4E8C\u5165\u53E3\u673A\u5668\u4EBA BOT_TOKEN\uFF08\u53EF\u9009\uFF0C\u5982 @xlooop_bot \u5728 @BotFather \u91CC\u7684 token\uFF1B\u586B\u4E86\u5B83\u4E5F\u80FD\u79C1\u804A\u53D1\u78C1\u529B/\u7535\u9A74/\u8FC5\u96F7/http \u5730\u5740\u548C\u79CD\u5B50\u6392\u961F\u4E0B\u8F7D\uFF0C\u5B8C\u6210\u5730\u5740\u56DE\u5B83\u79C1\u804A\uFF1B\u5206\u7247\u4ECD\u5B58\u4E3B\u673A\u5668\u4EBA\u9891\u9053\u3002\u6CE8\u610F\uFF1A\u6BCF\u4E2A\u673A\u5668\u4EBA\u53EA\u80FD\u6709\u4E00\u4E2A webhook\uFF0C\u4FDD\u5B58\u540E\u5B83\u7684 webhook \u4F1A\u6539\u7ED1\u5230\u8FD9\u91CC\uFF0C\u539F\u6765\u7ED1\u5728\u522B\u5904\u7684\u670D\u52A1\u5C31\u6536\u4E0D\u5230\u5B83\u7684\u6D88\u606F\u4E86\uFF0C\u786E\u8BA4\u5B83\u6CA1\u5728\u522B\u5904\u7528\u518D\u586B\u3002\u7559\u7A7A=\u4E0D\u6539\uFF0C\u586B clear=\u89E3\u9664\u63A5\u5165\uFF09</small></label>
      <input type="password" name="botToken2" placeholder="123456:ABC\u2026 \u6216 clear" autocomplete="off">
      <label><small>\u5206\u7247\u5B58\u6863\u9891\u9053/\u7FA4 chat id\uFF08\u8D1F\u6570 id\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u66F4\u7B80\u5355\uFF1A\u5EFA\u9891\u9053\u540E\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF0C\u4F1A\u81EA\u52A8\u5207\u6362\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\uFF09</small></label>
      <input name="storageChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u7B2C\u4E8C\u5907\u4EFD\u9891\u9053 chat id\uFF08\u9632\u4E00\u4E2A\u9891\u9053\u88AB\u5C01\uFF1B\u7559\u7A7A=\u4E0D\u6539\u3002\u66F4\u7B80\u5355\uFF1A\u518D\u5EFA\u4E00\u4E2A\u79C1\u5BC6\u9891\u9053\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF0C\u4F1A\u81EA\u52A8\u63A5\u4E3A\u5907\u4EFD\u9891\u9053\u5E76\u540E\u53F0\u955C\u50CF\u65E7\u5206\u7247\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\u3002\u4E24\u4E2A\u9891\u9053\u81EA\u52A8\u5220\u9664\u90FD\u8981\u5173\u95ED\uFF09</small></label>
      <input name="backupChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u5730\u5740\u9891\u9053 chat id\uFF08\u53EA\u6536\u5B8C\u6210\u5730\u5740\u3001\u4E0D\u5B58\u5206\u7247\uFF1B\u7559\u7A7A=\u4E0D\u6539\u3002\u66F4\u7B80\u5355\uFF1A\u5EFA\u79C1\u5BC6\u9891\u9053\u8D77\u540D\u5E26\u300C\u5730\u5740\u300D\uFF08\u5982 \u2121example\u673A\u5668\u4EBA-\u5730\u5740\uFF09\u3001\u628A\u673A\u5668\u4EBA${yt?" @"+ce(yt):""}\uFF08\u8BA4\u51C6\u8FD9\u4E2A\u7528\u6237\u540D\uFF0C\u522B\u52A0\u540C\u540D\u7684\u5176\u4ED6\u673A\u5668\u4EBA\uFF09\u52A0\u4E3A\u7BA1\u7406\u5458\u7ED9\u53D1\u6D88\u606F\u6743\u9650\uFF0C\u4F1A\u81EA\u52A8\u63A5\u901A\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\uFF0C\u4E5F\u4E0D\u4F1A\u62A2\u4E3B/\u5907\u4EFD\u9891\u9053\uFF09</small></label>
      <input name="addressChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u{1F512} \u9762\u677F\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF08\u66F4\u7262\u56FA\uFF1A\u767B\u5F55\u7BA1\u7406\u5BC6\u7801\u540E\uFF0C\u8FD8\u8981\u8F93\u8FD9\u4E00\u5C42\u624D\u80FD\u770B\u89C1\u4E0B\u8F7D/\u64AD\u653E/\u7535\u89C6\u53F0\uFF1B\u5206\u4EAB\u94FE\u63A5\u4E0D\u53D7\u5F71\u54CD\u3002\u8BBE\u4E00\u4E2A\u548C\u7BA1\u7406\u5BC6\u7801\u4E0D\u4E00\u6837\u7684\uFF0C\u81F3\u5C114\u4F4D\uFF0C\u8BB0\u7262\u3002\u7559\u7A7A=\u4E0D\u6539\uFF0C\u586B clear=\u6E05\u9664\u7B2C\u4E8C\u5C42\uFF09</small></label>
      <input type="password" name="panelPassword" placeholder="\u7559\u7A7A\u4E0D\u6539 / clear \u6E05\u9664" autocomplete="new-password">
      <label><small>\u{1F310} \u5BF9\u5916\u57DF\u540D\uFF08\u5F53\u524D ${ce(Ka)}\uFF1B\u5206\u4EAB/\u64AD\u653E/\u4E0B\u8F7D\u5730\u5740\u90FD\u6309\u5B83\u73B0\u62FC\uFF0C\u8D26\u672C\u53EA\u5B58\u77ED\u7801\u3002\u4E07\u4E00\u539F\u57DF\u540D\u88AB\u5C01\uFF0C\u628A\u65B0\u57DF\u540D\u586B\u8FD9\u91CC\u4FDD\u5B58\uFF0C\u5168\u7AD9\u663E\u793A\u81EA\u52A8\u66FF\u6362\uFF0C\u4E0D\u7528\u6539\u8D26\u672C\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input name="linkHost" placeholder="\u5982 new.example.com\uFF08\u4E0D\u7528\u5199 https://\uFF09" autocomplete="off">
      <label><small>\u{1F3AC} \u72EC\u7ACB\u5F71\u89C6\u7AD9\u5730\u5740\uFF08\u5F53\u524D ${S.movieSiteUrl?ce(S.movieSiteUrl):"\u672A\u586B"}\uFF1B\u5165\u5E93\u5B8C\u6210\u7ACB\u523B\u89E6\u53D1\u5B83\u81EA\u52A8\u5339\u914D\u6D77\u62A5\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input name="movieSiteUrl" placeholder="https://\u5F71\u89C6\u7AD9\u57DF\u540D" autocomplete="off">
      <label><small>\u{1F3AC} \u5F71\u89C6\u7AD9\u5373\u65F6\u89E6\u53D1\u5BC6\u94A5\uFF08\u5F53\u524D ${S.movieRefreshKey?"\u5DF2\u586B":"\u672A\u586B"}\uFF1B\u4E0E\u5F71\u89C6\u7AD9 /setup \u7684 REFRESH_KEY \u586B\u540C\u4E00\u4E2A\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="movieRefreshKey" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="off">
      <label><small>\u2601\uFE0F cf-http \u4E0B\u8F7D\u7EBF\u5BC6\u94A5\uFF08Cloudflare Worker \u5185\u90E8\u63A5\u53E3\u5BC6\u94A5\uFF0C\u4E0E Worker \u7684 CF_HTTP_KEY secret \u586B\u540C\u4E00\u4E2A\uFF1B\u673A\u5668\u4EBA/\u8D26\u672C\u5BC6\u94A5\u4E0D\u8FDB Worker\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="cfHttpKey" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="off">
      <button>\u4FDD\u5B58\u5E76\u91CD\u542F\u751F\u6548</button>
    </form><p id="out"></p>
    <p><small>\u4FDD\u5B58\u540E\u4F1A\u81EA\u52A8\u5EFA\u8868\u3001\u81EA\u52A8\u628A webhook \u7ED1\u5230\u672C\u57DF\u540D\u3002\u4E4B\u540E\u7ED9\u673A\u5668\u4EBA\u53D1\u6587\u4EF6\uFF0C\u5B83\u5C31\u56DE\u5206\u4EAB\u94FE\u63A5\u3002</small></p></div>
    <div class="card"><div class="sec"><span class="chip">\u{1F5C4}\uFE0F</span>\u8D26\u672C\u5907\u4EFD\uFF08\u9632 Prisma \u51FA\u4E8B\uFF09</div>
    <p><small>\u6BCF 12 \u5C0F\u65F6\u81EA\u52A8\u628A\u8D26\u672C\uFF08\u6587\u4EF6/\u5206\u7247\u8BB0\u5F55\u3001\u79BB\u7EBF\u4EFB\u52A1\u3001\u8F6C\u7801\u6863\u3001\u7535\u89C6\u53F0\uFF09\u548C\u673A\u5668\u4EBA\u914D\u7F6E\u52A0\u5BC6\u5907\u4EFD\u4E00\u4EFD\uFF0C\u5B58\u670D\u52A1\u5668\u6301\u4E45\u5377\u5E76\u53D1\u9001\u5230\u5907\u4EFD\u9891\u9053\u3002Prisma \u88AB\u5220\u65F6\uFF1A\u65B0\u5F00\u4E00\u4E2A Prisma \u5E93\uFF0C\u628A\u76F4\u8FDE\u4E32\u586B\u5230\u4E0A\u9762\u4FDD\u5B58\uFF08\u81EA\u52A8\u5EFA\u8868\uFF09\uFF0C\u518D\u5728\u8FD9\u91CC\u4E0A\u4F20\u9891\u9053\u91CC\u7684\u5907\u4EFD\u6587\u4EF6\u6062\u590D\uFF0C\u53EA\u8865\u7F3A\u5931\u3001\u4E0D\u8986\u76D6\u73B0\u6709\u8BB0\u5F55\u3002\u5907\u4EFD\u7528\u7BA1\u7406\u5BC6\u7801\u52A0\u5BC6\uFF0C<b>\u7BA1\u7406\u5BC6\u7801\u5FD8\u4E86\u5907\u4EFD\u89E3\u4E0D\u5F00</b>\uFF0C\u5BC6\u7801\u8981\u8BB0\u7262\uFF1B\u9891\u9053\u91CC\u7684\u5907\u4EFD\u6587\u4EF6\u522B\u5220\u3002</small></p>
    <p><small id="bkst">${_e.lastOkAt?"\u4E0A\u6B21\u5907\u4EFD\uFF1A"+ce(_e.lastFile||"")+"\uFF08"+ce(_e.lastOkAt.slice(0,16).replace("T"," "))+" UTC\uFF09":"\u8FD8\u6CA1\u5907\u4EFD\u8FC7\uFF0C\u5F00\u673A 2 \u5206\u949F\u540E\u4F1A\u81EA\u52A8\u5907\u7B2C\u4E00\u4EFD\uFF0C\u4E5F\u53EF\u4EE5\u73B0\u5728\u624B\u52A8\u5907\u3002"}</small></p>
    <form id="bkf">
      <label><small>\u7BA1\u7406\u5BC6\u7801\uFF08\u5DF2\u767B\u5F55\u53EF\u7559\u7A7A\uFF09</small></label>
      <input type="password" name="bkPassword" autocomplete="current-password">
      <button type="button" id="bknow">\u7ACB\u5373\u5907\u4EFD\u4E00\u4EFD</button>
      <button type="button" id="mirrorNow">\u{1FA9E} \u7ACB\u5373\u8865\u5206\u7247\u955C\u50CF</button>
      <button type="button" id="bkdl">\u4E0B\u8F7D\u6700\u65B0\u5907\u4EFD</button>
      <label><small>\u6062\u590D\uFF08\u4E0D\u7528\u4E0A\u4F20\uFF09\uFF1A\u4ECE\u670D\u52A1\u5668\u672C\u5730\u5907\u4EFD\u6062\u590D\uFF0C\u9009\u4E00\u4EFD\u70B9\u6062\u590D\uFF08\u9ED8\u8BA4\u6700\u65B0\uFF09</small></label>
      <select name="bkLocalFile">${n.map((w,b)=>`<option value="${ce(w)}">${ce(w)}${b===0?"\uFF08\u6700\u65B0\uFF09":""}</option>`).join("")||'<option value="">\u672C\u5730\u8FD8\u6CA1\u6709\u5907\u4EFD</option>'}</select>
      <button type="button" id="bklocal">\u4ECE\u670D\u52A1\u5668\u672C\u5730\u5907\u4EFD\u6062\u590D</button>
      <label><small>\u6216\u6062\u590D\uFF1A\u9009\u62E9\u5907\u4EFD\u6587\u4EF6\uFF08.tgfsbak\uFF0C\u4ECE\u5907\u4EFD\u9891\u9053\u4E0B\u8F7D\u7684\u90A3\u4E2A\uFF09</small></label>
      <input type="file" name="bkFile" accept=".tgfsbak">
      <button type="button" id="bkrestore">\u4E0A\u4F20\u5E76\u6062\u590D\u8D26\u672C</button>
    </form><p id="bkout"></p></div>
    <style>details.foldcard{padding:0}details.foldcard>summary{cursor:pointer;list-style:none;padding:18px;font-weight:800;display:flex;justify-content:space-between;gap:10px;align-items:center}details.foldcard>summary::-webkit-details-marker{display:none}details.foldcard>summary::after{content:'\u5C55\u5F00 \u25BE';font-size:13px;opacity:.75;white-space:nowrap}details.foldcard[open]>summary::after{content:'\u6536\u8D77 \u25B4'}details.foldcard>.foldbody{padding:0 18px 18px}details.foldslot{border:1px solid rgba(140,190,255,.22);border-radius:12px;padding:10px 12px;margin-top:10px}details.foldslot>summary{cursor:pointer}</style>
    <details class="card foldcard" id="shadowCard"><summary><span>\u{1FA9E} Aiven \u591A\u5F71\u5B50\u8F6E\u6362\uFF08\u5F71\u5B50\u8D26\u672C\uFF09</span><small>\u5F71\u5B50 ${p}/${i.slots.length} \u5DF2\u914D\u7F6E \xB7 ${m} \u6821\u9A8C\u901A\u8FC7</small></summary><div class="foldbody">
    <p><small>\u516D\u4E2A\u5F71\u5B50\u69FD\uFF0C\u4E3B\u63A7\u6BCF ${i.rotation.intervalHours} \u5C0F\u65F6\u8F6E\u6362\u540C\u6B65\u4E00\u4E2A\uFF08\u53EA\u7528\u672C\u5730\u8D26\u672C\u5907\u4EFD\uFF0C\u4E0D\u62C9\u751F\u4EA7\uFF09\uFF0C\u5404 Aiven \u8D26\u53F7\u5206\u644A\u3002\u6BCF\u4E2A\u5F71\u5B50\u90FD\u662F\u6574\u5957\u5B8C\u6574\u526F\u672C\uFF0C\u4E0D\u662F\u5404\u5B58\u4E00\u70B9\u3002\u69FD1\u65E7\u5F71\u5B50\u82E5\u5C31\u662F\u751F\u4EA7\u5E93\u4F1A\u81EA\u52A8\u8DF3\u8FC7\uFF1B\u65B0\u8D26\u53F7\u586B\u7A7A\u69FD\u3002\u8FDE\u63A5\u4E32\u52A0\u5BC6\u5B58\u3001\u4E0D\u56DE\u663E\u3002\u586B\u6CD5\u4E8C\u9009\u4E00\uFF1A\u2460\u5C55\u5F00\u300C\u81EA\u52A8\u586B\u5165\u300D\u586B\u9879\u76EE\u540D+\u670D\u52A1\u540D+Aiven API token\uFF0C\u4E3B\u63A7\u81EA\u5DF1\u53D6\u8FDE\u63A5\u4E32\uFF08token \u4E0D\u4FDD\u5B58\uFF09\uFF1B\u2461\u6D4F\u89C8\u5668\u63A5\u7BA1\u65F6\u7531\u52A9\u624B\u4ECE Aiven \u63A7\u5236\u53F0\u590D\u5236 Service URI \u7C98\u8FDB\u672C\u69FD\uFF0C\u4F60\u4E0D\u7528\u624B\u586B\u957F\u4E32\u3002\u5207\u751F\u4EA7\uFF1A\u5148\u540C\u6B65\u6821\u9A8C\u672C\u69FD\uFF0C\u8BA1\u6570\u4E0E\u751F\u4EA7\u4E00\u81F4\u624D\u51C6\u5207\uFF0C\u4E0D\u4E00\u81F4\u62D2\u7EDD\uFF1B\u5207\u540E\u5404\u4E0B\u8F7D\u7EBF/\u5F71\u89C6\u7AD9\u8981\u9010\u4E2A\u6362\u540C\u4E00\u4E32\u3002</small></p>
    <p><small><b>\u{1F9E9} \u4E00\u952E\u6574\u5408\u5168\u90E8\u8D26\u672C</b>\uFF1A\u70B9\u4E00\u6B21\uFF0C\u5148\u6574\u5957\u5907\u4EFD\uFF08\u5168\u90E8\u8868+\u914D\u7F6E+\u6D41\u91CF\uFF0C\u53CC\u9891\u9053\uFF09\uFF0C\u518D\u628A\u540C\u4E00\u4EFD\u5B8C\u6574\u7248\u9010\u4E2A\u540C\u6B65\u8FDB\u6BCF\u4E2A\u5F71\u5B50\u5E76\u6821\u9A8C\uFF0C\u6700\u540E\u544A\u8BC9\u4F60\u54EA\u4E00\u69FD\u662F\u6700\u65B0\u5B8C\u6574\u7248\u3002\u8D26\u672C\u5EFA\u518D\u591A\u4E5F\u4E0D\u7528\u9010\u4E2A\u5907\u4EFD\u51D1\uFF0C\u8FC1\u79FB\u65F6\u6574\u5957\u5207\u6700\u65B0\u5B8C\u6574\u7248\u5C31\u884C\u3002</small></p>
    <form id="shf"><label><small>\u7BA1\u7406\u5BC6\u7801\uFF08\u9876\u90E8\u5DF2\u586B\u6216\u5DF2\u767B\u5F55\u53EF\u7559\u7A7A\uFF0C\u53EA\u8BA4\u4E00\u4E2A\uFF1B\u5207\u751F\u4EA7\u5FC5\u987B\u586B\uFF09</small></label><input type="password" name="shPassword" autocomplete="current-password">
    <button type="button" data-shact="integrate">\u{1F9E9} \u4E00\u952E\u6574\u5408\u5168\u90E8\u8D26\u672C</button>
    ${d}
    <button type="button" data-shact="rotate">\u7ACB\u5373\u8F6E\u6362\u540C\u6B65\u4E0B\u4E00\u4E2A</button>${S.prevDatabaseUrlEnc?'<button type="button" id="shrollback">\u5207\u56DE\u65E7\u751F\u4EA7\uFF08\u56DE\u6EDA\uFF09</button>':""}</form><p id="shout"></p></div></details>
    <details class="card foldcard" id="linesCard"><summary><span>\u{1F310} \u81EA\u5B9A\u4E49\u5916\u90E8\u7EBF\u8DEF\uFF08\u5916\u90E8\u64AD\u653E\u7EBF\u8DEF\uFF09</span><small>\u7EBF\u8DEF ${o.length} \u6761</small></summary><div class="foldbody">
    <p><small>\u628A\u5916\u90E8\u8282\u70B9\uFF08\u6BD4\u5982 VPN \u670D\u52A1\u5668\u4E0A\u8DD1\u7684\u53CD\u4EE3\uFF09\u7684\u57DF\u540D\u52A0\u8FDB\u6765\uFF0C\u4FDD\u5B58\u540E\u5206\u4EAB\u9875\u548C\u7535\u89C6\u53F0\u7684\u7EBF\u8DEF\u5217\u8868\u91CC\u5C31\u80FD\u5207\u6362\uFF0C\u5EF6\u8FDF\u771F\u5B9E\u5B9E\u6D4B\u3002\u5916\u90E8\u8282\u70B9\u8981\u5148\u505A\u597D HTTP \u53CD\u4EE3\u8F6C\u53D1\u5230\u6E90\u7AD9 https://${Ka}\uFF08\u4FDD\u7559 Range \u548C\u8DEF\u5F84\uFF0C/ping\u3001/p/\u3001/tv/proxy \u90FD\u8981\u80FD\u901A\uFF09\uFF1B\u53EA\u6709 VPN \u6CA1\u6709\u53CD\u4EE3\u662F\u63A5\u4E0D\u8FDB\u6765\u7684\u3002</small></p>
    <div id="clines">${o.map(w=>`<div class="row"><div>${eo(w.cc)}<b>${ce(w.name)}</b> <small>${ce(w.country)}${w.city?" \xB7 "+ce(w.city):""}${w.ip?" \xB7 "+ce(w.ip):""}</small><br><small>https://${ce(w.host)}${w.note?" \xB7 "+ce(w.note):""}</small></div><button type="button" data-delline="${ce(w.id)}" data-linename="${ce(w.name)}" data-linehost="${ce(w.host)}">\u5220\u9664</button></div>`).join("")||"<p><small>\u8FD8\u6CA1\u6709\u81EA\u5B9A\u4E49\u7EBF\u8DEF\uFF0C\u5728\u4E0B\u9762\u6DFB\u52A0\u3002</small></p>"}</div>
    <form id="lf">
      <label><small>\u7EBF\u8DEF\u540D\u79F0\uFF08\u5982\uFF1A\u9999\u6E2FVPN\u3001\u65E5\u672C\u8282\u70B9\uFF09</small></label>
      <input name="lineName" placeholder="\u9999\u6E2FVPN" maxlength="20" required>
      <label><small>\u53CD\u4EE3\u57DF\u540D\uFF08\u5982 line.example.com\uFF0C\u8981 https \u80FD\u6253\u5F00\uFF09</small></label>
      <input name="lineHost" placeholder="line.example.com" required autocomplete="off">
      <label><small>\u7BA1\u7406\u5BC6\u7801\uFF08\u9876\u90E8\u5DF2\u586B\u6216\u5DF2\u767B\u5F55\u53EF\u7559\u7A7A\uFF0C\u53EA\u8BA4\u4E00\u4E2A\uFF09</small></label>
      <input type="password" name="linePassword" autocomplete="current-password">
      <button>\u6DFB\u52A0\u7EBF\u8DEF</button>
    </form><p id="lout"></p></div></details>
    <script>

    const shShow=sh=>{const list=(sh.slots||[sh]).map(x=>(x.state==='verified'?'\u2705':x.state==='error'||x.state==='verify-failed'?'\u274C':'\u23F3')+' '+x.label+' '+x.state+' \u6821\u9A8C'+(x.verifyOk?'\u901A\u8FC7':'\u672A\u901A\u8FC7')+' \u6587\u4EF6'+((x.counts&&x.counts.FileShare)??'-')+(x.lastError?' \u539F\u56E0:'+x.lastError:'')).join('\uFF1B');
      shout.textContent=list+'\uFF1B\u8F6E\u6362\u4E0B\u4E2A '+(sh.rotation&&sh.rotation.nextSlotId||'\u65E0');};
    const shVal=n=>{const e=document.querySelector('[name="'+n+'"]');return e?e.value:'';};
    const adminPw=()=>shVal('adminPassword');
    const shPw=()=>shVal('shPassword')||adminPw();
    const shCall=async(action,slot)=>{shout.textContent='\u5F71\u5B50\u8D26\u672C\u5904\u7406\u4E2D\u2026\u522B\u91CD\u590D\u70B9';
      try{
        const body={action,slot,adminPassword:shPw(),shadowDatabaseUrl:slot?shVal('shUrl_'+slot):'',accountHint:slot?shVal('shHint_'+slot):'',project:slot?shVal('shProj_'+slot):'',service:slot?shVal('shSvc_'+slot):'',aivenToken:slot?shVal('shTok_'+slot):''};
        const r=await fetch('/api/shadow-ledger',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        if(!j.ok){shout.textContent='\u274C \u5F71\u5B50\u8D26\u672C\u5931\u8D25\uFF08HTTP '+r.status+'\uFF09\uFF1A'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/s+/g,' ').trim().slice(0,200)||'\u670D\u52A1\u5668\u6CA1\u8FD4\u56DE\u539F\u56E0');return;}
        if(j.msg)shout.textContent='\u2705 '+j.msg; else shShow(j.shadow);
        if(action==='import'||action==='rotate'||action==='integrate'){for(let i=0;i<400;i++){await new Promise(r2=>setTimeout(r2,3000));
          const r3=await fetch('/api/shadow-ledger',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'status',adminPassword:shPw()})});
          j=await r3.json().catch(()=>j);if(j.shadow)shShow(j.shadow);
          if(action==='integrate'&&j.integrate){const ig=j.integrate;
            if(ig.running){shout.textContent='\u{1F9E9} \u4E00\u952E\u6574\u5408\u8FDB\u884C\u4E2D\uFF1A'+ig.stage+'\uFF0C\u5DF2\u5B8C\u6210 '+(ig.results||[]).filter(x=>x.ok).length+' \u4E2A\u5F71\u5B50\uFF0C\u522B\u91CD\u590D\u70B9';continue;}
            if(ig.finishedAt){const ok=(ig.results||[]).filter(x=>x.ok),bad=(ig.results||[]).filter(x=>!x.ok);
              shout.textContent='\u{1F9E9} \u4E00\u952E\u6574\u5408\u5B8C\u6210\uFF1A\u6574\u5957\u5907\u4EFD '+(ig.file||'')+'\uFF0C'+ok.length+' \u4E2A\u5F71\u5B50\u6821\u9A8C\u901A\u8FC7'+(bad.length?'\uFF0C\u5931\u8D25\uFF1A'+bad.map(x=>x.label+'\uFF08'+x.error+'\uFF09').join('\uFF1B'):'')+(ig.newestComplete?'\u3002\u6700\u65B0\u5B8C\u6574\u7248\u662F'+ig.newestComplete.label+(ig.newestComplete.accountHint?'\uFF08'+ig.newestComplete.accountHint+'\uFF09':'')+'\uFF0C\u8FC1\u79FB\u6574\u5957\u5207\u5B83\u3002':'\u3002')+(ig.lastError?' \u274C'+ig.lastError:'');break;}}
          if(action!=='integrate'&&(!j.shadow||!j.shadow.rotation||!j.shadow.rotation.busySlotId))break;}}
      }catch(e){shout.textContent='\u274C \u5F71\u5B50\u8D26\u672C\u8BF7\u6C42\u4E2D\u65AD\uFF1A'+e.message+'\u3002\u540E\u53F0\u53EF\u80FD\u8FD8\u5728\u8DD1\uFF0C\u5237\u65B0\u9875\u9762\u770B\u5F71\u5B50\u72B6\u6001\uFF0C\u522B\u91CD\u590D\u70B9\u3002';}};
    const shSwitch=async(action,slot,label)=>{
      const pw=shPw()||prompt('\u8F93\u5165\u7BA1\u7406\u5BC6\u7801\uFF08\u5207\u6362\u8D26\u672C\u9700\u8981\uFF09')||'';
      if(!pw){shout.textContent='\u274C \u6CA1\u586B\u7BA1\u7406\u5BC6\u7801\uFF0C\u5DF2\u53D6\u6D88\u5207\u6362';return;}
      if(!confirm(label+'\uFF1F\u5207\u540E\u4E3B\u63A7\u751F\u4EA7\u8D26\u672C\u968F\u4E4B\u5207\u6362\u5E76\u81EA\u52A8\u91CD\u542F\u751F\u6548\u3002\u5404\u4E0B\u8F7D\u7EBF\u548C\u5F71\u89C6\u7AD9\u8FD8\u8981\u9010\u4E2A\u6362\u540C\u4E00\u6761\u8FDE\u63A5\u4E32\uFF0C\u5426\u5219\u5206\u53C9\u3002'))return;
      if(!confirm('\u518D\u6B21\u786E\u8BA4\uFF1A'+label+'\uFF1F\u5F71\u5B50\u8BA1\u6570\u4E0E\u751F\u4EA7\u4E0D\u4E00\u81F4\u4F1A\u88AB\u62D2\u7EDD\uFF0C\u4E0D\u4F1A\u786C\u5207\u3002'))return;
      shout.textContent=label+'\u5904\u7406\u4E2D\u2026\u522B\u91CD\u590D\u70B9';
      try{
        const r=await fetch('/api/shadow-ledger',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,slot,adminPassword:pw})});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        shout.textContent=j.ok?('\u2705 '+j.msg):('\u274C '+label+'\u5931\u8D25\uFF08HTTP '+r.status+'\uFF09\uFF1A'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/s+/g,' ').trim().slice(0,300)||'\u670D\u52A1\u5668\u6CA1\u8FD4\u56DE\u539F\u56E0'));
      }catch(e){shout.textContent='\u274C \u8BF7\u6C42\u4E2D\u65AD\uFF1A'+e.message+'\u3002\u53EF\u80FD\u5DF2\u4FDD\u5B58\u5E76\u5728\u91CD\u542F\uFF0C\u7A0D\u7B49\u5237\u65B0\u9875\u9762\u770B\u751F\u4EA7\u8D26\u672C\u662F\u54EA\u5BB6\uFF0C\u522B\u91CD\u590D\u70B9\u3002';}};
    document.querySelectorAll('[data-shact]').forEach(btn=>{btn.onclick=()=>{const a=btn.dataset.shact,slot=btn.dataset.slot;
      if(a==='save'&&slot&&shVal('shUrl_'+slot).trim().toLowerCase()==='clear'&&!confirm('\u786E\u5B9A\u6E05\u9664\u5F71\u5B50\u69FD\u300C'+(btn.dataset.slotlabel||slot)+'\u300D\u5417\uFF1F\u672C\u69FD\u8FDE\u63A5\u4E32\u4F1A\u88AB\u5220\u6389\u3001\u8F6E\u6362\u4E0D\u518D\u540C\u6B65\u5B83\uFF0C\u4E0D\u53EF\u6062\u590D\uFF0C\u8981\u7528\u5F97\u91CD\u65B0\u586B\u8FDE\u63A5\u4E32\u3002'))return;
      if(a==='aiven-fetch'&&btn.dataset.configured==='1'&&!confirm('\u5F71\u5B50\u69FD\u300C'+(btn.dataset.slotlabel||slot)+'\u300D\u5DF2\u7ECF\u914D\u7F6E\u4E86\uFF0CAPI \u81EA\u52A8\u586B\u5165\u4F1A\u8986\u76D6\u672C\u69FD\u73B0\u6709\u8FDE\u63A5\u4E32\uFF0C\u786E\u5B9A\u8986\u76D6\u5417\uFF1F'))return;
      if(a==='promote')shSwitch('promote',slot,'\u5207\u672C\u69FD\u4E3A\u751F\u4EA7\u8D26\u672C');else shCall(a,slot);};});
    const shr=document.getElementById('shrollback');if(shr)shr.onclick=()=>shSwitch('rollback',null,'\u5207\u56DE\u65E7\u751F\u4EA7');
    const bkPw=()=>document.querySelector('[name=bkPassword]').value||adminPw();
    bknow.onclick=async()=>{bkout.textContent='\u5907\u4EFD\u4E2D\u2026\uFF08\u5BFC\u51FA\u8D26\u672C+\u53CC\u9891\u9053\u53D1\u9001\uFF0C\u9047\u9650\u6D41\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF0C\u53EF\u80FD\u8981\u51E0\u5206\u949F\uFF0C\u522B\u91CD\u590D\u70B9\uFF09';
      try{
        const r=await fetch('/api/backup-now',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({adminPassword:bkPw()})});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        const ch=j.channels||{};
        const att=k=>(ch.attempts&&ch.attempts[k]>1?'\uFF08\u91CD\u8BD5'+ch.attempts[k]+'\u6B21\uFF09':'');const chText='\u4E3B\u9891\u9053'+(ch.primary?'\u2705'+att('primary'):'\u274C'+att('primary')+(ch.errors&&ch.errors.primary?'\uFF08'+ch.errors.primary+'\uFF09':''))+' \u5907\u4EFD\u9891\u9053'+(ch.backup?'\u2705'+att('backup'):'\u274C'+att('backup')+(ch.errors&&ch.errors.backup?'\uFF08'+ch.errors.backup+'\uFF09':''));
        bkout.textContent=j.ok?('\u2705 \u5DF2\u5907\u4EFD '+j.file+'\uFF0C\u6587\u4EF6\u8BB0\u5F55 '+(j.counts&&j.counts.FileShare)+' \u6761\uFF0C'+chText)
          :('\u274C \u5907\u4EFD\u5931\u8D25\uFF08HTTP '+r.status+'\uFF09\uFF1A'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim().slice(0,200)||'\u670D\u52A1\u5668\u6CA1\u8FD4\u56DE\u539F\u56E0')+'\u3002\u5237\u65B0\u9875\u9762\u770B\u4E0A\u6B21\u5907\u4EFD\u65F6\u95F4\uFF0C\u521A\u66F4\u65B0\u8FC7\u5C31\u662F\u5DF2\u5907\u597D\u3001\u53EA\u662F\u54CD\u5E94\u6CA1\u56DE\u6765\u3002');
      }catch(e){bkout.textContent='\u274C \u5907\u4EFD\u8BF7\u6C42\u4E2D\u65AD\uFF1A'+e.message+'\u3002\u5237\u65B0\u9875\u9762\u770B\u4E0A\u6B21\u5907\u4EFD\u65F6\u95F4\uFF0C\u521A\u66F4\u65B0\u8FC7\u5C31\u662F\u5DF2\u5907\u597D\uFF1B\u6CA1\u66F4\u65B0\u518D\u70B9\u4E00\u6B21\u3002';}};
    mirrorNow.onclick=async()=>{bkout.textContent='\u5206\u7247\u955C\u50CF\u56DE\u586B\u542F\u52A8\u4E2D\u2026';
      try{
        const r=await fetch('/api/mirror-backfill',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({adminPassword:bkPw()})});
        const j=await r.json().catch(()=>({}));
        bkout.textContent=j.ok?('\u2705 '+(j.msg||'\u955C\u50CF\u56DE\u586B\u5DF2\u5728\u8DD1\uFF0C\u7A0D\u540E\u5237\u65B0\u9875\u9762\u770B')):('\u274C '+(j.error||'\u542F\u52A8\u5931\u8D25'));
      }catch(e){bkout.textContent='\u274C \u8BF7\u6C42\u4E2D\u65AD\uFF1A'+e.message;}};
    bkdl.onclick=async()=>{bkout.textContent='\u4E0B\u8F7D\u4E2D\u2026';
      const r=await fetch('/api/backup-download',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({adminPassword:bkPw()})});
      if(!r.ok){const j=await r.json().catch(()=>({}));bkout.textContent='\u274C '+(j.error||'\u4E0B\u8F7D\u5931\u8D25');return;}
      const blob=await r.blob();const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);a.download=(r.headers.get('content-disposition')||'').split('filename=')[1]||'ledger-backup.tgfsbak';
      a.click();URL.revokeObjectURL(a.href);bkout.textContent='\u2705 \u5DF2\u4E0B\u8F7D\uFF0C\u5B58\u597D\u8FD9\u4E2A\u6587\u4EF6\u3002';};
    bklocal.onclick=async()=>{const f=document.querySelector('[name=bkLocalFile]').value;
      if(!confirm('\u786E\u5B9A\u4ECE\u670D\u52A1\u5668\u672C\u5730\u5907\u4EFD'+(f?' '+f:'')+'\u6062\u590D\u8D26\u672C\u5417\uFF1F\u53EA\u8865\u7F3A\u5931\u8BB0\u5F55\u548C\u6D41\u91CF\uFF0C\u4E0D\u8986\u76D6\u73B0\u6709\u6570\u636E\u3002'))return;
      bkout.textContent='\u6062\u590D\u4E2D\u2026\uFF08\u6279\u91CF\u8865\u56DE\uFF0C\u53EF\u80FD\u8981\u7B49\u51E0\u5341\u79D2\uFF0C\u522B\u91CD\u590D\u70B9\uFF09';
      try{
        const r=await fetch('/api/backup-restore-local',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({adminPassword:bkPw(),file:f})});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        bkout.textContent=j.ok?('\u2705 '+j.msg):('\u274C \u6062\u590D\u5931\u8D25\uFF08HTTP '+r.status+'\uFF09\uFF1A'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim().slice(0,200)||'\u670D\u52A1\u5668\u6CA1\u8FD4\u56DE\u539F\u56E0')+'\u3002\u6062\u590D\u53EA\u8865\u7F3A\u5931\u3001\u53EF\u91CD\u590D\u70B9\uFF0C\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002');
      }catch(e){bkout.textContent='\u274C \u6062\u590D\u8BF7\u6C42\u4E2D\u65AD\uFF1A'+e.message+'\u3002\u53EF\u80FD\u5DF2\u90E8\u5206\u8865\u56DE\uFF0C\u6062\u590D\u53EA\u8865\u7F3A\u5931\u3001\u53EF\u91CD\u590D\u70B9\uFF0C\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u3002';}};
    bkrestore.onclick=async()=>{const f=document.querySelector('[name=bkFile]').files[0];
      if(!f){bkout.textContent='\u274C \u5148\u9009\u62E9\u5907\u4EFD\u6587\u4EF6';return;}
      if(!confirm('\u786E\u5B9A\u6062\u590D\u8D26\u672C\u5417\uFF1F\u53EA\u8865\u7F3A\u5931\u8BB0\u5F55\uFF0C\u4E0D\u8986\u76D6\u73B0\u6709\u6570\u636E\u3002'))return;
      bkout.textContent='\u6062\u590D\u4E2D\u2026\uFF08\u6279\u91CF\u8865\u56DE\uFF0C\u53EF\u80FD\u8981\u7B49\u51E0\u5341\u79D2\uFF0C\u522B\u91CD\u590D\u70B9\uFF09';
      const fd=new FormData();fd.append('file',f);fd.append('adminPassword',bkPw());
      try{
        const r=await fetch('/api/backup-res