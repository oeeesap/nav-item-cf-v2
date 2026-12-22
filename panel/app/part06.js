le.setAttribute('aria-expanded','false');
              return;
            }
            modeInited=true;
            fsMode=m;try{localStorage.setItem('fs-mode',m);}catch{}
            if(modeNow)modeNow.textContent=modeNames[m]||m;
            if(modeBar)modeBar.classList.remove('open'); // 选完自动折叠收起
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
          // 全屏内浮层：切三档+自动复位+退出，点画面显示、2.5秒自动隐藏
          const overlay=document.createElement('div');overlay.id='fsoverlay';
          overlay.innerHTML='<button type="button" data-fsmode="original" title="原屏：完整画面不裁切">\uD83D\uDDBC️ 原屏</button>'
            +'<button type="button" data-fsmode="fill" title="填满：按 3200×1440（20:9）比例铺满">\uD83D\uDD32 填满</button>'
            +'<button type="button" data-fsmode="wide" title="宽屏填满：左右上下延伸到边缘拉伸铺满">↔️ 宽屏</button>'
            +'<button type="button" data-fsmode="manual" title="手动调试：拖动移位、双指缩放">✋ 手动</button>'
            +'<button type="button" data-fsmode="custom" title="双手自定义满屏：双指横拉宽、纵拉高，单指拖动">\uD83E\uDD32 自定义</button>'
            +'<button type="button" id="fsstatsbtn" title="查看详细统计：分辨率/帧/缓冲/连接速度">\uD83D\uDCCA 详细</button>'
            +'<button type="button" id="fsauto" title="自动调试复位">✨ 自动</button>'
            +'<button type="button" id="fsexit">✕ 退出</button>';
          wrap.appendChild(overlay);
          // 自定义调节条：宽/高滑杆精调 + 复位；双指捏合是主操作，滑杆兜底对齐四边
          const customBar=document.createElement('div');customBar.id='fscustombar';
          customBar.innerHTML='<span>\uD83E\uDD32 双指横拉宽·纵拉高·单指拖</span><label>↔宽 <input type="range" id="fscustomw" min="50" max="250" step="1" aria-label="左右宽度"></label><label>↕高 <input type="range" id="fscustomh" min="50" max="250" step="1" aria-label="上下高度"></label><button type="button" id="fscustomreset">复位</button>';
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
          // 小锁（左上角，很小一个）：点锁后锁定观看——隐藏原生控制条和浮层，
          // 画面点按/拖动全部拦截防误触暂停快进，只剩小锁，点它解锁；横屏方向保持锁定
          const lockBtn=document.createElement('button');
          lockBtn.type='button';lockBtn.id='fslock';lockBtn.textContent='\uD83D\uDD13';
          lockBtn.title='锁定屏幕观看';lockBtn.setAttribute('aria-label','锁定屏幕观看');
          lockBtn.setAttribute('aria-pressed','false');
          wrap.appendChild(lockBtn);
          let fsLocked=false,controlsWereOn=true;
          const setLocked=on=>{
            fsLocked=on;
            wrap.classList.toggle('fs-locked',on);
            lockBtn.textContent=on?'\uD83D\uDD12':'\uD83D\uDD13';
            lockBtn.title=on?'解锁':'锁定屏幕观看';
            lockBtn.setAttribute('aria-label',on?'解锁':'锁定屏幕观看');
            lockBtn.setAttribute('aria-pressed',on?'true':'false');
            if(on){controlsWereOn=!!el.controls;el.controls=false;overlay.classList.add('hide');}
            else{el.controls=controlsWereOn;pokeOverlay();}
          };
          lockBtn.addEventListener('click',e=>{e.stopPropagation();setLocked(!fsLocked);});
          lockBtn.addEventListener('pointerdown',e=>e.stopPropagation());
          // 锁定时在捕获阶段拦掉画面手势（小锁除外），防误触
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
            if(now-lastPoke<400)return; // 节流：连点不反复清/设定时器
            lastPoke=now;clearTimeout(overlayTimer);
            overlayTimer=setTimeout(()=>{overlay.classList.add('hide');customBar.classList.add('hide');},2500);
          };
          wrap.addEventListener('pointerdown',pokeOverlay,{passive:true});

          // 详细统计（参考 YouTube「统计信息」）：横屏全屏浮层点「\uD83D\uDCCA 详细」开关，
          // 分辨率/帧/丢帧/缓冲/连接速度全是浏览器实测，测不到的如实写测不到，不编数。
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
              lastSpeed=d>=0?d*8/((now-prevResAt)/1000):null; // 条目被淘汰时本秒不报假数
            }
            if(rb!==null){prevResBytes=rb;prevResAt=now;}
            let ahead=0;try{for(let i=0;i<el.buffered.length;i++){
              if(el.buffered.start(i)<=el.currentTime+0.5&&el.buffered.end(i)>el.currentTime)
                ahead=Math.max(ahead,el.buffered.end(i)-el.currentTime);}}catch{}
            const rect=el.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
            const qnow=document.getElementById('qnow');
            const lineBtn=document.querySelector('[data-line].on');
            const src=el.currentSrc||el.src||'';
            const fmt=(src.includes('.m3u8')||src.includes('/tv/proxy'))?'HLS 直播':src.includes('/p/')?'MP4 直链':'--';
            const conn=navigator.connection||{};
            const state=el.ended?'已结束':el.paused?'暂停':el.readyState<3?'缓冲中':'播放中';
            const lines=[
              '\uD83D\uDCCA 详细统计',
              '分辨率 '+(el.videoWidth?el.videoWidth+'×'+el.videoHeight:'测不到')
                +(qnow?' · '+qnow.textContent.replace('当前：','档位 '):'')
                +' · 画面 '+(modeNames[fsMode]||fsMode),
              '显示 '+Math.round(rect.width*dpr)+'×'+Math.round(rect.height*dpr)
                +'（视口 '+Math.round(rect.width)+'×'+Math.round(rect.height)+' ×'+dpr+'）',
              '帧率 '+(fps===null||fps===undefined?'测不到':fps+' fps')
                +(typeof totalFrames==='number'?' · 总帧 '+totalFrames+' / 丢帧 '+(droppedFrames||0):''),
              '缓冲 '+ahead.toFixed(1)+'s · 进度 '+fmtT(el.currentTime)
                +(isFinite(el.duration)&&el.duration?' / '+fmtT(el.duration):'（直播）')
                +' · 倍速 '+el.playbackRate+'x',
              '连接速度 '+(lastSpeed===null?'测不到（浏览器未提供下载量）'
                :(lastSpeed>=1e6?(lastSpeed/1e6).toFixed(2)+' Mbps':Math.round(lastSpeed/1e3)+' Kbps')+'（实测下载）'),
              '网络 '+(conn.effectiveType||'测不到')
                +(conn.downlink?' · 下行估计 '+conn.downlink+' Mbps':'')
                +(conn.rtt?' · RTT '+conn.rtt+'ms':''),
              '格式 '+fmt+' · 音量 '+Math.round((el.muted?0:el.volume)*100)+'% · '+state
                +(lineBtn&&lineBtn.dataset.name?' · 线路 '+lineBtn.dataset.name:''),
              '时间 '+new Date().toLocaleString('zh-CN',{hour12:false}),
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
          // 手动调试手势：单指拖动、双指捏合缩放、双击自动复位（仅全屏+手动档）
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
                // 双手自定义：两指横向距离变=调左右宽，纵向距离变=调上下高，
                // 双指中点移动=整体拖动，四边自己拉到贴满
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
            fsBtn.textContent=on?'✓ ⛶ 横屏全屏：开':'⛶ 横屏全屏';
          };
          let fsBusy=false;
          fsBtn.addEventListener('click',async()=>{
            if(fsBusy)return; // 防连点排队进/退全屏互相打架（操作失灵感来源）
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
              else if(el.webkitEnterFullscreen){el.webkitEnterFullscreen();return;} // iOS 原生全屏
              else return;
              // 全屏后锁横屏；不 await 等它（部分机型 lock 迟迟不返回会拖住后续操作），
              // 不支持/被拒就保持全屏不报错
              try{const p=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');
                if(p&&p.catch)p.catch(()=>{});}catch{}
            }catch{}finally{fsBusy=false;}
            fsLabel();
          });
          const onFsChange=()=>{
            // 延到下一帧再更新 UI，避开全屏切换动画期间的主线程抢占，减少卡顿
            requestAnimationFrame(()=>{fsLabel();pokeOverlay();applyOverscan();});
            setTimeout(applyOverscan,350); // 锁横屏旋转落定后再按新尺寸外扩一次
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
          fsLabel();
        }
      }
    })();
`}});var Md=ft(function(lm,Bd){var Xa=require("crypto"),Ff=require("dns").promises,Qs=require("net"),{cinemaBarHtml:zf,cinemaScript:qf}=Ri(),Fs=[{name:"DW 德国之声（英文）",url:"https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8",group:"新闻",logo:"https://upload.wikimedia.org/wikipedia/commons/6/69/Deutsche_Welle_Logo.svg"},{name:"Red Bull TV（体育户外）",url:"https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",group:"体育",logo:"https://upload.wikimedia.org/wikipedia/commons/9/91/Logo_of_Red_bull.svg"},{name:"测试频道（Big Buck Bunny）",url:"https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",group:"测试",logo:"https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg"}],zs=[{name:"CGTN纪录（港台电视34转播）",url:"https://amg00405-rakutentv-cgtndocumentary-rakuten-0ql8j.amagi.tv/master.m3u8",group:"香港影视",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d6/CGTN_Documentary_logo.png"},{name:"CGTN（港台电视35转播）",url:"https://amg00405-rakutentv-cgtn-rakuten-i9tar.amagi.tv/master1080p.m3u8",group:"香港影视",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"}],qs=[{name:"大爱一台（大爱剧场）",url:"https://pulltv1.wanfudaluye.com/live/tv1.m3u8",group:"台湾影视",logo:"https://upload.wikimedia.org/wikipedia/zh/6/60/DA-AI_HD_logo.svg"},{name:"GOOD TV 好消息综合台",url:"https://live.streamingfast.net/osmflivech1.m3u8",group:"台湾影视",logo:"https://upload.wikimedia.org/wikipedia/en/e/ea/Good_tv_logo.png"}],Rd=[["CCTV-1 综合高清","https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv1_1td.m3u8"],["CCTV-1 综合高清","https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv1_1/index.m3u8"],["CCTV-6 电影高清","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv6_1_td.m3u8"],["CCTV-6 电影高清","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv6_1/index.m3u8"],["CCTV-8 电视剧高清","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv8_1_td.m3u8"],["CCTV-8 电视剧高清","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv8_1/index.m3u8"]],Hs=[{name:"湖南卫视高清",url:"https://hlsal-ldvt.qing.mgtv.com/nn_live/nn_x64/dWlwPTEyNy4wLjAuMSZ1aWQ9cWluZy1jbXMmbm5fdGltZXpvbmU9OCZjZG5leF9pZD1hbF9obHNfbGR2dCZ1dWlkPTliODY4NmU5ZTM2YzYwMmMmZT02OTE0NjA0JnY9MSZpZD1ITldTWkdTVCZzPTcwN2RiYTc2YzJjNmJmMTQ4MmUyZGYzOWU2NWM3YWFi/HNWSZGST.m3u8",group:"卫视",logo:"https://upload.wikimedia.org/wikipedia/zh/1/15/HNSTV_logo.png"}],Ws=[{name:"浙江卫视高清",url:"https://ali-m-l.cztv.com/channels/lantian/channel001/1080p.m3u8",group:"卫视",logo:"https://upload.wikimedia.org/wikipedia/en/6/65/Zhejiang_Television.png"},{name:"河北卫视高清",url:"https://event.pull.hebtv.com/live/live101.m3u8",group:"卫视",logo:"https://upload.wikimedia.org/wikipedia/en/4/4d/HebeiTV.png"}],Xs=[{name:"Bloomberg TV（美国）",url:"https://www.bloomberg.com/media-manifest/streams/us.m3u8",group:"美国",logo:"https://upload.wikimedia.org/wikipedia/commons/5/5d/New_Bloomberg_Logo.svg"},{name:"France 24（法国·英文）",url:"https://amg00106-france24-amg00106c1-plex-us-6491.playouts.now.amagi.tv/playlist.m3u8",group:"法国",logo:"https://upload.wikimedia.org/wikipedia/commons/c/c1/France_24_logo_%282013%29.svg"},{name:"BBC News（英国）",url:"https://vs-hls-push-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_news_channel_hd/iptv_hd_abr_v1.m3u8",group:"英国",logo:"https://upload.wikimedia.org/wikipedia/commons/a/a2/BBC_News_2022_%28Alt%29.svg"},{name:"CNA（新加坡）",url:"https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index.m3u8",group:"新加坡",logo:"https://upload.wikimedia.org/wikipedia/commons/8/83/CNA_new_logo.svg"},{name:"CNA Originals（新加坡纪录）",url:"https://amg01082-cna-amg01082c1-rlaxx-us-11304.playouts.now.amagi.tv/playlist.m3u8",group:"新加坡",logo:"https://upload.wikimedia.org/wikipedia/commons/8/83/CNA_new_logo.svg"},{name:"NHK World（日本·英文）",url:"https://masterpl.hls.nhkworld.jp/hls/w/live/master.m3u8",group:"日本",logo:"https://upload.wikimedia.org/wikipedia/commons/7/7b/NHK_World.svg"}],Ks=[{name:"MovieSphere 电影（美国·1080p）",url:"https://amg00353-lionsgatestudio-moviesphere-xumo-zh5u0.amagi.tv/playlist.m3u8",group:"全球电影",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"MovieSphere 电影（澳洲·1080p）",url:"https://amg00353-lionsgatefilmsi-moviesphereaus-samsungau-7qzhf.amagi.tv/playlist/amg00353-lionsgatefilmsi-moviesphereaus-samsungau/playlist.m3u8",group:"全球电影",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"MovieSphere 电影（巴西·1080p）",url:"https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg00353-lionsgatestudio-moviespherebrazil-runtimelatam/playlist.m3u8",group:"全球电影",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"Runtime 电影（西班牙语·720p）",url:"https://run-rt-uh-roku.otteravision.com/run/rt_uh/rt_uh.m3u8",group:"全球电影",logo:"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/13/63/db/1363db7d-e592-1c47-d52e-101a9d40dad5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg"},{name:"FilmRise 电影（法国·720p）",url:"https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883021",group:"全球电影",logo:"https://upload.wikimedia.org/wikipedia/commons/4/46/Filmrise.svg"}],Vs=[{name:"Vevo 2K 音乐（1080p）",url:"https://d3150hggbcolbo.cloudfront.net/Vevo_2K.m3u8",group:"音乐频道",logo:"https://upload.wikimedia.org/wikipedia/commons/8/87/Vevo_logo.svg"},{name:"Vevo '90s 音乐（1080p）",url:"https://d29u7uq3k6xqk0.cloudfront.net/Vevo_90s.m3u8",group:"音乐频道",logo:"https://upload.wikimedia.org/wikipedia/commons/8/87/Vevo_logo.svg"},{name:"Trace Urban 音乐（1080p）",url:"https://lightning-traceurban-samsungau.amagi.tv/playlist.m3u8",group:"音乐频道",logo:"https://upload.wikimedia.org/wikipedia/commons/9/9a/Traceurban2022.png"},{name:"Qello 演唱会 Stingray（1080p）",url:"https://lotus.stingray.com/manifest/qello-qello001-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://qello.com/static/images/logos/logo-qello-horizontal.svg"},{name:"Stingray Hit List 流行（1080p）",url:"https://lotus.stingray.com/manifest/ose-107ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray Today's K-Pop（1080p）",url:"https://lotus.stingray.com/manifest/ose-317ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray Classica 古典（1080p）",url:"https://lotus.stingray.com/manifest/classica-cla008-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2024/01/stingray_classica.svg"},{name:"Stingray DJAZZ 爵士（1080p）",url:"https://lotus.stingray.com/manifest/djazz-djaads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2024/01/stingray_djazz.svg"}],Gs=[{name:"CGTN Global Biz 全球财经（1080p）",url:"https://fastlive.cctvplus.com/out/v1/2b3d8a0c805d437f9dc85b764c2ac599/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"China Travel 中国旅游（1080p）",url:"https://fastlive.cctvplus.com/out/v1/ca6f9297b7314a63959435028af287fc/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"Discovering China 发现中国（1080p）",url:"https://fastlive.cctvplus.com/out/v1/8442c3bfd4c64a3984389328f6087879/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"Close-Up China 近观中国（1080p）",url:"https://fastlive.cctvplus.com/out/v1/8b4721e0e55f41c0b6dc1f62a79f4a2d/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"浙江国际频道（1080p）",url:"https://ali-m-l.cztv.com/channels/lantian/channel10/1080p.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/6/66/ZTV_logo.png"},{name:"广州电视台综合（高清）",url:"https://tencentplaybusiness.gztv.com/live/zonghes.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/e/e0/Guangzhou_Television_Logo.png"},{name:"广东电视台美洲台（高清）",url:"https://h5cul1yar48um3t.wcetv.com/hls/gdtv.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/b/b6/GRT_GBA_TV.jpg"},{name:"哈尔滨影视频道（高清）",url:"https://stream.hrbtv.net/yspd/playlist.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/1/1f/HRBTV_Logo.gif"},{name:"哈尔滨新闻综合（高清）",url:"https://stream.hrbtv.net/xwzh/playlist.m3u8?_upt=ef41dd531755913594",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/1/1f/HRBTV_Logo.gif"},{name:"兰州新闻综合（高清）",url:"https://liveplus.lzr.com.cn/xwzh/HD/live.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/0/04/Logo_Lanzhou_TV_Gansu_China.png"},{name:"兰州文化旅游（高清）",url:"https://liveplus.lzr.com.cn/wlpd/HD/live.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/0/04/Logo_Lanzhou_TV_Gansu_China.png"},{name:"宜昌三峡综合（高清）",url:"https://liveplay.ycrmt.cn/sxgd/zhpd.m3u8",group:"华语频道",logo:""},{name:"宜昌三峡旅游生活（高清）",url:"https://liveplay.ycrmt.cn/sxgd/lysh.m3u8",group:"华语频道",logo:""},{name:"台湾原住民族电视台（720p）",url:"https://streamipcfapp.akamaized.net/live/_definst_/live_720/key_b1500.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/0/04/Indigenous_Peoples_Cultural_Foundation_logo.svg"},{name:"新唐人电视台（1080p）",url:"https://ntd02.akamaized.net/HD-NY/index.m3u8",group:"华语频道",logo:"https://www.ntdtv.com/assets/themes/ntd/images/logo/logo_ntd.png"},{name:"美国之音中文电视（1080p）",url:"https://voa-ingest.akamaized.net/hls/live/2033878/tvmc08/playlist.m3u8",group:"华语频道",logo:"https://www.voachinese.com/Content/responsive/VOA/zh-CN/img/logo.svg?cb=325"},{name:"大爱电视台 HD（高清）",url:"https://pull.daaiplus.com/live-DAAIPLUS/live-DAAIPLUS_HD.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/zh/6/60/DA-AI_HD_logo.svg"},{name:"TV BRICS 中文（1080p）",url:"https://chibrics.mediacdn.ru/cdn/brics/chinese/playlist.m3u8",group:"华语频道",logo:"https://tvbrics.com/upload/resize_cache/dev2fun_opengraph/9f7/300_300_1/lzomcp9x09v8vde3da0axd4tz0wtp1fl.png"},{name:"MovieSphere 电影（英国·1080p）",url:"https://moviesphereuk-samsunguk.amagi.tv/playlist.m3u8",group:"全球电影",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"GREAT! movies 电影（1080p）",url:"https://amg01753-narrativeuk-amg01753c3-lg-gb-1833.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatmovies-lggb/playlist.m3u8",group:"全球电影",logo:"https://upload.wikimedia.org/wikipedia/commons/4/40/Great_Movies_2025.png"},{name:"GREAT! romance 爱情电影（1080p）",url:"https://amg01753-narrativeuk-amg01753c2-lg-gb-1832.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatchristmas-lggb/playlist.m3u8",group:"全球电影",logo:"https://upload.wikimedia.org/wikipedia/commons/6/60/Great_Romance2025.png"},{name:"Maverick Black Cinema 电影（1080p）",url:"https://maverick-maverick-black-cinema-3-us.roku.wurl.tv/playlist.m3u8",group:"全球电影",logo:"https://www.maverickentertainment.cc/images/logo-2019.png"},{name:"MyTime 电影（英国·1080p）",url:"https://appletree-mytimeuk-rakuten.amagi.tv/playlist.m3u8",group:"全球电影",logo:"https://mytimemovienetwork.com/wp-content/uploads/2020/09/logo.png"},{name:"MyTime 电影（西班牙·1080p）",url:"https://appletree-mytimespain-rakuten.amagi.tv/playlist.m3u8",group:"全球电影",logo:"https://mytimemovienetwork.com/wp-content/uploads/2020/09/logo.png"},{name:"MyTime 电影（澳洲·1080p）",url:"https://appletree-mytimeau-samsung.amagi.tv/playlist.m3u8",group:"全球电影",logo:"https://mytimemovienetwork.com/wp-content/uploads/2020/09/logo.png"},{name:"Popcorn Central 电影（1080p）",url:"https://oly-ftvpc.otteravision.com/oly/ftvpc/ftvpc.m3u8",group:"全球电影",logo:"https://popcorncentraltv.com/wp-content/themes/freetvapp/img/logo.png"},{name:"AMC Thrillers 惊悚电影（1080p）",url:"https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8",group:"全球电影",logo:"https://upload.wikimedia.org/wikipedia/commons/3/34/AMC_logo_2019.svg"},{name:"Scares by Shudder 恐怖电影（1080p）",url:"https://aka-live1050.delivery.roku.com/bf4fff9b-e81f-4dcb-baaf-71b75e091599/t2-origin/out/v1/live.m3u8",group:"全球电影",logo:"https://upload.wikimedia.org/wikipedia/commons/5/51/Shudder_2017.svg"},{name:"ScreamIN 恐怖电影（1080p）",url:"https://rakutenaa-zylo-screamin-rakuten-p11ej.amagi.tv/playlist/rakutenAA-zylo-screamin-rakuten/playlist.m3u8",group:"全球电影",logo:"https://static.wixstatic.com/media/6ba705_7aaafdef307149ee8290018a1a80aa96~mv2.png"},{name:"Sony One 动作电影（1080p）",url:"https://5098a8b860504a3690fd2e7c0a18d68f.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-817-FR-SONYONEHITSACTION-LG_FR/playlist.m3u8",group:"全球电影",logo:"https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg"},{name:"Cine Western 西部电影（1080p）",url:"https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8",group:"全球电影",logo:"https://static.wixstatic.com/media/6ba705_157c0663b69041e0a7c5b543e83f53e0~mv2.png"},{name:"Hallmark Movies 电影（720p）",url:"https://dbrb49pjoymg4.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod_default_xumo-ams-aws/master.m3u8?ads.xumo_channelId=99991709",group:"全球电影",logo:"https://upload.wikimedia.org/wikipedia/commons/4/43/Hallmark_movies_mysteries.png"},{name:"Stingray 电影音乐 CMusic（1080p）",url:"https://lotus.stingray.com/manifest/cmusic-cme004-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2024/01/stingray_cmusic.svg"},{name:"Stingray 经典摇滚（1080p）",url:"https://lotus.stingray.com/manifest/ose-101ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 轻松聆听（1080p）",url:"https://lotus.stingray.com/manifest/ose-137ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 80年代金曲（1080p）",url:"https://lotus.stingray.com/manifest/ose-128ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 70年代金曲（1080p）",url:"https://lotus.stingray.com/manifest/ose-115ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 热门乡村（1080p）",url:"https://lotus.stingray.com/manifest/ose-108ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 怀旧点唱机（1080p）",url:"https://lotus.stingray.com/manifest/ose-021ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 90年代金曲（1080p）",url:"https://lotus.stingray.com/manifest/ose-142ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 另类摇滚（1080p）",url:"https://lotus.stingray.com/manifest/ose-102ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 轻爵士（1080p）",url:"https://lotus.stingray.com/manifest/ose-140ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 灵魂乐（1080p）",url:"https://lotus.stingray.com/manifest/ose-134ads-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 卡拉OK（720p）",url:"https://lotus.stingray.com/manifest/karaoke-kar000-montreal/samsungtvplus/master.m3u8",group:"音乐频道",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Now 80s 音乐（1080p）",url:"https://lightningnow80-samsungau.amagi.tv/playlist.m3u8",group:"音乐频道",logo:"https://upload.wikimedia.org/wikipedia/en/0/0d/NOW_80s_logo.png"},{name:"Now 90s00s 音乐（1080p）",url:"https://amg01076-amg01076c19-rakuten-gb-8653.playouts.now.amagi.tv/playlist/amg01076-lightning-now90s00s-rakutengb/playlist.m3u8",group:"音乐频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/de/Now-90s-00s.png"},{name:"Vevo Pop 流行音乐（1080p）",url:"https://amg00056-amg00056c9-rakuten-fr-3243.playouts.now.amagi.tv/playlist/amg00056-vevotvfast-vevopopfr-rakutenfr/playlist.m3u8",group:"音乐频道",logo:"https://upload.wikimedia.org/wikipedia/commons/8/87/Vevo_logo.svg"},{name:"Qwest TV 爵士音乐（1080p）",url:"https://samsungau-qwestjazz-samsungtv-zw2jc.amagi.tv/playlist/samsungau-qwestjazz-samsungtv/playlist.m3u8",group:"音乐频道",logo:"https://assets-secure.applicaster.com/zapp/assets/app_family/6456/281039290181/LogoGo.svg"},{name:"NBC News NOW 新闻（1080p）",url:"https://d1si3n1st4nkgb.cloudfront.net/10502/88896001/hls/master.m3u8?ads.xumo_channelId=88896001",group:"新闻",logo:"https://upload.wikimedia.org/wikipedia/commons/7/77/NBC_News_Now_2023_%28Alt%29.svg"},{name:"LiveNOW from FOX 新闻（1080p）",url:"https://aka-live1050.delivery.roku.com/eaf7d889-16e0-4c14-a299-a2932df9f467/t2-origin/out/v1/live.m3u8",group:"新闻",logo:"https://upload.wikimedia.org/wikipedia/commons/1/1c/LiveNow_from_Fox_logo_%28horizontal%29.svg"},{name:"Reuters TV 路透新闻（1080p）",url:"https://amg00453-reuters-amg00453c1-rakuten-uk-2110.playouts.now.amagi.tv/playlist/amg00453-reuters-reuters-rakutenuk/playlist.m3u8",group:"新闻",logo:"https://upload.wikimedia.org/wikipedia/commons/9/9e/Reuters_logo_2024.svg"},{name:"GB News 英国新闻（1080p）",url:"https://amg01076-lightningintern-gbnewsau-samsungau-et7fz.amagi.tv/playlist/amg01076-lightningintern-gbnewsau-samsungau/playlist.m3u8",group:"新闻",logo:"https://upload.wikimedia.org/wikipedia/en/3/35/GB_News_Logo.svg"},{name:"CBC News 加拿大新闻（1080p）",url:"https://aka-live1050.delivery.roku.com/0c24a9ef-e9c3-485c-bf68-3f1ae5ef3e85/t2-origin/out/v1/live.m3u8",group:"新闻",logo:"https://upload.wikimedia.org/wikipedia/commons/c/c6/CBC_News_2020.svg"},{name:"Scripps News 新闻（720p）",url:"https://aka-live1050.delivery.roku.com/a48b72c9-5755-4ede-9dac-9e51e4ca5cc8/t2-origin/out/v1/live.m3u8",group:"新闻",logo:"https://upload.wikimedia.org/wikipedia/en/a/a0/Scripps_News_logo.svg"},{name:"BBC Earth 地球纪录（1080p）",url:"https://amg00793-amg00793c6-vizio-us-2670.playouts.now.amagi.tv/playlist/amg00793-bbcstudios-bbcearthaall-vizious/playlist.m3u8",group:"纪录",logo:"https://upload.wikimedia.org/wikipedia/commons/7/7e/BBC_Earth_2023.svg"},{name:"Documentary+ 纪录片（1080p）",url:"https://ef79b15c8c7c46c7a9de9d33001dbd07.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-859-DOCUMENTARYPLUS-DOCUMENTARYPLUS/mt/documentaryplus/859/hls/master/playlist.m3u8",group:"纪录",logo:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/82/0e/4f/820e4f3a-1ca3-75ce-d418-fac41724a843/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg"},{name:"MagellanTV 纪录（1080p）",url:"https://amg00376-magellan-amg00376c5-samsung-au-1708.playouts.now.amagi.tv/playlist/amg00376-magellantv-magellantvnowww-samsungau/playlist.m3u8",group:"纪录",logo:"https://magellantv-test-cloudfront.s3.amazonaws.com/images/onboarding/logo-magellan-medium-dark.svg"},{name:"Love The Planet 自然纪录（1080p）",url:"https://amg01821-lovetvchannels-lovetheplanetuksamsung-samsunguk-apopw.amagi.tv/playlist/amg01821-lovetvchannels-lovetheplanetuksamsung-samsunguk/playlist.m3u8",group:"纪录",logo:""},{name:"History Hit 历史纪录（1080p）",url:"https://lds-timeline-rakuten.amagi.tv/playlist.m3u8",group:"纪录",logo:"https://www.historyhit.com/app/uploads/2020/09/Logo_Dark-e1624377321159.png?x82519"},{name:"beIN SPORTS XTRA 体育（1080p）",url:"https://bein-xtra-bein.amagi.tv/playlist.m3u8",group:"体育",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d4/BeIN_Sports_logo_%28horizontal_version%29.svg"},{name:"Tennis Channel 网球（1080p）",url:"https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01444-tennischannelth-tennischannelnl-samsungnl/playlist.m3u8",group:"体育",logo:"https://www.tennischannel.com/og/tennis-channel.png"},{name:"NBC Sports NOW 体育（1080p）",url:"https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008",group:"体育",logo:"https://nbc-sports-production-nbc-sports.s3.us-east-1.amazonaws.com/brightspot/59/58/d49cf9c14d06b6a728e677333ba6/nbcsportsnow-color-k-text-logo-425x300-1-2.png"},{name:"FUEL TV 极限运动（1080p）",url:"https://amg01074-fueltv-fueltvemeaen-rakuten-b6j62.amagi.tv/hls/amagi_hls_data_rakutenAA-fueltvemeaen/CDN/master.m3u8",group:"体育",logo:"https://upload.wikimedia.org/wikipedia/commons/6/6a/Fuel_TV.svg"},{name:"Kartoon Channel 儿童卡通（1080p）",url:"https://lightning-fnf-samsungaus.amagi.tv/playlist.m3u8",group:"儿童",logo:"https://www.kartoonchannel.com/themes/custom/gnb/kartoon_channel/logo.png"},{name:"Moonbug Kids 儿童（1080p）",url:"https://moonbug-rokuus.amagi.tv/playlist.m3u8",group:"儿童",logo:"https://upload.wikimedia.org/wikipedia/commons/7/73/Moonbug_Kids.svg"},{name:"憨豆先生动画（1080p）",url:"https://amg00627-amg00627c23-samsung-au-4110.playouts.now.amagi.tv/playlist.m3u8",group:"儿童",logo:"https://static.wixstatic.com/media/f272e7_4fbf5eb385de43608b173bce2d40e520~mv2.png"}],Ys=[{name:"CCTV-1 综合（1080p）",url:"https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv1_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/f/f6/CCTV-1_Logo.svg"},{name:"CCTV-2 财经（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv2_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-3 综艺（720p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv3_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-4 中文国际（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv4_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-6 电影（720p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv6_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-7 国防军事（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv7_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-8 电视剧（720p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv8_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-9 纪录（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv9_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-10 科教（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv10_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-11 戏曲（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv11_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-12 社会与法（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv12_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-13 新闻（1080p）",url:"https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv13_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/0/06/CCTV-13_Logo.svg"},{name:"CCTV-14 少儿（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv14_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-15 音乐（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv15_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-17 农业农村（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv17_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"},{name:"CCTV-4K 超高清（1080p）",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv4k_1/index.m3u8",group:"华语频道",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg"}];function Od(t){if(!t)return!0;if(Qs.isIPv4(t)){let n=t.split(".").map(Number);return n[0]===10||n[0]===127||n[0]===0||n[0]===172&&n[1]>=16&&n[1]<=31||n[0]===192&&n[1]===168||n[0]===169&&n[1]===254||n[0]===100&&n[1]>=64&&n[1]<=127||n[0]>=224}let e=t.toLowerCase();return e==="::1"||e.startsWith("fe80")||e.startsWith("fc")||e.startsWith("fd")||e.startsWith("::ffff:127.")||e.startsWith("::ffff:10.")||e.startsWith("::ffff:192.168.")}async function Js(t){let e;try{e=new URL(String(t||"").trim())}catch{throw Error("地址格式不对，要 http:// 或 https:// 开头")}if(!/^https?:$/.test(e.protocol))throw Error("只支持 http/https 地址");let n=e.hostname.toLowerCase();if(n==="localhost"||n.endsWith(".local")||n.endsWith(".internal"))throw Error("不能填本机/内网地址");if(Qs.isIP(n)){if(Od(n))throw Error("不能填内网 IP 地址");return e}let o=await Ff.lookup(n,{all:!0}).catch(()=>null);if(!o||!o.length)throw Error("域名解析失败，检查地址对不对");if(o.some((i)=>Od(i.address)))throw Error("该域名指向内网地址，已拦截");return e}async function Oi(t,e={},n=0){let o=await Js(t),i=await fetch(o,{...e,redirect:"manual",headers:{"User-Agent":"Mozilla/5.0",...e.headers||{}},signal:e.signal||AbortSignal.timeout(20000)});if([301,302,303,307,308].includes(i.status)){let d=i.headers.get("location");if(!d||n>=4)throw Error("直播源跳转太多次或没给新地址");return Oi(new URL(d,o).href,e,n+1)}return{res:i,finalUrl:o.href}}function $d(t){let e=String(t||"").split(/\r?\n/),n=[],o=null;for(let i of e){let d=i.trim();if(!d)continue;if(d.startsWith("#EXTINF")){let p=(g)=>{let b=d.match(new RegExp(g+'="([^"]*)"',"i"));return b?b[1].trim():""};o={name:d.slice(d.lastIndexOf(",")+1).trim()||"未命名频道",logo:p("tvg-logo"),group:p("group-title")||"未分组"}}else if(d.startsWith("#"))continue;else if(/^https?:\/\//i.test(d)){if(n.push({...o||{name:d,logo:"",group:"未分组"},url:d}),o=null,n.length>=2000)break}}return n}function Dd(t,e,n){let o=(i)=>{try{return n+encodeURIComponent(new URL(i,e).href)}catch{return i}};return String(t).split(/\r?\n/).map((i)=>{let d=i.trim();if(!d)return i;if(d.startsWith("#"))return i.replace(/URI="([^"]+)"/g,(p,m)=>`URI="${o(m)}"`);return o(d)}).join(`
`)}var Hf=Ni();Bd.exports=function(e){let{getPrisma:n,esc:o,page:i,requireAuthPage:d,requireAuthApi:p,playLinesWithIp:m,flagImg:g,getProxySecret:b,sharedKeyOk:w}=e,C=()=>{let q=b&&b();if(!q)return"";let U=Date.now()+43200000,V=Xa.createHmac("sha256",q).update("tvproxy:"+U).digest("hex");return U+"."+V},B=(q)=>{let U=b&&b();if(!U||!q)return!1;let[V,_]=String(q).split(".");if(!V||!_||Number(V)<Date.now())return!1;let A=Xa.createHmac("sha256",U).update("tvproxy:"+V).digest("hex"),Z=Buffer.from(_),K=Buffer.from(A);return Z.length===K.length&&Xa.timingSafeEqual(Z,K)},E=[],P=null;function I(){let q=n();if(!q)return Promise.resolve(!1);if(!P)P=q.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS tv_channels (
        id TEXT PRIMARY KEY, name TEXT NOT NULL, url TEXT NOT NULL,
        logo TEXT DEFAULT '', group_name TEXT DEFAULT '未分组',
        favorite BOOLEAN DEFAULT FALSE, sort INT DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW())`).then(()=>!0).catch((U)=>{throw P=null,U});return P}let ae=(q)=>({id:q.id,name:q.name,url:q.url,logo:q.logo||"",group:q.group_name||q.group||"未分组",favorite:!!q.favorite}),z={at:0,data:null},X=()=>{z.at=0};async function H(){if(z.data&&Date.now()-z.at<60000)return z.data;let q=n(),U;if(!q)U=E.map(ae);else await I(),U=(await q.$queryRawUnsafe("SELECT id,name,url,logo,group_name,favorite FROM tv_channels ORDER BY favorite DESC, group_name, sort, created_at")).map(ae);return z={at:Date.now(),data:U},U}async function G(q){let U=n(),V=(ie)=>String(ie.name||"").trim()+`
`+String(ie.url||"").trim(),_=await H(),A=new Set(_.map(V)),Z=new Set(_.map((ie)=>String(ie.url||"").trim())),K=new Set,ge=q.filter((ie)=>{if(!ie.url)return!1;let Ie=V(ie),we=String(ie.url).trim();if(A.has(Ie)||Z.has(we)||K.has(Ie)||K.has(we))return!1;return K.add(Ie),K.add(we),!0});if(!U){for(let ie of ge)E.push({id:Xa.randomUUID(),favorite:!1,...ie});return ge.length}await I();let de=0;for(let ie of ge)await U.$executeRawUnsafe("INSERT INTO tv_channels(id,name,url,logo,group_name) VALUES($1,$2,$3,$4,$5)",Xa.randomUUID(),String(ie.name).slice(0,200),ie.url,String(ie.logo||"").slice(0,500),String(ie.group||"未分组").slice(0,100)),de++;if(de)X();return de}let Le=null;async function O(){let q=n(),U=new Set([...Fs,...zs,...qs,...Hs,...Ws,...Xs,...Ks,...Vs,...Gs,...Ys].map((A)=>A.name+`
`+A.url));if(!q){let A=