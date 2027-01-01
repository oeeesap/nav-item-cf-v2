rentTime)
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
          fsLabel();
        }
      }
    })();
`;Rf.exports={cinemaBarHtml:G0,cinemaScript:Y0}});var jf=lt((Mb,Pf)=>{"use strict";var ls=require("crypto"),J0=require("dns").promises,Mf=require("net"),{cinemaBarHtml:Q0,cinemaScript:Z0}=Nc(),ci=[{name:"DW \u5FB7\u56FD\u4E4B\u58F0\uFF08\u82F1\u6587\uFF09",url:"https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8",group:"\u65B0\u95FB",logo:"https://upload.wikimedia.org/wikipedia/commons/6/69/Deutsche_Welle_Logo.svg"},{name:"Red Bull TV\uFF08\u4F53\u80B2\u6237\u5916\uFF09",url:"https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",group:"\u4F53\u80B2",logo:"https://upload.wikimedia.org/wikipedia/commons/9/91/Logo_of_Red_bull.svg"},{name:"\u6D4B\u8BD5\u9891\u9053\uFF08Big Buck Bunny\uFF09",url:"https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",group:"\u6D4B\u8BD5",logo:"https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg"}],di=[{name:"CGTN\u7EAA\u5F55\uFF08\u6E2F\u53F0\u7535\u89C634\u8F6C\u64AD\uFF09",url:"https://amg00405-rakutentv-cgtndocumentary-rakuten-0ql8j.amagi.tv/master.m3u8",group:"\u9999\u6E2F\u5F71\u89C6",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d6/CGTN_Documentary_logo.png"},{name:"CGTN\uFF08\u6E2F\u53F0\u7535\u89C635\u8F6C\u64AD\uFF09",url:"https://amg00405-rakutentv-cgtn-rakuten-i9tar.amagi.tv/master1080p.m3u8",group:"\u9999\u6E2F\u5F71\u89C6",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"}],ui=[{name:"\u5927\u7231\u4E00\u53F0\uFF08\u5927\u7231\u5267\u573A\uFF09",url:"https://pulltv1.wanfudaluye.com/live/tv1.m3u8",group:"\u53F0\u6E7E\u5F71\u89C6",logo:"https://upload.wikimedia.org/wikipedia/zh/6/60/DA-AI_HD_logo.svg"},{name:"GOOD TV \u597D\u6D88\u606F\u7EFC\u5408\u53F0",url:"https://live.streamingfast.net/osmflivech1.m3u8",group:"\u53F0\u6E7E\u5F71\u89C6",logo:"https://upload.wikimedia.org/wikipedia/en/e/ea/Good_tv_logo.png"}],Of=[["CCTV-1 \u7EFC\u5408\u9AD8\u6E05","https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv1_1td.m3u8"],["CCTV-1 \u7EFC\u5408\u9AD8\u6E05","https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv1_1/index.m3u8"],["CCTV-6 \u7535\u5F71\u9AD8\u6E05","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv6_1_td.m3u8"],["CCTV-6 \u7535\u5F71\u9AD8\u6E05","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv6_1/index.m3u8"],["CCTV-8 \u7535\u89C6\u5267\u9AD8\u6E05","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv8_1_td.m3u8"],["CCTV-8 \u7535\u89C6\u5267\u9AD8\u6E05","https://ldocctvwbcdtxy.liveplay.myqcloud.com/ldocctvwbcd/cdrmldcctv8_1/index.m3u8"]],pi=[{name:"\u6E56\u5357\u536B\u89C6\u9AD8\u6E05",url:"https://hlsal-ldvt.qing.mgtv.com/nn_live/nn_x64/dWlwPTEyNy4wLjAuMSZ1aWQ9cWluZy1jbXMmbm5fdGltZXpvbmU9OCZjZG5leF9pZD1hbF9obHNfbGR2dCZ1dWlkPTliODY4NmU5ZTM2YzYwMmMmZT02OTE0NjA0JnY9MSZpZD1ITldTWkdTVCZzPTcwN2RiYTc2YzJjNmJmMTQ4MmUyZGYzOWU2NWM3YWFi/HNWSZGST.m3u8",group:"\u536B\u89C6",logo:"https://upload.wikimedia.org/wikipedia/zh/1/15/HNSTV_logo.png"}],fi=[{name:"\u6D59\u6C5F\u536B\u89C6\u9AD8\u6E05",url:"https://ali-m-l.cztv.com/channels/lantian/channel001/1080p.m3u8",group:"\u536B\u89C6",logo:"https://upload.wikimedia.org/wikipedia/en/6/65/Zhejiang_Television.png"},{name:"\u6CB3\u5317\u536B\u89C6\u9AD8\u6E05",url:"https://event.pull.hebtv.com/live/live101.m3u8",group:"\u536B\u89C6",logo:"https://upload.wikimedia.org/wikipedia/en/4/4d/HebeiTV.png"}],hi=[{name:"Bloomberg TV\uFF08\u7F8E\u56FD\uFF09",url:"https://www.bloomberg.com/media-manifest/streams/us.m3u8",group:"\u7F8E\u56FD",logo:"https://upload.wikimedia.org/wikipedia/commons/5/5d/New_Bloomberg_Logo.svg"},{name:"France 24\uFF08\u6CD5\u56FD\xB7\u82F1\u6587\uFF09",url:"https://amg00106-france24-amg00106c1-plex-us-6491.playouts.now.amagi.tv/playlist.m3u8",group:"\u6CD5\u56FD",logo:"https://upload.wikimedia.org/wikipedia/commons/c/c1/France_24_logo_%282013%29.svg"},{name:"BBC News\uFF08\u82F1\u56FD\uFF09",url:"https://vs-hls-push-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_news_channel_hd/iptv_hd_abr_v1.m3u8",group:"\u82F1\u56FD",logo:"https://upload.wikimedia.org/wikipedia/commons/a/a2/BBC_News_2022_%28Alt%29.svg"},{name:"CNA\uFF08\u65B0\u52A0\u5761\uFF09",url:"https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index.m3u8",group:"\u65B0\u52A0\u5761",logo:"https://upload.wikimedia.org/wikipedia/commons/8/83/CNA_new_logo.svg"},{name:"CNA Originals\uFF08\u65B0\u52A0\u5761\u7EAA\u5F55\uFF09",url:"https://amg01082-cna-amg01082c1-rlaxx-us-11304.playouts.now.amagi.tv/playlist.m3u8",group:"\u65B0\u52A0\u5761",logo:"https://upload.wikimedia.org/wikipedia/commons/8/83/CNA_new_logo.svg"},{name:"NHK World\uFF08\u65E5\u672C\xB7\u82F1\u6587\uFF09",url:"https://masterpl.hls.nhkworld.jp/hls/w/live/master.m3u8",group:"\u65E5\u672C",logo:"https://upload.wikimedia.org/wikipedia/commons/7/7b/NHK_World.svg"}],mi=[{name:"MovieSphere \u7535\u5F71\uFF08\u7F8E\u56FD\xB71080p\uFF09",url:"https://amg00353-lionsgatestudio-moviesphere-xumo-zh5u0.amagi.tv/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"MovieSphere \u7535\u5F71\uFF08\u6FB3\u6D32\xB71080p\uFF09",url:"https://amg00353-lionsgatefilmsi-moviesphereaus-samsungau-7qzhf.amagi.tv/playlist/amg00353-lionsgatefilmsi-moviesphereaus-samsungau/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"MovieSphere \u7535\u5F71\uFF08\u5DF4\u897F\xB71080p\uFF09",url:"https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg00353-lionsgatestudio-moviespherebrazil-runtimelatam/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"Runtime \u7535\u5F71\uFF08\u897F\u73ED\u7259\u8BED\xB7720p\uFF09",url:"https://run-rt-uh-roku.otteravision.com/run/rt_uh/rt_uh.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/13/63/db/1363db7d-e592-1c47-d52e-101a9d40dad5/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg"},{name:"FilmRise \u7535\u5F71\uFF08\u6CD5\u56FD\xB7720p\uFF09",url:"https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883021",group:"\u5168\u7403\u7535\u5F71",logo:"https://upload.wikimedia.org/wikipedia/commons/4/46/Filmrise.svg"}],gi=[{name:"Vevo 2K \u97F3\u4E50\uFF081080p\uFF09",url:"https://d3150hggbcolbo.cloudfront.net/Vevo_2K.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/8/87/Vevo_logo.svg"},{name:"Vevo '90s \u97F3\u4E50\uFF081080p\uFF09",url:"https://d29u7uq3k6xqk0.cloudfront.net/Vevo_90s.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/8/87/Vevo_logo.svg"},{name:"Trace Urban \u97F3\u4E50\uFF081080p\uFF09",url:"https://lightning-traceurban-samsungau.amagi.tv/playlist.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/9/9a/Traceurban2022.png"},{name:"Qello \u6F14\u5531\u4F1A Stingray\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/qello-qello001-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://qello.com/static/images/logos/logo-qello-horizontal.svg"},{name:"Stingray Hit List \u6D41\u884C\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-107ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray Today's K-Pop\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-317ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray Classica \u53E4\u5178\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/classica-cla008-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2024/01/stingray_classica.svg"},{name:"Stingray DJAZZ \u7235\u58EB\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/djazz-djaads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2024/01/stingray_djazz.svg"}],wi=[{name:"CGTN Global Biz \u5168\u7403\u8D22\u7ECF\uFF081080p\uFF09",url:"https://fastlive.cctvplus.com/out/v1/2b3d8a0c805d437f9dc85b764c2ac599/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"China Travel \u4E2D\u56FD\u65C5\u6E38\uFF081080p\uFF09",url:"https://fastlive.cctvplus.com/out/v1/ca6f9297b7314a63959435028af287fc/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"Discovering China \u53D1\u73B0\u4E2D\u56FD\uFF081080p\uFF09",url:"https://fastlive.cctvplus.com/out/v1/8442c3bfd4c64a3984389328f6087879/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"Close-Up China \u8FD1\u89C2\u4E2D\u56FD\uFF081080p\uFF09",url:"https://fastlive.cctvplus.com/out/v1/8b4721e0e55f41c0b6dc1f62a79f4a2d/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/8/81/CGTN.svg"},{name:"\u6D59\u6C5F\u56FD\u9645\u9891\u9053\uFF081080p\uFF09",url:"https://ali-m-l.cztv.com/channels/lantian/channel10/1080p.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/6/66/ZTV_logo.png"},{name:"\u5E7F\u5DDE\u7535\u89C6\u53F0\u7EFC\u5408\uFF08\u9AD8\u6E05\uFF09",url:"https://tencentplaybusiness.gztv.com/live/zonghes.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/e/e0/Guangzhou_Television_Logo.png"},{name:"\u5E7F\u4E1C\u7535\u89C6\u53F0\u7F8E\u6D32\u53F0\uFF08\u9AD8\u6E05\uFF09",url:"https://h5cul1yar48um3t.wcetv.com/hls/gdtv.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/b/b6/GRT_GBA_TV.jpg"},{name:"\u54C8\u5C14\u6EE8\u5F71\u89C6\u9891\u9053\uFF08\u9AD8\u6E05\uFF09",url:"https://stream.hrbtv.net/yspd/playlist.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/1/1f/HRBTV_Logo.gif"},{name:"\u54C8\u5C14\u6EE8\u65B0\u95FB\u7EFC\u5408\uFF08\u9AD8\u6E05\uFF09",url:"https://stream.hrbtv.net/xwzh/playlist.m3u8?_upt=ef41dd531755913594",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/1/1f/HRBTV_Logo.gif"},{name:"\u5170\u5DDE\u65B0\u95FB\u7EFC\u5408\uFF08\u9AD8\u6E05\uFF09",url:"https://liveplus.lzr.com.cn/xwzh/HD/live.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/0/04/Logo_Lanzhou_TV_Gansu_China.png"},{name:"\u5170\u5DDE\u6587\u5316\u65C5\u6E38\uFF08\u9AD8\u6E05\uFF09",url:"https://liveplus.lzr.com.cn/wlpd/HD/live.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/0/04/Logo_Lanzhou_TV_Gansu_China.png"},{name:"\u5B9C\u660C\u4E09\u5CE1\u7EFC\u5408\uFF08\u9AD8\u6E05\uFF09",url:"https://liveplay.ycrmt.cn/sxgd/zhpd.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:""},{name:"\u5B9C\u660C\u4E09\u5CE1\u65C5\u6E38\u751F\u6D3B\uFF08\u9AD8\u6E05\uFF09",url:"https://liveplay.ycrmt.cn/sxgd/lysh.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:""},{name:"\u53F0\u6E7E\u539F\u4F4F\u6C11\u65CF\u7535\u89C6\u53F0\uFF08720p\uFF09",url:"https://streamipcfapp.akamaized.net/live/_definst_/live_720/key_b1500.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/0/04/Indigenous_Peoples_Cultural_Foundation_logo.svg"},{name:"\u65B0\u5510\u4EBA\u7535\u89C6\u53F0\uFF081080p\uFF09",url:"https://ntd02.akamaized.net/HD-NY/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://www.ntdtv.com/assets/themes/ntd/images/logo/logo_ntd.png"},{name:"\u7F8E\u56FD\u4E4B\u97F3\u4E2D\u6587\u7535\u89C6\uFF081080p\uFF09",url:"https://voa-ingest.akamaized.net/hls/live/2033878/tvmc08/playlist.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://www.voachinese.com/Content/responsive/VOA/zh-CN/img/logo.svg?cb=325"},{name:"\u5927\u7231\u7535\u89C6\u53F0 HD\uFF08\u9AD8\u6E05\uFF09",url:"https://pull.daaiplus.com/live-DAAIPLUS/live-DAAIPLUS_HD.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/zh/6/60/DA-AI_HD_logo.svg"},{name:"TV BRICS \u4E2D\u6587\uFF081080p\uFF09",url:"https://chibrics.mediacdn.ru/cdn/brics/chinese/playlist.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://tvbrics.com/upload/resize_cache/dev2fun_opengraph/9f7/300_300_1/lzomcp9x09v8vde3da0axd4tz0wtp1fl.png"},{name:"MovieSphere \u7535\u5F71\uFF08\u82F1\u56FD\xB71080p\uFF09",url:"https://moviesphereuk-samsunguk.amagi.tv/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://lionsgatechannels.com/assets/img/home/moviesphere-large-logo.png"},{name:"GREAT! movies \u7535\u5F71\uFF081080p\uFF09",url:"https://amg01753-narrativeuk-amg01753c3-lg-gb-1833.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatmovies-lggb/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://upload.wikimedia.org/wikipedia/commons/4/40/Great_Movies_2025.png"},{name:"GREAT! romance \u7231\u60C5\u7535\u5F71\uFF081080p\uFF09",url:"https://amg01753-narrativeuk-amg01753c2-lg-gb-1832.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatchristmas-lggb/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://upload.wikimedia.org/wikipedia/commons/6/60/Great_Romance2025.png"},{name:"Maverick Black Cinema \u7535\u5F71\uFF081080p\uFF09",url:"https://maverick-maverick-black-cinema-3-us.roku.wurl.tv/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://www.maverickentertainment.cc/images/logo-2019.png"},{name:"MyTime \u7535\u5F71\uFF08\u82F1\u56FD\xB71080p\uFF09",url:"https://appletree-mytimeuk-rakuten.amagi.tv/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://mytimemovienetwork.com/wp-content/uploads/2020/09/logo.png"},{name:"MyTime \u7535\u5F71\uFF08\u897F\u73ED\u7259\xB71080p\uFF09",url:"https://appletree-mytimespain-rakuten.amagi.tv/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://mytimemovienetwork.com/wp-content/uploads/2020/09/logo.png"},{name:"MyTime \u7535\u5F71\uFF08\u6FB3\u6D32\xB71080p\uFF09",url:"https://appletree-mytimeau-samsung.amagi.tv/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://mytimemovienetwork.com/wp-content/uploads/2020/09/logo.png"},{name:"Popcorn Central \u7535\u5F71\uFF081080p\uFF09",url:"https://oly-ftvpc.otteravision.com/oly/ftvpc/ftvpc.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://popcorncentraltv.com/wp-content/themes/freetvapp/img/logo.png"},{name:"AMC Thrillers \u60CA\u609A\u7535\u5F71\uFF081080p\uFF09",url:"https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://upload.wikimedia.org/wikipedia/commons/3/34/AMC_logo_2019.svg"},{name:"Scares by Shudder \u6050\u6016\u7535\u5F71\uFF081080p\uFF09",url:"https://aka-live1050.delivery.roku.com/bf4fff9b-e81f-4dcb-baaf-71b75e091599/t2-origin/out/v1/live.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://upload.wikimedia.org/wikipedia/commons/5/51/Shudder_2017.svg"},{name:"ScreamIN \u6050\u6016\u7535\u5F71\uFF081080p\uFF09",url:"https://rakutenaa-zylo-screamin-rakuten-p11ej.amagi.tv/playlist/rakutenAA-zylo-screamin-rakuten/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://static.wixstatic.com/media/6ba705_7aaafdef307149ee8290018a1a80aa96~mv2.png"},{name:"Sony One \u52A8\u4F5C\u7535\u5F71\uFF081080p\uFF09",url:"https://5098a8b860504a3690fd2e7c0a18d68f.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-817-FR-SONYONEHITSACTION-LG_FR/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg"},{name:"Cine Western \u897F\u90E8\u7535\u5F71\uFF081080p\uFF09",url:"https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8",group:"\u5168\u7403\u7535\u5F71",logo:"https://static.wixstatic.com/media/6ba705_157c0663b69041e0a7c5b543e83f53e0~mv2.png"},{name:"Hallmark Movies \u7535\u5F71\uFF08720p\uFF09",url:"https://dbrb49pjoymg4.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod_default_xumo-ams-aws/master.m3u8?ads.xumo_channelId=99991709",group:"\u5168\u7403\u7535\u5F71",logo:"https://upload.wikimedia.org/wikipedia/commons/4/43/Hallmark_movies_mysteries.png"},{name:"Stingray \u7535\u5F71\u97F3\u4E50 CMusic\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/cmusic-cme004-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2024/01/stingray_cmusic.svg"},{name:"Stingray \u7ECF\u5178\u6447\u6EDA\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-101ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray \u8F7B\u677E\u8046\u542C\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-137ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 80\u5E74\u4EE3\u91D1\u66F2\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-128ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 70\u5E74\u4EE3\u91D1\u66F2\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-115ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray \u70ED\u95E8\u4E61\u6751\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-108ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray \u6000\u65E7\u70B9\u5531\u673A\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-021ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray 90\u5E74\u4EE3\u91D1\u66F2\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-142ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray \u53E6\u7C7B\u6447\u6EDA\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-102ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray \u8F7B\u7235\u58EB\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-140ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray \u7075\u9B42\u4E50\uFF081080p\uFF09",url:"https://lotus.stingray.com/manifest/ose-134ads-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Stingray \u5361\u62C9OK\uFF08720p\uFF09",url:"https://lotus.stingray.com/manifest/karaoke-kar000-montreal/samsungtvplus/master.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://www.stingray.com/wp-content/uploads/2023/10/stingray-music_vert_white_box.svg"},{name:"Now 80s \u97F3\u4E50\uFF081080p\uFF09",url:"https://lightningnow80-samsungau.amagi.tv/playlist.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/en/0/0d/NOW_80s_logo.png"},{name:"Now 90s00s \u97F3\u4E50\uFF081080p\uFF09",url:"https://amg01076-amg01076c19-rakuten-gb-8653.playouts.now.amagi.tv/playlist/amg01076-lightning-now90s00s-rakutengb/playlist.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/d/de/Now-90s-00s.png"},{name:"Vevo Pop \u6D41\u884C\u97F3\u4E50\uFF081080p\uFF09",url:"https://amg00056-amg00056c9-rakuten-fr-3243.playouts.now.amagi.tv/playlist/amg00056-vevotvfast-vevopopfr-rakutenfr/playlist.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/8/87/Vevo_logo.svg"},{name:"Qwest TV \u7235\u58EB\u97F3\u4E50\uFF081080p\uFF09",url:"https://samsungau-qwestjazz-samsungtv-zw2jc.amagi.tv/playlist/samsungau-qwestjazz-samsungtv/playlist.m3u8",group:"\u97F3\u4E50\u9891\u9053",logo:"https://assets-secure.applicaster.com/zapp/assets/app_family/6456/281039290181/LogoGo.svg"},{name:"NBC News NOW \u65B0\u95FB\uFF081080p\uFF09",url:"https://d1si3n1st4nkgb.cloudfront.net/10502/88896001/hls/master.m3u8?ads.xumo_channelId=88896001",group:"\u65B0\u95FB",logo:"https://upload.wikimedia.org/wikipedia/commons/7/77/NBC_News_Now_2023_%28Alt%29.svg"},{name:"LiveNOW from FOX \u65B0\u95FB\uFF081080p\uFF09",url:"https://aka-live1050.delivery.roku.com/eaf7d889-16e0-4c14-a299-a2932df9f467/t2-origin/out/v1/live.m3u8",group:"\u65B0\u95FB",logo:"https://upload.wikimedia.org/wikipedia/commons/1/1c/LiveNow_from_Fox_logo_%28horizontal%29.svg"},{name:"Reuters TV \u8DEF\u900F\u65B0\u95FB\uFF081080p\uFF09",url:"https://amg00453-reuters-amg00453c1-rakuten-uk-2110.playouts.now.amagi.tv/playlist/amg00453-reuters-reuters-rakutenuk/playlist.m3u8",group:"\u65B0\u95FB",logo:"https://upload.wikimedia.org/wikipedia/commons/9/9e/Reuters_logo_2024.svg"},{name:"GB News \u82F1\u56FD\u65B0\u95FB\uFF081080p\uFF09",url:"https://amg01076-lightningintern-gbnewsau-samsungau-et7fz.amagi.tv/playlist/amg01076-lightningintern-gbnewsau-samsungau/playlist.m3u8",group:"\u65B0\u95FB",logo:"https://upload.wikimedia.org/wikipedia/en/3/35/GB_News_Logo.svg"},{name:"CBC News \u52A0\u62FF\u5927\u65B0\u95FB\uFF081080p\uFF09",url:"https://aka-live1050.delivery.roku.com/0c24a9ef-e9c3-485c-bf68-3f1ae5ef3e85/t2-origin/out/v1/live.m3u8",group:"\u65B0\u95FB",logo:"https://upload.wikimedia.org/wikipedia/commons/c/c6/CBC_News_2020.svg"},{name:"Scripps News \u65B0\u95FB\uFF08720p\uFF09",url:"https://aka-live1050.delivery.roku.com/a48b72c9-5755-4ede-9dac-9e51e4ca5cc8/t2-origin/out/v1/live.m3u8",group:"\u65B0\u95FB",logo:"https://upload.wikimedia.org/wikipedia/en/a/a0/Scripps_News_logo.svg"},{name:"BBC Earth \u5730\u7403\u7EAA\u5F55\uFF081080p\uFF09",url:"https://amg00793-amg00793c6-vizio-us-2670.playouts.now.amagi.tv/playlist/amg00793-bbcstudios-bbcearthaall-vizious/playlist.m3u8",group:"\u7EAA\u5F55",logo:"https://upload.wikimedia.org/wikipedia/commons/7/7e/BBC_Earth_2023.svg"},{name:"Documentary+ \u7EAA\u5F55\u7247\uFF081080p\uFF09",url:"https://ef79b15c8c7c46c7a9de9d33001dbd07.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-859-DOCUMENTARYPLUS-DOCUMENTARYPLUS/mt/documentaryplus/859/hls/master/playlist.m3u8",group:"\u7EAA\u5F55",logo:"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/82/0e/4f/820e4f3a-1ca3-75ce-d418-fac41724a843/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg"},{name:"MagellanTV \u7EAA\u5F55\uFF081080p\uFF09",url:"https://amg00376-magellan-amg00376c5-samsung-au-1708.playouts.now.amagi.tv/playlist/amg00376-magellantv-magellantvnowww-samsungau/playlist.m3u8",group:"\u7EAA\u5F55",logo:"https://magellantv-test-cloudfront.s3.amazonaws.com/images/onboarding/logo-magellan-medium-dark.svg"},{name:"Love The Planet \u81EA\u7136\u7EAA\u5F55\uFF081080p\uFF09",url:"https://amg01821-lovetvchannels-lovetheplanetuksamsung-samsunguk-apopw.amagi.tv/playlist/amg01821-lovetvchannels-lovetheplanetuksamsung-samsunguk/playlist.m3u8",group:"\u7EAA\u5F55",logo:""},{name:"History Hit \u5386\u53F2\u7EAA\u5F55\uFF081080p\uFF09",url:"https://lds-timeline-rakuten.amagi.tv/playlist.m3u8",group:"\u7EAA\u5F55",logo:"https://www.historyhit.com/app/uploads/2020/09/Logo_Dark-e1624377321159.png?x82519"},{name:"beIN SPORTS XTRA \u4F53\u80B2\uFF081080p\uFF09",url:"https://bein-xtra-bein.amagi.tv/playlist.m3u8",group:"\u4F53\u80B2",logo:"https://upload.wikimedia.org/wikipedia/commons/d/d4/BeIN_Sports_logo_%28horizontal_version%29.svg"},{name:"Tennis Channel \u7F51\u7403\uFF081080p\uFF09",url:"https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01444-tennischannelth-tennischannelnl-samsungnl/playlist.m3u8",group:"\u4F53\u80B2",logo:"https://www.tennischannel.com/og/tennis-channel.png"},{name:"NBC Sports NOW \u4F53\u80B2\uFF081080p\uFF09",url:"https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008",group:"\u4F53\u80B2",logo:"https://nbc-sports-production-nbc-sports.s3.us-east-1.amazonaws.com/brightspot/59/58/d49cf9c14d06b6a728e677333ba6/nbcsportsnow-color-k-text-logo-425x300-1-2.png"},{name:"FUEL TV \u6781\u9650\u8FD0\u52A8\uFF081080p\uFF09",url:"https://amg01074-fueltv-fueltvemeaen-rakuten-b6j62.amagi.tv/hls/amagi_hls_data_rakutenAA-fueltvemeaen/CDN/master.m3u8",group:"\u4F53\u80B2",logo:"https://upload.wikimedia.org/wikipedia/commons/6/6a/Fuel_TV.svg"},{name:"Kartoon Channel \u513F\u7AE5\u5361\u901A\uFF081080p\uFF09",url:"https://lightning-fnf-samsungaus.amagi.tv/playlist.m3u8",group:"\u513F\u7AE5",logo:"https://www.kartoonchannel.com/themes/custom/gnb/kartoon_channel/logo.png"},{name:"Moonbug Kids \u513F\u7AE5\uFF081080p\uFF09",url:"https://moonbug-rokuus.amagi.tv/playlist.m3u8",group:"\u513F\u7AE5",logo:"https://upload.wikimedia.org/wikipedia/commons/7/73/Moonbug_Kids.svg"},{name:"\u61A8\u8C46\u5148\u751F\u52A8\u753B\uFF081080p\uFF09",url:"https://amg00627-amg00627c23-samsung-au-4110.playouts.now.amagi.tv/playlist.m3u8",group:"\u513F\u7AE5",logo:"https://static.wixstatic.com/media/f272e7_4fbf5eb385de43608b173bce2d40e520~mv2.png"}],xa="https://upload.wikimedia.org/wikipedia/commons/d/d3/CCTVNewLogo.svg",bi=[{name:"CCTV-1 \u7EFC\u5408\uFF081080p\uFF09",url:"https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv1_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/f/f6/CCTV-1_Logo.svg"},{name:"CCTV-2 \u8D22\u7ECF\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv2_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-3 \u7EFC\u827A\uFF08720p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv3_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-4 \u4E2D\u6587\u56FD\u9645\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv4_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-6 \u7535\u5F71\uFF08720p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv6_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-7 \u56FD\u9632\u519B\u4E8B\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv7_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-8 \u7535\u89C6\u5267\uFF08720p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv8_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-9 \u7EAA\u5F55\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv9_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-10 \u79D1\u6559\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv10_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-11 \u620F\u66F2\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv11_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-12 \u793E\u4F1A\u4E0E\u6CD5\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv12_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-13 \u65B0\u95FB\uFF081080p\uFF09",url:"https://ldncctvwbcdali.v.myalicdn.com/ldncctvwbcd/cdrmldcctv13_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:"https://upload.wikimedia.org/wikipedia/commons/0/06/CCTV-13_Logo.svg"},{name:"CCTV-14 \u5C11\u513F\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv14_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-15 \u97F3\u4E50\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv15_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-17 \u519C\u4E1A\u519C\u6751\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv17_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa},{name:"CCTV-4K \u8D85\u9AD8\u6E05\uFF081080p\uFF09",url:"https://ldocctvwbcdali.v.myalicdn.com/ldocctvwbcd/cdrmldcctv4k_1/index.m3u8",group:"\u534E\u8BED\u9891\u9053",logo:xa}];function Df(t){if(!t)return!0;if(Mf.isIPv4(t)){let n=t.split(".").map(Number);return n[0]===10||n[0]===127||n[0]===0||n[0]===172&&n[1]>=16&&n[1]<=31||n[0]===192&&n[1]===168||n[0]===169&&n[1]===254||n[0]===100&&n[1]>=64&&n[1]<=127||n[0]>=224}let e=t.toLowerCase();return e==="::1"||e.startsWith("fe80")||e.startsWith("fc")||e.startsWith("fd")||e.startsWith("::ffff:127.")||e.startsWith("::ffff:10.")||e.startsWith("::ffff:192.168.")}async function yi(t){let e;try{e=new URL(String(t||"").trim())}catch{throw new Error("\u5730\u5740\u683C\u5F0F\u4E0D\u5BF9\uFF0C\u8981 http:// \u6216 https:// \u5F00\u5934")}if(!/^https?:$/.test(e.protocol))throw new Error("\u53EA\u652F\u6301 http/https \u5730\u5740");let n=e.hostname.toLowerCase();if(n==="localhost"||n.endsWith(".local")||n.endsWith(".internal"))throw new Error("\u4E0D\u80FD\u586B\u672C\u673A/\u5185\u7F51\u5730\u5740");if(Mf.isIP(n)){if(Df(n))throw new Error("\u4E0D\u80FD\u586B\u5185\u7F51 IP \u5730\u5740");return e}let r=await J0.lookup(n,{all:!0}).catch(()=>null);if(!r||!r.length)throw new Error("\u57DF\u540D\u89E3\u6790\u5931\u8D25\uFF0C\u68C0\u67E5\u5730\u5740\u5BF9\u4E0D\u5BF9");if(r.some(s=>Df(s.address)))throw new Error("\u8BE5\u57DF\u540D\u6307\u5411\u5185\u7F51\u5730\u5740\uFF0C\u5DF2\u62E6\u622A");return e}async function Ic(t,e={},n=0){let r=await yi(t),s=await fetch(r,{...e,redirect:"manual",headers:{"User-Agent":"Mozilla/5.0",...e.headers||{}},signal:e.signal||AbortSignal.timeout(2e4)});if([301,302,303,307,308].includes(s.status)){let d=s.headers.get("location");if(!d||n>=4)throw new Error("\u76F4\u64AD\u6E90\u8DF3\u8F6C\u592A\u591A\u6B21\u6216\u6CA1\u7ED9\u65B0\u5730\u5740");return Ic(new URL(d,r).href,e,n+1)}return{res:s,finalUrl:r.href}}function Bf(t){let e=String(t||"").split(/\r?\n/),n=[],r=null;for(let s of e){let d=s.trim();if(d)if(d.startsWith("#EXTINF")){let u=h=>{let w=d.match(new RegExp(h+'="([^"]*)"',"i"));return w?w[1].trim():""};r={name:d.slice(d.lastIndexOf(",")+1).trim()||"\u672A\u547D\u540D\u9891\u9053",logo:u("tvg-logo"),group:u("group-title")||"\u672A\u5206\u7EC4"}}else{if(d.startsWith("#"))continue;if(/^https?:\/\//i.test(d)&&(n.push({...r||{name:d,logo:"",group:"\u672A\u5206\u7EC4"},url:d}),r=null,n.length>=2e3))break}}return n}function $f(t,e,n){let r=s=>{try{return n+encodeURIComponent(new URL(s,e).href)}catch{return s}};return String(t).split(/\r?\n/).map(s=>{let d=s.trim();return d?d.startsWith("#")?s.replace(/URI="([^"]+)"/g,(u,f)=>`URI="${r(f)}"`):r(d):s}).join(`
`)}var ew=Lc();Pf.exports=function(e){let{getPrisma:n,esc:r,page:s,requireAuthPage:d,requireAuthApi:u,playLinesWithIp:f,flagImg:h,getProxySecret:w,sharedKeyOk:x}=e,E=()=>{let H=w&&w();if(!H)return"";let Y=Date.now()+12*3600*1e3,oe=ls.createHmac("sha256",H).update("tvproxy:"+Y).digest("hex");return Y+"."+oe},I=H=>{let Y=w&&w();if(!Y||!H)return!1;let[oe,P]=String(H).split(".");if(!oe||!P||Number(oe)<Date.now())return!1;let X=ls.createHmac("sha256",Y).update("tvproxy:"+oe).digest("hex"),ce=Buffer.from(P),F=Buffer.from(X);return ce.length===F.length&&ls.timingSafeEqual(ce,F)},C=[],N=null;function R(){let H=n();return H?(N||(N=H.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS tv_channels (
        id TEXT PRIMARY KEY, name TEXT NOT NULL, url TEXT NOT NULL,
        logo TEXT DEFAULT '', group_name TEXT DEFAULT '\u672A\u5206\u7EC4',
        favorite BOOLEAN DEFAULT FALSE, sort INT DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW())`).then(()=>!0).catch(Y=>{throw N=null,Y})),N):Promise.resolve(!1)}let te=H=>({id:H.id,name:H.name,url:H.url,logo:H.logo||"",group:H.group_name||H.group||"\u672A\u5206\u7EC4",favorite:!!H.favorite}),$={at:0,data:null},K=()=>{$.at=0};async function z(){if($.data&&Date.now()-$.at<6e4)return $.data;let H=n(),Y;return H?(await R(),Y=(await H.$queryRawUnsafe("SELECT id,name,url,logo,group_name,favorite FROM tv_channels ORDER BY favorite DESC, group_name, sort, created_at")).map(te)):Y=C.map(te),$={at:Date.now(),data:Y},Y}async function q(H){let Y=n(),oe=O=>String(O.name||"").trim()+`
`+String(O.url||"").trim(),P=await z(),X=new Set(P.map(oe)),ce=new Set(P.map(O=>String(O.url||"").trim())),F=new Set,ve=H.filter(O=>{if(!O.url)return!1;let W=oe(O),ge=String(O.url).trim();return X.has(W)||ce.has(ge)||F.has(W)||F.has(ge)?!1:(F.add(W),F.add(ge),!0)});if(!Y){for(let O of ve)C.push({id:ls.randomUUID(),favorite:!1,...O});return ve.length}await R();let M=0;for(let O of ve)await Y.$executeRawUnsafe("INSERT INTO tv_channels(id,name,url,logo,group_name) VALUES($1,$2,$3,$4,$5)",ls.randomUUID(),String(O.name).slice(0,200),O.url,String(O.logo||"").slice(0,500),String(O.group||"\u672A\u5206\u7EC4").slice(0,100)),M++;return M&&K(),M}let ee=null,J=0,A=0,j=!1;async function ne(){let H=n(),Y=new Set([...ci,...di,...ui,...pi,...fi,...hi,...mi,...gi,...wi,...bi].map(X=>X.name+`
`+X.url));if(!H){let X=new Set;for(let ce=C.length-1;ce>=0;ce--){let F=C[ce].name+`
`+C[ce].url;Y.has(F)&&(X.has(F)?C.splice(ce,1):X.add(F))}return}await R();let oe=await H.$queryRawUnsafe("SELECT id,name,url,favorite,created_at FROM tv_channels ORDER BY favorite DESC, created_at ASC, id ASC"),P=new Set;for(let X of oe){let ce=X.name+`
`+X.url;if(Y.has(ce)){if(!P.has(ce)){P.add(ce);continue}await H.$executeRawUnsafe("DELETE FROM tv_channels WHERE id=$1",X.id)}}}function re(){return j||Date.now()<A?Promise.resolve():(ee||(ee=(async()=>{try{await ne();let H=await z();H.length?H.length===1&&H[0].group==="\u6D4B\u8BD5"&&await q(ci.slice(0,2)):await q(ci);let Y=n();if(Y?(await Y.$executeRawUnsafe("CREATE TABLE IF NOT EXISTS tv_meta (key TEXT PRIMARY KEY, value TEXT)"),(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v2_hk'")).length||(await q(di),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v2_hk','1') ON CONFLICT(key) DO NOTHING"))):C.some(P=>P.group==="\u9999\u6E2F\u5F71\u89C6")||await q(di),Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v3_tw'")).length||(await q(ui),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v3_tw','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.group==="\u53F0\u6E7E\u5F71\u89C6")||await q(ui),Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v4_cctv'")).length||(await q(pi),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v4_cctv','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.group==="\u536B\u89C6")||await q(pi),Y){if(!(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v6_remove_cctv'")).length){for(let[X,ce]of Of)await Y.$executeRawUnsafe("DELETE FROM tv_channels WHERE name=$1 AND url=$2",X,ce);await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v6_remove_cctv','1') ON CONFLICT(key) DO NOTHING")}}else{let P=new Set(Of.map(([X,ce])=>X+`
`+ce));for(let X=C.length-1;X>=0;X--)P.has(C[X].name+`
`+C[X].url)&&C.splice(X,1)}if(Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v7_weishi_hd'")).length||(await q(fi),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v7_weishi_hd','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.name==="\u6D59\u6C5F\u536B\u89C6\u9AD8\u6E05")||await q(fi),Y)(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v9_hebei_4k'")).length||(await Y.$executeRawUnsafe("UPDATE tv_channels SET url='https://event.pull.hebtv.com/live/live101.m3u8' WHERE name='\u6CB3\u5317\u536B\u89C6\u9AD8\u6E05' AND url='https://event.pull.hebtv.com/live/live101_720p.m3u8'"),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v9_hebei_4k','1') ON CONFLICT(key) DO NOTHING"));else for(let P of C)P.name==="\u6CB3\u5317\u536B\u89C6\u9AD8\u6E05"&&P.url==="https://event.pull.hebtv.com/live/live101_720p.m3u8"&&(P.url="https://event.pull.hebtv.com/live/live101.m3u8");Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v10_world'")).length||(await q(hi),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v10_world','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.group==="\u65E5\u672C")||await q(hi),Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v11_movies'")).length||(await q(mi),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v11_movies','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.group==="\u5168\u7403\u7535\u5F71")||await q(mi),Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v12_music'")).length||(await q(gi),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v12_music','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.group==="\u97F3\u4E50\u9891\u9053")||await q(gi),Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v13_global66'")).length||(await q(wi),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v13_global66','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.name==="\u6D59\u6C5F\u56FD\u9645\u9891\u9053\uFF081080p\uFF09")||await q(wi),Y?(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v15_cctv_hd'")).length||(await q(bi),await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v15_cctv_hd','1') ON CONFLICT(key) DO NOTHING")):C.some(P=>P.name==="CCTV-1 \u7EFC\u5408\uFF081080p\uFF09")||await q(bi);let oe=[...ci,...di,...ui,...pi,...fi,...hi,...mi,...gi,...wi,...bi].filter(P=>P.logo);if(Y){if(!(await Y.$queryRawUnsafe("SELECT value FROM tv_meta WHERE key='preset_v14_logos'")).length){for(let X of oe)await Y.$executeRawUnsafe("UPDATE tv_channels SET logo=$3 WHERE name=$1 AND url=$2 AND (logo IS NULL OR logo='')",X.name,X.url,X.logo);await Y.$executeRawUnsafe("INSERT INTO tv_meta(key,value) VALUES('preset_v14_logos','1') ON CONFLICT(key) DO NOTHING")}}else{let P=new Map(oe.map(X=>[X.name+`
`+X.url,X.logo]));for(let X of C)!X.logo&&P.has(X.name+`
`+X.url)&&(X.logo=P.get(X.name+`
`+X.url))}j=!0,J=0}catch(H){console.error("tv seed:",H.message),J++;let Y=Math.min(6*36e5,6e4*2**Math.min(J-1,8));A=Date.now()+(J>=5?6*36e5:Y)}})().finally(()=>{ee=null})),ee)}function Q(H){H.get("/tv",d,async(oe,P)=>{let X=f?await f().catch(()=>[]):[],ce=`<div class="btnrow region-panel" id="tvlinebar">
        <span class="qnow" id="tvlinenow">${X.length?`\u5F53\u524D\u7EBF\u8DEF\uFF1A${h(X[0].cc)}${r(X[0].country)}${X[0].city?" \xB7 "+r(X[0].city):""} \xB7 ${r(X[0].name)}${X[0].ip?" \xB7 "+r(X[0].ip):""}`:'<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF\uFF08\u65E0\u5916\u90E8\u7EBF\u8DEF\uFF09</span>'}</span>
        ${X.map((F,ve)=>`<button type="button" data-line="${r(F.id)}" data-name="${r(F.name)}" data-host="${r(F.host)}" data-ip="${r(F.ip)}" data-cc="${F.cc}" data-country="${r(F.country)}" data-city="${r(F.city||"")}" data-health="${F.health===!1?"0":"1"}" class="qbtn${ve===0?" on":""}" aria-pressed="${ve===0}" ${F.host?"":"disabled"}>${ve===0?"\u2713 ":""}${h(F.cc)}${r(F.name)}${F.host?F.health===!1?" \u26A0\uFE0F\u8FDE\u4E0D\u4E0A":"":"\uFF08\u5F85\u5F00\u901A\uFF09"}</button>`).join("")}
        <button type="button" class="qbtn hostban" data-host-ban="1" aria-pressed="false">\u4E3B\u673A\u64AD\u653E</button>
        </div>`;P.send(s("\u7535\u89C6\u76F4\u64AD",`<div class="topbar"><div class="brand"><img class="logo" src="${ew}" alt="\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3"><span>\u6781\u901F\u5F71\u97F3\u4E2D\u5FC3<small>\u79BB\u7EBF\u4E0B\u8F7D \xB7 \u9AD8\u6E05\u64AD\u653E \xB7 \u7535\u89C6\u76F4\u64AD</small></span><span class="nowplay" id="nowplay"><span id="nowplaytxt">\u6B63\u5728\u64AD\u653E</span><span class="eq"><i></i><i></i><i></i><i></i></span></span></div>
      <nav class="nav"><a href="/">\u56DE\u9996\u9875</a><a href="/logout">\u9000\u51FA</a></nav></div>
      <div class="card tvcard">
        <div class="vwrap"><video id="player" controls playsinline style="max-height:60vh;margin-top:0"></video></div>
        ${Q0}
        <p id="now" style="font-weight:700;margin:8px 0 0">\u9009\u4E00\u4E2A\u9891\u9053\u5F00\u59CB\u64AD\u653E</p>
        <p id="perr" style="color:#fda4af;margin:4px 0 0"></p>
        <label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="useProxy" checked style="margin:0"> <small>\u670D\u52A1\u5668\u4EE3\u7406\u8F6C\u53D1\uFF08\u89E3\u51B3\u8DE8\u57DF/\u9632\u76D7\u94FE\uFF0C\u8D39\u670D\u52A1\u5668\u6D41\u91CF\uFF1B\u76F4\u8FDE\u80FD\u64AD\u5C31\u5173\u6389\u7701\u6D41\u91CF\uFF09</small></label>
        ${ce}
      </div>
      <div class="card"><div class="sec"><span class="chip">\u{1F4E1}</span>\u9891\u9053\u5217\u8868</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input id="q" placeholder="\u641C\u7D22\u9891\u9053" style="flex:2;min-width:140px">
          <select id="grp" style="flex:1;min-width:110px;width:auto"><option value="">\u5168\u90E8\u5206\u7EC4</option></select>
          <label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="favOnly" style="margin:0"> \u53EA\u770B\u6536\u85CF</label>
        </div>
        <div id="list"><small>\u52A0\u8F7D\u9891\u9053\u4E2D\u2026</small></div>
      </div>
      <div class="card"><div class="sec"><span class="chip">\u2795</span>\u52A0\u9891\u9053</div>
        <form id="addF"><input name="name" placeholder="\u9891\u9053\u540D\u79F0" required>
        <input name="url" placeholder="\u76F4\u64AD\u5730\u5740 https://\u2026/xxx.m3u8" required>
        <input name="group" placeholder="\u5206\u7EC4\uFF08\u53EF\u4E0D\u586B\uFF09">
        <button>\u6DFB\u52A0\u9891\u9053</button></form>
        <h3 style="margin-top:20px">\u{1F4E5} \u5BFC\u5165\u64AD\u653E\u5217\u8868</h3>
        <form id="impF"><input name="url" placeholder="m3u \u5217\u8868\u5730\u5740 https://\u2026/list.m3u\uFF08\u548C\u4E0B\u9762\u6587\u672C\u4E8C\u9009\u4E00\uFF09">
        <textarea name="text" rows="4" placeholder="\u6216\u628A m3u \u6587\u672C\u7C98\u8D34\u5230\u8FD9\u91CC"></textarea>
        <button>\u5BFC\u5165\u9891\u9053</button> <small>\u91CD\u590D\u5730\u5740\u81EA\u52A8\u8DF3\u8FC7\uFF0C\u6700\u591A\u5BFC\u5165 2000 \u4E2A</small></form>
        <p id="out"></p>
      </div>
      <script src="https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js"></script>
      <script>${Z0}</script>
      <script>
      const $=id=>document.getElementById(id);
      const escH=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
      let channels=[],hls=null,current=null;
      const proxyTok=${JSON.stringify(E())};
      let lineBase='',lineName='',lineId=''; // \u4E3B\u673A\u4E0D\u64AD\u653E\uFF1A\u53EA\u8D70\u5916\u90E8\u7EBF\u8DEF\uFF0C\u65E0\u7EBF\u65F6\u76F4\u8FDE
      const proxySrc=u=>lineBase+'/tv/proxy?u='+encodeURIComponent(u)+(proxyTok?'&t='+encodeURIComponent(proxyTok):'')+'&via='+encodeURIComponent(lineId);
      async function load(){
        const r=await fetch('/api/tv/channels');const j=await r.json().catch(()=>({}));
        channels=j.channels||[];
        const groups=[...new Set(channels.map(c=>c.group))];
        $('grp').innerHTML='<option value="">\u5168\u90E8\u5206\u7EC4</option>'+groups.map(g=>'<option>'+escH(g)+'</option>').join('');
        render();
      }
      function render(){
        const q=$('q').value.trim().toLowerCase(),g=$('grp').value,fav=$('favOnly').checked;
        const rows=channels.filter(c=>(!q||c.name.toLowerCase().includes(q))&&(!g||c.group===g)&&(!fav||c.favorite));
        $('list').innerHTML=rows.map(c=>'<div class="row"><div style="flex:1;min-width:0">'
          +(c.logo?'<img src="'+escH(c.logo)+'" style="height:22px;vertical-align:middle;margin-right:6px" onerror="this.remove()">':'')
          +'<a href="#" data-play="'+escH(c.id)+'">'+escH(c.name)+'</a><br><small>'+escH(c.group)+'</small></div>'
          +'<span><button type="button" data-fav="'+escH(c.id)+'" title="\u6536\u85CF">'+(c.favorite?'\u2B50':'\u2606')+'</button> '
          +'<button type="button" data-del="'+escH(c.id)+'">\u5220\u9664</button></span></div>').join('')
          ||'<p><small>\u6CA1\u6709\u9891\u9053\u3002\u5728\u4E0B\u9762\u52A0\u4E00\u4E2A\uFF0C\u6216\u5BFC\u5165 m3u \u5217\u8868\u3002</small></p>';
      }
      // \u592E\u89C6\u5B98\u65B9 CDN \u5BF9\u6D77\u5916\u670D\u52A1\u5668 IP \u6709\u5730\u533A\u9650\u5236\uFF1A\u7ECF\u534E\u76DB\u987F\u670D\u52A1\u5668\u4EE3\u7406\u8F6C\u53D1\u62C9\u4E0D\u5230/\u6781\u6162\uFF0C
      // \u64AD\u653E\u5668\u767D\u5C4F\uFF1B\u4F46\u6E05\u5355/\u5206\u7247\u5E26 CORS \u5934\uFF0C\u7528\u6237\u624B\u673A\u76F4\u8FDE\u53EF\u64AD\u3002\u6545\u592E\u89C6\u7C7B\u9891\u9053\u9ED8\u8BA4\u76F4\u8FDE\uFF0C
      // \u5176\u4F59\u6309\u52FE\u9009\uFF1B\u4EFB\u4E00\u65B9\u5F0F\u5931\u8D25/\u957F\u65F6\u95F4\u4E0D\u51FA\u753B\u9762\uFF0C\u81EA\u52A8\u5207\u6362\u53E6\u4E00\u79CD\u65B9\u5F0F\u91CD\u8BD5\u4E00\u6B21\u3002
      // \u6CB3\u5317\u536B\u89C6\u5B98\u65B9\u6E90\u5355\u6863 4K \u7EA6 7.2Mbps\u3001\u65E0\u4F4E\u6863\u53D8\u4F53\uFF0C\u7ECF\u534E\u76DB\u987F\u4EE3\u7406\u7ED5\u4E00\u5708
      // \u9AD8\u7801\u7387\u6613\u5361\u97F3\uFF1B\u6E05\u5355/\u5206\u7247\u5E26 CORS \u5934\uFF08\u5B9E\u6D4B ACAO:*\uFF09\uFF0C\u9ED8\u8BA4\u624B\u673A\u76F4\u8FDE\u66F4\u5FEB
      const preferDirect=c=>/myalicdn\\.com|myqcloud\\.com|hebtv\\.com/i.test(c.url);
      let playSeq=0;
      function play(c,mode,tried){
        current=c;const seq=++playSeq;
        if(!mode)mode=(preferDirect(c)||!lineBase)?'direct':($('useProxy').checked?'proxy':'direct');
        if(mode==='proxy'&&!lineBase){const pe=$('perr');if(pe){pe.textContent='\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF';pe.style.color='#f87171';pe.style.fontWeight='900';}mode='direct';} // \u65E0\u5916\u90E8\u7EBF\u7EDD\u4E0D\u843D\u56DE\u4E3B\u673A /tv/proxy
        tried=tried||[];
        $('perr').textContent='';
        $('now').textContent='\u25B6\uFE0F '+c.name+'\uFF08'+c.group+'\uFF09\u52A0\u8F7D\u4E2D\u2026'+(mode==='direct'?'\uFF08\u76F4\u8FDE\uFF09':'\uFF08'+lineName+'\u7EBF\u8DEF\u4EE3\u7406\uFF09');
        const src=mode==='proxy'?proxySrc(c.url):c.url;
        const v=$('player');
        if(hls){hls.destroy();hls=null;}
        // \u624B\u673A\u81EA\u52A8\u64AD\u653E\u9650\u5236\uFF1A\u6E05\u5355\u62C9\u5F97\u6162\u7684\u6E90\uFF08\u592E\u89C6\uFF09\u7B49 MANIFEST_PARSED \u518D play()
        // \u65F6\u70B9\u51FB\u624B\u52BF\u5DF2\u8FC7\u671F\uFF0C\u6709\u58F0\u81EA\u52A8\u64AD\u653E\u88AB\u6D4F\u89C8\u5668\u62E6\u4E0B\uFF0C\u53EA\u5269\u767D\u5C4F\u3002\u5148\u9759\u97F3\u8D77\u64AD
        // \uFF08\u9759\u97F3\u81EA\u52A8\u64AD\u653E\u4E0D\u62E6\uFF09\uFF0C\u51FA\u753B\u9762\u540E\u81EA\u52A8\u6062\u590D\u58F0\u97F3\uFF1B\u6062\u590D\u5931\u8D25\u63D0\u793A\u70B9\u4E00\u4E0B\u3002
        v.muted=true;
        let started=false;
        const onPlaying=()=>{started=true;if(seq!==playSeq)return;
          $('now').textContent='\u25B6\uFE0F \u6B63\u5728\u64AD\u653E\uFF1A'+c.name+(mode==='direct'?'\uFF08\u76F4\u8FDE\uFF09':'');
          setTimeout(()=>{if(seq!==playSeq)return;v.muted=false;
            if(v.paused){v.muted=true;v.play().catch(()=>{});
              $('perr').textContent='\u{1F507} \u5DF2\u9759\u97F3\u64AD\u653E\uFF0C\u70B9\u753B\u9762\u5F00\u58F0\u97F3';}},400);};
        v.addEventListener('playing',onPlaying,{once:true});
        const fallback=why=>{
          if(seq!==playSeq||started)return;
          const other=mode==='proxy'?'direct':'proxy';
          if(other==='proxy'&&!lineBase){$('perr').innerHTML='<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF</span>';return;}
          if(!tried.includes(other)){
            $('perr').textContent='\u26A0\uFE0F '+(mode==='proxy'?'\u670D\u52A1\u5668\u4EE3\u7406\u62C9\u4E0D\u5230\u8FD9\u4E2A\u6E90\uFF08\u53EF\u80FD\u5730\u533A\u9650\u5236\uFF09\uFF0C\u81EA\u52A8\u6539\u76F4\u8FDE\u2026':'\u76F4\u8FDE\u62C9\u4E0D\u5230\uFF0C\u81EA\u52A8\u6539\u670D\u52A1\u5668\u4EE3\u7406\u2026');
            play(c,other,[...tried,mode]);
          }else{
            $('perr').textContent='\u274C \u64AD\u653E\u5931\u8D25\uFF1A'+why+'\u3002\u76F4\u8FDE\u548C\u4EE3\u7406\u90FD\u8BD5\u8FC7\u4E86\uFF0C\u6E90\u53EF\u80FD\u5DF2\u5931\u6548\u6216\u5730\u533A\u9650\u5236\uFF0C\u6362\u4E2A\u9891\u9053\u8BD5\u8BD5\u3002';
          }
        };
        // \u767D\u5C4F\u770B\u95E8\u72D7\uFF1A10 \u79D2\u8FD8\u6CA1\u51FA\u753B\u9762\u5C31\u81EA\u52A8\u5207\u6362\u65B9\u5F0F\uFF0C\u4E0D\u8BA9\u7528\u6237\u5BF9\u7740\u767D\u5C4F\u7B49
        setTimeout(()=>{if(seq===playSeq&&!started&&v.readyState<2)fallback('\u957F\u65F6\u95F4\u4E0D\u51FA\u753B\u9762');},10000);
        v.onerror=()=>fallback('\u6D4F\u89C8\u5668\u89E3\u4E0D\u4E86\u8FD9\u4E2A\u6E90\uFF08\u683C\u5F0F\u4E0D\u652F\u6301\u6216\u6E90\u5931\u6548\uFF09');
        if(v.canPlayType('application/vnd.apple.mpegurl')&&!window.Hls){
          v.src=src;v.play().catch(()=>{});
          v.addEventListener('loadedmetadata',()=>{if(seq===playSeq)$('now').textContent='\u25B6\uFE0F \u6B63\u5728\u64AD\u653E\uFF1A'+c.name;},{once:true});
        }else if(window.Hls&&Hls.isSupported()){
          hls=new Hls({maxBufferLength:60,maxMaxBufferLength:120,backBufferLength:30,
            maxBufferSize:60*1000*1000,startFragPrefetch:true,
            capLevelToPlayerSize:true,
            abrEwmaDefaultEstimate:1500000,liveSyncDurationCount:4,
            liveMaxLatencyDurationCount:10,
            manifestLoadingTimeOut:10000,levelLoadingTimeOut:10000,
            fragLoadingTimeOut:15000,
            manifestLoadingMaxRetry:1,levelLoadingMaxRetry:1,fragLoadingMaxRetry:3});
          hls.loadSource(src);hls.attachMedia(v);
          hls.on(Hls.Events.MANIFEST_PARSED,()=>{v.play().catch(()=>{});});
          hls.on(Hls.Events.ERROR,(e,d)=>{
            if(!d.fatal)return;
            if(d.type===Hls.ErrorTypes.NETWORK_ERROR)fallback('\u62C9\u4E0D\u5230\u76F4\u64AD\u6D41\uFF08'+(d.details||'\u7F51\u7EDC\u9519\u8BEF')
              +(d.response&&d.response.code?' HTTP '+d.response.code:'')+'\uFF09');
            else if(d.type===Hls.ErrorTypes.MEDIA_ERROR){hls.recoverMediaError();}
            else fallback('\u76F4\u64AD\u6E90\u683C\u5F0F\u4E0D\u652F\u6301\uFF08'+(d.details||'')+'\uFF09');
          });
        }else{$('perr').textContent='\u274C \u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 HLS \u76F4\u64AD\uFF0C\u6362 Chrome/Edge/Safari \u8BD5\u8BD5';}
      }
      $('list').addEventListener('click',async e=>{
        const p=e.target.closest('[data-play]');
        if(p){e.preventDefault();const c=channels.find(x=>x.id===p.dataset.play);if(c)play(c);return;}
        const f=e.target.closest('[data-fav]');
        if(f){await fetch('/api/tv/channels/'+encodeURIComponent(f.dataset.fav)+'/favorite',{method:'POST'});load();return;}
        const d=e.target.closest('[data-del]');
        if(d){const c=channels.find(x=>x.id===d.dataset.del);
          // \u4E8C\u6B21\u786E\u8BA4\u9632\u8BEF\u5220\uFF08\u7528\u6237\u8981\u6C42\uFF09\uFF1A\u5E26\u9891\u9053\u540D\uFF0C\u786E\u5B9A\u624D\u5220\uFF0C\u53D6\u6D88\u4E0D\u5220
          if(confirm('\u786E\u5B9A\u5220\u9664\u9891\u9053\u300C'+(c?c.name:'\u8FD9\u4E2A\u9891\u9053')+'\u300D\u5417\uFF1F\u5220\u4E86\u5C31\u6CA1\u4E86\u3002')){
            await fetch('/api/tv/channels/'+encodeURIComponent(d.dataset.del),{method:'DELETE'});load();}}
      });
      $('player').addEventListener('click',()=>{const v=$('player');
        if(v.muted){v.muted=false;$('perr').textContent='';}});
      // \u56DB\u8272\u5706\u70B9\u6B63\u5728\u64AD\u653E\u6307\u793A\uFF08\u4E0E\u5206\u4EAB\u9875\u540C\u6B3E\uFF1A\u7EA2\u6A59\u7EFF\u7D2B\uFF0C\u6587\u5B57\u540E\u9762\u95EA\u8000\uFF09
      (function(){const v=$('player'),np=$('nowplay'),npt=$('nowplaytxt');
        if(!v||!np)return;
        const npState=()=>{const playing=!v.paused&&!v.ended;
          np.classList.toggle('show',playing||!!current);
          np.classList.toggle('paused',!playing);
          if(npt)npt.textContent=playing?'\u6B63\u5728\u64AD\u653E':(v.ended?'\u64AD\u653E\u7ED3\u675F':'\u5DF2\u6682\u505C');};
        ['play','playing','pause','ended','waiting'].forEach(ev=>v.addEventListener(ev,npState));
      })();
      ['q','grp','favOnly'].forEach(id=>$(id).addEventListener('input',render));
      $('useProxy').addEventListener('change',()=>{if(current)play(current);});
      $('addF').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target);
        const r=await fetch('/api/tv/channels',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({name:fd.get('name'),url:fd.get('url'),group:fd.get('group')})});
        const j=await r.json().catch(()=>({}));
        $('out').textContent=j.ok?'\u2705 \u9891\u9053\u5DF2\u6DFB\u52A0':'\u274C '+(j.error||'\u6DFB\u52A0\u5931\u8D25');
        if(j.ok){e.target.reset();load();}};
      $('impF').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target);
        $('out').textContent='\u5BFC\u5165\u4E2D\u2026';
        const r=await fetch('/api/tv/import',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({url:fd.get('url'),text:fd.get('text')})});
        const j=await r.json().catch(()=>({}));
        $('out').textContent=j.ok?('\u2705 \u5BFC\u5165\u5B8C\u6210\uFF1A\u65B0\u589E '+j.added+' \u4E2A\u9891\u9053\uFF08\u5171\u89E3\u6790 '+j.total+' \u4E2A\uFF0C\u91CD\u590D\u8DF3\u8FC7\uFF09'):('\u274C '+(j.error||'\u5BFC\u5165\u5931\u8D25'));
        if(j.ok)load();};
      // \u4E94\u533A\u57DF\u7EBF\u8DEF\u9009\u62E9\uFF08\u4E0E\u5206\u4EAB\u9875\u5171\u7528\u8BB0\u4F4F\u7684\u9009\u62E9 play-line\uFF09\uFF1A\u4EE3\u7406\u8F6C\u53D1\u8D70\u6240\u9009\u7EBF\u8DEF\uFF0C
      // \u5207\u7EBF\u8DEF\u65F6\u6B63\u5728\u64AD\u7684\u9891\u9053\u81EA\u52A8\u7528\u65B0\u7EBF\u8DEF\u91CD\u64AD\uFF1B\u76F4\u8FDE\u9891\u9053\u4E0D\u53D7\u5F71\u54CD\u3002
      // \u5207\u7EBF\u8DEF\u6162\u4F18\u5316\uFF1A\u624B\u6307\u78B0\u5230/\u60AC\u505C\u5C31\u9884\u70ED\u8BE5\u7EBF\u8DEF\u8FDE\u63A5\uFF08DNS/TLS\uFF09\uFF0C\u70B9\u4E0B\u53BB\u6E05\u5355
      // \u548C\u5206\u7247\u4E0D\u7528\u4ECE\u96F6\u63E1\u624B\uFF1B\u540C\u7EBF\u8DEF\u4E0D\u91CD\u64AD\uFF1B\u7ACB\u5373\u7ED9\u300C\u6B63\u5728\u5207\u6362\u300D\u53CD\u9988\u3002
      (function(){
        const bar=$('tvlinebar');if(!bar)return;
        const flag=cc=>cc?'<img src="https://flagcdn.com/w40/'+cc+'.png" alt="" style="width:20px;height:14px;object-fit:cover;border-radius:3px;vertical-align:-2px;margin-right:4px">':'<span style="margin-right:4px">\u{1F310}</span>';
        const warmed=new Map(),preconnected=new Set();
        const warm=(host,pingIt)=>{if(!host)return;
          if(!preconnected.has(host)){preconnected.add(host);
            try{const l=document.createElement('link');l.rel='preconnect';
              l.href='https://'+host;l.crossOrigin='anonymous';document.head.appendChild(l);}catch(e){}}
          if(!pingIt)return; // \u60AC\u505C\u53EA\u9884\u5EFA\u8FDE\u63A5\uFF0Cping \u53EA\u7ED9\u78B0\u5230\u7684\u90A3\u6761\uFF0C\u4E0D\u62A2\u76F4\u64AD\u5E26\u5BBD
          const now=Date.now();
          if(now-(warmed.get(host)||0)<60000)return;warmed.set(host,now);
          try{fetch('https://'+host+'/ping?warm=1',{mode:'no-cors',cache:'no-store',keepalive:true}).catch(()=>{});}catch(e){}};
        bar.addEventListener('pointerover',e=>{const b=e.target.closest('.qbtn');
          if(b)warm(b.dataset.host,false);},{passive:true});
        bar.addEventListener('pointerdown',e=>{const b=e.target.closest('.qbtn');
          if(b)warm(b.dataset.host,true);},{passive:true});
        const showHostBan=()=>{const ln=$('tvlinenow');if(ln)ln.innerHTML='<span class="hostban-msg">\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF</span>';const pe=$('perr');if(pe){pe.textContent='\u26D4 \u7981\u6B62\u4E3B\u673A\u64AD\u653E\uFF0C\u53EA\u63A5\u5916\u90E8\u7EBF\u8DEF';pe.style.color='#f87171';pe.style.fontWeight='900';}};
        const apply=(id,replay)=>{
          const b=bar.querySelector('[data-line="'+id+'"]');
          if(!b||b.disabled||!b.dataset.host||id==='was'||id==='local'||/\u672C\u673A|\u534E\u76DB\u987F\u6E90\u7AD9/.test(b.dataset.name||'')){if(replay)showHostBan();return false;}
          if(replay&&id===lineId)return true;
          lineBase=b.dataset.host?'https://'+b.dataset.host:'';lineId=id;
          window.__lineBase=lineBase;window.__lineId=id;
          lineName=b.dataset.name||id;
          bar.querySelectorAll('.qbtn[data-line]').forEach(x=>{const on=x===b;
            x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');
            x.classList.toggle('switching',on&&!!replay);
            x.innerHTML=(on?(replay?'\u23F3 ':'\u2713 '):'')+flag(x.dataset.cc)+escH(x.dataset.name||x.dataset.line)+(x.disabled?'\uFF08\u5F85\u5F00\u901A\uFF09':x.dataset.health==='0'?' \u26A0\uFE0F\u8FDE\u4E0D\u4E0A':'');});
          const ln=$('tvlinenow');
          if(ln)ln.innerHTML=(replay?'\u23F3 \u6B63\u5728\u5207\u6362\u5230\uFF1A':'\u5F53\u524D\u7EBF\u8DEF\uFF1A')+flag(b.dataset.cc)+escH(b.dataset.country)+(b.dataset.city?' \xB7 '+escH(b.dataset.city):'')+' \xB7 '+escH(lineName)+(b.dataset.ip?' \xB7 '+escH(b.dataset.ip):'');
          localStorage.setItem('play-line',id);
          if(window.__pingLineChanged)window.__pingLineChanged(id); // \u5EF6\u8FDF\u5FBD\u7AE0\u7ACB\u5373\u5BF9\u5E94\u65B0\u7EBF\u8DEF
          const clear=()=>{b.classList.remove('switching');
            b.innerHTML='\u2713 '+flag(b.dataset.cc)+escH(lineName)+(b.dataset.health==='0'?' \u26A0\uFE0F\u8FDE\u4E0D\u4E0A':'');};
          if(replay&&current&&$('useProxy').checked&&!preferDirect(current)){
            warm(b.dataset.host,true);
            play(current,'proxy');
            $('player').addEventListener('playing',clear,{once:true});
            setTimeout(clear,10000);
          }else if(replay)clear();
          return true;
        };
        const saved=localStorage.getItem('play-line');
        // \u8BB0\u4F4F\u7684\u662F\u65E7\u672C\u673A/\u5DF2\u5254\u9664\u7EBF\u8DEF\u65F6\u6539\u9009\u7B2C\u4E00\u6761\u5916\u90E8\u7EBF\uFF0C\u7EDD\u4E0D\u56DE\u9000\u672C\u673A\u64AD\u653E
        if(!saved||!apply(saved,false)){
          const first=bar.querySelector('[data-line]:not([disabled])');
          if(first)apply(first.dataset.line,false);}
        bar.addEventListener('click',e=>{const b=e.target.closest('.qbtn');if(!b)return;
          if(b.dataset.hostBan){showHostBan();return;}
          if(!b.disabled)apply(b.dataset.line,true);});
      })();
      load();
      </script>`))}),H.get(__d("X0cOoYNgKgkTTh+mwnEwVV1VFqnecTg="),async(oe,P)=>{if(!x||!x(oe))return P.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{await re(),P.json({ok:!0,channels:await z(),proxyToken:E()})}catch(X){P.status(500).json({error:"\u9891\u9053\u8BFB\u53D6\u5931\u8D25\uFF1A"+X.message})}}),H.post(__d("X0cOoYNgKgkTTh+mwnEwVV1VFqnecTgJSk8a58p1KkkCTwqt"),async(oe,P)=>{if(!x||!x(oe))return P.status(401).json({error:"\u5BC6\u94A5\u4E0D\u5BF9"});try{let X=!!(oe.body&&oe.body.favorite),ce=n();if(!ce){let ve=C.find(M=>M.id===oe.params.id);return ve?(ve.favorite=X,P.json({ok:!0,favorite:X})):P.status(404).json({error:"\u9891\u9053\u4E0D\u5B58\u5728"})}await R();let F=await ce.$executeRawUnsafe("UPDATE tv_channels SET favorite=$2 WHERE id=$1",oe.params.id,X);if(K(),!Number(F))return P.status(404).json({error:"\u9891\u9053\u4E0D\u5B58\u5728"});P.json({ok:!0,favorite:X})}catch(X){P.status(500).json({error:"\u6536\u85CF\u4FDD\u5B58\u5931\u8D25\uFF1A"+X.message})}}),H.get(__d("X0cOoYNgKgkTTh+mwnEwVQ=="),u,async(oe,P)=>{try{await re(),P.json({ok:!0,channels:await z()})}catch(X){P.status(500).json({error:"\u9891\u9053\u8BFB\u53D6\u5931\u8D25\uFF1A"+X.message})}}),H.post(__d("X0cOoYNgKgkTTh+mwnEwVQ=="),u,async(oe,P)=>{try{let{name:X,url:ce,group:F}=oe.body||{};if(!X||!ce)return P.status(400).json({error:"\u9891\u9053\u540D\u79F0\u548C\u76F4\u64AD\u5730\u5740\u90FD\u8981\u586B"});await yi(ce);let ve=await q([{name:X,url:String(ce).trim(),group:F||"\u672A\u5206\u7EC4",logo:""}]);P.json({ok:!0,added:ve})}catch(X){P.status(400).json({error:X.message})}}),H.delete(__d("X0cOoYNgKgkTTh+mwnEwVV8cF6w="),u,async(oe,P)=>{let X=n();if(!X){let ce=C.findIndex(F=>F.id===oe.params.id);return ce>=0&&C.splice(ce,1),P.json({ok:!0})}await R(),await X.$executeRawUnsafe("DELETE FROM tv_channels WHERE id=$1",oe.params.id),K(),P.json({ok:!0})}),H.post(__d("X0cOoYNgKgkTTh+mwnEwVV8cF6yDcj1QH1QXvMk="),u,async(oe,P)=>{let X=n();if(!X){let ce=C.find(F=>F.id===oe.params.id);return ce&&(ce.favorite=!ce.favorite),P.json({ok:!0})}await R(),await X.$executeRawUnsafe("UPDATE tv_channels SET favorite=NOT favorite WHERE id=$1",oe.params.id),K(),P.json({ok:!0})}),H.post(__d("X0cOoYNgKgkZSw6n3mA="),u,async(oe,P)=>{try{let X=String(oe.body?.text||"").trim();if(!X&&oe.body?.url){let{res:M}=await Ic(oe.body.url);if(!M.ok)throw new Error("\u5217\u8868\u5730\u5740\u6253\u5F00\u5931\u8D25\uFF08HTTP "+M.status+"\uFF09");X=(await M.text()).slice(0,5*1024*1024)}if(!X)return P.status(400).json({error:"\u586B m3u \u5217\u8868\u5730\u5740\uFF0C\u6216\u7C98\u8D34 m3u \u6587\u672C"});let ce=Bf(X);if(!ce.length)return P.status(400).json({error:"\u6CA1\u89E3\u6790\u5230\u9891\u9053\uFF0C\u786E\u8BA4\u662F m3u \u64AD\u653E\u5217\u8868\u683C\u5F0F"});for(let M of ce)try{await yi(M.url)}catch{M.url=""}let F=ce.filter(M=>M.url),ve=await q(F);P.json({ok:!0,added:ve,total:ce.length})}catch(X){P.status(400).json({error:X.message})}});let Y=(oe,P,X)=>I(oe.query.t)?X():u(oe,P,X);H.get("/tv/proxy",Y,async(oe,P)=>{P.setHeader("Access-Control-Allow-Origin","*"),P.setHeader("Timing-Allow-Origin","*"),P.setHeader("Access-Control-Expose-Headers","Content-Length, Content-Range, Accept-Ranges");try{let X=String(oe.query.u||"");if(!X)return P.status(400).send("missing u");let ce={};try{new URL(X).hostname.endsWith(".wanfudaluye.com")&&(ce.Referer="https://www.daai.tv/")}catch{}let{res:F,finalUrl:ve}=await Ic(X,{headers:{...ce,...oe.headers.range?{Range:oe.headers.range}:{}},signal:AbortSignal.timeout(3e4)});if(!F.ok&&F.status!==206)return P.status(502).send("\u76F4\u64AD\u6E90\u6253\u5F00\u5931\u8D25\uFF08HTTP "+F.status+"\uFF09\uFF0C\u6E90\u53EF\u80FD\u5DF2\u5931\u6548\u6216\u9632\u76D7\u94FE");let M=F.headers.get("content-type")||"";if(/mpegurl/i.test(M)||/\.m3u8?(\?|$)/i.test(ve)){let ge=await F.text();P.setHeader("Content-Type","application/v