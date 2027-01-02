=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      const flag=cc=>cc?'<img loading="lazy" decoding="async" src="https://flagcdn.com/w40/'+cc+'.png" alt="" style="width:20px;height:14px;object-fit:cover;border-radius:3px;vertical-align:-2px;margin-right:4px">':'<span style="margin-right:4px">\u{1F310}</span>';
      const warmed=new Map(),preconnected=new Set();
      const warm=(host,pingIt)=>{
        if(!host)return;
        if(!preconnected.has(host)){preconnected.add(host);
          try{const l=document.createElement('link');l.rel='preconnect';l.href='https://'+host;l.crossOrigin='anonymous';document.head.appendChild(l);}catch(e){}}
        if(!pingIt)return; // \u5168\u90E8\u7EBF\u8DEF\u53EA\u9884\u5EFA\u8FDE\u63A5\uFF1Bping \u9884\u70ED\u53EA\u7ED9\u624B\u6307\u78B0\u5230\u7684\u90A3\u6761\uFF0C
        // 11 \u6761\u4E00\u8D77 ping \u4F1A\u8DDF\u6B63\u5728\u64AD\u7684\u89C6\u9891\u62A2\u5E26\u5BBD\uFF0C\u53CD\u800C\u8D8A\u5207\u8D8A\u6162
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
        if(!window.__lineBase)return ''; // \u4E3B\u673A\u4E0D\u64AD\u653E\uFF1A\u65E0\u5916\u90E8\u7EBF\u4E0D\u56DE\u9000\u672C\u673A
        return window.__lineBase+'/p/'+code+'?via='+encodeURIComponent(window.__lineId||'')
          +(window.__curQ?'&q='+window.__curQ:'')${c};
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
      // \u5207\u7EBF\u4FDD\u8FDB\u5EA6\uFF1A\u51FA\u9519\u540E currentTime \u53EF\u80FD\u6E05\u96F6\uFF0C\u6301\u7EED\u8BB0\u6700\u540E\u771F\u5B9E\u8FDB\u5EA6+\u64AD\u653E\u610F\u56FE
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
      const code=${JSON.stringify(a.shortCode)};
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
        player.src=window.__lineBase+'/p/'+code+'?via='+encodeURIComponent(window.__lineId||'')+(q?'&q='+q:'')${c}+(t>0.5?'#t='+t.toFixed(3):'');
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
    }</script>`))});de.get(__d("X0cOoYN4NUgVCwq6zXI6TxM="),(e,t)=>{let a=Mt.sample();t.json({ok:!0,caps:a.caps,lineStatus:a.lineStatus,since:a.since})});de.get(__d("X0cOoYNiPVQZRxC83ztmRR9CGw=="),async(e,t)=>{let a=await qt.byCode(e.params.code).catch(()=>null);if(!a)return t.status(404).json({ok:!1,error:"not found"});nl&&Jn.enqueueShare(a,{priority:!0}).catch(()=>{});let r=await Jn.variantsFor(a).catch(()=>[]);t.json({ok:!0,transcodeNote:nl?"":"\u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF0C\u517C\u5BB9\u6863/720p/480p \u6392\u961F\u7B49\u5F85\uFF08\u539F\u753B\u7167\u5E38\u64AD\uFF09",variants:r.map(o=>({quality:o.quality,status:o.status,progress:o.progress||0,size:o.size!=null?String(o.size):null,error:o.error||""}))})});var Wr=new Map,Dd=null;async function Ih(e){let t=Wr.get(e);if(t&&t.exp>Date.now())return t.row;Dd=null;let a=await qt.byCode(e).catch(r=>(Dd=r,null));return a&&(Wr.set(e,{row:a,exp:Date.now()+6e4}),Wr.size>500&&Wr.clear()),a}var Kr=new Map,Wa={rssMB:0,heapMB:0,level:"normal",cleans:0,lastCleanAt:null,lastCheckAt:null};function Oh(){try{let e=process.memoryUsage();Wa.rssMB=Math.round(e.rss/1048576),Wa.heapMB=Math.round(e.heapUsed/1048576),Wa.lastCheckAt=new Date().toISOString();let t=Date.now();for(let[o,c]of pn)(!c||c.exp<=t)&&pn.delete(o);for(let[o,c]of Wr)(!c||c.exp<=t)&&Wr.delete(o);for(let[o,c]of Kr)(!c||c.exp<=t)&&Kr.delete(o);for(let[o,c]of Io)(!c||c.until&&c.until<=t)&&Io.delete(o);for(let[o,c]of Ms)(!c||c.until&&c.until<=t)&&Ms.delete(o);let a=Wa.heapMB>420||Wa.rssMB>700,r=Wa.heapMB>320||Wa.rssMB>580;if(Wa.level=a?"high":r?"warn":"normal",globalThis.__memDegraded=a,a){if(wr.clear(),Qi.clear(),Wr.clear(),Kr.clear(),Ad.clear(),Cd.clear(),$s.clear(),pn.size>500&&pn.clear(),Et={at:0,body:null},Rn={at:0,body:null},typeof global.gc=="function")try{global.gc()}catch{}Wa.cleans++,Wa.lastCleanAt=new Date().toISOString()}}catch{}}setInterval(Oh,6e4).unref?.();Oh();async function Bh(e,t){let a=Number(t.query.q||0);if(!a)return null;if(!Jn.QUALITIES.includes(a))return{error:"\u4E0D\u652F\u6301\u7684\u5206\u8FA8\u7387\u6863\u4F4D"};let r=`${e.shortCode}:${a}`,o=Kr.get(r);if(o&&o.exp>Date.now())return o.vs;let c=await Jn.getVariant(e.shortCode,a).catch(()=>null);if(!c||c.status!=="done")return{error:c?.status==="skipped"?a===1080?"\u539F\u753B\u5DF2\u517C\u5BB9\uFF0C\u4E0D\u7528\u517C\u5BB9\u6863":`\u539F\u753B\u5206\u8FA8\u7387\u66F4\u4F4E\uFF0C\u6CA1\u6709 ${a}p \u6863`:`${a===1080?"\u517C\u5BB9\u6863":a+"p"} \u8F6C\u7801\u6682\u65E0\u6267\u884C\u7AEF\uFF0C\u6392\u961F\u7B49\u5F85\u4E2D\uFF0C\u5148\u770B\u539F\u753B`};let u=null;try{u=JSON.parse(c.chunksJson||"null")}catch{}if(!Array.isArray(u)||!u.length)return{error:`${a}p \u8BB0\u5F55\u4E0D\u5B8C\u6574`};let p={chunks:u,size:c.size,quality:a,fileName:String(e.fileName||"video").replace(/\.[a-z0-9]+$/i,"")+(a===1080?"_\u517C\u5BB9\u6863.mp4":`_${a}p.mp4`)};return Kr.set(r,{vs:p,exp:Date.now()+6e4}),Kr.size>500&&Kr.clear(),p}de.get("/d/:code",async(e,t)=>{let a=await qt.byCode(e.params.code).catch(()=>null);if(!a)return t.status(404).send("not found");if(!$e)return t.status(500).send("BOT_TOKEN not configured");let r=await Bh(a,e);if(r?.error)return t.status(404).send(r.error);let o=r?.chunks||Po(a)||[{fileId:a.telegramFileId,chatId:a.chatId,messageId:a.messageId}],c=await Qr(o[0].fileId,o[0].chatId??a.chatId,o[0].messageId??a.messageId,o[0].backup).catch(()=>null);if(!c)return t.status(502).send("\u6587\u4EF6\u53D6\u56DE\u5931\u8D25\uFF08\u673A\u5668\u4EBA\u76F4\u53D1\u8D85\u8FC7 20MB \u7684\u6587\u4EF6\u7535\u62A5\u4E0D\u8BA9 bot \u4E0B\u8F7D\uFF0C\u8BF7\u6539\u7528\u7F51\u9875\u5206\u7247\u4E0A\u4F20\uFF1B\u6216\u539F\u6587\u4EF6\u5DF2\u5220\u9664\uFF09");await qt.incDownloads(a.shortCode),t.setHeader("Content-Type",r?"video/mp4":a.mimeType||"application/octet-stream"),t.setHeader("Content-Disposition",`attachment; filename*=UTF-8''${encodeURIComponent(Jr(r?.fileName||a.fileName))}`);let u=r?.size??a.sizeBytes;u!=null&&t.setHeader("Content-Length",String(u));try{for(let p=0;p<o.length;p++){let f=p===0?c:await Qr(o[p].fileId,o[p].chatId??a.chatId,o[p].messageId,o[p].backup).catch(()=>null);if(!f)throw new Error("chunk "+(p+1)+" fetch failed");let w=f.body.getReader();for(;;){let{done:k,value:S}=await w.read();if(k)break;t.write(Buffer.from(S))}}t.end()}catch(p){console.error("download error:",p.message),t.end()}});de.all("/p/:code",async(e,t)=>{if(cn.applyPlayCors(t),e.method!=="GET"&&e.method!=="HEAD")return t.status(405).send("method not allowed");let a=process.env.PLAY_ASM_SECRET||x.playAsmSecret||gn||ya();if(ch()){if(!cn.verifyAsmSig(a,e.params.code,e.query.q,e.query.exp,e.query.asig))return t.status(403).send("\u7EC4\u88C5\u7EBF\u7B7E\u540D\u65E0\u6548\u6216\u5DF2\u8FC7\u671F")}else if(!Yt){Ud();let R=fl();if(cn.shouldRedirect({mode:pl(),asmParam:e.query.asmLine?"1":e.query.asm,hasSig:!!e.query.asig,assemblerUrls:R})){let B=jd(R).filter(W=>W.healthy).map(W=>W.url),H=String(e.query.asmLine||"");if(H){let W=B.find(X=>cn.assemblerDisplay([{url:X,healthy:!0}],{})[0].id===H);return W?t.redirect(302,cn.assemblerRedirectUrl({assemblerUrl:W,code:e.params.code,q:e.query.q,secret:a})):t.status(503).send("assembler line unavailable")}let O=cn.pickAssembler(B,e.params.code,e.query.q);if(O)return t.redirect(302,cn.assemblerRedirectUrl({assemblerUrl:O,code:e.params.code,q:e.query.q,secret:a}));Date.now()-zm>6e4&&(zm=Date.now(),console.warn("[play-assembler] \u7EC4\u88C5\u7EBF\u5168\u90E8\u4E0D\u5065\u5EB7\uFF0C\u56DE\u9000\u672C\u5730\u7EC4\u88C5:",R.join(",")))}}let r=await Ih(e.params.code);if(!r&&Dd)return t.status(503).send("ledger unavailable");if(!r||r.expiresAt&&new Date(r.expiresAt)<new Date)return t.status(404).send("not found");if(!$e)return t.status(500).send("BOT_TOKEN not configured");let o=await Bh(r,e);if(o?.error)return t.status(404).send(o.error);let c=o?.chunks||Po(r)||[{fileId:r.telegramFileId,chatId:r.chatId,messageId:r.messageId}],u=o?.size??(r.sizeBytes!=null?Number(r.sizeBytes):null),p=Ib(c,u||0,yr),f=u??p.reduce((R,B)=>R+B,0);t.setHeader("Content-Type",o?"video/mp4":Nb(r.fileName,r.mimeType)),t.setHeader("Content-Disposition",`inline; filename*=UTF-8''${encodeURIComponent(Jr(o?.fileName||r.fileName))}`),t.setHeader("Accept-Ranges","bytes"),t.setHeader("X-Accel-Buffering","no"),t.setHeader("Cache-Control",o?"public, max-age=3600":"public, max-age=86400, immutable");let w=`"${r.shortCode}-${o?.quality||"orig"}-${f}"`;if(t.setHeader("ETag",w),!e.headers.range&&e.headers["if-none-match"]===w)return t.status(304).end();try{t.socket?.setNoDelay(!0)}catch{}if(!f){if(e.method==="HEAD")return t.end();try{for(let R of c){let B=await Qr(R.fileId,R.chatId??r.chatId,R.messageId,R.backup).catch(()=>null);if(!B)throw new Error("chunk fetch failed");let H=B.body.getReader();for(;;){let{done:O,value:W}=await H.read();if(O)break;try{Mt.recordPlay(W.byteLength)}catch{}t.write(Buffer.from(W))||await new Promise(X=>t.once("drain",X))}}t.end()}catch(R){console.error("play error:",R.message),t.end()}return}let k=Rb(e.headers.range,f)||(e.method==="GET"&&f>Dm?{start:0,end:Dm-1}:null);if(k==="invalid")return t.setHeader("Content-Range",`bytes */${f}`),t.status(416).send("range not satisfiable");let{start:S,end:N}=k||{start:0,end:f-1};if(k&&(t.status(206),t.setHeader("Content-Range",`bytes ${S}-${N}/${f}`)),t.setHeader("Content-Length",String(N-S+1)),e.method==="HEAD")return t.end();try{t.flushHeaders()}catch{}let T=new AbortController;t.on("close",()=>{t.writableEnded||T.abort()});try{let R=Ob(p,S,N),B=_=>({start:_.offset,end:_.offset+_.length-1}),H=(_,K,Z)=>{let te=c[_.index];return Qr(te.fileId,te.chatId??r.chatId,te.messageId??r.messageId,te.backup,B(_),Z||T.signal,K).catch(()=>null)},O=async _=>{let K=null;for(let Z of[{},{backupFirst:!0},{copyOnly:!0}]){let te=new AbortController,oe=setTimeout(()=>te.abort(),25e3),M=()=>te.abort();T.signal.addEventListener("abort",M,{once:!0});try{let z=await H(_,Z,te.signal);if(!z)throw new Error("chunk "+(_.index+1)+" fetch failed");let re=Buffer.from(await z.arrayBuffer()),D=z._rangeHonored?re.subarray(0,_.length):re.subarray(_.offset,_.offset+_.length);if(D.length<_.length)throw new Error("chunk "+(_.index+1)+" short read");let Y=c[_.index];if(_.offset===0&&Y?.sha256&&Number(Y.size)===_.length&&It.createHash("sha256").update(D).digest("hex")!==Y.sha256)throw new Error("chunk "+(_.index+1)+" sha256 mismatch");return D}catch(z){if(K=z,T.signal.aborted)throw z}finally{clearTimeout(oe),T.signal.removeEventListener("abort",M)}}throw K||new Error("chunk "+(_.index+1)+" fetch failed")},W=async _=>{if(t.destroyed)throw new Error("client gone");for(let K=0;K<_.length;K+=256*1024){if(t.destroyed)throw new Error("client gone");let Z=_.subarray(K,K+256*1024);try{Mt.recordPlay(Z.length)}catch{}t.write(Z)||await new Promise(te=>t.once("drain",te))}},X=2,U=new Map,ke=_=>{if(_<R.length&&!U.has(_)){let K=O(R[_]);K.catch(()=>{}),U.set(_,K)}},F=_=>{for(let K=_+1;K<=Math.min(_+X,R.length-1);K++)ke(K)};for(let _=0;_<R.length;_++){if(t.destroyed)return;if(_>0&&F(_),U.has(_)){let K=await U.get(_);U.delete(_),await W(K)}else{let K=R[_],Z=!0,te=0;for(let oe of[{},{backupFirst:!0},{copyOnly:!0}]){if(te>=K.length)break;let M={...K,offset:K.offset+te,length:K.length-te},z=new AbortController,re=setTimeout(()=>z.abort(),25e3),D=()=>z.abort();T.signal.addEventListener("abort",D,{once:!0});try{let Y=await H(M,oe,z.signal);if(!Y)continue;let ce=await Bb(Y.body.getReader(),Y._rangeHonored?0:M.offset,M.length,async G=>{await W(G),Z&&(Z=!1,F(_))}).catch(()=>0);te+=ce}finally{clearTimeout(re),T.signal.removeEventListener("abort",D)}}if(te<K.length)throw new Error("chunk "+(K.index+1)+" short read")}}t.end()}catch(R){if(!T.signal.aborted){console.error("play error:",R.message);let B=String(R.message||"").match(/chunk (\d+)/);if(B&&!o&&se){let H=Number(B[1])-1;qe.ensureAutoRepair(r.shortCode,[H]).catch(()=>{})}}try{t.end()}catch{}}});de.get(__d("X0cOoYNyNUoVVQ=="),ft,async(e,t)=>{let a=await qt.list(200).catch(()=>null);if(!a)return t.status(503).json({error:"\u8D26\u672C\u6682\u65F6\u6162\uFF0C\u81EA\u52A8\u91CD\u8BD5"});t.json(a.map(r=>({code:r.shortCode,name:r.fileName,size:r.sizeBytes?.toString()??null,downloads:r.downloads,url:ta(r.shortCode,e),createdAt:r.createdAt,downloadWorker:r.downloadWorker||null})))});de.delete(__d("X0cOoYNyNUoVVVHyz3s4Qw=="),async(e,t)=>{if(!Qn(e))return t.status(401).json({error:"\u9700\u8981\u7BA1\u7406\u5BC6\u7801"});let a=await qt.remove(e.params.code);t.json({ok:!!a})});de.all(__d("X1YXpss="),(e,t)=>{if(t.setHeader("Access-Control-Allow-Origin","*"),t.setHeader("Access-Control-Allow-Methods","GET, HEAD, OPTIONS"),t.setHeader("Access-Control-Allow-Headers","*"),t.setHeader("Timing-Allow-Origin","*"),t.setHeader("Cache-Control","no-store"),e.method==="OPTIONS")return t.status(204).end();t.json({ok:!0,t:Date.now()})});var Ns={at:0,ok:!1};de.all("/asm-health",async(e,t)=>{if(t.setHeader("Access-Control-Allow-Origin","*"),t.setHeader("Cache-Control","no-store"),Date.now()-Ns.at<2e4)return t.status(Ns.ok?200:503).json({ok:Ns.ok,db:Ns.ok,cached:!0});let a=!1;if(se)try{await Promise.race([se.$queryRaw`SELECT 1`,new Promise((r,o)=>setTimeout(()=>o(new Error("db timeout")),4e3))]),a=!0}catch{}Ns={at:Date.now(),ok:a},t.status(a?200:503).json({ok:a,db:a})});de.post(__d("X0cOoYNwM1EeShGpyDkwTx5D"),ft,(e,t)=>{let a=String(e.body?.id||"local");if(a!=="local"&&a!=="was"&&!Fd().some(r=>r.id===a))return t.status(400).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u4E0D\u5B58\u5728"});x.downloadLineId=a==="was"?"local":a;try{Me()}catch{}Ma().catch(()=>{}),t.json({ok:!0,id:x.downloadLineId,name:ia()?ia().name:"\u534E\u76DB\u987F\uFF08\u672C\u673A\u76F4\u8FDE\uFF09"})});de.all("/dl-fetch",async(e,t)=>{try{let a=Buffer.from(String(e.query.u||""),"base64url").toString("utf8"),r=Number(e.query.exp||0),o=String(e.query.sig||"")===qd(a,r)||!!gn&&String(e.query.sig||"")===gl(a,r);if(!a||!r||r<Date.now()||!o)return t.status(403).send("\u94FE\u63A5\u7B7E\u540D\u65E0\u6548\u6216\u5DF2\u8FC7\u671F");let c=new URL(a);if(!/^https?:$/.test(c.protocol))return t.status(400).send("\u53EA\u652F\u6301 http/https \u76F4\u94FE");let u=c.hostname.toLowerCase();if(u==="localhost"||u.endsWith(".local")||u.endsWith(".internal")||/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(u)||/^172\.(1[6-9]|2\d|3[01])\./.test(u))return t.status(400).send("\u4E0D\u80FD\u53D6\u5185\u7F51\u5730\u5740");let p={"User-Agent":"Mozilla/5.0"};e.headers.range&&(p.Range=e.headers.range),e.headers["if-range"]&&(p["If-Range"]=e.headers["if-range"]);let f=await fetch(a,{method:e.method==="HEAD"?"HEAD":"GET",headers:p,redirect:"follow"});for(let k of["content-type","content-length","content-range","accept-ranges","content-disposition","etag","last-modified"]){let S=f.headers.get(k);S&&t.setHeader(k,S)}if(t.status(f.status),e.method==="HEAD"||!f.body)return t.end();let w=f.body.getReader();for(e.on("close",()=>w.cancel().catch(()=>{}));;){let{done:k,value:S}=await w.read();if(k)break;t.write(Buffer.from(S))||await new Promise(N=>t.once("drain",N))}t.end()}catch(a){t.headersSent?t.end():t.status(502).send("\u53D6\u6E90\u5931\u8D25\uFF1A"+a.message)}});function xl(e){let t=String(process.env.CF_HTTP_KEY||x.cfHttpKey||""),a=String(e.headers["x-cf-http-key"]||"");if(!t||a.length!==t.length)return!1;try{return It.timingSafeEqual(Buffer.from(a),Buffer.from(t))}catch{return!1}}de.post(__d("X0cOoYN3OgsYUgq4g3cwRxlL"),async(e,t)=>{if(!xl(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{t.json(await qe.cfClaim())}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYN3OgsYUgq4g3c0Ux5N"),il.raw({type:"*/*",limit:"5mb"}),async(e,t)=>{if(!xl(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let a=await qe.cfChunk(String(e.headers["x-task-id"]||""),Number(e.headers["x-offset"]),Buffer.isBuffer(e.body)?e.body:Buffer.alloc(0),{totalSize:Number(e.headers["x-total-size"])||null,name:e.headers["x-file-name"]?decodeURIComponent(String(e.headers["x-file-name"])):"",speedKbs:Number(e.headers["x-speed-kbs"])||0,contentType:String(e.headers["x-source-content-type"]||"")});t.status(a.status).json(a.body)}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYN3OgsYUgq4g3I1SBlVFg=="),async(e,t)=>{if(!xl(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let a=await qe.cfFinish(String(e.body?.taskId||""),{totalSize:Number(e.body?.totalSize)||null,name:String(e.body?.name||"")});t.status(a.status).json(a.body)}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYN3OgsYUgq4g3I9Txw="),async(e,t)=>{if(!xl(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let a=await qe.cfFail(String(e.body?.taskId||""),String(e.body?.error||""));t.status(a.status).json(a.body)}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYNwM1EeShGpyDkrSQJNG7o="),(e,t)=>{if(!Qn(e)||!Er(e))return t.status(401).json({error:"\u5148\u767B\u5F55"});let a=String(e.body?.route||"auto");if(!["auto","was","vps-us","idx","idx-tw","idx-fr","vela-hk","cf-http","vps-film","uk-test"].includes(a))return t.status(400).json({error:"\u4E0B\u8F7D\u673A\u5668\u4E0D\u5BF9"});x.downloadWorkerRoute=a;try{Me()}catch{}Ma().catch(()=>{}),t.json({ok:!0,route:a,name:a==="vps-us"?"\u7F8E\u56FDVPS\u7B2C\u4E09\u7EBF":a==="idx-tw"?"idx\u8DEF\u7EBF-tw":a==="idx-fr"?"idx\u8DEF\u7EBF-fr":a==="vela-hk"?"\u9999\u6E2F\u7EBF":a==="cf-http"?"cf-http\u7EBF":a==="vps-film"?"\u{1F3AC} \u5F71\u89C6VPS\u7EBF":a==="uk-test"?"\u65E7\u91D1\u5C71\u7EBF":a==="idx"?"IDX\u8BD5\u7528\u7EBF":a==="was"?"\u534E\u76DB\u987F\u539F\u7EBF":"\u81EA\u52A8\u5206\u6D41"})});function Dh(){let e=x;try{e=JSON.parse(Ye.readFileSync(Md,"utf8"))}catch{}return e}de.post(__d("X0cOoYN2M0kEVQq6zWRxRRZB"),(e,t)=>{if(!cl(e.headers["x-bootstrap-token"]).ok)return t.status(403).json({error:"forbidden"});t.set("Cache-Control","no-store"),t.json(Dh())});var $d=ty();de.post(__d("X0cOoYNkPU8CCx2kzX0x"),(e,t)=>{if(t.set("Cache-Control","no-store"),!$d.allowIp(String(e.ip||"")))return t.status(429).json({pending:!0});if($d.claim(String(e.body?.code||""))!=="approved")return t.json({pending:!0});t.json(Dh())});de.post(__d("X0cOoYNkPU8CCx+43GYzUBU="),(e,t)=>{if(!cl(e.headers["x-bootstrap-token"]).ok)return t.status(403).json({error:"forbidden"});if(!$d.approve(String(e.body?.code||"")))return t.status(400).json({error:"bad code"});t.json({ok:!0})});de.post(__d("X0cOoYNnNEcUSQnlwHE4QRVUU7vFczJDFA=="),async(e,t)=>{if(!cl(e.headers["x-bootstrap-token"]).ok)return t.status(403).json({error:"forbidden"});if(da)return t.status(400).json({error:"\u5F71\u5B50\u8D26\u672C\u53EA\u5728\u4E3B\u63A7\u8DD1"});let a=String(e.body?.action||""),r=String(e.body?.slot||"slot1");try{let o;if(a==="backup-channel-fetch"){let u=pe.channels?.partMessageIds?.primary,p=Array.isArray(u)&&u.length?u:[pe.channels?.messageIds?.primary].filter(Boolean);if(!$e||!p.length||!Rt)return t.status(404).json({error:"\u9891\u9053\u5907\u4EFD\u6D88\u606F\u8BB0\u5F55\u7F3A\u5931"});let f=[],w="";for(let N of p){let T=await Nt("forwardMessage",{chat_id:Rt,from_chat_id:Oe,message_id:N}),R=T?.result?.document;if(!R?.file_id)return t.status(502).json({error:"\u8F6C\u53D1\u53D6\u6587\u4EF6\u5931\u8D25",part:f.length+1,parts:p.length});try{let B=await Nt("getFile",{file_id:R.file_id}),H=B?.result?.file_path;if(!H)return t.status(502).json({error:"getFile \u5931\u8D25",size:R.file_size||null,tgError:B?.description||null});let O=await fetch(`https://api.telegram.org/file/bot${$e}/${H}`);if(!O.ok)return t.status(502).json({error:"\u4E0B\u8F7D\u5907\u4EFD\u5931\u8D25 "+O.status,part:f.length+1,parts:p.length});let W=Buffer.from(await O.arrayBuffer());if(R.file_size&&W.length!==R.file_size)return t.status(502).json({error:"\u5206\u5377\u957F\u5EA6\u4E0D\u7B26",part:f.length+1,got:W.length,want:R.file_size});w||(w=R.file_name||""),f.push(W)}finally{T.result?.message_id&&Nt("deleteMessage",{chat_id:Rt,message_id:T.result.message_id}).catch(()=>{})}}let k=Buffer.concat(f),S=pe.lastFile||w.replace(/\.part\d+of\d+$/,"")||"ledger-backup.tgfsbak";return t.setHeader("Content-Disposition","attachment; filename="+S),t.setHeader("Content-Type","application/octet-stream"),t.setHeader("X-Backup-File",S),t.setHeader("X-Backup-Parts",String(p.length)),t.setHeader("X-Backup-Counts",JSON.stringify(pe.lastCounts||{})),t.setHeader("X-Backup-Last-Ok-At",pe.lastOkAt||""),t.send(k)}if(a==="backup-verify"){let u=await gy("signed",e.body?.file||null,e.body?.sha256||null);return t.json({ok:!!(u&&u.ok),verify:u})}if(a==="backup-fetch"||a==="backup-now"){if(a==="backup-now")return pe.running||Fs("manual").catch(()=>{}),t.json({ok:!0,running:!0,lastFile:pe.lastFile});let u=Ye.readdirSync(ca).filter(N=>N.endsWith(".tgfsbak")).sort().reverse();if(!u.length)return t.status(404).json({error:"\u8FD8\u6CA1\u6709\u5907\u4EFD"});let p=Pt.basename(String(e.body?.file||"")),f=p?u.find(N=>N===p):u[0];if(!f)return t.status(404).json({error:"\u672C\u5730\u6CA1\u6709\u8FD9\u4EFD\u5907\u4EFD\uFF1A"+p});let w=Ye.readFileSync(Pt.join(ca,f)),k=Math.max(0,Math.min(w.length,Number(e.body?.offset)||0)),S=Number(e.body?.length)>0?Number(e.body.length):w.length-k;return t.setHeader("Content-Disposition","attachment; filename="+f),t.setHeader("Content-Type","application/octet-stream"),t.setHeader("X-Backup-File",f),t.setHeader("X-Backup-Total",String(w.length)),t.setHeader("X-Backup-Counts",JSON.stringify(pe.lastCounts||{})),t.setHeader("X-Backup-Last-Ok-At",pe.lastOkAt||""),t.send(w.subarray(k,k+S))}if(a==="save"){let u=String(e.body?.shadowDatabaseUrl||"").trim();if(!u)return t.status(400).json({error:"\u7F3A\u8FDE\u63A5\u4E32"});o=await Ke.save(u,r,{accountHint:e.body?.accountHint})}else if(a==="aiven-fetch")o=await Ke.saveFromAiven({slotId:r,project:e.body?.project,service:e.body?.service,token:e.body?.aivenToken,accountHint:e.body?.accountHint});else if(a==="import")o=Ke.startImport(r);else if(a==="rotate"){let u=String(e.body?.group||"").toUpperCase(),p=(u==="A"?["slot1","slot2","slot3","slot4"]:u==="B"?["slot5","slot6","slot7","slot8"]:Array.isArray(e.body?.slots)?e.body.slots:[]).map(String).filter(w=>/^slot[1-8]$/.test(w)).slice(0,4);if(!p.length)return t.status(400).json({error:"\u6CA1\u9009\u69FD"});let f=Ke.health().slots.filter(w=>!p.includes(w.id)&&(w.state==="verified"||w.state==="connected"));return f.length<1?t.status(400).json({error:"\u53E6\u4E00\u8FB9\u6CA1\u6709\u6821\u9A8C\u901A\u8FC7\u7684\u5907\u4EFD\uFF0C\u62D2\u7EDD\u8F6E\u6362"}):((async()=>{for(let w of p)try{await Ke.importSnapshot(w)}catch{}})(),t.json({ok:!0,rotating:p,kept:f.map(w=>w.id),shadow:Ke.health()}))}else if(a==="lines-add"){let{name:u,host:p}=js(e.body?.name,e.body?.host),f=Array.isArray(x.customLines)?x.customLines:[];return f.some(w=>String(w.host).toLowerCase()===p.toLowerCase())?t.json({ok:!0,msg:"\u5DF2\u5B58\u5728",lines:f.length}):(x.customLines=[...f,{id:"custom-"+It.randomBytes(4).toString("hex"),name:u,host:p}],Me(),Ma().catch(()=>{}),t.json({ok:!0,lines:x.customLines.length}))}else if(a==="lines-rename"){let{name:u,host:p}=js(e.body?.name,e.body?.host);if(Sr({name:u}))return t.status(400).json({error:"\u8FD9\u4E2A\u540D\u5B57\u5DF2\u9000\u5F79"});let f=Array.isArray(x.customLines)?x.customLines:[],w=f.find(S=>String(S.host).toLowerCase()===p.toLowerCase());if(!w)return t.status(404).json({error:"\u6CA1\u8FD9\u6761\u7EBF"});let k=w.name;return w.name=u,Me(),await Ma().catch(()=>{}),t.json({ok:!0,oldName:k,name:u,lines:f.length})}else if(a==="status")o=Ke.health();else return a==="integrate"?(Re.running||tu().catch(()=>{}),t.json({ok:!0,shadow:Ke.health(),integrate:Re})):t.status(400).json({error:"\u52A8\u4F5C\u4E0D\u5BF9"});let c=null;if(a==="save"||a==="aiven-fetch")try{await Ma(),c=!0}catch{c=!1,vl()}t.json({ok:!0,shadow:o,integrate:Re,configPersisted:c})}catch(o){t.status(400).json({error:Yn(o.message,e.body?.shadowDatabaseUrl)})}});de.get(__d("X04bqcBgNA=="),async(e,t)=>{Ud(),(!Ka.infoAt||Date.now()-Date.parse(Ka.infoAt)>3e5)&&Zi().catch(()=>{}),vt&&(!Gr.infoAt||Date.now()-Date.parse(Gr.infoAt)>3e5)&&el().catch(()=>{}),Yd();let a=(u,p,f)=>Promise.race([Promise.resolve(u).catch(()=>f),new Promise(w=>setTimeout(()=>w(f),p))]);(!qa.body||Date.now()-qa.at>=3e4)&&!_d&&!Hr&&(_d=(async()=>{let u=await a(qe.taskCounts(),3e3,null),p=await a(Vn.healthAsync(),3e3,null),f=await a(Sl(),3e3,null),w=await a(qt.dupStats(),2e3,null);qa={at:Date.now(),body:{counts:u||qa.body?.counts||{byStatus:{},last:null},testLine:p||qa.body?.testLine||Vn.health(),trafficAll:f||qa.body?.trafficAll||Et.body,shareDup:w??qa.body?.shareDup??null}}})().catch(()=>{}).finally(()=>{_d=null}));let r=qa.body?.counts||{byStatus:{},last:null},o=r.byStatus||{},c=r.last||null;t.json({ok:!0,prisma:!!se,bot:!!$e,botUsername:Tt||null,bot2:!!vt,bot2Username:$a||null,bot2Owner:!!hn,webhook2Info:Gr.info,storageChat:!!Oe,storageKind:br(),storageTitle:Gt||null,ownerChat:!!Rt,dualChannel:ul(),backupChat:!!Pe,backupTitle:aa||null,addressChat:Kn(),addressTitle:la||null,mirror:{running:He.running,total:He.total,done:He.done,failed:He.failed,startedAt:He.startedAt,finishedAt:He.finishedAt,lastError:He.lastError||null,errors:He.errors},configured:!!se&&!!$e,readyForWebUpload:!!se&&!!$e&&!!Oe,offline:(()=>{let u=qe.health();delete u.streamTasks;let p=((qa.body?.trafficAll||Et.body)?.lines||[]).find(f=>f.id==="idx-ts-probe");return{...u,sourceProbeLine:u.sourceProbeLine||p&&p.probe||null,tasks:o,lastTask:c}})(),testLine:qa.body?.testLine||Vn.health(),mem:Wa,traffic:Mt.sample(),trafficAll:qa.body?.trafficAll||Et.body,dbProvider:Ga(process.env.DATABASE_URL||x.databaseUrl||""),dbPoolLimit:Us,configSync:gr,ledgerPromote:{available:!0,allowAivenProduction:dl(),hasRollback:!!x.prevDatabaseUrlEnc},shadowLedger:Ke.health(),ledgerIntegrate:{running:Re.running,stage:Re.stage,startedAt:Re.startedAt,finishedAt:Re.finishedAt,file:Re.file,counts:Re.counts,results:Re.results,newestComplete:Re.newestComplete,lastError:Re.lastError||null},ledgerBackup:{lastOkAt:pe.lastOkAt,lastFile:pe.lastFile,counts:pe.lastCounts,channelOk:pe.channelOk,channels:pe.channels,running:pe.running,verify:x.ledgerBackupVerify||null,stage:pe.stage||null,stageStartedAt:pe.stageStartedAt||null,bootBackupDelayMs:rl,pending:x.ledgerBackupPending||null,...pe.lastError?{lastError:pe.lastError}:{}},transcode:Jn.health(),shareDup:qa.body?.shareDup??null,webhookHost:Vd||x.publicHost||null,linkHost:wn,webhookInfo:Ka.info,webhookInfoAt:Ka.infoAt,lastUpdates:Ka.lastUpdates,customLines:Gn().length,movieRefresh:{...dn,...(()=>{let u=gh();return{configured:!!(u.base&&u.key),urlConfigured:!!u.base,keyConfigured:!!u.key}})()},downloadLine:ia()?ia().name:"local",panelLock:bn(),workerId:ba,workerMode:Yt,standby:eo,downloadWorkerRoute:x.downloadWorkerRoute||"auto",bundleVersion:process.env.BUNDLE_VERSION||null,mainTrafficGuard:eu(),playAssembler:dh(),signatureOk:process.env.SIGNATURE_OK==="1"?!0:process.env.SIGNATURE_OK==="0"?!1:null,memMB:Math.round(process.memoryUsage().rss/1048576),heapMB:Math.round(process.memoryUsage().heapUsed/1048576),uptimeS:Math.round(process.uptime()),eventLoopDelayMs:Ro?{mean:Math.round(Ro.mean/1e6),p99:Math.round(Ro.percentile(99)/1e6),max:Math.round(Ro.max/1e6)}:null,...Xa?{prismaError:Xa}:{}})});function zo(e){let t=String(process.env.MOVIE_REFRESH_KEY||x.movieRefreshKey||""),a=String(e.headers[__d("CAsMrcpmOVUYCxWt1Q==")]||"");if(!t||a.length!==t.length)return!1;try{return It.timingSafeEqual(Buffer.from(a),Buffer.from(t))}catch{return!1}}var Ry=new Map;de.post(__d("X0cOoYNkM1UEQwzl32AzVBU="),async(e,t)=>{try{if(!zo(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});if(!$e||!Oe)return t.status(503).json({error:"\u6E90\u7AD9\u673A\u5668\u4EBA/\u9891\u9053\u672A\u914D\u7F6E"});if(e.body?.dataBase64){let o=Buffer.from(String(e.body.dataBase64),"base64");if(!o.length||o.length>4*1024*1024)return t.status(400).json({error:"\u56FE\u7247\u5927\u5C0F\u4E0D\u5BF9\uFF08\u6700\u59274MB\uFF09"});let c=o[0]===255&&o[1]===216,u=o[0]===137&&o[1]===80,p=o.slice(0,4).toString()==="RIFF"&&o.slice(8,12).toString()==="WEBP";if(!c&&!u&&!p)return t.status(400).json({error:"\u53EA\u6536 JPG/PNG/WebP \u56FE\u7247"});let f=u?"png":p?"webp":"jpg",w=u?"image/png":p?"image/webp":"image/jpeg",k="poster-custom-"+It.createHash("sha256").update(o).digest("hex").slice(0,16)+"."+f,S=await jo(o,k,w);return t.json({ok:!0,...S})}let a=new URL(String(e.body?.url||""));if(a.protocol!=="https:"||a.hostname!=="image.tmdb.org"||!/^\/t\/p\/(w342|w500|w780|w1280)\//.test(a.pathname))return t.status(400).json({error:"\u53EA\u6536 TMDB \u6D77\u62A5/\u80CC\u666F\u56FE\u5730\u5740"});let r=await Kb(Ry,a.pathname,async()=>{let o=await fetch(a,{signal:AbortSignal.timeout(3e4)});if(!o.ok)throw new Error("TMDB \u56FE\u7247\u4E0B\u8F7D\u5931\u8D25 "+o.status);let c=Buffer.from(await o.arrayBuffer());if(!c.length||c.length>4*1024*1024)throw new Error("\u56FE\u7247\u5927\u5C0F\u4E0D\u5BF9");let u="poster-"+It.createHash("sha256").update(a.pathname).digest("hex").slice(0,16)+".jpg";return jo(c,u,"image/jpeg")});t.json({ok:!0,...r})}catch(a){t.status(500).json({error:String(a.message||a).slice(0,200)})}});de.get(__d("X0cOoYNkM1UEQwzlyn0wQw=="),async(e,t)=>{try{if(!zo(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});let a=String(e.query.fileId||"");if(!a)return t.status(400).json({error:"\u7F3A fileId"});let r=null;try{r=e.query.backup?JSON.parse(String(e.query.backup)):null}catch{}let o=await Qr(a,e.query.chatId||null,e.query.messageId?Number(e.query.messageId):null,r,null,null);if(!o)return t.status(404).json({error:"\u6D77\u62A5\u5206\u7247\u53D6\u4E0D\u5230"});let c=Buffer.from(await o.arrayBuffer());t.setHeader("Content-Type","image/jpeg"),t.setHeader("Cache-Control","private, max-age=604800"),t.end(c)}catch(a){t.headersSent||t.status(500).json({error:String(a.message||a).slice(0,200)})}});de.get(__d("X0cOoYNyNUodCwyn22dxVRhHDK3I"),async(e,t)=>{if(!zo(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let a=await se.fileShare.findMany({orderBy:{createdAt:"desc"},select:{shortCode:!0,fileName:!0,mimeType:!0,sizeBytes:!0,createdAt:!0,expiresAt:!0,telegramFileUniqueId:!0,downloadWorker:!0}}),r=[];try{r=await se.$queryRawUnsafe('SELECT "key","fileId","chatId","messageId","backup","sizeBytes" FROM "MoviePosterShard"')}catch{}t.json({ok:!0,rows:a.map(o=>({...o,sizeBytes:o.sizeBytes==null?null:Number(o.sizeBytes)})),posterShards:r.map(o=>({...o,messageId:o.messageId==null?null:Number(o.messageId),sizeBytes:o.sizeBytes==null?null:Number(o.sizeBytes)}))})}catch(a){t.status(503).json({ok:!1,error:String(a.message||a).slice(0,160)})}});de.get(__d("X0cOoYNkMEcJCxKhwnEvCwNOH7rJcA=="),(e,t)=>{if(!zo(e))return t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});let a=Gn().map(r=>({name:r.name,base:`https://${r.host}`,cc:r.cc,country:r.country,city:r.city,note:r.note}));t.json({ok:!0,lines:a})});var ou=e=>Qn(e)&&Er(e)||ao(e.body?.adminPassword);de.get(__d("X0cOoYN4NUgVVQ=="),async(e,t)=>{if(!ou(e))return t.status(401).json({error:"\u9700\u8981\u5148\u767B\u5F55\u6216\u586B\u7BA1\u7406\u5BC6\u7801"});let a=(await to().catch(()=>Gn())).filter(r=>r.custom);t.json({ok:!0,lines:a})});de.post(__d("X0cOoYN4NUgVVQ=="),async(e,t)=>{try{if(!ou(e))return t.status(401).json({error:"\u7BA1\u7406\u5BC6\u7801\u4E0D\u5BF9\uFF08\u6216\u5148\u767B\u5F55\u9996\u9875\u518D\u6DFB\u52A0\uFF09"});let{name:a,host:r}=js(e.body?.name,e.body?.host);if(Sr({name:a}))return t.status(400).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u5DF2\u5254\u9664\uFF0C\u4E0D\u518D\u6DFB\u52A0"});let o=Array.isArray(x.customLines)?x.customLines:[];if(o.some(w=>String(w.host).toLowerCase()===r.toLowerCase()))return t.status(400).json({error:"\u8FD9\u4E2A\u57DF\u540D\u5DF2\u7ECF\u52A0\u8FC7\u4E86"});if(hl().some(w=>w.host&&w.host.toLowerCase()===r.toLowerCase()))return t.status(400).json({error:"\u8FD9\u4E2A\u57DF\u540D\u662F\u5DF2\u6709\u7EBF\u8DEF\uFF0C\u4E0D\u7528\u91CD\u590D\u52A0"});let c={id:"custom-"+It.randomBytes(4).toString("hex"),name:a,host:r};x.customLines=[...o,c],Array.isArray(x.deletedSeedCustomLineHosts)&&(x.deletedSeedCustomLineHosts=x.deletedSeedCustomLineHosts.filter(w=>String(w).toLowerCase()!==r.toLowerCase())),Me(),Ma().catch(()=>{});let u={ok:!1,error:"\u6CA1\u8FDE\u901A"},p=Date.now();try{let w=new AbortController,k=setTimeout(()=>w.abort(),8e3),S=await fetch(`https://${r}/ping?r=${Date.now()}`,{signal:w.signal,redirect:"follow"});clearTimeout(k);let N=await S.json().catch(()=>null);u=S.ok&&N?.ok?{ok:!0,ms:Date.now()-p}:{ok:!1,error:`\u5916\u90E8\u57DF\u540D\u8FD4\u56DE HTTP ${S.status}\uFF0C\u53CD\u4EE3\u53EF\u80FD\u6CA1\u8F6C\u53D1\u5230\u6E90\u7AD9`}}catch(w){u={ok:!1,error:w.name==="AbortError"?"\u8FDE\u63A5\u8D85\u65F6\uFF088\u79D2\uFF09":w.message}}let f=(await to().catch(()=>[])).find(w=>w.id===c.id)||{...c,country:"\u5916\u90E8\u7EBF\u8DEF"};t.json({ok:!0,line:f,test:u})}catch(a){t.status(400).json({error:a.message})}});de.delete(__d("X0cOoYN4NUgVVVHyxXA="),(e,t)=>{if(!ou(e))return t.status(401).json({error:"\u7BA1\u7406\u5BC6\u7801\u4E0D\u5BF9\uFF08\u6216\u5148\u767B\u5F55\u9996\u9875\u518D\u5220\u9664\uFF09"});let a=Array.isArray(x.customLines)?x.customLines:[],r=a.find(c=>String(c.id)===e.params.id),o=a.filter(c=>String(c.id)!==e.params.id);if(o.length===a.length)return t.status(404).json({error:"\u8FD9\u6761\u7EBF\u8DEF\u4E0D\u5B58\u5728"});if(x.customLines=o,r&&String(x.downloadLineId||"")===String(r.id)&&(x.downloadLineId="local"),r&&String(r.id).startsWith("custom-seed-")){let c=Array.isArray(x.deletedSeedCustomLineHosts)?x.deletedSeedCustomLineHosts:[];c.some(u=>String(u).toLowerCase()===String(r.host).toLowerCase())||(x.deletedSeedCustomLineHosts=[...c,String(r.host)])}Me(),Ma().catch(()=>{}),t.json({ok:!0})});de.get(__d("X1UbvNlk"),async(e,t)=>{let a=[];try{a=Ye.readdirSync(ca).filter(w=>w.endsWith(".tgfsbak")).sort().reverse().slice(0,14)}catch{}let r=(await to().catch(()=>Gn())).filter(w=>w.custom),o=Ke.health(),c=o.slots.map(w=>`<details class="foldslot"><summary><b>${be(w.label)}</b> <small>${be(w.accountHint||"")} \u72B6\u6001 ${be(w.state)}${w.sameAsProduction?"\uFF08\u5C31\u662F\u751F\u4EA7\u5E93\uFF0C\u8F6E\u6362\u81EA\u52A8\u8DF3\u8FC7\uFF09":""} \u6821\u9A8C ${w.verifyOk?"\u901A\u8FC7":"\u672A\u901A\u8FC7/\u672A\u5BFC\u5165"} \u6587\u4EF6 ${(w.counts&&w.counts.FileShare)??"-"} \u4E0A\u6B21\u540C\u6B65 ${w.lastSyncAt?be(w.lastSyncAt.slice(0,16).replace("T"," ")):"\u65E0"}${w.lastError?" \u274C"+be(w.lastError):""}</small></summary>
    <label><small>\u8D26\u53F7\u5907\u6CE8\uFF08\u5982 example@gmail.com\uFF0C\u53EA\u8BB0\u8D26\u53F7\u4E0D\u8BB0\u5BC6\u7801\uFF09</small></label><input name="shHint_${w.id}" value="${be(w.accountHint||"")}" autocomplete="off">
    <label><small>\u8FDE\u63A5\u4E32\uFF08\u7559\u7A7A=\u4E0D\u6539\uFF1B\u586B clear=\u6E05\u9664\u672C\u69FD\uFF09</small></label><input type="password" name="shUrl_${w.id}" placeholder="postgres://\u2026aivencloud.com\u2026?sslmode=require" autocomplete="off">
    <button type="button" data-shact="save" data-slot="${w.id}" data-slotlabel="${be(w.label)}">\u4FDD\u5B58\u672C\u69FD</button><button type="button" data-shact="import" data-slot="${w.id}">\u540C\u6B65\u6821\u9A8C\u672C\u69FD</button><button type="button" data-shact="check" data-slot="${w.id}">\u56DE\u653E\u68C0\u67E5</button><button type="button" data-shact="promote" data-slot="${w.id}">\u5207\u672C\u69FD\u4E3A\u751F\u4EA7</button>
    <details><summary><small>\u81EA\u52A8\u586B\u5165\uFF08\u4E0D\u7528\u624B\u586B\u957F\u4E32\uFF09\uFF1AAiven API</small></summary>
    <label><small>Aiven \u9879\u76EE\u540D</small></label><input name="shProj_${w.id}" placeholder="\u5982 example-111d" autocomplete="off">
    <label><small>Aiven \u670D\u52A1\u540D</small></label><input name="shSvc_${w.id}" placeholder="\u5982 pg-724b54b" autocomplete="off">
    <label><small>Aiven API token\uFF08\u53EA\u7528\u4E00\u6B21\u53D6\u8FDE\u63A5\u4E32\uFF0C\u4E0D\u4FDD\u5B58\uFF09</small></label><input type="password" name="shTok_${w.id}" autocomplete="off">
    <button type="button" data-shact="aiven-fetch" data-slot="${w.id}" data-slotlabel="${be(w.label)}" data-configured="${w.configured?1:0}">API \u81EA\u52A8\u586B\u5165\u672C\u69FD</button></details></details>`).join(""),u=o.slots.filter(w=>w.configured).length,p=o.slots.filter(w=>w.verifyOk).length,f=(w,k)=>`<div class="row"><span>${k}</span><span>${w?"\u2705 \u5DF2\u914D\u7F6E":"\u274C \u672A\u914D\u7F6E"}</span></div>`;t.send(Zr("\u914D\u7F6E",`<div class="topbar"><div class="brand"><img class="logo" src="${no}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span></div><nav class="nav"><a href="/">\u56DE\u9996\u9875</a></nav></div><div class="card">
    ${f(!!se,"Prisma \u6570\u636E\u5E93")}${f(!!$e,"\u7535\u62A5\u673A\u5668\u4EBA")}${f(!!vt,"\u7B2C\u4E8C\u5165\u53E3\u673A\u5668\u4EBA"+($a?" @"+be($a):"")+"\uFF08\u53EA\u53D1\u5730\u5740\u4E0B\u8F7D\uFF09")}${f(!!Oe,"\u5206\u7247\u5B58\u6863\uFF1A"+Bo())}${f(ul(),"\u53CC\u9891\u9053\u5907\u4EFD\uFF1A"+Vr())}${f(Kn(),"\u5730\u5740\u9891\u9053\uFF08\u53EA\u6536\u5730\u5740\uFF09\uFF1A"+Fr())}${f(bn(),"\u9762\u677F\u7B2C\u4E8C\u5C42\u9501\uFF1A"+(bn()?"\u5DF2\u542F\u7528\uFF08\u767B\u5F55\u540E\u8FD8\u8981\u8F93\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF09":"\u672A\u542F\u7528\uFF08\u5728\u4E0B\u9762\u8BBE\u7F6E\uFF09"))}${f(!!se,"\u751F\u4EA7\u8D26\u672C\uFF1A"+Ga(process.env.DATABASE_URL||x.databaseUrl||"")+(Ga(process.env.DATABASE_URL||x.databaseUrl||"")==="aiven"?"\uFF08Aiven \u5DF2\u662F\u751F\u4EA7\u8D26\u672C\uFF0C\u5F71\u5B50\u540C\u6B65\u5DF2\u505C\uFF09":"\uFF08Aiven \u53EA\u662F\u5F71\u5B50\uFF0C\u672A\u5207\u751F\u4EA7\uFF09"))}${f(Ke.health().configured,"Aiven \u5F71\u5B50\u8D26\u672C\uFF1A"+Ke.health().state+(Ke.health().verifyOk?"\uFF0C\u6821\u9A8C\u901A\u8FC7":""))}${f(!!pe.lastOkAt,"\u8D26\u672C\u5907\u4EFD\uFF1A"+(pe.lastOkAt?"\u4E0A\u6B21 "+pe.lastOkAt.slice(0,16).replace("T"," ")+" UTC":"\u8FD8\u6CA1\u5907\u8FC7\uFF08\u5F00\u673A\u540E\u81EA\u52A8\u5907\uFF09"))}
    ${Xa?`<p><small>\u274C Prisma \u6CA1\u8FDE\u4E0A\uFF1A${be(Xa)}</small></p>`:""}
    <form id="f">
      <label><small>${On()?"\u7BA1\u7406\u5BC6\u7801\uFF08\u9A8C\u8BC1\u8EAB\u4EFD\uFF0C\u53EA\u5B58\u54C8\u5E0C\u4E0D\u5B58\u660E\u6587\uFF09":"\u8BBE\u7F6E\u7BA1\u7406\u5BC6\u7801\uFF08\u81F3\u5C114\u4F4D\uFF0C\u8BB0\u4F4F\u5B83\uFF09"}</small></label>
      <input type="password" name="adminPassword" required autocomplete="current-password">
      <label><small>\u{1F511} \u6539\u7BA1\u7406\u5BC6\u7801\uFF08\u53EF\u9009\uFF0C\u81F3\u5C114\u4F4D\uFF1B\u586B\u4E86\u5C31\u6362\u65B0\u5BC6\u7801\uFF0C\u65E7\u767B\u5F55\u81EA\u52A8\u5931\u6548\u8981\u91CD\u65B0\u767B\u5F55\uFF0C\u65E7\u5907\u4EFD\u4ECD\u7528\u65E7\u5BC6\u7801\u89E3\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="newAdminPassword" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="new-password">
      <label><small>${Ga(process.env.DATABASE_URL||x.databaseUrl||"")==="aiven"?"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D Aiven\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u5207\u56DE Supabase \u7528\u4E0B\u9762 Aiven \u5361\u7684\u56DE\u6EDA\u6309\u94AE\uFF0C\u522B\u624B\u586B\u957F\u4E32\uFF09":Yt?"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D\u672A\u63A5\u8D26\u672C\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u4E0B\u8F7D\u7EBF/\u6D4B\u8BD5\u7EBF\u76F4\u63A5\u586B\u4E3B\u63A7\u751F\u4EA7 Aiven \u4E32\uFF0C\u7BA1\u7406\u5BC6\u7801\u4E00\u8D77\u586B\u4FDD\u5B58\uFF09":"\u751F\u4EA7\u8D26\u672C\u8FDE\u63A5\u4E32\uFF08\u5F53\u524D Supabase\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u26A0\uFE0F Aiven \u662F\u5F71\u5B50\u8D26\u672C\uFF0C\u4E0D\u8981\u586B\u8FD9\u91CC\uFF0C\u586B\u4E0B\u9762\u5F71\u5B50\u5361\uFF09"}</small></label>
      <input type="password" name="databaseUrl" placeholder="postgres://\u2026aivencloud.com\u2026?sslmode=require" autocomplete="off">
      <label><small>\u673A\u5668\u4EBA BOT_TOKEN\uFF08@BotFather \u7ED9\u7684\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="botToken" placeholder="123456:ABC\u2026" autocomplete="off">
      <label><small>\u7B2C\u4E8C\u5165\u53E3\u673A\u5668\u4EBA BOT_TOKEN\uFF08\u53EF\u9009\uFF0C\u5982 @xlooop_bot \u5728 @BotFather \u91CC\u7684 token\uFF1B\u586B\u4E86\u5B83\u4E5F\u80FD\u79C1\u804A\u53D1\u78C1\u529B/\u7535\u9A74/\u8FC5\u96F7/http \u5730\u5740\u548C\u79CD\u5B50\u6392\u961F\u4E0B\u8F7D\uFF0C\u5B8C\u6210\u5730\u5740\u56DE\u5B83\u79C1\u804A\uFF1B\u5206\u7247\u4ECD\u5B58\u4E3B\u673A\u5668\u4EBA\u9891\u9053\u3002\u6CE8\u610F\uFF1A\u6BCF\u4E2A\u673A\u5668\u4EBA\u53EA\u80FD\u6709\u4E00\u4E2A webhook\uFF0C\u4FDD\u5B58\u540E\u5B83\u7684 webhook \u4F1A\u6539\u7ED1\u5230\u8FD9\u91CC\uFF0C\u539F\u6765\u7ED1\u5728\u522B\u5904\u7684\u670D\u52A1\u5C31\u6536\u4E0D\u5230\u5B83\u7684\u6D88\u606F\u4E86\uFF0C\u786E\u8BA4\u5B83\u6CA1\u5728\u522B\u5904\u7528\u518D\u586B\u3002\u7559\u7A7A=\u4E0D\u6539\uFF0C\u586B clear=\u89E3\u9664\u63A5\u5165\uFF09</small></label>
      <input type="password" name="botToken2" placeholder="123456:ABC\u2026 \u6216 clear" autocomplete="off">
      <label><small>\u5206\u7247\u5B58\u6863\u9891\u9053/\u7FA4 chat id\uFF08\u8D1F\u6570 id\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF1B\u66F4\u7B80\u5355\uFF1A\u5EFA\u9891\u9053\u540E\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF0C\u4F1A\u81EA\u52A8\u5207\u6362\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\uFF09</small></label>
      <input name="storageChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u7B2C\u4E8C\u5907\u4EFD\u9891\u9053 chat id\uFF08\u9632\u4E00\u4E2A\u9891\u9053\u88AB\u5C01\uFF1B\u7559\u7A7A=\u4E0D\u6539\u3002\u66F4\u7B80\u5355\uFF1A\u518D\u5EFA\u4E00\u4E2A\u79C1\u5BC6\u9891\u9053\u628A\u673A\u5668\u4EBA\u52A0\u4E3A\u7BA1\u7406\u5458\uFF0C\u4F1A\u81EA\u52A8\u63A5\u4E3A\u5907\u4EFD\u9891\u9053\u5E76\u540E\u53F0\u955C\u50CF\u65E7\u5206\u7247\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\u3002\u4E24\u4E2A\u9891\u9053\u81EA\u52A8\u5220\u9664\u90FD\u8981\u5173\u95ED\uFF09</small></label>
      <input name="backupChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u5730\u5740\u9891\u9053 chat id\uFF08\u53EA\u6536\u5B8C\u6210\u5730\u5740\u3001\u4E0D\u5B58\u5206\u7247\uFF1B\u7559\u7A7A=\u4E0D\u6539\u3002\u66F4\u7B80\u5355\uFF1A\u5EFA\u79C1\u5BC6\u9891\u9053\u8D77\u540D\u5E26\u300C\u5730\u5740\u300D\uFF08\u5982 \u2121example\u673A\u5668\u4EBA-\u5730\u5740\uFF09\u3001\u628A\u673A\u5668\u4EBA${Tt?" @"+be(Tt):""}\uFF08\u8BA4\u51C6\u8FD9\u4E2A\u7528\u6237\u540D\uFF0C\u522B\u52A0\u540C\u540D\u7684\u5176\u4ED6\u673A\u5668\u4EBA\uFF09\u52A0\u4E3A\u7BA1\u7406\u5458\u7ED9\u53D1\u6D88\u606F\u6743\u9650\uFF0C\u4F1A\u81EA\u52A8\u63A5\u901A\uFF0C\u4E0D\u7528\u586B\u8FD9\u91CC\uFF0C\u4E5F\u4E0D\u4F1A\u62A2\u4E3B/\u5907\u4EFD\u9891\u9053\uFF09</small></label>
      <input name="addressChatId" placeholder="-1001234567890" autocomplete="off">
      <label><small>\u{1F512} \u9762\u677F\u7B2C\u4E8C\u5C42\u5BC6\u7801\uFF08\u66F4\u7262\u56FA\uFF1A\u767B\u5F55\u7BA1\u7406\u5BC6\u7801\u540E\uFF0C\u8FD8\u8981\u8F93\u8FD9\u4E00\u5C42\u624D\u80FD\u770B\u89C1\u4E0B\u8F7D/\u64AD\u653E/\u7535\u89C6\u53F0\uFF1B\u5206\u4EAB\u94FE\u63A5\u4E0D\u53D7\u5F71\u54CD\u3002\u8BBE\u4E00\u4E2A\u548C\u7BA1\u7406\u5BC6\u7801\u4E0D\u4E00\u6837\u7684\uFF0C\u81F3\u5C114\u4F4D\uFF0C\u8BB0\u7262\u3002\u7559\u7A7A=\u4E0D\u6539\uFF0C\u586B clear=\u6E05\u9664\u7B2C\u4E8C\u5C42\uFF09</small></label>
      <input type="password" name="panelPassword" placeholder="\u7559\u7A7A\u4E0D\u6539 / clear \u6E05\u9664" autocomplete="new-password">
      <label><small>\u{1F310} \u5BF9\u5916\u57DF\u540D\uFF08\u5F53\u524D ${be(wn)}\uFF1B\u5206\u4EAB/\u64AD\u653E/\u4E0B\u8F7D\u5730\u5740\u90FD\u6309\u5B83\u73B0\u62FC\uFF0C\u8D26\u672C\u53EA\u5B58\u77ED\u7801\u3002\u4E07\u4E00\u539F\u57DF\u540D\u88AB\u5C01\uFF0C\u628A\u65B0\u57DF\u540D\u586B\u8FD9\u91CC\u4FDD\u5B58\uFF0C\u5168\u7AD9\u663E\u793A\u81EA\u52A8\u66FF\u6362\uFF0C\u4E0D\u7528\u6539\u8D26\u672C\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input name="linkHost" placeholder="\u5982 new.example.com\uFF08\u4E0D\u7528\u5199 https://\uFF09" autocomplete="off">
      <label><small>\u{1F3AC} \u72EC\u7ACB\u5F71\u89C6\u7AD9\u5730\u5740\uFF08\u5F53\u524D ${x.movieSiteUrl?be(x.movieSiteUrl):"\u672A\u586B"}\uFF1B\u5165\u5E93\u5B8C\u6210\u7ACB\u523B\u89E6\u53D1\u5B83\u81EA\u52A8\u5339\u914D\u6D77\u62A5\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input name="movieSiteUrl" placeholder="https://\u5F71\u89C6\u7AD9\u57DF\u540D" autocomplete="off">
      <label><small>\u{1F3AC} \u5F71\u89C6\u7AD9\u5373\u65F6\u89E6\u53D1\u5BC6\u94A5\uFF08\u5F53\u524D ${x.movieRefreshKey?"\u5DF2\u586B":"\u672A\u586B"}\uFF1B\u4E0E\u5F71\u89C6\u7AD9 /setup \u7684 REFRESH_KEY \u586B\u540C\u4E00\u4E2A\uFF0C\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="movieRefreshKey" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="off">
      <label><small>\u2601\uFE0F cf-http \u4E0B\u8F7D\u7EBF\u5BC6\u94A5\uFF08Cloudflare Worker \u5185\u90E8\u63A5\u53E3\u5BC6\u94A5\uFF0C\u4E0E Worker \u7684 CF_HTTP_KEY secret \u586B\u540C\u4E00\u4E2A\uFF1B\u673A\u5668\u4EBA/\u8D26\u672C\u5BC6\u94A5\u4E0D\u8FDB Worker\u3002\u7559\u7A7A=\u4E0D\u6539\uFF09</small></label>
      <input type="password" name="cfHttpKey" placeholder="\u7559\u7A7A\u4E0D\u6539" autocomplete="off">
      <button>\u4FDD\u5B58\u5E76\u91CD\u542F\u751F\u6548</button>
    </form><p id="out"></p>
    <p><small>\u4FDD\u5B58\u540E\u4F1A\u81EA\u52A8\u5EFA\u8868\u3001\u81EA\u52A8\u628A webhook \u7ED1\u5230\u672C\u57DF\u540D\u3002\u4E4B\u540E\u7ED9\u673A\u5668\u4EBA\u53D1\u6587\u4EF6\uFF0C\u5B83\u5C31\u56DE\u5206\u4EAB\u94FE\u63A5\u3002</small></p></div>
    <div class="card"><div class="sec"><span class="chip">\u{1F5C4}\uFE0F</span>\u8D26\u672C\u5907\u4EFD\uFF08\u9632 Prisma \u51FA\u4E8B\uFF09</div>
    <p><small>\u6BCF 12 \u5C0F\u65F6\u81EA\u52A8\u628A\u8D26\u672C\uFF08\u6587\u4EF6/\u5206\u7247\u8BB0\u5F55\u3001\u79BB\u7EBF\u4EFB\u52A1\u3001\u8F6C\u7801\u6863\u3001\u7535\u89C6\u53F0\uFF09\u548C\u673A\u5668\u4EBA\u914D\u7F6E\u52A0\u5BC6\u5907\u4EFD\u4E00\u4EFD\uFF0C\u5B58\u670D\u52A1\u5668\u6301\u4E45\u5377\u5E76\u53D1\u9001\u5230\u5907\u4EFD\u9891\u9053\u3002Prisma \u88AB\u5220\u65F6\uFF1A\u65B0\u5F00\u4E00\u4E2A Prisma \u5E93\uFF0C\u628A\u76F4\u8FDE\u4E32\u586B\u5230\u4E0A\u9762\u4FDD\u5B58\uFF08\u81EA\u52A8\u5EFA\u8868\uFF09\uFF0C\u518D\u5728\u8FD9\u91CC\u4E0A\u4F20\u9891\u9053\u91CC\u7684\u5907\u4EFD\u6587\u4EF6\u6062\u590D\uFF0C\u53EA\u8865\u7F3A\u5931\u3001\u4E0D\u8986\u76D6\u73B0\u6709\u8BB0\u5F55\u3002\u5907\u4EFD\u7528\u7BA1\u7406\u5BC6\u7801\u52A0\u5BC6\uFF0C<b>\u7BA1\u7406\u5BC6\u7801\u5FD8\u4E86\u5907\u4EFD\u89E3\u4E0D\u5F00</b>\uFF0C\u5BC6\u7801\u8981\u8BB0\u7262\uFF1B\u9891\u9053\u91CC\u7684\u5907\u4EFD\u6587\u4EF6\u522B\u5220\u3002</small></p>
    <p><small id="bkst">${pe.lastOkAt?"\u4E0A\u6B21\u5907\u4EFD\uFF1A"+be(pe.lastFile||"")+"\uFF08"+be(pe.lastOkAt.slice(0,16).replace("T"," "))+" UTC\uFF09":"\u8FD8\u6CA1\u5907\u4EFD\u8FC7\uFF0C\u5F00\u673A 2 \u5206\u949F\u540E\u4F1A\u81EA\u52A8\u5907\u7B2C\u4E00\u4EFD\uFF0C\u4E5F\u53EF\u4EE5\u73B0\u5728\u624B\u52A8\u5907\u3002"}</small></p>
    <form id="bkf">
      <label><small>\u7BA1\u7406\u5BC6\u7801\uFF08\u5DF2\u767B\u5F55\u53EF\u7559\u7A7A\uFF09</small></label>
      <input type="password" name="bkPassword" autocomplete="current-password">
      <button type="button" id="bknow">\u7ACB\u5373\u5907\u4EFD\u4E00\u4EFD</button>
      <button type="button" id="mirrorNow">\u{1FA9E} \u7ACB\u5373\u8865\u5206\u7247\u955C\u50CF</button>
      <button type="button" id="bkdl">\u4E0B\u8F7D\u6700\u65B0\u5907\u4EFD</button>
      <label><small>\u6062\u590D\uFF08\u4E0D\u7528\u4E0A\u4F20\uFF09\uFF1A\u4ECE\u670D\u52A1\u5668\u672C\u5730\u5907\u4EFD\u6062\u590D\uFF0C\u9009\u4E00\u4EFD\u70B9\u6062\u590D\uFF08\u9ED8\u8BA4\u6700\u65B0\uFF09</small></label>
      <select name="bkLocalFile">${a.map((w,k)=>`<option value="${be(w)}">${be(w)}${k===0?"\uFF08\u6700\u65B0\uFF09":""}</option>`).join("")||'<option value="">\u672C\u5730\u8FD8\u6CA1\u6709\u5907\u4EFD</option>'}</select>
      <button type="button" id="bklocal">\u4ECE\u670D\u52A1\u5668\u672C\u5730\u5907\u4EFD\u6062\u590D</button>
      <label><small>\u6216\u6062\u590D\uFF1A\u9009\u62E9\u5907\u4EFD\u6587\u4EF6\uFF08.tgfsbak\uFF0C\u4ECE\u5907\u4EFD\u9891\u9053\u4E0B\u8F7D\u7684\u90A3\u4E2A\uFF09</small></label>
      <input type="file" name="bkFile" accept=".tgfsbak">
      <button type="button" id="bkrestore">\u4E0A\u4F20\u5E76\u6062\u590D\u8D26\u672C</button>
    </form><p id="bkout"></p></div>
    <style>details.foldcard{padding:0}details.foldcard>summary{cursor:pointer;list-style:none;padding:18px;font-weight:800;display:flex;justify-content:space-between;gap:10px;align-items:center}details.foldcard>summary::-webkit-details-marker{display:none}details.foldcard>summary::after{content:'\u5C55\u5F00 \u25BE';font-size:13px;opacity:.75;white-space:nowrap}details.foldcard[open]>summary::after{content:'\u6536\u8D77 \u25B4'}details.foldcard>.foldbody{padding:0 18px 18px}details.foldslot{border:1px solid rgba(140,190,255,.22);border-radius:12px;padding:10px 12px;margin-top:10px}details.foldslot>summary{cursor:pointer}</style>
    <details class="card foldcard" id="shadowCard"><summary><span>\u{1FA9E} Aiven \u591A\u5F71\u5B50\u8F6E\u6362\uFF08\u5F71\u5B50\u8D26\u672C\uFF09</span><small>\u5F71\u5B50 ${u}/${o.slots.length} \u5DF2\u914D\u7F6E \xB7 ${p} \u6821\u9A8C\u901A\u8FC7</small></summary><div class="foldbody">
    <p><small>\u516B\u4E2A\u5F71\u5B50\u69FD\uFF0C\u{1F170}\uFE0FA\u7EC4\u5F71\u5B501-4\u3001\u{1F171}\uFE0FB\u7EC4\u5F71\u5B505-8\uFF0C\u4E3B\u63A7\u6BCF ${o.rotation.intervalHours} \u5C0F\u65F6\u8F6E\u6362\u540C\u6B65\u4E00\u4E2A\uFF08\u53EA\u7528\u672C\u5730\u8D26\u672C\u5907\u4EFD\uFF0C\u4E0D\u62C9\u751F\u4EA7\uFF09\uFF0C\u5404 Aiven \u8D26\u53F7\u5206\u644A\u3002\u6BCF\u4E2A\u5F71\u5B50\u90FD\u662F\u6574\u5957\u5B8C\u6574\u526F\u672C\uFF0C\u4E0D\u662F\u5404\u5B58\u4E00\u70B9\u3002\u69FD1\u65E7\u5F71\u5B50\u82E5\u5C31\u662F\u751F\u4EA7\u5E93\u4F1A\u81EA\u52A8\u8DF3\u8FC7\uFF1B\u65B0\u8D26\u53F7\u586B\u7A7A\u69FD\u3002\u8FDE\u63A5\u4E32\u52A0\u5BC6\u5B58\u3001\u4E0D\u56DE\u663E\u3002\u586B\u6CD5\u4E8C\u9009\u4E00\uFF1A\u2460\u5C55\u5F00\u300C\u81EA\u52A8\u586B\u5165\u300D\u586B\u9879\u76EE\u540D+\u670D\u52A1\u540D+Aiven API token\uFF0C\u4E3B\u63A7\u81EA\u5DF1\u53D6\u8FDE\u63A5\u4E32\uFF08token \u4E0D\u4FDD\u5B58\uFF09\uFF1B\u2461\u6D4F\u89C8\u5668\u63A5\u7BA1\u65F6\u7531\u52A9\u624B\u4ECE Aiven \u63A7\u5236\u53F0\u590D\u5236 Service URI \u7C98\u8FDB\u672C\u69FD\uFF0C\u4F60\u4E0D\u7528\u624B\u586B\u957F\u4E32\u3002\u5207\u751F\u4EA7\uFF1A\u5148\u540C\u6B65\u6821\u9A8C\u672C\u69FD\uFF0C\u8BA1\u6570\u4E0E\u751F\u4EA7\u4E00\u81F4\u624D\u51C6\u5207\uFF0C\u4E0D\u4E00\u81F4\u62D2\u7EDD\uFF1B\u5207\u540E\u5404\u4E0B\u8F7D\u7EBF/\u5F71\u89C6\u7AD9\u8981\u9010\u4E2A\u6362\u540C\u4E00\u4E32\u3002</small></p>
    <p><small><b>\u{1F9E9} \u4E00\u952E\u6574\u5408\u5168\u90E8\u8D26\u672C</b>\uFF1A\u70B9\u4E00\u6B21\uFF0C\u5148\u6574\u5957\u5907\u4EFD\uFF08\u5168\u90E8\u8868+\u914D\u7F6E+\u6D41\u91CF\uFF0C\u53CC\u9891\u9053\uFF09\uFF0C\u518D\u628A\u540C\u4E00\u4EFD\u5B8C\u6574\u7248\u9010\u4E2A\u540C\u6B65\u8FDB\u6BCF\u4E2A\u5F71\u5B50\u5E76\u6821\u9A8C\uFF0C\u6700\u540E\u544A\u8BC9\u4F60\u54EA\u4E00\u69FD\u662F\u6700\u65B0\u5B8C\u6574\u7248\u3002\u8D26\u672C\u5EFA\u518D\u591A\u4E5F\u4E0D\u7528\u9010\u4E2A\u5907\u4EFD\u51D1\uFF0C\u8FC1\u79FB\u65F6\u6574\u5957\u5207\u6700\u65B0\u5B8C\u6574\u7248\u5C31\u884C\u3002</small></p>
    <form id="shf"><label><small>\u7BA1\u7406\u5BC6\u7801\uFF08\u9876\u90E8\u5DF2\u586B\u6216\u5DF2\u767B\u5F55\u53EF\u7559\u7A7A\uFF0C\u53EA\u8BA4\u4E00\u4E2A\uFF1B\u5207\u751F\u4EA7\u5FC5\u987B\u586B\uFF09</small></label><input type="password" name="shPassword" autocomplete="current-password">
    <button type="button" data-shact="integrate">\u{1F9E9} \u4E00\u952E\u6574\u5408\u5168\u90E8\u8D26\u672C</button>
    <button type="button" data-shact="rotate-group" data-group="A">\u{1F501} \u4E00\u952E\u8F6E\u6362\u{1F170}\uFE0FA\u7EC4\uFF08\u5F71\u5B501-4\uFF09</button>
    <button type="button" data-shact="rotate-group" data-group="B">\u{1F501} \u4E00\u952E\u8F6E\u6362\u{1F171}\uFE0FB\u7EC4\uFF08\u5F71\u5B505-8\uFF09</button>
    ${c}
    <button type="button" data-shact="rotate">\u7ACB\u5373\u8F6E\u6362\u540C\u6B65\u4E0B\u4E00\u4E2A</button>${x.prevDatabaseUrlEnc?'<button type="button" id="shrollback">\u5207\u56DE\u65E7\u751F\u4EA7\uFF08\u56DE\u6EDA\uFF09</button>':""}</form><p id="shout"></p></div></details>
    <details class="card foldcard" id="linesCard"><summary><span>\u{1F310} \u81EA\u5B9A\u4E49\u5916\u90E8\u7EBF\u8DEF\uFF08\u5916\u90E8\u64AD\u653E\u7EBF\u8DEF\uFF09</span><small>\u7EBF\u8DEF ${r.length} \u6761</small></summary><div class="foldbody">
    <p><small>\u628A\u5916\u90E8\u8282\u70B9\uFF08\u6BD4\u5982 VPN \u670D\u52A1\u5668\u4E0A\u8DD1\u7684\u53CD\u4EE3\uFF09\u7684\u57DF\u540D\u52A0\u8FDB\u6765\uFF0C\u4FDD\u5B58\u540E\u5206\u4EAB\u9875\u548C\u7535\u89C6\u53F0\u7684\u7EBF\u8DEF\u5217\u8868\u91CC\u5C31\u80FD\u5207\u6362\uFF0C\u5EF6\u8FDF\u771F\u5B9E\u5B9E\u6D4B\u3002\u5916\u90E8\u8282\u70B9\u8981\u5148\u505A\u597D HTTP \u53CD\u4EE3\u8F6C\u53D1\u5230\u6E90\u7AD9 https://${wn}\uFF08\u4FDD\u7559 Range \u548C\u8DEF\u5F84\uFF0C/ping\u3001/p/\u3001/tv/proxy \u90FD\u8981\u80FD\u901A\uFF09\uFF1B\u53EA\u6709 VPN \u6CA1\u6709\u53CD\u4EE3\u662F\u63A5\u4E0D\u8FDB\u6765\u7684\u3002</small></p>
    <div id="clines">${r.map(w=>`<div class="row"><div>${$o(w.cc)}<b>${be(w.name)}</b> <small>${be(w.country)}${w.city?" \xB7 "+be(w.city):""}${w.ip?" \xB7 "+be(w.ip):""}</small><br><small>https://${be(w.host)}${w.note?" \xB7 "+be(w.note):""}</small></div><button type="button" data-delline="${be(w.id)}" data-linename="${be(w.name)}" data-linehost="${be(w.host)}">\u5220\u9664</button></div>`).join("")||"<p><small>\u8FD8\u6CA1\u6709\u81EA\u5B9A\u4E49\u7EBF\u8DEF\uFF0C\u5728\u4E0B\u9762\u6DFB\u52A0\u3002</small></p>"}</div>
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
            if(ig.finishedAt){const