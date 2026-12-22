));e.send(Qn("登录",`<div class="topbar"><div class="brand"><img class="logo" src="${ar}" alt="极速影音中心"><span>极速影音中心<small>离线下载 · 高清播放 · 电视直播</small></span></div></div><div class="card">
    <p><small>欢迎使用，请登陆您的密码</small></p>
    <form id="f"><input type="password" name="password" placeholder="管理密码" required autocomplete="current-password" autofocus>
    <button style="width:100%">进入</button></form><p id="out"></p></div>
    <script>const next=${JSON.stringify(sn(t.query.next))};
    f.onsubmit=async e=>{e.preventDefault();out.textContent='验证中…';
    const r=await fetch('/login',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({password:f.password.value,next})});
    const j=await r.json().catch(()=>({}));
    if(j.ok)location.href=j.next||'/';else out.textContent='❌ '+(j.error||'登录失败');};</script>`))});ne.post("/login",(t,e)=>{if(!He)return e.status(400).json({error:"还没设管理密码，先打开 /setup 设置"});let n=t.headers["x-forwarded-for"]?.split(",")[0]?.trim()||t.ip||"unknown",o=eo.get(n);if(o&&o.until>Date.now())return e.status(429).json({error:"密码错太多次，10 分钟后再试"});if(!To(t.body?.password)){let d=(o?.n||0)+1;if(eo.set(n,{n:d,until:d>=10?Date.now()+600000:0}),d>=10)eo.set(n,{n:0,until:Date.now()+600000});return e.status(401).json({error:"密码不对"})}eo.delete(n),hu(t,e),lu(t);let i=sn(t.body?.next);e.json({ok:!0,next:Oa()&&!En(t)?"/unlock?next="+encodeURIComponent(i):i})});var Pi=new Map;ne.get("/unlock",(t,e)=>{if(!He)return e.redirect("/setup");if(!ln(t))return e.redirect("/login?next="+encodeURIComponent(sn(t.query.next)));if(!Oa()||En(t))return e.redirect(sn(t.query.next));e.send(Qn("面板锁定",`<div class="topbar"><div class="brand"><img class="logo" src="${ar}" alt="极速影音中心"><span>极速影音中心</span></div></div><div class="card">
    <p>\uD83D\uDD12 <b>面板已锁定</b></p>
    <p><small>这是第二层密码（在设置里设的那个，和管理密码不一样）。输入后 7 天内不用再输；分享链接不受影响，照常能打开。</small></p>
    <form id="f"><input type="password" name="password" placeholder="第二层密码" required autocomplete="current-password" autofocus>
    <button style="width:100%">解锁进入</button></form><p id="out"></p>
    <p><small>忘了第二层密码？用管理密码打开 <a href="/setup">设置页</a> 重设或清除，不会锁死。</small></p></div>
    <script>const next=${JSON.stringify(sn(t.query.next))};
    f.onsubmit=async e=>{e.preventDefault();out.textContent='验证中…';
    const r=await fetch('/unlock',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({password:f.password.value,next})});
    const j=await r.json().catch(()=>({}));
    if(j.ok)location.href=j.next||'/';else out.textContent='❌ '+(j.error||'解锁失败');};</script>`))});ne.post("/unlock",(t,e)=>{if(!ln(t))return e.status(401).json({error:"先登录管理密码，再解锁"});if(!Oa())return e.json({ok:!0,next:sn(t.body?.next)});let n=t.headers["x-forwarded-for"]?.split(",")[0]?.trim()||t.ip||"unknown",o=Pi.get(n);if(o&&o.until>Date.now())return e.status(429).json({error:"第二层密码错太多次，10 分钟后再试"});if(!Ae.verifyPanelPassword(t.body?.password,sa)){let i=(o?.n||0)+1;return Pi.set(n,i>=10?{n:0,until:Date.now()+600000}:{n:i,until:0}),e.status(401).json({error:"第二层密码不对"})}Pi.delete(n),mu(t,e),e.json({ok:!0,next:sn(t.body?.next)})});ne.get("/lock",(t,e)=>{e.setHeader("Set-Cookie",`${Ae.UNLOCK_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`),e.redirect("/unlock")});ne.get("/logout",(t,e)=>{e.setHeader("Set-Cookie",[`${fo}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`,`${Ae.UNLOCK_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`]),e.redirect("/login")});ne.get("/",Eo,async(t,e)=>{lu(t);let o=(await ht.list(30).catch(()=>[])).map((w)=>`<div class="row"><div><a href="/s/${w.shortCode}">${ce(w.fileName)}</a><br><small>${Yt(w.sizeBytes)} · 下载 ${w.downloads} · ${new Date(w.createdAt).toLocaleString("zh-CN")}</small></div><a class="btn" href="/d/${w.shortCode}">下载</a></div>`).join("")||"<p><small>还没有文件，上传一个或给机器人发文件。</small></p>",i=!te||!Se,d=!i&&!me,p=ot?`<a class="btn" href="https://t.me/${ce(ot)}" target="_blank">打开机器人 @${ce(ot)}</a>`:"打开你的电报机器人",m=await er(),g=m.find((w)=>w.host&&w.host===Er(t))||m[0],b=`<div class="card region-panel region-oneline"><div class="storage"><span class="dot"></span><div class="region-line">当前线路：<b>${_r(g.cc)}${ce(g.country)}${g.city?" · "+ce(g.city):""} · ${ce(g.name)}</b>${g.ip?" · "+ce(g.ip):""}<span class="eq"><i></i><i></i><i></i><i></i></span><small>　${m.map((w)=>`${_r(w.cc)}${ce(w.name)}${w.id!=="was"&&!w.host?"（待开通）":w.health===!1?" ⚠️连不上":""}`).join(" ")}</small></div></div></div>`;e.send(Qn("极速影音中心",`<div class="topbar"><div class="brand"><img class="logo" src="${ar}" alt="极速影音中心"><span>极速影音中心<small>离线下载 · 高清播放 · 电视直播</small></span></div>
    <nav class="nav"><a href="/cinema">\uD83C\uDFAC 影视站</a><a href="/tv">\uD83D\uDCFA 电视台</a><a href="/setup">⚙️ 设置</a>${Oa()?'<a href="/lock">\uD83D\uDD12 锁定</a>':""}<a href="/logout">退出</a></nav></div>
    ${b}
    ${i?'<div class="card notice">⚙️ 还没配置完（Prisma / 机器人）：<a href="/setup">打开配置页</a>填一次即可。</div>':""}
    ${d?`<div class="card notice">\uD83D\uDC49 还差一步才能网页上传：先给机器人发一次 <b>/start</b>，它会自动记下存档会话。${p}<br><small>发完回来刷新本页即可上传；也可以直接把文件发给机器人，它会回分享链接。</small></div>`:""}
    ${me?`<div class="card"><div class="storage"><span class="dot"></span><div>分片存档位置：<b>${ce(xr())}</b>${yn()==="private"?"<br><small>不想分片刷私聊：电报里建一个频道，把机器人加为管理员（给发消息权限），分片会自动改存频道，私聊只留完整版播放/下载链接。</small>":go()?`<br><small>\uD83E\uDE9E 双频道备份已接通：${ce(Xn())}。每片两边都存，任一频道出事另一个自动顶上${je.running?`（旧分片镜像回填中 ${je.done}/${je.total} 片）`:""}。两个频道都别删、别清消息、自动删除保持关闭。</small>`:"<br><small>分片只进频道，你的私聊只收到完整版播放/下载链接。想防频道被封：再建一个私密频道、把机器人加为管理员（给发消息权限），会自动接为第二备份频道，旧分片后台自动镜像过去。</small>"}${rn()?`<br><small>\uD83D\uDD17 地址频道：${ce(Wn())}，完成地址同步发那里（只地址不分片）。</small>`:"<br><small>\uD83D\uDD17 想另收一份完成地址：建私密频道起名带「地址」（如 ℡panelbot机器人-地址）把机器人"+(ot?" @"+ce(ot):"")+"（认准这个用户名，别加同名的其他机器人）加为管理员，自动接为地址频道，只收地址不存分片、不抢主/备份。</small>"}</div></div></div>`:""}
    <div class="card"><div class="sec"><span class="chip">⬆️</span>上传文件<small>${nn>0?"上限 "+Fi:"无上限 · 分片转存"}</small></div>
    <form id="f"><input type="file" name="file" required><button>上传并生成分享链接</button> <small>分片上传（每片 ${Yi}MB），突破电报 20MB 下载限制；文件存电报，记录存 Prisma</small></form>
    <p id="out"></p></div>
    <div class="card"><div class="sec"><span class="chip">⚡</span>离线下载<small>磁力 · 电驴 · 直链 · 全球视频网站</small></div>
    <label><small>下载线路（五条自带 + 外部线路都可切换；只对 http/https 直链和视频网站解析生效，磁力/种子/电驴是 P2P 直连本机找源，选线路也不生效）</small></label>
    <select id="dlLine"><optgroup label="自带线路"><option value="local"${Nt()?"":" selected"}>华盛顿（本机直连 · 美国）</option>${ps.filter((w)=>w.host).map((w)=>`<option value="${ce(w.id)}"${Nt()&&Nt().id===w.id?" selected":""}>${ce(w.name)}（${ce(w.country)}）</option>`).join("")}</optgroup>${vn().length?`<optgroup label="外部线路">${vn().map((w)=>`<option value="${ce(w.id)}"${Nt()&&Nt().id===w.id?" selected":""}>${ce(w.name)}（${ce(w.country)}${w.city?" · "+ce(w.city):""}）</option>`).join("")}</optgroup>`:""}</select>
    <p><small id="dlLineOut">当前下载线路：${Nt()?ce(Nt().name)+"，直链从这条线路出口取源、视频解析先走这条":"华盛顿本机直连"}。切换只影响之后新开始/重试的任务，正在下的不断。</small></p>
    <label><small>下载机器（自动分流：磁力/ed2k/torrent 优先\uD83C\uDFAC影视VPS线3条（离线回IDX），http走IDX三线共9条 + cf-http线2条（只接http直链）；新加坡实例已删、华盛顿原线已删、美国VPS停用，只保留历史徽章。idx路线-fr 法国旗只是标记区分，出口地区未实测。全套协议边下边转存，通知仍主控统一发）</small></label>
    <select id="dlWorker"><option value="auto"${(x.downloadWorkerRoute||"auto")==="auto"?" selected":""}>自动分流（磁力优先影视VPS+IDX三线+cf-http）</option><option value="was"${x.downloadWorkerRoute==="was"?" selected":""}>华盛顿（原线）</option><option value="vps-us"${x.downloadWorkerRoute==="vps-us"?" selected":""}>美国VPS（第三线）</option><option value="idx"${x.downloadWorkerRoute==="idx"?" selected":""}>IDX（试用线）</option><option value="idx-tw"${x.downloadWorkerRoute==="idx-tw"?" selected":""}>idx路线-tw</option><option value="idx-fr"${x.downloadWorkerRoute==="idx-fr"?" selected":""}>idx路线-fr</option><option value="cf-http"${x.downloadWorkerRoute==="cf-http"?" selected":""}>cf-http线（只http直链）</option><option value="vps-film"${x.downloadWorkerRoute==="vps-film"?" selected":""}>\uD83C\uDFAC 影视VPS线（只磁力/ed2k/torrent）</option></select>
    <p><small id="dlWorkerOut">当前：${x.downloadWorkerRoute==="sin"?"新加坡已删，自动分流三线":x.downloadWorkerRoute==="vps-us"?"美国VPS第三线":x.downloadWorkerRoute==="idx-tw"?"idx路线-tw":x.downloadWorkerRoute==="idx-fr"?"idx路线-fr":x.downloadWorkerRoute==="cf-http"?"cf-http线":x.downloadWorkerRoute==="vps-film"?"\uD83C\uDFAC 影视VPS线":x.downloadWorkerRoute==="idx"?"IDX试用线":x.downloadWorkerRoute==="was"?"华盛顿原线":"自动分流"}。切换只影响之后新任务。</small></p>
    <form id="of" onsubmit="return false"><textarea id="linkInput" name="link" rows="4" placeholder="把地址粘贴到这里，可一次粘多个（无数量上限，换行或空格分隔，全部入队）：ed2k 电驴 / magnet 磁力 / http 直链 / 视频网站播放页（YouTube/TikTok/Instagram/X/B站等全球站点，只公开无DRM）/ thunder 迅雷" required></textarea>
    <button id="offlineBtn" type="submit">开始离线下载</button> <small>服务器先下好，自动转存电报并在机器人里回下载地址；${nn>0?"上限 "+Fi:"大小无上限，边下边转存、排队下载"}。视频网站只解析公开、无 DRM、无需登录/付费的内容，付费/会员/私密/直播会明确拒绝。也可以直接把地址发给机器人。</small></form>
    <p id="oout" style="min-height:26px;font-weight:600;margin:10px 0 0"></p>
    <p><small id="odisk"></small></p>
    <div class="traffic" id="otraffic"><div class="traffic-head"><span class="ticon">\uD83D\uDCCA</span>服务器流量<small>华盛顿源站 · 网卡实测</small></div><small>统计中…</small></div>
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
    <div class="card"><div class="sec fold-head" id="recentHead"><span class="chip">\uD83D\uDD58</span>最近分享<span class="cnt" id="recentCnt">…</span><span class="arrow">▾</span></div><div id="recentList" class="fold-body">${o}</div></div>
    <script>const CHUNK=${bn};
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
      out.innerHTML='✅ 下载地址：<a href="'+j.downloadUrl+'">'+j.downloadUrl+'</a><br>\uD83D\uDD17 分享页：<a href="'+j.url+'">'+j.url+'</a>';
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
    const stTxt={downloading:'⬇️ 下载中',queued:'⏳ 排队',uploading:'\uD83D\uDCE4 转存电报中',done:'✅ 完成',failed:'XXX 出错',cancelled:'\uD83D\uDEAB 已取消',paused:'⏸️ 已暂停'};
    let recentRows=[],recentShowAll=false;
    function renderRecent(){const rows=recentRows;
      const dwb=w=>w==='sin'?'<span class="workerbadge sin"><img src="https://flagcdn.com/w40/sg.png" alt="">新加坡线下</span>':w==='vps-us'?'<span class="workerbadge vps"><img src="https://flagcdn.com/w40/us.png" alt="">美国VPS线下</span>':w==='idx-tw'?'<span class="workerbadge idxtw"><img src="https://flagcdn.com/w40/tw.png" alt="">idx路线-tw</span>':w==='idx-fr'?'<span class="workerbadge idxfr"><img src="https://flagcdn.com/w40/fr.png" alt="">idx路线-fr</span>':w==='cf-http'?'<span class="workerbadge cfhttp">☁️ cf-http线下</span>':w==='vps-film'?'<span class="workerbadge vpsfilm">\uD83C\uDFAC 影视VPS线下</span>':w==='idx'?'<span class="workerbadge idx">IDX线下</span>':w==='was'?'<span class="workerbadge was"><img src="https://flagcdn.com/w40/us.png" alt="">华盛顿线下</span>':'';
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
        $('otraffic').innerHTML='<div class="traffic-head"><span class="ticon">\uD83D\uDCCA</span>服务器流量<span class="eq"><i></i><i></i><i></i><i></i></span><small>华盛顿源站 · 网卡实测<br>从 '+(j.traffic.since?new Date(j.traffic.since).toLocaleDateString('zh-CN'):'今天')+' 开始统计</small></div><div class="traffic-grid">'
          +card('☀️','今日',j.traffic.today)+card('\uD83D\uDCC6','本周',j.traffic.week)+card('\uD83C\uDF19','本月',j.traffic.month)+'</div>'
          +'<div class="troute"><div class="rhead">\uD83D\uDD0E 今日流量来源（自动识别）</div>'
          +rrow('vps','\uD83C\uDF10 外部VPS线路'+(vpsLines?'（'+vpsLines+'）':''),rt.vps)
          +rrow('local','\uD83D\uDDA5️ 当前服务器直达',rt.local)
          +rrow('builtin','\uD83D\uDE80 自带线路（旧金山/新加坡/达拉斯/法兰克福）',rt.builtin)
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
          :probeQ?'\uD83D\uDD0E 换线找源 · 排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :prioQ?'⏳ 出错优先重试排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :demotedQ?'⏳ 排队最后面第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :pausedQ?'⏳ 暂停自动入队 · 排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :queued?'⏳ 排队第 '+pos+' 位 · 前面还有 '+(pos-1)+' 个 · '+lineName(t.assignedWorker||t.worker)
          :probeActive?'\uD83D\uDD0E 换线找源中 · '+lineName(t.worker)
          :restartActive?'⬇️ 重启优先恢复 · 断点续传 · '+lineName(t.worker)
          :searching?'\uD83D\uDD0E 找源中 · '+lineName(t.worker)
          :t.status==='downloading'?'⬇️ 正在下载 · '+lineName(t.worker)
          :t.status==='uploading'?'\uD83D\uDCE4 转存中 · '+lineName(t.worker)
          :t.status==='paused'?'⏸️ 已暂停':t.status==='done'?'✅ 已完成'
          :retryWait?'XXX 出错 · '+retryCountdown
          :t.status==='failed'?'XXX 出错':'\uD83D\uDEAB 已取消')
        +'</span><span>'+Math.round(pct)+'%'
        +(['downloading','uploading'].includes(t.status)
          ? ' · <b class="speedkb">'+(Number(t.speedKBs)>0?Math.round(Number(t.speedKBs)).toLocaleString():'0')+' KB/s</b>'
            +(Number(t.speedKBs)>=1024?' ('+(Number(t.speedKBs)/1024).toFixed(1)+' MB/s)':'')
          : '')
        +'</span></div>';
      const stBadge='<span class="stbadge '+stCls+'">'
        +(['downloading','uploading'].includes(t.status)?'<i></i>':'')
        +(restartQ?'⏳ 重启优先恢复第'+pos+'位':restartActive?'⬇️ 重启优先恢复':probeQ?'\uD83D\uDD0E 换线找源第'+pos+'位':probeActive?'\uD83D\uDD0E 换线找源中':prioQ?'⏳ 优先重试排队第'+pos+'位':demotedQ?'⏳ 排队最后面第'+pos+'位'
          :pausedQ?'⏳ 暂停自动入队第'+pos+'位':queued?'⏳ 排队第'+pos+'位':retryWait?'XXX 出错 · 2分钟后优先重试':stTxt[t.status]||t.status)+'</span>';
      const badgeWorker=['downloading','uploading'].includes(t.status)?t.worker:(t.assignedWorker||t.worker);
      const wb=badgeWorker==='sin'?'<span class="workerbadge sin"><img src="https://flagcdn.com/w40/sg.png" alt="">新加坡第二线</span>':badgeWorker==='vps-us'?'<span class="workerbadge vps"><img src="https://flagcdn.com/w40/us.png" alt="">美国VPS第三线</span>':badgeWorker==='idx-tw'?'<span class="workerbadge idxtw"><img src="https://flagcdn.com/w40/tw.png" alt="">idx路线-tw</span>':badgeWorker==='idx-fr'?'<span class="workerbadge idxfr"><img src="https://flagcdn.com/w40/fr.png" alt="">idx路线-fr</span>':badgeWorker==='cf-http'?'<span class="workerbadge cfhttp">☁️ cf-http线</span>':badgeWorker==='vps-film'?'<span class="workerbadge vpsfilm">\uD83C\uDFAC 影视VPS线</span>':badgeWorker==='idx'?'<span class="workerbadge idx">IDX试用线</span>':'<span class="workerbadge was"><img src="https://flagcdn.com/w40/us.png" alt="">华盛顿原线</span>';
      return '<div class="row task-'+stCls+'"><div style="flex:1;min-width:0">'+stBadge+wb+(t.source?'<span class="srcbadge">'+escH(t.source)+'</span>':'')+escH(t.name)+'<br><small>'
      +(restartQ?'⏳ 重启优先恢复 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位（断点续传）'
        :restartActive?'⬇️ 重启优先恢复 · 断点续传中'
        :probeQ?'\uD83D\uDD0E 换线找源 · 已找过'+(t.sourceProbeTried||[]).length+'条线，换'+lineName(t.assignedWorker||t.worker)+'继续找 · 第 '+pos+' 位'
        :probeActive?'\uD83D\uDD0E 换线找源中 · 已找过'+(t.sourceProbeTried||[]).length+'条线'
        :prioQ?'⏳ 出错优先重试排队中 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位'
        :demotedQ?'⏳ 已分配到排队最后面 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位（'+escH(t.demotionReason||'反复出错/找不到源')+'）'
        :pausedQ?'⏳ 暂停自动入队 · '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位（断点保留）'
        :queued?'⏳ 排队中（前面完成自动开始）· '+lineName(t.assignedWorker||t.worker)+'第 '+pos+' 位':searching?'\uD83D\uDD0E 找源/获取文件信息中（还没开始下文件）'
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
      +(['downloading','queued','uploading','paused'].includes(t.status)?'<option value="cancel">\uD83D\uDEAB 取消</option>':'')
      +(t.link?'<option value="copy">\uD83D\uDCCB 复制原始地址</option>':'')
      +'<option value="delete">\uD83D\uDDD1️ 删除任务</option></select></span></div>'};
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
      linkInput.value=qLink;submitOffline(qLink.trim());}</script>`))});function ic(t){if(!te)return t.status(500).json({error:"Prisma 数据库还没连上：打开 /setup 填直连串保存后再上传"}),!1;if(!Se)return t.status(500).json({error:"机器人还没配置：打开 /setup 填 BOT_TOKEN"}),!1;if(!me)return t.status(400).json({error:`还差一步：先给电报机器人${ot?" @"+ot:""} 发一次 /start，它记下存档会话后回来刷新再上传；或直接把文件发给机器人。`}),!1;return!0}function cc(t,e){let n=t||"";try{let o=Buffer.from(n,"latin1").toString("utf8");if(o&&!o.includes("�"))n=o}catch{}return du(n,So[e]||"bin")}ne.post("/api/upload-chunk",bt,Lh.single("chunk"),async(t,e)=>{try{if(!ic(e))return;if(!t.file)return e.status(400).json({error:"没收到分片"});let n=uu(cc(t.file.originalname,t.file.mimetype)),o=await ms(t.file.buffer,n,"application/octet-stream");e.json({ok:!0,chunk:o})}catch(n){e.status(500).json({error:n.message})}});ne.post("/api/upload-complete",bt,Zn.json({limit:"64mb"}),async(t,e)=>{try{if(!ic(e))return;let n=t.body||{},o=Array.isArray(n.chunks)?n.chunks.filter((g)=>g&&g.fileId):[];if(!o.length)return e.status(400).json({error:"没有分片记录"});let i=o.reduce((g,b)=>g+Number(b.size||0),0);if(nn>0&&i>nn*1024*1024)return e.status(400).json({error:"文件超过上限 "+Fi});let d=Jn(n.fileName,So[n.mimeType]||"bin"),p=n.sizeBytes!=null?BigInt(n.sizeBytes):BigInt(o.reduce((g,b)=>g+Number(b.size||0),0)),m=await xo({file:{fileId:o[0].fileId,fileUniqueId:o[0].fileUniqueId||null,fileName:d,mimeType:n.mimeType||null,sizeBytes:p},chatId:o[0].chatId,messageId:o[0].messageId,uploaderId:"web",chunks:o});nc(m,t).catch(()=>{}),e.json({ok:!0,code:m.shortCode,url:Et(m.shortCode,t),downloadUrl:jt(m.shortCode,t),chunks:o.length})}catch(n){e.status(500).json({error:n.message})}});ne.post("/api/upload",bt,Ah.single("file"),async(t,e)=>{try{if(!ic(e))return;if(!t.file)return e.status(400).json({error:"没收到文件"});let n=cc(t.file.originalname,t.file.mimetype),o=t.file.buffer,i=Math.max(1,Math.ceil(o.length/bn)),d=[];for(let m=0;m<i;m++)d.push(await ms(o.subarray(m*bn,(m+1)*bn),uu(n),"application/octet-stream"));let p=await xo({file:{fileId:d[0].fileId,fileUniqueId:d[0].fileUniqueId,fileName:n,mimeType:t.file.mimetype||null,sizeBytes:BigInt(o.length)},chatId:d[0].chatId,messageId:d[0].messageId,uploaderId:"web",chunks:d});nc(p,t).catch(()=>{}),e.json({ok:!0,code:p.shortCode,url:Et(p.shortCode,t),downloadUrl:jt(p.shortCode,t),chunks:d.length})}catch(n){e.status(500).json({error:n.message})}});ne.post("/api/offline",bt,async(t,e)=>{try{let n=await uo(t.body?.link,t,$e());if(!n.total)return e.status(400).json({error:"不认识这个地址。支持：ed2k 电驴、magnet 磁力、http/https/ftp 直链、全球视频网站播放页（只公开无DRM）、thunder 迅雷、qqdl、flashget 快车",total:0});let o=n.results[0]||{},i=n.results.some((p)=>!p.error&&!p.skippedOwn),d={ok:i,total:n.total,summary:n.summary,summaryText:po(n,"看下面任务列表进度，下好后机器人会回下载地址。"),results:n.results.map((p)=>({name:p.task&&p.task.name||"",status:p.task&&p.task.status||"",duplicate:!!p.duplicate,retried:!!p.retried,alreadyDone:!!p.alreadyDone,skippedOwn:!!p.skippedOwn,error:p.error||""})),duplicate:!!o.duplicate,retried:!!o.retried,alreadyDone:!!o.alreadyDone,task:o.task?{id:o.task.id,name:o.task.name,kind:o.task.kind,status:o.task.status,shareCode:o.task.shareCode||""}:null,error:o.error||(n.summary.skippedOwn===n.total?"这是自家播放/下载地址，不重复下载":"")};e.status(i?200:400).json(d)}catch(n){e.status(400).json({error:n.message})}});var Bh=ka({storage:ka.memoryStorage(),limits:{fileSize:5242880}});ne.post("/api/offline/torrent",bt,Bh.single("torrent"),async(t,e)=>{try{if(!t.file)return e.status(400).json({error:"没收到种子文件"});let{task:n,duplicate:o,alreadyDone:i}=await Ge.createTorrentTask(t.file.buffer,cc(t.file.originalname),t,$e());e.json({ok:!0,duplicate:!!o,alreadyDone:!!i,task:{id:n.id,name:n.name,kind:n.kind,status:n.status,shareCode:n.shareCode||""}})}catch(n){e.status(400).json({error:n.message})}});var to={at:0,body:null};ne.get("/api/offline/total-speed",bt,async(t,e)=>{if(to.body&&Date.now()-to.at<400)return e.json(to.body);let n=await Ge.totalSpeed().catch(()=>null),o=n?{ok:!0,totalKBs:n.totalKBs,active:n.active,byWorker:n.byWorker||{}}:{ok:!1,totalKBs:0,active:0};if(n)to={at:Date.now(),body:o};e.json(o)});ne.get("/api/offline",bt,async(t,e)=>{let n=await Ge.listTasks().catch(()=>[]),o=await Ge.dedupeCount().catch(()=>0),i={"magnet-bt":"\uD83E\uDDF2 磁力",torrent:"\uD83E\uDDF2 种子",ed2k:"\uD83D\uDC34 电驴",http:"\uD83D\uDD17 直链"},d=(w)=>{try{return JSON.parse(w.streamState||"{}").autoRetry||null}catch{return null}},p=(w)=>{try{return JSON.parse(w.streamState||"{}").pausedAutoQueue||null}catch{return null}},m=(w)=>{try{return JSON.parse(w.streamState||"{}").restartPriority||null}catch{return null}},g=(w)=>{try{return JSON.parse(w.streamState||"{}").queueDemotion||null}catch{return null}},b=(w)=>{try{return JSON.parse(w.streamState||"{}").sourceProbe||null}catch{return null}};e.json({ok:!0,engine:Ge.health(),traffic:Ya.sample(),dedupeCount:o,tasks:n.map((w)=>{let C=d(w);return{id:w.id,name:w.name,kind:w.kind,status:w.status,progress:w.progress,source:w.kind==="video"?kn.sourceOf(w.link).icon+" "+kn.sourceOf(w.link).label:i[w.kind]||w.kind,error:w.error,shareCode:w.shareCode,mode:w.mode,worker:(()=>{let B=["downloading","uploading"].includes(w.status)?w.workerId||w.assignedWorker:w.assignedWorker||w.workerId;return["was","sin","vps-us","idx","idx-tw","idx-fr","cf-http","vps-film"].includes(B)?B:"was"})(),assignedWorker:["was","sin","vps-us","idx","idx-tw","idx-fr","cf-http","vps-film"].includes(w.assignedWorker)?w.assignedWorker:"was",createdAt:w.createdAt?new Date(w.createdAt).toISOString():null,uploadedBytes:w.uploadedBytes,chunkCount:w.chunkCount,size:w.size!=null?String(w.size):null,link:w.link&&!w.link.startsWith("torrent-file:")?w.link:"",speedKBs:(()=>{if(!["downloading","uploading"].includes(w.status))return 0;if(!(w.updatedAt&&Date.now()-new Date(w.updatedAt).getTime()<30000))return 0;if(Number(w.speedKbs)>0)return Math.round(Number(w.speedKbs));let E=String(w.error||"").match(/速度\s*([\d.]+)\s*([KMG]i?B)\/s/i)||String(w.error||"").match(/·\s*([\d.]+)\s*([KMG]i?B)\/s/i);if(!E)return 0;let P={KB:1,KIB:1,MB:1024,MIB:1024,GB:1048576,GIB:1048576};return Math.round(Number(E[1])*(P[E[2].toUpperCase()]||0))})(),retryPhase:C?.phase||"",retryAt:C?.retryAt||null,retryFailures:C?.failures||0,retryQueuedAt:C?.queuedAt||null,pausedAutoQueue:!!p(w),pausedAutoQueuedAt:p(w)?.queuedAt||null,restartPhase:m(w)?.phase||"",restartQueuedAt:m(w)?.queuedAt||null,queueDemoted:!!g(w),demotedQueuedAt:g(w)?.queuedAt||null,demotionReason:g(w)?.reason||"",demotionCount:g(w)?.count||0,sourceProbePhase:b(w)?.phase||"",sourceProbeTried:b(w)?.tried||[],sourceProbeQueuedAt:b(w)?.queuedAt||null}})})});ne.post("/api/maintenance/tracker-fragments",async(t,e)=>{let n=t.body?.dryRun!==!1,o=xe.createHash("sha256").update(String(t.body?.token||"")).digest("hex"),i=Buffer.from(o),d=Buffer.from("8e0823713ad70d722634b1ea424e4c5d29575f00e0fb373776a969f98328461a");if(Date.now()>1797742437000||i.length!==d.length||!xe.timingSafeEqual(i,d))return e.status(401).json({error:"令牌不对或已过期"});try{e.json(await Ge.cleanupTrackerFragments(n))}catch(p){e.status(500).json({error:p.message})}});ne.post("/api/offline/pause-all",bt,async(t,e)=>{e.json(await Ge.pauseAll())});ne.post("/api/offline/resume-all",bt,async(t,e)=>{e.json(await Ge.resumeAll(t,$e()))});ne.delete("/api/offline/:id",bt,async(t,e)=>{e.json({ok:await Ge.cancelTask(t.params.id)})});ne.post("/api/offline/:id/pause",bt,async(t,e)=>{let n=await Ge.pauseTask(t.params.id);e.status(n.ok?200:400).json(n)});ne.post("/api/offline/:id/cancel",bt,async(t,e)=>{e.json({ok:await Ge.cancelTask(t.params.id)})});ne.post("/api/offline/:id/delete",bt,async(t,e)=>{let n=await Ge.deleteTask(t.params.id);e.status(n.ok?200:400).json(n)});ne.post("/api/offline/:id/resume",bt,async(t,e)=>{let n=await Ge.retryTask(t.params.id,t,$e());e.status(n.ok?200:400).json(n.ok?{ok:!0,task:{id:n.task.id,name:n.task.name}}:{ok:!1,error:n.error})});ne.post("/api/offline/:id/retry",bt,async(t,e)=>{let n=await Ge.retryTask(t.params.id,t,$e());e.status(n.ok?200:400).json(n.ok?{ok:!0,task:{id:n.task.id,name:n.task.name}}:{ok:!1,error:n.error})});ne.get("/s/:code",async(t,e)=>{let n=await gu(t.params.code);if(!n||n.expiresAt&&new Date(n.expiresAt)<new Date)return e.status(404).send(Qn("不存在",'<div class="card">链接不存在或已过期。<br><a href="/">回首页</a></div>'));let o=ho(n.fileName,n.mimeType),i=Gt(n.shortCode,t);if(o==="video")cn.enqueueShare(n,{priority:!0}).catch(()=>{});if(o==="video"||o==="audio")Sh(Ar(n)||[{fileId:n.telegramFileId}]);let[d,p]=await Promise.all([o==="video"?cn.variantsFor(n).catch(()=>[]):[],o==="video"||o==="audio"?er().catch(()=>[]):[]]),m=(z)=>{let X=z.quality===1080?"兼容档":`${z.quality}p`;return z.status==="done"?X:z.status==="skipped"?z.quality===1080?"兼容档（原画已兼容）":`${X}（原画更低）`:z.status==="running"?`${X} 生成中 ${z.progress||0}%`:z.status==="failed"?`${X}（未生成）`:`${X}（未生成）`},g=o==="video"?`<div class="btnrow" id="qbar">
    <span class="qnow" id="qnow">当前：原画</span><span class="qnow" id="bufnow" title="已缓冲时长（浏览器分段预取）">缓冲 --s</span>
    <button type="button" data-q="" class="qbtn on" aria-pressed="true">✓ 原画</button>
    ${d.map((z)=>`<button type="button" data-q="${z.quality}" class="qbtn" aria-pressed="false" ${z.status==="done"?"":"disabled"}>${m(z)}</button>`).join("")}
    </div>`:"",b=p.length?`<div class="btnrow region-panel" id="linebar">
    <span class="qnow" id="linenow">当前线路：${_r(p[0].cc)}${ce(p[0].country)}${p[0].city?" · "+ce(p[0].city):""} · ${ce(p[0].name)}${p[0].ip?" · "+ce(p[0].ip):""}</span>
    ${p.map((z)=>`<button type="button" data-line="${ce(z.id)}" data-name="${ce(z.name)}" data-host="${ce(z.host)}" data-ip="${ce(z.ip)}" data-cc="${z.cc}" data-country="${ce(z.country)}" data-city="${ce(z.city||"")}" data-health="${z.health===!1?"0":"1"}" class="qbtn${z.id==="was"?" on":""}" aria-pressed="${z.id==="was"}" ${z.id!=="was"&&!z.host?"disabled":""}>${z.id==="was"?"✓ ":""}${_r(z.cc)}${ce(z.name)}${z.id!=="was"&&!z.host?"（待开通）":z.health===!1?" ⚠️连不上":""}</button>`).join("")}
    </div>`:"",w=o==="video"?`<div class="btnrow" id="syncbar">
    <span class="qnow" id="syncnow">音画同步：0.0s</span>
    <button type="button" class="qbtn" data-sync="-0.1">声音提前 0.1s</button>
    <button type="button" class="qbtn" data-sync="0.1">声音延后 0.1s</button>
    <button type="button" class="qbtn" data-sync="reset">重置</button>
    </div>`:"",C=(z)=>`<div class="btnrow fold-head" id="ctlhead" role="button" tabindex="0" aria-expanded="false"><span class="qnow">⚙️ 播放设置（兼容档/分辨率 · 音画同步 · 音量 · 家庭影院）</span><span class="arrow">▾</span></div><div class="fold-body" id="ctlbody">${z}</div>`,B=Object.fromEntries(p.filter((z)=>z.host).map((z)=>[z.id,z.host])),E=(o==="video"||o==="audio")&&Object.keys(B).length?`<script>(function(){try{var id=localStorage.getItem('play-line');var hosts=${JSON.stringify(B)};
      if(id&&id!=='was'&&hosts[id]){var el=document.getElementById('player');
        window.__initialLine=id;el.src='https://'+hosts[id]+'/p/${n.shortCode}?via='+encodeURIComponent(id);}}catch(e){}})();</script>`:"",P=o==="video"?`<div class="vwrap"><video id="player" controls playsinline crossorigin="anonymous" preload="auto" src="/p/${n.shortCode}"></video></div>${E}`:o==="audio"?`<audio id="player" controls crossorigin="anonymous" preload="auto" src="/p/${n.shortCode}"></audio>${E}`:o==="image"?`<img class="preview" alt="${ce(n.fileName)}" src="/p/${n.shortCode}">`:"",I=(()=>{try{let z=new URL(i);return`intent://${z.host}${z.pathname}${z.search}#Intent;scheme=${z.protocol.replace(":","")};action=android.intent.action.VIEW;type=${o==="audio"?"audio/*":"video/*"};package=com.kmplayer;end`}catch{return`kmplayer://${i}`}})(),ae=o==="video"||o==="audio"?`
    <a class="btn" id="extKm" href="${ce(I)}">KMPlayer 打开</a>
    <a class="btn" id="extVlc" href="vlc://${ce(i)}">VLC 打开</a>
    <a class="btn" id="extIina" href="iina://weblink?url=${encodeURIComponent(i)}">IINA 打开</a>
    <a class="btn" id="extPot" href="potplayer://${ce(i)}">PotPlayer 打开</a>`:"";e.send(Qn(n.fileName,`<div class="topbar playhead"><div class="brand"><img class="logo" src="${ar}" alt="极速影音中心"><span>极速影音中心<small>离线下载 · 高清播放 · 电视直播</small></span>${o==="video"||o==="