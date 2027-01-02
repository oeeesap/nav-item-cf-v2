25BE</span></div>'
          +'<div class="fold-body'+(tOpen?' open':'')+'" id="trafficLinesBody">'
          +(tlines||'<div class="rrow"><span>\u5404\u7EBF\u6D41\u91CF\u5F85\u4E0A\u62A5\uFF0C\u62C9\u65B0\u4EE3\u7801\u540E\u81EA\u52A8\u6C47\u603B</span></div>')
          +'<small>\u53E3\u5F84\uFF1A\u2B07\u4E0B\u8F7D=\u4E0B\u6587\u4EF6\uFF0C\u2B06\u4E0A\u4F20=\u5206\u7247\u4E0A\u4F20\u7535\u62A5\uFF0C\u4E24\u8005\u90FD\u8BA1\uFF0C\u540C\u4E00\u6587\u4EF6\u7ECF\u4E00\u6761\u7EBF\u4E0B\u8F7D+\u4E0A\u4F20\u7EA62\u500D\uFF1B\u6BCF\u6761\u7EBF\u53EA\u7B97\u81EA\u5DF1\u7F51\u5361\uFF0C\u4E3B\u63A7\u6C47\u603B\u4E0D\u91CD\u590D\u52A0\u3002\u65E7\u91D1\u5C71\u65E5\u5C01\u98765GB\u6309\u5B83\u672C\u673A\u7F51\u5361\u4E0D\u53D8\u3002</small></div></div>';
        if(window.__thtml!==__thtml){window.__thtml=__thtml;$('otraffic').innerHTML=__thtml;}}
      if(j.tasksStale){ // \u8D26\u672C\u6162\u67E5\u7A7A\uFF1A\u6D41\u91CF/\u5254\u9664\u5DF2\u66F4\u65B0\uFF0C\u4EFB\u52A1\u4FDD\u7559\u5DF2\u663E\u793A\uFF08\u9996\u8F7D\u4FDD\u7559\u300C\u52A0\u8F7D\u4E2D\u300D\uFF09\uFF0C\u7EDD\u4E0D\u6E32\u67D3\u62100\u9501\u6B7B\uFF082026-12-25\uFF09
        otaskerr.innerHTML='<small>\u26A0\uFE0F \u8D26\u672C\u6682\u65F6\u6162\uFF0C\u4EFB\u52A1\u5217\u8868\u81EA\u52A8\u91CD\u8BD5\u4E2D\uFF0C\u6570\u636E\u6CA1\u4E22\u2026</small>';
        clearTimeout(window.__ltTimer);window.__ltTimer=setTimeout(()=>loadTasks(true),5000);return;}
      // \u4EFB\u52A1\u6392\u5E8F\uFF08\u7528\u6237\u5B9A\uFF09\uFF1A\u6B63\u5728\u4E0B\u8F7D/\u8F6C\u5B58\u7684 5 \u6761\u7F6E\u9876\uFF0C\u5176\u540E\u6392\u961F\u3001\u6682\u505C\u3001\u5931\u8D25\u3001\u53D6\u6D88\u3001\u5B8C\u6210\uFF1B
      // \u540C\u72B6\u6001\u6309\u7EBF\u8DEF\uFF08\u534E\u76DB\u987F\u2192\u65B0\u52A0\u5761\u2192\u7F8E\u56FDVPS\uFF09+\u521B\u5EFA\u65F6\u95F4+id \u7A33\u5B9A\u6392\u5E8F\uFF0C\u5237\u65B0\u4E0D\u8DF3\u52A8\u3002
      const taskStatusRank={downloading:0,uploading:0,queued:1,paused:2,failed:3,cancelled:4,done:5};
      const taskLineRank={was:0,sin:1,'vps-us':2,idx:3,'idx-tw':4,'idx-fr':5,'vela-hk':6,'cf-http':7,'vps-film':8,'uk-test':9,'idx-ts-download':10,'idx-ts-probe':11};
      const qRank=t=>t.restartPhase==='restart-queued'?0:(t.probeLinePhase==='verified-waiting'||t.probeLinePhase==='verified')?1:t.sourceProbePhase==='rotate-queued'?2:t.retryPhase==='priority-queued'?3:(t.queueDemoted||t.retryPhase==='normal-queued')?5:4;
      const qTime=t=>qRank(t)===5?(Number(t.demotedQueuedAt)||Number(t.retryQueuedAt)||Date.now()):Number(t.restartQueuedAt)||Number(t.probeLineQueuedAt)||Number(t.sourceProbeQueuedAt)||Number(t.retryQueuedAt)||new Date(t.createdAt||0).getTime()||0;
      // \u4E0B\u8F7D/\u8F6C\u5B58\u5185\u5206\u533A\uFF08\u7528\u62372026-12-29\u5B9A\uFF09\uFF1A\u771F\u4E0B\u8F7D\u5168\u90E8\u5728\u6700\u524D\u9762\uFF0C\u7070\u8272\u627E\u6E90\u4E2D\u5168\u90E8\u63A5\u4E0B\u9762\uFF1B
      // \u7EC4\u5185\u4FDD\u6301\u539F\u7EBF\u8DEF+\u521B\u5EFA\u65F6\u95F4\u7A33\u5B9A\u6392\u5E8F\uFF0C\u5176\u4ED6\u72B6\u6001\u987A\u5E8F\u4E0D\u53D8\u3002
      const seekRank=t=>(['downloading','uploading'].includes(t.status)&&t.displayState==='seeking')?1:0;
      const whiteRank=t=>['verified-waiting','verified'].includes(t.probeLinePhase)&&['queued','downloading','uploading'].includes(t.status)?0:1; // \u767D\u8272\u6D4B\u901A\u6392\u6700\u4E0A\u9762\uFF08\u7528\u62372027-01-01\uFF09
      const sortedTasks=[...j.tasks].sort((a,b)=>
        (whiteRank(a)-whiteRank(b))
        ||((taskStatusRank[a.status]??6)-(taskStatusRank[b.status]??6))
        ||(seekRank(a)-seekRank(b))
        ||(a.status==='queued'&&b.status==='queued'?qRank(a)-qRank(b):0)
        ||((taskLineRank[a.worker||a.assignedWorker]??0)-(taskLineRank[b.worker||b.assignedWorker]??0))
        ||(a.status==='queued'&&b.status==='queued'?qTime(a)-qTime(b):new Date(a.createdAt||0)-new Date(b.createdAt||0))
        ||String(a.id).localeCompare(String(b.id)));
      // \u6392\u961F\u5E8F\u53F7\uFF1A\u6309\u5206\u914D\u7EBF\u8DEF\u5185\u6392\uFF08\u51FA\u9519\u4F18\u5148\u91CD\u8BD5\u6700\u524D\uFF0C\u666E\u901A\u91CD\u8BD5\u6309\u5165\u961F\u65F6\u95F4\uFF09\uFF0C\u524D\u9762\u8FD8\u6709\u51E0\u4E2A\u4E00\u76EE\u4E86\u7136
      const queuePos={};{const byLine={};
        sortedTasks.filter(t=>t.status==='queued')
          .sort((a,b)=>qRank(a)-qRank(b)||qTime(a)-qTime(b)||String(a.id).localeCompare(String(b.id)))
          .forEach(t=>{const w=t.assignedWorker||t.worker||'was';byLine[w]=(byLine[w]||0)+1;queuePos[t.id]=byLine[w];});}
      // \u603B\u901F\u5EA6\u53EA\u7531 1 \u79D2\u8F6E\u8BE2\u66F4\u65B0\uFF0C\u4EFB\u52A1\u5217\u8868\u5237\u65B0\u4E0D\u8986\u76D6\uFF0C\u9632\u4E24\u4E2A\u5FEB\u7167\u6253\u67B6\u8DF3\u6570
      const lineName=w=>w==='sin'?'\u65B0\u52A0\u5761\u7EBF':w==='vps-us'?'\u7F8E\u56FDVPS\u7EBF':w==='idx-tw'?'idx\u8DEF\u7EBF-tw':w==='idx-fr'?'idx\u8DEF\u7EBF-fr':w==='vela-hk'?'\u9999\u6E2F\u7EBF':w==='cf-http'?'cf-http\u7EBF':w==='vps-film'?'\u5F71\u89C6VPS\u7EBF':w==='uk-test'?'\u65E7\u91D1\u5C71\u7EBF':w==='idx-ts-probe'?'\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF':w==='idx-ts-download'?'888\u65B0\u589E\u4E0B\u8F7D\u7EBF':w==='idx'?'IDX\u7EBF':'\u534E\u76DB\u987F\u7EBF';
      const taskRow=t=>{const pct=t.status==='done'?100:Math.max(0,Math.min(100,Number(t.progress)||0));
      const seeking=['downloading','uploading'].includes(t.status)&&t.displayState==='seeking';
      const searching=seeking||(['downloading','uploading'].includes(t.status)&&!(pct>0));const queued=t.status==='queued';
      const stCls=seeking?'seeking':(['downloading','uploading','queued','paused','failed','cancelled','done'].includes(t.status)?t.status:'queued');
      const pos=queuePos[t.id]||1;
      const retryWait=t.status==='failed'&&t.retryPhase==='priority-wait';
      const retrySecs=retryWait&&t.retryAt?Math.max(0,Math.ceil((Number(t.retryAt)-Date.now())/1000)):0;
      const retryCountdown=retrySecs>0?'\u7EA6'+Math.floor(retrySecs/60)+'\u5206'+(retrySecs%60)+'\u79D2\u540E\u4F18\u5148\u81EA\u52A8\u91CD\u8BD5':'\u5373\u5C06\u4F18\u5148\u81EA\u52A8\u91CD\u8BD5';
      const prioQ=queued&&t.retryPhase==='priority-queued';
      const normalQ=queued&&t.retryPhase==='normal-queued';
      const demotedQ=queued&&(t.queueDemoted||normalQ);
      const probeQ=queued&&t.sourceProbePhase==='rotate-queued';
      const probeActive=['downloading','uploading'].includes(t.status)&&t.sourceProbePhase==='rotate-active';
      const pausedQ=queued&&!!t.pausedAutoQueue;const probeVerifiedQ=queued&&(t.probeLinePhase==='verified-waiting'||t.probeLinePhase==='verified');const probeVerifiedActive=['downloading','uploading'].includes(t.status)&&(t.probeLinePhase==='verified-waiting'||t.probeLinePhase==='verified');const probeVerified=probeVerifiedQ||probeVerifiedActive;const probeProbing=queued&&t.probeLinePhase==='probing';
      const restartQ=queued&&t.restartPhase==='restart-queued';
      const restartActive=['downloading','uploading'].includes(t.status)&&t.restartPhase==='restart-active';
      const bar='<div class="pbar '+stCls+(probeVerified?' probe-verified':'')+'"><div class="pfill '+(probeVerified?'probe-verified':searching?'searching':stCls)+'" style="width:'+(probeVerifiedQ?100:pct)+'%"></div></div>'
        +'<div class="plabel '+stCls+(probeVerified?' probe-verified':'')+'"><span>'
        +(probeVerifiedActive?'\u{1F680}\u6D4B\u6E90\u901A\u8FC7 \xB7 \u4E0B\u8F7D\u7EBF\u5DF2\u63A5\u4F4F \xB7 '+lineName(t.worker)+' \xB7 \u6D4B\u901F '+(t.probeLineSpeedKbs||0)+' KB/s':probeVerifiedQ?'\u{1F680}\u6D4B\u6E90\u901A\u8FC7 \xB7 \u5F85\u6E90\u4F18\u5148\u7B49\u5019\u4E2D \xB7 \u6392\u961F\u7B2C '+pos+' \u4F4D \xB7 '+lineName(t.assignedWorker||t.worker)+' \xB7 \u6D4B\u901F '+(t.probeLineSpeedKbs||0)+' KB/s':probeProbing?'\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF\u6D4B\u6E90\u4E2D '+(t.probeLineAttempts||0)+'/3 \xB7 \u6392\u961F\u7B2C '+pos+' \u4F4D':restartQ?'\u23F3 \u91CD\u542F\u4F18\u5148\u6062\u590D \xB7 \u6392\u961F\u7B2C '+pos+' \u4F4D \xB7 \u524D\u9762\u8FD8\u6709 '+(pos-1)+' \u4E2A \xB7 '+lineName(t.assignedWorker||t.worker)
          :probeQ?'\u{1F50E} \u6362\u7EBF\u627E\u6E90 \xB7 \u6392\u961F\u7B2C '+pos+' \u4F4D \xB7 \u524D\u9762\u8FD8\u6709 '+(pos-1)+' \u4E2A \xB7 '+lineName(t.assignedWorker||t.worker)
          :prioQ?'\u23F3 \u51FA\u9519\u4F18\u5148\u91CD\u8BD5\u6392\u961F\u7B2C '+pos+' \u4F4D \xB7 \u524D\u9762\u8FD8\u6709 '+(pos-1)+' \u4E2A \xB7 '+lineName(t.assignedWorker||t.worker)
          :demotedQ?'\u23F3 \u6392\u961F\u6700\u540E\u9762\u7B2C '+pos+' \u4F4D \xB7 \u524D\u9762\u8FD8\u6709 '+(pos-1)+' \u4E2A \xB7 '+lineName(t.assignedWorker||t.worker)
          :pausedQ?'\u23F3 \u6682\u505C\u81EA\u52A8\u5165\u961F \xB7 \u6392\u961F\u7B2C '+pos+' \u4F4D \xB7 \u524D\u9762\u8FD8\u6709 '+(pos-1)+' \u4E2A \xB7 '+lineName(t.assignedWorker||t.worker)
          :queued?'\u23F3 \u6392\u961F\u7B2C '+pos+' \u4F4D \xB7 \u524D\u9762\u8FD8\u6709 '+(pos-1)+' \u4E2A \xB7 '+lineName(t.assignedWorker||t.worker)
          :probeActive?'\u{1F50E} \u6362\u7EBF\u627E\u6E90\u4E2D \xB7 '+lineName(t.worker)
          :restartActive?'\u2B07\uFE0F \u91CD\u542F\u4F18\u5148\u6062\u590D \xB7 \u65AD\u70B9\u7EED\u4F20 \xB7 '+lineName(t.worker)
          :searching?'\u{1F50E} \u627E\u6E90\u4E2D \xB7 '+lineName(t.worker)
          :t.status==='downloading'?'\u2B07\uFE0F \u6B63\u5728\u4E0B\u8F7D \xB7 '+lineName(t.worker)
          :t.status==='uploading'?'\u{1F4E4} \u8F6C\u5B58\u4E2D \xB7 '+lineName(t.worker)
          :t.status==='paused'?'\u23F8\uFE0F \u5DF2\u6682\u505C':t.status==='done'?'\u2705 \u5DF2\u5B8C\u6210'
          :retryWait?'XXX \u51FA\u9519 \xB7 '+retryCountdown
          :t.status==='failed'?'XXX \u51FA\u9519':'\u{1F6AB} \u5DF2\u53D6\u6D88')
        +'</span><span>'+Math.round(pct)+'%'
        +(['downloading','uploading'].includes(t.status)
          ? ' \xB7 <b class="speedkb">'+(Number(t.speedKBs)>0?Math.round(Number(t.speedKBs)).toLocaleString():'0')+' KB/s</b>'
            +(Number(t.speedKBs)>=1024?' ('+(Number(t.speedKBs)/1024).toFixed(1)+' MB/s)':'')
          : '')
        +'</span></div>';
      const stBadge='<span class="stbadge '+stCls+(probeVerified?' probe-verified':'')+'">'
        +(['downloading','uploading'].includes(t.status)&&!seeking?'<i></i>':'')
        +(probeVerifiedActive?'\u{1F680}\u6D4B\u6E90\u901A\u8FC7\xB7\u5DF2\u63A5\u4F4F\u4E0B\u8F7D':probeVerifiedQ?'\u{1F680}\u6D4B\u6E90\u901A\u8FC7\xB7\u5F85\u6E90\u4F18\u5148\u7B49\u5019':probeProbing?'\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF\u6D4B\u6E90\u4E2D '+(t.probeLineAttempts||0)+'/3':seeking?'\u{1F50E} \u627E\u6E90\u4E2D':restartQ?'\u23F3 \u91CD\u542F\u4F18\u5148\u6062\u590D\u7B2C'+pos+'\u4F4D':restartActive?'\u2B07\uFE0F \u91CD\u542F\u4F18\u5148\u6062\u590D':probeQ?'\u{1F50E} \u6362\u7EBF\u627E\u6E90\u7B2C'+pos+'\u4F4D':probeActive?'\u{1F50E} \u6362\u7EBF\u627E\u6E90\u4E2D':prioQ?'\u23F3 \u4F18\u5148\u91CD\u8BD5\u6392\u961F\u7B2C'+pos+'\u4F4D':demotedQ?'\u23F3 \u6392\u961F\u6700\u540E\u9762\u7B2C'+pos+'\u4F4D'
          :pausedQ?'\u23F3 \u6682\u505C\u81EA\u52A8\u5165\u961F\u7B2C'+pos+'\u4F4D':queued?'\u23F3 \u6392\u961F\u7B2C'+pos+'\u4F4D':retryWait?'XXX \u51FA\u9519 \xB7 2\u5206\u949F\u540E\u4F18\u5148\u91CD\u8BD5':stTxt[t.status]||t.status)+'</span>';
      const badgeWorker=['downloading','uploading'].includes(t.status)?t.worker:(t.assignedWorker||t.worker);
      const wb=badgeWorker==='sin'?'<span class="workerbadge sin"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/sg.png" alt="">\u65B0\u52A0\u5761\u7B2C\u4E8C\u7EBF</span>':badgeWorker==='vps-us'?'<span class="workerbadge vps"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/us.png" alt="">\u7F8E\u56FDVPS\u7B2C\u4E09\u7EBF</span>':badgeWorker==='idx-tw'?'<span class="workerbadge idxtw"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/tw.png" alt="">idx\u8DEF\u7EBF-tw</span>':badgeWorker==='idx-fr'?'<span class="workerbadge idxfr"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/fr.png" alt="">idx\u8DEF\u7EBF-fr</span>':badgeWorker==='vela-hk'?'<span class="workerbadge velahk"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/hk.png" alt="">\u9999\u6E2F\u7EBF</span>':badgeWorker==='cf-http'?'<span class="workerbadge cfhttp">\u2601\uFE0F cf-http\u7EBF</span>':badgeWorker==='vps-film'?'<span class="workerbadge vpsfilm">\u{1F3AC} \u5F71\u89C6VPS\u7EBF</span>':badgeWorker==='uk-test'?'<span class="workerbadge uksfo"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/us.png" alt="">\u65E7\u91D1\u5C71\u7EBF</span>':badgeWorker==='idx-ts-probe'?'<span class="workerbadge probe">\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF</span>':badgeWorker==='idx-ts-download'?'<span class="workerbadge tsdl">888\u65B0\u589E\u4E0B\u8F7D\u7EBF</span>':badgeWorker==='idx'?'<span class="workerbadge idx">IDX\u8BD5\u7528\u7EBF</span>':'<span class="workerbadge was"><img loading="lazy" decoding="async" src="https://flagcdn.com/w40/us.png" alt="">\u534E\u76DB\u987F\u539F\u7EBF</span>';
      const pb=probeVerified?'<span class="probebadge verified">\u{1F680}\u6D4B\u6E90\u901A\u8FC7\xB7'+(probeVerifiedActive?'\u4E0B\u8F7D\u7EBF\u5DF2\u63A5\u4F4F':'\u4F18\u5148\u4E0B\u8F7D')+' \xB7 \u6D4B\u901F '+(t.probeLineSpeedKbs||0)+' KB/s</span>':probeProbing?'<span class="probebadge probing">\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF\u6D4B\u6E90\u4E2D '+(t.probeLineAttempts||0)+'/3</span>':'';return '<div class="row task-'+stCls+(probeVerified?' task-probe-verified':probeProbing?' task-probe-probing':'')+'"><div style="flex:1;min-width:0">'+stBadge+wb+pb+(t.source?'<span class="srcbadge">'+escH(t.source)+'</span>':'')+escH(t.name)+'<br><small>'
      +(probeVerifiedActive?'\u{1F680}\u6D4B\u6E90\u901A\u8FC7 \xB7 '+lineName(t.worker)+'\u5DF2\u63A5\u4F4F\u6B63\u5728\u4E0B\u8F7D\uFF08\u767D\u8272=\u6D4B\u597D\u7684\u5730\u5740\uFF0C\u6D4B\u901F '+(t.probeLineSpeedKbs||0)+' KB/s\uFF09':probeVerifiedQ?'\u{1F680}\u6D4B\u6E90\u901A\u8FC7 \xB7 \u5F85\u6E90\u4F18\u5148\u7B49\u5019\u4E2D \xB7 '+lineName(t.assignedWorker||t.worker)+'\u7B2C '+pos+' \u4F4D\uFF08\u4E0B\u8F7D\u6EE1\u6392\u6700\u524D\uFF0C\u7A7A\u69FD\u4F18\u5148\u4E0B\uFF09':probeProbing?'\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF\u6D4B\u6E90\u4E2D '+(t.probeLineAttempts||0)+'/3\uFF085\u5206\u949F3\u6B21\u65E0\u6548\u5220\uFF09':restartQ?'\u23F3 \u91CD\u542F\u4F18\u5148\u6062\u590D \xB7 '+lineName(t.assignedWorker||t.worker)+'\u7B2C '+pos+' \u4F4D\uFF08\u65AD\u70B9\u7EED\u4F20\uFF09'
        :restartActive?'\u2B07\uFE0F \u91CD\u542F\u4F18\u5148\u6062\u590D \xB7 \u65AD\u70B9\u7EED\u4F20\u4E2D'
        :probeQ?'\u{1F50E} \u6362\u7EBF\u627E\u6E90 \xB7 \u5DF2\u627E\u8FC7'+(t.sourceProbeTried||[]).length+'\u6761\u7EBF\uFF0C\u6362'+lineName(t.assignedWorker||t.worker)+'\u7EE7\u7EED\u627E \xB7 \u7B2C '+pos+' \u4F4D'
        :probeActive?'\u{1F50E} \u6362\u7EBF\u627E\u6E90\u4E2D \xB7 \u5DF2\u627E\u8FC7'+(t.sourceProbeTried||[]).length+'\u6761\u7EBF'
        :prioQ?'\u23F3 \u51FA\u9519\u4F18\u5148\u91CD\u8BD5\u6392\u961F\u4E2D \xB7 '+lineName(t.assignedWorker||t.worker)+'\u7B2C '+pos+' \u4F4D'
        :demotedQ?'\u23F3 \u5DF2\u5206\u914D\u5230\u6392\u961F\u6700\u540E\u9762 \xB7 '+lineName(t.assignedWorker||t.worker)+'\u7B2C '+pos+' \u4F4D\uFF08'+escH(t.demotionReason||'\u53CD\u590D\u51FA\u9519/\u627E\u4E0D\u5230\u6E90')+'\uFF09'
        :pausedQ?'\u23F3 \u6682\u505C\u81EA\u52A8\u5165\u961F \xB7 '+lineName(t.assignedWorker||t.worker)+'\u7B2C '+pos+' \u4F4D\uFF08\u65AD\u70B9\u4FDD\u7559\uFF09'
        :queued?'\u23F3 \u6392\u961F\u4E2D\uFF08\u524D\u9762\u5B8C\u6210\u81EA\u52A8\u5F00\u59CB\uFF09\xB7 '+lineName(t.assignedWorker||t.worker)+'\u7B2C '+pos+' \u4F4D':searching?'\u{1F50E} \u627E\u6E90/\u83B7\u53D6\u6587\u4EF6\u4FE1\u606F\u4E2D\uFF08\u8FD8\u6CA1\u5F00\u59CB\u4E0B\u6587\u4EF6\uFF09'
        :(stTxt[t.status]||t.status)+' \xB7 \u5DF2\u4E0B '+Math.round(pct)+'%')
      +(t.mode==='stream'&&t.status!=='done'?' \xB7 \u8FB9\u4E0B\u8FB9\u8F6C\u5B58':'')
      +(t.uploadedBytes>0&&t.status!=='done'?' \xB7 \u5DF2\u8F6C\u5B58 '+(Number(t.uploadedBytes)/1048576).toFixed(1)+'MB\uFF08'+(t.chunkCount||0)+' \u7247\uFF09':'')
      +(t.size?' \xB7 \u5171 '+(Number(t.size)/1048576).toFixed(1)+'MB':'')
      +(t.error&&!probeVerified?' \xB7 '+escH(t.error):'')+'</small>'+bar+'</div>'
      +'<span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-items:center">'
      +(t.shareCode?'<a class="btn" href="/s/'+t.shareCode+'">\u25B6\uFE0F \u64AD\u653E</a><a class="btn" href="/d/'+t.shareCode+'">\u4E0B\u8F7D</a>':'')
      +'<select class="ops" data-ops="'+escH(t.id)+'" data-name="'+escH(t.name)+'" data-link="'+escH(t.link||'')+'" aria-label="\u4EFB\u52A1\u64CD\u4F5C">'
      +'<option value="">\u64CD\u4F5C\u2026</option>'
      +(['downloading','queued','uploading'].includes(t.status)?'<option value="pause">\u23F8\uFE0F \u6682\u505C\u540E\u81EA\u52A8\u5165\u961F</option>':'')
      +(['paused','cancelled','failed'].includes(t.status)?'<option value="resume">\u25B6\uFE0F \u7EE7\u7EED</option>':'')
      +(['downloading','queued','uploading','paused'].includes(t.status)?'<option value="cancel">\u{1F6AB} \u53D6\u6D88</option>':'')
      +(t.link?'<option value="copy">\u{1F4CB} \u590D\u5236\u539F\u59CB\u5730\u5740</option>':'')
      +'<option value="delete">\u{1F5D1}\uFE0F \u5220\u9664\u4EFB\u52A1</option></select></span></div>'};
      const active=sortedTasks.filter(t=>t.status!=='done'),done=sortedTasks.filter(t=>t.status==='done');
      if(!window.__bulkBusy){const rn=sortedTasks.filter(t=>['cancelled','failed'].includes(t.status)).length;
      const pn=sortedTasks.filter(t=>['downloading','queued','uploading'].includes(t.status)).length;
      const rb=$('resumeAllBtn'),pb=$('pauseAllBtn');
      if(rb){rb.textContent='\u25B6\uFE0F \u4E00\u952E\u5168\u90E8\u4E0B\u8F7D\uFF08'+rn+'\uFF09';rb.disabled=!rn;}
      if(pb){pb.textContent='\u23F8\uFE0F \u4E00\u952E\u5168\u90E8\u6682\u505C\u540E\u81EA\u52A8\u5165\u961F\uFF08'+pn+'\uFF09';pb.disabled=!pn;}}
      const __sy=window.scrollY; // 30\u79D2\u5237\u65B0\u91CD\u7ED8\u51E0\u767E\u884C\u65F6\u4FDD\u4F4F\u6EDA\u52A8\u4F4D\u7F6E\uFF0C\u4E0D\u628A\u4EBA\u5F39\u56DE\u53BB\u6ED1\u4E0D\u5230\u5E95
      const __qlim=window.innerWidth<=560?30:80; // \u624B\u673A\u6392\u961F\u514830\u6761\u9632 DOM \u592A\u91CD\u6ED1\u4E0D\u52A8\uFF0C\u6309\u94AE\u5C55\u5F00\u5168\u90E8
      const __queued=active.filter(t=>t.status==='queued');
      const __live=active.filter(t=>['downloading','uploading'].includes(t.status));
      const __rest=active.filter(t=>!['downloading','uploading','queued'].includes(t.status)); // \u5931\u8D25/\u6682\u505C/\u53D6\u6D88\u4E5F\u9650\u91CF\uFF0C\u5426\u5219\u51E0\u767E\u884C DOM \u6ED1\u5230\u8DEF\u7EBF\u533A\u5C31\u5361\u6B7B
      const __shown=window.__showAllQueued?active:__live.concat(__queued.slice(0,__qlim),__rest.slice(0,__qlim));
      otasks.style.minHeight=otasks.offsetHeight+'px'; // \u91CD\u7ED8\u671F\u95F4\u6491\u4F4F\u9AD8\u5EA6\u9632\u6EDA\u52A8\u4F4D\u7F6E\u88AB\u5939
      // \u4FDD\u6301\u539F\u6392\u5E8F\uFF1A\u6309 active \u539F\u987A\u5E8F\u8FC7\u6EE4
      const __shownSet=new Set(__shown.map(t=>t.id));
      const __lc=j.liveCounts||{total:__live.length,downloading:__live.length,seeking:0,queued:__queued.length};
      const __probeLine=(j.traffic&&j.traffic.lines||[]).find(l=>l.id==='idx-ts-probe')||null;
      const __probe=__probeLine&&__probeLine.probe;
      const __probeOnline=!!(__probeLine&&__probeLine.online);
      const __probeRow='<div class="probe-live-row'+(__probeOnline?'':' offline')+'" aria-label="\u6D4B\u6E90\u4E13\u7EBF\u5B9E\u7EBF"><span class="probe-dot"></span><div class="probe-live-main"><span class="workerbadge probe">\u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF \xB7 \u72EC\u4E00\u65E0\u4E8C</span> <b id="probeLiveTitle">'+(__probeOnline?(__probe&&!__probe.idle?'\u5B9E\u65F6\u6D4B\u6E90\u4E2D':'\u8FDE\u7EED\u8F6E\u6D4B \xB7 \u4E0B\u4E00\u6761\u9A6C\u4E0A\u6D4B'):'\u6D4B\u6E90\u7EBF\u79BB\u7EBF \xB7 \u7B49\u5FC3\u8DF3')+'</b><br><small id="probeLiveDetail">'
        +(__probe&&!__probe.idle?'\u6B63\u5728\u6D4B\uFF1A'+escH(__probe.name||'\u6392\u961F\u5730\u5740')+(__probe.from?'\uFF08'+__probe.from+'\uFF09':'')+(__probe.cycle?' \xB7 \u7B2C'+__probe.cycle+'\u8F6E\u8F6E\u6D4B':' \xB7 \u7B2C'+(__probe.attempts||1)+'/3\u6B21')+' \xB7 ':'\u53EA\u6D4B\u6E90\u4E0D\u4E0B\u8F7D \xB7 \u8FDE\u7EED\u6D4B\u4E0B\u4E00\u6761 \xB7 '+(__probe&&__probe.queue?'\u6392\u961F'+__probe.queue.queued+'\u6761\uFF08\u5DF2\u6D4B\u901A'+__probe.queue.verified+' \xB7 \u5DF2\u653E\u884C'+__probe.queue.exhausted+' \xB7 \u7B49\u91CD\u8BD5'+__probe.queue.waiting+'\uFF09\xB7 ':''))
        +(__probe?'\u26A1 '+(__probe.speedKbs||0)+' KB/s \xB7 \u5DF2\u6D4B'+(__probe.probed||0)+' \xB7 \u6D4B\u901A'+(__probe.verified||0)+' \xB7 \u6CA1\u6E90'+(__probe.failed||0)+' \xB7 \u5220\u9664'+(__probe.deleted||0):'\u7B49\u5F85\u6D4B\u6E90\u72B6\u6001\u4E0A\u62A5')
        +(__probe&&__probe.last?' \xB7 \u4E0A\u6761'+(__probe.last.ok?'\u{1F680}\u6D4B\u901A\u5DF2\u6254\u4E0B\u8F7D\u7EBF \xB7 \u6D4B\u901F '+(__probe.last.speedKbs||0)+' KB/s':'\u6CA1\u627E\u5230\u6E90'):'')
        +'</small></div><div class="probe-live-arrow">\u{1F680}\u6D4B\u901A<br>\u279C \u4E0B\u8F7D\u7EBF\u4F18\u5148</div></div>';
      otasks.innerHTML=('<div class="livecounts">\u2B07\uFE0F \u4E0B\u8F7D\u4E2D '+__lc.total+'\uFF08\u771F\u4E0B\u8F7D '+__lc.downloading+' \xB7 \u{1F50E} \u627E\u6E90\u4E2D '+__lc.seeking+'\uFF09\xB7 \u{1F6F0}\uFE0F\u6D4B\u6E90\u4E13\u7EBF 1\u6761 \xB7 \u23F3 \u6392\u961F '+__lc.queued+'</div>'
      +__probeRow
      +active.filter(t=>__shownSet.has(t.id)).map(taskRow).join('')
      +((__queued.length>__qlim||__rest.length>__qlim)?'<button type="button" id="queueMore" style="width:100%;margin-top:8px">'+(window.__showAllQueued?'\u6536\u8D77\uFF0C\u53EA\u770B\u524D '+__qlim+' \u6761':'\u663E\u793A\u5168\u90E8\uFF08\u6392\u961F '+__queued.length+' \xB7 \u5931\u8D25/\u6682\u505C/\u53D6\u6D88 '+__rest.length+'\uFF0C\u5F53\u524D\u5404\u663E\u793A\u524D '+__qlim+' \u6761\uFF09')+'</button>':''))
      ||'<p><small>\u6CA1\u6709\u8FDB\u884C\u4E2D\u7684\u4EFB\u52A1\u3002\u628A\u78C1\u529B/\u7535\u9A74\u5730\u5740\u7C98\u8D34\u5230\u4E0A\u9762\u6846\u91CC\uFF0C\u70B9\u300C\u5F00\u59CB\u79BB\u7EBF\u4E0B\u8F7D\u300D\uFF1B\u4E0B\u597D\u7684\u4F1A\u81EA\u52A8\u79FB\u5230\u4E0B\u9762\u300C\u5DF2\u4E0B\u8F7D\u5B8C\u6210\u300D\u3002</small></p>';
      const __qm=$('queueMore');if(__qm)__qm.onclick=()=>{window.__showAllQueued=!window.__showAllQueued;loadTasks();};
      $('odoneWrap').style.display=done.length?'':'none';
      $('odoneCnt').textContent=done.length;
      // \u5DF2\u5B8C\u6210\u6298\u53E0\u65F6\u4E0D\u6E32\u67D3\u51E0\u767E\u884C DOM\uFF0C\u5C55\u5F00\u624D\u6E32\u67D3
      $('odone').innerHTML=$('odone').classList.contains('open')?done.map(taskRow).join(''):'<p><small>\u70B9\u4E0A\u9762\u6807\u9898\u5C55\u5F00 '+done.length+' \u6761\u5DF2\u5B8C\u6210</small></p>';
      // \u4E0D scrollTo \u62A2\u6EDA\u52A8\uFF1A\u7535\u62A5 WebView \u91CC\u7A0B\u5E8F\u6EDA\u52A8\u4F1A\u6740\u60EF\u6027\u3001\u50CF\u6ED1\u4E0D\u52A8\uFF1BminHeight \u6491\u8FC7\u4E00\u5E27\u9632\u584C\u9677\u5939\u4F4D
      requestAnimationFrame(()=>{otasks.style.minHeight='';});
      window.__ltLoaded=true;
      }catch(e){otaskerr.innerHTML='<small>\u26A0\uFE0F \u4EFB\u52A1\u5217\u8868\u6682\u65F6\u8BFB\u4E0D\u5230\uFF08'+escH(e.name==='AbortError'?'\u7B49\u592A\u4E45\u6CA1\u56DE\u5E94':e.message)+'\uFF09\uFF0C\u5DF2\u663E\u793A\u7684\u4EFB\u52A1\u5148\u4FDD\u7559\uFF0C3\u79D2\u540E\u81EA\u52A8\u91CD\u8BD5\u3002</small>';
        window.__ltRetry=Math.min(4,(window.__ltRetry||0)+1);
        clearTimeout(window.__ltTimer);window.__ltTimer=setTimeout(()=>loadTasks(true),Math.min(30000,3000*Math.pow(2,window.__ltRetry-1)));}
      finally{window.__ltBusy=false;}}
    const taskOps=async e=>{const sel=e.target.closest('[data-ops]');if(!sel||!sel.value)return;
      const act=sel.value,id=sel.dataset.ops,name=sel.dataset.name||'\u8FD9\u4E2A\u4EFB\u52A1';sel.value='';
      if(act==='copy'){const link=sel.dataset.link;
        try{await navigator.clipboard.writeText(link);oout.textContent='\u2705 \u539F\u59CB\u5730\u5740\u5DF2\u590D\u5236';}
        catch{prompt('\u590D\u5236\u539F\u59CB\u5730\u5740\uFF1A',link);}return;}
      if(act==='cancel'&&!confirm('\u786E\u5B9A\u53D6\u6D88\u4EFB\u52A1\u300C'+name+'\u300D\u5417\uFF1F\u539F\u59CB\u5730\u5740\u4F1A\u4FDD\u7559\uFF0C\u4E4B\u540E\u53EF\u7EE7\u7EED\u3002'))return;
      if(act==='delete'&&!confirm('\u786E\u5B9A\u5220\u9664\u4EFB\u52A1\u300C'+name+'\u300D\u5417\uFF1F\u5220\u4E86\u4EFB\u52A1\u548C\u539F\u59CB\u5730\u5740\u5C31\u6CA1\u4E86\uFF08\u5DF2\u4E0B\u597D\u7684\u6587\u4EF6\u4E0D\u53D7\u5F71\u54CD\uFF09\u3002'))return;
      const label={pause:'\u6682\u505C\u540E\u81EA\u52A8\u5165\u961F',resume:'\u7EE7\u7EED',cancel:'\u53D6\u6D88',delete:'\u5220\u9664'}[act];
      oout.textContent='\u23F3 '+label+'\u4E2D\u2026';
      try{const r=await fetch('/api/offline/'+encodeURIComponent(id)+'/'+act,{method:'POST'});
        const j=await r.json().catch(()=>({}));
        oout.textContent=j.ok?('\u2705 \u5DF2'+label+'\uFF1A'+name):('\u274C '+(j.error||label+'\u5931\u8D25\uFF0C\u670D\u52A1\u5668\u8FD4\u56DE '+r.status));
      }catch(err){oout.textContent='\u274C '+label+'\u5931\u8D25\uFF1A'+err.message}
      loadTasks();};
    const bulkOps=async act=>{if(window.__bulkBusy)return;window.__bulkBusy=true;
      const rb=$('resumeAllBtn'),pb=$('pauseAllBtn');if(rb)rb.disabled=true;if(pb)pb.disabled=true;
      oout.textContent=act==='resume-all'?'\u23F3 \u4E00\u952E\u5168\u90E8\u4E0B\u8F7D\uFF1A\u91CD\u65B0\u6392\u961F\u4E2D\u2026':'\u23F3 \u4E00\u952E\u5168\u90E8\u6682\u505C\u540E\u81EA\u52A8\u5165\u961F\u4E2D\u2026';
      try{const r=await fetch('/api/offline/'+act,{method:'POST'});const j=await r.json().catch(()=>({}));
        oout.textContent=j.ok?(act==='resume-all'
          ?('\u2705 \u5DF2\u4E00\u952E\u5168\u90E8\u4E0B\u8F7D\uFF1A'+j.resumed+' \u4E2A\u91CD\u65B0\u6392\u961F'+(j.skipped?'\uFF0C'+j.skipped+' \u4E2A\u8DF3\u8FC7\uFF08\u5DF2\u5B8C\u6210\u540C\u5730\u5740/\u7A7A\u95F4\u4E0D\u8DB3\u7B49\uFF09':'')+'\uFF0C\u4E09\u7EBF\u540C\u65F6\u4E0B5\u4E2A\u3001\u5176\u4F59\u7D2B\u8272\u6392\u961F')
          :('\u2705 \u5DF2\u4E00\u952E\u5168\u90E8\u6682\u505C\u5E76\u81EA\u52A8\u5165\u961F\uFF1A\u6682\u505C '+j.paused+' \u4E2A\uFF0C\u5DF2\u5165\u961F '+(j.queued||0)+' \u4E2A\uFF0C\u8DE8\u7EBF\u672A\u505C\u5B8C\u7684\u505C\u540E\u81EA\u52A8\u5165\u961F\uFF0C\u65AD\u70B9\u90FD\u4FDD\u7559'))
          :('\u274C '+(j.error||'\u64CD\u4F5C\u5931\u8D25\uFF0C\u670D\u52A1\u5668\u8FD4\u56DE '+r.status));
      }catch(err){oout.textContent='\u274C \u64CD\u4F5C\u5931\u8D25\uFF1A'+err.message}
      window.__bulkBusy=false;loadTasks();};
    if($('resumeAllBtn'))$('resumeAllBtn').onclick=()=>bulkOps('resume-all');
    if($('pauseAllBtn'))$('pauseAllBtn').onclick=()=>bulkOps('pause-all');
    let fcIds=[],fcReIds=[];
    if($('failedCleanupBtn'))$('failedCleanupBtn').onclick=async()=>{
      const box=$('ofailedCleanup');box.style.display='';box.innerHTML='<small>\u23F3 \u7B5B\u9009\u4E2D\u2026</small>';
      try{const r=await fetch('/api/offline/failed-cleanup');const j=await r.json();
        fcIds=(j.items||[]).map(x=>x.id);fcReIds=(j.requeue||[]).map(x=>x.id);
        const fmtD=v=>v?new Date(v).toLocaleString('zh-CN',{hour12:false}):'';
        const rowHtml=x=>'<div style="padding:5px 0;border-bottom:1px solid rgba(128,128,128,.18)">'+escH(x.name)
          +'<br><small>\u{1F550} '+fmtD(x.createdAt)+' \xB7 '+escH(x.error||'')+(x.failures?' \xB7 \u5931\u8D25 '+x.failures+' \u6B21':'')+'</small></div>';
        const rescueHtml=(j.rescueTotal?'<div style="border:1px solid rgba(255,180,60,.5);border-radius:10px;padding:10px;margin-top:8px">'
          +'<b>\u{1F6DF} \u4E2D\u9014\u505C\u4E86\xB7\u5F85\u6551 '+j.rescueTotal+' \u6761\uFF08\u4E0D\u5220\uFF09</b><small>\uFF1A\u5DF2\u7ECF\u4E0B\u8FC7\u4E00\u90E8\u5206/\u8F6C\u5B58\u8FC7\u5206\u7247\uFF0C\u70B9\u300C\u56DE\u5230\u961F\u4F0D\u300D\u65AD\u70B9\u7EED\u4F20\u3001\u81EA\u52A8\u6362\u7EBF\u3002</small>'
          +' <button id="fcRescueAllBtn" type="button">\u25B6\uFE0F \u5168\u90E8\u56DE\u5230\u961F\u4F0D\uFF08'+j.rescueTotal+' \u6761\uFF09</button>'
          +'<div style="max-height:240px;overflow:auto;margin:8px 0;font-size:13px">'
          +(j.rescue||[]).map(x=>'<div style="padding:5px 0;border-bottom:1px solid rgba(128,128,128,.18)">'+escH(x.name)
            +'<br><small>\u{1F550} '+fmtD(x.createdAt)+' \xB7 \u8FDB\u5EA6 '+x.progress+'% \xB7 \u5DF2\u8F6C\u5B58 '+x.uploadedMB+'MB\uFF08'+x.chunkCount+' \u7247\uFF09\xB7 '+escH(x.error||'')+'</small>'
            +(x.sharePageBad?'<br><small>\u26A0\uFE0F \u8FD9\u662F HTML \u5206\u4EAB\u9875\u8BEF\u4E0B\uFF0C\u56DE\u5230\u961F\u4F0D\u5927\u6982\u7387\u8FD8\u4F1A\u5931\u8D25\uFF0C\u5EFA\u8BAE\u5254\u9664\u540E\u91CD\u6295\u771F\u5730\u5740\uFF08\u4E0D\u66FF\u4F60\u5220\uFF0C\u60F3\u8BD5\u4E5F\u80FD\u70B9\uFF09\u3002</small>':'')
            +'<br><button type="button" class="fcRescueBtn" data-id="'+escH(x.id)+'">\u25B6\uFE0F \u56DE\u5230\u961F\u4F0D</button></div>').join('')
          +'</div></div>':'');
        const reHtml=(j.requeueTotal?'<div style="border:1px solid rgba(80,220,160,.5);border-radius:10px;padding:10px;margin-bottom:8px">'
          +'<b>\u{1F6DF} \u53EF\u6551\xB7\u91CD\u65B0\u6392\u961F '+j.requeueTotal+' \u6761</b><small>\uFF1A\u65E7\u7A7A\u95F4\u4E0D\u8DB3/\u7F51\u7EDC\u89E3\u6790\u7C7B/\u6700\u8FD148\u5C0F\u65F6\u521A\u653E\u8FDB\u6765\u7684\uFF0C\u73B0\u5728\u80FD\u4E0B\uFF0C\u4E0D\u5220\u3002\u91CD\u65B0\u6392\u961F\u6392\u961F\u5C3E\u3001\u81EA\u52A8\u5206\u6D41\u3002</small>'
          +' <button id="fcReBtn" type="button">\u25B6\uFE0F \u5168\u90E8\u91CD\u65B0\u6392\u961F\uFF08'+j.requeueTotal+' \u6761\uFF09</button>'
          +'<div style="max-height:260px;overflow:auto;margin:8px 0;font-size:13px">'
          +(j.requeue||[]).map(rowHtml).join('')
          +'</div></div>'
          :'<div style="margin-bottom:8px"><small>\u{1F6DF} \u53EF\u6551\xB7\u91CD\u65B0\u6392\u961F 0 \u6761\u3002</small></div>');
        const delHtml=(j.total?'<div style="border:1px solid rgba(255,90,90,.45);border-radius:10px;padding:10px">'
          +'<b>\u{1F9F9} \u53EF\u5254\u9664 '+j.total+' \u6761</b><small>\uFF1A\u53EA\u5269\u771F\u591A\u6B21\u5931\u8D25\u6B7B\u6E90\uFF08\u8D85\u8FC748\u5C0F\u65F6\u3001\u975E\u7A7A\u95F4\u4E0D\u8DB3/\u7F51\u7EDC\u7C7B\uFF09\u3002\u6709\u8FDB\u5EA6/\u5DF2\u8F6C\u5B58\u5206\u7247/\u5DF2\u5B8C\u6210\u7684\u4E0D\u4F1A\u5220\u3002</small>'
          +'<div style="max-height:260px;overflow:auto;margin:8px 0;font-size:13px">'
          +(j.items||[]).map(rowHtml).join('')
          +'</div><button id="fcDelBtn" type="button">\u{1F5D1}\uFE0F \u5254\u9664\u8FD9 '+j.total+' \u6761</button> '
          +'<button id="fcCloseBtn" type="button">\u5148\u4E0D\u5220</button></div>'
          :'<div><small>\u{1F9F9} \u53EF\u5254\u9664 0 \u6761\uFF0C\u6CA1\u6709\u771F\u6B7B\u6E90\u8981\u6E05\u3002</small> <button id="fcCloseBtn" type="button">\u5173\u95ED</button></div>');
        const allBackTotal=(j.requeueTotal||0)+(j.rescueTotal||0);
        const allHtml=allBackTotal?('<div style="border:1px solid rgba(120,200,255,.55);border-radius:10px;padding:10px;margin-bottom:8px">'
          +'<b>\u25B6\uFE0F \u4E00\u6B21\u6027\u5168\u90E8\u56DE\u5230\u961F\u4F0D '+allBackTotal+' \u6761</b><small>\uFF1A\u53EF\u6551\u91CD\u65B0\u6392\u961F '+(j.requeueTotal||0)+' \u6761 + \u5F85\u6551\u56DE\u5230\u961F\u4F0D '+(j.rescueTotal||0)+' \u6761\uFF0C\u4E00\u6B21\u70B9\u5B8C\uFF0C\u9010\u6761\u590D\u6838\uFF0C\u6709\u8FDB\u5EA6/\u5206\u7247\u7EDD\u4E0D\u5220\u3001\u65AD\u70B9\u7EED\u4F20\u3002</small>'
          +' <button id="fcAllBackBtn" type="button" style="font-size:15px;padding:8px 14px">\u25B6\uFE0F \u4E00\u6B21\u6027\u5168\u90E8\u56DE\u5230\u961F\u4F0D\uFF08'+allBackTotal+' \u6761\uFF09</button></div>'):'';
        box.innerHTML=allHtml+reHtml+rescueHtml+delHtml;
        if($('fcCloseBtn'))$('fcCloseBtn').onclick=()=>{box.style.display='none';};
        if($('fcReBtn'))$('fcReBtn').onclick=async()=>{
          const btn=$('fcReBtn');btn.disabled=true;btn.textContent='\u91CD\u65B0\u6392\u961F\u4E2D\u2026';
          try{const r2=await fetch('/api/offline/failed-requeue',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:fcReIds})});
            const j2=await r2.json().catch(()=>({}));
            box.innerHTML='<small>'+(j2.ok?('\u2705 \u5DF2\u91CD\u65B0\u6392\u961F '+j2.queued+' \u6761'+(j2.skipped?'\uFF0C'+j2.skipped+' \u6761\u590D\u6838\u4E0D\u7B26\u8DF3\u8FC7':'')+'\uFF0C\u6392\u5728\u961F\u5C3E\u81EA\u52A8\u5206\u6D41\u4E0B\u8F7D\u3002'):('\u274C '+(j2.error||'\u91CD\u65B0\u6392\u961F\u5931\u8D25')))+'</small>';
          }catch(e){box.innerHTML='<small>\u274C \u91CD\u65B0\u6392\u961F\u5931\u8D25\uFF1A'+escH(e.message)+'</small>';}
          loadTasks();};
        const rescueBack=async(ids,btn)=>{
          if(btn){btn.disabled=true;btn.textContent='\u56DE\u5230\u961F\u4F0D\u4E2D\u2026';}
          try{const r2=await fetch('/api/offline/rescue-requeue',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids})});
            const j2=await r2.json().catch(()=>({}));
            box.innerHTML='<small>'+(j2.ok?('\u2705 \u5DF2\u56DE\u5230\u961F\u4F0D '+j2.queued+' \u6761'+(j2.skipped?'\uFF0C'+j2.skipped+' \u6761\u590D\u6838\u4E0D\u7B26\u8DF3\u8FC7':'')+'\uFF0C\u65AD\u70B9\u7EED\u4F20\u3001\u6392\u5728\u961F\u5C3E\u81EA\u52A8\u5206\u6D41\u3002\u8FD8\u5269\u5F85\u6551 '+j2.remaining+' \u6761\u3002'):('\u274C '+(j2.error||'\u56DE\u5230\u961F\u4F0D\u5931\u8D25')))+'</small>';
          }catch(e){box.innerHTML='<small>\u274C \u56DE\u5230\u961F\u4F0D\u5931\u8D25\uFF1A'+escH(e.message)+'</small>';}
          loadTasks();};
        box.querySelectorAll('.fcRescueBtn').forEach(b=>{b.onclick=()=>rescueBack([b.dataset.id],b);});
        if($('fcRescueAllBtn'))$('fcRescueAllBtn').onclick=()=>rescueBack((j.rescue||[]).map(x=>x.id),$('fcRescueAllBtn'));
        if($('fcAllBackBtn'))$('fcAllBackBtn').onclick=async()=>{
          const btn=$('fcAllBackBtn');btn.disabled=true;btn.textContent='\u4E00\u6B21\u6027\u56DE\u5230\u961F\u4F0D\u4E2D\u2026';
          try{let q1=0,s1=0,q2=0,s2=0;
            if(fcReIds.length){const r1=await fetch('/api/offline/failed-requeue',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:fcReIds})});
              const j1=await r1.json().catch(()=>({}));if(!j1.ok)throw new Error(j1.error||'\u53EF\u6551\u91CD\u65B0\u6392\u961F\u5931\u8D25');q1=j1.queued||0;s1=j1.skipped||0;}
            const rescueIds=(j.rescue||[]).map(x=>x.id);
            if(rescueIds.length){const r2=await fetch('/api/offline/rescue-requeue',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:rescueIds})});
              const j2=await r2.json().catch(()=>({}));if(!j2.ok)throw new Error(j2.error||'\u5F85\u6551\u56DE\u5230\u961F\u4F0D\u5931\u8D25');q2=j2.queued||0;s2=j2.skipped||0;}
            box.innerHTML='<small>\u2705 \u4E00\u6B21\u6027\u5168\u90E8\u56DE\u5230\u961F\u4F0D '+(q1+q2)+' \u6761\uFF08\u53EF\u6551 '+q1+' + \u5F85\u6551 '+q2+'\uFF09'
              +((s1+s2)?'\uFF0C'+(s1+s2)+' \u6761\u590D\u6838\u4E0D\u7B26\u8DF3\u8FC7':'')+'\uFF0C\u65AD\u70B9\u7EED\u4F20\u3001\u6392\u5728\u961F\u5C3E\u81EA\u52A8\u5206\u6D41\u3002</small>';
          }catch(e){box.innerHTML='<small>\u274C \u4E00\u6B21\u6027\u56DE\u5230\u961F\u4F0D\u5931\u8D25\uFF1A'+escH(e.message)+'</small>';}
          loadTasks();};
        if($('fcDelBtn'))$('fcDelBtn').onclick=async()=>{
          if(!confirm('\u786E\u5B9A\u5254\u9664\u8FD9 '+fcIds.length+' \u6761\u771F\u6B7B\u6E90\u5417\uFF1F\u5220\u4E86\u4EFB\u52A1\u548C\u539F\u59CB\u5730\u5740\u5C31\u6CA1\u4E86\uFF08\u53EF\u6551/\u5F85\u6551/\u6709\u8FDB\u5EA6/\u5DF2\u5B8C\u6210/48\u5C0F\u65F6\u5185\u65B0\u653E\u7684\u90FD\u4E0D\u4F1A\u52A8\uFF09\u3002\u5254\u9664\u540E\u540C\u5730\u5740\u53EF\u91CD\u65B0\u6254\u8FDB\u6765\u4E0B\u8F7D\u3002'))return;
          const btn=$('fcDelBtn');btn.disabled=true;btn.textContent='\u5254\u9664\u4E2D\u2026';
          try{const r2=await fetch('/api/offline/failed-cleanup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:fcIds})});
            const j2=await r2.json().catch(()=>({}));
            box.innerHTML='<small>'+(j2.ok?('\u2705 \u5DF2\u5254\u9664 '+j2.deleted+' \u6761'+(j2.skipped?'\uFF0C'+j2.skipped+' \u6761\u590D\u6838\u4E0D\u7B26\u8DF3\u8FC7':'')+'\uFF0C\u8FD8\u5269\u53EF\u5254\u9664 '+j2.remaining+' \u6761\u3002'):('\u274C '+(j2.error||'\u5254\u9664\u5931\u8D25')))+'</small>';
          }catch(e){box.innerHTML='<small>\u274C \u5254\u9664\u5931\u8D25\uFF1A'+escH(e.message)+'</small>';}
          loadTasks();};
      }catch(e){box.innerHTML='<small>\u274C \u7B5B\u9009\u5931\u8D25\uFF1A'+escH(e.message)+'</small>';}};
    otasks.addEventListener('change',taskOps);
    $('odone').addEventListener('change',taskOps);
    async function submitOffline(link){
      if(!link){oout.textContent='\u274C \u5148\u628A\u78C1\u529B/\u7535\u9A74\u5730\u5740\u7C98\u8D34\u5230\u6846\u91CC';linkInput.focus();return;}
      const btn=$('offlineBtn');btn.disabled=true;btn.textContent='\u63D0\u4EA4\u4E2D\u2026';
      oout.textContent='\u23F3 \u63D0\u4EA4\u4E2D\u2026\u78C1\u529B\u63D0\u4EA4\u540E\u5148\u627E\u6E90\uFF0C0% \u662F\u5728\u7B49\u6E90\u3002';
      oout.scrollIntoView({block:'center',behavior:'smooth'});
      try{const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),600000); // \u591A\u5730\u5740\u65E0\u4E0A\u9650\uFF0C\u9010\u4E2A\u5165\u961F\u53EF\u80FD\u8F83\u4E45
      const r=await fetch('/api/offline',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({link}),signal:ctl.signal});
      clearTimeout(timer);
      const j=await r.json().catch(()=>({}));
      // \u63D0\u4EA4\u6210\u529F\u6E05\u7A7A\u8F93\u5165\u6846\uFF08\u7528\u6237\u8981\u6C42\uFF09\uFF1B\u6709\u9519\u8BEF\u4FDD\u7559\u5730\u5740\u65B9\u4FBF\u6539\u4E86\u518D\u63D0\u4EA4\uFF08\u91CD\u590D\u7684\u4F1A\u81EA\u52A8\u53BB\u91CD\uFF09
      if(j.ok&&!(j.summary&&j.summary.errors))linkInput.value='';
      oout.style.whiteSpace='pre-line';
      oout.textContent=(j.total>1||(j.summary&&(j.summary.errors||j.summary.skippedOwn)))&&j.summaryText?j.summaryText
        :j.ok?(j.alreadyDone?('\u2705 \u8FD9\u4E2A\u5730\u5740\u5DF2\u7ECF\u4E0B\u8F7D\u5B8C\u6210\u4E86\uFF0C\u4E0D\u91CD\u590D\u4E0B\u8F7D\uFF1A'+j.task.name+'\uFF0C\u770B\u4E0B\u9762\u300C\u5DF2\u4E0B\u8F7D\u5B8C\u6210\u300D\u64AD\u653E/\u4E0B\u8F7D'):j.duplicate?('\u2139\uFE0F \u8FD9\u4E2A\u5730\u5740\u5DF2\u7ECF\u5728\u4E0B\u8F7D\u4E86\uFF1A'+j.task.name+'\uFF0C\u770B\u4E0B\u9762\u4EFB\u52A1\u5217\u8868\u8FDB\u5EA6\uFF08\u627E\u6E90\u4E2D 0% \u6B63\u5E38\uFF09'):j.retried?('\u2705 \u4E4B\u524D\u5931\u8D25\u7684\u4EFB\u52A1\u5DF2\u91CD\u65B0\u5F00\u59CB\uFF1A'+j.task.name+'\uFF0C\u5DF2\u4E0B\u90E8\u5206\u7EED\u4F20\uFF0C\u770B\u4E0B\u9762\u4EFB\u52A1\u5217\u8868\u8FDB\u5EA6'):(j.task.status==='queued'?('\u23F3 \u5DF2\u6392\u961F\uFF1A'+j.task.name+'\uFF0C\u524D\u9762\u4EFB\u52A1\u5B8C\u6210\u81EA\u52A8\u5F00\u59CB\uFF08\u6700\u591A2\u4E2A\u540C\u65F6\u4E0B\u8F7D\uFF09\uFF0C\u4E0B\u597D\u540E\u673A\u5668\u4EBA\u4F1A\u56DE\u4E0B\u8F7D\u5730\u5740'):('\u2705 \u5DF2\u63D0\u4EA4\u79BB\u7EBF\u4E0B\u8F7D\uFF1A'+j.task.name+'\uFF0C\u6B63\u5728\u627E\u6E90\uFF080% \u6B63\u5E38\uFF09\uFF0C\u4E0B\u597D\u540E\u673A\u5668\u4EBA\u4F1A\u56DE\u4E0B\u8F7D\u5730\u5740')))
        :('\u274C \u63D0\u4EA4\u5931\u8D25\uFF1A'+(j.error||'\u670D\u52A1\u5668\u8FD4\u56DE '+r.status)+'\u3002\u5730\u5740\u8FD8\u7559\u5728\u6846\u91CC\uFF0C\u53EF\u4EE5\u518D\u70B9\u4E00\u6B21\u3002');
      }catch(err){oout.textContent='\u274C \u63D0\u4EA4\u5931\u8D25\uFF1A'+(err.name==='AbortError'?'\u7B49\u592A\u4E45\u6CA1\u56DE\u5E94':err.message)+'\u3002\u5730\u5740\u8FD8\u7559\u5728\u6846\u91CC\uFF0C\u53EF\u4EE5\u518D\u70B9\u4E00\u6B21\u3002';}
      btn.disabled=false;btn.textContent='\u5F00\u59CB\u79BB\u7EBF\u4E0B\u8F7D';
      await loadTasks();oout.scrollIntoView({block:'center',behavior:'smooth'});}
    of.addEventListener('submit',e=>{e.preventDefault();submitOffline(linkInput.value.trim());});
    tf.onsubmit=async e=>{e.preventDefault();oout.textContent='\u23F3 \u63D0\u4EA4\u79CD\u5B50\u4E2D\u2026';oout.scrollIntoView({block:'center',behavior:'smooth'});
      try{const r=await fetch('/api/offline/torrent',{method:'POST',body:new FormData(tf)});
      const j=await r.json().catch(()=>({}));
      oout.textContent=j.ok?(j.alreadyDone?('\u2705 \u8FD9\u4E2A\u79CD\u5B50\u5DF2\u7ECF\u4E0B\u8F7D\u5B8C\u6210\u4E86\uFF0C\u4E0D\u91CD\u590D\u4E0B\u8F7D\uFF1A'+j.task.name):j.duplicate?('\u2139\uFE0F \u8FD9\u4E2A\u79CD\u5B50\u5DF2\u7ECF\u5728\u4E0B\u8F7D\u4E86\uFF1A'+j.task.name):('\u2705 \u5DF2\u5F00\u59CB\u79BB\u7EBF\u4E0B\u8F7D\u79CD\u5B50\uFF1A'+j.task.name+'\uFF0C\u770B\u4E0B\u9762\u4EFB\u52A1\u5217\u8868\u8FDB\u5EA6')):('\u274C '+(j.error||'\u63D0\u4EA4\u5931\u8D25\uFF0C\u670D\u52A1\u5668\u8FD4\u56DE '+r.status));}
      catch(err){oout.textContent='\u274C \u63D0\u4EA4\u5931\u8D25\uFF1A'+err.message}
      loadTasks();};
    const testOut=$('testOut');
    const fmtTest=t=>{if(!t||t.status==='idle')return '\u6D4B\u8BD5\u7EBF\u7A7A\u95F2\uFF08\u5F53\u524D\u8DEF\u7EBF\uFF1A'+((t&&t.routeLabel)||'\u65E7\u91D1\u5C71')+'\uFF09\uFF1A\u653E\u4E00\u4E2A\u5730\u5740\u70B9\u5F00\u59CB\u6D4B\u8BD5\uFF0C\u9650\u91CF50MB/5\u5206\u949F\u3002';
      const st={queued:'\u23F3 \u7B49\u6D4B\u8BD5\u7EBF\u9886\u53D6',running:'\u{1F9EA} \u6D4B\u8BD5\u4E2D',paused:'\u23F8\uFE0F \u5DF2\u6682\u505C','done-limit':'\u23F9\uFE0F \u5DF2\u8FBE\u9650\u91CF\u81EA\u52A8\u505C',done:'\u2705 \u9650\u91CF\u5185\u4E0B\u5B8C',failed:'XXX \u51FA\u9519'}[t.status]||t.status;
      const parseInfo=t.parse?(t.parse.ok?' \xB7 \u89E3\u6790\u2705 '+escH((t.parse.icon||'')+' '+(t.parse.site||''))+(t.parse.height?' '+t.parse.height+'p':'')+(t.parse.estBytes?' \u7EA6'+(t.parse.estBytes/1048576).toFixed(1)+'MB':'')+(t.parse.durationS?' '+Math.round(t.parse.durationS/60)+'\u5206\u949F':''):' \xB7 \u89E3\u6790\u4E2D '+escH((t.parse.icon||'')+' '+(t.parse.site||''))):'';
      return st+' \xB7 \u8DEF\u7EBF '+escH(t.routeLabel||'\u65E7\u91D1\u5C71')+' \xB7 '+escH(t.name)+parseInfo+' \xB7 \u6E90 '+t.peers+' \xB7 \u901F\u5EA6 '+Math.round(t.speedKBs||0).toLocaleString()+' KB/s'
        +(t.speedKBs>=1024?' ('+(t.speedKBs/1024).toFixed(1)+' MB/s)':'')
        +' \xB7 \u5CF0\u503C '+Math.round(t.peakKBs||0).toLocaleString()+' KB/s \xB7 \u5DF2\u4E0B '+(t.downloaded/1048576).toFixed(1)+'MB/50MB'
        +' \xB7 \u5DF2\u8DD1 '+Math.floor(t.elapsedS/60)+'\u5206'+(t.elapsedS%60)+'\u79D2/5\u5206\u949F'
        +(t.verdict?' \xB7 '+escH(t.verdict):'')+(t.error?' \xB7 '+escH(t.error):'');};
    async function loadTest(){if(window.__ltstBusy)return;window.__ltstBusy=true;try{const r=await fetch('/api/test-line');const j=await r.json().catch(()=>null);
      if(j&&j.ok){testOut.textContent=fmtTest(j.test);
        if(j.test&&j.test.route&&document.activeElement!==$('testRoute'))$('testRoute').value=j.test.route;
        if(j.test&&document.activeElement!==$('testLink')&&!$('testLink').value)$('testLink').value=j.test.link||'';}}catch{}finally{window.__ltstBusy=false;}}
    const testAct=async(act,body)=>{testOut.textContent='\u23F3 \u5904\u7406\u4E2D\u2026';
      try{const r=await fetch('/api/test-line/'+act,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body||{})});
      const j=await r.json().catch(()=>({}));
      testOut.textContent=j.ok?(act==='promote'?'\u2705 \u5DF2\u8F6C\u5165\u6B63\u5E38\u961F\u5217\uFF0C\u770B\u4E0A\u9762\u4EFB\u52A1\u5217\u8868':fmtTest(j.test)):('\u274C '+(j.error||'\u5931\u8D25\uFF0C\u670D\u52A1\u5668\u8FD4\u56DE '+r.status));
      if(j.ok&&act==='delete')$('testLink').value='';
      if(j.ok&&act==='promote'){loadTasks();}}catch(e){testOut.textContent='\u274C '+e.message}
      loadTest();};
    if($('testStart'))$('testStart').onclick=()=>testAct('start',{link:$('testLink').value.trim(),route:$('testRoute').value});
    if($('testRoute'))$('testRoute').onchange=()=>testAct('route',{route:$('testRoute').value});
    if($('testPause'))$('testPause').onclick=()=>testAct('pause');
    if($('testResume'))$('testResume').onclick=()=>testAct('resume');
    if($('testDelete'))$('testDelete').onclick=()=>{if(confirm('\u786E\u5B9A\u5220\u9664\u6D4B\u8BD5\u7EBF\u8FD9\u4E2A\u5730\u5740\u5417\uFF1F\u5220\u4E86\u4E0D\u53EF\u6062\u590D\uFF08\u4E0D\u5F71\u54CD\u6B63\u5E38\u4E0B\u8F7D\u961F\u5217\uFF09\u3002'))testAct('delete');};
    if($('testPromote'))$('testPromote').onclick=()=>testAct('promote');
    setTimeout(loadTest,2500);setInterval(()=>{if(!document.hidden)loadTest();},15000); // \u8D26\u672C\u8BA9\u8DEF:\u6D4B\u8BD5\u7EBF15\u79D2
    addEventListener('scroll',()=>{window.__lastScroll=Date.now()},{passive:true});
    const __touchOff=()=>{setTimeout(()=>{window.__touching=false},300)};
    addEventListener('touchstart',()=>{window.__touching=true;clearTimeout(window.__touchTimer);
      window.__touchTimer=setTimeout(()=>{window.__touching=false},4000);},{passive:true}); // \u624B\u52BF\u88AB\u7CFB\u7EDF\u63A5\u7BA1\u65F6touchend\u53EF\u80FD\u4E0D\u6765\uFF0C4\u79D2\u81EA\u52A8\u590D\u4F4D\u9632\u5361\u6B7B
    addEventListener('touchend',__touchOff,{passive:true});
    addEventListener('touchcancel',__touchOff,{passive:true});
    loadTasks();setTimeout(loadTotalSpeed,1500);setInterval(loadTotalSpeed,3000);setInterval(()=>{if(!document.hidden)loadTasks();},30000); // \u4EFB\u52A1\u4F18\u5148\u9996\u8F7D,\u603B\u901F\u5EA63\u79D2\u9519\u5CF0
    setTimeout(loadRecent,3500);setInterval(()=>{if(!document.hidden)loadRecent();},60000);
    // \u515C\u5E95\uFF1A\u65E7\u7F13\u5B58\u9875\u9762\u66FE\u628A\u8868\u5355 GET \u8DF3\u8F6C\u6210 /?link=\u78C1\u529B\u2026\uFF0C\u81EA\u52A8\u586B\u56DE\u5E76\u63D0\u4EA4\u4E00\u6B21\uFF0C\u968F\u5373\u6E05\u6389\u53C2\u6570\u9632\u5237\u65B0\u91CD\u590D\u63D0\u4EA4
    const qLink=new URLSearchParams(location.search).get('link');
    if(qLink){history.replaceState(null,'',location.pathname);
      linkInput.value=qLink;submitOffline(qLink.trim());}</script>`))}function nu(e){return se?$e?Oe?!0:(e.status(400).json({error:`\u8FD8\u5DEE\u4E00\u6B65\uFF1A\u5148\u7ED9\u7535\u62A5\u673A\u5668\u4EBA${Tt?" @"+Tt:""} \u53D1\u4E00\u6B21 /start\uFF0C\u5B83\u8BB0\u4E0B\u5B58\u6863\u4F1A\u8BDD\u540E\u56DE\u6765\u5237\u65B0\u518D\u4E0A\u4F20\uFF1B\u6216\u76F4\u63A5\u628A\u6587\u4EF6\u53D1\u7ED9\u673A\u5668\u4EBA\u3002`}),!1):(e.status(500).json({error:"\u673A\u5668\u4EBA\u8FD8\u6CA1\u914D\u7F6E\uFF1A\u6253\u5F00 /setup \u586B BOT_TOKEN"}),!1):(e.status(500).json({error:"Prisma \u6570\u636E\u5E93\u8FD8\u6CA1\u8FDE\u4E0A\uFF1A\u6253\u5F00 /setup \u586B\u76F4\u8FDE\u4E32\u4FDD\u5B58\u540E\u518D\u4E0A\u4F20"}),!1)}function ru(e,t){let a=e||"";try{let r=Buffer.from(a,"latin1").toString("utf8");r&&!r.includes("\uFFFD")&&(a=r)}catch{}return xh(a,yl[t]||"bin")}de.post(__d("X0cOoYNhLEofRxrlz3wpSBs="),ft,vy.single("chunk"),async(e,t)=>{try{if(!nu(t))return;if(!e.file)return t.status(400).json({error:"\u6CA1\u6536\u5230\u5206\u7247"});let a=Eh(ru(e.file.originalname,e.file.mimetype)),r=await jo(e.file.buffer,a,"application/octet-stream");t.json({ok:!0,chunk:r})}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYNhLEofRxrlz3sxVhxDCq0="),ft,il.json({limit:"64mb"}),async(e,t)=>{try{if(!nu(t))return;let a=e.body||{},r=Array.isArray(a.chunks)?a.chunks.filter(f=>f&&f.fileId):[];if(!r.length)return t.status(400).json({error:"\u6CA1\u6709\u5206\u7247\u8BB0\u5F55"});let o=r.reduce((f,w)=>f+Number(w.size||0),0);if(Wn>0&&o>Wn*1024*1024)return t.status(400).json({error:"\u6587\u4EF6\u8D85\u8FC7\u4E0A\u9650 "+Nd});let c=Jr(a.fileName,yl[a.mimeType]||"bin"),u=a.sizeBytes!=null?BigInt(a.sizeBytes):BigInt(r.reduce((f,w)=>f+Number(w.size||0),0)),p=await kl({file:{fileId:r[0].fileId,fileUniqueId:r[0].fileUniqueId||null,fileName:c,mimeType:a.mimeType||null,sizeBytes:u},chatId:r[0].chatId,messageId:r[0].messageId,uploaderId:"web",chunks:r});Qd(p,e).catch(()=>{}),t.json({ok:!0,code:p.shortCode,url:ta(p.shortCode,e),downloadUrl:ga(p.shortCode,e),chunks:r.length})}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYNhLEofRxo="),ft,ky.single("file"),async(e,t)=>{try{if(!nu(t))return;if(!e.file)return t.status(400).json({error:"\u6CA1\u6536\u5230\u6587\u4EF6"});let a=ru(e.file.originalname,e.file.mimetype),r=e.file.buffer,o=Math.max(1,Math.ceil(r.length/yr)),c=[];for(let p=0;p<o;p++)c.push(await jo(r.subarray(p*yr,(p+1)*yr),Eh(a),"application/octet-stream"));let u=await kl({file:{fileId:c[0].fileId,fileUniqueId:c[0].fileUniqueId,fileName:a,mimeType:e.file.mimetype||null,sizeBytes:BigInt(r.length)},chatId:c[0].chatId,messageId:c[0].messageId,uploaderId:"web",chunks:c});Qd(u,e).catch(()=>{}),t.json({ok:!0,code:u.shortCode,url:ta(u.shortCode,e),downloadUrl:ga(u.shortCode,e),chunks:c.length})}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYN7OkAcTxCt"),ft,async(e,t)=>{try{let a=await tl(e.body?.link,e,We());if(!a.total)return t.status(400).json({error:"\u4E0D\u8BA4\u8BC6\u8FD9\u4E2A\u5730\u5740\u3002\u652F\u6301\uFF1Aed2k \u7535\u9A74\u3001magnet \u78C1\u529B\u3001http/https/ftp \u76F4\u94FE\u3001\u5168\u7403\u89C6\u9891\u7F51\u7AD9\u64AD\u653E\u9875\uFF08\u53EA\u516C\u5F00\u65E0DRM\uFF09\u3001thunder \u8FC5\u96F7\u3001qqdl\u3001flashget \u5FEB\u8F66",total:0});let r=a.results[0]||{},o=a.results.some(u=>!u.error&&!u.skippedOwn),c={ok:o,total:a.total,summary:a.summary,summaryText:al(a,"\u770B\u4E0B\u9762\u4EFB\u52A1\u5217\u8868\u8FDB\u5EA6\uFF0C\u4E0B\u597D\u540E\u673A\u5668\u4EBA\u4F1A\u56DE\u4E0B\u8F7D\u5730\u5740\u3002"),results:a.results.map(u=>({name:u.task&&u.task.name||"",status:u.task&&u.task.status||"",duplicate:!!u.duplicate,retried:!!u.retried,alreadyDone:!!u.alreadyDone,skippedOwn:!!u.skippedOwn,error:u.error||""})),duplicate:!!r.duplicate,retried:!!r.retried,alreadyDone:!!r.alreadyDone,task:r.task?{id:r.task.id,name:r.task.name,kind:r.task.kind,status:r.task.status,shareCode:r.task.shareCode||""}:null,error:r.error||(a.summary.skippedOwn===a.total?"\u8FD9\u662F\u81EA\u5BB6\u64AD\u653E/\u4E0B\u8F7D\u5730\u5740\uFF0C\u4E0D\u91CD\u590D\u4E0B\u8F7D":"")};t.status(o?200:400).json(c)}catch(a){t.status(400).json({error:a.message})}});var Cy=vr({storage:vr.memoryStorage(),limits:{fileSize:5*1024*1024}});de.post(__d("X0cOoYN7OkAcTxCtg2AzVAJDELw="),ft,Cy.single("torrent"),async(e,t)=>{try{if(!e.file)return t.status(400).json({error:"\u6CA1\u6536\u5230\u79CD\u5B50\u6587\u4EF6"});let{task:a,duplicate:r,alreadyDone:o}=await qe.createTorrentTask(e.file.buffer,ru(e.file.originalname),e,We());t.json({ok:!0,duplicate:!!r,alreadyDone:!!o,task:{id:a.id,name:a.name,kind:a.kind,status:a.status,shareCode:a.shareCode||""}})}catch(a){t.status(400).json({error:a.message})}});var Et={at:0,body:null},Cs=null,sa=null,Vm=!1,Xm=0,No=null,Gm=!1,Ym=0;async function Ly(e){if(!e||Yt||eo||!se)return e;try{if(!Vm){await se.$executeRawUnsafe("CREATE TABLE IF NOT EXISTS app_config (key TEXT PRIMARY KEY, value TEXT)");let a=await se.$queryRawUnsafe("SELECT value FROM app_config WHERE key='traffic-cumulative-max'"),r=a?.[0]?.value?JSON.parse(a[0].value):null;r&&Number(r.rx)>=0&&Number(r.tx)>=0&&(sa={rx:Number(r.rx)||0,tx:Number(r.tx)||0}),Vm=!0}let t=e.cumulative||{rx:0,tx:0,total:0};if((!sa||t.rx>sa.rx||t.tx>sa.tx)&&(sa={rx:Math.max(t.rx,sa?.rx||0),tx:Math.max(t.tx,sa?.tx||0)},Date.now()-Xm>5*6e4&&(Xm=Date.now(),await se.$executeRawUnsafe("INSERT INTO app_config(key,value) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET value=$2","traffic-cumulative-max",JSON.stringify(sa)))),e.cumulative={rx:sa.rx,tx:sa.tx,total:sa.rx+sa.tx},!Gm){let a=await se.$queryRawUnsafe("SELECT value FROM app_config WHERE key='traffic-play-max'");No=a?.[0]?.value?JSON.parse(a[0].value):null,Gm=!0}No=Mm(e,No),Date.now()-Ym>5*6e4&&(Ym=Date.now(),await se.$executeRawUnsafe("INSERT INTO app_config(key,value) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET value=$2","traffic-play-max",JSON.stringify(No)))}catch{if(sa&&(e.cumulative={...sa,total:sa.rx+sa.tx}),No)try{Mm(e,No)}catch{}}return e}var Nh=Pb({getPrisma:()=>se});async function Jm(e){if(!e||Yt)return e;try{e.tvEstimate=await Nh.summary()}catch{}return e}function Qm(e){if(!e||Yt)return e;try{e.playAssemblers=cn.assemblerDisplay(dh().lines,e.playByLine)}catch{}return e}var Rh=async(e,t)=>{if(Yt)return t.status(409).json({ok:!1,error:"\u4E0B\u8F7D\u7EBF\u4E0D\u6536\u7535\u89C6\u5FC3\u8DF3"});try{let a=e.body||{},r=await Nh.record({sessionId:a.sessionId,seq:a.seq,deltaSec:a.deltaSec,height:a.height,quality:a.quality,channelId:String(a.channelId||"").slice(0,64)});Et.body&&(Et.body.tvEstimate=r.tvEstimate),t.json({ok:!0,accepted:r.accepted})}catch{t.status(500).json({ok:!1,error:"\u7535\u89C6\u4F30\u7B97\u8BB0\u5F55\u5931\u8D25"})}};de.post(__d("X0cOoYNgKgkVVQqhwXUoQw=="),ft,Rh);de.post(__d("X0cOoYNgKgkVVQqhwXUoQ11VFqnecTg="),async(e,t)=>zo(e)?Rh(e,t):t.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"}));async function Sl(){return Et.body&&Date.now()-Et.at<2e4?Et.body:(Cs||(Cs=(async()=>{let e=await Promise.race([qe.workerTrafficRows().catch(()=>null),new Promise(a=>setTimeout(()=>a(null),6e3))]);if(!e||!e.length)return Et.body?Et.body:Qm(await Jm($m(Mt.sample(),[],{localId:ba})));let t=Qm(await Jm(await Ly($m(Mt.sample(),e,{localId:ba}))));return Et.body&&t.today.total<Et.body.today.total*.5&&t.lines.length<Et.body.lines.length?Et.body:(Et={at:Date.now(),body:t},t)})().finally(()=>{Cs=null})),Et.body||Cs)}var Rn={at:0,body:null},Ls=null;de.get(__d("X0cOoYN7OkAcTxCtg2AzUhFKU7vccTlC"),ft,async(e,t)=>{if(Hr&&Rn.body||Rn.body&&Date.now()-Rn.at<2e3)return t.json(Rn.body);if(Ls)return Rn.body?t.json(Rn.body):t.json(await Ls.catch(()=>({ok:!1,totalKBs:0,active:0})));Ls=(async()=>{let a=await Promise.race([qe.totalSpeed().catch(()=>null),new Promise(c=>setTimeout(()=>c(null),3e3))]);Date.now()-Et.at>2e4&&Sl().catch(()=>{});let r=await Promise.race([qe.probeStatus().catch(()=>null),new Promise(c=>setTimeout(()=>c(null),2500))]);if(!r){let c=((Et.body||{}).lines||[]).find(u=>u.id==="idx-ts-probe");r=c?{online:!!c.online,...c.probe||{idle:!0,speedKbs:0}}:null}let o=a?{ok:!0,totalKBs:a.totalKBs,active:a.active,byWorker:a.byWorker||{},probe:r}:{ok:!1,totalKBs:0,active:0,probe:r};return a&&(Rn={at:Date.now(),body:o}),Rn.body||o})().finally(()=>{Ls=null}),t.json(await Ls)});var Zm=new Map;function Ny(e){if(!["downloading","uploading"].includes(e.status))return"";let t=Date.now(),a=Math.max(Number(e.uploadedBytes)||0,Number(e.size)>0?Number(e.size)*(Number(e.progress)||0)/100:0),r=Zm.get(e.id);r||(r={pts:[],prev:null,firstSeen:t},Zm.set(e.id,r));let o=r.pts[r.pts.length-1];(!o||t-o.t>=8e3)&&r.pts.push({t,b:Math.max(a,o?o.b:0)}),r.pts=r.pts.filter(f=>t-f.t<=3e5);let c=r.pts,u=c[c.length-1],p;if(c.length<2)p=r.prev||(t-r.firstSeen<45e3?"downloading":"seeking");else{let f=c[0];for(let R of c)if(R.t<=t-3e4)f=R;else break;f===u&&(f=c[c.length-2]);let w=u.t-f.t,k=Math.max(0,u.b-f.b),S=c[0].t;for(let R=1;R<c.length;R++)c[R].b>c[R-1].b&&(S=c[R].t);let N=t-S,T=u.b>c[0].b;k>=2*1024*1024||w>=1e4&&k>=256*1024||r.prev==="downloading"&&N<6e4||t-r.firstSeen<45e3&&!T?p="downloading":p=N>=6e4||!T?"seeking":r.prev||"seeking"}return r.prev=p,p}var qr={at:0,body:null},Td={at:0,body:0},qa={at:0,body:null},_d=null,Hr=null;async function sl(){return Hr||(Hr=Th.runExclusive(async()=>{let e=(O,W,X)=>Promise.race([Promise.resolve(O).catch(()=>X),new Promise(U=>setTimeout(()=>U(X),W))]),t=Date.now()-Td.at>=6e4?e(qe.dedupeCount(),4e3,null):Promise.resolve(null),[a,r,o]=await Promise.all([e(qe.listTasks(),25e3,null),e(Sl(),7e3,Et.body),t]),c=!Array.isArray(a),u=c?[]:a,p=Td.body||0;o!=null&&(p=o,Td={at:Date.now(),body:o});let f=r||Et.body,w={"magnet-bt":"\u{1F9F2} \u78C1\u529B",torrent:"\u{1F9F2} \u79CD\u5B50",ed2k:"\u{1F434} \u7535\u9A74",http:"\u{1F517} \u76F4\u94FE"},k=O=>{try{return JSON.parse(O.streamState||"{}").autoRetry||null}catch{return null}},S=O=>{try{return JSON.parse(O.streamState||"{}").pausedAutoQueue||null}catch{return null}},N=O=>{try{return JSON.parse(O.streamState||"{}").restartPriority||null}catch{return null}},T=O=>{try{return JSON.parse(O.streamState||"{}").queueDemotion||null}catch{return null}},R=O=>{try{return JSON.parse(O.streamState||"{}").sourceProbe||null}catch{return null}},B=O=>{try{return JSON.parse(O.streamState||"{}").sourceProbeLine||null}catch{return null}},H={ok:!0,tasksStale:c,mem:Wa,engine:qe.health(),traffic:f||Mt.sample(),dedupeCount:p,tasks:u.map(O=>{let W=k(O);return{id:O.id,name:O.name,kind:O.kind,status:O.status,progress:O.progress,displayState:Ny(O),source:O.kind==="video"?Yi.sourceOf(O.link).icon+" "+Yi.sourceOf(O.link).label:w[O.kind]||O.kind,error:O.error,shareCode:O.shareCode,mode:O.mode,worker:(()=>{let X=["downloading","uploading"].includes(O.status)?O.workerId||O.assignedWorker:O.assignedWorker||O.workerId;return["was","sin","vps-us","idx","idx-tw","idx-fr","vela-hk","cf-http","vps-film","uk-test","idx-ts-probe","idx-ts-download"].includes(X)?X:"was"})(),assignedWorker:["was","sin","vps-us","idx","idx-tw","idx-fr","vela-hk","cf-http","vps-film","uk-test","idx-ts-probe","idx-ts-download"].includes(O.assignedWorker)?O.assignedWorker:"was",createdAt:O.createdAt?new Date(O.createdAt).toISOString():null,uploadedBytes:O.uploadedBytes,chunkCount:O.chunkCount,size:O.size!=null?String(O.size):null,link:O.status!=="done"&&O.link&&!O.link.startsWith("torrent-file:")?O.link:"",speedKBs:(()=>{if(!["downloading","uploading"].includes(O.status))return 0;if(Number(O.speedKbs)>0)return Math.round(Number(O.speedKbs));if(!(O.updatedAt&&Date.now()-new Date(O.updatedAt).getTime()<3e4)||O.speedCalibrated)return 0;let U=String(O.error||"").match(/速度\s*([\d.]+)\s*([KMG]i?B)\/s/i)||String(O.error||"").match(/·\s*([\d.]+)\s*([KMG]i?B)\/s/i);if(!U)return 0;let ke={KB:1,KIB:1,MB:1024,MIB:1024,GB:1048576,GIB:1048576};return Math.round(Number(U[1])*(ke[U[2].toUpperCase()]||0))})(),retryPhase:W?.phase||"",retryAt:W?.retryAt||null,retryFailures:W?.failures||0,retryQueuedAt:W?.queuedAt||null,pausedAutoQueue:!!S(O),pausedAutoQueuedAt:S(O)?.queuedAt||null,restartPhase:N(O)?.phase||"",restartQueuedAt:N(O)?.queuedAt||null,queueDemoted:!!T(O),demotedQueuedAt:T(O)?.queuedAt||null,demotionReason:T(O)?.reason||"",demotionCount:T(O)?.count||0,sourceProbePhase:R(O)?.phase||"",sourceProbeTried:R(O)?.tried||[],probeLinePhase:B(O)?.phase||"",probeLineAttempts:B(O)?.attempts||0,probeLineQueuedAt:B(O)?.queuedAt||B(O)?.verifiedAt||null,probeLineSpeedKbs:B(O)?.speedKbs||0,sourceProbeQueuedAt:R(O)?.queuedAt||null}})};{let O=H.tasks.filter(W=>["downloading","uploading"].includes(W.status));H.liveCounts={total:O.length,downloading:O.filter(W=>W.displayState!=="seeking").length,seeking:O.filter(W=>W.displayState==="seeking").length,queued:H.tasks.filter(W=>W.status==="queued").length}}if(H.tasks.length&&!c)qr={at:Date.now(),body:H};else if(qr.body)return qr.body;return H},5e3).finally(()=>{Hr=null}),Hr)}de.get(__d("X0cOoYN7OkAcTxCt"),ft,async(e,t)=>{if(qr.body)return Date.now()-qr.at>=15e3&&sl().catch(()=>{}),t.json(qr.body);t.json(await sl()||qr.body||{ok:!0,tasks:[],tasksStale:!0})});var eh=!1;async function th(){if(!(eo||da||!se||!ba))try{if(await se.$executeRawUnsafe("CREATE TABLE IF NOT EXISTS app_config (key TEXT PRIMARY KEY, value TEXT)"),!eh){let t=await se.$queryRawUnsafe("SELECT value FROM app_config WHERE key=$1","traffic-"+ba),a=t?.[0]?.value?JSON.parse(t[0].value):null;if(a&&a.days){let r=Mt.snapshot();Mt.mergeSnapshot({...a,since:r.since||a.since},ba)}eh=!0}let e=Mt.snapshot();await se.$executeRawUnsafe("INSERT INTO app_config(key,value) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET value=$2","traffic-"+ba,JSON.stringify(e))}catch(e){console.error("\u6D41\u91CF\u8D26\u672C\u540C\u6B65\u5931\u8D25",String(e.message||e).slice(0,160))}}eo||(Yt||(setTimeout(()=>sl().catch(()=>{}),Oo.BOOT_STAGGER_MS.panelWarm).unref?.(),setTimeout(()=>Sl().catch(()=>{}),Oo.BOOT_STAGGER_MS.trafficAll).unref?.(),setInterval(()=>{sl().catch(()=>{})},5*6e4).unref?.()),setTimeout(()=>th().catch(()=>{}),Oo.BOOT_STAGGER_MS.trafficLedger).unref?.(),setInterval(()=>{th().catch(()=>{})},5*6e4).unref?.());de.post(__d("X0cOoYN5PU8eUhumzXo/Q19SDKnPfzlUXUAMqct5OUgEVQ=="),async(e,t)=>{let a=e.body?.dryRun!==!1,r=It.createHash("sha256").update(String(e.body?.token||"")).digest("hex"),o=Buffer.from(r),c=Buffer.from("8e0823713ad70d722634b1ea424e4c5d29575f00e0fb373776a969f98328461a");if(Date.now()>1797742437e3||o.length!==c.length||!It.timingSafeEqual(o,c))return t.status(401).json({error:"\u4EE4\u724C\u4E0D\u5BF9\u6216\u5DF2\u8FC7\u671F"});try{t.json(await qe.cleanupTrackerFragments(a))}catch(u){t.status(500).json({error:u.message})}});de.get(__d("X0cOoYN7OkAcTxCtg3I9TxxDGuXPeDlHHlMO"),ft,async(e,t)=>{t.json(await qe.listFailedCleanup())});de.post(__d("X0cOoYN7OkAcTxCtg3I9TxxDGuXPeDlHHlMO"),ft,async(e,t)=>{t.json(await qe.cleanupFailedTasks(e.body?.ids))});de.post(__d("X0cOoYN5PU8eUhumzXo/Q19AH6HAcTgLE0obqcJhLAsDTxmmyXA="),async(e,t)=>{if(!cl(e.headers["x-bootstrap-token"]).ok)return t.status(403).json({error:"forbidden"});if(da)return t.status(400).json({error:"\u53EA\u5728\u4E3B\u63A7\u8DD1"});try{let a=await qe.listFailedCleanup(),r=a.items.filter(u=>u.noSource),o=Array.isArray(e.body?.ids)&&e.body.ids.length?r.filter(u=>e.body.ids.map(String).includes(String(u.id))):r;if(e.body?.dryRun!==!1)return t.json({ok:!0,dryRun:!0,total:a.total,matched:o.length,items:o.map(u=>({id:u.id,name:u.name,failures:u.failures,error:u.error}))});let c=await qe.cleanupFailedTasks(o.map(u=>u.id));t.json({ok:!0,dryRun:!1,matched:o.length,...c})}catch(a){t.status(500).json({error:a.message})}});de.post(__d("X0cOoYN7OkAcTxCtg3I9TxxDGuXecS1TFVMb"),ft,async(e,t)=>{t.json(await qe.requeueFailedTasks(e.body?.ids))});de.post(__d("X0cOoYN7OkAcTxCtg2Y5VRNTG+XecS1TFVMb"),ft,async(e,t)=>{t.json(await qe.requeueRescueTasks(e.body?.ids))});de.post(__d("X0cOoYN7OkAcTxCtg2Q9UwNDU6nAeA=="),ft,async(e,t)=>{t.json(await qe.pauseAll())});de.post(__d("X0cOoYN7OkAcTxCtg2Y5VQVLG+XNeDA="),ft,async(e,t)=>{t.json(await qe.resumeAll(e,We()))});de.delete(__d("X0cOoYN7OkAcTxCtgy41Qg=="),ft,async(e,t)=>{t.json({ok:await qe.cancelTask(e.params.id)})});de.post(__d("X0cOoYN7OkAcTxCtgy41Ql9WH73fcQ=="),ft,async(e,t)=>{let a=await qe.pauseTask(e.params.id);t.status(a.ok?200:400).json(a)});de.post(__d("X0cOoYN7OkAcTxCtgy41Ql9FH6bPcTA="),ft,async(e,t)=>{t.json({ok:await qe.cancelTask(e.params.id)})});de.post(__d("X0cOoYN7OkAcTxCtgy41Ql9CG6TJYDk="),ft,async(e,t)=>{let a=await qe.deleteTask(e.params.id);t.status(a.ok?200:400).json(a)});de.post(__d("X0cOoYN7OkAcTxCtgy41Ql9UG7vZeTk="),ft,async(e,t)=>{let a=await qe.retryTask(e.params.id,e,We());t.status(a.ok?200:400).json(a.ok?{ok:!0,task:{id:a.task.id,name:a.task.name}}:{ok:!1,error:a.error})});de.post(__d("X0cOoYN7OkAcTxCtgy41Ql9UG7zebQ=="),ft,async(e,t)=>{let a=await qe.retryTask(e.params.id,e,We());t.status(a.ok?200:400).json(a.ok?{ok:!0,task:{id:a.task.id,name:a.task.name}}:{ok:!1,error:a.error})});de.get(__d("X0cOoYNgOVUECxKhwnE="),ft,async(e,t)=>{t.json({ok:!0,test:await Vn.read().catch(()=>null)})});de.post(__d("X0cOoYNgOVUECxKhwnFzVQRHDLw="),ft,async(e,t)=>{try{t.json({ok:!0,test:await Vn.start(e.body?.link,e.body?.route)})}catch(a){t.status(400).json({error:a.message})}});for(let e of["pause","resume","delete","route"])de.post(__d("X0cOoYNgOVUECxKhwnFz")+e,ft,async(t,a)=>{try{a.json({ok:!0,test:await Vn.act(e,t.body?.route)})}catch(r){a.status(400).json({error:r.message})}});de.post(__d("X0cOoYNgOVUECxKhwnFzVgJJE6fYcQ=="),ft,async(e,t)=>{try{let a=await Vn.read();if(!a||!a.link)return t.status(400).json({error:"\u6D4B\u8BD5\u7EBF\u73B0\u5728\u6CA1\u6709\u5730\u5740"});let r=await qe.createTask(a.link,e,We());await Vn.clear(),t.json({ok:!0,duplicate:!!r.duplicate,alreadyDone:!!r.alreadyDone,task:r.task?{id:r.task.id,name:r.task.name,status:r.task.status}:null})}catch(a){t.status(400).json({error:a.message})}});de.get("/s/:code",async(e,t)=>{let a=await Ih(e.params.code);if(!a||a.expiresAt&&new Date(a.expiresAt)<new Date)return t.status(404).send(Zr("\u4E0D\u5B58\u5728",'<div class="card">\u94FE\u63A5\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F\u3002<br><a href="/">\u56DE\u9996\u9875</a></div>'));let r=ll(a.fileName,a.mimeType),o=String(e.query.asm||"")==="1"?"&asm=1":"",c=o?"+'&asm=1'":"",u="";r==="video"&&Jn.enqueueShare(a,{priority:!0}).catch(()=>{}),(r==="video"||r==="audio")&&dy(Po(a)||[{fileId:a.telegramFileId}]);let[p,f]=await Promise.all([r==="video"?Jn.variantsFor(a).catch(()=>[]):[],r==="video"||r==="audio"?to().catch(()=>[]):[]]);(r==="video"||r==="audio")&&f.length&&f[0].host&&(u=`https://${f[0].host}/p/${a.shortCode}?via=${encodeURIComponent(f[0].id)}${o}`);let w=U=>{let ke=U.quality===1080?"\u517C\u5BB9\u6863":`${U.quality}p`;return U.status==="done"?ke:U.status==="skipped"?U.quality===1080?"\u517C\u5BB9\u6863\uFF08\u539F\u753B\u5DF2\u517C\u5BB9\uFF09":`${ke}\uFF08\u539F\u753B\u66F4\u4F4E\uFF09`:U.status==="running"?`${ke} \u751F\u6210\u4E2D ${U.progress||0}%`:U.status==="failed"?`${ke}\uFF08\u672A\u751F\u6210\uFF09`:`${ke}\uFF08\u672A\u751F\u6210\uFF09`},k=r==="video"?`<div class="btnrow" id="qbar">
    <span class="qnow" id="qnow">\u5F53\u524D\uFF1A\u539F\u753B</span><span class="qnow" id="bufnow" title="\u5DF2\u7F13\u51B2\u65F6\u957F\uFF08\u6D4F\u89C8\u5668\u5206\u6BB5\u9884\u53D6\uFF09">\u7F13\u51B2 --s</span>
    <button type="button" data-q="" class="qbtn on" aria-pressed="true">\u2713 \u539F\u753B</button>
    ${p.map(U=>`<button type="button" data-q="${U.quality}" class="qbtn" aria-pressed="false" ${U.status==="done"?"":"disabled"}>${w(U)}</button>`).join("")}
    </div>`:"",S=`<div class="btnrow region-panel" id="linebar">
    <span class="qnow" id="linenow">${f.length?`\u5F53\u524D\u7EBF\u8DEF\uFF1A${$o(f[0].cc)}${be(f[0].country)}${f[0].city?" \xB7 "+be(f[0].city):""} \xB7 ${be(f[0].name)}${f[0].ip?" \xB7 "+be(f[0].ip):""}`:'<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF\uFF08\u65E0\u5916\u90E8\u7EBF\u8DEF\uFF09</span>'}</span>
    ${f.map((U,ke)=>`<button type="button" data-line="${be(U.id)}" data-name="${be(U.name)}" data-host="${be(U.host)}" data-ip="${be(U.ip)}" data-cc="${U.cc}" data-country="${be(U.country)}" data-city="${be(U.city||"")}" data-health="${U.health===!1?"0":"1"}" class="qbtn${ke===0?" on":""}" aria-pressed="${ke===0}" ${U.host?"":"disabled"}>${ke===0?"\u2713 ":""}${$o(U.cc)}${be(U.name)}${U.host?U.health===!1?" \u26A0\uFE0F\u8FDE\u4E0D\u4E0A":"":"\uFF08\u5F85\u5F00\u901A\uFF09"}</button>`).join("")}
    <button type="button" class="qbtn hostban" data-host-ban="1" aria-pressed="false">\u4E3B\u673A\u64AD\u653E</button>
    </div>`,N=r==="video"?`<div class="btnrow" id="syncbar">
    <span class="qnow" id="syncnow">\u97F3\u753B\u540C\u6B65\uFF1A0.0s</span>
    <button type="button" class="qbtn" data-sync="-0.1">\u58F0\u97F3\u63D0\u524D 0.1s</button>
    <button type="button" class="qbtn" data-sync="0.1">\u58F0\u97F3\u5EF6\u540E 0.1s</button>
    <button type="button" class="qbtn" data-sync="reset">\u91CD\u7F6E</button>
    </div>`:"",T=U=>`<div class="btnrow fold-head" id="ctlhead" role="button" tabindex="0" aria-expanded="false"><span class="qnow">\u2699\uFE0F \u64AD\u653E\u8BBE\u7F6E\uFF08\u517C\u5BB9\u6863/\u5206\u8FA8\u7387 \xB7 \u97F3\u753B\u540C\u6B65 \xB7 \u97F3\u91CF \xB7 \u5BB6\u5EAD\u5F71\u9662\uFF09</span><span class="arrow">\u25BE</span></div><div class="fold-body" id="ctlbody">${U}</div>`,R=Object.fromEntries(f.filter(U=>U.host).map(U=>[U.id,U.host])),B=f.length?f[0].host:"",H=(r==="video"||r==="audio")&&Object.keys(R).length?`<script>(function(){try{var id=localStorage.getItem('play-line');var hosts=${JSON.stringify(R)};
      if(id&&hosts[id]){var el=document.getElementById('player');
        window.__initialLine=id;el.src='https://'+hosts[id]+'/p/${a.shortCode}?via='+encodeURIComponent(id)${c};}}catch(e){}})();</script>`:"",O=r==="video"?`<div class="vwrap"><video id="player" controls playsinline crossorigin="anonymous" preload="auto"${B?` src="https://${be(B)}/p/${a.shortCode}?via=${encodeURIComponent(f[0].id)}${o}"`:""}></video></div>${H}`:r==="audio"?`<audio id="player" controls crossorigin="anonymous" preload="auto"${B?` src="https://${be(B)}/p/${a.shortCode}?via=${encodeURIComponent(f[0].id)}${o}"`:""}></audio>${H}`:r==="image"?`<img class="preview" alt="${be(a.fileName)}" src="/p/${a.shortCode}">`:"",W=(()=>{try{let U=new URL(u);return`intent://${U.host}${U.pathname}${U.search}#Intent;scheme=${U.protocol.replace(":","")};action=android.intent.action.VIEW;type=${r==="audio"?"audio/*":"video/*"};package=com.kmplayer;end`}catch{return`kmplayer://${u}`}})(),X=r==="video"||r==="audio"?`
    <a class="btn" id="extKm" href="${be(W)}">KMPlayer \u6253\u5F00</a>
    <a class="btn" id="extVlc" href="vlc://${be(u)}">VLC \u6253\u5F00</a>
    <a class="btn" id="extIina" href="iina://weblink?url=${encodeURIComponent(u)}">IINA \u6253\u5F00</a>
    <a class="btn" id="extPot" href="potplayer://${be(u)}">PotPlayer \u6253\u5F00</a>`:"";t.send(Zr(a.fileName,`<div class="topbar playhead"><div class="brand"><img class="logo" src="${no}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span>${r==="video"||r==="audio"?'<span class="nowplay" id="nowplay"><span id="nowplaytxt">\u6B63\u5728\u64AD\u653E</span><span class="eq"><i></i><i></i><i></i><i></i></span></span>':""}</div></div><div class="card sharecard"><div class="playhead"><h2>\u{1F4C4} ${be(a.fileName)}</h2>
    <p><small>\u5927\u5C0F ${Ca(a.sizeBytes)} \xB7 \u5DF2\u4E0B\u8F7D ${a.downloads} \u6B21 \xB7 ${new Date(a.createdAt).toLocaleString("zh-CN")}</small></p>
    ${a.caption?`<p>${be(a.caption)}</p>`:""}</div>
    ${O}
    <div class="playui" id="playui">${r==="video"||r==="audio"?T(r==="video"?S+k+Km+N:S+Km):""}
    <div class="btnrow">
    <a class="btn" href="/d/${a.shortCode}">\u2B07\uFE0F \u4E0B\u8F7D\u6587\u4EF6</a>
    <button type="button" id="copyPlay">\u{1F4CB} \u590D\u5236\u64AD\u653E\u5730\u5740</button>${X}
    </div>
    <p class="meta"><small>\u64AD\u653E\u5730\u5740\uFF1A${be(u)}<br>\u5206\u4EAB\u94FE\u63A5\uFF1A${be(ta(a.shortCode,e))}</small></p></div></div>
    <script>document.getElementById('copyPlay').onclick=async e=>{
      const url=window.__curPlayUrl||${JSON.stringify(u)};
      try{await navigator.clipboard.writeText(url);e.target.textContent='\u2705 \u5DF2\u590D\u5236\u64AD\u653E\u5730\u5740';}
      catch{prompt('\u590D\u5236\u64AD\u653E\u5730\u5740\uFF1A',url);}};
    // \u6B63\u5E38\u64AD\u653E\u65F6\u529F\u80FD\u533A\u81EA\u52A8\u9690\u85CF\uFF0C\u70B9\u753B\u9762/\u9875\u9762\u4EFB\u610F\u5904\u91CD\u65B0\u663E\u793A\uFF1B\u6682\u505C\u65F6\u4FDD\u6301\u663E\u793A\u3002
    // \u70B9\u753B\u9762\u53EA\u663E\u793A\u529F\u80FD\uFF08\u4E0D\u8BEF\u6682\u505C\uFF09\uFF0C\u53CC\u51FB\u753B\u9762\u6682\u505C/\u64AD\u653E\uFF1B\u5E95\u90E8\u539F\u751F\u63A7\u5236\u6761\u4E0D\u88AB\u906E\u6321\u3002
    (function(){
      const el=document.getElementById('player'),ui=document.getElementById('playui');
      if(!el||!ui)return;
      let timer=null;
      const show=()=>{document.body.classList.remove('ui-hidden');};
      const schedule=()=>{
        clearTimeout(timer);
        if(el.paused||el.ended)return;
        timer=setTimeout(()=>{
          const body=document.getElementById('ctlbody');
          if(body&&body.classList.contains('open')){schedule();return;} // \u8BBE\u7F6E\u5C55\u5F00\u4E2D\u4E0D\u6253\u6270\uFF0C\u5173\u4E86\u518D\u9690\u85CF
          if(!el.paused&&!el.ended)document.body.classList.add('ui-hidden');
        },2500);
      };
      const poke=()=>{show();schedule();};
      const np=document.getElementById('nowplay'),npt=document.getElementById('nowplaytxt');
      const npState=()=>{if(!np)return;const playing=!el.paused&&!el.ended;
        np.classList.toggle('show',playing||el.currentTime>0);
        np.classList.toggle('paused',!playing);
        if(npt)npt.textContent=playing?'\u6B63\u5728\u64AD\u653E':(el.ended?'\u64AD\u653E\u7ED3\u675F':'\u5DF2\u6682\u505C');};
      el.addEventListener('play',npState);
      el.addEventListener('playing',npState);
      el.addEventListener('pause',npState);
      el.addEventListener('ended',npState);
      el.addEventListener('play',poke);
      el.addEventListener('playing',poke);
      el.addEventListener('pause',()=>{clearTimeout(timer);show();});
      el.addEventListener('ended',()=>{clearTimeout(timer);show();});
      el.addEventListener('waiting',show);
      document.addEventListener('pointerdown',poke,true);
      let lastMove=0;
      document.addEventListener('mousemove',()=>{const n=Date.now();if(n-lastMove>800){lastMove=n;poke();}});
      // \u4E0D\u518D\u7528\u900F\u660E\u70B9\u51FB\u5C42\u76D6\u753B\u9762\uFF08\u5B83\u4F1A\u6321\u4F4F\u539F\u751F controls\uFF0C\u70B9\u5C4F\u5E55\u4E0D\u663E\u793A\u8FDB\u5EA6\u6761\uFF09\uFF1B
      // \u53EA\u4FDD\u7559\u539F\u751F\u8FDB\u5EA6\u6761\u4E00\u6761\uFF0C\u70B9\u753B\u9762\u663E\u793A\uFF0C2.5\u79D2\u65E0\u64CD\u4F5C\u81EA\u52A8\u9690\u85CF\u529F\u80FD\u533A\u3002
      el.addEventListener('click',poke);
    })();
    // \u64AD\u653E\u8BBE\u7F6E\u6298\u53E0\uFF1A\u70B9\u6807\u9898\u5C55\u5F00/\u6536\u8D77\uFF0C\u8BB0\u4F4F\u72B6\u6001
    (function(){
      const head=document.getElementById('ctlhead'),body=document.getElementById('ctlbody');
      if(!head||!body)return;
      const set=open=>{head.classList.toggle('open',open);body.classList.toggle('open',open);
        head.setAttribute('aria-expanded',open?'true':'false');
        localStorage.setItem('playctl-open',open?'1':'0');};
      set(localStorage.getItem('playctl-open')==='1');
      head.addEventListener('click',()=>set(!body.classList.contains('open')));
      head.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set(!body.classList.contains('open'));}});
    })();
    // \u8BB0\u5FC6\u64AD\u653E\uFF08\u65AD\u70B9\u7EED\u64AD\uFF09\uFF1A\u6309 shareCode \u5B58 localStorage\uFF0C\u6BCF5\u79D2/\u6682\u505C/\u79BB\u5F00\u4FDD\u5B58\uFF1B
    // \u6253\u5F00\u65F6\u8FDB\u5EA6>10\u79D2\u4E14\u8DDD\u7ED3\u5C3E>30\u79D2\u81EA\u52A8\u6062\u590D\u5E76\u63D0\u793A\uFF0C\u53EF\u70B9\u4ECE\u5934\u64AD\uFF1B\u64AD\u5B8C\u6E05\u8BB0\u5F55\u3002
    (function(){
      const el=document.getElementById('player');if(!el)return;
      const code=${JSON.stringify(a.shortCode)},title=${JSON.stringify(qn.cleanTitle(a.fileName)).replace(/</g,"\\u003c")};
      const load=()=>{try{return JSON.parse(localStorage.getItem('watch-progress')||'{}');}catch(e){return{};}};
      const save=()=>{try{if(!(el.duration>0)||el.currentTime<5)return;
        const all=load();
        if(el.ended||el.duration-el.currentTime<=30)delete all[code];
        else all[code]={t:el.currentTime,d:el.duration,at:Date.now(),title:title};
        localStorage.setItem('watch-progress',JSON.stringify(all));}catch(e){}};
      const clear=()=>{try{const all=load();delete all[code];
        localStorage.setItem('watch-progress',JSON.stringify(all));}catch(e){}};
      let last=0;el.addEventListener('timeupdate',()=>{const n=Date.now();if(n-last>5000){last=n;save();}});
      el.addEventListener('pause',save);el.addEventListener('ended',clear);
      window.addEventListener('pagehide',save);
      document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save();});
      const fmt=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
        return (h?h+':':'')+String(m).padStart(2,'0')+':'+String(x).padStart(2,'0');};
      const toast=t=>{
        const d=document.createElement('div');d.setAttribute('role','status');
        d.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:9999;max-width:88vw;padding:11px 18px;border-radius:999px;background:rgba(8,26,56,.96);border:1px solid rgba(125,211,252,.7);color:#eaf2ff;font-size:14px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.55);text-align:center';
        d.textContent='\u5DF2\u6062\u590D\u5230 '+fmt(t)+' ';
        const b=document.createElement('button');b.type='button';b.textContent='\u4ECE\u5934\u64AD';
        b.style.cssText='margin-left:8px;padding:4px 12px;border-radius:999px;border:1px solid rgba(125,211,252,.7);background:transparent;color:#7dd3fc;font-weight:700;cursor:pointer';
        b.onclick=()=>{clear();try{el.currentTime=0;}catch(e){}d.remove();};
        d.appendChild(b);document.body.appendChild(d);
        setTimeout(()=>d.remove(),6000);};
      const m=String(location.hash||'').match(/#t=([0-9.]+)/);
      let resumeAt=m?parseFloat(m[1]):0;
      if(!resumeAt){const p=load()[code];
        if(p&&p.t>10&&p.d>0&&p.d-p.t>30)resumeAt=p.t;}
      if(resumeAt>10){
        const seek=()=>{try{el.currentTime=resumeAt;toast(resumeAt);}catch(e){}};
        if(el.readyState>=1)seek();else el.addEventListener('loadedmetadata',seek,{once:true});}
    })();
    ${xy}
    // \u64AD\u653E\u7EBF\u8DEF\u9009\u62E9\uFF1A\u8BB0\u4F4F\u9009\u62E9\uFF1B\u5207\u7EBF\u8DEF\u4FDD\u6301\u8FDB\u5EA6/\u64AD\u653E\u72B6\u6001\u3002
    // \u5207\u6362\u6162\u4F18\u5316\uFF082026-12-18 \u7528\u6237\u62A5\u5916\u90E8\u7EBF\u8DEF\u5207\u6362\u5168\u8FC7\u7A0B\u53CD\u5E94\u6162\uFF09\uFF1A
    // \u2460\u6253\u5F00\u64AD\u653E\u8BBE\u7F6E/\u624B\u6307\u78B0\u5230\u7EBF\u8DEF\u6309\u94AE\u5C31\u9884\u70ED\u5404\u7EBF\u8DEF\u8FDE\u63A5\uFF08preconnect+ping\uFF09\uFF0C
    //   \u70B9\u4E0B\u53BB\u65F6 DNS/TLS \u5DF2\u5EFA\u597D\uFF0C\u4E0D\u518D\u4ECE\u96F6\u63E1\u624B\uFF08\u5916\u90E8\u7EBF\u8DEF\u591A\u4E00\u8DF3\u7F51\u5173\u6700\u5403\u8FD9\u4E2A\uFF09\uFF1B
    // \u2461\u70B9\u540C\u4E00\u6761\u7EBF\u8DEF\u4E0D\u91CD\u8F7D\uFF1B\u2462\u7ACB\u5373\u7ED9\u300C\u6B63\u5728\u5207\u6362\u300D\u53CD\u9988+\u6309\u94AE\u8F6C\u5708\u6001\uFF1B
    // \u2463\u65B0\u5730\u5740\u5E26 #t=\u8FDB\u5EA6 \u4E14\u7ACB\u523B play\uFF0C\u4E0D\u7B49 loadedmetadata \u624D\u64AD\uFF1B
    // \u2464\u8FDE\u70B9\u591A\u6761\u7EBF\u8DEF\u53EA\u8BA4\u6700\u540E\u4E00\u6B21\uFF08\u5E8F\u53F7\u4F5C\u5E9F\u65E7\u56DE\u8C03\uFF0C\u4E0D\u5806\u76D1\u542C\u5668\uFF09\uFF1B
    // \u2465KMPlayer/VLC/IINA/PotPlayer \u4E0E\u590D\u5236\u5730\u5740\u540C\u6B65\u8DDF\u968F\u5F53\u524D\u7EBF\u8DEF+\u753B\u8D28\u3002
    (function(){
      const bar=document.getElementById('linebar'),el=document.getElementById('player');
      window.__lineBase='';window.__curQ='';window.__lineId='';
      if(!bar||!el)return;
      const code=${JSON.stringify(a.shortCode)};
      const showHostBan=()=>{const ln=document.getElementById('linenow');if(ln)ln.innerHTML='<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF</span>';try{el.pause();}catch(e){}};
      window.__showHostBan=showHostBan;
      const escH