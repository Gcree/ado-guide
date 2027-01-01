// 獨立靜態頁共用互動腳本（tour/、guide/、venue/ 列表頁），由 scripts/build.mjs 與 micro.js、preview.js、nav.js、shell.js 合併壓縮輸出為 page-ui.js
(function(){
  var MI=window.ADO_MICRO;
  var SH=window.ADO_SHELL;
  var shellMenus=SH.initMenus();
  SH.initLampOs();
  SH.initTheme({onPick:function(apply){apply();shellMenus.closeAll();}});
  var bar=document.getElementById("bar");
  function syncBar(){if(bar)bar.classList.toggle("is-stuck",scrollY>4);}
  addEventListener("scroll",syncBar,{passive:true});syncBar();
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  // 電腦上的平滑捲動（js/micro.js 的 smooth；同一頁的錨點連結也會滑過去）
  var ss=MI&&MI.smooth?MI.smooth():null;
  // 預熱書架：跟首頁「推薦練習」一樣，進度條跟著捲動走，箭頭一次捲 80%，到底就停用；放得下就不顯示
  document.querySelectorAll("[data-shelf]").forEach(function(shelf){
    var nav=shelf.nextElementSibling,thumb=nav.querySelector(".shelf-thumb"),track=nav.querySelector(".shelf-track");
    var prev=nav.querySelector('[data-dir="-1"]'),next=nav.querySelector('[data-dir="1"]'),btns=nav.querySelector(".shelf-btns"),tick=0;
    function measure(){
      tick=0;if(!shelf.clientWidth)return;
      var max=shelf.scrollWidth-shelf.clientWidth,frac=Math.min(1,shelf.clientWidth/shelf.scrollWidth),pos=max>0?shelf.scrollLeft/max:0,still=max<=1;
      track.hidden=still;btns.hidden=still;nav.classList.toggle("is-static",still);
      thumb.style.width=frac*100+"%";thumb.style.left=pos*(1-frac)*100+"%";
      var had=document.activeElement;prev.disabled=pos<=.01;next.disabled=pos>=.99;
      if(had===prev&&prev.disabled)next.focus();else if(had===next&&next.disabled)prev.focus();
    }
    shelf.addEventListener("scroll",function(){if(!tick)tick=requestAnimationFrame(measure);},{passive:true});
    if(window.ResizeObserver)new ResizeObserver(function(){measure();}).observe(shelf);
    [prev,next].forEach(function(b){b.addEventListener("click",function(){shelf.scrollBy({left:+b.getAttribute("data-dir")*shelf.clientWidth*.8,behavior:reduce?"auto":"smooth"});});});
    measure();
  });
  // ── 巡演頁（tour/<id>/）──
  var tourPage=document.querySelector(".tour-page");
  function jstDay(ms){return Math.floor((ms+9*3600e3)/864e5);}
  function put(el,t){if(el&&el.textContent!==t)el.textContent=t;}
  var ENDED=4*3600e3,TD=null,tdEl=document.getElementById("tourCountData");
  if(tdEl){try{TD=JSON.parse(tdEl.textContent);}catch(e){}}
  // 主視覺滿版：往上拉到頁面最頂端、頂欄蓋在上面（跟首頁、歌曲練習頁一樣量 --hero-pull、--bar-h；--sbw 是捲軸寬，吊繩那排也用）
  var heroSec=document.querySelector(".tour-hero, .stage-hero, .guide-hero");
  function heroFit(){
    var root=document.documentElement;
    root.style.setProperty("--sbw",Math.max(0,innerWidth-root.clientWidth)+"px");
    if(!heroSec)return;
    heroSec.style.setProperty("--hero-pull","0px");
    heroSec.style.setProperty("--hero-pull",Math.round(heroSec.getBoundingClientRect().top+scrollY)+"px");
    if(bar)heroSec.style.setProperty("--bar-h",Math.round(bar.offsetHeight)+"px");
  }
  heroFit();addEventListener("resize",heroFit);
  // 主視覺往下捲：巡演頁與新手須知的暗舞台慢慢內縮成圓角卡（--hp 0→1）；3D 場館列表頁維持全幅不縮
  var hpBand=document.querySelector(".tour-hero-band, .stage-band:not(.venue-band)");
  if(hpBand&&!reduce){
    var hpTick=0;
    function hpSync(){
      hpTick=0;
      var p=Math.max(0,Math.min(1,scrollY/Math.max(1,Math.min(hpBand.offsetHeight,innerHeight)*.5)));
      p=1-(1-p)*(1-p);
      hpBand.style.setProperty("--hp",p.toFixed(4));
    }
    addEventListener("scroll",function(){if(!hpTick)hpTick=requestAnimationFrame(hpSync);},{passive:true});
    hpSync();
  }
  // 本頁導覽：電腦黏在頂欄下、捲過主視覺後變毛玻璃；手機捲過主視覺才從底部浮上來。捲到哪一段，底下那塊膠囊就滑過去，細線是整頁讀到哪
  var local=document.getElementById("tourLocal");
  if(local){
    var chipBox=local.querySelector(".tl-chips"),ind=local.querySelector(".tl-ind"),bar2=local.querySelector(".tl-progress i"),heroEl=document.querySelector(".tour-hero-band, .guide-hero");
    var chips=[].slice.call(local.querySelectorAll(".tl-chip")).map(function(a){return{a:a,el:document.getElementById(a.getAttribute("data-sec"))};}).filter(function(x){return x.el;});
    var curChip=null,tick3=0,indReady=false;
    // 頂欄實際多高，本頁導覽就黏在那下面（段落捲到的位置也跟著扣）
    function barH(){if(bar)document.body.style.setProperty("--tour-bar",bar.offsetHeight+"px");}
    barH();
    function upd(){
      tick3=0;
      var ih=innerHeight,sy=scrollY,line=ih*.35,act=null;
      for(var i=0;i<chips.length;i++)if(chips[i].el.getBoundingClientRect().top<=line)act=chips[i];
      var hb=heroEl?heroEl.getBoundingClientRect().bottom:0;
      var cs=getComputedStyle(local);
      var isStuck=cs.position==="sticky"&&local.getBoundingClientRect().top<=parseFloat(cs.top)+1;
      var max=document.documentElement.scrollHeight-ih;
      var chipChanged=act!==curChip,indLeft=0,indWidth=0,scrollLeftTarget=-1;
      if(chipChanged&&act){
        indLeft=act.a.offsetLeft;indWidth=act.a.offsetWidth;
        var cbW=chipBox.clientWidth;
        if(chipBox.scrollWidth>cbW)scrollLeftTarget=Math.max(0,indLeft-cbW/2+indWidth/2);
      }
      if(chipChanged){
        curChip=act;
        chips.forEach(function(c){var on=c===act;c.a.classList.toggle("is-active",on);if(on)c.a.setAttribute("aria-current","location");else c.a.removeAttribute("aria-current");});
        if(!act){ind.style.opacity="0";}
        else{
          ind.style.opacity="";
          ind.style.setProperty("--x",indLeft+"px");ind.style.setProperty("--w",indWidth+"px");
          if(!indReady){indReady=true;requestAnimationFrame(function(){ind.classList.add("is-ready");});}
        }
        // 手機上一排放不下：把亮起來的那顆捲到看得到（只捲這一排，不動整頁）
        if(scrollLeftTarget>=0)chipBox.scrollTo({left:scrollLeftTarget,behavior:reduce?"auto":"smooth"});
      }
      local.classList.toggle("is-shown",hb<80);
      local.classList.toggle("is-stuck",isStuck);
      if(bar2)bar2.style.transform="scaleX("+(max>0?Math.min(1,sy/max):0).toFixed(4)+")";
    }
    addEventListener("scroll",function(){if(!tick3)tick3=requestAnimationFrame(upd);},{passive:true});
    addEventListener("resize",function(){barH();curChip=undefined;upd();});
    chips.forEach(function(c){c.a.addEventListener("click",function(e){
      e.preventDefault();if(ss)ss.toEl(c.el);else c.el.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
      history.replaceState(null,"",location.pathname+location.search+"#"+c.el.id);
    });});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){curChip=undefined;upd();});
    upd();
  }
  // 主視覺：滑鼠移動時一圈柔光跟著走；捲出畫面就把聚光燈、光點停掉
  var bandEl=document.querySelector(".tour-hero-band");
  if(bandEl){
    if(!reduce&&matchMedia("(hover: hover)").matches)bandEl.addEventListener("pointermove",function(e){
      var r=bandEl.getBoundingClientRect();
      bandEl.style.setProperty("--mx",(e.clientX-r.left)+"px");bandEl.style.setProperty("--my",(e.clientY-r.top)+"px");
    });
  }
  // 翻滾轉環：一圈 MV 封面自己慢慢轉。左右拖是轉圈、上下拖（滑鼠）是整圈翻滾；放手後照甩的速度繼續轉，再慢慢回到原本的角度和速度。
  // 點一張（沒拖動）進那首歌。往下捲時整圈往後仰。減少動態時不自己轉、放手就停
  var tb=document.getElementById("tourTumble");
  if(tb&&bandEl){
    var ring=tb.querySelector(".tb-ring"),tbCur=tb.querySelector(".tb-cursor");
    var VIEW=parseFloat(getComputedStyle(tb).getPropertyValue("--view"));if(isNaN(VIEW))VIEW=-13;
    var IDLE=reduce?0:-5,ry=reduce?-14:0,rx=0,vy=IDLE,vx=0,tbDrag=null,tbMoved=0,tbSup=false,tbLast=0,tbRaf=0,tbOn=true,syP=0,tiltT=0,tiltP=0;
    tb.classList.add("is-live");
    function tbApply(){ring.style.transform="translateZ(calc(var(--R) * -.5)) rotateX("+(VIEW+rx-syP*26+tiltP*5).toFixed(2)+"deg) rotateY("+ry.toFixed(2)+"deg)";}
    function tbStep(t){
      tbRaf=0;
      var dt=tbLast?Math.min(.05,(t-tbLast)/1000):.016;tbLast=t;
      if(!tbDrag){
        vy+=(IDLE-vy)*(1-Math.exp(-dt*1.1));
        ry+=vy*dt;if(Math.abs(ry)>7200)ry%=360;
        var goal=Math.round(rx/360)*360;
        vx+=(-(rx-goal)*16-vx*5)*dt;rx+=vx*dt;
        if(Math.abs(rx-goal)<.05&&Math.abs(vx)<.6){rx=0;vx=0;}
      }
      tiltP+=(tiltT-tiltP)*(1-Math.exp(-dt*4));
      tbApply();
      var idle=!tbDrag&&rx===0&&Math.abs(vy-IDLE)<.01&&Math.abs(tiltT-tiltP)<.002;
      if(tbOn&&!document.hidden&&!(reduce&&idle))tbRaf=requestAnimationFrame(tbStep);else tbLast=0;
    }
    function tbKick(){if(!tbRaf&&tbOn&&!document.hidden)tbRaf=requestAnimationFrame(tbStep);}
    function tbSync(){var r=bandEl.getBoundingClientRect();syP=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height)));bandEl.classList.toggle("is-away",r.bottom<0);tbKick();}
    tb.addEventListener("pointerdown",function(e){
      tbSup=false;
      if(e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      tbDrag={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,mouse:e.pointerType==="mouse",a:e.target.closest("a.tb-card")};
      tbMoved=0;vy=0;vx=0;
      try{tb.setPointerCapture(e.pointerId);}catch(err){}
      tb.classList.add("is-drag");tbKick();
    });
    tb.addEventListener("pointermove",function(e){
      if(e.pointerType==="mouse"){
        var r=tb.getBoundingClientRect();
        tbCur.style.transform="translate3d("+Math.round(e.clientX-r.left)+"px,"+Math.round(e.clientY-r.top)+"px,0)";
        if(!reduce){tiltT=(e.clientY-r.top)/r.height-.5;tbKick();}
      }
      if(!tbDrag||e.pointerId!==tbDrag.id)return;
      var now=performance.now(),dx=e.clientX-tbDrag.x,dy=e.clientY-tbDrag.y,dt=Math.max(8,now-tbDrag.t)/1000,tumble=tbDrag.mouse&&!reduce;
      tbMoved+=Math.abs(dx)+Math.abs(dy);
      ry+=dx*.3;if(tumble)rx-=dy*.4;
      vy=vy*.5+dx*.3/dt*.5;vx=tumble?vx*.5-dy*.4/dt*.5:0;
      tbDrag.x=e.clientX;tbDrag.y=e.clientY;tbDrag.t=now;
      tbKick();
    });
    function tbUp(e){
      if(!tbDrag||e.pointerId!==tbDrag.id)return;
      var a=tbDrag.a,cancel=e.type==="pointercancel";
      if(performance.now()-tbDrag.t>90){vy=0;vx=0;}
      vy=Math.max(-900,Math.min(900,vy));vx=Math.max(-1400,Math.min(1400,vx));
      if(reduce||cancel){vy=cancel?IDLE:0;vx=0;}
      tbDrag=null;tb.classList.remove("is-drag");tbKick();
      tbSup=true;
      if(!cancel&&tbMoved<6&&a)location.assign(a.href);
    }
    tb.addEventListener("pointerup",tbUp);tb.addEventListener("pointercancel",tbUp);
    tb.addEventListener("click",function(e){if(tbSup){e.preventDefault();tbSup=false;}});
    tb.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")tb.classList.add("is-hover");});
    tb.addEventListener("pointerleave",function(){tb.classList.remove("is-hover");tiltT=0;tbKick();});
    tb.addEventListener("dragstart",function(e){e.preventDefault();});
    if(window.IntersectionObserver)new IntersectionObserver(function(es){tbOn=es[es.length-1].isIntersecting;tbKick();}).observe(bandEl);
    document.addEventListener("visibilitychange",tbKick);
    var tbTick=0;
    addEventListener("scroll",function(){if(!tbTick)tbTick=requestAnimationFrame(function(){tbTick=0;tbSync();});},{passive:true});
    tbSync();
  }
  // 開演倒數：挑最近、還沒結束的那場（開演後 4 小時內算正在開演），天、時、分、秒一格一格往上翻；全部演完就不顯示
  var cd=document.getElementById("tourCount");
  if(cd&&TD&&TD.shows&&TD.shows.length){
    var cdShows=TD.shows.map(function(s){return{s:s,at:Date.parse(s.at)};}).sort(function(a,b){return a.at-b.at;});
    var cdLead=document.getElementById("tourCountLead"),cdName=document.getElementById("tourCountName"),cdMeta=document.getElementById("tourCountMeta"),cdClock=document.getElementById("tourCountClock"),cdLive=document.getElementById("tourCountLive"),cdBar=document.getElementById("tourCountBar"),cdFill=document.getElementById("tourCountFill");
    var odos={};[].forEach.call(cd.querySelectorAll(".tc-odo"),function(el){odos[el.getAttribute("data-u")]=el;});
    var LEAD=100*864e5,cdFirst=true,spinning=false,cdTimer=0;
    // 一格數字：變了的那一位，舊數字往上滑走、新數字從下面上來
    function odo(el,str,force){
      var old=el._v;if(old===str&&!force)return;el._v=str;
      if(reduce||!old||old.length!==str.length){el.innerHTML=str.split("").map(function(c){return'<span class="od"><span class="od-c">'+c+'</span></span>';}).join("");return;}
      for(var i=0;i<str.length;i++){
        if(old.charAt(i)===str.charAt(i))continue;
        var cell=el.children[i];
        cell.innerHTML='<span class="od-c">'+old.charAt(i)+'</span><span class="od-c">'+str.charAt(i)+'</span>';
        cell.classList.remove("is-roll");void cell.offsetWidth;cell.classList.add("is-roll");
      }
    }
    function pad(n){return n<10?"0"+n:String(n);}
    function cdRender(){
      var now=Date.now(),x=null,T=TD.t;
      for(var i=0;i<cdShows.length;i++)if(now<cdShows[i].at+ENDED){x=cdShows[i];break;}
      if(!x){cd.hidden=true;clearInterval(cdTimer);return;}
      var live=now>=x.at,dd=jstDay(x.at)-jstDay(now),state=live?"live":dd<=0?"today":"days";
      put(cdLead,live?T.live:x===cdShows[0]?T.first:T.next);put(cdName,x.s.name);put(cdMeta,x.s.meta);
      cdClock.hidden=live;cdLive.hidden=!live;
      if(!live&&!spinning){
        var left=Math.max(0,x.at-now),d=Math.floor(left/864e5),h=Math.floor(left/36e5)%24,m=Math.floor(left/6e4)%60,s=Math.floor(left/1e3)%60;
        odo(odos.d,String(d).length<2?pad(d):String(d));odo(odos.h,pad(h));odo(odos.m,pad(m));odo(odos.s,pad(s));
        cdClock.setAttribute("aria-label",T.sr.replace("{0}",x.s.name).replace("{1}",d).replace("{2}",h).replace("{3}",m));
      }
      cd.className="tour-count is-"+state;cd.hidden=false;
      var xi=cdShows.indexOf(x),from=xi>0?cdShows[xi-1].at:x.at-LEAD,pct=Math.min(1,Math.max(0,(now-from)/(x.at-from)));
      if(cdFirst){void cdFill.offsetWidth;cdFirst=false;}
      cdFill.style.transform="scaleX("+pct.toFixed(4)+")";cdBar.setAttribute("aria-valuenow",String(Math.round(pct*100)));
    }
    // 第一次出現像拉霸一樣亂轉幾下再停在正確的數字
    cdRender();
    if(!reduce&&!cdClock.hidden){
      spinning=true;var spins=0;
      var spin=setInterval(function(){
        spins++;
        Object.keys(odos).forEach(function(u){var el=odos[u],len=(el._v||"00").length,r="";for(var i=0;i<len;i++)r+=Math.floor(Math.random()*10);odo(el,r);});
        if(spins>=7){clearInterval(spin);spinning=false;cdRender();}
      },90);
    }
    function cdStart(){clearInterval(cdTimer);cdTimer=setInterval(cdRender,1000);}
    // 分頁放到背景就停，回來再接著跑；從別頁按上一頁回來也重算
    document.addEventListener("visibilitychange",function(){if(document.hidden)clearInterval(cdTimer);else{cdRender();cdStart();}});
    addEventListener("pageshow",function(e){if(e.persisted)cdRender();});
    cdStart();
  }
  // 各場狀態：已結束的褪色，下一場（或今天、開演中）外框亮起來、標一顆膠囊
  var showStart=-1;
  if(TD&&TD.t&&TD.t.chip){
    var now0=Date.now(),nextDone=false;
    [].forEach.call(document.querySelectorAll(".ly-item[data-at]"),function(el,i){
      var at=Date.parse(el.getAttribute("data-at")),chip=el.querySelector("[data-chip]"),st="";
      if(now0>=at+ENDED)st="past";else if(now0>=at)st="live";else if(!nextDone){nextDone=true;st=jstDay(at)===jstDay(now0)?"today":"next";}
      if(st==="live")nextDone=true;
      if(st!=="past"&&showStart<0)showStart=i;
      if(st){el.classList.add("is-"+st);if(chip){chip.textContent=TD.t.chip[st];chip.hidden=false;}}
    });
  }
  // 吊繩通行證：照日期由左到右排（已結束的在左、還沒演的在右，不繞圈），卡片沿著下垂的繩子排，一次滑一張；換張時像鐘擺一樣晃、繩子跟著彈一下；滑鼠劃過也會被推得晃一晃。
  // 點旁邊那張就滑過來，點正中間那張（或右下角的鈕）翻面。可以拖、甩；鍵盤左右鍵換張、Esc 翻回來。減少動態時不晃、直接跳
  var ly=document.getElementById("tourLanyard");
  if(ly){
    var lyTrack=ly.querySelector(".ly-track"),lyItems=[].slice.call(ly.querySelectorAll(".ly-item")),LN=lyItems.length;
    var lyPasses=lyItems.map(function(li){return li.querySelector(".tour-pass");}),lyDots=[].slice.call(ly.querySelectorAll(".ly-dot"));
    var lyPath=ly.querySelector(".ly-wire path"),lyPrev=ly.querySelector(".ly-prev"),lyNext=ly.querySelector(".ly-next");
    var LW=0,LSP=0,LPW=0,LCOL=0,LTOP=20,LSAG=40,lyRaf=0,lyLast=0,lyOn=false,lyDrag=null,lySup=false,lyCur=-1;
    var start=+ly.getAttribute("data-start")||0;
    if(showStart>=0)start=showStart;else if(TD&&lyItems.some(function(li){return li.classList.contains("is-past");}))start=LN-1;
    lyItems.forEach(function(li,i){if(location.hash&&"#"+li.id===location.hash)start=i;});
    var lpos=start,ltarget=start,lvel=0,cam=0,camV=0,ent=0,entV=0,sag=0,sagV=0;
    var swing=lyItems.map(function(li,i){return{a:0,v:0,k:1+.12*Math.sin(i*1.9)};});
    ly.classList.add("is-live");
    lyPasses.forEach(function(p){var b=p.querySelector(".ps-back");if(b)b.inert=true;});
    function lyActive(){return Math.max(0,Math.min(LN-1,Math.round(ltarget)));}
    function lyMeasure(){
      var cs=getComputedStyle(ly);
      LW=lyTrack.clientWidth;LPW=lyItems[0].offsetWidth;LSP=LPW*(LW<600?1:1.04);
      LCOL=ly.parentNode.getBoundingClientRect().left-lyTrack.getBoundingClientRect().left;
      LTOP=parseFloat(cs.getPropertyValue("--ly-top"))||20;LSAG=parseFloat(cs.getPropertyValue("--ly-sag"))||40;
    }
    // 鏡頭（整排捲到哪）：跟著目前那張走，但頭尾不留空——第一張最多貼齊內容欄左緣、最後一張貼齊右緣；放得下全部就整排置中
    function camOf(p){var a=(LW/2-LPW/2-LCOL)/LSP,b=LN-1-a;return b<a?(LN-1)/2:Math.max(a,Math.min(b,p));}
    function wireY(x){var u=(x-LW/2)/(LW/2);return LTOP+(LSAG+sag)*(1-u*u);}
    function lyLayout(){
      var h=LSAG+sag;
      lyPath.setAttribute("d","M0 "+LTOP.toFixed(1)+"Q"+(LW/2).toFixed(1)+" "+(LTOP+2*h).toFixed(1)+" "+LW.toFixed(1)+" "+LTOP.toFixed(1));
      lyItems.forEach(function(li,i){
        var x=LW/2+(i-cam)*LSP,ad=Math.abs(i-lpos),s=1-Math.min(1,ad)*.14,a=swing[i].a;
        li.style.transform="translate3d("+x.toFixed(1)+"px,"+wireY(x).toFixed(1)+"px,0) rotate("+a.toFixed(2)+"deg) scale("+s.toFixed(3)+")";
        li.style.zIndex=String(100-Math.round(ad*10));
        li.style.setProperty("--tilt",(a/6).toFixed(3));
      });
      var act=lyActive();
      if(act!==lyCur){
        lyCur=act;
        lyDots.forEach(function(d,i){var on=i===act;d.classList.toggle("is-on",on);if(on)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current");});
        lyPrev.disabled=act<=0;lyNext.disabled=act>=LN-1;
      }
    }
    function lyStep(t){
      lyRaf=0;
      var dt=lyLast?Math.min(.05,(t-lyLast)/1000):.016;lyLast=t;
      if(!lyDrag){
        if(reduce){lpos=ltarget;lvel=0;}
        else{lvel+=((ltarget-lpos)*70-lvel*15)*dt;lpos+=lvel*dt;}
      }
      if(reduce)ent=0;else{entV+=(-ent*40-entV*12.6)*dt;ent+=entV*dt;}
      var nc=camOf(lpos)+ent,nv=(nc-cam)/dt,acc=(nv-camV)/dt;cam=nc;camV=nv;
      var busy=Math.abs(ltarget-lpos)>.0005||Math.abs(lvel)>.002||Math.abs(ent)>.0005||Math.abs(entV)>.002||lyDrag;
      if(!reduce){
        swing.forEach(function(w){w.v+=(-w.a*42*w.k-w.v*2.6-acc*LSP*.012)*dt;w.a+=w.v*dt;w.a=Math.max(-24,Math.min(24,w.a));if(Math.abs(w.a)>.02||Math.abs(w.v)>.05)busy=true;});
        sagV+=(-sag*60-sagV*5+Math.abs(acc)*LSP*.004)*dt;sag+=sagV*dt;sag=Math.max(-12,Math.min(26,sag));
        if(Math.abs(sag)>.05||Math.abs(sagV)>.1)busy=true;
      }
      if(!busy){lpos=ltarget;lvel=0;ent=0;entV=0;camV=0;}
      lyLayout();
      if(busy&&lyOn&&!document.hidden)lyRaf=requestAnimationFrame(lyStep);else lyLast=0;
    }
    function lyKick(){if(!lyRaf)lyRaf=requestAnimationFrame(lyStep);}
    function lyFlip(i,on){
      lyPasses.forEach(function(p,j){
        var o=j===i&&on,was=p.classList.contains("is-flipped");
        if(o===was)return;
        var f=p.querySelector(".ps-front"),b=p.querySelector(".ps-back"),had=p.contains(document.activeElement);
        p.classList.toggle("is-flipped",o);f.inert=o;b.inert=!o;
        var fb=f.querySelector(".ps-flip");if(fb)fb.setAttribute("aria-expanded",String(o));
        if(had){var tgt=o?b.querySelector(".ps-unflip"):fb;if(tgt)tgt.focus({preventScroll:true});}
      });
    }
    function lyGo(i){
      var was=lyActive();ltarget=Math.max(0,Math.min(LN-1,i));
      if(!reduce&&lyActive()!==was)swing[lyActive()].v+=lyActive()>was?-70:70;
      lyFlip(-1,false);lyKick();
    }
    lyPrev.addEventListener("click",function(){lyGo(lyActive()-1);});
    lyNext.addEventListener("click",function(){lyGo(lyActive()+1);});
    lyDots.forEach(function(d,i){d.addEventListener("click",function(){lyGo(i);});});
    ly.addEventListener("keydown",function(e){
      if(e.key==="ArrowLeft"||e.key==="ArrowRight"){var n=lyActive()+(e.key==="ArrowLeft"?-1:1);if(n>=0&&n<LN){e.preventDefault();lyGo(n);}}
      else if(e.key==="Escape"){var p=lyPasses[lyActive()];if(p&&p.classList.contains("is-flipped")){e.preventDefault();lyFlip(lyActive(),false);}}
    });
    ly.addEventListener("focusin",function(e){var li=e.target.closest(".ly-item");if(li){var i=lyItems.indexOf(li);if(i!==lyActive())lyGo(i);}});
    lyTrack.addEventListener("pointerdown",function(e){
      lySup=false;
      if(e.button>0)return;
      lyDrag={x0:e.clientX,x:e.clientX,t:performance.now(),id:e.pointerId,p0:lpos,moved:false};lvel=0;
    });
    lyTrack.addEventListener("pointermove",function(e){
      if(e.pointerType==="mouse"&&!reduce&&!lyDrag){
        var li=e.target.closest(".ly-item");
        if(li&&e.movementX){var w=swing[lyItems.indexOf(li)];w.v-=Math.max(-40,Math.min(40,e.movementX*1.6));lyKick();}
      }
      if(!lyDrag||e.pointerId!==lyDrag.id)return;
      var now=performance.now(),dx=e.clientX-lyDrag.x0;
      if(!lyDrag.moved&&Math.abs(dx)>6){lyDrag.moved=true;ly.classList.add("is-drag");try{lyTrack.setPointerCapture(e.pointerId);}catch(err){}}
      if(!lyDrag.moved)return;
      var np=Math.max(-.35,Math.min(LN-.65,lyDrag.p0-dx/LSP));
      var dt=Math.max(8,now-lyDrag.t)/1000;lvel=lvel*.4+(np-lpos)/dt*.6;lpos=np;
      lyDrag.x=e.clientX;lyDrag.t=now;lyKick();
    });
    function lyUp(e){
      if(!lyDrag||e.pointerId!==lyDrag.id)return;
      var moved=lyDrag.moved;
      if(performance.now()-lyDrag.t>90)lvel=0;
      lyDrag=null;ly.classList.remove("is-drag");
      if(moved){
        lySup=true;
        ltarget=Math.max(0,Math.min(LN-1,Math.round(lpos+Math.max(-3,Math.min(3,lvel*.22)))));lyFlip(-1,false);lyKick();
      }
    }
    lyTrack.addEventListener("pointerup",lyUp);lyTrack.addEventListener("pointercancel",lyUp);
    lyTrack.addEventListener("click",function(e){
      if(lySup){lySup=false;e.preventDefault();e.stopPropagation();return;}
      var li=e.target.closest(".ly-item");if(!li)return;
      var i=lyItems.indexOf(li),p=lyPasses[i];
      if(e.target.closest(".ps-flip")){e.preventDefault();if(i!==lyActive())lyGo(i);lyFlip(i,!p.classList.contains("is-flipped"));return;}
      if(i!==lyActive()){e.preventDefault();lyGo(i);return;}
      if(e.target.closest("a,button,summary,input,label"))return;
      lyFlip(i,!p.classList.contains("is-flipped"));
    });
    lyTrack.addEventListener("dragstart",function(e){e.preventDefault();});
    // 卡片位置全由腳本排：網址 #場次 或焦點移到卡片裡時，瀏覽器會偷偷把這排橫向捲走，捲回來
    function lyUnscroll(){if(lyTrack.scrollLeft||lyTrack.scrollTop){lyTrack.scrollLeft=0;lyTrack.scrollTop=0;}}
    lyTrack.addEventListener("scroll",lyUnscroll);lyUnscroll();
    lyMeasure();cam=camOf(lpos);
    // 第一次捲到：整排從右邊滑進來停在下一場，一路晃過來（減少動態時直接排好）
    if(!reduce&&window.IntersectionObserver){ent=-1.8;cam=camOf(lpos)+ent;}
    lyLayout();
    if(window.IntersectionObserver){
      new IntersectionObserver(function(es){lyOn=es[es.length-1].isIntersecting;if(lyOn){lyLast=0;lyKick();}},{rootMargin:"0px 0px -12% 0px"}).observe(ly);
    }else{lyOn=true;}
    if(window.ResizeObserver)new ResizeObserver(function(){lyMeasure();if(!lyRaf){cam=camOf(lpos);lyLayout();}}).observe(lyTrack);
    document.addEventListener("visibilitychange",function(){if(!document.hidden)lyKick();});
  }
  // 看歌單：通行證背面那顆按下去，整張卡從繩子上飛到畫面中間放大、變成曲目卡（FLIP：先縮到通行證的位置、下一格再放開）；
  // 關掉（×、Esc、點外面）時飛回原本那條吊帶上。已公開的實際歌單（kind==="real"）開啟時先模糊遮蔽並上暴雷提醒，按按鈕才解開。曲目點了在新分頁開，不打斷看卡片。減少動態時直接淡入淡出
  var sdDlg=document.getElementById("tourSetDlg");
  if(sdDlg&&sdDlg.showModal){
    var sdCard=sdDlg.querySelector(".tsd-card"),sdBody=document.getElementById("tourSetBody"),sdVeil=document.getElementById("tourSetVeil"),sdFoot=document.getElementById("tourSetFoot"),sdPlay=document.getElementById("tourSetPlay"),sdRevealBtn=document.getElementById("tourSetReveal"),sdKeepBtn=document.getElementById("tourSetKeep"),sdPlayHref="",sdItem=null,sdBtn=null,sdBusy=false,sdT=0;
    function sdRect(el){var r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};}
    function sdFrom(r){var to=sdRect(sdCard);return"translate("+(r.x-to.x).toFixed(1)+"px,"+(r.y-to.y).toFixed(1)+"px) scale("+(r.w/to.w).toFixed(4)+","+(r.h/to.h).toFixed(4)+")";}
    function sdLock(locked){
      sdDlg.classList.toggle("is-spoiler",locked);
      sdBody.inert=locked;
      if(sdFoot)sdFoot.inert=locked;
      if(sdVeil)sdVeil.inert=!locked;
    }
    function sdOpen(btn){
      var tpl=document.getElementById(btn.getAttribute("data-set"));if(!tpl||sdBusy)return;
      var kind=btn.getAttribute("data-kind"),isReal=kind==="real",play=btn.getAttribute("data-play")||"",note=document.getElementById("tourSetNote");
      put(document.getElementById("tourSetKind"),sdDlg.getAttribute(isReal?"data-real":"data-pred"));
      put(document.getElementById("tourSetNo"),btn.getAttribute("data-no"));
      put(document.getElementById("tourSetH"),btn.getAttribute("data-title"));
      put(document.getElementById("tourSetMeta"),btn.getAttribute("data-meta"));
      var noteTxt=sdDlg.getAttribute(isReal?"data-real-note":kind==="pend"?"data-later-note":"data-pred-note")||"";
      note.hidden=!noteTxt;if(noteTxt)put(note,noteTxt);
      var m=/list=([^?]*)/.exec(play);sdPlayHref=m?play:"";sdPlay.hidden=!m;
      if(m){
        put(document.getElementById("tourSetCount"),String(m[1].split(",").length));
        if(isReal)sdPlay.removeAttribute("href");else sdPlay.href=sdPlayHref;
      }else{sdPlay.removeAttribute("href");}
      sdBody.textContent="";sdBody.appendChild(tpl.content.cloneNode(true));sdBody.scrollTop=0;
      if(sdVeil)sdVeil.hidden=!isReal;
      sdLock(isReal);
      sdItem=btn.closest(".ly-item");sdBtn=btn;
      var pass=sdItem&&sdItem.querySelector(".tour-pass"),from=pass?sdRect(pass):null;
      sdDlg.classList.remove("is-closing","is-open");
      sdDlg.showModal();
      if(reduce||!from){sdDlg.classList.add("is-open");return;}
      sdCard.style.transition="none";sdCard.style.transform=sdFrom(from);
      sdDlg.classList.add("is-from");sdItem.classList.add("is-lifted");
      void sdCard.offsetWidth;
      sdCard.style.transition="";sdCard.style.transform="";
      sdDlg.classList.remove("is-from");sdDlg.classList.add("is-open");
    }
    function sdReveal(){
      if(!sdDlg.classList.contains("is-spoiler"))return;
      sdLock(false);
      if(sdPlayHref)sdPlay.href=sdPlayHref;
      var next=sdBody.querySelector("a,button")||document.getElementById("tourSetClose");
      if(next)next.focus({preventScroll:true});
    }
    function sdDone(){
      clearTimeout(sdT);sdBusy=false;
      if(sdDlg.open)sdDlg.close();
      sdLock(false);if(sdVeil)sdVeil.hidden=true;sdPlayHref="";
      sdDlg.classList.remove("is-open","is-closing","is-from");sdCard.style.transform="";
      if(sdItem)sdItem.classList.remove("is-lifted");
      if(sdBtn&&document.activeElement!==sdBtn)sdBtn.focus({preventScroll:true});
      sdItem=null;
    }
    function sdClose(){
      if(!sdDlg.open||sdBusy)return;
      var pass=sdItem&&sdItem.querySelector(".tour-pass");
      if(reduce||!pass){sdDone();return;}
      sdBusy=true;
      sdDlg.classList.remove("is-open");sdDlg.classList.add("is-closing");
      sdCard.style.transform=sdFrom(sdRect(pass));
      sdT=setTimeout(sdDone,520);
    }
    document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".ps-setbtn");if(b){e.preventDefault();sdOpen(b);}});
    document.getElementById("tourSetClose").addEventListener("click",sdClose);
    if(sdRevealBtn)sdRevealBtn.addEventListener("click",sdReveal);
    if(sdKeepBtn)sdKeepBtn.addEventListener("click",sdClose);
    sdDlg.addEventListener("cancel",function(e){e.preventDefault();sdClose();});
    sdDlg.addEventListener("click",function(e){if(e.target===sdDlg)sdClose();});
  }
  // 預熱セトリ：捲到哪一首（畫面中線落在哪一行）那首就亮起來，上面唱過的半亮；滑鼠指到某行（或鍵盤停在某行）就改成那一行。
  // 底下的小膠囊寫這首舉什麼手燈色、第幾首；電腦上滑鼠指到歌名時，MV 封面跟著游標浮出來（彈簧追過去、往哪邊移就往哪邊歪）
  var wu=document.getElementById("tourWarm");
  if(wu){
    var wuRows=[].slice.call(wu.querySelectorAll(".wu-row")),wuLis=wuRows.map(function(a){return a.parentNode;}),wuN=wuRows.length,wuMain=wuRows.filter(function(a){return +a.getAttribute("data-n")>0;}).length;
    var wuHudDots=wu.querySelector(".wu-hud-dots"),wuHudPen=wu.querySelector(".wu-hud-pen"),wuHudN=wu.querySelector(".wu-hud-n");
    var wuPeek=wu.querySelector(".wu-peek"),wuPeekImg=wuPeek.querySelector("img"),wuPeekB=wuPeek.querySelector("b");
    var wuTops=[],wuCur=-1,wuHover=-1,wuRaf=0,wuTick=0;
    var pk={x:0,y:0,tx:-999,ty:-999,r:0,on:false,w:0,h:0};
    function wpad(n){return (n<10?"0":"")+n;}
    function wuLab(a,num){var n=a.getAttribute("data-n");return +n>0?num:n;}
    wu.classList.add("is-live");
    function wuPeekStep(){
      if(!pk.on&&!wuPeek.classList.contains("is-show"))return false;
      var k=reduce?1:.2,v,px;
      pk.x+=(pk.tx-pk.x)*k;pk.y+=(pk.ty-pk.y)*k;v=pk.tx-pk.x;
      pk.r+=((reduce?0:Math.max(-12,Math.min(12,v*.12)))-pk.r)*.2;
      px=pk.x+24+pk.w>innerWidth-8?pk.x-24-pk.w:pk.x+24;
      wuPeek.style.transform="translate3d("+px.toFixed(1)+"px,"+(pk.y-pk.h*.5).toFixed(1)+"px,0) rotate("+pk.r.toFixed(2)+"deg)";
      return Math.abs(pk.tx-pk.x)+Math.abs(pk.ty-pk.y)+Math.abs(pk.r)>.3;
    }
    function wuLoop(){wuRaf=0;if(wuPeekStep()&&!document.hidden)wuRaf=requestAnimationFrame(wuLoop);}
    function wuKick(){if(!wuRaf)wuRaf=requestAnimationFrame(wuLoop);}
    function wuSet(i){
      if(i===wuCur||i<0)return;
      wuCur=i;
      var a=wuRows[i],cols=a.getAttribute("data-cols").split(",");
      wuLis.forEach(function(li,k){li.classList.toggle("is-on",k===i);li.classList.toggle("is-past",k<i);});
      wu.style.setProperty("--wc",cols[0]);
      wuHudDots.textContent="";
      cols.forEach(function(c){var d=document.createElement("i");d.style.setProperty("--c",c);wuHudDots.appendChild(d);});
      put(wuHudPen,a.getAttribute("data-glow"));
      put(wuHudN,wuLab(a,wpad(+a.getAttribute("data-n"))+" / "+wpad(wuMain)));
    }
    function wuMeasure(){var y=scrollY;wuTops=wuRows.map(function(a){var r=a.getBoundingClientRect();return r.top+y+r.height/2;});}
    function wuFromScroll(){var line=scrollY+innerHeight*.52,i=0,k;for(k=0;k<wuN;k++){if(wuTops[k]<=line)i=k;else break;}return i;}
    function wuShowPeek(a){
      var th=a.getAttribute("data-thumb");
      wuPeek.classList.toggle("is-ph",!th);
      if(th)wuPeekImg.src=th;
      put(wuPeekB,wuLab(a,"M"+wpad(+a.getAttribute("data-n"))));
      if(!pk.on){pk.x=pk.tx;pk.y=pk.ty;pk.r=0;}
      pk.on=true;pk.w=wuPeek.offsetWidth;pk.h=wuPeek.offsetHeight;
      wuPeek.classList.add("is-show");wuKick();
    }
    function wuHidePeek(){pk.on=false;wuPeek.classList.remove("is-show");}
    function wuHoverAt(a){
      var i=a?wuRows.indexOf(a):-1;
      if(i===wuHover)return;
      wuHover=i;
      if(i>=0){wuShowPeek(a);wuSet(i);}else{wuHidePeek();wuSet(wuFromScroll());}
    }
    var wuHud=wu.querySelector(".wu-hud");
    function wuScroll(){
      wuTick=0;
      var el,r=wu.getBoundingClientRect();
      // 小膠囊只在歌單佔住畫面時出現：還沒捲到、或已經捲過去（下一段進來了）就淡出
      wuHud.classList.toggle("is-off",r.top>innerHeight*.5||r.bottom<innerHeight*.9);
      if(wuHover>=0){el=document.elementFromPoint(pk.tx,pk.ty);el=el&&el.closest?el.closest(".wu-row"):null;wuHoverAt(el&&wu.contains(el)?el:null);if(wuHover>=0)return;}
      wuSet(wuFromScroll());
    }
    wu.addEventListener("pointermove",function(e){
      if(e.pointerType!=="mouse")return;
      pk.tx=e.clientX;pk.ty=e.clientY;
      wuHoverAt(e.target.closest?e.target.closest(".wu-row"):null);
      wuKick();
    });
    wu.addEventListener("pointerleave",function(){wuHoverAt(null);});
    wu.addEventListener("focusin",function(e){var a=e.target.closest&&e.target.closest(".wu-row");if(a)wuSet(wuRows.indexOf(a));});
    addEventListener("scroll",function(){if(!wuTick)wuTick=requestAnimationFrame(wuScroll);},{passive:true});
    function wuRefit(){wuMeasure();wuScroll();}
    addEventListener("resize",wuRefit);addEventListener("load",wuRefit);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(wuMeasure);
    wuMeasure();wuScroll();
  }
  // 大號碼：捲進畫面才由下往上填色（先加 .is-pre 收起來；沒有 JS 或減少動態時直接是填好的樣子）
  if(window.IntersectionObserver&&!reduce){
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io2.unobserve(e.target);}});},{rootMargin:"0px 0px -12% 0px"});
    [].forEach.call(document.querySelectorAll(".tour-tier-no"),function(el){el.classList.add("is-pre");io2.observe(el);});
  }
  // 練習進度：主站每練一首會記在這台裝置（practice-count），這裡數預熱歌單練過幾首，封面右上角打勾；每組練過的首數標在組名旁邊
  if(tourPage){
    var pc={};try{pc=JSON.parse(localStorage.getItem("practice-count")||"{}")||{};}catch(e){pc={};}
    var played=function(id){return Number(pc[id])>0;};
    [].forEach.call(document.querySelectorAll(".tour-page [data-song]"),function(li){if(played(li.getAttribute("data-song")))li.classList.add("is-played");});
    [].forEach.call(document.querySelectorAll(".tour-gprog[data-prog]"),function(el){
      var ids=el.getAttribute("data-prog").split(",").filter(Boolean),n=ids.filter(played).length;
      if(!n)return;
      el.textContent=el.getAttribute("data-tpl").replace("{0}",n).replace("{1}",ids.length);
      el.classList.toggle("is-done",n===ids.length);el.hidden=false;
    });
    var tp=document.getElementById("tourProg");
    if(tp){
      var all=tp.getAttribute("data-ids").split(",").filter(Boolean),n=all.filter(played).length,k=n===0?"data-t0":n===all.length?"data-tall":"data-tn";
      tp.querySelector(".tp-t").textContent=tp.getAttribute(k).replace("{0}",n).replace("{1}",all.length);
      tp.classList.toggle("is-done",n===all.length);tp.hidden=false;
      var fill=tp.querySelector(".tp-fill");void fill.getBoundingClientRect();
      requestAnimationFrame(function(){fill.style.strokeDashoffset=String(100-Math.round(n/all.length*100));});
    }
  }
  // 網址帶 #段落 進來：主視覺往上拉、吊繩那排變高之後，瀏覽器原本捲到的位置會偏掉，這裡重新對準（場次卡片對準整排的中間）
  if(tourPage&&location.hash.length>1){
    var hashEl=null;try{hashEl=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(e){}
    if(hashEl)requestAnimationFrame(function(){
      var lyH=hashEl.closest(".lanyard");
      if(lyH)lyH.scrollIntoView({block:"center"});else hashEl.scrollIntoView({block:"start"});
    });
  }
  // 出發檢查清單（guide/ 的門票）：委派給 ADO_SHELL.initGuideChecks
  SH.initGuideChecks(document,{onPop:MI?function(el,k){MI.pop(el,k);}:null});
  // 點巡演頁的單曲卡片進歌曲頁時，記下同一排書架／清單的曲目順序，讓上一首、下一首照這排走
  document.addEventListener("click",function(e){
    var a=e.target.closest("a[data-id],a[data-wish-id]");if(!a)return;
    var box=a.closest(".tour-shelf,.tour-wish,.tour-cover-tier,.tour-day-body");if(!box)return;
    var ids=[],seen={};
    box.querySelectorAll("a[data-id],a[data-wish-id]").forEach(function(el){
      var id=el.getAttribute("data-id")||el.getAttribute("data-wish-id");
      if(id&&!seen[id]){seen[id]=1;ids.push(id);}
    });
    try{if(ids.length)sessionStorage.setItem("nav-queue",JSON.stringify(ids));}catch(err){}
  });
  // 動作試看（guide/）：每分鐘 120 拍示範兩小節；拍點聲、拍手聲用 WebAudio 現做，不載音檔；聲音開關記在這台裝置
  var tr=document.querySelector("[data-try]");
  if(tr){
    var stage=tr.querySelector(".guide-try-stage"),cap=tr.querySelector(".try-cap"),snd=tr.querySelector("[data-try-sound]");
    var beatEls=[].slice.call(tr.querySelectorAll(".try-beats li")),tbtns=[].slice.call(tr.querySelectorAll("[data-try-act]"));
    var SPB=.5,BEATS=8,LEAD=.12,ttimers=[],ac=null,soundOn=true,traf=0;
    try{soundOn=localStorage.getItem("try-sound")!=="0";}catch(e){}
    snd.setAttribute("aria-pressed",String(soundOn));
    snd.addEventListener("click",function(){soundOn=!soundOn;snd.setAttribute("aria-pressed",String(soundOn));try{if(soundOn)localStorage.removeItem("try-sound");else localStorage.setItem("try-sound","0");}catch(e){}});
    function tstop(){
      ttimers.forEach(clearTimeout);ttimers=[];
      cancelAnimationFrame(traf);traf=0;
      stage.className="guide-try-stage";stage.style.setProperty("--ph","0");stage.style.setProperty("--ph2","0");
      [].forEach.call(stage.querySelectorAll(".al-beats > .on"),function(e){e.classList.remove("on");});
      beatEls.forEach(function(li){li.classList.remove("on","hit");});
      tbtns.forEach(function(b){b.setAttribute("aria-pressed","false");});
      cap.textContent=cap.getAttribute("data-idle");
    }
    function tone(t,f,d,v,type){var o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.03);}
    var noise=null;
    function clapAt(t){
      if(!noise){var n=Math.floor(ac.sampleRate*.14);noise=ac.createBuffer(1,n,ac.sampleRate);var dd=noise.getChannelData(0);for(var i=0;i<n;i++)dd[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);}
      [0,.012,.024].forEach(function(o,i){var src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=noise;f.type="bandpass";f.frequency.value=1200+i*300;f.Q.value=.9;g.gain.value=i===2?.9:.5;src.connect(f);f.connect(g);g.connect(ac.destination);src.start(t+o);});
    }
    function tplay(b){
      tstop();
      var id=b.getAttribute("data-try-act"),hits=b.getAttribute("data-hits")||"1111";
      b.setAttribute("aria-pressed","true");
      cap.textContent=b.getAttribute("data-how");
      stage.style.setProperty("--beat",SPB+"s");stage.style.setProperty("--lead",LEAD+"s");
      void stage.offsetWidth;stage.className="guide-try-stage is-playing is-"+id+" a-"+(b.className.match(/a-([a-z]+)/)||[0,id])[1];
      // 示範圖的時間跟練習應援頁一樣：--ph 是這拍走了多少（0＝拍點）、--ph2 是兩拍一輪；拍手那張下面的四拍記號跟著亮
      var tStart=performance.now()+LEAD*1000,alB=[].slice.call(stage.querySelectorAll(".is-"+id+" [data-art='"+id+"'] .al-beats > *"));
      (function tick(){
        var x=Math.max(0,(performance.now()-tStart)/1000/SPB),k=Math.floor(x),f=x-k;
        stage.style.setProperty("--ph",reduce?"0":f.toFixed(3));
        stage.style.setProperty("--ph2",reduce?"0":(((k%2)+f)/2).toFixed(3));
        alB.forEach(function(e,j){e.classList.toggle("on",j===k%4&&f<.5);});
        traf=requestAnimationFrame(tick);
      })();
      if(soundOn){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();}catch(e){ac=null;}}
      var t0=ac&&soundOn?ac.currentTime+LEAD:0;
      for(var k=0;k<BEATS;k++)(function(k){
        var hit=hits.charAt(k%4)==="1";
        if(ac&&soundOn){var t=t0+k*SPB;tone(t,k%4===0?1500:1000,.05,.18);if(hit&&(id==="clap"||id==="offbeat"))clapAt(t);if(hit&&id==="call")tone(t,330,.16,.22,"sawtooth");}
        ttimers.push(setTimeout(function(){
          beatEls.forEach(function(li,i){li.classList.toggle("on",i===k%4);li.classList.toggle("hit",i===k%4&&hit);});
          if(hit&&MI)MI.pop(beatEls[k%4],1.3);
        },(LEAD+k*SPB)*1000));
      })(k);
      ttimers.push(setTimeout(tstop,(LEAD+BEATS*SPB)*1000+250));
    }
    tbtns.forEach(function(b){b.addEventListener("click",function(){if(b.getAttribute("aria-pressed")==="true")tstop();else tplay(b);});});
  }
  // 全站微互動：頂欄導覽底線、捲進畫面依序浮現（長歌單不做）
  if(MI){
    document.querySelectorAll(".bar-nav").forEach(function(b){MI.seg(b,{item:".bar-nav-link",mode:"line",follow:true});});
    MI.reveal(document.querySelectorAll(".guide-rule,.guide-check,.guide-try-stage,.guide-try-btn,.guide-color,.on-guide .faq-q,.on-guide .faq-a,.wu-bh,.wu-li,.tour-tier-head,.tour-wall>li,.on-tour .faq-q,.on-tour .faq-a"));
  }
  // 段落標題進場（js/micro.js 的 heads）：巡演頁、新手須知、場館列表共用
  if(MI&&MI.heads)MI.heads(".tour-sec-head,.wu-head,.home-head");
  if(MI&&MI.waves)MI.waves(".site-foot,.venue-country-h");
  // 新手須知主視覺（伸縮展開式單色海報畫廊＋手機直向疊紙＋手燈整張染色擴散＋九格出發清單蓋章同步）
  var gStage=document.getElementById("guideStage");
  if(gStage){
    var geTrack=document.getElementById("geTrack");
    var gePanels=[].slice.call(gStage.querySelectorAll(".ge-panel"));
    var geSegs=[].slice.call(gStage.querySelectorAll(".ge-seg"));
    var geCount=document.getElementById("geCount");
    var geFader=document.getElementById("geFader");
    var gePrev=document.getElementById("gePrev");
    var geNext=document.getElementById("geNext");
    var geN=gePanels.length,geCur=0,geHoverT=0,geSnapAnim=null,gePad=function(n){return n<10?"0"+n:""+n;};

    // 推桿卡點微回饋：切張或拖曳放手落位時輕輕回彈一次，模擬混音台機械卡點（播完即停）
    var geKickCap=function(strong){
      if(reduce||!geCount||!geCount.animate)return;
      if(geSnapAnim)geSnapAnim.cancel();
      geSnapAnim=geCount.animate(
        strong
          ?[{transform:"scale(1.06, .94)"},{transform:"scale(.97, 1.04)",offset:.55},{transform:"none"}]
          :[{transform:"scale(.94, 1.05)"},{transform:"scale(1.03, .98)",offset:.52},{transform:"none"}],
        {duration:260,easing:"cubic-bezier(.22, 1.35, .36, 1)"}
      );
    };

    var geSet=function(idx){
      if(!geN)return;
      clearTimeout(geHoverT);
      idx=((idx%geN)+geN)%geN;
      var changed=idx!==geCur;
      geCur=idx;
      gePanels.forEach(function(p,i){
        var on=i===idx;
        p.classList.toggle("is-open",on);
        p.setAttribute("data-d",String(Math.abs(i-idx)));
        p.setAttribute("data-side",i<idx?"L":i>idx?"R":"0");
        var sp=p.querySelector(".ge-spine");
        if(sp)sp.setAttribute("aria-expanded",on?"true":"false");
      });
      geSegs.forEach(function(s,i){
        var on=i===idx;
        s.classList.toggle("is-on",on);
        s.setAttribute("aria-pressed",on?"true":"false");
      });
      if(geFader)geFader.setAttribute("data-at",idx);
      if(geCount)geCount.textContent=gePad(idx+1)+" / "+gePad(geN);
      if(changed&&(!geFader||!geFader.classList.contains("is-drag")))geKickCap(false);
    };

    gePanels.forEach(function(p,i){
      p.addEventListener("pointerenter",function(e){
        if(e.pointerType==="mouse"&&matchMedia("(min-width: 861px)").matches&&!p.classList.contains("is-open")){
          clearTimeout(geHoverT);
          geHoverT=setTimeout(function(){geSet(i);},90);
        }
      });
      p.addEventListener("pointerleave",function(){clearTimeout(geHoverT);});
      p.addEventListener("click",function(e){
        if(e.target.closest("a,button.ge-pdot"))return;
        if(!p.classList.contains("is-open"))geSet(i);
      });
      var sp=p.querySelector(".ge-spine");
      if(sp)sp.addEventListener("click",function(e){e.stopPropagation();geSet(i);});
    });

    geSegs.forEach(function(s,i){
      s.addEventListener("click",function(){geSet(i);});
    });
    // 推桿：拖到哪一格就展開哪一張；沒拖動時照常由 .ge-seg 的 click 處理
    if(geFader){
      var fd=null;
      geFader.addEventListener("pointerdown",function(e){
        if(e.button)return;
        fd={id:e.pointerId,x:e.clientX,on:false};
      });
      geFader.addEventListener("pointermove",function(e){
        if(!fd||e.pointerId!==fd.id)return;
        if(!fd.on){
          if(Math.abs(e.clientX-fd.x)<5)return;
          fd.on=true;geFader.setPointerCapture(e.pointerId);geFader.classList.add("is-drag");
        }
        var r=geFader.getBoundingClientRect(),w=r.width/geN;
        var at=Math.max(0,Math.min(r.width-w,e.clientX-r.left-w/2)),i=Math.round(at/w);
        if(i!==geCur)geSet(i);
        geFader.style.setProperty("--dx",(at-i*w).toFixed(1)+"px");
      });
      var fdEnd=function(){
        var wasDrag=!!(fd&&fd.on);
        fd=null;geFader.classList.remove("is-drag");geFader.style.removeProperty("--dx");
        if(wasDrag)geKickCap(true);
      };
      geFader.addEventListener("pointerup",fdEnd);
      geFader.addEventListener("pointercancel",fdEnd);
    }
    var geKickArrow=function(btn,dir){
      if(reduce||!btn)return;
      var svg=btn.querySelector("svg");
      if(svg&&svg.animate)svg.animate([{transform:"translateX(0)"},{transform:"translateX("+(dir*9)+"px) scale(.94)",offset:.38},{transform:"translateX(0)"}],{duration:260,easing:"cubic-bezier(.22, 1.4, .36, 1)"});
    };
    if(gePrev)gePrev.addEventListener("click",function(){geKickArrow(gePrev,-1);geSet(geCur-1);});
    if(geNext)geNext.addEventListener("click",function(){geKickArrow(geNext,1);geSet(geCur+1);});
    if(geTrack){
      geTrack.addEventListener("keydown",function(e){
        var mob=matchMedia("(max-width: 860px)").matches;
        if(e.key==="ArrowLeft"||(mob&&e.key==="ArrowUp")){e.preventDefault();geSet(geCur-1);}
        else if(e.key==="ArrowRight"||(mob&&e.key==="ArrowDown")){e.preventDefault();geSet(geCur+1);}
      });
    }

    // 第 3 片手燈海報 9 色印刷色票條：僅點擊換色（整張海報紙色＋手燈暗面網點同步換色）
    var lightPanel=gStage.querySelector(".ge-panel.is-light");
    if(lightPanel){
      var pdots=[].slice.call(lightPanel.querySelectorAll(".ge-pdot"));
      pdots.forEach(function(btn){
        btn.addEventListener("click",function(){
          var col=btn.getAttribute("data-col");
          if(col)lightPanel.style.setProperty("--ge-pen",col);
          if(col&&geFader)geFader.style.setProperty("--ge-pen",col);
          pdots.forEach(function(b){
            var on=b===btn;
            b.classList.toggle("is-on",on);
            b.setAttribute("aria-pressed",on?"true":"false");
          });
        });
      });
    }

    // 面板內 CTA 平滑捲動至對應段落
    [].forEach.call(gStage.querySelectorAll('a[href^="#"]'),function(a){
      a.addEventListener("click",function(e){
        var href=a.getAttribute("href")||"";
        var t=document.getElementById(href.slice(1));
        if(!t)return;
        e.preventDefault();
        if(ss)ss.toEl(t);else t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
        history.replaceState(null,"",location.pathname+location.search+href);
      });
    });

    // 即時同步「出發檢查清單」進度至第 5 片九宮格、說明文案與螢幕閱讀器文字
    var ghProg=document.getElementById("ghCheckProg");
    var checkPanel=gStage.querySelector(".ge-panel.is-check");
    var checkCells=checkPanel?[].slice.call(checkPanel.querySelectorAll(".gx-grid i")):[];
    var checkNote=checkPanel?checkPanel.querySelector(".ge-note"):null;
    if(ghProg||checkCells.length){
      var syncGhProg=function(){
        var box=document.querySelector('[data-check-key="guide-check"]');
        var inputs=box?[].slice.call(box.querySelectorAll('input[data-check]')):[];
        var total=inputs.length||(ghProg?+ghProg.getAttribute("data-total")||9:9);
        var done=inputs.filter(function(i){return i.checked;}).length;
        var ready=done>=total&&total>0;
        checkCells.forEach(function(c,i){c.classList.toggle("on",!!(inputs[i]&&inputs[i].checked));});
        if(ghProg)ghProg.textContent=done+"/"+total;
        if(checkNote){
          var nextTxt=ready?checkNote.getAttribute("data-all"):checkNote.getAttribute("data-default");
          if(nextTxt)checkNote.textContent=nextTxt;
        }
      };
      syncGhProg();
      document.addEventListener("change",function(e){if(e.target&&e.target.matches&&e.target.matches('input[data-check]'))syncGhProg();});
      document.addEventListener("click",function(e){if(e.target&&e.target.closest&&e.target.closest("[data-check-reset]"))setTimeout(syncGhProg,0);});
    }

    // 手燈中控染色擴散＋五支同一拍齊跳（捕獲階段搶先記下舊紙色，讓新色從點擊位置染滿整張紙）
    var moStrip=gStage.querySelector(".gx-strip"),moWash=gStage.querySelector(".ge-wash"),moRun=[];
    if(moStrip&&moWash&&!reduce&&moWash.animate){
      moStrip.addEventListener("click",function(e){
        var b=e.target.closest(".ge-pdot"),p=b&&b.closest(".ge-panel");
        if(!b||b.classList.contains("is-on"))return;
        var r=p.getBoundingClientRect(),q=b.getBoundingClientRect();
        var x=q.left+q.width/2-r.left,y=q.top+q.height/2-r.top;
        var far=Math.hypot(Math.max(x,r.width-x),Math.max(y,r.height-y));
        var old=p.querySelector(".ge-pdot.is-on");
        moRun.forEach(function(a){a.cancel();});
        p.style.setProperty("--ge-hold",old?old.getAttribute("data-col"):"");
        moWash.style.background=b.getAttribute("data-col");
        moWash.style.visibility="visible";
        var w=moWash.animate([{clipPath:"circle(0px at "+x+"px "+y+"px)"},{clipPath:"circle("+far+"px at "+x+"px "+y+"px)"}],{duration:460,easing:"cubic-bezier(.3,0,.2,1)"});
        w.onfinish=function(){p.style.removeProperty("--ge-hold");moWash.style.visibility="";};
        moRun=[w];
        var crew=p.querySelector(".m-crew");
        if(crew)moRun.push(crew.animate([{transform:"translateY(0)"},{transform:"translateY(-26px)",offset:.38,easing:"cubic-bezier(.5,0,.3,1)"},{transform:"translateY(5px)",offset:.74},{transform:"translateY(0)"}],{duration:520,easing:"cubic-bezier(.2,.8,.3,1)"}));
        // 桌機波形共鳴：換色瞬間四片收合海報＋底部推桿與波形依距離往外輕微波動一次，強化中控現場感
        if(matchMedia("(min-width: 861px)").matches){
          gePanels.forEach(function(np){
            if(np===p)return;
            var d=+(np.getAttribute("data-d")||1),dir=d%2?-1:1;
            moRun.push(np.animate([{transform:"translateY(0)"},{transform:"translateY("+(dir*11)+"px)",offset:.42,easing:"cubic-bezier(.3,0,.2,1)"},{transform:"translateY(0)"}],{duration:440,delay:d*45,easing:"cubic-bezier(.22,1,.36,1)"}));
          });
          geKickCap(true);
          if(geFader){
            geSegs.forEach(function(s,si){
              var dist=Math.abs(si-geCur);
              moRun.push(s.animate([{transform:"scaleY(1)"},{transform:"scaleY("+(dist===0?1.18:1.12)+")",offset:.4},{transform:"scaleY(1)"}],{duration:360,delay:dist*42,easing:"cubic-bezier(.22,1,.36,1)"}));
            });
          }
        }
      },true);
    }

    // 出發清單蓋章：清單在頁面下方勾選，記住新勾的格子，等第 5 張展開又回到視窗時補蓋
    var moCheck=gStage.querySelector(".ge-panel.is-check");
    if(moCheck&&!reduce&&"IntersectionObserver" in window){
      var moCells=[].slice.call(moCheck.querySelectorAll(".gx-grid i")),moSeen=moCells.map(function(c){return c.classList.contains("on");}),moVis=false;
      var moStamp=function(){
        if(!moVis||!moCheck.classList.contains("is-open"))return;
        moCells.forEach(function(c,i){
          var on=c.classList.contains("on");
          if(on&&!moSeen[i])c.animate([{transform:"scale(1.5) rotate(-9deg)"},{transform:"scale(.9)",offset:.55},{transform:"none"}],{duration:340,delay:(i%3+Math.floor(i/3))*45,fill:"backwards",easing:"cubic-bezier(.3,0,.1,1)"});
          moSeen[i]=on;
        });
      };
      new IntersectionObserver(function(es){moVis=es[es.length-1].isIntersecting;moStamp();},{threshold:.6}).observe(moCheck);
      document.addEventListener("change",function(){setTimeout(moStamp,0);});
      new MutationObserver(moStamp).observe(moCheck,{attributes:true,attributeFilter:["class"]});
    }
  }
  // 3D 場館列表全幅主視覺：
  // 1) 開場「燈亮」動畫（黑場 → 燈束逐盞亮起 → 場館分層亮起 → 文字與數據條淡入上浮，約 1.6s）
  // 2) 使用者一拖曳（或按方向鍵／切換鍵）立即結束動畫並接手 3D 旋轉（慣性阻尼）
  // 3) 右下左右按鈕同步切換 kicker、場館大標、說明、CTA、4 格數據條、頁碼與 3D 模型，鏡頭滑回正面展示角
  // 4) 短點舞台不拖曳時，觸發一次舞台燈光閃亮脈衝
  var vStage=document.getElementById("venueStage");
  if(vStage){
    var vDataEl=document.getElementById("vhData");
    var vData=[];
    try{vData=vDataEl?JSON.parse(vDataEl.textContent):[];}catch(e){vData=[];}
    var vPrev=document.getElementById("vhPrev");
    var vNext=document.getElementById("vhNext");
    var vCount=document.getElementById("vhCount");
    var vPlanes=[].slice.call(vStage.querySelectorAll(".vh-plane"));
    var vCam=document.getElementById("vhCamera");
    var vPort=document.getElementById("vhViewport");
    var elKicker=document.getElementById("vhKicker");
    var elTitle=document.getElementById("venueListH");
    var elLead=document.getElementById("vhLead");
    var elCta=document.getElementById("vhCta");
    var elCap=document.getElementById("vhCap");
    var elStation=document.getElementById("vhStation");
    var elTimeLbl=document.getElementById("vhTimeLbl");
    var elTime=document.getElementById("vhTime");
    var elLockers=document.getElementById("vhLockers");
    var elStats=document.getElementById("vhStats");
    var vOn=0,vDone=false,vT=0,vSwapT=0,vFlashT=0;

    var vFinishIntro=function(){
      if(vDone)return;
      vDone=true;clearTimeout(vT);
      vStage.classList.remove("is-intro");
      vStage.classList.add("is-ready");
    };
    if(reduce){
      vFinishIntro();
    }else{
      requestAnimationFrame(function(){
        vStage.classList.add("is-lighting");
      });
      vT=setTimeout(vFinishIntro,1620);
    }

    var vFlash=function(){
      if(reduce)return;
      clearTimeout(vFlashT);
      vStage.classList.remove("is-flash");
      void vStage.offsetWidth;
      vStage.classList.add("is-flash");
      vFlashT=setTimeout(function(){vStage.classList.remove("is-flash");},720);
    };

    // 3D 拖曳旋轉（yaw / pitch + 慣性阻尼 + 鍵盤方向鍵；未操作前緩慢微轉；切換場館時滑回正面展示角）
    var BASE_YAW=-22,BASE_PITCH=56;
    var yaw=BASE_YAW,pitch=BASE_PITCH,vy=0,vp=0,tYaw=null,tPitch=null;
    var drag=false,interacted=false,lastX=0,lastY=0,downX=0,downY=0,pid=null,raf=0;
    var clamp=function(x,a,b){return Math.max(a,Math.min(b,x));};
    var paintCam=function(){
      if(!vCam)return;
      vCam.style.setProperty("--yaw",yaw.toFixed(2)+"deg");
      vCam.style.setProperty("--pitch",pitch.toFixed(2)+"deg");
    };
    var tickCam=function(){
      raf=0;
      var keep=false;
      if(!drag){
        if(tYaw!==null&&tPitch!==null){
          var dy=tYaw-yaw,dp=tPitch-pitch;
          if(Math.abs(dy)<0.15&&Math.abs(dp)<0.15){
            yaw=tYaw;pitch=tPitch;tYaw=null;tPitch=null;
          }else{
            yaw+=dy*0.14;pitch+=dp*0.14;
            keep=true;
          }
        }else if(Math.abs(vy)>0.02||Math.abs(vp)>0.02){
          yaw+=vy;pitch=clamp(pitch+vp,24,74);
          vy*=0.91;vp*=0.91;
          keep=true;
        }else if(!reduce&&!interacted&&!document.hidden){
          yaw+=0.055;
          keep=true;
        }
      }
      paintCam();
      if(keep)raf=requestAnimationFrame(tickCam);
    };
    var kickCam=function(){if(!raf)raf=requestAnimationFrame(tickCam);};
    paintCam();
    if(!reduce)kickCam();

    var resetCam=function(){
      vy=0;vp=0;
      if(reduce){yaw=BASE_YAW;pitch=BASE_PITCH;tYaw=null;tPitch=null;paintCam();return;}
      // 取最短旋轉路徑回到正面展示角
      var diff=((BASE_YAW-yaw)%360+540)%360-180;
      tYaw=yaw+diff;
      tPitch=BASE_PITCH;
      kickCam();
    };

    var pad2=function(n){return n<10?"0"+n:""+n;};
    var vSet=function(i){
      if(!vData.length)return;
      i=((i%vData.length)+vData.length)%vData.length;
      if(i===vOn||!vData[i])return;
      vOn=i;
      var d=vData[i];
      vStage.setAttribute("data-venue",d.id);
      if(vCount){
        vCount.textContent=pad2(i+1)+" / "+pad2(vData.length);
        vCount.classList.remove("is-kick");void vCount.offsetWidth;vCount.classList.add("is-kick");
      }
      vPlanes.forEach(function(p,k){p.classList.toggle("is-on",k===i);});
      resetCam();
      clearTimeout(vSwapT);
      vStage.classList.add("is-swapping");
      var applyText=function(){
        if(elKicker)elKicker.textContent=d.kicker;
        if(elTitle)elTitle.textContent=d.name;
        if(elLead&&d.lead)elLead.textContent=d.lead;
        if(elCta)elCta.setAttribute("href","venue/"+d.id+"/");
        if(elCap)elCap.textContent=d.capacity;
        if(elStation)elStation.textContent=d.station;
        if(elTimeLbl)elTimeLbl.textContent=d.timeLabel;
        if(elTime)elTime.textContent=d.time;
        if(elLockers)elLockers.textContent=d.lockers;
        vStage.classList.remove("is-swapping");
      };
      if(reduce)applyText();
      else vSwapT=setTimeout(applyText,120);
      if(elStats&&!reduce){
        elStats.classList.remove("is-pulse");
        void elStats.offsetWidth;
        elStats.classList.add("is-pulse");
      }
    };
    if(vPrev)vPrev.addEventListener("click",function(){vFinishIntro();vSet(vOn-1);});
    if(vNext)vNext.addEventListener("click",function(){vFinishIntro();vSet(vOn+1);});

    var markInteracted=function(){
      if(!interacted){interacted=true;vStage.classList.add("is-interacted");}
      vFinishIntro();
    };
    if(vPort){
      vPort.addEventListener("pointerdown",function(e){
        if(e.button!==0&&e.pointerType==="mouse")return;
        drag=true;pid=e.pointerId;downX=lastX=e.clientX;downY=lastY=e.clientY;vy=0;vp=0;tYaw=null;tPitch=null;
        markInteracted();
        vStage.classList.add("is-dragging");
        try{vPort.setPointerCapture(pid);}catch(err){}
      });
      vPort.addEventListener("pointermove",function(e){
        if(!drag||e.pointerId!==pid)return;
        var dx=e.clientX-lastX,dy=e.clientY-lastY;
        lastX=e.clientX;lastY=e.clientY;
        vy=dx*0.34;vp=-dy*0.24;
        yaw+=vy;
        pitch=clamp(pitch+vp,24,74);
        paintCam();
      });
      var endDrag=function(e){
        if(!drag||(e&&e.pointerId!==undefined&&e.pointerId!==pid))return;
        var moved=Math.hypot((e&&e.clientX!==undefined?e.clientX:lastX)-downX,(e&&e.clientY!==undefined?e.clientY:lastY)-downY);
        drag=false;pid=null;
        vStage.classList.remove("is-dragging");
        if(moved<6){vy=0;vp=0;vFlash();}
        kickCam();
      };
      vPort.addEventListener("pointerup",endDrag);
      vPort.addEventListener("pointercancel",endDrag);
      vPort.addEventListener("keydown",function(e){
        var step=8,used=true;
        tYaw=null;tPitch=null;
        if(e.key==="ArrowLeft")vy=-2.4,yaw-=step;
        else if(e.key==="ArrowRight")vy=2.4,yaw+=step;
        else if(e.key==="ArrowUp")vp=1.2,pitch=clamp(pitch+step*0.6,24,74);
        else if(e.key==="ArrowDown")vp=-1.2,pitch=clamp(pitch-step*0.6,24,74);
        else used=false;
        if(used){e.preventDefault();markInteracted();paintCam();kickCam();}
      });
    }
    if(!reduce&&matchMedia("(hover: hover)").matches){
      vStage.addEventListener("pointermove",function(e){
        var r=vStage.getBoundingClientRect();
        vStage.style.setProperty("--mx",(((e.clientX-r.left)/r.width)*100).toFixed(1)+"%");
        vStage.style.setProperty("--my",(((e.clientY-r.top)/r.height)*100).toFixed(1)+"%");
      });
    }
    document.addEventListener("visibilitychange",function(){if(!document.hidden&&!reduce&&!interacted)kickCam();});
  }
  // 巡演公演與入場須知 3D 輪播（[data-hnc]，與首頁 #homeNotes 同套互動：左右箭頭、分頁點、點側卡、鍵盤與手勢滑動）
  var hncRoots=[].slice.call(document.querySelectorAll("[data-hnc]"));
  hncRoots.forEach(function(root){
    var stage=root.querySelector(".hnc-stage");
    var slides=[].slice.call(root.querySelectorAll(".hnc-slide"));
    var dots=[].slice.call(root.querySelectorAll(".hnc-dot[data-hnc-to]"));
    var n=slides.length;
    if(!n)return;
    var cur=0;
    var posOf=function(i){
      var half=Math.floor(n/2),d=(i-cur)%n;
      if(d>half)d-=n;
      if(d<-half)d+=n;
      return d===0?"center":d===-1?"prev":d===1?"next":d<-1?"far-l":"far-r";
    };
    var sync=function(){
      slides.forEach(function(el,i){
        var p=posOf(i),active=p==="center";
        el.dataset.pos=p;
        var shell=el.querySelector(".hnc-shell");
        if(shell){if(active)shell.removeAttribute("aria-hidden");else shell.setAttribute("aria-hidden","true");}
        [].slice.call(el.querySelectorAll("a,input,button")).forEach(function(ctrl){
          if(active)ctrl.removeAttribute("tabindex");
          else ctrl.setAttribute("tabindex","-1");
        });
      });
      dots.forEach(function(dot,i){dot.setAttribute("aria-selected",i===cur?"true":"false");});
    };
    var go=function(next){cur=((next%n)+n)%n;sync();};
    sync();
    root.addEventListener("click",function(ev){
      var btn=ev.target.closest("[data-hnc-dir]");
      if(btn){go(cur+Number(btn.dataset.hncDir));return;}
      var dot=ev.target.closest("[data-hnc-to]");
      if(dot){go(Number(dot.dataset.hncTo));return;}
      var side=ev.target.closest(".hnc-slide");
      if(side&&(side.dataset.pos==="prev"||side.dataset.pos==="next"))go(Number(side.dataset.idx));
    });
    root.addEventListener("keydown",function(ev){
      if(ev.key==="ArrowLeft"){ev.preventDefault();go(cur-1);}
      else if(ev.key==="ArrowRight"){ev.preventDefault();go(cur+1);}
    });
    if(stage){
      var sx=0,sy=0,tracking=false;
      stage.addEventListener("pointerdown",function(ev){
        if(ev.pointerType==="mouse"&&ev.button!==0)return;
        if(ev.target.closest("label,input,a,button"))return;
        sx=ev.clientX;sy=ev.clientY;tracking=true;
      });
      var end=function(ev){
        if(!tracking)return;
        tracking=false;
        var dx=ev.clientX-sx,dy=ev.clientY-sy;
        if(Math.abs(dx)>=42&&Math.abs(dx)>Math.abs(dy)*1.2)go(cur+(dx<0?1:-1));
      };
      stage.addEventListener("pointerup",end);
      stage.addEventListener("pointercancel",function(){tracking=false;});
    }
  });
  SH.registerSw();
})();
