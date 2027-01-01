FE
      window.__lastPlayTime=0;window.__intendPlaying=false;
      el.addEventListener('timeupdate',()=>{if(el.currentTime>0)window.__lastPlayTime=el.currentTime;});
      el.addEventListener('playing',()=>{window.__intendPlaying=true;});
      el.addEventListener('pause',()=>{if(!el.ended)window.__intendPlaying=false;});
      const apply=(id,reload)=>{
        const b=bar.querySelector('[data-line="'+id+'"]');
        if(!b||b.disabled||!b.dataset.host||id==='was'||id==='local'||/\u672C\u673A|\u534E\u76DB\u987F\u6E90\u7AD9/.test(b.dataset.name||'')){if(reload)showHostBan();return false;}
        if(reload&&id===window.__lineId&&el.src)return true; // \u540C\u7EBF\u8DEF\u4E0D\u91CD\u8F7D
        const mySeq=++seq;
        window.__lineBase=b.dataset.host?'https://'+b.dataset.host:'';window.__lineId=id;
        bar.querySelectorAll('.qbtn[data-line]').forEach(x=>{const on=x===b;
          x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');
          x.classList.toggle('switching',on&&!!reload);
          x.innerHTML=(on?(reload?'\u23F3 ':'\u2713 '):'')+flag(x.dataset.cc)+escH(x.dataset.name||x.dataset.line)+(x.disabled?'\uFF08\u5F85\u5F00\u901A\uFF09':x.dataset.health==='0'?' \u26A0\uFE0F\u8FDE\u4E0D\u4E0A':'');});
        const ln=document.getElementById('linenow');
        const lineLabel=flag(b.dataset.cc)+escH(b.dataset.country)+(b.dataset.city?' \xB7 '+escH(b.dataset.city):'')+' \xB7 '+escH(b.dataset.name||id)+(b.dataset.ip?' \xB7 '+escH(b.dataset.ip):'');
        if(ln)ln.innerHTML=(reload?'\u23F3 \u6B63\u5728\u5207\u6362\u5230\uFF1A':'\u5F53\u524D\u7EBF\u8DEF\uFF1A')+lineLabel;
        localStorage.setItem('play-line',id);
        if(window.__pingLineChanged)window.__pingLineChanged(id); // \u5EF6\u8FDF\u5FBD\u7AE0\u7ACB\u5373\u5BF9\u5E94\u65B0\u7EBF\u8DEF
        syncExt();
        if(reload){
          warm(b.dataset.host,true);
          const curT=el.currentTime||0,t=curT>1?curT:(window.__lastPlayTime||0),wasPlaying=(!el.paused&&!el.ended)||window.__intendPlaying,rate=el.playbackRate;
          const done=ok=>{
            if(mySeq!==seq)return;
            b.classList.remove('switching');
            b.innerHTML='\u2713 '+flag(b.dataset.cc)+escH(b.dataset.name||id)+(b.dataset.health==='0'?' \u26A0\uFE0F\u8FDE\u4E0D\u4E0A':'');
            if(ln)ln.innerHTML=(ok?'\u5F53\u524D\u7EBF\u8DEF\uFF1A':'\u23F3 \u7EBF\u8DEF\u8F83\u6162\uFF0C\u4ECD\u5728\u7F13\u51B2\uFF1A')+lineLabel;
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
          if(wasPlaying)el.play().catch(()=>{}); // \u4E0D\u7B49\u5143\u6570\u636E\uFF0C\u6D4F\u89C8\u5668\u8FB9\u62C9\u8FB9\u64AD
        }
        return true;
      };
      const saved=localStorage.getItem('play-line');
      // \u5185\u8054\u811A\u672C\u5DF2\u628A\u8BB0\u4F4F\u7684\u5916\u90E8\u7EBF\u8DEF\u8BBE\u4E3A\u9996\u6E90\u65F6\u53EA\u540C\u6B65 UI\uFF0C\u4E0D\u518D\u91CD\u8F7D\u4E00\u904D\uFF1B
      // \u8BB0\u4F4F\u7684\u662F\u65E7\u672C\u673A/\u5DF2\u5254\u9664\u7EBF\u8DEF\u65F6\u6539\u9009\u7B2C\u4E00\u6761\u5916\u90E8\u7EBF\uFF0C\u7EDD\u4E0D\u56DE\u9000\u672C\u673A\u64AD\u653E
      if(saved&&apply(saved,window.__initialLine!==saved)){}
      else{const first=bar.querySelector('[data-line]:not([disabled])');
        if(first)apply(first.dataset.line,window.__initialLine!==first.dataset.line);
        else syncExt();}
      let manualLine=false; // \u672C\u6B21\u6253\u5F00\u540E\u7528\u6237\u4EB2\u624B\u70B9\u8FC7\u7EBF\u8DEF = \u9501\u5B9A\uFF0C\u81EA\u52A8\u903B\u8F91\u4E0D\u5207\u8D70
      bar.addEventListener('click',e=>{const b=e.target.closest('.qbtn');if(!b)return;
        if(b.dataset.hostBan){showHostBan();return;}
        if(!b.disabled){manualLine=true;apply(b.dataset.line,true);}});
      // \u7EBF\u8DEF\u7C7B\u9519\u8BEF\uFF08code 4 \u7B49\uFF09\u81EA\u52A8\u6362\u7EBF\uFF1A\u6362\u5230\u6CA1\u8BD5\u8FC7\u7684\u5916\u90E8\u7EBF\uFF0C\u4E3B\u673A\u7EBF\u6C38\u4E0D\u9009\uFF1B
      // \u4E0D\u8986\u76D6\u7528\u6237\u8BB0\u4F4F\u7684\u7EBF\u8DEF\u504F\u597D\uFF1B\u624B\u52A8\u9501\u5B9A\u8FD4\u56DE 'manual' \u53EA\u540C\u7EBF\u91CD\u8BD5\uFF1B
      // \u5168\u90E8\u8BD5\u5B8C\u8FD4\u56DE 'exhausted'\uFF0C\u7531\u8C03\u7528\u65B9\u6309\u7F16\u7801\u95EE\u9898\u6536\u5C3E\u3002\u64AD\u8D77\u6765\u6E05\u8BD5\u8FC7\u540D\u5355\u3002
      const autoTried=new Set();
      el.addEventListener('playing',()=>autoTried.clear());
      window.__lineFailover=()=>{
        if(manualLine)return 'manual';
        if(window.__lineId)autoTried.add(window.__lineId);
        const cand=[...bar.querySelectorAll('[data-line]')].find(b=>
          !b.disabled&&b.dataset.host&&!autoTried.has(b.dataset.line)
          &&b.dataset.line!=='was'&&b.dataset.line!=='local'
          &&!/\u672C\u673A|\u534E\u76DB\u987F\u6E90\u7AD9/.test(b.dataset.name||''));
        if(!cand)return 'exhausted';
        const pref=localStorage.getItem('play-line');
        const ok=apply(cand.dataset.line,true);
        if(pref)localStorage.setItem('play-line',pref);else localStorage.removeItem('play-line');
        return ok?'switched':'exhausted';
      };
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
        player.src=window.__lineBase+'/p/'+code+'?via='+encodeURIComponent(window.__lineId||'')+(q?'&q='+q:'')${d}+(t>0.5?'#t='+t.toFixed(3):'');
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
      // \u9519\u8BEF\u5206\u6D41\uFF082026-12-31 \u8BEF\u5224\u4FEE\u590D\uFF09\uFF1A\u53EA\u6709 code 3\uFF08MEDIA_ERR_DECODE\uFF09\u662F
      // \u771F\u89E3\u7801\u9519\uFF0C\u8D70\u7F16\u7801\u5206\u6D41\uFF08\u6709\u517C\u5BB9\u6863\u5207\u6863\u3001\u6CA1\u6709\u63D0\u793A KMPlayer\uFF0C\u4E0D\u5207\u7EBF\uFF09\uFF1B
      // code 4\uFF08SRC_NOT_SUPPORTED\uFF09\u5728\u6E90 403/404\u3001\u8DF3\u8F6C/CORS/\u7EC4\u88C5\u7EBF\u8FDE\u4E0D\u4E0A\u65F6
      // \u540C\u6837\u89E6\u53D1\uFF0C\u662F\u7EBF\u8DEF\u95EE\u9898\uFF1A\u5148\u540C\u7EBF\u91CD\u8BD5\u4E00\u6B21\uFF0C\u518D\u81EA\u52A8\u6362\u7EBF\uFF08\u624B\u52A8\u9501\u5B9A\u4E0D\u5207\u8D70\uFF09\uFF0C
      // \u5168\u90E8\u7EBF\u8DEF\u90FD code 4 \u540E\u624D\u6309\u7F16\u7801\u95EE\u9898\u6536\u5C3E\u3002\u52FF\u628A code 4 \u52A0\u56DE\u89E3\u7801\u5224\u5B9A\u3002
      let autoCompatTried=false,lineRetryTried=false;
      player.addEventListener('playing',()=>{lineRetryTried=false;});
      const codecFallback=()=>{
        if(autoCompatTried)return;autoCompatTried=true;window.__origStuck=true;
        const cb=qbar.querySelector('[data-q="1080"]');
        const qn=document.getElementById('qnow');
        if(cb&&!cb.disabled){if(qn)qn.textContent='\u539F\u753B\u7F16\u7801\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\uFF0C\u5DF2\u81EA\u52A8\u5207\u517C\u5BB9\u6863\uFF08\u7EBF\u8DEF\u4E0D\u53D8\uFF09';cb.click();}
        else if(qn)qn.textContent='\u672C\u96C6\u7F16\u7801\u6D4F\u89C8\u5668\u65E0\u6CD5\u89E3\u7801\uFF0C\u4E14\u65E0\u517C\u5BB9\u6863\uFF0C\u8BF7\u7528 KMPlayer \u6253\u5F00\uFF08\u6362\u7EBF\u8DEF\u4E5F\u4E00\u6837\uFF09';
      };
      player.addEventListener('error',()=>{
        const err=player.error;if(!err)return;
        const qn=document.getElementById('qnow');
        if(err.code===3){ // \u771F\u89E3\u7801\u9519
          if(curQ==='1080'){if(qn)qn.textContent='\u517C\u5BB9\u6863\u4ECD\u65E0\u6CD5\u89E3\u7801\uFF0C\u8BF7\u7528 KMPlayer \u6253\u5F00\uFF08\u6362\u7EBF\u8DEF\u4E5F\u4E00\u6837\uFF09';return;}
          if(!curQ)codecFallback();
          return;
        }
        if(err.code!==4)return; // \u5176\u4ED6\u9519\u8BEF\u4E0D\u62A2\u539F\u6709\u903B\u8F91
        if(!lineRetryTried){ // \u5148\u540C\u7EBF\u91CD\u8BD5\u4E00\u6B21\uFF08\u7EBF\u8DEF\u6296\u52A8\uFF09
          lineRetryTried=true;
          if(qn)qn.textContent='\u7EBF\u8DEF\u6296\u52A8\uFF0C\u540C\u7EBF\u91CD\u8BD5\u2026';
          const t=player.currentTime>1?player.currentTime:(window.__lastPlayTime||0);
          const src=(window.__curPlayUrl||player.currentSrc||player.src||'').split('#')[0];
          if(src){player.src=src+(t>0.5?'#t='+t.toFixed(3):'');player.load();
            if(window.__intendPlaying)player.play().catch(()=>{});}
          return;
        }
        const r=window.__lineFailover?window.__lineFailover():'exhausted';
        if(r==='switched'){lineRetryTried=false;if(qn)qn.textContent='\u5F53\u524D\u7EBF\u8DEF\u51FA\u9519\uFF0C\u5DF2\u81EA\u52A8\u6362\u4E00\u6761\u7EBF\u8DEF\u91CD\u8BD5\u2026';}
        else if(r==='manual'){if(qn)qn.textContent='\u5F53\u524D\u7EBF\u8DEF\u51FA\u9519\uFF08\u4F60\u624B\u52A8\u9501\u5B9A\u7684\u7EBF\u8DEF\u4E0D\u4F1A\u88AB\u81EA\u52A8\u6362\u8D70\uFF09\uFF0C\u53EF\u4EE5\u624B\u52A8\u6362\u4E00\u6761\u7EBF\u8DEF\u8BD5\u8BD5\u3002';}
        else if(!curQ)codecFallback(); // \u5168\u90E8\u7EBF\u8DEF\u90FD code 4\uFF0C\u624D\u6309\u7F16\u7801\u95EE\u9898\u6536\u5C3E
        else if(qn)qn.textContent='\u5168\u90E8\u7EBF\u8DEF\u90FD\u51FA\u9519\uFF0C\u5DF2\u505C\u6B62\u81EA\u52A8\u91CD\u8BD5\u3002\u53EF\u4EE5\u624B\u52A8\u6362\u7EBF\uFF0C\u6216\u7A0D\u540E\u518D\u70B9\u64AD\u653E\u3002';
      });
      // 10 \u79D2\u8FD8\u6CA1\u62FF\u5230\u65F6\u957F/\u53EF\u64AD\u53EA\u63D0\u793A\u52A0\u8F7D\u6162\uFF08\u6162\u7EBF\u4E5F\u4F1A\u8FD9\u6837\uFF09\uFF0C\u4E0D\u4E0B\u7F16\u7801\u7ED3\u8BBA\u3001
      // \u4E0D\u81EA\u52A8\u5207\u517C\u5BB9\u6863\uFF082026-12-31 \u8BEF\u5224\u4FEE\u590D\uFF09\u3002
      setTimeout(()=>{
        if(curQ||player.ended)return;
        const ok=isFinite(player.duration)&&player.duration>0&&player.readyState>=1;
        if(ok)return;
        const qn=document.getElementById('qnow');
        if(qn)qn.textContent='\u52A0\u8F7D\u8F83\u6162\uFF0C\u6B63\u5728\u7F13\u51B2\u2026\u53EF\u4EE5\u6362\u4E00\u6761\u7EBF\u8DEF\u8BD5\u8BD5';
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
    }</script>`))});ue.get(__d("X0cOoYN4NUgVCwq6zXI6TxM="),(t,e)=>{let n=Nt.sample();e.json({ok:!0,caps:n.caps,lineStatus:n.lineStatus,since:n.since})});ue.get(__d("X0cOoYNiPVQZRxC83ztmRR9CGw=="),async(t,e)=>{let n=await jt.byCode(t.params.code).catch(()=>null);if(!n)return e.status(404).json({ok:!1,error:"not found"});Mi&&Hn.enqueueShare(n,{priority:!0}).catch(()=>{});let r=await Hn.variantsFor(n).catch(()=>[]);e.json({ok:!0,transcodeNote:Mi?"":"\u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF0C\u517C\u5BB9\u6863/720p/480p \u6392\u961F\u7B49\u5F85\uFF08\u539F\u753B\u7167\u5E38\u64AD\uFF09",variants:r.map(s=>({quality:s.quality,status:s.status,progress:s.progress||0,size:s.size!=null?String(s.size):null,error:s.error||""}))})});var Br=new Map;async function Bm(t){let e=Br.get(t);if(e&&e.exp>Date.now())return e.row;let n=await jt.byCode(t).catch(()=>null);return n&&(Br.set(t,{row:n,exp:Date.now()+6e4}),Br.size>500&&Br.clear()),n}var $r=new Map,ja={rssMB:0,heapMB:0,level:"normal",cleans:0,lastCleanAt:null,lastCheckAt:null};function $m(){try{let t=process.memoryUsage();ja.rssMB=Math.round(t.rss/1048576),ja.heapMB=Math.round(t.heapUsed/1048576),ja.lastCheckAt=new Date().toISOString();let e=Date.now();for(let[s,d]of on)(!d||d.exp<=e)&&on.delete(s);for(let[s,d]of Br)(!d||d.exp<=e)&&Br.delete(s);for(let[s,d]of $r)(!d||d.exp<=e)&&$r.delete(s);for(let[s,d]of go)(!d||d.until&&d.until<=e)&&go.delete(s);for(let[s,d]of ks)(!d||d.until&&d.until<=e)&&ks.delete(s);let n=ja.heapMB>420||ja.rssMB>700,r=ja.heapMB>320||ja.rssMB>580;if(ja.level=n?"high":r?"warn":"normal",globalThis.__memDegraded=n,n){if(rr.clear(),Ii.clear(),Br.clear(),$r.clear(),Gc.clear(),Yc.clear(),ys.clear(),on.size>500&&on.clear(),Lt={at:0,body:null},Sn={at:0,body:null},typeof global.gc=="function")try{global.gc()}catch{}ja.cleans++,ja.lastCleanAt=new Date().toISOString()}}catch{}}setInterval($m,6e4).unref?.();$m();async function Mm(t,e){let n=Number(e.query.q||0);if(!n)return null;if(!Hn.QUALITIES.includes(n))return{error:"\u4E0D\u652F\u6301\u7684\u5206\u8FA8\u7387\u6863\u4F4D"};let r=`${t.shortCode}:${n}`,s=$r.get(r);if(s&&s.exp>Date.now())return s.vs;let d=await Hn.getVariant(t.shortCode,n).catch(()=>null);if(!d||d.status!=="done")return{error:d?.status==="skipped"?n===1080?"\u539F\u753B\u5DF2\u517C\u5BB9\uFF0C\u4E0D\u7528\u517C\u5BB9\u6863":`\u539F\u753B\u5206\u8FA8\u7387\u66F4\u4F4E\uFF0C\u6CA1\u6709 ${n}p \u6863`:`${n===1080?"\u517C\u5BB9\u6863":n+"p"} \u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF0C\u6392\u961F\u7B49\u5F85\u4E2D\uFF0C\u5148\u770B\u539F\u753B`};let u=null;try{u=JSON.parse(d.chunksJson||"null")}catch{}if(!Array.isArray(u)||!u.length)return{error:`${n}p \u8BB0\u5F55\u4E0D\u5B8C\u6574`};let f={chunks:u,size:d.size,quality:n,fileName:String(t.fileName||"video").replace(/\.[a-z0-9]+$/i,"")+(n===1080?"_\u517C\u5BB9\u6863.mp4":`_${n}p.mp4`)};return $r.set(r,{vs:f,exp:Date.now()+6e4}),$r.size>500&&$r.clear(),f}ue.get("/d/:code",async(t,e)=>{let n=await jt.byCode(t.params.code).catch(()=>null);if(!n)return e.status(404).send("not found");if(!Be)return e.status(500).send("BOT_TOKEN not configured");let r=await Mm(n,t);if(r?.error)return e.status(404).send(r.error);let s=r?.chunks||xo(n)||[{fileId:n.telegramFileId,chatId:n.chatId,messageId:n.messageId}],d=await So(s[0].fileId,s[0].chatId??n.chatId,s[0].messageId??n.messageId,s[0].backup).catch(()=>null);if(!d)return e.status(502).send("\u6587\u4EF6\u53D6\u56DE\u5931\u8D25\uFF08\u673A\u5668\u4EBA\u76F4\u53D1\u8D85\u8FC7 20MB \u7684\u6587\u4EF6\u7535\u62A5\u4E0D\u8BA9 bot \u4E0B\u8F7D\uFF0C\u8BF7\u6539\u7528\u7F51\u9875\u5206\u7247\u4E0A\u4F20\uFF1B\u6216\u539F\u6587\u4EF6\u5DF2\u5220\u9664\uFF09");await jt.incDownloads(n.shortCode),e.setHeader("Content-Type",r?"video/mp4":n.mimeType||"application/octet-stream"),e.setHeader("Content-Disposition",`attachment; filename*=UTF-8''${encodeURIComponent(Hr(r?.fileName||n.fileName))}`);let u=r?.size??n.sizeBytes;u!=null&&e.setHeader("Content-Length",String(u));try{for(let f=0;f<s.length;f++){let m=f===0?d:await So(s[f].fileId,s[f].chatId??n.chatId,s[f].messageId,s[f].backup).catch(()=>null);if(!m)throw new Error("chunk "+(f+1)+" fetch failed");let w=m.body.getReader();for(;;){let{done:x,value:E}=await w.read();if(x)break;e.write(Buffer.from(E))}}e.end()}catch(f){console.error("download error:",f.message),e.end()}});ue.all("/p/:code",async(t,e)=>{if(Rr.applyPlayCors(e),t.method!=="GET"&&t.method!=="HEAD")return e.status(405).send("method not allowed");let n=process.env.PLAY_ASM_SECRET||v.playAsmSecret||dn||fa();if(hm()){if(!Rr.verifyAsmSig(n,t.params.code,t.query.q,t.query.exp,t.query.asig))return e.status(403).send("\u7EC4\u88C5\u7EBF\u7B7E\u540D\u65E0\u6548\u6216\u5DF2\u8FC7\u671F")}else if(!ma){ld();let N=Ki();if(Rr.shouldRedirect({mode:Wi(),asmParam:t.query.asm,hasSig:!!t.query.asig,assemblerUrls:N})){let I=id(N).filter(M=>M.healthy).map(M=>M.url),te=Rr.pickAssembler(I,t.params.code,t.query.q);if(te)return e.redirect(302,Rr.assemblerRedirectUrl({assemblerUrl:te,code:t.params.code,q:t.query.q,secret:n}));Date.now()-Jf>6e4&&(Jf=Date.now(),console.warn("[play-assembler] \u7EC4\u88C5\u7EBF\u5168\u90E8\u4E0D\u5065\u5EB7\uFF0C\u56DE\u9000\u672C\u5730\u7EC4\u88C5:",N.join(",")))}}let r=await Bm(t.params.code);if(!r||r.expiresAt&&new Date(r.expiresAt)<new Date)return e.status(404).send("not found");if(!Be)return e.status(500).send("BOT_TOKEN not configured");let s=await Mm(r,t);if(s?.error)return e.status(404).send(s.error);let d=s?.chunks||xo(r)||[{fileId:r.telegramFileId,chatId:r.chatId,messageId:r.messageId}],u=s?.size??(r.sizeBytes!=null?Number(r.sizeBytes):null),f=dw(d,u||0,sr),m=u??f.reduce((N,I)=>N+I,0);e.setHeader("Content-Type",s?"video/mp4":lw(r.fileName,r.mimeType)),e.setHeader("Content-Disposition",`inline; filename*=UTF-8''${encodeURIComponent(Hr(s?.fileName||r.fileName))}`),e.setHeader("Accept-Ranges","bytes"),e.setHeader("X-Accel-Buffering","no"),e.setHeader("Cache-Control",s?"public, max-age=3600":"public, max-age=86400, immutable");let w=`"${r.shortCode}-${s?.quality||"orig"}-${m}"`;if(e.setHeader("ETag",w),!t.headers.range&&t.headers["if-none-match"]===w)return e.status(304).end();try{e.socket?.setNoDelay(!0)}catch{}if(!m){if(t.method==="HEAD")return e.end();try{for(let N of d){let I=await So(N.fileId,N.chatId??r.chatId,N.messageId,N.backup).catch(()=>null);if(!I)throw new Error("chunk fetch failed");let te=I.body.getReader();for(;;){let{done:M,value:V}=await te.read();if(M)break;try{Nt.recordPlay(V.byteLength)}catch{}e.write(Buffer.from(V))||await new Promise(W=>e.once("drain",W))}}e.end()}catch(N){console.error("play error:",N.message),e.end()}return}let x=cw(t.headers.range,m)||(t.method==="GET"&&m>Kf?{start:0,end:Kf-1}:null);if(x==="invalid")return e.setHeader("Content-Range",`bytes */${m}`),e.status(416).send("range not satisfiable");let{start:E,end:R}=x||{start:0,end:m-1};if(x&&(e.status(206),e.setHeader("Content-Range",`bytes ${E}-${R}/${m}`)),e.setHeader("Content-Length",String(R-E+1)),t.method==="HEAD")return e.end();try{e.flushHeaders()}catch{}let A=new AbortController;e.on("close",()=>{e.writableEnded||A.abort()});try{let N=uw(f,E,R),I=_=>({start:_.offset,end:_.offset+_.length-1}),te=_=>{let j=d[_.index];return So(j.fileId,j.chatId??r.chatId,j.messageId??r.messageId,j.backup,I(_),A.signal).catch(()=>null)},M=async _=>{let j=await te(_);if(!j)throw new Error("chunk "+(_.index+1)+" fetch failed");let ne=Buffer.from(await j.arrayBuffer()),re=j._rangeHonored?ne.subarray(0,_.length):ne.subarray(_.offset,_.offset+_.length);if(re.length<_.length)throw new Error("chunk "+(_.index+1)+" short read");return re},V=async _=>{if(e.destroyed)throw new Error("client gone");for(let j=0;j<_.length;j+=256*1024){if(e.destroyed)throw new Error("client gone");let ne=_.subarray(j,j+256*1024);try{Nt.recordPlay(ne.length)}catch{}e.write(ne)||await new Promise(re=>e.once("drain",re))}},W=2,U=new Map,ee=_=>{if(_<N.length&&!U.has(_)){let j=M(N[_]);j.catch(()=>{}),U.set(_,j)}},J=_=>{for(let j=_+1;j<=Math.min(_+W,N.length-1);j++)ee(j)};for(let _=0;_<N.length;_++){if(e.destroyed)return;if(_>0&&J(_),U.has(_)){let j=await U.get(_);U.delete(_),await V(j)}else{let j=N[_],ne=await te(j);if(!ne)throw new Error("chunk "+(j.index+1)+" fetch failed");let re=!0;if(await pw(ne.body.getReader(),ne._rangeHonored?0:j.offset,j.length,async z=>{await V(z),re&&(re=!1,J(_))})<j.length)throw new Error("chunk "+(j.index+1)+" short read")}}e.end()}catch(N){A.signal.aborted||console.error("play error:",N.message);try{e.end()}catch{}}});ue.get(__d("X0cOoYNyNUoVVQ=="),ct,async(t,e)=>{let n=await jt.list(200).catch(()=>null);if(!n)return e.status(503).json({error:"\u8D26\u672C\u6682\u65F6\u6162\uFF0C\u81EA\u52A8\u91CD\u8BD5"});e.json(n.map(r=>({code:r.shortCode,name:r.fileName,size:r.sizeBytes?.toString()??null,downloads:r.downloads,url:Kt(r.shortCode,t),createdAt:r.createdAt,downloadWorker:r.downloadWorker||null})))});ue.delete(__d("X0cOoYNyNUoVVVHyz3s4Qw=="),async(t,e)=>{if(!zn(t))return e.status(401).json({error:"\u9700\u8981\u7BA1\u7406\u5BC6\u7801"});let n=await jt.remove(t.params.code);e.json({ok:!!n})});ue.all(__d("X1YXpss="),(t,e)=>{if(e.setHeader("Access-Control-Allow-Origin","*"),e.setHeader("Access-Control-Allow-Methods","GET, HEAD, OPTIONS"),e.setHeader("Access-Control-Allow-Headers","*"),e.setHeader("Timing-Allow-Origin","*"),e.setHeader("Cache-Control","no-store"),t.method==="OPTIONS")return e.status(204).end();e.json({ok:!0,t:Date.now()})});ue.post(__d("X0cOoYNwM1EeShGpyDkwTx5D"),ct,(t,e)=>{let n=String(t.body?.id||"local");if(n!=="local"&&n!=="was"&&!ud().some(r=>r.id===n))return e.status(400).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u4E0D\u5B58\u5728"});v.downloadLineId=n==="was"?"local":n;try{Me()}catch{}Ra().catch(()=>{}),e.json({ok:!0,id:v.downloadLineId,name:ea()?ea().name:"\u534E\u76DB\u987F\uFF08\u672C\u673A\u76F4\u8FDE\uFF09"})});ue.all("/dl-fetch",async(t,e)=>{try{let n=Buffer.from(String(t.query.u||""),"base64url").toString("utf8"),r=Number(t.query.exp||0),s=String(t.query.sig||"")===pd(n,r)||!!dn&&String(t.query.sig||"")===Gi(n,r);if(!n||!r||r<Date.now()||!s)return e.status(403).send("\u94FE\u63A5\u7B7E\u540D\u65E0\u6548\u6216\u5DF2\u8FC7\u671F");let d=new URL(n);if(!/^https?:$/.test(d.protocol))return e.status(400).send("\u53EA\u652F\u6301 http/https \u76F4\u94FE");let u=d.hostname.toLowerCase();if(u==="localhost"||u.endsWith(".local")||u.endsWith(".internal")||/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(u)||/^172\.(1[6-9]|2\d|3[01])\./.test(u))return e.status(400).send("\u4E0D\u80FD\u53D6\u5185\u7F51\u5730\u5740");let f={"User-Agent":"Mozilla/5.0"};t.headers.range&&(f.Range=t.headers.range),t.headers["if-range"]&&(f["If-Range"]=t.headers["if-range"]);let m=await fetch(n,{method:t.method==="HEAD"?"HEAD":"GET",headers:f,redirect:"follow"});for(let x of["content-type","content-length","content-range","accept-ranges","content-disposition","etag","last-modified"]){let E=m.headers.get(x);E&&e.setHeader(x,E)}if(e.status(m.status),t.method==="HEAD"||!m.body)return e.end();let w=m.body.getReader();for(t.on("close",()=>w.cancel().catch(()=>{}));;){let{done:x,value:E}=await w.read();if(x)break;e.write(Buffer.from(E))||await new Promise(R=>e.once("drain",R))}e.end()}catch(n){e.headersSent?e.end():e.status(502).send("\u53D6\u6E90\u5931\u8D25\uFF1A"+n.message)}});function al(t){let e=String(process.env.CF_HTTP_KEY||v.cfHttpKey||""),n=String(t.headers["x-cf-http-key"]||"");if(!e||n.length!==e.length)return!1;try{return Rt.timingSafeEqual(Buffer.from(n),Buffer.from(e))}catch{return!1}}ue.post(__d("X0cOoYN3OgsYUgq4g3cwRxlL"),async(t,e)=>{if(!al(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{e.json(await Fe.cfClaim())}catch(n){e.status(500).json({error:n.message})}});ue.post(__d("X0cOoYN3OgsYUgq4g3c0Ux5N"),Ui.raw({type:"*/*",limit:"5mb"}),async(t,e)=>{if(!al(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let n=await Fe.cfChunk(String(t.headers["x-task-id"]||""),Number(t.headers["x-offset"]),Buffer.isBuffer(t.body)?t.body:Buffer.alloc(0),{totalSize:Number(t.headers["x-total-size"])||null,name:t.headers["x-file-name"]?decodeURIComponent(String(t.headers["x-file-name"])):"",speedKbs:Number(t.headers["x-speed-kbs"])||0,contentType:String(t.headers["x-source-content-type"]||"")});e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ue.post(__d("X0cOoYN3OgsYUgq4g3I1SBlVFg=="),async(t,e)=>{if(!al(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let n=await Fe.cfFinish(String(t.body?.taskId||""),{totalSize:Number(t.body?.totalSize)||null,name:String(t.body?.name||"")});e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ue.post(__d("X0cOoYN3OgsYUgq4g3I9Txw="),async(t,e)=>{if(!al(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let n=await Fe.cfFail(String(t.body?.taskId||""),String(t.body?.error||""));e.status(n.status).json(n.body)}catch(n){e.status(500).json({error:n.message})}});ue.post(__d("X0cOoYNwM1EeShGpyDkrSQJNG7o="),(t,e)=>{if(!zn(t)||!ur(t))return e.status(401).json({error:"\u5148\u767B\u5F55"});let n=String(t.body?.route||"auto");if(!["auto","was","vps-us","idx","idx-tw","idx-fr","vela-hk","cf-http","vps-film","uk-test"].includes(n))return e.status(400).json({error:"\u4E0B\u8F7D\u673A\u5668\u4E0D\u5BF9"});v.downloadWorkerRoute=n;try{Me()}catch{}Ra().catch(()=>{}),e.json({ok:!0,route:n,name:n==="vps-us"?"\u7F8E\u56FDVPS\u7B2C\u4E09\u7EBF":n==="idx-tw"?"idx\u8DEF\u7EBF-tw":n==="idx-fr"?"idx\u8DEF\u7EBF-fr":n==="vela-hk"?"\u9999\u6E2F\u7EBF":n==="cf-http"?"cf-http\u7EBF":n==="vps-film"?"\u{1F3AC} \u5F71\u89C6VPS\u7EBF":n==="uk-test"?"\u65E7\u91D1\u5C71\u7EBF":n==="idx"?"IDX\u8BD5\u7528\u7EBF":n==="was"?"\u534E\u76DB\u987F\u539F\u7EBF":"\u81EA\u52A8\u5206\u6D41"})});function Pm(){let t=v;try{t=JSON.parse(Ge.readFileSync(od,"utf8"))}catch{}return t}ue.post(__d("X0cOoYN2M0kEVQq6zWRxRRZB"),(t,e)=>{if(!zi(t.headers["x-bootstrap-token"]).ok)return e.status(403).json({error:"forbidden"});e.set("Cache-Control","no-store"),e.json(Pm())});var rd=Iw();ue.post(__d("X0cOoYNkPU8CCx2kzX0x"),(t,e)=>{if(e.set("Cache-Control","no-store"),!rd.allowIp(String(t.ip||"")))return e.status(429).json({pending:!0});if(rd.claim(String(t.body?.code||""))!=="approved")return e.json({pending:!0});e.json(Pm())});ue.post(__d("X0cOoYNkPU8CCx+43GYzUBU="),(t,e)=>{if(!zi(t.headers["x-bootstrap-token"]).ok)return e.status(403).json({error:"forbidden"});if(!rd.approve(String(t.body?.code||"")))return e.status(400).json({error:"bad code"});e.json({ok:!0})});ue.post(__d("X0cOoYNnNEcUSQnlwHE4QRVUU7vFczJDFA=="),async(t,e)=>{if(!zi(t.headers["x-bootstrap-token"]).ok)return e.status(403).json({error:"forbidden"});if(na)return e.status(400).json({error:"\u5F71\u5B50\u8D26\u672C\u53EA\u5728\u4E3B\u63A7\u8DD1"});let n=String(t.body?.action||""),r=String(t.body?.slot||"slot1");try{let s;if(n==="backup-channel-fetch"){let u=he.channels?.messageIds?.primary;if(!Be||!u||!_t)return e.status(404).json({error:"\u9891\u9053\u5907\u4EFD\u6D88\u606F\u8BB0\u5F55\u7F3A\u5931"});let f=await Tt("forwardMessage",{chat_id:_t,from_chat_id:Re,message_id:u}),m=f?.result?.document;if(!m?.file_id)return e.status(502).json({error:"\u8F6C\u53D1\u53D6\u6587\u4EF6\u5931\u8D25"});try{let w=await Tt("getFile",{file_id:m.file_id}),x=w?.result?.file_path;if(!x)return e.status(502).json({error:"getFile \u5931\u8D25",size:m.file_size||null,tgError:w?.description||null});let E=await fetch(`https://api.telegram.org/file/bot${Be}/${x}`);if(!E.ok)return e.status(502).json({error:"\u4E0B\u8F7D\u5907\u4EFD\u5931\u8D25 "+E.status});let R=Buffer.from(await E.arrayBuffer()),A=m.file_name||he.lastFile||"ledger-backup.tgfsbak";return e.setHeader("Content-Disposition","attachment; filename="+A),e.setHeader("Content-Type","application/octet-stream"),e.setHeader("X-Backup-File",A),e.setHeader("X-Backup-Counts",JSON.stringify(he.lastCounts||{})),e.setHeader("X-Backup-Last-Ok-At",he.lastOkAt||""),e.send(R)}finally{f.result?.message_id&&Tt("deleteMessage",{chat_id:_t,message_id:f.result.message_id}).catch(()=>{})}}if(n==="backup-verify"){let u=await Xw("signed",t.body?.file||null,t.body?.sha256||null);return e.json({ok:!!(u&&u.ok),verify:u})}if(n==="backup-fetch"||n==="backup-now"){if(n==="backup-now")return he.running||_s("manual").catch(()=>{}),e.json({ok:!0,running:!0,lastFile:he.lastFile});let u=Ge.readdirSync(aa).filter(R=>R.endsWith(".tgfsbak")).sort().reverse();if(!u.length)return e.status(404).json({error:"\u8FD8\u6CA1\u6709\u5907\u4EFD"});let f=It.basename(String(t.body?.file||"")),m=f?u.find(R=>R===f):u[0];if(!m)return e.status(404).json({error:"\u672C\u5730\u6CA1\u6709\u8FD9\u4EFD\u5907\u4EFD\uFF1A"+f});let w=Ge.readFileSync(It.join(aa,m)),x=Math.max(0,Math.min(w.length,Number(t.body?.offset)||0)),E=Number(t.body?.length)>0?Number(t.body.length):w.length-x;return e.setHeader("Content-Disposition","attachment; filename="+m),e.setHeader("Content-Type","application/octet-stream"),e.setHeader("X-Backup-File",m),e.setHeader("X-Backup-Total",String(w.length)),e.setHeader("X-Backup-Counts",JSON.stringify(he.lastCounts||{})),e.setHeader("X-Backup-Last-Ok-At",he.lastOkAt||""),e.send(w.subarray(x,x+E))}if(n==="save"){let u=String(t.body?.shadowDatabaseUrl||"").trim();if(!u)return e.status(400).json({error:"\u7F3A\u8FDE\u63A5\u4E32"});s=await Xe.save(u,r,{accountHint:t.body?.accountHint})}else if(n==="aiven-fetch")s=await Xe.saveFromAiven({slotId:r,project:t.body?.project,service:t.body?.service,token:t.body?.aivenToken,accountHint:t.body?.accountHint});else if(n==="import")s=Xe.startImport(r);else if(n==="rotate"){let u=String(t.body?.group||"").toUpperCase(),f=(u==="A"?["slot1","slot2","slot3","slot4"]:u==="B"?["slot5","slot6","slot7","slot8"]:Array.isArray(t.body?.slots)?t.body.slots:[]).map(String).filter(w=>/^slot[1-8]$/.test(w)).slice(0,4);if(!f.length)return e.status(400).json({error:"\u6CA1\u9009\u69FD"});let m=Xe.health().slots.filter(w=>!f.includes(w.id)&&(w.state==="verified"||w.state==="connected"));return m.length<1?e.status(400).json({error:"\u53E6\u4E00\u8FB9\u6CA1\u6709\u6821\u9A8C\u901A\u8FC7\u7684\u5907\u4EFD\uFF0C\u62D2\u7EDD\u8F6E\u6362"}):((async()=>{for(let w of f)try{await Xe.importSnapshot(w)}catch{}})(),e.json({ok:!0,rotating:f,kept:m.map(w=>w.id),shadow:Xe.health()}))}else if(n==="lines-add"){let{name:u,host:f}=xs(t.body?.name,t.body?.host),m=Array.isArray(v.customLines)?v.customLines:[];return m.some(w=>String(w.host).toLowerCase()===f.toLowerCase())?e.json({ok:!0,msg:"\u5DF2\u5B58\u5728",lines:m.length}):(v.customLines=[...m,{id:"custom-"+Rt.randomBytes(4).toString("hex"),name:u,host:f}],Me(),Ra().catch(()=>{}),e.json({ok:!0,lines:v.customLines.length}))}else if(n==="lines-rename"){let{name:u,host:f}=xs(t.body?.name,t.body?.host);if(cr({name:u}))return e.status(400).json({error:"\u8FD9\u4E2A\u540D\u5B57\u5DF2\u9000\u5F79"});let m=Array.isArray(v.customLines)?v.customLines:[],w=m.find(E=>String(E.host).toLowerCase()===f.toLowerCase());if(!w)return e.status(404).json({error:"\u6CA1\u8FD9\u6761\u7EBF"});let x=w.name;return w.name=u,Me(),await Ra().catch(()=>{}),e.json({ok:!0,oldName:x,name:u,lines:m.length})}else if(n==="status")s=Xe.health();else return n==="integrate"?(Ne.running||Sd().catch(()=>{}),e.json({ok:!0,shadow:Xe.health(),integrate:Ne})):e.status(400).json({error:"\u52A8\u4F5C\u4E0D\u5BF9"});let d=null;if(n==="save"||n==="aiven-fetch")try{await Ra(),d=!0}catch{d=!1,el()}e.json({ok:!0,shadow:s,integrate:Ne,configPersisted:d})}catch(s){e.status(400).json({error:Un(s.message,t.body?.shadowDatabaseUrl)})}});ue.get(__d("X04bqcBgNA=="),async(t,e)=>{ld(),(!Ua.infoAt||Date.now()-Date.parse(Ua.infoAt)>3e5)&&Oi().catch(()=>{}),wt&&(!jr.infoAt||Date.now()-Date.parse(jr.infoAt)>3e5)&&Di().catch(()=>{}),bd();let n=(u,f,m)=>Promise.race([Promise.resolve(u).catch(()=>m),new Promise(w=>setTimeout(()=>w(m),f))]);(!Pa.body||Date.now()-Pa.at>=3e4)&&!Xc&&!Ir&&(Xc=(async()=>{let u=await n(Fe.taskCounts(),3e3,null),f=await n(Mn.healthAsync(),3e3,null),m=await n(tl(),3e3,null),w=await n(jt.dupStats(),2e3,null);Pa={at:Date.now(),body:{counts:u||Pa.body?.counts||{byStatus:{},last:null},testLine:f||Pa.body?.testLine||Mn.health(),trafficAll:m||Pa.body?.trafficAll||Lt.body,shareDup:w??Pa.body?.shareDup??null}}})().catch(()=>{}).finally(()=>{Xc=null}));let r=Pa.body?.counts||{byStatus:{},last:null},s=r.byStatus||{},d=r.last||null;e.json({ok:!0,prisma:!!le,bot:!!Be,botUsername:vt||null,bot2:!!wt,bot2Username:Na||null,bot2Owner:!!cn,webhook2Info:jr.info,storageChat:!!Re,storageKind:or(),storageTitle:Ft||null,ownerChat:!!_t,dualChannel:qi(),backupChat:!!Pe,backupTitle:Vt||null,addressChat:$n(),addressTitle:ta||null,mirror:{running:je.running,total:je.total,done:je.done,failed:je.failed,startedAt:je.startedAt,finishedAt:je.finishedAt,lastError:je.lastError||null,errors:je.errors},configured:!!le&&!!Be,readyForWebUpload:!!le&&!!Be&&!!Re,offline:(()=>{let u=Fe.health();delete u.streamTasks;let f=((Pa.body?.trafficAll||Lt.body)?.lines||[]).find(m=>m.id==="idx-ts-probe");return{...u,sourceProbeLine:u.sourceProbeLine||f&&f.probe||null,tasks:s,lastTask:d}})(),testLine:Pa.body?.testLine||Mn.health(),mem:ja,traffic:Nt.sample(),trafficAll:Pa.body?.trafficAll||Lt.body,dbProvider:Fa(process.env.DATABASE_URL||v.databaseUrl||""),dbPoolLimit:Ss,configSync:nr,ledgerPromote:{available:!0,allowAivenProduction:Fi(),hasRollback:!!v.prevDatabaseUrlEnc},shadowLedger:Xe.health(),ledgerIntegrate:{running:Ne.running,stage:Ne.stage,startedAt:Ne.startedAt,finishedAt:Ne.finishedAt,file:Ne.file,counts:Ne.counts,results:Ne.results,newestComplete:Ne.newestComplete,lastError:Ne.lastError||null},ledgerBackup:{lastOkAt:he.lastOkAt,lastFile:he.lastFile,counts:he.lastCounts,channelOk:he.channelOk,channels:he.channels,running:he.running,verify:v.ledgerBackupVerify||null,stage:he.stage||null,pending:v.ledgerBackupPending||null,...he.lastError?{lastError:he.lastError}:{}},transcode:Hn.health(),shareDup:Pa.body?.shareDup??null,webhookHost:hd||v.publicHost||null,linkHost:un,webhookInfo:Ua.info,webhookInfoAt:Ua.infoAt,lastUpdates:Ua.lastUpdates,customLines:jn().length,movieRefresh:{...nn,...(()=>{let u=vm();return{configured:!!(u.base&&u.key),urlConfigured:!!u.base,keyConfigured:!!u.key}})()},downloadLine:ea()?ea().name:"local",panelLock:pn(),workerId:qa,workerMode:ma,standby:Fr,downloadWorkerRoute:v.downloadWorkerRoute||"auto",bundleVersion:process.env.BUNDLE_VERSION||null,mainTrafficGuard:xd(),playAssembler:Ow(),signatureOk:process.env.SIGNATURE_OK==="1"?!0:process.env.SIGNATURE_OK==="0"?!1:null,memMB:Math.round(process.memoryUsage().rss/1048576),heapMB:Math.round(process.memoryUsage().heapUsed/1048576),uptimeS:Math.round(process.uptime()),...za?{prismaError:za}:{}})});function nl(t){let e=String(process.env.MOVIE_REFRESH_KEY||v.movieRefreshKey||""),n=String(t.headers[__d("CAsMrcpmOVUYCxWt1Q==")]||"");if(!e||n.length!==e.length)return!1;try{return Rt.timingSafeEqual(Buffer.from(n),Buffer.from(e))}catch{return!1}}var cb=new Map;ue.post(__d("X0cOoYNkM1UEQwzl32AzVBU="),async(t,e)=>{try{if(!nl(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});if(!Be||!Re)return e.status(503).json({error:"\u6E90\u7AD9\u673A\u5668\u4EBA/\u9891\u9053\u672A\u914D\u7F6E"});if(t.body?.dataBase64){let s=Buffer.from(String(t.body.dataBase64),"base64");if(!s.length||s.length>4*1024*1024)return e.status(400).json({error:"\u56FE\u7247\u5927\u5C0F\u4E0D\u5BF9\uFF08\u6700\u59274MB\uFF09"});let d=s[0]===255&&s[1]===216,u=s[0]===137&&s[1]===80,f=s.slice(0,4).toString()==="RIFF"&&s.slice(8,12).toString()==="WEBP";if(!d&&!u&&!f)return e.status(400).json({error:"\u53EA\u6536 JPG/PNG/WebP \u56FE\u7247"});let m=u?"png":f?"webp":"jpg",w=u?"image/png":f?"image/webp":"image/jpeg",x="poster-custom-"+Rt.createHash("sha256").update(s).digest("hex").slice(0,16)+"."+m,E=await Eo(s,x,w);return e.json({ok:!0,...E})}let n=new URL(String(t.body?.url||""));if(n.protocol!=="https:"||n.hostname!=="image.tmdb.org"||!/^\/t\/p\/(w342|w500|w780|w1280)\//.test(n.pathname))return e.status(400).json({error:"\u53EA\u6536 TMDB \u6D77\u62A5/\u80CC\u666F\u56FE\u5730\u5740"});let r=await Sw(cb,n.pathname,async()=>{let s=await fetch(n,{signal:AbortSignal.timeout(3e4)});if(!s.ok)throw new Error("TMDB \u56FE\u7247\u4E0B\u8F7D\u5931\u8D25 "+s.status);let d=Buffer.from(await s.arrayBuffer());if(!d.length||d.length>4*1024*1024)throw new Error("\u56FE\u7247\u5927\u5C0F\u4E0D\u5BF9");let u="poster-"+Rt.createHash("sha256").update(n.pathname).digest("hex").slice(0,16)+".jpg";return Eo(d,u,"image/jpeg")});e.json({ok:!0,...r})}catch(n){e.status(500).json({error:String(n.message||n).slice(0,200)})}});ue.get(__d("X0cOoYNkM1UEQwzlyn0wQw=="),async(t,e)=>{try{if(!nl(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});let n=String(t.query.fileId||"");if(!n)return e.status(400).json({error:"\u7F3A fileId"});let r=null;try{r=t.query.backup?JSON.parse(String(t.query.backup)):null}catch{}let s=await So(n,t.query.chatId||null,t.query.messageId?Number(t.query.messageId):null,r,null,null);if(!s)return e.status(404).json({error:"\u6D77\u62A5\u5206\u7247\u53D6\u4E0D\u5230"});let d=Buffer.from(await s.arrayBuffer());e.setHeader("Content-Type","image/jpeg"),e.setHeader("Cache-Control","private, max-age=604800"),e.end(d)}catch(n){e.headersSent||e.status(500).json({error:String(n.message||n).slice(0,200)})}});ue.get(__d("X0cOoYNkMEcJCxKhwnEvCwNOH7rJcA=="),(t,e)=>{if(!nl(t))return e.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});let n=jn().map(r=>({name:r.name,base:`https://${r.host}`,cc:r.cc,country:r.country,city:r.city,note:r.note}));e.json({ok:!0,lines:n})});var Ad=t=>zn(t)&&ur(t)||Wr(t.body?.adminPassword);ue.get(__d("X0cOoYN4NUgVVQ=="),async(t,e)=>{if(!Ad(t))return e.status(401).json({error:"\u9700\u8981\u5148\u767B\u5F55\u6216\u586B\u7BA1\u7406\u5BC6\u7801"});let n=(await qr().catch(()=>jn())).filter(r=>r.custom);e.json({ok:!0,lines:n})});ue.post(__d("X0cOoYN4NUgVVQ=="),async(t,e)=>{try{if(!Ad(t))return e.status(401).json({error:"\u7BA1\u7406\u5BC6\u7801\u4E0D\u5BF9\uFF08\u6216\u5148\u767B\u5F55\u9996\u9875\u518D\u6DFB\u52A0\uFF09"});let{name:n,host:r}=xs(t.body?.name,t.body?.host);if(cr({name:n}))return e.status(400).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u5DF2\u5254\u9664\uFF0C\u4E0D\u518D\u6DFB\u52A0"});let s=Array.isArray(v.customLines)?v.customLines:[];if(s.some(w=>String(w.host).toLowerCase()===r.toLowerCase()))return e.status(400).json({error:"\u8FD9\u4E2A\u57DF\u540D\u5DF2\u7ECF\u52A0\u8FC7\u4E86"});if(Xi().some(w=>w.host&&w.host.toLowerCase()===r.toLowerCase()))return e.status(400).json({error:"\u8FD9\u4E2A\u57DF\u540D\u662F\u5DF2\u6709\u7EBF\u8DEF\uFF0C\u4E0D\u7528\u91CD\u590D\u52A0"});let d={id:"custom-"+Rt.randomBytes(4).toString("hex"),name:n,host:r};v.customLines=[...s,d],Array.isArray(v.deletedSeedCustomLineHosts)&&(v.deletedSeedCustomLineHosts=v.deletedSeedCustomLineHosts.filter(w=>String(w).toLowerCase()!==r.toLowerCase())),Me(),Ra().catch(()=>{});let u={ok:!1,error:"\u6CA1\u8FDE\u901A"},f=Date.now();try{let w=new AbortController,x=setTimeout(()=>w.abort(),8e3),E=await fetch(`https://${r}/ping?r=${Date.now()}`,{signal:w.signal,redirect:"follow"});clearTimeout(x);let R=await E.json().catch(()=>null);u=E.ok&&R?.ok?{ok:!0,ms:Date.now()-f}:{ok:!1,error:`\u5916\u90E8\u57DF\u540D\u8FD4\u56DE HTTP ${E.status}\uFF0C\u53CD\u4EE3\u53EF\u80FD\u6CA1\u8F6C\u53D1\u5230\u6E90\u7AD9`}}catch(w){u={ok:!1,error:w.name==="AbortError"?"\u8FDE\u63A5\u8D85\u65F6\uFF088\u79D2\uFF09":w.message}}let m=(await qr().catch(()=>[])).find(w=>w.id===d.id)||{...d,country:"\u5916\u90E8\u7EBF\u8DEF"};e.json({ok:!0,line:m,test:u})}catch(n){e.status(400).json({error:n.message})}});ue.delete(__d("X0cOoYN4NUgVVVHyxXA="),(t,e)=>{if(!Ad(t))return e.status(401).json({error:"\u7BA1\u7406\u5BC6\u7801\u4E0D\u5BF9\uFF08\u6216\u5148\u767B\u5F55\u9996\u9875\u518D\u5220\u9664\uFF09"});let n=Array.isArray(v.customLines)?v.customLines:[],r=n.find(d=>String(d.id)===t.params.id),s=n.filter(d=>String(d.id)!==t.params.id);if(s.length===n.length)return e.status(404).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u4E0D\u5B58\u5728"});if(v.customLines=s,r&&String(v.downloadLineId||"")===String(r.id)&&(v.downloadLineId="local"),r&&String(r.id).startsWith("custom-seed-")){let d=Array.isArray(v.deletedSeedCustomLineHosts)?v.deletedSeedCustomLineHosts:[];d.some(u=>String(u).toLowerCase()===String(r.host).toLowerCase())||(v.deletedSeedCustomLineHosts=[...d,String(r.host)])}Me(),Ra().catch(()=>{}),e.json({ok:!0})});ue.get(__d("X1UbvNlk"),async(t,e)=>{let n=[];try{n=Ge.readdirSync(aa).filter(w=>w.endsWith(".tgfsbak")).sort().reverse().slice(0,14)}catch{}let r=(await qr().catch(()=>jn())).filter(w=>w.custom),s=Xe.health(),d=s.slots.map(w=>`<details class="foldslot"><summary><b>${ke(w.label)}</b> <small>${ke(w.accountHint||"")} \u72B6\u6001 ${ke(w.state)}${w.sameAsProduction?"\uFF08\u5C31\u662F\u751F\u4EA7\u5E93\uFF0C\u8F6E\u6362\u81EA\u52A8\u8DF3\u8FC7\uFF09":""} \u6821\u9A8C ${w.verifyOk?"\u901A\u8FC7":"\u672A\u901A\u8FC7/\u672A\u5BFC\u5165"} \u6587\u4EF6 ${(w.counts&&w.counts.FileShare)??"-"} \u4E0A\u6B21\u540C\u6B65 ${w.lastSyncAt?ke(w.lastSyncAt.slice(0,16).replace("T"," ")):"\u65E0"}${w.lastError?" \u274C"+ke(w.lastError):""}</small></summary>
    <label><small>\u8D26\u53F7\u5907\u6CE8\uFF08\u5982 example@gmail.com\uFF0C\u53EA\u8BB0\u8D26\u53F7\u4E0D\u8BB0\u5BC6\u7801\uFF09</small></label><input name="shHint_${w.id}" value="${ke(w.accountHint||"")}" autocomplete="off">
    <label><small>\u8FDE\u63A5\u4E32\uFF08\u7559\u7A7A=\u4E0D\u6539\uFF1B\u586B clear=\u6E05\u9664\u672C\u69FD\uFF09</small></label><input type="password" name="shUrl_${w.id}" placeholder="postgres://\u2026aivencloud.com\u2026?sslmode=require" autocomplete="off">
    <button type="button" data-shact="save" data-slot="${w.id}" data-slotlabel="${ke(w.label)}">\u4FDD\u5B58\u672C\u69FD</button><button type="button" data-shact="import" data-slot="${w.id}">\u540C\u6B65\u6821\u9A8C\u672C\u69FD</button><button type="button" data-shact="check" data-slot="${w.id}">\u56DE\u653E\u68C0\u67E5</button><button type="button" data-shact="promote" data-slot="${w.id}">\u5207\u672C\u69FD\u4E3A\u751F\u4EA7</button>
    <details><summary><small>\u81EA\u52A8\u586B\u5165\uFF08\u4E0D\u7528\u624B\u586B\u957F\u4E32\uFF09\uFF1AAiven API</small></summary>
    <label><small>Aiven \u9879\u76EE\u540D</small></label><input name="shProj_${w.id}" placeholder="\u5982 example-111d" autocomplete="off">
    <label><small>Aiven \u670D\u52A1\u540D</small></label><input name="shSvc_${w.id}" placeholder="\u5982 pg-724b54b" autocomplete="off">
    <label><small>Aiven API token\uFF08\u53EA\u7528\u4E00\u6B21\u53D6\u8FDE\u63A5\u4E32\uFF0C\u4E0D\u4FDD\u5B58\uFF09</small></label><input type="password" name="shTok_${w.id}" autocomplete="off">
    <button type="button" data-shact="aiven-fetch" data-slot="${w.id}" data-slotlabel="${ke(w.label)}" data-configured="${w.configured?1:0}">API \u81EA\u52A8\u586B\u5165\u672C\u69FD</button></details></details>`).join(""),u=s.slots.filter(w=>w.configured).length,f=s.slots.filter(w=>w.verifyOk).length,m=(w,x)=>`<div class="row"><span>${x}</span><span>${w?"\u2705 \u5DF2\u914D\u7F6E":"\u274C \u672A\u914D\u7F6E"}</span></div>`;e.send(zr("\u914D\u7F6E",`<div class="topbar"><div class="brand"><img class="logo" src="${Kr}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span></div><nav class="nav"><a href="/">\u56DE\u9996\u9875</a></nav></div><div class="card">
    ${m(!!le,"Prisma \u6570\u636E\u5E93")}${m(!!Be,"\u7535\u62A5\u673A\u5668\u4EBA")}${m(!!wt,"\u7B2C\u4E8C\u5165\u53E3\u673A\u5668\u4EBA"+(Na?" @"+ke(Na):"")+"\uFF08\u53EA\u53D1\u5730\u5740\u4E0B\u8F7D\uFF09")}${m(!!Re,"\u5206\u7247\u5B58\u6863\uFF1A"+bo())}${m(qi(),"\u53CC\u9891\u9053\u5907\u4EFD\uFF1A"+Mr())}${m($n(),"\u5730\u5740\u9891\u9053\uFF08\u53EA\u6536\u5730\u5740\uFF09\uFF1A"+Or())}${m(pn(),"\u9762\u677F\u7B2C\u4E8C\u5C42\u9501\uFF1A"+(pn()?"\u5DF2\u542F\u7528\uFF08\u767B\u5F55\u540E\u8FD8\u8981\u8F93\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF09":"\u672A\u542F\u7528\uFF08\u5728\u4E0B\u9762\u8BBE\u7F6E\uFF09"))}${m(!!le,"\u751F\u4EA7\u8D26\u672C\uFF1A"+Fa(process.env.DATABASE_URL||v.databaseUrl||"")+(Fa(process.env.DATABASE_URL||v.databaseUrl||"")==="aiven"?"\uFF08Aiven \u5DF2\u662F\u751F\u4EA7\u8D26\u672C\uFF0C\u5F71\u5B50\u540C\u6B65\u5DF2\u505C\uFF09":"\uFF08Aiven \u53EA\u662F\u5F71\u5B50\uFF0C\u672A\u5207\u751F\u4EA7\uFF09"))}${m(Xe.health().configured,"Aiven \u5F71\u5B50\u8D26\u672C\uFF1A"+Xe.health().state+(Xe.health().verifyOk?"\uFF0C\u6821\u9A8C\u901A\u8FC7":""))}${m(!!he.lastOkAt,"\u8D26\u672C\u5907\u4EFD\uFF1A"+(he.lastOkAt?"\u4E0A\u6B21 "+he.lastOkAt.slice(0,16).replace("T"," ")+" UTC":"\u8FD8\u6CA1\u5907\u8FC7\uFF08\u5F00\u673A\u540E\u81EA\u52A8\u5907\uFF09"))}
    ${za?`<p><small>\u274C Prisma \u6CA1\u8FDE\u4E0A\uFF1A${ke(za)}</small></p>`:""}
    <form id="f">
      <label><small>${Tn()?"\u7BA1\u7406\u5BC6\u7801\uFF08\u9A8C\u8BC1\u8EAB\u4EFD\uFF0C\u53EA\u5B58\u54C8\u5E0C\u4E0D\u5B58\u660E\u6587\uFF09":"\u8BBE\u7F6E\u7BA1\u7406\u5BC6\u7801\uFF08\u81F3\u5C114\u4F4D\uFF0C\u8BB0\u4F4F\u5B83\uFF09"}</small></label>
      <input type="password" name="adminPassword" required autocomplete="current-password">
      <label><small>\u{1F511} \u6539\u7BA1\u7406\u5BC6\u7801\uFF08\u53EF\u9009\uFF0C\u81F3\u5C114\u4F4D\uFF1B\u586B\u4E86\u5C31\u6362\u65B0\u5BC6\u7801\uFF0C\u65E7\u767B\u5F55\u81EA\u52A8\u5931\u6548\u8981\u91CD\u65B0\u767B\u5F55\uFF0C\u65E7\u5907\u4EFD\u4ECD\u7528\u65E7\u5BC6\u7801\u89E3\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="newAdminPassword" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="new-password">
      <label><small>${Fa(process.env.DATABASE_URL||v.databaseUrl||"")==="aiven"?"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D Aiven\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u5207\u56DE Supabase \u7528\u4E0B\u9762 Aiven \u5361\u7684\u56DE\u6EDA\u6309\u94AE\uFF0C\u522B\u624B\u586B\u957F\u4E32\uFF09":ma?"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D\u672A\u63A5\u8D26\u672C\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u4E0B\u8F7D\u7EBF/\u6D4B\u8BD5\u7EBF\u76F4\u63A5\u586B\u4E3B\u63A7\u751F\u4EA7 Aiven \u4E32\uFF0C\u7BA1\u7406\u5BC6\u7801\u4E00\u8D77\u586B\u4FDD\u5B58\uFF09":"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D Supabase\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u26A0\uFE0F Aiven \u662F\u5F71\u5B50\u8D26\u672C\uFF0C\u4E0D\u8981\u586B\u8FD9\u91CC\uFF0C\u586B\u4E0B\u9762\u5F71\u5B50\u5361\uFF09"}</small></label>
      <input type="password" name="databaseUrl" placeholder="postgres://\u2026aivencloud.com\u2026?sslmode=require" autocomplete="off">
      <label><small>\u673A\u5668\u4EBA BOT_TOKEN\uFF08@BotFather \u7ED9\u7684\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="botToken" placeholder="123456:ABC\u2026" autocomplete="off">
      <label><small>\u7B2C\u4E8C\u5165\u53E3\u673A\u5668\u4EBA BOT_TOKEN\uFF08\u53EF\u9009\uFF0C\u5982 @xlooop_bot \u5728 @BotFather \u91CC\u7684 token\uFF1B\u586B\u4E86\u5B83\u4E5F\u80FD\u79C1\u804A\u53D1\u78C1\u529B/\u7535\u9A74/\u8FC5\u96F7/http \u5730\u5740\u548C\u79CD\u5B50\u6392\u961F\u4E0B\u8F7D\uFF0C\u5B8C\u6210\u5730\u5740\u56DE\u5B83\u79C1\u804A\uFF1B\u5206\u7247\u4ECD\u5B58\u4E3B\u673A\u5668\u4EBA\u9891\u9053\u3002\u6CE8\u610F\uFF1A\u6BCF\u4E2A\u673A\u5668\u4EBA\u53EA\u80FD\u6709\u4E00\u4E2A webhook\uFF0C\u4FDD\u5B58\u540E\u5B83\u7684 webhook \u4F1A\u6539\u7ED1\u5230\u8FD9\u91CC\uFF0C\u539F\u6765\u7ED1\u5728\u522B\u5904\u7684\u670D\u52A1\u5C31\u6536\u4E0D\u5230\u5B83\u7684\u6D88\u606F\u4E86\uFF0C\u786E\u8BA4\u5B83\u6CA1\u5728\u522B\u5904\u7528\u518D\u586B\u3002\u7559\u7A7A=\u4E0D\u6539\uFF0C\u586B clear=\u89E3\u9664\u63A5\u5165\uFF09</small></label>
      <input type="password" name="botToken2" placeholder="123456:ABC\u2026 \u6216 clear" autocomplete="off">
      <label><small>\u5206\u7247\u5B58\u6863\u9891\u9053/\u7FA4 chat id\uFF08\u8D1F\u6570 id\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u66F4\u7B80\u5355\uFF1A\u5EFA\u9891\u9053\u540E\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF0C\u4F1A\u81EA\u52A8\u5207\u6362\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\uFF09</small></label>
      <input name="storageChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u7B2C\u4E8C\u5907\u4EFD\u9891\u9053 chat id\uFF08\u9632\u4E00\u4E2A\u9891\u9053\u88AB\u5C01\uFF1B\u7559\u7A7A=\u4E0D\u6539\u3002\u66F4\u7B80\u5355\uFF1A\u518D\u5EFA\u4E00\u4E2A\u79C1\u5BC6\u9891\u9053\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF0C\u4F1A\u81EA\u52A8\u63A5\u4E3A\u5907\u4EFD\u9891\u9053\u5E76\u540E\u53F0\u955C\u50CF\u65E7\u5206\u7247\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\u3002\u4E24\u4E2A\u9891\u9053\u81EA\u52A8\u5220\u9664\u90FD\u8981\u5173\u95ED\uFF09</small></label>
      <input name="backupChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u5730\u5740\u9891\u9053 chat id\uFF08\u53EA\u6536\u5B8C\u6210\u5730\u5740\u3001\u4E0D\u5B58\u5206\u7247\uFF1B\u7559\u7A7A=\u4E0D\u6539\u3002\u66F4\u7B80\u5355\uFF1A\u5EFA\u79C1\u5BC6\u9891\u9053\u8D77\u540D\u5E26\u300C\u5730\u5740\u300D\uFF08\u5982 \u2121example\u673A\u5668\u4EBA-\u5730\u5740\uFF09\u3001\u628A\u673A\u5668\u4EBA${vt?" @"+ke(vt):""}\uFF08\u8BA4\u51C6\u8FD9\u4E2A\u7528\u6237\u540D\uFF0C\u522B\u52A0\u540C\u540D\u7684\u5176\u4ED6\u673A\u5668\u4EBA\uFF09\u52A0\u4E3A\u7BA1\u7406\u5458\u7ED9\u53D1\u6D88\u606F\u6743\u9650\uFF0C\u4F1A\u81EA\u52A8\u63A5\u901A\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\uFF0C\u4E5F\u4E0D\u4F1A\u62A2\u4E3B/\u5907\u4EFD\u9891\u9053\uFF09</small></label>
      <input name="addressChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u{1F512} \u9762\u677F\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF08\u66F4\u7262\u56FA\uFF1A\u767B\u5F55\u7BA1\u7406\u5BC6\u7801\u540E\uFF0C\u8FD8\u8981\u8F93\u8FD9\u4E00\u5C42\u624D\u80FD\u770B\u89C1\u4E0B\u8F7D/\u64AD\u653E/\u7535\u89C6\u53F0\uFF1B\u5206\u4EAB\u94FE\u63A5\u4E0D\u53D7\u5F71\u54CD\u3002\u8BBE\u4E00\u4E2A\u548C\u7BA1\u7406\u5BC6\u7801\u4E0D\u4E00\u6837\u7684\uFF0C\u81F3\u5C114\u4F4D\uFF0C\u8BB0\u7262\u3002\u7559\u7A7A=\u4E0D\u6539\uFF0C\u586B clear=\u6E05\u9664\u7B2C\u4E8C\u5C42\uFF09</small></label>
      <input type="password" name="panelPassword" placeholder="\u7559\u7A7A\u4E0D\u6539 / clear \u6E05\u9664" autocomplete="new-password">
      <label><small>\u{1F310} \u5BF9\u5916\u57DF\u540D\uFF08\u5F53\u524D ${ke(un)}\uFF1B\u5206\u4EAB/\u64AD\u653E/\u4E0B\u8F7D\u5730\u5740\u90FD\u6309\u5B83\u73B0\u62FC\uFF0C\u8D26\u672C\u53EA\u5B58\u77ED\u7801\u3002\u4E07\u4E00\u539F\u57DF\u540D\u88AB\u5C01\uFF0C\u628A\u65B0\u57DF\u540D\u586B\u8FD9\u91CC\u4FDD\u5B58\uFF0C\u5168\u7AD9\u663E\u793A\u81EA\u52A8\u66FF\u6362\uFF0C\u4E0D\u7528\u6539\u8D26\u672C\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input name="linkHost" placeholder="\u5982 new.example.com\uFF08\u4E0D\u7528\u5199 https://\uFF09" autocomplete="off">
      <label><small>\u{1F3AC} \u72EC\u7ACB\u5F71\u89C6\u7AD9\u5730\u5740\uFF08\u5F53\u524D ${v.movieSiteUrl?ke(v.movieSiteUrl):"\u672A\u586B"}\uFF1B\u5165\u5E93\u5B8C\u6210\u7ACB\u523B\u89E6\u53D1\u5B83\u81EA\u52A8\u5339\u914D\u6D77\u62A5\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input name="movieSiteUrl" placeholder="https://\u5F71\u89C6\u7AD9\u57DF\u540D" autocomplete="off">
      <label><small>\u{1F3AC} \u5F71\u89C6\u7AD9\u5373\u65F6\u89E6\u53D1\u5BC6\u94A5\uFF08\u5F53\u524D ${v.movieRefreshKey?"\u5DF2\u586B":"\u672A\u586B"}\uFF1B\u4E0E\u5F71\u89C6\u7AD9 /setup \u7684 REFRESH_KEY \u586B\u540C\u4E00\u4E2A\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="movieRefreshKey" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="off">
      <label><small>\u2601\uFE0F cf-http \u4E0B\u8F7D\u7EBF\u5BC6\u94A5\uFF08Cloudflare Worker \u5185\u90E8\u63A5\u53E3\u5BC6\u94A5\uFF0C\u4E0E Worker \u7684 CF_HTTP_KEY secret \u586B\u540C\u4E00\u4E2A\uFF1B\u673A\u5668\u4EBA/\u8D26\u672C\u5BC6\u94A5\u4E0D\u8FDB Worker\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="cfHttpKey" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="off">
      <button>\u4FDD\u5B58\u5E76\u91CD\u542F\u751F\u6548</button>
    </form><p id="out"></p>
    <p><small>\u4FDD\u5B58\u540E\u4F1A\u81EA\u52A8\u5EFA\u8868\u3001\u81EA\u52A8\u628A webhook \u7ED1\u5230\u672C\u57DF\u540D\u3002\u4E4B\u540E\u7ED9\u673A\u5668\u4EBA\u53D1\u6587\u4EF6\uFF0C\u5B83\u5C31\u56DE\u5206\u4EAB\u94FE\u63A5\u3002</small></p></div>
    <div class="card"><div class="sec"><span class="chip">\u{1F5C4}\uFE0F</span>\u8D26\u672C\u5907\u4EFD\uFF08\u9632 Prisma \u51FA\u4E8B\uFF09</div>
    <p><small>\u6BCF 12 \u5C0F\u65F6\u81EA\u52A8\u628A\u8D26\u672C\uFF08\u6587\u4EF6/\u5206\u7247\u8BB0\u5F55\u3001\u79BB\u7EBF\u4EFB\u52A1\u3001\u8F6C\u7801\u6863\u3001\u7535\u89C6\u53F0\uFF09\u548C\u673A\u5668\u4EBA\u914D\u7F6E\u52A0\u5BC6\u5907\u4EFD\u4E00\u4EFD\uFF0C\u5B58\u670D\u52A1\u5668\u6301\u4E45\u5377\u5E76\u53D1\u9001\u5230\u5907\u4EFD\u9891\u9053\u3002Prisma \u88AB\u5220\u65F6\uFF1A\u65B0\u5F00\u4E00\u4E2A Prisma \u5E93\uFF0C\u628A\u76F4\u8FDE\u4E32\u586B\u5230\u4E0A\u9762\u4FDD\u5B58\uFF08\u81EA\u52A8\u5EFA\u8868\uFF09\uFF0C\u518D\u5728\u8FD9\u91CC\u4E0A\u4F20\u9891\u9053\u91CC\u7684\u5907\u4EFD\u6587\u4EF6\u6062\u590D\uFF0C\u53EA\u8865\u7F3A\u5931\u3001\u4E0D\u8986\u76D6\u73B0\u6709\u8BB0\u5F55\u3002\u5907\u4EFD\u7528\u7BA1\u7406\u5BC6\u7801\u52A0\u5BC6\uFF0C<b>\u7BA1\u7406\u5BC6\u7801\u5FD8\u4E86\u5907\u4EFD\u89E3\u4E0D\u5F00</b>\uFF0C\u5BC6\u7801\u8981\u8BB0\u7262\uFF1B\u9891\u9053\u91CC\u7684\u5907\u4EFD\u6587\u4EF6\u522B\u5220\u3002</small></p>
    <p><small id="bkst">${he.lastOkAt?"\u4E0A\u6B21\u5907\u4EFD\uFF1A"+ke(he.lastFile||"")+"\uFF08"+ke(he.lastOkAt.slice(0,16).replace("T"," "))+" UTC\uFF09":"\u8FD8\u6CA1\u5907\u4EFD\u8FC7\uFF0C\u5F00\u673A 2 \u5206\u949F\u540E\u4F1A\u81EA\u52A8\u5907\u7B2C\u4E00\u4EFD\uFF0C\u4E5F\u53EF\u4EE5\u73B0\u5728\u624B\u52A8\u5907\u3002"}</small></p>
    <form id="bkf">
      <label><small>\u7BA1\u7406\u5BC6\u7801\uFF08\u5DF2\u767B\u5F55\u53EF\u7559\u7A7A\uFF09</small></label>
      <input type="password" name="bkPassword" autocomplete="current-password">
      <button type="button" id="bknow">\u7ACB\u5373\u5907\u4EFD\u4E00\u4EFD</button>
      <button type="button" id="mirrorNow">\u{1FA9E} \u7ACB\u5373\u8865\u5206\u7247\u955C\u50CF</button>
      <button type="button" id="bkdl">\u4E0B\u8F7D\u6700\u65B0\u5907\u4EFD</button>
      <label><small>\u6062\u590D\uFF08\u4E0D\u7528\u4E0A\u4F20\uFF09\uFF1A\u4ECE\u670D\u52A1\u5668\u672C\u5730\u5907\u4EFD\u6062\u590D\uFF0C\u9009\u4E00\u4EFD\u70B9\u6062\u590D\uFF08\u9ED8\u8BA4\u6700\u65B0\uFF09</small></label>
      <select name="bkLocalFile">${n.map((w,x)=>`<option value="${ke(w)}">${ke(w)}${x===0?"\uFF08\u6700\u65B0\uFF09":""}</option>`).join("")||'<option value="">\u672C\u5730\u8FD8\u6CA1\u6709\u5907\u4EFD</option>'}</select>
      <button type="button" id="bklocal">\u4ECE\u670D\u52A1\u5668\u672C\u5730\u5907\u4EFD\u6062\u590D</button>
      <label><small>\u6216\u6062\u590D\uFF1A\u9009\u62E9\u5907\u4EFD\u6587\u4EF6\uFF08.tgfsbak\uFF0C\u4ECE\u5907\u4EFD\u9891\u9053\u4E0B\u8F7D\u7684\u90A3\u4E2A\uFF09</small></label>
      <input type="file" name="bkFile" accept=".tgfsbak">
      <button type="button" id="bkrestore">\u4E0A\u4F20\u5E76\u6062\u590D\u8D26\u672C</button>
    </form><p id="bkout"></p></div>
    <style>details.foldcard{padding:0}details.foldcard>summary{cursor:pointer;list-style:none;padding:18px;font-weight:800;display:flex;justify-content:space-between;gap:10px;align-items:center}details.foldcard>summary::-webkit-details-marker{display:none}details.foldcard>summary::after{content:'\u5C55\u5F00 \u25BE';font-size:13px;opacity:.75;white-space:nowrap}details.foldcard[open]>summary::after{content:'\u6536\u8D77 \u25B4'}details.foldcard>.foldbody{padding:0 18px 18px}details.foldslot{border:1px solid rgba(140,190,255,.22);border-radius:12px;padding:10px 12px;margin-top:10px}details.foldslot>summary{cursor:pointer}</style>
    <details class="card foldcard" id="shadowCard"><summary><span>\u{1FA9E} Aiven \u591A\u5F71\u5B50\u8F6E\u6362\uFF08\u5F71\u5B50\u8D26\u672C\uFF09</span><small>\u5F71\u5B50 ${u}/${s.slots.length} \u5DF2\u914D\u7F6E \xB7 ${f} \u6821\u9A8C\u901A\u8FC7</small></summary><div class="foldbody">
    <p><small>\u516B\u4E2A\u5F71\u5B50\u69FD\uFF0C\u{1F170}\uFE0FA\u7EC4\u5F71\u5B501-4\u3001\u{1F171}\uFE0FB\u7EC4\u5F71\u5B505-8\uFF0C\u4E3B\u63A7\u6BCF ${s.rotation.intervalHours} \u5C0F\u65F6\u8F6E\u6362\u540C\u6B65\u4E00\u4E2A\uFF08\u53EA\u7528\u672C\u5730\u8D26\u672C\u5907\u4EFD\uFF0C\u4E0D\u62C9\u751F\u4EA7\uFF09\uFF0C\u5404 Aiven \u8D26\u53F7\u5206\u644A\u3002\u6BCF\u4E2A\u5F71\u5B50\u90FD\u662F\u6574\u5957\u5B8C\u6574\u526F\u672C\uFF0C\u4E0D\u662F\u5404\u5B58\u4E00\u70B9\u3002\u69FD1\u65E7\u5F71\u5B50\u82E5\u5C31\u662F\u751F\u4EA7\u5E93\u4F1A\u81EA\u52A8\u8DF3\u8FC7\uFF1B\u65B0\u8D26\u53F7\u586B\u7A7A\u69FD\u3002\u8FDE\u63A5\u4E32\u52A0\u5BC6\u5B58\u3001\u4E0D\u56DE\u663E\u3002\u586B\u6CD5\u4E8C\u9009\u4E00\uFF1A\u2460\u5C55\u5F00\u300C\u81EA\u52A8\u586B\u5165\u300D\u586B\u9879\u76EE\u540D+\u670D\u52A1\u540D+Aiven API token\uFF0C\u4E3B\u63A7\u81EA\u5DF1\u53D6\u8FDE\u63A5\u4E32\uFF08token \u4E0D\u4FDD\u5B58\uFF09\uFF1B\u2461\u6D4F\u89C8\u5668\u63A5\u7BA1\u65F6\u7531\u52A9\u624B\u4ECE Aiven \u63A7\u5236\u53F0\u590D\u5236 Service URI \u7C98\u8FDB\u672C\u69FD\uFF0C\u4F60\u4E0D\u7528\u624B\u586B\u957F\u4E32\u3002\u5207\u751F\u4EA7\uFF1A\u5148\u540C\u6B65\u6821\u9A8C\u672C\u69FD\uFF0C\u8BA1\u6570\u4E0E\u751F\u4EA7\u4E00\u81F4\u624D\u51C6\u5207\uFF0C\u4E0D\u4E00\u81F4\u62D2\u7EDD\uFF1B\u5207\u540E\u5404\u4E0B\u8F7D\u7EBF/\u5F71\u89C6\u7AD9\u8981\u9010\u4E2A\u6362\u540C\u4E00\u4E32\u3002</small></p>
    <p><small><b>\u{1F9E9} \u4E00\u952E\u6574\u5408\u5168\u90E8\u8D26\u672C</b>\uFF1A\u70B9\u4E00\u6B21\uFF0C\u5148\u6574\u5957\u5907\u4EFD\uFF08\u5168\u90E8\u8868+\u914D\u7F6E+\u6D41\u91CF\uFF0C\u53CC\u9891\u9053\uFF09\uFF0C\u518D\u628A\u540C\u4E00\u4EFD\u5B8C\u6574\u7248\u9010\u4E2A\u540C\u6B65\u8FDB\u6BCF\u4E2A\u5F71\u5B50\u5E76\u6821\u9A8C\uFF0C\u6700\u540E\u544A\u8BC9\u4F60\u54EA\u4E00\u69FD\u662F\u6700\u65B0\u5B8C\u6574\u7248\u3002\u8D26\u672C\u5EFA\u518D\u591A\u4E5F\u4E0D\u7528\u9010\u4E2A\u5907\u4EFD\u51D1\uFF0C\u8FC1\u79FB\u65F6\u6574\u5957\u5207\u6700\u65B0\u5B8C\u6574\u7248\u5C31\u884C\u3002</small></p>
    <form id="shf"><label><small>\u7BA1\u7406\u5BC6\u7801\uFF08\u9876\u90E8\u5DF2\u586B\u6216\u5DF2\u767B\u5F55\u53EF\u7559\u7A7A\uFF0C\u53EA\u8BA4\u4E00\u4E2A\uFF1B\u5207\u751F\u4EA7\u5FC5\u987B\u586B\uFF09</small></label><input type="password" name="shPassword" autocomplete="current-password">
    <button type="button" data-shact="integrate">\u{1F9E9} \u4E00\u952E\u6574\u5408\u5168\u90E8\u8D26\u672C</button>
    <button type="button" data-shact="rotate-group" data-group="A">\u{1F501} \u4E00\u952E\u8F6E\u6362\u{1F170}\uFE0FA\u7EC4\uFF08\u5F71\u5B501-4\uFF09</button>
    <button type="button" data-shact="rotate-group" data-group="B">\u{1F501} \u4E00\u952E\u8F6E\u6362\u{1F171}\uFE0FB\u7EC4\uFF08\u5F71\u5B505-8\uFF09</button>
    ${d}
    <button type="button" data-shact="rotate">\u7ACB\u5373\u8F6E\u6362\u540C\u6B65\u4E0B\u4E00\u4E2A</button>${v.prevDatabaseUrlEnc?'<button type="button" id="shrollback">\u5207\u56DE\u65E7\u751F\u4EA7\uFF08\u56DE\u6EDA\uFF09</button>':""}</form><p id="shout"></p></div></details>
    <details class="card foldcard" id="linesCard"><summary><span>\u{1F310} \u81EA\u5B9A\u4E49\u5916\u90E8\u7EBF\u8DEF\uFF08\u5916\u90E8\u64AD\u653E\u7EBF\u8DEF\uFF09</span><small>\u7EBF\u8DEF ${r.length} \u6761</small></summary><div class="foldbody">
    <p><small>\u628A\u5916\u90E8\u8282\u70B9\uFF08\u6BD4\u5982 VPN \u670D\u52A1\u5668\u4E0A\u8DD1\u7684\u53CD\u4EE3\uFF09\u7684\u57DF\u540D\u52A0\u8FDB\u6765\uFF0C\u4FDD\u5B58\u540E\u5206\u4EAB\u9875\u548C\u7535\u89C6\u53F0\u7684\u7EBF\u8DEF\u5217\u8868\u91CC\u5C31\u80FD\u5207\u6362\uFF0C\u5EF6\u8FDF\u771F\u5B9E\u5B9E\u6D4B\u3002\u5916\u90E8\u8282\u70B9\u8981\u5148\u505A\u597D HTTP \u53CD\u4EE3\u8F6C\u53D1\u5230\u6E90\u7AD9 https://${un}\uFF08\u4FDD\u7559 Range \u548C\u8DEF\u5F84\uFF0C/ping\u3001/p/\u3001/tv/proxy \u90FD\u8981\u80FD\u901A\uFF09\uFF1B\u53EA\u6709 VPN \u6CA1\u6709\u53CD\u4EE3\u662F\u63A5\u4E0D\u8FDB\u6765\u7684\u3002</small></p>
    <div id="clines">${r.map(w=>`<div class="row"><div>${ko(w.cc)}<b>${ke(w.name)}</b> <small>${ke(w.country)}${w.city?" \xB7 "+ke(w.city):""}${w.ip?" \xB7 "+ke(w.ip):""}</small><br><small>https://${ke(w.host)}${w.note?" \xB7 "+ke(w.note):""}</small></div><button type="button" data-delline="${ke(w.id)}" data-linename="${ke(w.name)}" data-linehost="${ke(w.host)}">\u5220\u9664</button></div>`).join("")||"<p><small>\u8FD8\u6CA1\u6709\u81EA\u5B9A\u4E49\u7EBF\u8DEF\uFF0C\u5728\u4E0B\u9762\u6DFB\u52A0\u3002</small></p>"}</div>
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
    const shCall=async(action,slot,group)=>{shout.textContent='\u5F71\u5B50\u8D26\u672C\u5904\u7406\u4E2D\u2026\u522B\u91CD\u590D\u70B9';
      try{
        const body={action,slot,group,adminPassword:shPw(),shadowDatabaseUrl:slot?shVal('shUrl_'+slot):'',accountHint:slot?shVal('shHint_'+slot):'',project:slot?shVal('shProj_'+slot):'',service:slot?shVal('shSvc_'+slot):'',aivenToken:slot?shVal('shTok_'+slot):''};
        const r=await fetch('/api/shadow-ledger',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
        const txt=await r.text();let j={};try{j=JSON.parse(txt);}catch{}
        if(!j.ok){shout.textContent='\u274C \u5F71\u5B50\u8D26\u672C\u5931\u8D25\uFF08HTTP '+r.status+'\uFF09\uFF1A'+(j.error||txt.replace(/<[^>]*>/g,' ').replace(/s+/g,' ').trim().slice(0,200)||'\u670D\u52A1\u5668\u6CA1\u8FD4\u56DE\u539F\u56E0');return;}
        if(j.msg)shout.textContent='\u2705 '+j.msg; else shShow(j.shadow);
        if(action==='import'||action==='rotate'||action==='rotate-group'||action==='integrate'){for(let i=0;i<400;i++){await new Promise(r2=>setTimeout(r2,3000));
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
      if(a==='save'&&slot&&shVal('shUrl_'+slot).trim().toLowerCase()==='clear'&&!confirm('\u786E\u5B9A\u6E05\u9664\u5F71\u5B50\u69FD\u300C'+(btn.dataset.slotlabel||slot)+'\u300D\u5417\uFF1F\u672C\u69FD\u8FDE\u63A5\u4E32\u4F1A\u88AB\u5220\u6389\u3001\u8F6E\u6362\u4E0D\u518D\u540C\u6B65\u5B83\uFF0C\u4E0D\u53EF\u6062\u590D\uFF0C\u8981\u7528\u5F97\u91CD\u65B0\u586B\u8FDE\u63A5\u4E32\u3002'