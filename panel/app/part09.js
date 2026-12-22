管理员，自动接为地址频道，只收地址不存分片、不抢主/备份。</small>"}</div></div></div>`:""}
    <div class="card"><div class="sec"><span class="chip">⬆️</span>上传文件<small>${Ga>0?"上限 "+qi:"无上限 · 分片转存"}</small></div>
    <form id="f"><input type="file" name="file" required><button>上传并生成分享链接</button> <small>分片上传（每片 ${Qi}MB），突破电报 20MB 下载限制；文件存电报，记录存 Prisma</small></form>
    <p id="out"></p></div>
    <div class="card"><div class="sec"><span class="chip">⚡</span>离线下载<small>磁力 · 电驴 · 直链 · 全球视频网站</small></div>
    <label><small>下载线路（五条自带 + 外部线路都可切换；只对 http/https 直链和视频网站解析生效，磁力/种子/电驴是 P2P 直连本机找源，选线路也不生效）</small></label>
    <select id="dlLine"><optgroup label="自带线路"><option value="local"${Tt()?"":" selected"}>华盛顿（本机直连 · 美国）</option>${ss.filter(w=>w.host).map(w=>`<option value="${oe(w.id)}"${Tt()&&Tt().id===w.id?" selected":""}>${oe(w.name)}（${oe(w.country)}）</option>`).join("")}</optgroup>${hn().length?`<optgroup label="外部线路">${hn().map(w=>`<option value="${oe(w.id)}"${Tt()&&Tt().id===w.id?" selected":""}>${oe(w.name)}（${oe(w.country)}${w.city?" · "+oe(w.city):""}）</option>`).join("")}</optgroup>`:""}</select>
    <p><small id="dlLineOut">当前下载线路：${Tt()?oe(Tt().name)+"，直链从这条线路出口取源、视频解析先走这条":"华盛顿本机直连"}。切换只影响之后新开始/重试的任务，正在下的不断。</small></p>
    <label><small>下载机器（自动分流：磁力/ed2k/torrent 优先🎬影视VPS线3条（离线回IDX），http走IDX三线共9条 + cf-http线2条（只接http直链）；新加坡实例已删、华盛顿原线已删、美国VPS停用，只保留历史徽章。idx路线-fr 法国旗只是标记区分，出口地区未实测。全套协议边下边转存，通知仍主控统一发）</small></label>
    <select id="dlWorker"><option value="auto"${(S.downloadWorkerRoute||"auto")==="auto"?" selected":""}>自动分流（磁力优先影视VPS+IDX三线+cf-http）</option><option value="was"${S.downloadWorkerRoute==="was"?" selected":""}>华盛顿（原线）</option><option value="vps-us"${S.downloadWorkerRoute==="vps-us"?" selected":""}>美国VPS（第三线）</option><option value="idx"${S.downloadWorkerRoute==="idx"?" selected":""}>IDX（试用线）</option><option value="idx-tw"${S.downloadWorkerRoute==="idx-tw"?" selected":""}>idx路线-tw</option><option value="idx-fr"${S.downloadWorkerRoute==="idx-fr"?" selected":""}>idx路线-fr</option><option value="cf-http"${S.downloadWorkerRoute==="cf-http"?" selected":""}>cf-http线（只http直链）</option><option value="vps-film"${S.downloadWorkerRoute==="vps-film"?" selected":""}>🎬 影视VPS线（只磁力/ed2k/torrent）</option></select>
    <p><small id="dlWorkerOut">当前：${S.downloadWorkerRoute==="sin"?"新加坡已删，自动分流三线":S.downloadWorkerRoute==="vps-us"?"美国VPS第三线":S.downloadWorkerRoute==="idx-tw"?"idx路线-tw":S.downloadWorkerRoute==="idx-fr"?"idx路线-fr":S.downloadWorkerRoute==="cf-http"?"cf-http线":S.downloadWorkerRoute==="vps-film"?"🎬 影视VPS线":S.downloadWorkerRoute==="idx"?"IDX试用线":S.downloadWorkerRoute==="was"?"华盛顿原线":"自动分流"}。切换只影响之后新任务。</small></p>
    <form id="of" onsubmit="return false"><textarea id="linkInput" name="link" rows="4" placeholder="把地址粘贴到这里，可一次粘多个（无数量上限，换行或空格分隔，全部入队）：ed2k 电驴 / magnet 磁力 / http 直链 / 视频网站播放页（YouTube/TikTok/Instagram/X/B站等全球站点，只公开无DRM）/ thunder 迅雷" required></textarea>
    <button id="offlineBtn" type="submit">开始离线下载</button> <small>服务器先下好，自动转存电报并在机器人里回下载地址；${Ga>0?"上限 "+qi:"大小无上限，边下边转存、排队下载"}。视频网站只解析公开、无 DRM、无需登录/付费的内容，付费/会员/私密/直播会明确拒绝。也可以直接把地址发给机器人。</small></form>
    <p id="oout" style="min-height:26px;font-weight:600;margin:10px 0 0"></p>
    <p><small id="odisk"></small></p>
    <div class="traffic" id="otraffic"><div class="traffic-head"><span class="ticon">📊</span>服务器流量<small>华盛顿源站 · 网卡实测</small></div><small>统计中…</small></div>
    <p id="otaskerr" style="margin:4px 0 0"></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">
    <button id="resumeAllBtn" type="button">▶️ 一键全部下载</button>
    <button id="pauseAllBtn" type="button">⏸️ 一键全部暂停后自动入队</button>
    <span class="totalspeed" id="totalSpeed" title="全部下载中任务实时速度合计">⚡ 总速度 0 KB/s</span>
    <small>全部暂停都会自动加入排队（含手动暂停，断点保留）；全部下载 = 已取消/失败的重新排队。自动分流三线同时下9个（IDX3/idx路线-tw3/idx路线-fr3），其余紫色排队。</small></div>
    <div class="dedupelog" id="odedupe">⏭️ 已剔除 … 条</div>
    <div id="otasks"></div>
    <form id="tf" style="margin-top:12px"><input type="file" name="torrent" accept=".torrent" required>
    <button>上传种子文件离线下载</button> <small>.torrent 种子也可以直接发给机器人。</small></form></div>
    <div class="card" id="odoneWrap" style="display:none"><div class="sec fold-head" id="odoneHead"><span class="chip">✅</span>已下载完成<span class="cnt" id="odoneCnt">0</span><span class="arrow">▾</span></div><div id="odone" class="fold-body"></div></div>
    <div class="card"><div class="sec fold-head" id="recentHead"><span class="chip">🕘</span>最近分享<span class="cnt" id="recentCnt">…</span><span class="arrow">▾</span></div><div id="recentList" class="fold-body">${o}</div></div>
    <script>const CHUNK=${pn};
    const $=id=>document.getElementById(id);
    const f=$('f'),out=$('out'),of=$('of'),tf=$('tf'),oout=$('oout'),otasks=$('otasks'),otaskerr=$('otaskerr'),linkInput=$('linkInput');
    const dlWorker=$('dlWorker');if(dlWorker)dlWorker.onchange=async()=>{const o=$('dlWorkerOut');o.textContent='保存下载机器…';
      const r=await fetch('/api/download-worker',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({route:dlWorker.value})});
      const j=await r.json().catch(()=>({}));o.textContent=j.ok?('✅ 下载机器已切换：'+j.name):('❌ '+(j.error||'保存失败'));}
    const dlLine=$('dlLine');if(dlLine)dlLine.onchange=async()=>{const o=$('dlLineOut');o.textContent='保存下载线路…';
      try{const r=await fetch('/api/download-line',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:dlLine.value})});
      const j=await r.json().catch(()=>({}));o.textContent=j.ok?('✅ 下载线路已切换：'+j.name+'（直链/视频解析生效，磁力/电驴仍本机直连）'):('❌ '+(j.error||'保存失败'));}
      catch(e){o.textContent='❌ '+e.message}};
    f.onsubmit=async e=>{e.preventDefault();const file=f.file.files[0];if(!file)return;
    const chunks=[];let done=0;
    const up=async(start,end,idx,total)=>{ // 遇 413 自动对半切小再传，网关上限再低也能过
      const fd=new FormData();fd.append('chunk',file.slice(start,end),file.name); // 原文件名，不在 mp4 后面加 .part
      fd.append('partIndex',idx);fd.append('partTotal',total);
      let lastErr='';for(let a=0;a<3;a++){try{const r=await fetch('/api/upload-chunk',{method:'POST',body:fd});
        if(r.status===413&&end-start>262144){const mid=start+Math.floor((end-start)/2);await up(start,mid,idx,total);await up(mid,end,idx,total);return;}
        const j=await r.json().catch(()=>null);if(j&&j.ok){chunks.push(j.chunk);done+=end-start;out.textContent='上传中… '+Math.round(done/file.size*100)+'%（'+chunks.length+' 片）';return;}
        lastErr=(j&&j.error)||('服务器返回 '+r.status);}catch(e){lastErr=e.message}
        out.textContent='重试 '+(a+1)+'/3…';await new Promise(r=>setTimeout(r,1500));}
      throw new Error('分片上传失败：'+lastErr+'（检查网络后重试）');};
    try{const total=Math.max(1,Math.ceil(file.size/CHUNK));
      for(let i=0;i<total;i++)await up(i*CHUNK,Math.min(file.size,(i+1)*CHUNK),i,total);
      out.textContent='合并记录中…';
      const r=await fetch('/api/upload-complete',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({fileName:file.name,mimeType:file.type||null,sizeBytes:file.size,chunks})});
      const j=await r.json().catch(()=>({}));if(!j.url)throw new Error(j.error||'生成链接失败');
      out.innerHTML='✅ 下载地址：<a href="'+j.downloadUrl+'">'+j.downloadUrl+'</a><br>🔗 分享页：<a href="'+j.url+'">'+j.url+'</a>';
    }catch(err){out.textContent='❌ '+err.message}};
    // 折叠区：默认收起只显示条数不占地方，点标题展开/收起，状态记 localStorage
    const initFold=(key,headId,bodyId)=>{const head=$(headId),body=$(bodyId);if(!head||!body)return;
      const apply=open=>{head.classList.toggle('open',open);body.classList.toggle('open',open);};
      apply(localStorage.getItem(key)==='1');
      head.addEventListener('click',()=>{const open=!body.classList.contains('open');apply(open);
        try{localStorage.setItem(key,open?'1':'0');}catch{}});};
    initFold('fold-odone','odoneHead','odone');
    initFold('fold-recent','recentHead','recentList');
    const escH=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const stTxt={downloading:'⬇️ 下载中',queued:'⏳ 排队',uploading:'📤 转存电报中',done:'✅ 完成',failed:'XXX 出错',cancelled:'🚫 已取消',paused:'⏸️ 已暂停'};
    let recentRows=[],recentShowAll=false;
    function renderRecent(){const rows=recentRows;
      const dwb=w=>w==='sin'?'<span class="workerbadge sin"><img src="https://flagcdn.com/w40/sg.png" alt="">新加坡线下</span>':w==='vps-us'?'<span class="workerbadge vps"><img src="https://flagcdn.com/w40/us.png" alt="">美国VPS线下</span>':w==='idx-tw'?'<span class="workerbadge idxtw"><img src="https://flagcdn.com/w40/tw.png" alt="">idx路线-tw</span>':w==='idx-fr'?'<span class="workerbadge idxfr"><img src="https://flagcdn.com/w40/fr.png" alt="">idx路线-fr</span>':w==='cf-http'?'<span class="workerbadge cfhttp">☁️ cf-http线下</span>':w==='vps-film'?'<span class="workerbadge vpsfilm">🎬 影视VPS线下</span>':w==='idx'?'<span class="workerbadge idx">IDX线下</span>':w==='was'?'<span class="workerbadge was"><img src="https://flagcdn.com/w40/us.png" alt="">华盛顿线下</span>':'';
      const shown=recentShowAll?rows:rows.slice(0,30);
      $('recentList').innerHTML=(shown.map(x=>'<div class="row"><div>'+dwb(x.downloadWorker)+'<a href="/s/'+x.code+'">'+escH(x.name)+'</a><br><small>'
        +(x.size?(Number(x.size)/1048576).toFixed(2)+' MB':'-')+' · 下载 '+x.downloads
        +(x.createdAt?' · '+new Date(x.createdAt).toLocaleString('zh-CN'):'')
        +'</small></div><a class="btn" href="/d/'+x.code+'">下载</a></div>').join('')
        +(rows.length>30?'<button type="button" id="recentMore" style="width:100%;margin-top:8px">'+(recentShowAll?'收起，只看最近 30 条':'显示全部 '+rows.length+' 条')+'</button>':''))
        ||'<p><small>还没有文件，上传一个或给机器人发文件。</small></p>';
      const more=$('recentMore');if(more)more.onclick=()=>{recentShowAll=!recentShowAll;renderRecent();};}
    async function loadRecent(){try{const r=await fetch('/api/files');const rows=await r.json().catch(()=>null);
      if(!Array.isArray(rows))return;
      recentRows=rows;$('recentCnt').textContent=rows.length;renderRecent();
      }catch{}}
    const fmtTotalSpeed=n=>{n=Math.max(0,Math.round(Number(n)||0));
      return '⚡ 总速度 '+n.toLocaleString()+' KB/s'+(n>=1024?' ('+(n/1024).toFixed(1)+' MB/s)':'');};
    async function loadTotalSpeed(){if(document.hidden)return;
      try{const r=await fetch('/api/offline/total-speed?t='+Date.now(),{cache:'no-store'});const j=await r.json().catch(()=>null);
        if(j&&j.ok&&$('totalSpeed'))$('totalSpeed').textContent=fmtTotalSpeed(j.totalKBs);}catch{}}
    async function loadTasks(){try{const r=await fetch('/api/offline');const j=await r.json().catch(()=>null);
      if(!j||!Array.isArray(j.tasks))throw new Error('服务器返回异常 '+r.status);
      otaskerr.innerHTML='';
      $('odedupe').textContent='⏭️ 已剔除 '+(Number(j.dedupeCount)||0).toLocaleString()+' 条';
      if(j.engine&&j.engine.disk)$('odisk').textContent='服务器可用空间 '+j.engine.disk.freeMB+'MB（持久卷共 '+j.engine.disk.totalMB+'MB）；大文件自动边下边转存，不占满空间。';
      if(j.traffic){const fm=n=>{n=Number(n)||0;return n>=1073741824?(n/1073741824).toFixed(2)+'GB':n>=1048576?(n/1048576).toFixed(1)+'MB':n>=1024?(n/1024).toFixed(1)+'KB':n+'B'};
        const card=(ico,label,x)=>'<div class="tcard"><span class="tico">'+ico+'</span><b>'+label+' '+fm(x.total)+'</b><small><span class="dn">⬇ 下载 '+fm(x.rx)+'</span><br><span class="up">⬆ 上传 '+fm(x.tx)+'</span></small></div>';
        const rt=j.traffic.today.routes||{},pct=n=>j.traffic.today.total?Math.round((Number(n)||0)/j.traffic.today.total*100)+'%':'—';
        const rrow=(cls,label,x)=>'<div class="rrow"><span class="'+cls+'">'+label+'</span><b>'+fm(x&&x.total)+' · '+pct(x&&x.total)+'</b></div>';
        const vpsLines=(j.traffic.lineStatus||[]).filter(l=>l.todayTotal>0||l.monthTotal>0)
          .map(l=>escH(l.name)+' 今日'+fm(l.todayTotal)+'('+l.dailyPct+'%上限) 本月'+fm(l.monthTotal)+'('+l.monthlyPct+'%)'+(l.level==='over'?' ⚠️已达上限自动避开':l.level==='warn'?' ⚠️接近上限':'')).join(' · ');
        const wm=(label,x)=>label+' 外部VPS '+fm(x.routes&&x.routes.vps&&x.routes.vps.total)+' · 直达 '+fm(x.routes&&x.routes.local&&x.routes.local.total);
        $('otraffic').innerHTML='<div class="traffic-head"><span class="ticon">📊</span>服务器流量<span class="eq"><i></i><i></i><i></i><i></i></span><small>华盛顿源站 · 网卡实测<br>从 '+(j.traffic.since?new Date(j.traffic.since).toLocaleDateString('zh-CN'):'今天')+' 开始统计</small></div><div class="traffic-grid">'
          +card('☀️','今日',j.traffic.today)+card('📆','本周',j.traffic.week)+card('🌙','本月',j.traffic.month)+'</div>'
          +'<div class="troute"><div class="rhead">🔎 今日流量来源（自动识别）</div>'
          +rrow('vps','🌐 外部VPS线路'+(vpsLines?'（'+vpsLines+'）':''),rt.vps)
          +rrow('local','🖥️ 当前服务器直达',rt.local)
          +rrow('builtin','🚀 自带线路（旧金山/新加坡/达拉斯/法兰克福）',rt.builtin)
          +rrow('','⚙️ 当前服务器其他（找源下载/转存电报等）',rt.other)
          +'<small>'+wm('本周',j.traffic.week)+'；'+wm('本月',j.traffic.month)
          +'。经线路的流量同时经过源站，已含在上方总量里，不重复加；识别从今天上线后开始累计。</small></div>';}
      // 任务排序（用户定）：正在下载/转存的 5 条置顶，其后排队、暂停、失败、取消、完成；
      // 同状态按线路（华盛顿→新加坡→美国VPS）+创建时间+id 稳定排序，刷新不跳动。
      const taskStatusRank={downloading:0,uploading:0,queued:1,paused:2,failed:3,cancelled:4,done:5};
      const taskLineRank={was:0,sin:1,'vps-us':2,idx:3,'idx-tw':4,'idx-fr':5,'cf-http':6,'vps-film':7};
      const qRank=t=>t.restartPhase==='restart-queued'?0:t.sourceProbePhase==='rotate-queued'?1:t.retryPhase==='priority-queued'?2:(t.queueDemoted||t.retryPhase==='normal-queued')?4:3;
      const qTime=t=>qRank(t)===4?(Number(t.demotedQueuedAt)||Number(t.retryQueuedAt)||Date.now()):Number(t.restartQueuedAt)||Number(t.sourceProbeQueuedAt)||Number(t.retryQueuedAt)||new Date(t.createdAt||0).getTime()||0;
      const sortedTasks=[...j.tasks].sort((a,b)=>
        ((taskStatusRank[a.status]??6)-(taskStatusRank[b.status]??6))
        ||(a.status==='queued'&&b.status==='queued'?qRank(a)-qRank(b):0)
        ||((taskLineRank[a.worker||a.assignedWorker]??0)-(taskLineRank[b.worker||b.assignedWorker]??0))
        ||(a.status==='queued'&&b.status==='queued'?qTime(a)-qTime(b):new Date(a.createdAt||0)-new Date(b.createdAt||0))
        ||String(a.id).localeCompare(String(b.id)));
      // 排队序号：按分配线路内排（出错优先重试最前，普通重试按入队时间），前面还有几个一目了然
      const queuePos={};{const byLine={};
        sortedTasks.filter(t=>t.status==='queued')
          .sort((a,b)=>qRank(a)-qRank(b)||qTime(a)-qTime(b)||String(a.id).localeCompare(String(b.id)))
          .forEach(t=>{const w=t.assignedWorker||t.worker||'was';byLine[w]=(byLine[w]||0)+1;queuePos[t.id]=byLine[w];});}
      // 总速度只由 1 秒轮询更新，任务列表刷新不覆盖，防两个快照打架跳数
      const lineName=w=>w==='sin'?'新加坡线':w==='vps-us'?'美国VPS线':w==='idx-tw'?'idx路线-tw':w==='idx-fr'?'idx路线-fr':w==='cf-http'?'cf-http线':w==='vps-film'?'影视VPS线':w==='idx'?'IDX线':'华盛顿线';
      const taskRow=t=>{const pct=t.status==='done'?100:Math.max(0,Math.min(100,Number(t.progress)||0));
      const searching=['downloading','uploading'].includes(t.status)&&!(pct>0);const queued=t.status==='queued';
      const stCls=['downloading','uploading','queued','paused','failed','cancelled','done'].includes(t.status)?t.status:'queued';
      const pos=queuePos[t.id]||1;
      const retryWait=t.status==='failed'&&t.retryPhase==='priority-wait';
      const retrySecs=retryWait&&t.retryAt?Math.max(0,Math.ceil((Number(t.retryAt)-Date.now())/1000)):0;
      const retryCountdown=retrySecs>0?'约'+Math.floor(retrySecs/60)+'分'+(retrySecs%60)+'秒后优先自动重试':'即将优先自动重试';
      const prioQ=queued&&t.retryPhase==='priority-queued';
      const normalQ=queued&&t.retryPhase==='normal-queued';
      const demotedQ=queued&&(t.queueDemoted||normalQ);
      const probeQ=queued&&t.sourceProbePhase==='rotate-queued';
      const probeActive=['downloading','uploading'].includes(t.status)&&t.sourceProbePhase==='rotate-active';
      const pausedQ=queued&&!!t.pausedAutoQueue;
      const restartQ=queued&&t.restartPhase==='restart-queued';
      const restartActive=['downloading','uploading'].includes(t.status)&&t.restartPhase==='restart-active';
      const bar='<div class="pbar '+stCls+'"><div class="pfill '+(searching?'searching':stCls)+'" style="width:'+pct+'%"></div></div>'
        +'<div class="plabel '+stCls+'"><span>'
        +(restartQ?'⏳ 重启优先恢复 · 排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :probeQ?'🔎 换线找源 · 排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :prioQ?'⏳ 出错优先重试排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :demotedQ?'⏳ 排队最后面第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :pausedQ?'⏳ 暂停自动入队 · 排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :queued?'⏳ 排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :probeActive?'🔎 换线找源中 · '+lineName(t.worker)
          :restartActive?'⬇️ 重启优先恢复 · 断点续传 · '+lineName(t.worker)
          :searching?'🔎 找源中 · '+lineName(t.worker)
          :t.status==='downloading'?'⬇️ 正在下载 · '+lineName(t.worker)
          :t.status==='uploading'?'📤 转存中 · '+lineName(t.worker)
          :t.status==='paused'?'⏸️ 已暂停':t.status==='done'?'✅ 已完成'
          :retryWait?'XXX 出错 · '+retryCountdown
          :t.status==='failed'?'XXX 出错':'🚫 已取消')
        +'</span><span>'+Math.round(pct)+'%'
        +(['downloading','uploading'].includes(t.status)
          ? ' · <b class="speedkb">'+(Number(t.speedKBs)>0?Math.round(Number(t.speedKBs)).toLocaleString():'0')+' KB/s</b>'
            +(Number(t.speedKBs)>=1024?' ('+(Number(t.speedKBs)/1024).toFixed(1)+' MB/s)':'')
          : '')
        +'</span></div>';
      const stBadge='<span class="stbadge '+stCls+'">'
        +(['downloading','uploading'].includes(t.status)?'<i></i>':'')
        +(restartQ?'⏳ 重启优先恢复第'+pos+'位':restartActive?'⬇️ 重启优先恢复':probeQ?'🔎 换线找源第'+pos+'位':probeActive?'🔎 换线找源中':prioQ?'⏳ 优先重试排队第'+pos+'位':demotedQ?'⏳ 排队最后面第'+pos+'位'
          :pausedQ?'⏳ 暂停自动入队第'+pos+'位':queued?'⏳ 排队第'+pos+'位':retryWait?'XXX 出错 · 2分钟后优先重试':stTxt[t.status]||t.status)+'</span>';
      const badgeWorker=['downloading','uploading'].includes(t.status)?t.worker:(t.assignedWorker||t.worker);
      const wb=badgeWorker==='sin'?'<span class="workerbadge sin"><img src="https://flagcdn.com/w40/sg.png" alt="">新加坡第二线</span>':badgeWorker==='vps-us'?'<span class="workerbadge vps"><img src="https://flagcdn.com/w40/us.png" alt="">美国VPS第三线</span>':badgeWorker==='idx-tw'?'<span class="workerbadge idxtw"><img src="https://flagcdn.com/w40/tw.png" alt="">idx路线-tw</span>':badgeWorker==='idx-fr'?'<span class="workerbadge idxfr"><img src="https://flagcdn.com/w40/fr.png" alt="">idx路线-fr</span>':badgeWorker==='cf-http'?'<span class="workerbadge cfhttp">☁️ cf-http线</span>':badgeWorker==='vps-film'?'<span class="workerbadge vpsfilm">🎬 影视VPS线</span>':badgeWorker==='idx'?'<span class="workerbadge idx">IDX试用线</span>':'<span class="workerbadge was"><img src="https://flagcdn.com/w40/us.png" alt="">华盛顿原线</span>';
      return '<div class="row task-'+stCls+'"><div style="flex:1;min-width:0">'+stBadge+wb+(t.source?'<span class="srcbadge">'+escH(t.source)+'</span>':'')+escH(t.name)+'<br><small>'
      +(restartQ?'⏳ 重启优先恢复 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位（断点续传）'
        :restartActive?'⬇️ 重启优先恢复 · 断点续传中'
        :probeQ?'🔎 换线找源 · 已找过'+(t.sourceProbeTried||[]).length+'条线，换'+lineName(t.assignedWorker||t.worker)+'继续找 · 第 '+pos+' 位'
        :probeActive?'🔎 换线找源中 · 已找过'+(t.sourceProbeTried||[]).length+'条线'
        :prioQ?'⏳ 出错优先重试排队中 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位'
        :demotedQ?'⏳ 已分配到排队最后面 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位（'+escH(t.demotionReason||'反复出错/找不到源')+'）'
        :pausedQ?'⏳ 暂停自动入队 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位（断点保留）'
        :queued?'⏳ 排队中（前面完成自动开始）· '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位':searching?'🔎 找源/获取文件信息中（还没开始下文件）'
        :(stTxt[t.status]||t.status)+' · 已下 '+Math.round(pct)+'%')
      +(t.mode==='stream'&&t.status!=='done'?' · 边下边转存':'')
      +(t.uploadedBytes>0&&t.status!=='done'?' · 已转存 '+(Number(t.uploadedBytes)/1048576).toFixed(1)+'MB（'+(t.chunkCount||0)+' 片）':'')
      +(t.size?' · 共 '+(Number(t.size)/1048576).toFixed(1)+'MB':'')
      +(t.error?' · '+escH(t.error):'')+'</small>'+bar+'</div>'
      +'<span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-items:center">'
      +(t.shareCode?'<a class="btn" href="/s/'+t.shareCode+'">▶️ 播放</a><a class="btn" href="/d/'+t.shareCode+'">下载</a>':'')
      +'<select class="ops" data-ops="'+escH(t.id)+'" data-name="'+escH(t.name)+'" data-link="'+escH(t.link||'')+'" aria-label="任务操作">'
      +'<option value="">操作…</option>'
      +(['downloading','queued','uploading'].includes(t.status)?'<option value="pause">⏸️ 暂停后自动入队</option>':'')
      +(['paused','cancelled','failed'].includes(t.status)?'<option value="resume">▶️ 继续</option>':'')
      +(['downloading','queued','uploading','paused'].includes(t.status)?'<option value="cancel">🚫 取消</option>':'')
      +(t.link?'<option value="copy">📋 复制原始地址</option>':'')
      +'<option value="delete">🗑️ 删除任务</option></select></span></div>'};
      const active=sortedTasks.filter(t=>t.status!=='done'),done=sortedTasks.filter(t=>t.status==='done');
      if(!window.__bulkBusy){const rn=sortedTasks.filter(t=>['cancelled','failed'].includes(t.status)).length;
      const pn=sortedTasks.filter(t=>['downloading','queued','uploading'].includes(t.status)).length;
      const rb=$('resumeAllBtn'),pb=$('pauseAllBtn');
      if(rb){rb.textContent='▶️ 一键全部下载（'+rn+'）';rb.disabled=!rn;}
      if(pb){pb.textContent='⏸️ 一键全部暂停后自动入队（'+pn+'）';pb.disabled=!pn;}}
      otasks.innerHTML=active.map(taskRow).join('')
      ||'<p><small>没有进行中的任务。把磁力/电驴地址粘贴到上面框里，点「开始离线下载」；下好的会自动移到下面「已下载完成」。</small></p>';
      $('odoneWrap').style.display=done.length?'':'none';
      $('odoneCnt').textContent=done.length;
      $('odone').innerHTML=done.map(taskRow).join('');
      }catch(e){otaskerr.innerHTML='<small>⚠️ 任务列表暂时读不到（'+escH(e.message)+'），已显示的任务先保留，稍后自动重试。</small>';}}
    const taskOps=async e=>{const sel=e.target.closest('[data-ops]');if(!sel||!sel.value)return;
      const act=sel.value,id=sel.dataset.ops,name=sel.dataset.name||'这个任务';sel.value='';
      if(act==='copy'){const link=sel.dataset.link;
        try{await navigator.clipboard.writeText(link);oout.textContent='✅ 原始地址已复制';}
        catch{prompt('复制原始地址：',link);}return;}
      if(act==='cancel'&&!confirm('确定取消任务「'+name+'」吗？原始地址会保留，之后可继续。'))return;
      if(act==='delete'&&!confirm('确定删除任务「'+name+'」吗？删了任务和原始地址就没了（已下好的文件不受影响）。'))return;
      const label={pause:'暂停后自动入队',resume:'继续',cancel:'取消',delete:'删除'}[act];
      oout.textContent='⏳ '+label+'中…';
      try{const r=await fetch('/api/offline/'+encodeURIComponent(id)+'/'+act,{method:'POST'});
        const j=await r.json().catch(()=>({}));
        oout.textContent=j.ok?('✅ 已'+label+'：'+name):('❌ '+(j.error||label+'失败，服务器返回 '+r.status));
      }catch(err){oout.textContent='❌ '+label+'失败：'+err.message}
      loadTasks();};
    const bulkOps=async act=>{if(window.__bulkBusy)return;window.__bulkBusy=true;
      const rb=$('resumeAllBtn'),pb=$('pauseAllBtn');if(rb)rb.disabled=true;if(pb)pb.disabled=true;
      oout.textContent=act==='resume-all'?'⏳ 一键全部下载：重新排队中…':'⏳ 一键全部暂停后自动入队中…';
      try{const r=await fetch('/api/offline/'+act,{method:'POST'});const j=await r.json().catch(()=>({}));
        oout.textContent=j.ok?(act==='resume-all'
          ?('✅ 已一键全部下载：'+j.resumed+' 个重新排队'+(j.skipped?'，'+j.skipped+' 个跳过（已完成同地址/空间不足等）':'')+'，三线同时下5个、其余紫色排队')
          :('✅ 已一键全部暂停并自动入队：暂停 '+j.paused+' 个，已入队 '+(j.queued||0)+' 个，跨线未停完的停后自动入队，断点都保留'))
          :('❌ '+(j.error||'操作失败，服务器返回 '+r.status));
      }catch(err){oout.textContent='❌ 操作失败：'+err.message}
      window.__bulkBusy=false;loadTasks();};
    if($('resumeAllBtn'))$('resumeAllBtn').onclick=()=>bulkOps('resume-all');
    if($('pauseAllBtn'))$('pauseAllBtn').onclick=()=>bulkOps('pause-all');
    otasks.addEventListener('change',taskOps);
    $('odone').addEventListener('change',taskOps);
    async function submitOffline(link){
      if(!link){oout.textContent='❌ 先把磁力/电驴地址粘贴到框里';linkInput.focus();return;}
      const btn=$('offlineBtn');btn.disabled=true;btn.textContent='提交中…';
      oout.textContent='⏳ 提交中…磁力提交后先找源，0% 是在等源。';
      oout.scrollIntoView({block:'center',behavior:'smooth'});
      try{const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),600000); // 多地址无上限，逐个入队可能较久
      const r=await fetch('/api/offline',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({link}),signal:ctl.signal});
      clearTimeout(timer);
      const j=await r.json().catch(()=>({}));
      // 提交成功清空输入框（用户要求）；有错误保留地址方便改了再提交（重复的会自动去重）
      if(j.ok&&!(j.summary&&j.summary.errors))linkInput.value='';
      oout.style.whiteSpace='pre-line';
      oout.textContent=(j.total>1||(j.summary&&(j.summary.errors||j.summary.skippedOwn)))&&j.summaryText?j.summaryText
        :j.ok?(j.alreadyDone?('✅ 这个地址已经下载完成了，不重复下载：'+j.task.name+'，看下面「已下载完成」播放/下载'):j.duplicate?('ℹ️ 这个地址已经在下载了：'+j.task.name+'，看下面任务列表进度（找源中 0% 正常）'):j.retried?('✅ 之前失败的任务已重新开始：'+j.task.name+'，已下部分续传，看下面任务列表进度'):(j.task.status==='queued'?('⏳ 已排队：'+j.task.name+'，前面任务完成自动开始（最多2个同时下载），下好后机器人会回下载地址'):('✅ 已提交离线下载：'+j.task.name+'，正在找源（0% 正常），下好后机器人会回下载地址')))
        :('❌ 提交失败：'+(j.error||'服务器返回 '+r.status)+'。地址还留在框里，可以再点一次。');
      }catch(err){oout.textContent='❌ 提交失败：'+(err.name==='AbortError'?'等太久没回应':err.message)+'。地址还留在框里，可以再点一次。';}
      btn.disabled=false;btn.textContent='开始离线下载';
      await loadTasks();oout.scrollIntoView({block:'center',behavior:'smooth'});}
    of.addEventListener('submit',e=>{e.preventDefault();submitOffline(linkInput.value.trim());});
    tf.onsubmit=async e=>{e.preventDefault();oout.textContent='⏳ 提交种子中…';oout.scrollIntoView({block:'center',behavior:'smooth'});
      try{const r=await fetch('/api/offline/torrent',{method:'POST',body:new FormData(tf)});
      const j=await r.json().catch(()=>({}));
      oout.textContent=j.ok?(j.alreadyDone?('✅ 这个种子已经下载完成了，不重复下载：'+j.task.name):j.duplicate?('ℹ️ 这个种子已经在下载了：'+j.task.name):('✅ 已开始离线下载种子：'+j.task.name+'，看下面任务列表进度')):('❌ '+(j.error||'提交失败，服务器返回 '+r.status));}
      catch(err){oout.textContent='❌ 提交失败：'+err.message}
      loadTasks();};
    loadTasks();loadTotalSpeed();setInterval(loadTotalSpeed,1000);setInterval(()=>{if(!document.hidden)loadTasks();},30000); // 主控低频：面板30秒刷新，后台标签不刷
    loadRecent();setInterval(()=>{if(!document.hidden)loadRecent();},60000); // 最近分享60秒刷新
    // 兜底：旧缓存页面曾把表单 GET 跳转成 /?link=磁力…，自动填回并提交一次，随即清掉参数防刷新重复提交
    const qLink=new URLSearchParams(location.search).get('link');
    if(qLink){history.replaceState(null,'',location.pathname);
      linkInput.value=qLink;submitOffline(qLink.trim());}</script>`))});function lc(t){return ee?be?pe?!0:(t.status(400).json({error:`还差一步：先给电报机器人${tt?" @"+tt:""} 发一次 /start，它记下存档会话后回来刷新再上传；或直接把文件发给机器人。`}),!1):(t.status(500).json({error:"机器人还没配置：打开 /setup 填 BOT_TOKEN"}),!1):(t.status(500).json({error:"Prisma 数据库还没连上：打开 /setup 填直连串保存后再上传"}),!1)}function dc(t,e){let n=t||"";try{let o=Buffer.from(n,"latin1").toString("utf8");o&&!o.includes("�")&&(n=o)}catch{}return du(n,go[e]||"bin")}ae.post("/api/upload-chunk",ht,Uh.single("chunk"),async(t,e)=>{try{if(!lc(e))return;if(!t.file)return e.status(400).json({error:"没收到分片"});let n=uu(dc(t.file.originalname,t.file.mimetype)),o=await cs(t.file.buffer,n,"application/octet-stream");e.json({ok:!0,chunk:o})}catch(n){e.status(500).json({error:n.message})}});ae.post("/api/upload-complete",ht,oo.json({limit:"64mb"}),async(t,e)=>{try{if(!lc(e))return;let n=t.body||{},o=Array.isArray(n.chunks)?n.chunks.filter(g=>g&&g.fileId):[];if(!o.length)return e.status(400).json({error:"没有分片记录"});let i=o.reduce((g,b)=>g+Number(b.size||0),0);if(Ga>0&&i>Ga*1024*1024)return e.status(400).json({error:"文件超过上限 "+qi});let d=Wn(n.fileName,go[n.mimeType]||"bin"),p=n.sizeBytes!=null?BigInt(n.sizeBytes):BigInt(o.reduce((g,b)=>g+Number(b.size||0),0)),m=await wo({file:{fileId:o[0].fileId,fileUniqueId:o[0].fileUniqueId||null,fileName:d,mimeType:n.mimeType||null,sizeBytes:p},chatId:o[0].chatId,messageId:o[0].messageId,uploaderId:"web",chunks:o});sc(m,t).catch(()=>{}),e.json({ok:!0,code:m.shortCode,url:kt(m.shortCode,t),downloadUrl:$t(m.shortCode,t),chunks:o.length})}catch(n){e.status(500).json({error:n.message})}});ae.post("/api/upload",ht,Mh.single("file"),async(t,e)=>{try{if(!lc(e))return;if(!t.file)return e.status(400).json({error:"没收到文件"});let n=dc(t.file.originalname,t.file.mimetype),o=t.file.buffer,i=Math.max(1,Math.ceil(o.length/pn)),d=[];for(let m=0;m<i;m++)d.push(await cs(o.subarray(m*pn,(m+1)*pn),uu(n),"application/octet-stream"));let p=await wo({file:{fileId:d[0].fileId,fileUniqueId:d[0].fileUniqueId,fileName:n,mimeType:t.file.mimetype||null,sizeBytes:BigInt(o.length)},chatId:d[0].chatId,messageId:d[0].messageId,uploaderId:"web",chunks:d});sc(p,t).catch(()=>{}),e.json({ok:!0,code:p.shortCode,url:kt(p.shortCode,t),downloadUrl:$t(p.shortCode,t),chunks:d.length})}catch(n){e.status(500).json({error:n.message})}});ae.post("/api/offline",ht,async(t,e)=>{try{let n=await no(t.body?.link,t,Le());if(!n.total)return e.status(400).json({error:"不认识这个地址。支持：ed2k 电驴、magnet 磁力、http/https/ftp 直链、全球视频网站播放页（只公开无DRM）、thunder 迅雷、qqdl、flashget 快车",total:0});let o=n.results[0]||{},i=n.results.some(p=>!p.error&&!p.skippedOwn),d={ok:i,total:n.total,summary:n.summary,summaryText:ro(n,"看下面任务列表进度，下好后机器人会回下载地址。"),results:n.results.map(p=>({name:p.task&&p.task.name||"",status:p.task&&p.task.status||"",duplicate:!!p.duplicate,retried:!!p.retried,alreadyDone:!!p.alreadyDone,skippedOwn:!!p.skippedOwn,error:p.error||""})),duplicate:!!o.duplicate,retried:!!o.retried,alreadyDone:!!o.alreadyDone,task:o.task?{id:o.task.id,name:o.task.name,kind:o.task.kind,status:o.task.status,shareCode:o.task.shareCode||""}:null,error:o.error||(n.summary.skippedOwn===n.total?"这是自家播放/下载地址，不重复下载":"")};e.status(i?200:400).json(d)}catch(n){e.status(400).json({error:n.message})}});var Wh=fn({storage:fn.memoryStorage(),limits:{fileSize:5*1024*1024}});ae.post("/api/offline/torrent",ht,Wh.single("torrent"),async(t,e)=>{try{if(!t.file)return e.status(400).json({error:"没收到种子文件"});let{task:n,duplicate:o,alreadyDone:i}=await We.createTorrentTask(t.file.buffer,dc(t.file.originalname),t,Le());e.json({ok:!0,duplicate:!!o,alreadyDone:!!i,task:{id:n.id,name:n.name,kind:n.kind,status:n.status,shareCode:n.shareCode||""}})}catch(n){e.status(400).json({error:n.message})}});var Ks={at:0,body:null};ae.get("/api/offline/total-speed",ht,async(t,e)=>{if(Ks.body&&Date.now()-Ks.at<400)return e.json(Ks.body);let n=await We.totalSpeed().catch(()=>null),o=n?{ok:!0,totalKBs:n.totalKBs,active:n.active,byWorker:n.byWorker||{}}:{ok:!1,totalKBs:0,active:0};n&&(Ks={at:Date.now(),body:o}),e.json(o)});ae.get("/api/offline",ht,async(t,e)=>{let n=await We.listTasks().catch(()=>[]),o=await We.dedupeCount().catch(()=>0),i={"magnet-bt":"🧲 磁力",torrent:"🧲 种子",ed2k:"🐴 电驴",http:"🔗 直链"},d=w=>{try{return JSON.parse(w.streamState||"{}").autoRetry||null}catch{return null}},p=w=>{try{return JSON.parse(w.streamState||"{}").pausedAutoQueue||null}catch{return null}},m=w=>{try{return JSON.parse(w.streamState||"{}").restartPriority||null}catch{return null}},g=w=>{try{return JSON.parse(w.streamState||"{}").queueDemotion||null}catch{return null}},b=w=>{try{return JSON.parse(w.streamState||"{}").sourceProbe||null}catch{return null}};e.json({ok:!0,engine:We.health(),traffic:ja.sample(),dedupeCount:o,tasks:n.map(w=>{let T=d(w);return{id:w.id,name:w.name,kind:w.kind,status:w.status,progress:w.progress,source:w.kind==="video"?Qs.sourceOf(w.link).icon+" "+Qs.sourceOf(w.link).label:i[w.kind]||w.kind,error:w.error,shareCode:w.shareCode,mode:w.mode,worker:(()=>{let O=["downloading","uploading"].includes(w.status)?w.workerId||w.assignedWorker:w.assignedWorker||w.workerId;return["was","sin","vps-us","idx","idx-tw","idx-fr","cf-http","vps-film"].includes(O)?O:"was"})(),assignedWorker:["was","sin","vps-us","idx","idx-tw","idx-fr","cf-http","vps-film"].includes(w.assignedWorker)?w.assignedWorker:"was",createdAt:w.createdAt?new Date(w.createdAt).toISOString():null,uploadedBytes:w.uploadedBytes,chunkCount:w.chunkCount,size:w.size!=null?String(w.size):null,link:w.link&&!w.link.startsWith("torrent-file:")?w.link:"",speedKBs:(()=>{if(!["downloading","uploading"].includes(w.status)||!(w.updatedAt&&Date.now()-new Date(w.updatedAt).getTime()<3e4))return 0;if(Number(w.speedKbs)>0)return Math.round(Number(w.speedKbs));let x=String(w.error||"").match(/速度\s*([\d.]+)\s*([KMG]i?B)\/s/i)||String(w.error||"").match(/·\s*([\d.]+)\s*([KMG]i?B)\/s/i);if(!x)return 0;let B={KB:1,KIB:1,MB:1024,MIB:1024,GB:1048576,GIB:1048576};return Math.round(Number(x[1])*(B[x[2].toUpperCase()]||0))})(),retryPhase:T?.phase||"",retryAt:T?.retryAt||null,retryFailures:T?.failures||0,retryQueuedAt:T?.queuedAt||null,pausedAutoQueue:!!p(w),pausedAutoQueuedAt:p(w)?.queuedAt||null,restartPhase:m(w)?.phase||"",restartQueuedAt:m(w)?.queuedAt||null,queueDemoted:!!g(w),demotedQueuedAt:g(w)?.queuedAt||null,demotionReason:g(w)?.reason||"",demotionCount:g(w)?.count||0,sourceProbePhase:b(w)?.phase||"",sourceProbeTried:b(w)?.tried||[],sourceProbeQueuedAt:b(w)?.queuedAt||null}})})});ae.post("/api/maintenance/tracker-fragments",async(t,e)=>{let n=t.body?.dryRun!==!1,o=rt.createHash("sha256").update(String(t.body?.token||"")).digest("hex"),i=Buffer.from(o),d=Buffer.from("8e0823713ad70d722634b1ea424e4c5d29575f00e0fb373776a969f98328461a");if(Date.now()>1797742437e3||i.length!==d.length||!rt.timingSafeEqual(i,d))return e.status(401).json({error:"令牌不对或已过期"});try{e.json(await We.cleanupTrackerFragments(n))}catch(p){e.status(500).json({error:p.message})}});ae.post("/api/offline/pause-all",ht,async(t,e)=>{e.json(await We.pauseAll())});ae.post("/api/offline/resume-all",ht,async(t,e)=>{e.json(await We.resumeAll(t,Le()))});ae.delete("/api/offline/:id",ht,async(t,e)=>{e.json({ok:await We.cancelTask(t.params.id)})});ae.post("/api/offline/:id/pause",ht,async(t,e)=>{let n=await We.pauseTask(t.params.id);e.status(n.ok?200:400).json(n)});ae.post("/api/offline/:id/cancel",ht,async(t,e)=>{e.json({ok:await We.cancelTask(t.params.id)})});ae.post("/api/offline/:id/delete",ht,async(t,e)=>{let n=await We.deleteTask(t.params.id);e.status(n.ok?200:400).json(n)});ae.post("/api/offline/:id/resume",ht,async(t,e)=>{let n=await We.retryTask(t.params.id,t,Le());e.status(n.ok?200:400).json(n.ok?{ok:!0,task:{id:n.task.id,name:n.task.name}}:{ok:!1,error:n.error})});ae.post("/api/offline/:id/retry",ht,async(t,e)=>{let n=await We.retryTask(t.params.id,t,Le());e.status(n.ok?200:400).json(n.ok?{ok:!0,task:{id:n.task.id,name:n.task.name}}:{ok:!1,error:n.error})});ae.get("/s/:code",async(t,e)=>{let n=await mu(t.params.code);if(!n||n.expiresAt&&new Date(n.expiresAt)<new Date)return e.status(404).send(Xn("不存在",'<div class="card">链接不存在或已过期。<br><a href="/">回首页</a></div>'));let o=io(n.fileName,n.mimeType),i=Ft(n.shortCode,t);o==="video"&&Qa.enqueueShare(n,{priority:!0}).catch(()=>{}),(o==="video"||o==="audio")&&Nh(vr(n)||[{fileId:n.telegramFileId}]);let[d,p]=await Promise.all([o==="video"?Qa.variantsFor(n).catch(()=>[]):[],o==="video"||o==="audio"?Kn().catch(()=>[]):[]]),m=z=>{let W=z.quality===1080?"兼容档":`${z.quality}p`;return z.status==="done"?W:z.status==="skipped"?z.quality===1080?"兼容档（原画已兼容）":`${W}（原画更低）`:z.status==="running"?`${W} 生成中 ${z.progress||0}%`:z.status==="failed"?`${W}（未生成）`:`${W}（未生成）`},g=o==="video"?`<div class="btnrow" id="qbar">
    <span class="qnow" id="qnow">当前：原画</span><span class="qnow" id="bufnow" title="已缓冲时长（浏览器分段预取）">缓冲 --s</span>
    <button type="button" data-q="" class="qbtn on" aria-pressed="true">✓ 原画</button>
    ${d.map(z=>`<button type="button" data-q="${z.quality}" class="qbtn" aria-pressed="false" ${z.status==="done"?"":"disabled"}>${m(z)}</button>`).join("")}
    </div>`:"",b=p.length?`<div class="btnrow region-panel" id="linebar">
    <span class="qnow" id="linenow">当前线路：${kr(p[0].cc)}${oe(p[0].country)}${p[0].city?" · "+oe(p[0].city):""} · ${oe(p[0].name)}${p[0].ip?" · "+oe(p[0].ip):""}</span>
    ${p.map(z=>`<button type="button" data-line="${oe(z.id)}" data-name="${oe(z.name)}" data-host="${oe(z.host)}" data-ip="${oe(z.ip)}" data-cc="${z.cc}" data-country="${oe(z.country)}" data-city="${oe(z.city||"")}" data-health="${z.health===!1?"0":"1"}" class="qbtn${z.id==="was"?" on":""}" aria-pressed="${z.id==="was"}" ${z.id!=="was"&&!z.host?"disabled":""}>${z.id==="was"?"✓ ":""}${kr(z.cc)}${oe(z.name)}${z.id!=="was"&&!z.host?"（待开通）":z.health===!1?" ⚠️连不上":""}</button>`).join("")}
    </div>`:"",w=o==="video"?`<div class="btnrow" id="syncbar">
    <span class="qnow" id="syncnow">音画同步：0.0s</span>
    <button type="button" class="qbtn" data-sync="-0.1">声音提前 0.1s</button>
    <button type="button" class="qbtn" data-sync="0.1">声音延后 0.1s</button>
    <button type="button" class="qbtn" data-sync="reset">重置</button>
    </div>`:"",T=z=>`<div class="btnrow fold-head" id="ctlhead" role="button" tabindex="0" aria-expanded="false"><span class="qnow">⚙️ 播放设置（兼容档/分辨率 · 音画同步 · 音量 · 家庭影院）</span><span class="arrow">▾</span></div><div class="fold-body" id="ctlbody">${z}</div>`,O=Object.fromEntries(p.filter(z=>z.host).map(z=>[z.id,z.host])),x=(o==="video"||o==="audio")&&Object.keys(O).length?`<script>(function(){try{var id=localStorage.getItem('play-line');var hosts=${JSON.stringify(O)};
      if(id&&id!=='was'&&hosts[id]){var el=document.getElementById('player');
        window.__initialLine=id;el.src='https://'+hosts[id]+'/p/${n.shortCode}?via='+encodeURIComponent(id);}}catch(e){}})();</script>`:"",B=o==="video"?`<div class="vwrap"><video id="player" controls playsinline crossorigin="anonymous" preload="auto" src="/p/${n.shortCode}"></video></div>${x}`:o==="audio"?`<audio id="player" controls crossorigin="anonymous" preload="auto" src="/p/${n.shortCode}"></audio>${x}`:o==="image"?`<img class="preview" alt="${oe(n.fileName)}" src="/p/${n.shortCode}">`:"",N=(()=>{try{let z=new URL(i);return`intent://${z.host}${z.pathname}${z.search}#Intent;scheme=${z.protocol.replace(":","")};action=android.intent.action.VIEW;type=${o==="audio"?"audio/*":"video/*"};package=com.kmplayer;end`}catch{return`kmplayer://${i}`}})(),te=o==="video"||o==="audio"?`
    <a class="btn" id="extKm" href="${oe(N)}">KMPlayer 打开</a>
    <a class="btn" id="extVlc" href="vlc://${oe(i)}">VLC 打开</a>
    <a class="btn" id="extIina" href="iina://weblink?url=${encodeURIComponent(i)}">IINA 打开</a>
    <a class="btn" id="extPot" href="potplayer://${oe(i)}">PotPlayer 打开</a>`:"";e.send(Xn(n.fileName,`<div class="topbar playhead"><div class="brand"><img class="logo" src="${Yn}" alt="极速影音中心"><span>极速影音中心<small>离线下载 · 高清播放 · 电视直播</small></span>${o==="video"||o==="audio"?'<span class="nowplay" id="nowplay"><span id="nowplaytxt">正在播放</span><span class="eq"><i></i><i></i><i></i><i></i></span></span>':""}</div></div><div class="card sharecard"><div class="playhead"><h2>📄 ${oe(n.fileName)}</h2>
    <p><small>大小 ${qt(n.sizeBytes)} · 已下载 ${n.downloads} 次 · ${new Date(n.createdAt).toLocaleString("zh-CN")}</small></p>
    ${n.caption?`<p>${oe(n.caption)}</p>`:""}</div>
    ${B}
    <div class="playui" id="playui">${o==="video"||o==="audio"?T(o==="video"?b+g+Gd+w:b+Gd):""}
    <div class="btnrow">
    <a class="btn" href="/d/${n.shortCode}">⬇️ 下载文件</a>
    <button type="button" id="copyPlay">📋 复制播放地址</button>${te}
    </div>
    <p class="meta"><small>播放地址：${oe(i)}<br>分享链接：${oe(kt(n.shortCode,t))}</small></p></div></div>
    <script>document.getElementById('copyPlay').onclick=async e=>{
      const url=window.__curPlayUrl||${JSON.stringify(i)};
      try{await navigator.clipboard.writeText(url);e.target.textContent='✅ 已复制播放地址';}
      catch{prompt('复制播放地址：',url);}};
    // 正常播放时功能区自动隐藏，点画面/页面任意处重新显示；暂停时保持显示。
    // 点画面只显示功能（不误暂停），双击画面暂停/播放；底部原生控制条不被遮挡。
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
          if(body&&body.classList.contains('open')){schedule();return;} // 设置展开中不打扰，关了再隐藏
          if(!el.paused&&!el.ended)document.body.classList.add('ui-hidden');
        },2500);
      };
      const poke=()=>{show();schedule();};
      const np=document.getElementById('nowplay'),npt=document.getElementById('nowplaytxt');
      const npState=()=>{if(!np)return;const playing=!el.paused&&!el.ended;
        np.classList.toggle('show',playing||el.currentTime>0);
        np.classList.toggle('paused',!playing);
        if(npt)npt.textContent=playing?'正在播放':(el.ended?'播放结束':'已暂停');};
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
      // 不再用透明点击层盖画面（它会挡住原生 controls，点屏幕不显示进度条）；
      // 只保留原生进度条一条，点画面显示，2.5秒无操作自动隐藏功能区。
      el.addEventListener('click',poke);
    })();
    // 播放设置折叠：点标题展开/收起，记住状态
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
    // 记忆播放（断点续播）：按 shareCode 存 localStorage，每5秒/暂停/离开保存；
    // 打开时进度>10秒且距结尾>30秒自动恢复并提示，可点从头播；播完清记录。
    (function(){
      const el=document.getElementById('player');if(!el)return;
      const code=${JSON.stringify(n.shortCode)},title=${JSON.stringify(Ka.cleanTitle(n.fileName)).replace(/</g,"\\u003c")};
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
        d.textContent='已恢复到 '+fmt(t)+' ';
        const b=document.createElement('button');b.type='button';b.textContent='从头播';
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
        if(el.readyStat