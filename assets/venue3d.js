var wg=Object.create;var Td=Object.defineProperty;var Tg=Object.getOwnPropertyDescriptor;var Ag=Object.getOwnPropertyNames;var Eg=Object.getPrototypeOf,Cg=Object.prototype.hasOwnProperty;var Ad=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Rg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ag(t))!Cg.call(i,s)&&s!==e&&Td(i,s,{get:()=>t[s],enumerable:!(n=Tg(t,s))||n.enumerable});return i};var Ed=(i,t,e)=>(e=i!=null?wg(Eg(i)):{},Rg(t||!i||!i.__esModule?Td(e,"default",{value:i,enumerable:!0}):e,i));var B0=Ad((O0,yh)=>{(function(i,t){typeof yh=="object"&&yh.exports?yh.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:O0,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0},intro:{lv:[.12,.3,.08,.75,.06,0,.4],preset:"apex",spread:.7,gobo:.25,spin:.15,speed:.3,color:"primary",laser:.25,blind:0},calm:{lv:[.26,0,0,.5,.04,0,.42],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0},lyric:{lv:[.4,.06,0,.62,.08,.1,.42],preset:"curtain",spread:.95,gobo:.2,spin:.1,speed:.35,color:"whiteAccent",laser:0,blind:0},build:{lv:[.45,.42,.12,.85,.12,0,.55],preset:"apex",spread:.6,gobo:.2,spin:.4,speed:.6,color:"primary",laser:0,blind:0},chart:{lv:[.4,.68,.5,.55,.4,.15,.4],preset:"chase",spread:.65,gobo:.15,spin:.6,speed:.8,color:"splitLR",laser:.55,blind:0},gap:{lv:[.22,.72,.3,.6,.5,.15,.36],preset:"xcross",spread:.6,gobo:.35,spin:.7,speed:.7,color:"dual",laser:.75,blind:0},sing:{lv:[.72,.68,.46,.8,.45,.4,.52],preset:"fanout",spread:1.05,gobo:.3,spin:.35,speed:.55,color:"whiteAccent",laser:.35,blind:.5},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0}},e=[{lv:[.58,.72,.42,.88,.48,.25,.56],preset:"xcross",spread:.72,gobo:.36,spin:.45,speed:.62,color:"dual",laser:.72,blind:0},{lv:[.78,.72,.52,.92,.52,.4,.62],preset:"fanout",spread:1,gobo:.32,spin:.35,speed:.55,color:"whiteAccent",laser:.52,blind:.52},{lv:[.46,.38,.68,.95,.34,.2,.6],preset:"curtain",spread:.64,gobo:.45,spin:.28,speed:.42,color:"primary",laser:.4,blind:0},{lv:[.64,.82,.48,.84,.62,.32,.54],preset:"wave",spread:.92,gobo:.52,spin:.62,speed:.68,color:"splitLR",laser:.86,blind:.24}],n=.06,s=.55,r=.34,o=function(h,f,u){return h<f?f:h>u?u:h},a=function(h,f){return h<=0?1:1-Math.exp(-f/h)};function l(h,f){var u=f&&f.type||"idle";if(u==="standby")return"standby";if(h&&h.ballad)return u==="sing"||u==="climax"||h.climax?"balladLift":"calm";if(h&&h.climax)return"climax";if(u==="lyric"||u==="calm"||u==="gap"||u==="intro"){var p=f.next&&h?f.next.t0-h.t:1/0,m=h&&h.beatP?8*h.beatP:3;if(u!=="calm"&&p>0&&p<=m&&(f.next.type==="sing"||f.next.type==="climax"))return"build";if(u==="lyric"&&h&&h.cue==="listen")return"calm"}return t[u]?u:"idle"}function c(h){var f=!!(h&&h.reduce),u={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,pod:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0},p=i.map(function(){return 0}),m=0,_=0,v=null,g=-99,S=null,M=null,b=0,w=0;function d(){for(var y=0;y<p.length;y++)p[y]=0,u[i[y]]=0;u.cue="standby",u.preset="standby",u.colorMode="primary",u.pod=u.blinderThermal=u.strobe=u.laserGain=u.blackout=u.energy=u.chase=0,v=null,g=-99,S=null,M=null,b=0,w=0}function x(y,L,C,D){y=y||{},L=L||{type:"idle"},C=C||0,D=o(D||0,0,.1);var F=y.t||0,k=l(y,L),I=y.playing===!1,z=k==="idle"&&typeof L.key=="number"?(L.key%e.length+e.length)%e.length:-1,V=z>=0?e[z]:t[k];S!=null&&F<S-.05&&(g=-99,v=null),S=F;var K=L.key!=null?L.key:L.type+"@"+(L.t0||0);K!==M&&(M!=null&&L.tr==="flash"&&!y.ballad&&(w=.9),M=K,b=0),b+=D,w=Math.max(0,w-D);var yt=L.next&&L.next.tr==="flash"?L.next.t0-F:-1;yt>0&&y.toClimax>0&&(yt=Math.min(yt,y.toClimax)),u.blackout=!I&&!y.ballad&&!y.climax&&yt>0&&yt<=o(y.beatP||.35,.25,.6)?1:0;for(var tt=0,H=k==="climax"||w>0,U=0;U<i.length;U++){var bt=V.lv[U];p[U]+=(bt-p[U])*a(bt>p[U]?H?.05:.22:.45,D),Math.abs(p[U]-bt)<.002&&(p[U]=bt),u[i[U]]=u.blackout?0:p[U],tt+=u[i[U]]}u.energy=tt/i.length,u.pod=u.blackout?0:o(u.truss*.55+u.mh*.6,0,1),u.cue=k,u.colorMode=V.color,u.preset=V.preset,u.beamSpread+=(V.spread-u.beamSpread)*a(.35,D),u.goboDepth+=(V.gobo-u.goboDepth)*a(.4,D),u.goboSpin=f?0:V.spin,f||(_+=D*V.speed*(I?.4:1),m+=D*V.spin),u.sweep=_,u.spinPhase=m,u.chase=!f&&!I&&(u.preset==="chase"||u.preset==="ballyhoo")?1:0;var dt=!y.ballad&&k!=="calm"&&k!=="standby",et=0;dt&&(et=V.blind,k==="sing"?et=o(.5+(y.hit||0)*.13,.45,.65):k==="climax"?et=b<1.2||y.down&&!f?1:V.blind:k==="outro"&&(et=V.blind*Math.exp(-b/5)),I&&(et*=.4),et=Math.max(et,w>0?1:0,o(C*1.2,0,1)),u.blackout&&(et=0)),u.blinderThermal+=(et-u.blinderThermal)*a(et>u.blinderThermal?n:s,D),et===0&&u.blinderThermal<.004&&(u.blinderThermal=0),u.strobe*=Math.exp(-D/.055),u.strobe<.02&&(u.strobe=0);var st=y.beatP>0,it=null;!f&&!I&&st&&!u.blackout&&dt&&(k==="climax"?it=Math.floor(y.swing*2):k==="chart"&&(it=y.cue==="jump"?Math.floor(y.swing):Math.floor(y.swing/4))),it!==null&&v!==null&&it!==v&&F-g>=r&&(u.strobe=1,g=F),v=it,(f||!dt||u.blackout)&&(u.strobe=0);var Rt=!dt||u.blackout?0:V.laser;return u.laserGain+=(Rt-u.laserGain)*a(Rt>u.laserGain?.15:.3,D),Rt===0&&(u.laserGain<.01||u.blackout)&&(u.laserGain=0),u}return{step:x,reset:d,state:u}}return{GROUPS:i,CUES:t,FLASH_GAP:r,cueName:l,createLighting:c}})});var Y0=Ad((X0,_h)=>{(function(i,t){typeof _h=="object"&&_h.exports?_h.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:X0,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(w){return{m:"vj",vj:w}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(w,d){return(w%d+d)%d},h=function(w){var d=Math.imul((w|0)^2654435769,2246822507);return d^=d>>>13,d=Math.imul(d,3266489909),(d^d>>>16)>>>0};function f(w){if(!w)return"";if(w.listen)return"listen";var d=w.acts&&w.acts.length?w.acts[0]:"";return d==="clap"&&w.call&&String(w.call).indexOf("\u53CD\u62CD")>=0?"offbeat":d}function u(w,d,x){var y=w.lines[d],L=w.lines[d+1];return y.dur!=null?y.t+y.dur:L?Math.min(L.t,y.t+10):Math.min(x,y.t+6)}function p(w){return w.beat?{P:60/w.beat[0],b0:+w.beat[1]||0,bars:!!w.beat[2]}:null}function m(w){return function(d){if(!w)return d;var x=Math.round((d-w.b0)/w.P),y=w.b0+x*w.P;if(w.bars){var L=Math.round((d-w.b0)/(4*w.P))*4,C=w.b0+L*w.P;Math.abs(C-d)<=.75*w.P&&(y=C)}return Math.max(0,y)}}function _(w,d){var x=p(w),y=[];return d=d||1e9,w.lines.forEach(function(L,C){var D=f(L);if(i[D]){var F=u(w,C,d),k=y.length;if(x&&(D==="clap"||D==="offbeat"||D==="jump"||D==="wave"))for(var I=Math.ceil((L.t-x.b0)/x.P-.3),z=Math.floor((F-.05-x.b0)/x.P),V=I;V<=z&&y.length-k<64;V++)D==="offbeat"&&c(V,2)!==1||D==="wave"&&c(V,2)!==0||y.push({t:x.b0+V*x.P,kind:D,len:0,label:"",line:C,first:y.length===k});y.length===k&&y.push({t:L.t,kind:D,len:Math.max(0,Math.min(F-L.t,6)),label:D==="call"?String(L.call||""):"",line:C,first:!0})}}),y.sort(function(L,C){return L.t-C.t})}function v(w,d){d=d||{};var x=w.lines||[],y=x.length,L=p(w),C=m(L),D=y?u(w,y-1,1/0):0,F=d.dur>0?d.dur:y?D+6:60,k=function(pt){return L?pt*L.P:pt*.5},I=L?Math.min(3,Math.max(1.5,k(4))):2,z=L?Math.max(3,k(8)):3.5,V=L?Math.max(6,k(16)):8,K=[];x.forEach(function(pt,St){var Dt=f(pt),P=u(w,St,F);i[Dt]?K.push({t0:Math.max(0,pt.t-I),t1:P+.3,type:"chart",pri:3,line:St}):K.push({t0:pt.t,t1:P,type:Dt==="sing"?"sing":Dt==="listen"||w.ballad?"calm":"lyric",pri:Dt==="sing"?2:1,line:St})}),w.climax!=null&&w.climax<F&&K.push({t0:w.climax,t1:Math.min(F,w.climax+Math.max(4,k(8))),type:"climax",pri:4,line:-1});var yt=[0,F];K.forEach(function(pt){yt.push(Math.min(F,Math.max(0,pt.t0)),Math.min(F,Math.max(0,pt.t1)))}),yt.sort(function(pt,St){return pt-St});for(var tt=y?x[0].t:F,H=[],U=0;U<yt.length-1;U++){var bt=yt[U],dt=yt[U+1];if(!(dt-bt<.001)){var et=(bt+dt)/2,st=null;K.forEach(function(pt){et>=pt.t0&&et<pt.t1&&(!st||pt.pri>st.pri||pt.pri===st.pri&&pt.t0>st.t0)&&(st=pt)});var it=st?st.type:et<tt?"intro":et>=D?"outro":"gap";H.push({t0:bt,t1:dt,type:it,line:st?st.line:-1,starts:st&&st.type!=="chart"&&st.type!=="climax"&&Math.abs(bt-x[st.line].t)<.001?[bt]:[]})}}var Rt=Math.max(2.5,k(4)),j=[];H.forEach(function(pt){var St=j[j.length-1];if(St&&St.type===pt.type){St.t1=pt.t1,St.starts=St.starts.concat(pt.starts);return}j.push({t0:pt.t0,t1:pt.t1,type:pt.type,line:pt.line,starts:pt.starts.slice()})});var Vt=function(pt){return pt.type==="chart"||pt.type==="climax"};for(U=1;U<j.length-1;U++)!Vt(j[U])&&j[U-1].type==="chart"&&j[U+1].type==="chart"&&j[U].t1-j[U].t0<Rt&&(j[U-1].t1=j[U+1].t1,j.splice(U,2),U--);var re=function(pt){return pt&&(pt.type==="lyric"||pt.type==="calm"||pt.type==="sing")};for(U=0;U<j.length;U++){var kt=j[U];kt.type!=="gap"||kt.t1-kt.t0>=z||(re(j[U-1])?(j[U-1].t1=kt.t1,j.splice(U,1),U--):re(j[U+1])&&(j[U+1].t0=kt.t0,j.splice(U,1),U--))}for(U=1;U<j.length;U++)j[U].type===j[U-1].type&&j[U].type!=="climax"&&(j[U-1].t1=j[U].t1,j[U-1].starts=j[U-1].starts.concat(j[U].starts),j.splice(U,1),U--);for(var Ot=0,Wt=!0;Wt&&Ot<200;Ot++){for(Wt=!1,U=0;U<j.length;U++){var Ut=j[U];if(!(Vt(Ut)||Ut.t1-Ut.t0>=z||j.length===1)){var $t=j[U-1],me=j[U+1];$t&&!Vt($t)?($t.t1=Ut.t1,$t.starts=$t.starts.concat(Ut.starts)):me&&!Vt(me)?(me.t0=Ut.t0,me.starts=Ut.starts.concat(me.starts)):$t?$t.t1=Ut.t1:me.t0=Ut.t0,j.splice(U,1),Wt=!0;break}}for(U=1;U<j.length;U++)j[U].type===j[U-1].type&&j[U].type!=="climax"&&(j[U-1].t1=j[U].t1,j[U-1].starts=j[U-1].starts.concat(j[U].starts),j.splice(U,1),U--,Wt=!0)}for(U=1;U<j.length;U++){var fe=C(j[U].t0);fe>j[U-1].t0+.2&&fe<j[U].t1-.2?(j[U-1].t1=fe,j[U].t0=fe):j[U].t0=j[U-1].t1}var Xt=[];j.forEach(function(pt){if(Vt(pt)||pt.t1-pt.t0<=V){Xt.push(Jt(pt,pt.t0,pt.t1,0));return}for(var St=pt.starts.map(C).filter(function(Et){return Et>pt.t0+z-.001&&Et<pt.t1-z+.001}),Dt=pt.t0,P=0;pt.t1-Dt>V;){var T=St.filter(function(Et){return Et>=Dt+z-.001&&Et<=Dt+V+.001}),$=T.length?T[T.length-1]:C(Dt+V);if($<=Dt+.5||pt.t1-$<z*.75)break;Xt.push(Jt(pt,Dt,$,P++)),Dt=$}Xt.push(Jt(pt,Dt,pt.t1,P))});function Jt(pt,St,Dt,P){return{t0:St,t1:Dt,type:pt.type,line:pt.line,part:P}}var le=0,Se="",_e=["pan","push","low"],Me=[t.tunnel,t.lasers,t.eq,t.kaleido];Xt.forEach(function(pt,St){var Dt,P,T="",$=(le>>1)%2,Et;if(pt.type==="chart")Dt=P={m:"chart"};else if(pt.type==="climax"){var rt=K.some(function(Pt){return Pt.type==="chart"&&Pt.t0<pt.t1&&Pt.t1>pt.t0});Dt={m:"crowd"},P=rt?{m:"chart"}:{m:"vj",vj:t.burst},T="crane"}else if(pt.type==="sing")Et={m:"crowd"},T=pt.part%2?"pan":"crane",Dt=$?Et:{m:"lyric"},P=$?{m:"lyric"}:Et,le++;else if(pt.type==="lyric"||pt.type==="calm")Et=le%2?{m:"vj",vj:pt.type==="calm"?t.kaleido:Me[(le>>1)%4]}:{m:"crowd"},Dt=$?Et:{m:"lyric"},P=$?{m:"lyric"}:Et,le++;else if(pt.type==="outro")Dt={m:"crowd"},P={m:"vj",vj:t.eq},T="crane",pt.part%2&&(Dt={m:"vj",vj:t.kaleido},P={m:"crowd"},T="pan");else{var Bt=pt.type==="intro"?pt.part%2?t.tunnel:t.kaleido:pt.part%2?t.lasers:t.eq;Dt=pt.part%2?{m:"crowd"}:{m:"vj",vj:Bt},P=pt.part%2?{m:"vj",vj:Bt}:{m:"crowd"}}(Dt.m==="crowd"||P.m==="crowd")&&!T&&(T=_e[h(St*31+le)%3],T===Se&&(T=_e[(_e.indexOf(T)+1)%3])),T&&(Se=T);var zt=Xt[St-1];pt.tr=zt?pt.type==="climax"?"flash":pt.type==="chart"?"glitch":zt.type==="chart"||zt.type==="climax"?"wipe":pt.type==="calm"||w.ballad?"fade":le%4===3?"wipe":"cut":"cut",pt.L=Dt,pt.R=P,pt.cam=T,pt.looks=a[pt.type==="lyric"&&(le>>1)%2?"lyric2":pt.type]||a.idle});var Y=[],de=Math.min(20,F*.15),ee=function(pt){var St={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[pt.type]||0,Dt=(pt.t0+pt.t1)/2/F;return St+(Dt>.3&&Dt<.75?1:0)+Math.min(1,(pt.t1-pt.t0)/V)*.5},he=Xt.map(function(pt,St){return{s:pt,idx:St}}).filter(function(pt){var St=pt.s;return St.type!=="climax"&&(St.L.m==="crowd"||St.R.m==="crowd")&&St.t1-St.t0>=Math.min(z,4)&&St.t0>=de}).sort(function(pt,St){return ee(St.s)-ee(pt.s)||pt.s.t0-St.s.t0});if(he[0]&&Y.push(he[0].idx),F>150){var Tt=he.filter(function(pt){return Math.abs(pt.s.t0-he[0].s.t0)>=60})[0];Tt&&Y.push(Tt.idx)}return Y.forEach(function(pt){Xt[pt].cam="you"}),{dur:F,segs:Xt,you:Y.sort(function(pt,St){return pt-St})}}function g(w,d){var x=w.segs,y=0,L=x.length-1;if(!x.length)return-1;if(d<x[0].t0)return 0;for(;y<L;){var C=y+L+1>>1;x[C].t0<=d?y=C:L=C-1}return y}var S=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function M(w){var d=Math.floor(w/8),x=S[c(d,S.length)];return{key:d,t0:d*8,t1:d*8+8,type:"idle",L:x.L,R:x.R,cam:x.cam,tr:x.tr,line:-1,looks:a.idle}}function b(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:u,kindOf:f,notes:_,plan:v,at:g,idle:M,standby:b}})});var Gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pp=0,Bu=1,mp=2;var ba=1,gp=2,ro=3,zn=0,$n=1,Xe=2,vs=0,oo=1,pn=2,zu=3,ku=4,Gu=5;var Vs=100,vp=101,xp=102,yp=103,_p=104,Mp=200,Sa=201,bp=202,Sp=203,Hu=204,Vu=205,wp=206,Tp=207,Ap=208,Wu=209,Ep=210,Cp=211,Rp=212,Pp=213,Ip=214,Hl=0,Vl=1,Wl=2,Vr=3,Xl=4,Yl=5,ql=6,Zl=7,Sc=0,Lp=1,Dp=2,Ni=0,Xu=1,Yu=2,qu=3,wa=4,Zu=5,Ku=6,$u=7;var Ju=300,dr=301,ao=302,wc=303,Tc=304,Ri=1e3,yi=1001,Kl=1002,qn=1003,Np=1004;var Ta=1005;var Pn=1006,Ac=1007;var xs=1008;var ii=1009,ju=1010,Qu=1011,lo=1012,Ec=1013,qi=1014,Ui=1015,Si=1016,Cc=1017,Rc=1018,pr=1020,tf=35902,ef=35899,nf=1021,sf=1022,Zi=1023,ps=1026,ys=1027,Pc=1028,Ic=1029,Ws=1030,Lc=1031;var Dc=1033,Aa=33776,Ea=33777,Ca=33778,Ra=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,zc=37492,kc=37496,Gc=37488,Hc=37489,Pa=37490,Vc=37491,Wc=37808,Xc=37809,Yc=37810,qc=37811,Zc=37812,Kc=37813,$c=37814,Jc=37815,jc=37816,Qc=37817,th=37818,eh=37819,nh=37820,ih=37821,sh=36492,rh=36494,oh=36495,ah=36283,lh=36284,Ia=36285,ch=36286;var Yo=2300,$l=2301,kl=2302,Tu=2303,Au=2400,Eu=2401,Cu=2402;var Up=3200;var co=0,Fp=1,_s="",$e="srgb",qo="srgb-linear",Zo="linear",rn="srgb";var Gl=7680;var Op=519,Bp=512,zp=513,kp=514,rf=515,Gp=516,Hp=517,of=518,af=519,lf=35044;var cf="300 es",Ci=2e3,Wr=2001;function Pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vp(){let i=Ko("canvas");return i.style.display="block",i}var Cd={},Xr=null;function $o(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function Wp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=Wp(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=Wp(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Go(...i){let t=i.join(" ");t in Cd||(Cd[t]=!0,Ee(...i))}function Xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yp={[Hl]:Hl,[Wl]:ql,[Xl]:Xl,[Vr]:Yl,[Vl]:Vl,[ql]:Wl,[Zl]:Zl,[Yl]:Vr},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rd=1234567,Ho=Math.PI/180,Yr=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function hf(i,t){return(i%t+t)%t}function Lg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dg(i,t,e){return i!==t?(e-i)/(t-i):0}function Vo(i,t,e){return(1-e)*i+e*t}function Ng(i,t,e,n){return Vo(i,t,1-Math.exp(-e*n))}function Ug(i,t=1){return t-Math.abs(hf(i,t*2)-t)}function Fg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Og(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zg(i,t){return i+Math.random()*(t-i)}function kg(i){return i*(.5-Math.random())}function Gg(i){i!==void 0&&(Rd=i);let t=Rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hg(i){return i*Ho}function Vg(i){return i*Yr}function Wg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ff(i,t){if(t.constructor===Float32Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function df(i,t){if(t.constructor===Float32Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bn={DEG2RAD:Ho,RAD2DEG:Yr,generateUUID:Ms,clamp:ze,euclideanModulo:hf,mapLinear:Lg,inverseLerp:Dg,lerp:Vo,damp:Ng,pingpong:Ug,smoothstep:Fg,smootherstep:Og,randInt:Bg,randFloat:zg,randFloatSpread:kg,seededRandom:Gg,degToRad:Hg,radToDeg:Vg,isPowerOfTwo:Wg,ceilPowerOfTwo:Xg,floorPowerOfTwo:uf,setQuaternionFromProperEuler:Yg,normalize:df,denormalize:ff},yf=class yf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yf.prototype.isVector2=!0;var jt=yf,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==m){let v=l*u+c*p+h*m+f*_;v<0&&(u=-u,p=-p,m=-m,_=-_,v=-v);let g=1-a;if(v<.9995){let S=Math.acos(v),M=Math.sin(S);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M,l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,f=f*g+_*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,f=f*g+_*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_f=class _f{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_f.prototype.isVector3=!0;var X=_f,eu=new X,Pd=new Tn,Mf=class Mf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],_=s[0],v=s[3],g=s[6],S=s[1],M=s[4],b=s[7],w=s[2],d=s[5],x=s[8];return r[0]=o*_+a*S+l*w,r[3]=o*v+a*M+l*d,r[6]=o*g+a*b+l*x,r[1]=c*_+h*S+f*w,r[4]=c*v+h*M+f*d,r[7]=c*g+h*b+f*x,r[2]=u*_+p*S+m*w,r[5]=u*v+p*M+m*d,r[8]=u*g+p*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(t,e)),this}rotate(t){return Go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return Go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mf.prototype.isMatrix3=!0;var De=Mf,nu=new De,Id=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){let i={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qo]:{primaries:t,whitePoint:n,transfer:Zo,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:rn,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var qe=qg();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=Ko("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zg=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var Kg=0,su=new X,Zn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=Pn,o=xs,a=Zi,l=ii,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ms(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Ju;Zn.DEFAULT_ANISOTROPY=1;var bf=class bf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],v=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(p+1)/2,w=(g+1)/2,d=(h+u)/4,x=(f+_)/4,y=(m+v)/4;return M>b&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=d/n,r=x/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=d/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((v-m)*(v-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(v-m)/S,this.y=(f-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this.w=ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this.w=ze(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bf.prototype.isVector4=!0;var en=bf,jl=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends jl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jo=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bc=class bc{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=m,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u+_*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($g,t,Jg)}lookAt(t,e,n){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Ls.crossVectors(n,gi),Ls.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Ls.crossVectors(n,gi)),Ls.normalize(),fl.crossVectors(gi,Ls),s[0]=Ls.x,s[4]=fl.x,s[8]=gi.x,s[1]=Ls.y,s[5]=fl.y,s[9]=gi.y,s[2]=Ls.z,s[6]=fl.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],_=n[6],v=n[10],g=n[14],S=n[3],M=n[7],b=n[11],w=n[15],d=s[0],x=s[4],y=s[8],L=s[12],C=s[1],D=s[5],F=s[9],k=s[13],I=s[2],z=s[6],V=s[10],K=s[14],yt=s[3],tt=s[7],H=s[11],U=s[15];return r[0]=o*d+a*C+l*I+c*yt,r[4]=o*x+a*D+l*z+c*tt,r[8]=o*y+a*F+l*V+c*H,r[12]=o*L+a*k+l*K+c*U,r[1]=h*d+f*C+u*I+p*yt,r[5]=h*x+f*D+u*z+p*tt,r[9]=h*y+f*F+u*V+p*H,r[13]=h*L+f*k+u*K+p*U,r[2]=m*d+_*C+v*I+g*yt,r[6]=m*x+_*D+v*z+g*tt,r[10]=m*y+_*F+v*V+g*H,r[14]=m*L+_*k+v*K+g*U,r[3]=S*d+M*C+b*I+w*yt,r[7]=S*x+M*D+b*z+w*tt,r[11]=S*y+M*F+b*V+w*H,r[15]=S*L+M*k+b*K+w*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],_=t[7],v=t[11],g=t[15],S=l*p-c*u,M=a*p-c*f,b=a*u-l*f,w=o*p-c*h,d=o*u-l*h,x=o*f-a*h;return e*(_*S-v*M+g*b)-n*(m*S-v*w+g*d)+s*(m*M-_*w+g*x)-r*(m*b-_*d+v*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],_=t[13],v=t[14],g=t[15],S=e*a-n*o,M=e*l-s*o,b=e*c-r*o,w=n*l-s*a,d=n*c-r*a,x=s*c-r*l,y=h*_-f*m,L=h*v-u*m,C=h*g-p*m,D=f*v-u*_,F=f*g-p*_,k=u*g-p*v,I=S*k-M*F+b*D+w*C-d*L+x*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*k-l*F+c*D)*z,t[1]=(s*F-n*k-r*D)*z,t[2]=(_*x-v*d+g*w)*z,t[3]=(u*d-f*x-p*w)*z,t[4]=(l*C-o*k-c*L)*z,t[5]=(e*k-s*C+r*L)*z,t[6]=(v*b-m*x-g*M)*z,t[7]=(h*x-u*b+p*M)*z,t[8]=(o*F-a*C+c*y)*z,t[9]=(n*C-e*F-r*y)*z,t[10]=(m*d-_*b+g*S)*z,t[11]=(f*b-h*d-p*S)*z,t[12]=(a*L-o*D-l*y)*z,t[13]=(e*D-n*L+s*y)*z,t[14]=(_*M-m*w-v*S)*z,t[15]=(h*w-f*M+u*S)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,m=r*f,_=o*h,v=o*f,g=a*f,S=l*c,M=l*h,b=l*f,w=n.x,d=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(p+b)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(p-b)*d,s[5]=(1-(u+g))*d,s[6]=(v+S)*d,s[7]=0,s[8]=(m+M)*x,s[9]=(v-S)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wr.set(s[0],s[1],s[2]).length(),a=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vi.copy(this);let c=1/o,h=1/a,f=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=f,Vi.elements[9]*=f,Vi.elements[10]*=f,e.setFromRotationMatrix(Vi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ci,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Ci)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Wr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ci,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Ci)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Wr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bc.prototype.isMatrix4=!0;var Pe=bc,wr=new X,Vi=new Pe,$g=new X(0,0,0),Jg=new X(1,1,1),Ls=new X,fl=new X,gi=new X,Dd=new Pe,Nd=new Tn,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jg=0,Ud=new X,Tr=new Tn,as=new Pe,dl=new X,Io=new X,Qg=new X,tv=new Tn,Fd=new X(1,0,0),Od=new X(0,1,0),Bd=new X(0,0,1),zd={type:"added"},ev={type:"removed"},Ar={type:"childadded",child:null},ru={type:"childremoved",child:null},hn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Pi,n=new Tn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new De}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Od,t)}rotateZ(t){return this.rotateOnAxis(Bd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Od,t)}translateZ(t){return this.translateOnAxis(Bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dl.copy(t):dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Io,dl,this.up):as.lookAt(dl,Io,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(as),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ev),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,Qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,tv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new X(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nv={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let v=e.getJointPose(_,n),g=this._getHandJoint(c,_);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},pl={h:0,s:0,l:0};function ou(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=hf(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ou(o,r,t+1/3),this.g=ou(o,r,t),this.b=ou(o,r,t-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return qe.workingToColorSpace(ni.copy(this),t),Math.round(ze(ni.r*255,0,255))*65536+Math.round(ze(ni.g*255,0,255))*256+Math.round(ze(ni.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(ni.copy(this),e);let n=ni.r,s=ni.g,r=ni.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=$e){qe.workingToColorSpace(ni.copy(this),t);let e=ni.r,n=ni.g,s=ni.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(pl);let n=Vo(Ds.h,pl.h,e),s=Vo(Ds.s,pl.s,e),r=Vo(Ds.l,pl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Zt;Zt.NAMES=qp;var jo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new X,ls=new X,au=new X,cs=new X,Er=new X,Cr=new X,kd=new X,lu=new X,cu=new X,hu=new X,uu=new en,fu=new en,du=new en,fs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wi.subVectors(t,e),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wi.subVectors(s,e),ls.subVectors(n,e),au.subVectors(t,e);let o=Wi.dot(Wi),a=Wi.dot(ls),l=Wi.dot(au),c=ls.dot(ls),h=ls.dot(au),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uu.setScalar(0),fu.setScalar(0),du.setScalar(0),uu.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,n),du.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(fu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(t,e,n,s){return Wi.subVectors(n,e),ls.subVectors(t,e),Wi.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Wi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Cr.subVectors(r,n),lu.subVectors(t,n);let l=Er.dot(lu),c=Cr.dot(lu);if(l<=0&&c<=0)return e.copy(n);cu.subVectors(t,s);let h=Er.dot(cu),f=Cr.dot(cu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Er,o);hu.subVectors(t,r);let p=Er.dot(hu),m=Cr.dot(hu);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Cr,a);let v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return kd.subVectors(r,s),a=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(kd,a);let g=1/(v+_+u);return o=_*g,a=u*g,e.copy(n).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),gl.subVectors(this.max,Lo),Rr.subVectors(t.a,Lo),Pr.subVectors(t.b,Lo),Ir.subVectors(t.c,Lo),Ns.subVectors(Pr,Rr),Us.subVectors(Ir,Pr),ir.subVectors(Rr,Ir);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ir.z,ir.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ir.z,0,-ir.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ir.y,ir.x,0];return!pu(e,Rr,Pr,Ir,gl)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Rr,Pr,Ir,gl))?!1:(vl.crossVectors(Ns,Us),e=[vl.x,vl.y,vl.z],pu(e,Rr,Pr,Ir,gl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new X,new X,new X,new X,new X,new X,new X,new X],Xi=new X,ml=new Qi,Rr=new X,Pr=new X,Ir=new X,Ns=new X,Us=new X,ir=new X,Lo=new X,gl=new X,vl=new X,sr=new X;function pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Dn=new X,xl=new jt,iv=0,Nn=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lf,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xl.fromBufferAttribute(this,e),xl.applyMatrix3(t),this.setXY(e,xl.x,xl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):df(t,this.array)}};var Qo=class extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},sv=new Qi,Do=new X,mu=new X,ms=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(mu)),this.expandByPoint(Do.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rv=0,Ei=new Pe,gu=new hn,Lr=new X,vi=new Qi,No=new Qi,Yn=new X,un=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pg(t)?ta:Qo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new De().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return gu.lookAt(t),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Yn.addVectors(vi.min,No.min),vi.expandByPoint(Yn),Yn.addVectors(vi.max,No.max),vi.expandByPoint(Yn)):(vi.expandByPoint(No.min),vi.expandByPoint(No.max))}vi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yn.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(t,c),Yn.add(Lr)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new X,l[L]=new X;let h=new X,f=new X,u=new X,p=new jt,m=new jt,_=new jt,v=new X,g=new X;function S(L,C,D){c[L]=c[C]=c[D]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),m.sub(p),_.sub(p);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(F),a[L].add(v),a[C].add(v),a[D].add(v),l[L].add(g),l[C].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,C=M.length;L<C;++L){let D=M[L],F=D.start,k=D.count;for(let I=F,z=F+k;I<z;I+=3)S(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new X,w=new X,d=new X,x=new X;function y(L){d.fromBufferAttribute(s,L),x.copy(d);let C=a[L];b.copy(C),b.sub(d.multiplyScalar(d.dot(C))).normalize(),w.crossVectors(x,C);let F=w.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,F)}for(let L=0,C=n.count;L<C;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),v=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new Nn(u,h,f)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ai=new X,ea=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ff(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):df(t,this.data.array)}},vu=new X,ov=new X,av=new De,xi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vu.subVectors(n,e).cross(ov.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||av.getNormalMatrix(t),s=this.coplanarPoint(vu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lv=0,Ii=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=oo,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Vu,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_i=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Uo=new X,Nr=new X,Ur=new X,Fr=new jt,Fo=new jt,Zp=new Pe,yl=new X,Oo=new X,_l=new X,Hd=new jt,xu=new jt,Vd=new jt,Li=class extends hn{constructor(t=new _i){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tc(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new ea(n,3,0,!1)),Dr.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new jt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Zp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Ur.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ml(yl.set(-.5,-.5,0),Ur,o,Nr,s,r),Ml(Oo.set(.5,-.5,0),Ur,o,Nr,s,r),Ml(_l.set(.5,.5,0),Ur,o,Nr,s,r),Hd.set(0,0),xu.set(1,0),Vd.set(1,1);let a=t.ray.intersectTriangle(yl,Oo,_l,!1,Uo);if(a===null&&(Ml(Oo.set(-.5,.5,0),Ur,o,Nr,s,r),xu.set(0,1),a=t.ray.intersectTriangle(yl,_l,Oo,!1,Uo),a===null))return;let l=t.ray.origin.distanceTo(Uo);l<t.near||l>t.far||e.push({distance:l,point:Uo.clone(),uv:fs.getInterpolation(Uo,yl,Oo,_l,Hd,xu,Vd,new jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ml(i,t,e,n,s,r){Fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fo.x=r*Fr.x-s*Fr.y,Fo.y=s*Fr.x+r*Fr.y):Fo.copy(Fr),i.copy(t),i.x+=Fo.x,i.y+=Fo.y,i.applyMatrix4(Zp)}var us=new X,yu=new X,bl=new X,Sl=new X,Os=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yu.copy(t).add(e).multiplyScalar(.5),bl.copy(e).sub(t).normalize(),Sl.copy(this.origin).sub(yu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bl),a=Sl.dot(this.direction),l=-Sl.dot(bl),c=Sl.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yu).addScaledVector(bl,u),p}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,_=e.y-o.y,v=e.z-o.z,g=n.x-o.x,S=n.y-o.y,M=n.z-o.z,b=Math.abs(l),w=Math.abs(c),d=Math.abs(h),x,y,L,C,D,F,k,I,z,V,K,yt;if(b>=w&&b>=d?(L=l,F=f,z=m,yt=g,l>=0?(x=c,y=h,C=u,D=p,k=_,I=v,V=S,K=M):(x=h,y=c,C=p,D=u,k=v,I=_,V=M,K=S)):w>=d?(L=c,F=u,z=_,yt=S,c>=0?(x=h,y=l,C=p,D=f,k=v,I=m,V=M,K=g):(x=l,y=h,C=f,D=p,k=m,I=v,V=g,K=M)):(L=h,F=p,z=v,yt=M,h>=0?(x=l,y=c,C=f,D=u,k=m,I=_,V=g,K=S):(x=c,y=l,C=u,D=f,k=_,I=m,V=S,K=g)),L===0)return null;let tt=x/L,H=y/L,U=1/L,bt=C-tt*F,dt=D-H*F,et=k-tt*z,st=I-H*z,it=V-tt*yt,Rt=K-H*yt,j=it*st-Rt*et,Vt=bt*Rt-dt*it,re=et*dt-st*bt;if(s){if(j<0||Vt<0||re<0)return null}else if((j<0||Vt<0||re<0)&&(j>0||Vt>0||re>0))return null;let kt=j+Vt+re;if(kt===0)return null;let Ot=U*(j*F+Vt*z+re*yt);return(kt>0?Ot<0:Ot>0)?null:this.at(Ot/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wd=new Pe,rr=new Os,wl=new ms,Xd=new X,Tl=new X,Al=new X,El=new X,_u=new X,Cl=new X,Yd=new X,Rl=new X,ae=class extends hn{constructor(t=new un,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Cl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(_u.fromBufferAttribute(f,t),o?Cl.addScaledVector(_u,h):Cl.addScaledVector(_u.sub(e),h))}e.add(Cl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(wl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(wl,Xd)===null||rr.origin.distanceToSquared(Xd)>(t.far-t.near)**2))&&(Wd.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Wd),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let v=u[m],g=o[v.materialIndex],S=Math.max(v.start,p.start),M=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let b=S,w=M;b<w;b+=3){let d=a.getX(b),x=a.getX(b+1),y=a.getX(b+2);s=Pl(this,g,t,n,c,h,f,d,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=m,g=_;v<g;v+=3){let S=a.getX(v),M=a.getX(v+1),b=a.getX(v+2);s=Pl(this,o,t,n,c,h,f,S,M,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let v=u[m],g=o[v.materialIndex],S=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let b=S,w=M;b<w;b+=3){let d=b,x=b+1,y=b+2;s=Pl(this,g,t,n,c,h,f,d,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=m,g=_;v<g;v+=3){let S=v,M=v+1,b=v+2;s=Pl(this,o,t,n,c,h,f,S,M,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function cv(i,t,e,n,s,r,o,a){let l;if(t.side===$n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zn,a),l===null)return null;Rl.copy(a),Rl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rl);return c<e.near||c>e.far?null:{distance:c,point:Rl.clone(),object:i}}function Pl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Tl),i.getVertexPosition(l,Al),i.getVertexPosition(c,El);let h=cv(i,t,e,n,Tl,Al,El,Yd);if(h){let f=new X;fs.getBarycoord(Yd,Tl,Al,El,f),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,f,new jt)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,f,new jt)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,f,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new X,materialIndex:0};fs.getNormal(Tl,Al,El,u.normal),h.face=u,h.barycoord=f}return h}var lr=class extends Zn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qn,h=qn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class extends Nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new Pe,qd=new Pe,Il=[],Zd=new Qi,hv=new Pe,Bo=new ae,zo=new ms,fn=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ze(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Zd.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(Zd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),zo.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),qd.multiplyMatrices(n,Or),Bo.matrixWorld=qd,Bo.raycast(t,Il);for(let o=0,a=Il.length;o<a;o++){let l=Il[o];l.instanceId=r,l.object=this,e.push(l)}Il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ze(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Pc,Ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new ms,uv=new jt(.5,.5),Ll=new X,ts=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],v=r[10],g=r[11],S=r[12],M=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,g-m,w-S).normalize(),s[1].setComponents(c+o,p+h,g+m,w+S).normalize(),s[2].setComponents(c+a,p+f,g+_,w+M).normalize(),s[3].setComponents(c-a,p-f,g-_,w-M).normalize(),n)s[4].setComponents(l,u,v,b).normalize(),s[5].setComponents(c-l,p-u,g-v,w-b).normalize();else if(s[4].setComponents(c-l,p-u,g-v,w-b).normalize(),e===Ci)s[5].setComponents(c+l,p+u,g+v,w+b).normalize();else if(e===Wr)s[5].setComponents(l,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=uv.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ll.x=s.normal.x>0?t.max.x:t.min.x,Ll.y=s.normal.y>0?t.max.y:t.min.y,Ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new Pe,ec=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $r=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$d=new Pe,Ru=new Os,Dl=new ms,Nl=new X,cr=class extends hn{constructor(t=new un,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,t.ray.intersectsSphere(Dl)===!1)return;$d.copy(s).invert(),Ru.copy(t.ray).applyMatrix4($d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,_=p;m<_;m++){let v=c.getX(m);Nl.fromBufferAttribute(f,v),Jd(Nl,v,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,_=p;m<_;m++)Nl.fromBufferAttribute(f,m),Jd(Nl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jd(i,t,e,n,s,r,o){let a=Ru.distanceSqToPoint(i);if(a<e){let l=new X;Ru.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends Zn{constructor(t=[],e=dr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends Zn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Zn{constructor(t,e,n=qi,s,r,o,a=qn,l=qn,c,h=ps,f=1){if(h!==ps&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends gs{constructor(t,e=qi,n=dr,s,r,o=qn,a=qn,l,c=ps){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function m(_,v,g,S,M,b,w,d,x,y,L){let C=b/x,D=w/y,F=b/2,k=w/2,I=d/2,z=x+1,V=y+1,K=0,yt=0,tt=new X;for(let H=0;H<V;H++){let U=H*D-k;for(let bt=0;bt<z;bt++){let dt=bt*C-F;tt[_]=dt*S,tt[v]=U*M,tt[g]=I,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[v]=0,tt[g]=d>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(bt/x),f.push(1-H/y),K+=1}}for(let H=0;H<y;H++)for(let U=0;U<x;U++){let bt=u+U+z*H,dt=u+U+z*(H+1),et=u+(U+1)+z*(H+1),st=u+(U+1)+z*H;l.push(bt,dt,st),l.push(dt,et,st),yt+=6}a.addGroup(p,yt,L),p+=yt,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ln=class i extends un{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,_=[],v=n/2,g=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(p,2));function S(){let b=new X,w=new X,d=0,x=(e-t)/n;for(let y=0;y<=r;y++){let L=[],C=y/r,D=C*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,I=k*l+a,z=Math.sin(I),V=Math.cos(I);w.x=D*z,w.y=-C*n+v,w.z=D*V,f.push(w.x,w.y,w.z),b.set(z,x,V).normalize(),u.push(b.x,b.y,b.z),p.push(k,1-C),L.push(m++)}_.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){let C=_[L][y],D=_[L+1][y],F=_[L+1][y+1],k=_[L][y+1];(t>0||L!==0)&&(h.push(C,D,k),d+=3),(e>0||L!==r-1)&&(h.push(D,F,k),d+=3)}c.addGroup(g,d,0),g+=d}function M(b){let w=m,d=new jt,x=new X,y=0,L=b===!0?t:e,C=b===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,v*C,0),u.push(0,C,0),p.push(.5,.5),m++;let D=m;for(let F=0;F<=s;F++){let I=F/s*l+a,z=Math.cos(I),V=Math.sin(I);x.x=L*V,x.y=v*C,x.z=L*z,f.push(x.x,x.y,x.z),u.push(0,C,0),d.x=z*.5+.5,d.y=V*.5*C+.5,p.push(d.x,d.y),m++}for(let F=0;F<s;F++){let k=w+F,I=D+F;b===!0?h.push(I,I+1,k):h.push(I+1,I,k),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new jt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new Pe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ze(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends Mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nc=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jd=new X,Qd=new X,Mu=new pf,bu=new pf,Su=new pf,ic=class extends Mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Qd.subVectors(s[0],s[1]).add(s[0]),c=Qd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),Mu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,v),bu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,v),Su.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,v)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),bu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Su.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Mu.calc(l),bu.calc(l),Su.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function fv(i,t){let e=1-i;return e*e*t}function dv(i,t){return 2*(1-i)*i*t}function pv(i,t){return i*i*t}function Wo(i,t,e,n){return fv(i,t)+dv(i,e)+pv(i,n)}function mv(i,t){let e=1-i;return e*e*e*t}function gv(i,t){let e=1-i;return 3*e*e*i*t}function vv(i,t){return 3*(1-i)*i*i*t}function xv(i,t){return i*i*i*t}function Xo(i,t,e,n,s){return mv(i,t)+gv(i,e)+vv(i,n)+xv(i,s)}var oa=class extends Mi{constructor(t=new jt,e=new jt,n=new jt,s=new jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends Mi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(t,s.x,r.x,o.x,a.x),Xo(t,s.y,r.y,o.y,a.y),Xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Mi{constructor(t=new jt,e=new jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Mi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Mi{constructor(t=new jt,e=new jt,n=new jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Mi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(t,s.x,r.x,o.x),Wo(t,s.y,r.y,o.y),Wo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(tp(a,l.x,c.x,h.x,f.x),tp(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new jt().fromArray(s))}return this}},ep=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:ic,CubicBezierCurve:oa,CubicBezierCurve3:sc,EllipseCurve:Jr,LineCurve:aa,LineCurve3:rc,QuadraticBezierCurve:la,QuadraticBezierCurve3:oc,SplineCurve:ca}),ac=class extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ep[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ep[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ha=class extends ac{constructor(t){super(),this.type="Path",this.currentPoint=new jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new aa(this.currentPoint.clone(),new jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new la(this.currentPoint.clone(),new jt(t,e),new jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new oa(this.currentPoint.clone(),new jt(t,e),new jt(n,s),new jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jr=class extends ha{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ha().fromJSON(s))}return this}};function yv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=wv(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],m=i[u+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ua(r,o,e,a,l,c,0),o}function Kp(i,t,e,n,s){let r;if(s===Uv(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=np(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=np(o/n|0,i[o],i[o+1],r);return r&&Qr(r,r.next)&&(da(r),r=r.next),r}function hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||wn(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ua(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Rv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Mv(i,n,s,r):_v(i)){t.push(l.i,i.i,c.i),da(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bv(hr(i),t),ua(i,t,e,n,s,r,2)):o===2&&Sv(i,t,e,n,s,r):ua(hr(i),t,e,n,s,r,1);break}}}function _v(i){let t=i.prev,e=i,n=i.next;if(wn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&ko(s,a,r,l,o,c,m.x,m.y)&&wn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Mv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),m=Math.min(h,f,u),_=Math.max(a,l,c),v=Math.max(h,f,u),g=Pu(p,m,t,e,n),S=Pu(_,v,t,e,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=g&&b&&b.z<=S;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=v&&M!==s&&M!==o&&ko(a,h,l,f,c,u,M.x,M.y)&&wn(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=p&&b.x<=_&&b.y>=m&&b.y<=v&&b!==s&&b!==o&&ko(a,h,l,f,c,u,b.x,b.y)&&wn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=v&&M!==s&&M!==o&&ko(a,h,l,f,c,u,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=S;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=v&&b!==s&&b!==o&&ko(a,h,l,f,c,u,b.x,b.y)&&wn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qr(n,s)&&Jp(n,e,e.next,s)&&fa(n,s)&&fa(s,n)&&(t.push(n.i,e.i,s.i),da(e),da(e.next),e=i=s),e=e.next}while(e!==i);return hr(e)}function Sv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lv(o,a)){let l=jp(o,a);o=hr(o,o.next),l=hr(l,l.next),ua(o,t,e,n,s,r,0),ua(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function wv(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Kp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Iv(c))}s.sort(Tv);for(let r=0;r<s.length;r++)e=Av(s[r],e);return e}function Tv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Av(i,t){let e=Ev(i,t);if(!e)return t;let n=jp(e,i);return hr(n,n.next),hr(e,e.next)}function Ev(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Qr(i,e))return e;do{if(Qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$p(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);fa(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Cv(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Cv(i,t){return wn(i.prev,i,t.prev)<0&&wn(t.next,i,i.next)<0}function Rv(i,t,e,n){let s=i;do s.z===0&&(s.z=Pu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pv(s)}function Pv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Pu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Iv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $p(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ko(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&$p(i,t,e,n,s,r,o,a)}function Lv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dv(i,t)&&(fa(i,t)&&fa(t,i)&&Nv(i,t)&&(wn(i.prev,i,t.prev)||wn(i,t.prev,t))||Qr(i,t)&&wn(i.prev,i,i.next)>0&&wn(t.prev,t,t.next)>0)}function wn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qr(i,t){return i.x===t.x&&i.y===t.y}function Jp(i,t,e,n){let s=Fl(wn(i,t,e)),r=Fl(wn(i,t,n)),o=Fl(wn(e,n,i)),a=Fl(wn(e,n,t));return!!(s!==r&&o!==a||s===0&&Ul(i,e,t)||r===0&&Ul(i,n,t)||o===0&&Ul(e,i,n)||a===0&&Ul(e,t,n))}function Ul(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fl(i){return i>0?1:i<0?-1:0}function Dv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fa(i,t){return wn(i.prev,i,i.next)<0?wn(i,t,i.next)>=0&&wn(i,i.prev,t)>=0:wn(i,t,i.prev)<0||wn(i,i.next,t)<0}function Nv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jp(i,t){let e=Iu(i.i,i.x,i.y),n=Iu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function np(i,t,e,n){let s=Iu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Iu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lu=class{static triangulate(t,e,n=2){return yv(t,e,n)}},Hr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ip(t),sp(n,t);let o=t.length;e.forEach(ip);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,sp(n,e[l]);let a=Lu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ip(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ne=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],_=[],v=[];for(let g=0;g<h;g++){let S=g*u-o;for(let M=0;M<c;M++){let b=M*f-r;m.push(b,-S,0),_.push(0,0,1),v.push(M/a),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let M=S+c*g,b=S+c*(g+1),w=S+1+c*(g+1),d=S+1+c*g;p.push(M,b,d),p.push(b,w,d)}this.setIndex(p),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pa=class i extends un{constructor(t=new jr([new jt(0,.5),new jt(-.5,-.5),new jt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,m=u.holes;Hr.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,g=m.length;v<g;v++){let S=m[v];Hr.isClockWise(S)===!0&&(m[v]=S.reverse())}let _=Hr.triangulateShape(p,m);for(let v=0,g=m.length;v<g;v++){let S=m[v];p=p.concat(S)}for(let v=0,g=p.length;v<g;v++){let S=p[v];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let v=0,g=_.length;v<g;v++){let S=_[v],M=S[0]+f,b=S[1]+f,w=S[2]+f;n.push(M,b,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Fv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ma=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,u=new X,p=[],m=[],_=[],v=[];for(let g=0;g<=n;g++){let S=[],M=g/n,b=o+M*a,w=t*Math.cos(b),d=Math.sqrt(t*t-w*w),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let L=y/e,C=s+L*r;f.x=-d*Math.cos(C),f.y=w,f.z=d*Math.sin(C),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),v.push(L+x,1-M),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let M=h[g][S+1],b=h[g][S],w=h[g+1][S],d=h[g+1][S+1];(g!==0||o>0)&&p.push(M,b,d),(g!==n-1||l<Math.PI)&&p.push(b,w,d)}this.setIndex(p),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(rp(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function si(i){let t={};for(let e=0;e<i.length;e++){let n=mr(i[e]);for(let s in n)t[s]=n[s]}return t}function rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ov(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var Qp={clone:mr,merge:si},Bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bv,this.fragmentShader=zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=Ov(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new De().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lc=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},In=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gn=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cc=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ur=class extends Ii{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:r=t,a=2*e-n;break;case Cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Eu:o=t,l=2*n-e;break;case Cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,v=_*m,g=-u*v+2*u*_-u*m,S=(1+u)*v+(-1.5-2*u)*_+(-.5+u)*m+1,M=(-1-p)*v+(1.5+p)*_+.5*m,b=p*v-p*_;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+S*o[c+w]+M*o[l+w]+b*o[f+w];return r}},fc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},dc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends Bs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let v=0;v!==a;++v)r[v]=o[c+v]*_+o[l+v]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let _=o[c+m],v=o[l+m],g=p*u+m*2,S=f[g],M=f[g+1],b=t*u+m*2,w=h[b],d=h[b+1],x=Gv(n,e,S,w,s);r[m]=t0(x,_,M,d,v)}return r}};function t0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=t0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=kv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ol(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case $l:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break;case Tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ol(this.settings)&&(op(this.settings.inTangents,t),op(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ol(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ig(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function op(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=$l;var zs=class extends bi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Yo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="color";var gc=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="number";var vc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends bi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Yo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},e0=new yc,_c=class{constructor(t){this.manager=t!==void 0?t:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},va=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wu=new Pe,lp=new X,cp=new X,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bl=new X,zl=new Tn,ji=new X,ya=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bl,zl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Bl,zl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new X,hp=new jt,up=new jt,Bn=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,hp,up),e.subVectors(up,hp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Du=class extends xa{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},eo=class extends to{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fr=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nu=class extends xa{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Di=class extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var zr=-90,kr=1,io=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(zr,kr,t,e);s.layers=this.layers,this.add(s);let r=new Bn(zr,kr,t,e);r.layers=this.layers,this.add(r);let o=new Bn(zr,kr,t,e);o.layers=this.layers,this.add(o);let a=new Bn(zr,kr,t,e);a.layers=this.layers,this.add(a);let l=new Bn(zr,kr,t,e);l.layers=this.layers,this.add(l);let c=new Bn(zr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Mc=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gf="\\[\\]\\.:\\/",Hv=new RegExp("["+gf+"]","g"),vf="[^"+gf+"]",Vv="[^"+gf.replace("\\.","")+"]",Wv=/((?:WC+[\/:])*)/.source.replace("WC",vf),Xv=/(WCOD+)?/.source.replace("WCOD",Vv),Yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),Zv=new RegExp("^"+Wv+Xv+Yv+qv+"$"),Kv=["material","materials","bones","map"],Uu=class{constructor(t,e,n){let s=n||yn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},yn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hv,"")}static parseTrackName(t){let e=Zv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=Uu;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aS=new Float32Array(1);var fp=new Pe,_a=class{constructor(t,e,n=0,s=1/0){this.ray=new Os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fp),this}intersectObject(t,e=!0,n=[]){return Fu(t,this,n,e),n.sort(dp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fu(t[s],this,n,e);return n.sort(dp),n}};function dp(i,t){return i.distance-t.distance}function Fu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Fu(r[o],t,e,!0)}}var so=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sf=class Sf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sf.prototype.isMatrix2=!0;var Ou=Sf;var Ma=class extends Yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function xf(i,t,e,n){let s=$v(n);switch(e){case nf:return i*t;case Pc:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case Ws:return i*t*2/s.components*s.byteLength;case Lc:return i*t*2/s.components*s.byteLength;case sf:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case Dc:return i*t*4/s.components*s.byteLength;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Oc:return Math.max(i,16)*Math.max(t,8)/4;case Nc:case Fc:return Math.max(i,8)*Math.max(t,8)/2;case Bc:case zc:case Gc:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kc:case Pa:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sh:case rh:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ah:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $v(i){switch(i){case ii:case ju:return{byteLength:1,components:1};case lo:case Qu:case Si:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case qi:case Ec:case Ui:return{byteLength:4,components:1};case tf:case ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function S0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jv(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let _=f[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$x=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ly=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,My=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ey=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Oy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,r_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,a_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,v_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,y_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,__=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:Qv,alphahash_pars_fragment:tx,alphamap_fragment:ex,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:fx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:vx,color_fragment:xx,color_pars_fragment:yx,color_pars_vertex:_x,color_vertex:Mx,common:bx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:wx,displacementmap_vertex:Tx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Ex,colorspace_fragment:Cx,colorspace_pars_fragment:Rx,envmap_fragment:Px,envmap_common_pars_fragment:Ix,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Nx,fog_vertex:Ux,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:Bx,gradientmap_pars_fragment:zx,lightmap_pars_fragment:kx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Vx,lights_toon_fragment:Xx,lights_toon_pars_fragment:Yx,lights_phong_fragment:qx,lights_phong_pars_fragment:Zx,lights_physical_fragment:Kx,lights_physical_pars_fragment:$x,lights_fragment_begin:Jx,lights_fragment_maps:jx,lights_fragment_end:Qx,lightprobes_pars_fragment:ty,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:oy,map_particle_fragment:ay,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:hy,morphinstance_vertex:uy,morphcolor_vertex:fy,morphnormal_vertex:dy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:vy,normal_pars_fragment:xy,normal_pars_vertex:yy,normal_vertex:_y,normalmap_pars_fragment:My,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:wy,iridescence_pars_fragment:Ty,opaque_fragment:Ay,packing:Ey,premultiplied_alpha_fragment:Cy,project_vertex:Ry,dithering_fragment:Py,dithering_pars_fragment:Iy,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Uy,shadowmap_vertex:Fy,shadowmask_pars_fragment:Oy,skinbase_vertex:By,skinning_pars_vertex:zy,skinning_vertex:ky,skinnormal_vertex:Gy,specularmap_fragment:Hy,specularmap_pars_fragment:Vy,tonemapping_fragment:Wy,tonemapping_pars_fragment:Xy,transmission_fragment:Yy,transmission_pars_fragment:qy,uv_pars_fragment:Zy,uv_pars_vertex:Ky,uv_vertex:$y,worldpos_vertex:Jy,background_vert:jy,background_frag:Qy,backgroundCube_vert:t_,backgroundCube_frag:e_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distance_vert:o_,distance_frag:a_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:f_,meshbasic_frag:d_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:v_,meshnormal_vert:x_,meshnormal_frag:y_,meshphong_vert:__,meshphong_frag:M_,meshphysical_vert:b_,meshphysical_frag:S_,meshtoon_vert:w_,meshtoon_frag:T_,points_vert:A_,points_frag:E_,shadow_vert:C_,shadow_frag:R_,sprite_vert:P_,sprite_frag:I_},ue={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},ns={basic:{uniforms:si([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:si([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:si([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:si([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:si([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:si([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:si([ue.points,ue.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:si([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:si([ue.common,ue.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:si([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:si([ue.sprite,ue.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:si([ue.common,ue.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:si([ue.lights,ue.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ns.physical={uniforms:si([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var uh={r:0,b:0,g:0},L_=new Pe,w0=new De;w0.set(-1,0,0,0,1,0,0,0,1);function D_(i,t,e,n,s,r){let o=new Zt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let b=S.backgroundBlurriness>0;M=t.get(M,b)}return M}function m(S){let M=!1,b=p(S);b===null?v(o,a):b&&b.isColor&&(v(b,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,M){let b=p(M);b&&b.isCubeTexture?(c===void 0&&(c=new ae(new ke(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:mr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,d,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(w0),c.material.toneMapped=qe.getTransfer(b.colorSpace)!==rn,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ae(new Ne(2,2),new Ae({name:"BackgroundMaterial",uniforms:mr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qe.getTransfer(b.colorSpace)!==rn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function v(S,M){S.getRGB(uh,mf(i)),e.buffers.color.setClear(uh.r,uh.g,uh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,v(o,a)},render:m,addToRenderList:_,dispose:g}}function N_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,F,k,I,z){let V=!1,K=f(D,I,k,F);r!==K&&(r=K,c(r.object)),V=p(D,I,k,z),V&&m(D,I,k,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(D,F,k,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,F,k,I){let z=I.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let K=D.isInstancedMesh===!0?D.id:0,yt=V[K];yt===void 0&&(yt={},V[K]=yt);let tt=yt[k.id];tt===void 0&&(tt={},yt[k.id]=tt);let H=tt[z];return H===void 0&&(H=u(l()),tt[z]=H),H}function u(D){let F=[],k=[],I=[];for(let z=0;z<e;z++)F[z]=0,k[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:I,object:D,attributes:{},index:null}}function p(D,F,k,I){let z=r.attributes,V=F.attributes,K=0,yt=k.getAttributes();for(let tt in yt)if(yt[tt].location>=0){let U=z[tt],bt=V[tt];if(bt===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),U===void 0||U.attribute!==bt||bt&&U.data!==bt.data)return!0;K++}return r.attributesNum!==K||r.index!==I}function m(D,F,k,I){let z={},V=F.attributes,K=0,yt=k.getAttributes();for(let tt in yt)if(yt[tt].location>=0){let U=V[tt];U===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(U=D.instanceColor));let bt={};bt.attribute=U,U&&U.data&&(bt.data=U.data),z[tt]=bt,K++}r.attributes=z,r.attributesNum=K,r.index=I}function _(){let D=r.newAttributes;for(let F=0,k=D.length;F<k;F++)D[F]=0}function v(D){g(D,0)}function g(D,F){let k=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;k[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),z[D]!==F&&(i.vertexAttribDivisor(D,F),z[D]=F)}function S(){let D=r.newAttributes,F=r.enabledAttributes;for(let k=0,I=F.length;k<I;k++)F[k]!==D[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function M(D,F,k,I,z,V,K){K===!0?i.vertexAttribIPointer(D,F,k,z,V):i.vertexAttribPointer(D,F,k,I,z,V)}function b(D,F,k,I){_();let z=I.attributes,V=k.getAttributes(),K=F.defaultAttributeValues;for(let yt in V){let tt=V[yt];if(tt.location>=0){let H=z[yt];if(H===void 0&&(yt==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),yt==="instanceColor"&&D.instanceColor&&(H=D.instanceColor)),H!==void 0){let U=H.normalized,bt=H.itemSize,dt=t.get(H);if(dt===void 0)continue;let et=dt.buffer,st=dt.type,it=dt.bytesPerElement,Rt=st===i.INT||st===i.UNSIGNED_INT||H.gpuType===Ec;if(H.isInterleavedBufferAttribute){let j=H.data,Vt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,re=H.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let kt=0;kt<tt.locationSize;kt++)g(tt.location+kt,j.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let kt=0;kt<tt.locationSize;kt++)v(tt.location+kt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let kt=0;kt<tt.locationSize;kt++)M(tt.location+kt,bt/tt.locationSize,st,U,Vt*it,(re+bt/tt.locationSize*kt)*it,Rt)}else{if(H.isInstancedBufferAttribute){for(let j=0;j<tt.locationSize;j++)g(tt.location+j,H.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let j=0;j<tt.locationSize;j++)v(tt.location+j);i.bindBuffer(i.ARRAY_BUFFER,et);for(let j=0;j<tt.locationSize;j++)M(tt.location+j,bt/tt.locationSize,st,U,bt*it,bt/tt.locationSize*j*it,Rt)}}else if(K!==void 0){let U=K[yt];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(tt.location,U);break;case 3:i.vertexAttrib3fv(tt.location,U);break;case 4:i.vertexAttrib4fv(tt.location,U);break;default:i.vertexAttrib1fv(tt.location,U)}}}}S()}function w(){L();for(let D in n){let F=n[D];for(let k in F){let I=F[k];for(let z in I){let V=I[z];for(let K in V)h(V[K].object),delete V[K];delete I[z]}}delete n[D]}}function d(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let k in F){let I=F[k];for(let z in I){let V=I[z];for(let K in V)h(V[K].object),delete V[K];delete I[z]}}delete n[D.id]}function x(D){for(let F in n){let k=n[F];for(let I in k){let z=k[I];if(z[D.id]===void 0)continue;let V=z[D.id];for(let K in V)h(V[K].object),delete V[K];delete z[D.id]}}}function y(D){for(let F in n){let k=n[F],I=D.isInstancedMesh===!0?D.id:0,z=k[I];if(z!==void 0){for(let V in z){let K=z[V];for(let yt in K)h(K[yt].object),delete K[yt];delete z[V]}delete k[I],Object.keys(k).length===0&&delete n[F]}}}function L(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:d,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function U_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function F_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ii&&x!==Ui&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),d=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:b,maxSamples:w,samples:d}}function O_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xi,a=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!v)r?h(null):c();else{let S=r?0:n,M=S*4,b=g.clippingState||null;l.value=b,b=h(m,u,M,p);for(let w=0;w!==M;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let _=f!==null?f.length:0,v=null;if(_!==0){if(v=l.value,m!==!0||v===null){let g=p+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(v===null||v.length<g)&&(v=new Float32Array(g));for(let M=0,b=p;M!==_;++M,b+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(v,b),v[b+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}var Na=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ke(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:vs});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=Pn),new io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},n0=256,B_=3,z_=20,T0=256,A0=16,k_=3,G_=new X,H_=new Zt,dh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new io(1,10,null),this._boxMesh=new ae(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=G_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(H_));let v=new io(n,s,h);return v.position.copy(a),v.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(n0,uf(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===ao?this._setSize(t.image.length===0?n0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=i0(t,!1,!1),n=Math.log2(t)-B_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=s0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=W_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/A0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-k_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(T0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function i0(i,t,e){return new Na(i,{minFilter:xs,generateMipmaps:t,type:Si,colorSpace:qo,depthBuffer:e})}function Ua(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:Ge.cube_vert,fragmentShader:e,side:$n,blending:vs,depthTest:!1,depthWrite:!1})}function V_(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function W_(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:A0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function X_(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function s0(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function r0(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Y_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===wc||p===Tc)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Na(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===wc||p===Tc,_=p===dr||p===ao;if(m||_){let v=e.get(u),g=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new dh(i)),v=m?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{let S=u.image;return m&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new dh(i)),v=m?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",h),v.texture):null}}}return u}function a(u,p){return p===wc?u.mapping=dr:p===Tc&&(u.mapping=ao),u}function l(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function q_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Go("WebGLRenderer: "+n+" extension not supported."),s}}}function Z_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let v in _)t.update(_[v],i.ARRAY_BUFFER)}function f(m){let _=m.index,v=m.attributes.position,g=0;if(v===void 0)return;let S=_!==null?_.array.length:v.array.length/3-1,M=v.count>=65535?ta:Qo,b=new M(Math.ceil(S/3)*6,1),w=b.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,L=0;y<S;y+=3){let C=x[y+0],D=x[y+1],F=x[y+2];w[L++]=C,w[L++]=D,w[L++]=D,w[L++]=F,w[L++]=F,w[L++]=C}}else{g=v.version;for(let x=0,y=0;x<S;x+=3){let L=x+0,C=x+1,D=x+2;w[y++]=L,w[y++]=C,w[y++]=C,w[y++]=D,w[y++]=D,w[y++]=L}}b.version=g;let d=r.get(m);d&&t.remove(d),r.set(m,b)}function u(m){let _=r.get(m);if(_){let v=m.index;v!==null&&_.version<v.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function K_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let v=0;v<p;v++)_+=u[v];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J_(i,t,e){let n=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let b=a.attributes.position.count*M,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let d=new Float32Array(b*w*4*f),x=new Jo(d,b,w,f);x.type=Ui,x.needsUpdate=!0;let y=M*4;for(let C=0;C<f;C++){let D=v[C],F=g[C],k=S[C],I=b*w*4*C;for(let z=0;z<D.count;z++){let V=z*y;p===!0&&(s.fromBufferAttribute(D,z),d[I+V+0]=s.x,d[I+V+1]=s.y,d[I+V+2]=s.z,d[I+V+3]=0),m===!0&&(s.fromBufferAttribute(F,z),d[I+V+4]=s.x,d[I+V+5]=s.y,d[I+V+6]=s.z,d[I+V+7]=0),_===!0&&(s.fromBufferAttribute(k,z),d[I+V+8]=s.x,d[I+V+9]=s.y,d[I+V+10]=s.z,d[I+V+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new jt(b,w)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function j_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Q_={[Xu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function t1(i,t,e,n,s,r){let o=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new un;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,f),p=new fr(-1,1,1,-1,0,1),m=null,_=null,v=!1,g,S=null,M=[],b=!1;this.setSize=function(w,d){o.setSize(w,d),a!==null&&a.setSize(w,d),l!==null&&l.setSize(w,d);for(let x=0;x<M.length;x++){let y=M[x];y.setSize&&y.setSize(w,d)}},this.setEffects=function(w){M=w,b=M.length>0&&M[0].isRenderPass===!0;let d=o.width,x=o.height;M.length>0&&a===null&&(a=new Kn(d,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(d,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&M.some(L=>L.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new gs(d,x),r===!0&&(c.format=ys,c.type=pr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let L=0;L<M.length;L++){let C=M[L];C.setSize&&C.setSize(d,x),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,d){if(v||w.toneMapping===Ni&&M.length===0)return!1;if(S=d,d!==null){let x=d.width,y=d.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return b===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return b},this.end=function(w,d){w.toneMapping=g,v=!0;let x=o,y=a;for(let L=0;L<M.length;L++){let C=M[L];C.enabled!==!1&&(C.render(w,y,x,d),C.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,f.defines={},qe.getTransfer(m)===rn&&(f.defines.SRGB_TRANSFER="");let L=Q_[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(S),w.render(u,p),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var E0=new Zn,C0=new gs(1,1),R0=new ia(1),P0=new Jo,I0=new Ql,L0=new na,o0=[],a0=[],l0=new Float32Array(16),c0=new Float32Array(9),h0=new Float32Array(4);function uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=o0[s];if(r===void 0&&(r=new Float32Array(s),o0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mh(i,t){let e=a0[t];e===void 0&&(e=new Int32Array(t),a0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),Gn(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),Gn(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),Gn(e,t)}}function r1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;h0.set(n),i.uniformMatrix2fv(this.addr,!1,h0),Gn(e,n)}}function o1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;c0.set(n),i.uniformMatrix3fv(this.addr,!1,c0),Gn(e,n)}}function a1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(kn(e,n))return;l0.set(n),i.uniformMatrix4fv(this.addr,!1,l0),Gn(e,n)}}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),Gn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),Gn(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),Gn(e,t)}}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),Gn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),Gn(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),Gn(e,t)}}function gh(i){return i.version===0&&(i.compareFunction=af,i.needsUpdate=!0),i}function g1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gh(C0):r=E0,e.setTexture2D(t||r,s)}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||I0,s)}function x1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gh(R0):r=L0,e.setTextureCube(t||r,s)}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||P0,s)}function _1(i){switch(i){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return y1}}function M1(i,t){i.uniform1fv(this.addr,t)}function b1(i,t){let e=uo(t,this.size,2);i.uniform2fv(this.addr,e)}function S1(i,t){let e=uo(t,this.size,3);i.uniform3fv(this.addr,e)}function w1(i,t){let e=uo(t,this.size,4);i.uniform4fv(this.addr,e)}function T1(i,t){let e=uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A1(i,t){let e=uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E1(i,t){let e=uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C1(i,t){i.uniform1iv(this.addr,t)}function R1(i,t){i.uniform2iv(this.addr,t)}function P1(i,t){i.uniform3iv(this.addr,t)}function I1(i,t){i.uniform4iv(this.addr,t)}function L1(i,t){i.uniform1uiv(this.addr,t)}function D1(i,t){i.uniform2uiv(this.addr,t)}function N1(i,t){i.uniform3uiv(this.addr,t)}function U1(i,t){i.uniform4uiv(this.addr,t)}function F1(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gh(C0):o=E0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function O1(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||I0,r[o])}function B1(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=gh(R0):o=L0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function z1(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||P0,r[o])}function k1(i){switch(i){case 5126:return M1;case 35664:return b1;case 35665:return S1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return E1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}var Af=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_1(e.type)}},Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k1(e.type)}},Cf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;function u0(i,t){i.seq.push(t),i.map[t.id]=t}function G1(i,t,e){let n=i.name,s=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),o=wf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){u0(e,c===void 0?new Af(a,i,t):new Ef(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Cf(a),u0(e,f)),e=f}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);G1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function f0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var H1=37297,V1=0;function W1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var d0=new De;function X1(i){qe._getMatrix(d0,qe.workingColorSpace,i);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(i)){case Zo:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function p0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+W1(i.getShaderSource(t),a)}else return r}function Y1(i,t){let e=X1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q1={[Xu]:"Linear",[Yu]:"Reinhard",[qu]:"Cineon",[wa]:"ACESFilmic",[Ku]:"AgX",[$u]:"Neutral",[Zu]:"Custom"};function Z1(i,t){let e=q1[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fh=new X;function K1(){qe.getLuminanceCoefficients(fh);let i=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function J1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Da(i){return i!==""}function m0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(i){return i.replace(Q1,tM)}function tM(i,t){let e=Ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rf(e)}var eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(i){return i.replace(eM,nM)}function nM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function x0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var iM={[ba]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function sM(i){return iM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rM={[ao]:"ENVMAP_MODE_REFRACTION"};function oM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aM={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function lM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":aM[i.combine]||"ENVMAP_BLENDING_NONE"}function cM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oM(e),f=lM(e),u=$1(e),p=J1(r),m=s.createProgram(),_,v,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),v.length>0&&(v+=`
`)):(_=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),v=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Ge.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Y1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=Rf(o),o=m0(o,e),o=g0(o,e),a=Rf(a),a=m0(a,e),a=g0(a,e),o=v0(o),a=v0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",e.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=g+_+o,M=g+v+a,b=f0(s,s.VERTEX_SHADER,S),w=f0(s,s.FRAGMENT_SHADER,M);s.attachShader(m,b),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function d(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(w)||"",I=D.trim(),z=F.trim(),V=k.trim(),K=!0,yt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,w);else{let tt=p0(s,b,"vertex"),H=p0(s,w,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+tt+`
`+H)}else I!==""?Ee("WebGLProgram: Program Info Log:",I):(z===""||V==="")&&(yt=!1);yt&&(C.diagnostics={runnable:K,programLog:I,vertexShader:{log:z,prefix:_},fragmentShader:{log:V,prefix:v}})}s.deleteShader(b),s.deleteShader(w),x=new ho(s,m),y=j1(s,m)}let x;this.getUniforms=function(){return x===void 0&&d(this),x};let y;this.getAttributes=function(){return y===void 0&&d(this),y};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,H1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}var hM=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new If(t),e.set(t,n)),n}},If=class{constructor(t){this.id=hM++,this.code=t,this.usedTimes=0}};function uM(i){return i===Ws||i===Pa||i===Ia}function fM(i,t,e,n,s,r){let o=new Zr,a=new Pf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,L,C,D,F){let k=C.fog,I=D.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||z,V),yt=u[x.type],tt=n.precision;x.precision!==null&&(tt=n.getMaxPrecision(x.precision),tt!==x.precision&&Ee("WebGLProgram.getParameters:",x.precision,"not supported, using",tt,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,U=H!==void 0?H.length:0,bt=0;I.morphAttributes.position!==void 0&&(bt=1),I.morphAttributes.normal!==void 0&&(bt=2),I.morphAttributes.color!==void 0&&(bt=3);let dt,et,st,it;if(yt){let ut=ns[yt];dt=ut.vertexShader,et=ut.fragmentShader}else{dt=x.vertexShader,et=x.fragmentShader;let ut=a.getVertexShaderStage(x),q=a.getFragmentShaderStage(x);a.update(x,ut,q),st=ut.id,it=q.id}let Rt=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),Vt=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,kt=!!x.map,Ot=!!x.matcap,Wt=!!K,Ut=Wt&&K.isPMREMTexture===!0,$t=!!x.aoMap,me=!!x.lightMap,fe=!!x.bumpMap&&x.wireframe===!1,Xt=!!x.normalMap,Jt=!!x.displacementMap,le=!!x.emissiveMap,Se=!!x.metalnessMap,_e=!!x.roughnessMap,Me=x.anisotropy>0,Y=x.clearcoat>0,de=x.diffuseRoughness>0,ee=x.dispersion>0,he=x.retroreflectivity>0,Tt=x.iridescence>0,pt=x.sheen>0,St=x.transmission>0,Dt=Me&&!!x.anisotropyMap,P=Y&&!!x.clearcoatMap,T=Y&&!!x.clearcoatNormalMap,$=Y&&!!x.clearcoatRoughnessMap,Et=de&&!!x.diffuseRoughnessMap,rt=Tt&&!!x.iridescenceMap,Bt=Tt&&!!x.iridescenceThicknessMap,zt=pt&&!!x.sheenColorMap,Pt=pt&&!!x.sheenRoughnessMap,It=!!x.specularMap,qt=!!x.specularColorMap,W=!!x.specularIntensityMap,Lt=St&&!!x.transmissionMap,B=St&&!!x.thicknessMap,R=!!x.gradientMap,N=!!x.alphaMap,G=x.alphaTest>0,mt=!!x.alphaHash,nt=!!x.extensions,lt=Ni;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let wt=Ut?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Nt={shaderID:yt,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:et,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:tt,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&D.instanceColor!==null,instancingMorph:Vt&&D.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:Ot,envMap:Wt,envMapMode:Wt&&K.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?wt.length-1:null,envMapSize:Ut?wt[0].width:null,aoMap:$t,lightMap:me,bumpMap:fe,normalMap:Xt,displacementMap:Jt,emissiveMap:le,normalMapObjectSpace:Xt&&x.normalMapType===Fp,normalMapTangentSpace:Xt&&x.normalMapType===co,packedNormalMap:Xt&&x.normalMapType===co&&uM(x.normalMap.format),metalnessMap:Se,roughnessMap:_e,anisotropy:Me,anisotropyMap:Dt,clearcoat:Y,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:de,diffuseRoughnessMap:Et,dispersion:ee,retroreflection:he,iridescence:Tt,iridescenceMap:rt,iridescenceThicknessMap:Bt,sheen:pt,sheenColorMap:zt,sheenRoughnessMap:Pt,specularMap:It,specularColorMap:qt,specularIntensityMap:W,transmission:St,transmissionMap:Lt,thicknessMap:B,gradientMap:R,opaque:x.transparent===!1&&x.blending===oo&&x.alphaToCoverage===!1,alphaMap:N,alphaTest:G,alphaHash:mt,combine:x.combine,mapUv:kt&&p(x.map.channel),aoMapUv:$t&&p(x.aoMap.channel),lightMapUv:me&&p(x.lightMap.channel),bumpMapUv:fe&&p(x.bumpMap.channel),normalMapUv:Xt&&p(x.normalMap.channel),displacementMapUv:Jt&&p(x.displacementMap.channel),emissiveMapUv:le&&p(x.emissiveMap.channel),metalnessMapUv:Se&&p(x.metalnessMap.channel),roughnessMapUv:_e&&p(x.roughnessMap.channel),anisotropyMapUv:Dt&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&p(x.sheenRoughnessMap.channel),specularMapUv:It&&p(x.specularMap.channel),specularColorMapUv:qt&&p(x.specularColorMap.channel),specularIntensityMapUv:W&&p(x.specularIntensityMap.channel),transmissionMapUv:Lt&&p(x.transmissionMap.channel),thicknessMapUv:B&&p(x.thicknessMap.channel),alphaMapUv:N&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Xt||Me),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(kt||N),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:bt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===rn,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&qe.getTransfer(x.emissiveMap.colorSpace)===rn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xe,flipSided:x.side===$n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(v(y,x),g(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function v(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let y=u[x.type],L;if(y){let C=ns[y];L=Qp.clone(C.uniforms)}else L=x.uniforms;return L}function M(x,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new cM(i,y,x,s),c.push(L),h.set(y,L)),L}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function d(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:S,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:d}}function dM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,_,v,g){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:v,group:g},i[t]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=m,S.materialVariant=o(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=v,S.group=g),t++,S}function l(u,p,m,_,v,g,S){S.reversedDepth===!0&&(v=-v);let M=a(u,p,m,_,v,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(u,p,m,_,v,g){let S=a(u,p,m,_,v,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,p){e.length>1&&e.sort(u||pM),n.length>1&&n.sort(p||y0),s.length>1&&s.sort(p||y0)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function mM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _0,i.set(n,[o])):s>=r.length?(o=new _0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Zt};break;case"SpotLight":e={position:new X,direction:new X,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function vM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xM=0;function yM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _M(i){let t=new gM,e=vM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new Pe,o=new Pe;function a(c){let h=0,f=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,m=0,_=0,v=0,g=0,S=0,M=0,b=0,w=0,d=0,x=0,y=0,L=0,C=0;c.sort(yM);for(let F=0,k=c.length;F<k;F++){let I=c[F],z=I.color,V=I.intensity,K=I.distance,yt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ws?yt=I.shadow.map.texture:yt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*V,f+=z.g*V,u+=z.b*V;else if(I.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(I.sh.coefficients[tt],V);C++}else if(I.isSunLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,U=e.get(I);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=U,n.sunShadowMap[m]=yt;let bt=H.getViewportCount();for(let dt=0;dt<bt;dt++)n.sunShadowMatrix[_+dt]=H.getMatrix(dt),n.sunShadowCascade[_+dt]=H._cascadeData[dt];_+=bt,m++}n.sun[p]=tt,p++}else if(I.isDirectionalLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,U=e.get(I);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.directionalShadow[v]=U,n.directionalShadowMap[v]=yt,n.directionalShadowMatrix[v]=I.shadow.matrix,w++}n.directional[v]=tt,v++}else if(I.isSpotLight){let tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(z).multiplyScalar(V),tt.distance=K,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,n.spot[S]=tt;let H=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,H.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[S]=H.matrix,I.castShadow){let U=e.get(I);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,n.spotShadow[S]=U,n.spotShadowMap[S]=yt,x++}S++}else if(I.isRectAreaLight){let tt=t.get(I);tt.color.copy(z).multiplyScalar(V),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=tt,M++}else if(I.isPointLight){let tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){let H=I.shadow,U=e.get(I);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=yt,n.pointShadowMatrix[g]=I.shadow.matrix,d++}n.point[g]=tt,g++}else if(I.isHemisphereLight){let tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar(V),tt.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[b]=tt,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==p||D.directionalLength!==v||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==M||D.hemiLength!==b||D.numSunShadows!==m||D.numDirectionalShadows!==w||D.numPointShadows!==d||D.numSpotShadows!==x||D.numSpotMaps!==y||D.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=v,n.spot.length=S,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=d,n.pointShadowMap.length=d,n.pointShadowMatrix.length=d,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,D.sunLength=p,D.directionalLength=v,D.pointLength=g,D.spotLength=S,D.rectAreaLength=M,D.hemiLength=b,D.numSunShadows=m,D.numDirectionalShadows=w,D.numPointShadows=d,D.numSpotShadows=x,D.numSpotMaps=y,D.numLightProbes=C,n.version=xM++)}function l(c,h){let f=0,u=0,p=0,m=0,_=0,v=0,g=h.matrixWorldInverse;for(let S=0,M=c.length;S<M;S++){let b=c[S];if(b.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(b.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let w=n.hemi[v];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function M0(i){let t=new _M(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function MM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new M0(i),t.set(s,[a])):r>=o.length?(a=new M0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],TM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],b0=new Pe,La=new X,Tf=new X;function AM(i,t,e){let n=new ts,s=new jt,r=new jt,o=new en,a=new cc,l=new hc,c={},h=e.maxTextureSize,f={[zn]:$n,[$n]:zn,[Xe]:Xe},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:bM,fragmentShader:SM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new un;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let g=this.type;this.render=function(d,x,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||d.length===0)return;this.type===gp&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(vs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=d.length;I<z;I++){let V=d[I],K=V.shadow;if(K===void 0){Ee("WebGLShadowMap:",V,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let yt=K.getFrameExtents();s.multiply(yt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/yt.x),s.x=r.x*yt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/yt.y),s.y=r.y*yt.y,K.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=tt,K.map===null||k===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ro){if(V.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Kn(s.x,s.y,{format:Ws,type:Si,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),K.map.texture.name=V.name+".shadowMap",K.map.depthTexture=new gs(s.x,s.y,Ui),K.map.depthTexture.name=V.name+".shadowMapDepth",K.map.depthTexture.format=ps,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=qn,K.map.depthTexture.magFilter=qn}else V.isPointLight?(K.map=new Na(s.x),K.map.depthTexture=new ia(s.x,qi)):(K.map=new Kn(s.x,s.y),K.map.depthTexture=new gs(s.x,s.y,qi)),K.map.depthTexture.name=V.name+".shadowMap",K.map.depthTexture.format=ps,this.type===ba?(K.map.depthTexture.compareFunction=tt?of:rf,K.map.depthTexture.minFilter=Pn,K.map.depthTexture.magFilter=Pn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=qn,K.map.depthTexture.magFilter=qn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let H=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();V.isPointLight!==!0&&K.updateMatrices(V,y);let U=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:y.layers;for(let bt=0;bt<H;bt++){let dt=K.getCamera(bt);if(V.isPointLight){let et=K.camera,st=K.matrix,it=V.distance||et.far;it!==et.far&&(et.far=it,et.updateProjectionMatrix()),La.setFromMatrixPosition(V.matrixWorld),et.position.copy(La),Tf.copy(et.position),Tf.add(wM[bt]),et.up.copy(TM[bt]),et.lookAt(Tf),et.updateMatrixWorld(),st.makeTranslation(-La.x,-La.y,-La.z),b0.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),K._frustum.setFromProjectionMatrix(b0,et.coordinateSystem,et.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(K.map),i.clear());let et=K.getViewport(bt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(o)}n=K.getFrustum(bt),b(x,y,dt,V,U,this.type)}K.isPointLightShadow!==!0&&this.type===ro&&S(K,y),K.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(L,C,D)};function S(d,x){let y=t.update(_);u.defines.VSM_SAMPLES!==d.blurSamples&&(u.defines.VSM_SAMPLES=d.blurSamples,p.defines.VSM_SAMPLES=d.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),d.mapPass===null?d.mapPass=new Kn(s.x,s.y,{format:Ws,type:Si}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),u.uniforms.shadow_pass.value=d.map.depthTexture,u.uniforms.resolution.value.set(d.map.width,d.map.height),u.uniforms.radius.value=d.radius,i.setRenderTarget(d.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),p.uniforms.shadow_pass.value=d.mapPass.texture,p.uniforms.resolution.value.set(d.map.width,d.map.height),p.uniforms.radius.value=d.radius,i.setRenderTarget(d.map),i.clear(),i.renderBufferDirect(x,null,y,p,_,null)}function M(d,x,y,L){let C=null,D=y.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(D!==void 0)C=D;else if(C=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,k=x.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let z=I[k];z===void 0&&(z=C.clone(),I[k]=z,x.addEventListener("dispose",w)),C=z}if(C.visible=x.visible,C.wireframe=x.wireframe,L===ro?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=y}return C}function b(d,x,y,L,C,D){if(d.visible===!1)return;if(d.layers.test(C)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&D===ro)&&(!d.frustumCulled||d.intersectsFrustum(n))){d.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,d.matrixWorld);let I=t.update(d),z=d.material;if(Array.isArray(z)){let V=I.groups;for(let K=0,yt=V.length;K<yt;K++){let tt=V[K],H=z[tt.materialIndex];if(H&&H.visible){let U=M(d,H,L,D);d.onBeforeShadow(i,d,x,y,I,U,tt),i.renderBufferDirect(y,null,I,U,d,tt),d.onAfterShadow(i,d,x,y,I,U,tt)}}}else if(z.visible){let V=M(d,z,L,D);d.onBeforeShadow(i,d,x,y,I,V,null),i.renderBufferDirect(y,null,I,V,d,null),d.onAfterShadow(i,d,x,y,I,V,null)}}let k=d.children;for(let I=0,z=k.length;I<z;I++)b(k[I],x,y,L,C,D)}function w(d){d.target.removeEventListener("dispose",w);for(let y in c){let L=c[y],C=d.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function EM(i,t){function e(){let W=!1,Lt=new en,B=null,R=new en(0,0,0,0);return{setMask:function(N){B!==N&&!W&&(i.colorMask(N,N,N,N),B=N)},setLocked:function(N){W=N},setClear:function(N,G,mt,nt,lt){lt===!0&&(N*=nt,G*=nt,mt*=nt),Lt.set(N,G,mt,nt),R.equals(Lt)===!1&&(i.clearColor(N,G,mt,nt),R.copy(Lt))},reset:function(){W=!1,B=null,R.set(-1,0,0,0)}}}function n(){let W=!1,Lt=!1,B=null,R=null,N=null;return{setReversed:function(G){if(Lt!==G){let mt=t.get("EXT_clip_control");G?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),Lt=G;let nt=N;N=null,this.setClear(nt)}},getReversed:function(){return Lt},setTest:function(G){G?j(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(G){B!==G&&!W&&(i.depthMask(G),B=G)},setFunc:function(G){if(Lt&&(G=Yp[G]),R!==G){switch(G){case Hl:i.depthFunc(i.NEVER);break;case Vl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Xl:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=G}},setLocked:function(G){W=G},setClear:function(G){N!==G&&(N=G,Lt&&(G=1-G),i.clearDepth(G))},reset:function(){W=!1,B=null,R=null,N=null,Lt=!1}}}function s(){let W=!1,Lt=null,B=null,R=null,N=null,G=null,mt=null,nt=null,lt=null;return{setTest:function(wt){W||(wt?j(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(wt){Lt!==wt&&!W&&(i.stencilMask(wt),Lt=wt)},setFunc:function(wt,Nt,ut){(B!==wt||R!==Nt||N!==ut)&&(i.stencilFunc(wt,Nt,ut),B=wt,R=Nt,N=ut)},setOp:function(wt,Nt,ut){(G!==wt||mt!==Nt||nt!==ut)&&(i.stencilOp(wt,Nt,ut),G=wt,mt=Nt,nt=ut)},setLocked:function(wt){W=wt},setClear:function(wt){lt!==wt&&(i.clearStencil(wt),lt=wt)},reset:function(){W=!1,Lt=null,B=null,R=null,N=null,G=null,mt=null,nt=null,lt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],_=null,v=!1,g=null,S=null,M=null,b=null,w=null,d=null,x=null,y=new Zt(0,0,0),L=0,C=!1,D=null,F=null,k=null,I=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,yt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),K=yt>=1):tt.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),K=yt>=2);let H=null,U={},bt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),et=new en().fromArray(bt),st=new en().fromArray(dt);function it(W,Lt,B,R){let N=new Uint8Array(4),G=i.createTexture();i.bindTexture(W,G),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<B;mt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(Lt+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return G}let Rt={};Rt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Vr),fe(!1),Xt(Bu),j(i.CULL_FACE),$t(vs);function j(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function Vt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function re(W,Lt){return u[W]!==Lt?(i.bindFramebuffer(W,Lt),u[W]=Lt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Lt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function kt(W,Lt){let B=m,R=!1;if(W){B=p.get(Lt),B===void 0&&(B=[],p.set(Lt,B));let N=W.textures;if(B.length!==N.length||B[0]!==i.COLOR_ATTACHMENT0){for(let G=0,mt=N.length;G<mt;G++)B[G]=i.COLOR_ATTACHMENT0+G;B.length=N.length,R=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,R=!0);R&&i.drawBuffers(B)}function Ot(W){return _!==W?(i.useProgram(W),_=W,!0):!1}let Wt={[Vs]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};Wt[yp]=i.MIN,Wt[_p]=i.MAX;let Ut={[Mp]:i.ZERO,[Sa]:i.ONE,[bp]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[wp]:i.DST_ALPHA,[Sp]:i.ONE_MINUS_SRC_COLOR,[Vu]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Ip]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(W,Lt,B,R,N,G,mt,nt,lt,wt){if(W===vs){v===!0&&(Vt(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),W!==Gu){if(W!==g||wt!==C){if((S!==Vs||w!==Vs)&&(i.blendEquation(i.FUNC_ADD),S=Vs,w=Vs),wt)switch(W){case oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",W);break}else switch(W){case oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",W);break}M=null,b=null,d=null,x=null,y.set(0,0,0),L=0,g=W,C=wt}return}N=N||Lt,G=G||B,mt=mt||R,(Lt!==S||N!==w)&&(i.blendEquationSeparate(Wt[Lt],Wt[N]),S=Lt,w=N),(B!==M||R!==b||G!==d||mt!==x)&&(i.blendFuncSeparate(Ut[B],Ut[R],Ut[G],Ut[mt]),M=B,b=R,d=G,x=mt),(nt.equals(y)===!1||lt!==L)&&(i.blendColor(nt.r,nt.g,nt.b,lt),y.copy(nt),L=lt),g=W,C=!1}function me(W,Lt){W.side===Xe?Vt(i.CULL_FACE):j(i.CULL_FACE);let B=W.side===$n;Lt&&(B=!B),fe(B),W.blending===oo&&W.transparent===!1?$t(vs):$t(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let R=W.stencilWrite;a.setTest(R),R&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),le(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(W){D!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),D=W)}function Xt(W){W!==pp?(j(i.CULL_FACE),W!==F&&(W===Bu?i.cullFace(i.BACK):W===mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),F=W}function Jt(W){W!==k&&(K&&i.lineWidth(W),k=W)}function le(W,Lt,B){W?(j(i.POLYGON_OFFSET_FILL),(I!==Lt||z!==B)&&(I=Lt,z=B,o.getReversed()&&(Lt=-Lt,B=-B),i.polygonOffset(Lt,B))):Vt(i.POLYGON_OFFSET_FILL)}function Se(W){W?j(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function _e(W){W===void 0&&(W=i.TEXTURE0+V-1),H!==W&&(i.activeTexture(W),H=W)}function Me(W,Lt,B){B===void 0&&(H===null?B=i.TEXTURE0+V-1:B=H);let R=U[B];R===void 0&&(R={type:void 0,texture:void 0},U[B]=R),(R.type!==W||R.texture!==Lt)&&(H!==B&&(i.activeTexture(B),H=B),i.bindTexture(W,Lt||Rt[W]),R.type=W,R.texture=Lt)}function Y(){let W=U[H];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function he(){try{i.texSubImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function Dt(){try{i.texStorage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function P(){try{i.texStorage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function T(){try{i.texImage2D(...arguments)}catch(W){Re("WebGLState:",W)}}function $(){try{i.texImage3D(...arguments)}catch(W){Re("WebGLState:",W)}}function Et(W){return f[W]!==void 0?f[W]:i.getParameter(W)}function rt(W,Lt){f[W]!==Lt&&(i.pixelStorei(W,Lt),f[W]=Lt)}function Bt(W){et.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),et.copy(W))}function zt(W){st.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),st.copy(W))}function Pt(W,Lt){let B=c.get(Lt);B===void 0&&(B=new WeakMap,c.set(Lt,B));let R=B.get(W);R===void 0&&(R=i.getUniformBlockIndex(Lt,W.name),i.uniformBlockBinding(Lt,R,R),B.set(W,R))}function It(W,Lt,B){let N=c.get(Lt).get(W);l[N]!==B&&(i.bindBufferBase(i.UNIFORM_BUFFER,N,B),l[N]=B)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,U={},u={},l={},p=new WeakMap,m=[],_=null,v=!1,g=null,S=null,M=null,b=null,w=null,d=null,x=null,y=new Zt(0,0,0),L=0,C=!1,D=null,F=null,k=null,I=null,z=null,et.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:Vt,bindFramebuffer:re,drawBuffers:kt,useProgram:Ot,setBlending:$t,setMaterial:me,setFlipSided:fe,setCullFace:Xt,setLineWidth:Jt,setPolygonOffset:le,setScissorTest:Se,activeTexture:_e,bindTexture:Me,unbindTexture:Y,compressedTexImage2D:de,compressedTexImage3D:ee,texImage2D:T,texImage3D:$,pixelStorei:rt,getParameter:Et,updateUBOMapping:Pt,uniformBlockBinding:It,texStorage2D:Dt,texStorage3D:P,texSubImage2D:he,texSubImage3D:Tt,compressedTexSubImage2D:pt,compressedTexSubImage3D:St,scissor:Bt,viewport:zt,reset:qt}}function CM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return v?new OffscreenCanvas(P,T):Ko("canvas")}function S(P,T,$){let Et=1,rt=Dt(P);if((rt.width>$||rt.height>$)&&(Et=$/Math.max(rt.width,rt.height)),Et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Bt=Math.floor(Et*rt.width),zt=Math.floor(Et*rt.height);u===void 0&&(u=g(Bt,zt));let Pt=T?g(Bt,zt):u;return Pt.width=Bt,Pt.height=zt,Pt.getContext("2d").drawImage(P,0,0,Bt,zt),Ee("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Bt+"x"+zt+")."),Pt}else return"data"in P&&Ee("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function M(P){return P.generateMipmaps}function b(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function d(P,T,$,Et,rt,Bt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let zt;Et&&(zt=t.get("EXT_texture_norm16"),zt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Pt=T;if(T===i.RED&&($===i.FLOAT&&(Pt=i.R32F),$===i.HALF_FLOAT&&(Pt=i.R16F),$===i.UNSIGNED_BYTE&&(Pt=i.R8),$===i.UNSIGNED_SHORT&&zt&&(Pt=zt.R16_EXT),$===i.SHORT&&zt&&(Pt=zt.R16_SNORM_EXT)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(Pt=i.R8UI),$===i.UNSIGNED_SHORT&&(Pt=i.R16UI),$===i.UNSIGNED_INT&&(Pt=i.R32UI),$===i.BYTE&&(Pt=i.R8I),$===i.SHORT&&(Pt=i.R16I),$===i.INT&&(Pt=i.R32I)),T===i.RG&&($===i.FLOAT&&(Pt=i.RG32F),$===i.HALF_FLOAT&&(Pt=i.RG16F),$===i.UNSIGNED_BYTE&&(Pt=i.RG8),$===i.UNSIGNED_SHORT&&zt&&(Pt=zt.RG16_EXT),$===i.SHORT&&zt&&(Pt=zt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(Pt=i.RG8UI),$===i.UNSIGNED_SHORT&&(Pt=i.RG16UI),$===i.UNSIGNED_INT&&(Pt=i.RG32UI),$===i.BYTE&&(Pt=i.RG8I),$===i.SHORT&&(Pt=i.RG16I),$===i.INT&&(Pt=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(Pt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(Pt=i.RGB16UI),$===i.UNSIGNED_INT&&(Pt=i.RGB32UI),$===i.BYTE&&(Pt=i.RGB8I),$===i.SHORT&&(Pt=i.RGB16I),$===i.INT&&(Pt=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(Pt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(Pt=i.RGBA16UI),$===i.UNSIGNED_INT&&(Pt=i.RGBA32UI),$===i.BYTE&&(Pt=i.RGBA8I),$===i.SHORT&&(Pt=i.RGBA16I),$===i.INT&&(Pt=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_SHORT&&zt&&(Pt=zt.RGB16_EXT),$===i.SHORT&&zt&&(Pt=zt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(Pt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(Pt=i.R11F_G11F_B10F)),T===i.RGBA){let It=Bt?Zo:qe.getTransfer(rt);$===i.FLOAT&&(Pt=i.RGBA32F),$===i.HALF_FLOAT&&(Pt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(Pt=It===rn?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&zt&&(Pt=zt.RGBA16_EXT),$===i.SHORT&&zt&&(Pt=zt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(Pt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(Pt=i.RGB5_A1)}return(Pt===i.R16F||Pt===i.R32F||Pt===i.RG16F||Pt===i.RG32F||Pt===i.RGBA16F||Pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Pt}function x(P,T){let $;return P?T===null||T===qi||T===pr?$=i.DEPTH24_STENCIL8:T===Ui?$=i.DEPTH32F_STENCIL8:T===lo&&($=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===pr?$=i.DEPTH_COMPONENT24:T===Ui?$=i.DEPTH_COMPONENT32F:T===lo&&($=i.DEPTH_COMPONENT16),$}function y(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==qn&&P.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);n.get(P).__ref=T,m.add(T),_.register(P,T,T)}function C(P){let T=n.get(P).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function D(P){k(P.target)}function F(P){I(P.target)}function k(P){P.removeEventListener("dispose",D),C(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function I(P){P.removeEventListener("dispose",F),C(P),yt(P)}function z(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):k(T))}m.clear(),f.clear()}function V(P){let T=n.get(P);if(T.__webglInit===void 0)return;let $=P.source,Et=p.get($);if(Et){let rt=Et[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&K(P),Object.keys(Et).length===0&&p.delete($)}n.remove(P)}function K(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let $=P.source,Et=p.get($);delete Et[T.__cacheKey],o.memory.textures--}function yt(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&k($),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let Bt=0;Bt<T.__webglFramebuffer[rt].length;Bt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][Bt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Et=P.textures;for(let rt=0,Bt=Et.length;rt<Bt;rt++){let zt=n.get(Et[rt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(Et[rt])}n.remove(P)}let tt=0;function H(){tt=0}function U(){return tt}function bt(P){tt=P}function dt(){let P=tt;return P>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,P}function et(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function st(P,T){let $=n.get(P);if(P.isVideoTexture&&pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let Et=P.image;if(Et===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{me($,P,T);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function it(P,T){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){me($,P,T);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function Rt(P,T){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){me($,P,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function j(P,T){let $=n.get(P);if(P.version>0&&$.__version!==P.version){fe($,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let Vt={[Ri]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},re={[qn]:i.NEAREST,[Np]:i.NEAREST_MIPMAP_NEAREST,[Ta]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},kt={[Bp]:i.NEVER,[af]:i.ALWAYS,[zp]:i.LESS,[rf]:i.LEQUAL,[kp]:i.EQUAL,[of]:i.GEQUAL,[Gp]:i.GREATER,[Hp]:i.NOTEQUAL};function Ot(P,T){if(T.type===Ui&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Pn||T.magFilter===Ac||T.magFilter===Ta||T.magFilter===xs||T.minFilter===Pn||T.minFilter===Ac||T.minFilter===Ta||T.minFilter===xs)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Vt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Vt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Vt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qn||T.minFilter!==Ta&&T.minFilter!==xs||T.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(P,T){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),L(T));let Et=T.source,rt=p.get(Et);rt===void 0&&(rt={},p.set(Et,rt));let Bt=et(T);if(Bt!==P.__cacheKey){rt[Bt]===void 0&&(rt[Bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),rt[Bt].usedTimes++;let zt=rt[P.__cacheKey];zt!==void 0&&(rt[P.__cacheKey].usedTimes--,zt.usedTimes===0&&K(T)),P.__cacheKey=Bt,P.__webglTexture=rt[Bt].texture}return $}function Ut(P,T,$){return Math.floor(Math.floor(P/$)/T)}function $t(P,T,$,Et){let Bt=P.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,Et,T.data);else{Bt.sort((W,Lt)=>W.start-Lt.start);let zt=0;for(let W=1;W<Bt.length;W++){let Lt=Bt[zt],B=Bt[W],R=Lt.start+Lt.count,N=Ut(B.start,T.width,4),G=Ut(Lt.start,T.width,4);B.start<=R+1&&N===G&&Ut(B.start+B.count-1,T.width,4)===N?Lt.count=Math.max(Lt.count,B.start+B.count-Lt.start):(++zt,Bt[zt]=B)}Bt.length=zt+1;let Pt=e.getParameter(i.UNPACK_ROW_LENGTH),It=e.getParameter(i.UNPACK_SKIP_PIXELS),qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let W=0,Lt=Bt.length;W<Lt;W++){let B=Bt[W],R=Math.floor(B.start/4),N=Math.ceil(B.count/4),G=R%T.width,mt=Math.floor(R/T.width),nt=N,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,G,mt,nt,lt,$,Et,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function me(P,T,$){let Et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Et=i.TEXTURE_3D);let rt=Wt(P,T),Bt=T.source;e.bindTexture(Et,P.__webglTexture,i.TEXTURE0+$);let zt=n.get(Bt);if(Bt.version!==zt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=qe.getPrimaries(qe.workingColorSpace),wt=T.colorSpace===_s?null:qe.getPrimaries(T.colorSpace),Nt=T.colorSpace===_s||lt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let It=S(T.image,!1,s.maxTextureSize);It=St(T,It);let qt=r.convert(T.format,T.colorSpace),W=r.convert(T.type),Lt=d(T.internalFormat,qt,W,T.normalized,T.colorSpace,T.isVideoTexture);Ot(Et,T);let B,R=T.mipmaps,N=T.isVideoTexture!==!0,G=zt.__version===void 0||rt===!0,mt=Bt.dataReady,nt=y(T,It);if(T.isDepthTexture)Lt=x(T.format===ys,T.type),G&&(N?e.texStorage2D(i.TEXTURE_2D,1,Lt,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,Lt,It.width,It.height,0,qt,W,null));else if(T.isDataTexture)if(R.length>0){N&&G&&e.texStorage2D(i.TEXTURE_2D,nt,Lt,R[0].width,R[0].height);for(let lt=0,wt=R.length;lt<wt;lt++)B=R[lt],N?mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,B.width,B.height,qt,W,B.data):e.texImage2D(i.TEXTURE_2D,lt,Lt,B.width,B.height,0,qt,W,B.data);T.generateMipmaps=!1}else N?(G&&e.texStorage2D(i.TEXTURE_2D,nt,Lt,It.width,It.height),mt&&$t(T,It,qt,W)):e.texImage2D(i.TEXTURE_2D,0,Lt,It.width,It.height,0,qt,W,It.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Lt,R[0].width,R[0].height,It.depth);for(let lt=0,wt=R.length;lt<wt;lt++)if(B=R[lt],T.format!==Zi)if(qt!==null)if(N){if(mt)if(T.layerUpdates.size>0){let Nt=xf(B.width,B.height,T.format,T.type);for(let ut of T.layerUpdates){let q=B.data.subarray(ut*Nt/B.data.BYTES_PER_ELEMENT,(ut+1)*Nt/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,ut,B.width,B.height,1,qt,q)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,B.width,B.height,It.depth,qt,B.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Lt,B.width,B.height,It.depth,0,B.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,B.width,B.height,It.depth,qt,W,B.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Lt,B.width,B.height,It.depth,0,qt,W,B.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{N&&G&&e.texStorage2D(i.TEXTURE_2D,nt,Lt,R[0].width,R[0].height);for(let lt=0,wt=R.length;lt<wt;lt++)B=R[lt],T.format!==Zi?qt!==null?N?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,B.width,B.height,qt,B.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Lt,B.width,B.height,0,B.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,B.width,B.height,qt,W,B.data):e.texImage2D(i.TEXTURE_2D,lt,Lt,B.width,B.height,0,qt,W,B.data)}else if(T.isDataArrayTexture)if(N){if(G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,Lt,It.width,It.height,It.depth),mt)if(T.layerUpdates.size>0){let lt=xf(It.width,It.height,T.format,T.type);for(let wt of T.layerUpdates){let Nt=It.data.subarray(wt*lt/It.data.BYTES_PER_ELEMENT,(wt+1)*lt/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,It.width,It.height,1,qt,W,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,qt,W,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,It.width,It.height,It.depth,0,qt,W,It.data);else if(T.isData3DTexture)N?(G&&e.texStorage3D(i.TEXTURE_3D,nt,Lt,It.width,It.height,It.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,qt,W,It.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,It.width,It.height,It.depth,0,qt,W,It.data);else if(T.isFramebufferTexture){if(G)if(N)e.texStorage2D(i.TEXTURE_2D,nt,Lt,It.width,It.height);else{let lt=It.width,wt=It.height;for(let Nt=0;Nt<nt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Lt,lt,wt,0,qt,W,null),lt>>=1,wt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),It.parentNode!==lt){lt.appendChild(It),f.add(T),lt.onpaint=wt=>{let Nt=wt.changedElements;for(let ut of f)Nt.includes(ut.image)&&(ut.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,It);else{let Nt=i.RGBA,ut=i.RGBA,q=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Nt,ut,q,It)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(R.length>0){if(N&&G){let lt=Dt(R[0]);e.texStorage2D(i.TEXTURE_2D,nt,Lt,lt.width,lt.height)}for(let lt=0,wt=R.length;lt<wt;lt++)B=R[lt],N?mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,qt,W,B):e.texImage2D(i.TEXTURE_2D,lt,Lt,qt,W,B);T.generateMipmaps=!1}else if(N){if(G){let lt=Dt(It);e.texStorage2D(i.TEXTURE_2D,nt,Lt,lt.width,lt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,W,It)}else e.texImage2D(i.TEXTURE_2D,0,Lt,qt,W,It);M(T)&&T.mipmapsAutoUpdate===!0&&b(Et),zt.__version=Bt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function fe(P,T,$){if(T.image.length!==6)return;let Et=Wt(P,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let Bt=n.get(rt);if(rt.version!==Bt.__version||Et===!0){e.activeTexture(i.TEXTURE0+$);let zt=qe.getPrimaries(qe.workingColorSpace),Pt=T.colorSpace===_s?null:qe.getPrimaries(T.colorSpace),It=T.colorSpace===_s||zt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let qt=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,Lt=[];for(let ut=0;ut<6;ut++)!qt&&!W?Lt[ut]=S(T.image[ut],!0,s.maxCubemapSize):Lt[ut]=W?T.image[ut].image:T.image[ut],Lt[ut]=St(T,Lt[ut]);let B=Lt[0],R=r.convert(T.format,T.colorSpace),N=r.convert(T.type),G=d(T.internalFormat,R,N,T.normalized,T.colorSpace),mt=T.isVideoTexture!==!0,nt=Bt.__version===void 0||Et===!0,lt=rt.dataReady,wt=y(T,B);Ot(i.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(G=x(T.format===ys,T.type),nt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,G,B.width,B.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,G,B.width,B.height,0,R,N,null)}else if(qt){mt&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,G,B.width,B.height);for(let ut=0;ut<6;ut++){Nt=Lt[ut].mipmaps;for(let q=0;q<Nt.length;q++){let vt=Nt[q];T.format!==Zi?R!==null?mt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q,0,0,vt.width,vt.height,R,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q,G,vt.width,vt.height,0,vt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q,0,0,vt.width,vt.height,R,N,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q,G,vt.width,vt.height,0,R,N,vt.data)}}}else{if(Nt=T.mipmaps,mt&&nt){Nt.length>0&&wt++;let ut=Dt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,G,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(W){mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Lt[ut].width,Lt[ut].height,R,N,Lt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,G,Lt[ut].width,Lt[ut].height,0,R,N,Lt[ut].data);for(let q=0;q<Nt.length;q++){let ct=Nt[q].image[ut].image;mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q+1,0,0,ct.width,ct.height,R,N,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q+1,G,ct.width,ct.height,0,R,N,ct.data)}}else{mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,R,N,Lt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,G,R,N,Lt[ut]);for(let q=0;q<Nt.length;q++){let vt=Nt[q];mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q+1,0,0,R,N,vt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,q+1,G,R,N,vt.image[ut])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Bt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Xt(P,T,$,Et,rt,Bt){let zt=r.convert($.format,$.colorSpace),Pt=r.convert($.type),It=d($.internalFormat,zt,Pt,$.normalized,$.colorSpace),qt=n.get(T),W=n.get($);if(W.__renderTarget=T,!qt.__hasExternalTextures){let Lt=Math.max(1,T.width>>Bt),B=Math.max(1,T.height>>Bt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Bt,It,Lt,B,T.depth,0,zt,Pt,null):e.texImage2D(rt,Bt,It,Lt,B,0,zt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,rt,W.__webglTexture,0,he(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,rt,W.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(P,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let Et=T.depthTexture,rt=Et&&Et.isDepthTexture?Et.type:null,Bt=x(T.stencilBuffer,rt),zt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(T),Bt,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(T),Bt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,P)}else{let Et=T.textures;for(let rt=0;rt<Et.length;rt++){let Bt=Et[rt],zt=r.convert(Bt.format,Bt.colorSpace),Pt=r.convert(Bt.type),It=d(Bt.internalFormat,zt,Pt,Bt.normalized,Bt.colorSpace);Tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(T),It,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(T),It,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,It,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(P,T,$){let Et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let Bt=Et?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||Bt.width!==T.width||Bt.height!==T.height)&&(Bt.width=T.width,Bt.height=T.height,T.depthTexture.needsUpdate=!0),Et?j(T.depthTexture,0):st(T.depthTexture,0);let zt=rt.__webglTexture,Pt=he(T),It=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,qt=T.depthTexture.format===ys?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ps)Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,It,zt,0,Pt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,It,zt,0);else if(T.depthTexture.format===ys)Tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,It,zt,0,Pt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,It,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(P){let T=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Et=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Et){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Et.removeEventListener("dispose",rt)};Et.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=Et}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let Et=0;Et<6;Et++)le(T.__webglFramebuffer[Et],P,Et);else P.texture.mipmaps.length>0?le(T.__webglFramebuffer[0],P,0):le(T.__webglFramebuffer,P,0);else if($){T.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Et]),T.__webglDepthbuffer[Et]===void 0)T.__webglDepthbuffer[Et]=i.createRenderbuffer(),Jt(T.__webglDepthbuffer[Et],P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Bt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Jt(T.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(P,T,$){let Et=n.get(P);T!==void 0&&Xt(Et.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Se(P)}function Me(P){let T=P.texture,$=n.get(P),Et=n.get(T);P.addEventListener("dispose",F),L(P);let rt=P.textures,Bt=P.isWebGLCubeRenderTarget===!0,zt=rt.length>1;if(zt||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=T.version,o.memory.textures++),Bt){$.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(T.mipmaps.length>0){$.__webglFramebuffer[Pt]=[];for(let It=0;It<T.mipmaps.length;It++)$.__webglFramebuffer[Pt][It]=i.createFramebuffer()}else $.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)$.__webglFramebuffer[Pt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(zt)for(let Pt=0,It=rt.length;Pt<It;Pt++){let qt=n.get(rt[Pt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Tt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Pt=0;Pt<rt.length;Pt++){let It=rt[Pt];$.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Pt]);let qt=r.convert(It.format,It.colorSpace),W=r.convert(It.type),Lt=d(It.internalFormat,qt,W,It.normalized,It.colorSpace,P.isXRRenderTarget===!0),B=he(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,B,Lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,$.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,T);for(let Pt=0;Pt<6;Pt++)if(T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)Xt($.__webglFramebuffer[Pt][It],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,It);else Xt($.__webglFramebuffer[Pt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);M(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let Pt=0,It=rt.length;Pt<It;Pt++){let qt=rt[Pt],W=n.get(qt),Lt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,W.__webglTexture),Ot(Lt,qt),Xt($.__webglFramebuffer,P,qt,i.COLOR_ATTACHMENT0+Pt,Lt,0),M(qt)&&b(Lt)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Et.__webglTexture),Ot(Pt,T),T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)Xt($.__webglFramebuffer[It],P,T,i.COLOR_ATTACHMENT0,Pt,It);else Xt($.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Pt,0);M(T)?b(Pt):T.mipmaps.length>0&&i.texParameteri(Pt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Se(P)}function Y(P){let T=P.textures;for(let $=0,Et=T.length;$<Et;$++){let rt=T[$];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let Bt=w(P),zt=n.get(rt).__webglTexture;e.bindTexture(Bt,zt),b(Bt),e.unbindTexture()}}}let de=[];function ee(P){if(P.samples>0){if(Tt(P)===!1){let T=P.textures,$=P.width,Et=P.height,rt=i.COLOR_BUFFER_BIT,Bt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(P),Pt=T.length>1;if(Pt)for(let qt=0;qt<T.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let qt=0;qt<T.length;qt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[qt]);let W=n.get(T[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,$,Et,0,0,$,Et,rt,i.NEAREST),l===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+qt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&de.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let qt=0;qt<T.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[qt]);let W=n.get(T[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function he(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function St(P,T){let $=P.colorSpace,Et=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==qo&&$!==_s&&(qe.getTransfer($)===rn?(Et!==Zi||rt!==ii)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",$)),T}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=H,this.getTextureUnits=U,this.setTextureUnits=bt,this.setTexture2D=st,this.setTexture2DArray=it,this.setTexture3D=Rt,this.setTextureCube=j,this.rebindTextures=_e,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=Tt,this.dispose=z}function RM(i,t){function e(n,s=_s){let r,o=qe.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ef)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ju)return i.BYTE;if(n===Qu)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===nf)return i.ALPHA;if(n===sf)return i.RGB;if(n===Zi)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===Aa||n===Ea||n===Ca||n===Ra)if(o===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===zc||n===kc||n===Gc||n===Hc||n===Pa||n===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===zc)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gc)return r.COMPRESSED_R11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wc||n===Xc||n===Yc||n===qc||n===Zc||n===Kc||n===$c||n===Jc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sh||n===rh||n===oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sh)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ah||n===lh||n===Ia||n===ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:PM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Df=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",v=new Lf,g={},S=e.getContextAttributes(),M=null,b=null,w=[],d=[],x=new jt,y=null,L=null,C=new Bn;C.viewport=new en;let D=new Bn;D.viewport=new en;let F=[C,D],k=new Mc,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let st=w[et];return st===void 0&&(st=new Kr,w[et]=st),st.getTargetRaySpace()},this.getControllerGrip=function(et){let st=w[et];return st===void 0&&(st=new Kr,w[et]=st),st.getGripSpace()},this.getHand=function(et){let st=w[et];return st===void 0&&(st=new Kr,w[et]=st),st.getHandSpace()};function V(et){let st=d.indexOf(et.inputSource);if(st===-1)return;let it=w[st];it!==void 0&&(it.update(et.inputSource,et.frame,c||o),it.dispatchEvent({type:et.type,data:et.inputSource}))}function K(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",yt);for(let et=0;et<w.length;et++){let st=d[et];st!==null&&(d[et]=null,w[et].disconnect(st))}I=null,z=null,v.reset();for(let et in g)delete g[et];if(t.setRenderTarget(M),p=null,u=null,f=null,s=null,b=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),L!==null){let et=L.camera;et.fov=L.fov,et.zoom=L.zoom,et.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",K),s.addEventListener("inputsourceschange",yt),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,Rt=null,j=null;S.depth&&(j=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=S.stencil?ys:ps,Rt=S.stencil?pr:qi);let Vt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Kn(u.textureWidth,u.textureHeight,{format:Zi,type:ii,depthTexture:new gs(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let it={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Kn(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function yt(et){for(let st=0;st<et.removed.length;st++){let it=et.removed[st],Rt=d.indexOf(it);Rt>=0&&(d[Rt]=null,w[Rt].disconnect(it))}for(let st=0;st<et.added.length;st++){let it=et.added[st],Rt=d.indexOf(it);if(Rt===-1){for(let Vt=0;Vt<w.length;Vt++)if(Vt>=d.length){d.push(it),Rt=Vt;break}else if(d[Vt]===null){d[Vt]=it,Rt=Vt;break}if(Rt===-1)break}let j=w[Rt];j&&j.connect(it)}}function tt(et,st){st===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(st.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let st=et.near,it=et.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(it=v.depthFar)),k.near=D.near=C.near=st,k.far=D.far=C.far=it,(I!==k.near||z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,z=k.far),k.layers.mask=et.layers.mask|6,C.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let Rt=et.parent,j=k.cameras;tt(k,Rt);for(let Vt=0;Vt<j.length;Vt++)tt(j[Vt],Rt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&et.isPerspectiveCamera&&(L={camera:et,fov:et.fov,zoom:et.zoom}),H(et,k,Rt)};function H(et,st,it){it===null?et.matrix.copy(st.matrixWorld):(et.matrix.copy(it.matrixWorld),et.matrix.invert(),et.matrix.multiply(st.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Yr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)},this.getCameraTexture=function(et){return g[et]};let U=null;function bt(et,st){if(h=st.getViewerPose(c||o),m=st,h!==null){let it=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Rt=!1;it.length!==k.cameras.length&&(k.cameras.length=0,Rt=!0);for(let kt=0;kt<it.length;kt++){let Ot=it[kt],Wt=null;if(p!==null)Wt=p.getViewport(Ot);else{let $t=f.getViewSubImage(u,Ot);Wt=$t.viewport,kt===0&&(t.setRenderTargetTextures(b,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(b))}let Ut=F[kt];Ut===void 0&&(Ut=new Bn,Ut.layers.enable(kt),Ut.viewport=new en,F[kt]=Ut),Ut.matrix.fromArray(Ot.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Ot.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),kt===0&&(k.matrix.copy(Ut.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Rt===!0&&k.cameras.push(Ut)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let kt=f.getDepthInformation(it[0]);kt&&kt.isValid&&kt.texture&&v.init(kt,s.renderState)}if(j&&j.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<it.length;kt++){let Ot=it[kt].camera;if(Ot){let Wt=g[Ot];Wt||(Wt=new sa,g[Ot]=Wt);let Ut=f.getCameraImage(Ot);Wt.sourceTexture=Ut}}}}for(let it=0;it<w.length;it++){let Rt=d[it],j=w[it];Rt!==null&&j!==void 0&&j.update(Rt,st,c||o)}U&&U(et,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let dt=new S0;dt.setAnimationLoop(bt),this.setAnimationLoop=function(et){U=et},this.dispose=function(){}}},LM=new Pe,D0=new De;D0.set(-1,0,0,0,1,0,0,0,1);function DM(i,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,mf(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,S,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),f(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),u(v,g),g.isMeshPhysicalMaterial&&p(v,g,b)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),_(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(o(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?l(v,g,S,M):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===$n&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===$n&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let S=t.get(g),M=S.envMap,b=S.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(D0),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function o(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,S,M){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*S,v.scale.value=M*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function f(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function u(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,S){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$n&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function _(v,g){let S=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NM(i,t,e,n){let s={},r={};function o(S,M){let b=M.program;n.uniformBlockBinding(S,b,s[S.id])}function a(S,M){let b=s[S.id];b===void 0&&(m(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",v));let w=M.program;n.updateUBOMapping(S,w);let d=t.render.frame;r[S.id]!==d&&(c(S),r[S.id]=d)}function l(S){let M=i.createBuffer(),b=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(S){let M=s[S.id],b=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let d=0,x=b.length;d<x;d++){let y=b[d];if(Array.isArray(y))for(let L=0,C=y.length;L<C;L++)h(y[L],d,L,w);else h(y,d,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,M,b,w){if(u(S,M,b,w)===!0){let d=S.__offset,x=S.value;if(Array.isArray(x)){let y=0;for(let L=0;L<x.length;L++){let C=x[L],D=_(C,!0);f(C,S.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,S.__data)}}function f(S,M,b){typeof S=="number"||typeof S=="boolean"?M[b]=S:S.isMatrix3?(M[b]=S.elements[0],M[b+1]=S.elements[1],M[b+2]=S.elements[2],M[b+3]=0,M[b+4]=S.elements[3],M[b+5]=S.elements[4],M[b+6]=S.elements[5],M[b+7]=0,M[b+8]=S.elements[6],M[b+9]=S.elements[7],M[b+10]=S.elements[8],M[b+11]=0):ArrayBuffer.isView(S)?M.set(S.subarray(0,M.length-b),b):S.toArray(M,b)}function u(S,M,b,w){let d=S.value,x=M+"_"+b;if(Array.isArray(d)){w[x]===void 0&&(w[x]=[]);let y=w[x],L=!1;for(let C=0;C<d.length;C++)p(d[C],y,C)===!0&&(L=!0);return L}return p(d,w,x)}function p(S,M,b){if(M[b]===void 0)return typeof S=="number"||typeof S=="boolean"?M[b]=S:ArrayBuffer.isView(S)?M[b]=S.slice():M[b]=S.clone(),!0;{let w=M[b];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return M[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function m(S){let M=S.uniforms,b=0,w=16;for(let x=0,y=M.length;x<y;x++){let L=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,D=L.length;C<D;C++){let F=L[C],k=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(M[x])||Array.isArray(F.value),z=b;for(let K=0,yt=k.length;K<yt;K++){let tt=k[K],H=_(tt,I),U=b%w,bt=U%H.boundary,dt=U+bt;b+=bt,dt!==0&&w-dt<H.storage&&(b+=w-dt),K===0&&(z=b),b+=H.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((b-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let d=b%w;return d>0&&(b+=w-d),S.__size=b,S.__cache={},this}function _(S,M){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",S),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function v(S){let M=S.target;M.removeEventListener("dispose",v),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var UM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function FM(){return es===null&&(es=new lr(UM,16,16,Ws,Si),es.name="DFG_LUT",es.minFilter=Pn,es.magFilter=Pn,es.wrapS=yi,es.wrapT=yi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var ph=class{constructor(t={}){let{canvas:e=Vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=p,v=new Set([Dc,Lc,Ic]),g=new Set([ii,qi,lo,pr,Cc,Rc]),S=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},w=null,d=null,x=[],y=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,F=null,k=null,I=null,z=null;this._outputColorSpace=$e;let V=0,K=0,yt=null,tt=-1,H=null,U=new en,bt=new en,dt=null,et=new Zt(0),st=0,it=e.width,Rt=e.height,j=1,Vt=null,re=null,kt=new en(0,0,it,Rt),Ot=new en(0,0,it,Rt),Wt=!1,Ut=new ts,$t=new ec,me=!1,fe=!1,Xt=new Pe,Jt=new X,le=new en,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Me(){return yt===null?j:1}let Y=n;function de(A,Q){return e.getContext(A,Q)}let ee,he,Tt,pt,St,Dt,P,T,$,Et,rt,Bt,zt,Pt,It,qt,W,Lt,B,R,N,G,mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),Y===null){let Q="webgl2";if(Y=de(Q,A),Y===null)throw de(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Re("WebGLRenderer: "+A.message),A}function nt(){ee=new q_(Y),ee.init(),N=new RM(Y,ee),he=new F_(Y,ee,t,N),Tt=new EM(Y,ee),he.reversedDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),k=Y.createFramebuffer(),I=Y.createFramebuffer(),z=Y.createFramebuffer(),pt=new $_(Y),St=new dM,Dt=new CM(Y,ee,Tt,St,he,N,pt),P=new Y_(C),T=new jv(Y),G=new N_(Y,T),$=new Z_(Y,T,pt,G),Et=new j_(Y,$,T,G,pt),Lt=new J_(Y,he,Dt),It=new O_(St),rt=new fM(C,P,ee,he,G,It),Bt=new DM(C,St),zt=new mM,Pt=new MM(ee),W=new D_(C,P,Tt,Et,m,l),qt=new AM(C,Et,he),mt=new NM(Y,pt,he,Tt),B=new U_(Y,ee,pt),R=new K_(Y,ee,pt),pt.programs=rt.programs,C.capabilities=he,C.extensions=ee,C.properties=St,C.renderLists=zt,C.shadowMap=qt,C.state=Tt,C.info=pt}_!==ii&&(L=new t1(_,e.width,e.height,a,s,r));let lt=new Df(C,Y);this.xr=lt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(it,Rt,!1))},this.getSize=function(A){return A.set(it,Rt)},this.setSize=function(A,Q,At=!0){if(lt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}it=A,Rt=Q,e.width=Math.floor(A*j),e.height=Math.floor(Q*j),At===!0&&(e.style.width=A+"px",e.style.height=Q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,Q)},this.getDrawingBufferSize=function(A){return A.set(it*j,Rt*j).floor()},this.setDrawingBufferSize=function(A,Q,At){it=A,Rt=Q,j=At,e.width=Math.floor(A*At),e.height=Math.floor(Q*At),this.setViewport(0,0,A,Q)},this.setEffects=function(A){if(_===ii){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Q=0;Q<A.length;Q++)if(A[Q].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,Q,At,_t){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,Q,At,_t),Tt.viewport(U.copy(kt).multiplyScalar(Me()).round())},this.getScissor=function(A){return A.copy(Ot)},this.setScissor=function(A,Q,At,_t){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,Q,At,_t),Tt.scissor(bt.copy(Ot).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(A){Tt.setScissorTest(Wt=A)},this.setOpaqueSort=function(A){Vt=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(A=!0,Q=!0,At=!0){let _t=0;if(A){let Mt=!1;if(yt!==null){let Qt=yt.texture.format;Mt=v.has(Qt)}if(Mt){let Qt=yt.texture.type,pe=g.has(Qt),te=W.getClearColor(),ce=W.getClearAlpha(),ye=te.r,Ce=te.g,Ve=te.b;pe?(S[0]=ye,S[1]=Ce,S[2]=Ve,S[3]=ce,Y.clearBufferuiv(Y.COLOR,0,S)):(M[0]=ye,M[1]=Ce,M[2]=Ve,M[3]=ce,Y.clearBufferiv(Y.COLOR,0,M))}else _t|=Y.COLOR_BUFFER_BIT}Q&&(_t|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),At&&(_t|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&Y.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),W.dispose(),zt.dispose(),Pt.dispose(),Dt.dispose(),St.dispose(),P.dispose(),Et.dispose(),$.dispose(),G.dispose(),mt.dispose(),rt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",gt),lt.removeEventListener("sessionend",Z),ot.stop()};function wt(A){A.preventDefault(),$o("WebGLRenderer: Context Lost."),D=!0}function Nt(){$o("WebGLRenderer: Context Restored."),D=!1;let A=pt.autoReset,Q=qt.enabled,At=qt.autoUpdate,_t=qt.needsUpdate,Mt=qt.type;nt(),pt.autoReset=A,qt.enabled=Q,qt.autoUpdate=At,qt.needsUpdate=_t,qt.type=Mt}function ut(A){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function q(A){let Q=A.target;Q.removeEventListener("dispose",q),vt(Q)}function vt(A){ct(A),St.remove(A)}function ct(A){let Q=St.get(A).programs;Q!==void 0&&(Q.forEach(function(At){rt.releaseProgram(At)}),A.isShaderMaterial&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Q,At,_t,Mt,Qt){Q===null&&(Q=Se);let pe=Mt.isMesh&&Mt.matrixWorld.determinantAffine()<0,te=He(A,Q,At,_t,Mt);Tt.setMaterial(_t,pe);let ce=At.index,ye=1;if(_t.wireframe===!0){if(ce=$.getWireframeAttribute(At),ce===void 0)return;ye=2}let Ce=At.drawRange,Ve=At.attributes.position,xe=Ce.start*ye,Te=(Ce.start+Ce.count)*ye;Qt!==null&&(xe=Math.max(xe,Qt.start*ye),Te=Math.min(Te,(Qt.start+Qt.count)*ye)),ce!==null?(xe=Math.max(xe,0),Te=Math.min(Te,ce.count)):Ve!=null&&(xe=Math.max(xe,0),Te=Math.min(Te,Ve.count));let En=Te-xe;if(En<0||En===1/0)return;G.setup(Mt,_t,te,At,ce);let je,tn=B;if(ce!==null&&(je=T.get(ce),tn=R,tn.setIndex(je)),Mt.isMesh)_t.wireframe===!0?(Tt.setLineWidth(_t.wireframeLinewidth*Me()),tn.setMode(Y.LINES)):tn.setMode(Y.TRIANGLES);else if(Mt.isLine){let vn=_t.linewidth;vn===void 0&&(vn=1),Tt.setLineWidth(vn*Me()),Mt.isLineSegments?tn.setMode(Y.LINES):Mt.isLineLoop?tn.setMode(Y.LINE_LOOP):tn.setMode(Y.LINE_STRIP)}else Mt.isPoints?tn.setMode(Y.POINTS):Mt.isSprite&&tn.setMode(Y.TRIANGLES);if(Mt.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))tn.renderMultiDraw(Mt._multiDrawStarts,Mt._multiDrawCounts,Mt._multiDrawCount);else{let vn=Mt._multiDrawStarts,ve=Mt._multiDrawCounts,Vn=Mt._multiDrawCount,Ke=ce?T.get(ce).bytesPerElement:1,Un=St.get(_t).currentProgram.getUniforms();for(let Fn=0;Fn<Vn;Fn++)Un.setValue(Y,"_gl_DrawID",Fn),tn.render(vn[Fn]/Ke,ve[Fn])}else if(Mt.isInstancedMesh)tn.renderInstances(xe,En,Mt.count);else if(At.isInstancedBufferGeometry){let vn=At._maxInstanceCount!==void 0?At._maxInstanceCount:1/0,ve=Math.min(At.instanceCount,vn);tn.renderInstances(xe,En,ve)}else tn.render(xe,En)};function Gt(A,Q,At,_t){F!==null&&A.isNodeMaterial&&F.setObject(_t,A),me===!0&&It.setState(A,At,!1),A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=$n,A.needsUpdate=!0,ge(A,Q,_t),A.side=zn,A.needsUpdate=!0,ge(A,Q,_t),A.side=Xe):ge(A,Q,_t)}this.compile=function(A,Q,At=null){At===null&&(At=A),F!==null&&F.renderStart(A,Q,At),d=Pt.get(At),d.init(Q),y.push(d),At.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(Q.layers)&&(d.pushLight(Mt),Mt.castShadow&&d.pushShadow(Mt))}),A!==At&&A.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(Q.layers)&&(d.pushLight(Mt),Mt.castShadow&&d.pushShadow(Mt))}),d.setupLights(),F!==null&&F.updateLights(d.state.lightsArray),fe=this.localClippingEnabled,me=It.init(this.clippingPlanes,fe),me===!0&&It.setGlobalState(this.clippingPlanes,Q),F!==null&&qt.render(d.state.shadowsArray,At,Q);let _t=new Set;return A.traverse(function(Mt){if(!(Mt.isMesh||Mt.isPoints||Mt.isLine||Mt.isSprite))return;let Qt=Mt.material;if(Qt)if(Array.isArray(Qt))for(let pe=0;pe<Qt.length;pe++){let te=Qt[pe];Gt(te,At,Q,Mt),_t.add(te)}else Gt(Qt,At,Q,Mt),_t.add(Qt)}),d=y.pop(),F!==null&&F.renderEnd(),_t},this.compileAsync=function(A,Q,At=null){let _t=this.compile(A,Q,At);return new Promise(Mt=>{function Qt(){if(_t.forEach(function(pe){let ce=St.get(pe).currentProgram;(ce===void 0||ce.isReady())&&_t.delete(pe)}),_t.size===0){Mt(A);return}setTimeout(Qt,10)}ee.get("KHR_parallel_shader_compile")!==null?Qt():setTimeout(Qt,10)})};let ht=null;function J(A){ht&&ht(A)}function gt(){ot.stop()}function Z(){ot.start()}let ot=new S0;ot.setAnimationLoop(J),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(A){ht=A,lt.setAnimationLoop(A),A===null?ot.stop():ot.start()},lt.addEventListener("sessionstart",gt),lt.addEventListener("sessionend",Z),this.render=function(A,Q){if(Q!==void 0&&Q.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(A,Q);let At=lt.enabled===!0&&lt.isPresenting===!0,_t=L!==null&&(yt===null||At)&&L.begin(C,yt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Q),Q=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,Q,yt),d=Pt.get(A,y.length),d.init(Q),d.state.textureUnits=Dt.getTextureUnits(),y.push(d),Xt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?$t.setFromArrayCamera(Q):Ut.setFromProjectionMatrix(Xt,Ci,Q.reversedDepth),fe=this.localClippingEnabled,me=It.init(this.clippingPlanes,fe),w=zt.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let pe=C.xr.getDepthSensingMesh();pe!==null&&Ft(pe,Q,-1/0,C.sortObjects)}Ft(A,Q,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(d.state.lightsArray),C.sortObjects===!0&&w.sort(Vt,re),_e=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,_e&&W.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),me===!0&&It.beginShadows();let Mt=d.state.shadowsArray;if(qt.render(Mt,A,Q),me===!0&&It.endShadows(),(_t&&L.hasRenderPass())===!1){let pe=w.opaque,te=w.transmissive;if(d.setupLights(),Q.isArrayCamera){let ce=Q.cameras;if(te.length>0)for(let ye=0,Ce=ce.length;ye<Ce;ye++){let Ve=ce[ye];ne(pe,te,A,Ve)}_e&&W.render(A);for(let ye=0,Ce=ce.length;ye<Ce;ye++){let Ve=ce[ye];Yt(w,A,Ve,Ve.viewport)}}else te.length>0&&ne(pe,te,A,Q),_e&&W.render(A),Yt(w,A,Q)}yt!==null&&K===0&&(Dt.updateMultisampleRenderTarget(yt),Dt.updateRenderTargetMipmap(yt)),_t&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,Q),G.resetDefaultState(),tt=-1,H=null,y.pop(),y.length>0?(d=y[y.length-1],Dt.setTextureUnits(d.state.textureUnits),me===!0&&It.setGlobalState(C.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function Ft(A,Q,At,_t){if(A.visible===!1)return;if(A.layers.test(Q.layers)){if(A.isGroup)At=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Q);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){let pe=Q.isArrayCamera?$t:Ut;if(!A.frustumCulled||A.intersectsFrustum(pe)){_t&&le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Xt);let te=Et.update(A),ce=A.material;ce.visible&&w.push(A,te,ce,At,le.z,null,Q)}}else if(A.isMesh||A.isLine||A.isPoints){let pe=Q.isArrayCamera?$t:Ut;if(!A.frustumCulled||A.intersectsFrustum(pe)){let te=Et.update(A),ce=A.material;if(_t&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),le.copy(A.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),le.copy(te.boundingSphere.center)),le.applyMatrix4(A.matrixWorld).applyMatrix4(Xt)),Array.isArray(ce)){let ye=te.groups;for(let Ce=0,Ve=ye.length;Ce<Ve;Ce++){let xe=ye[Ce],Te=ce[xe.materialIndex];Te&&Te.visible&&w.push(A,te,Te,At,le.z,xe,Q)}}else ce.visible&&w.push(A,te,ce,At,le.z,null,Q)}}}let Qt=A.children;for(let pe=0,te=Qt.length;pe<te;pe++)Ft(Qt[pe],Q,At,_t)}function Yt(A,Q,At,_t){let{opaque:Mt,transmissive:Qt,transparent:pe}=A;d.setupLightsView(At),me===!0&&It.setGlobalState(C.clippingPlanes,At),_t&&Tt.viewport(U.copy(_t)),Mt.length>0&&oe(Mt,Q,At),Qt.length>0&&oe(Qt,Q,At),pe.length>0&&oe(pe,Q,At),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ne(A,Q,At,_t){if((At.isScene===!0?At.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[_t.id]===void 0){let xe=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[_t.id]=new Kn(1,1,{generateMipmaps:!0,type:xe?Si:ii,minFilter:xs,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let Qt=d.state.transmissionRenderTarget[_t.id],pe=_t.viewport||U;Qt.setSize(pe.z*C.transmissionResolutionScale,pe.w*C.transmissionResolutionScale);let te=C.getRenderTarget(),ce=C.getActiveCubeFace(),ye=C.getActiveMipmapLevel();C.setRenderTarget(Qt),C.getClearColor(et),st=C.getClearAlpha(),st<1&&C.setClearColor(16777215,.5),C.clear(),_e&&W.render(At);let Ce=C.toneMapping;C.toneMapping=Ni;let Ve=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),d.setupLightsView(_t),me===!0&&It.setGlobalState(C.clippingPlanes,_t),oe(A,At,_t),Dt.updateMultisampleRenderTarget(Qt),Dt.updateRenderTargetMipmap(Qt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Te=0,En=Q.length;Te<En;Te++){let je=Q[Te],{object:tn,geometry:vn,material:ve,group:Vn}=je;if(ve.side===Xe&&tn.layers.test(_t.layers)){let Ke=ve.side;ve.side=$n,ve.needsUpdate=!0,Kt(tn,At,_t,vn,ve,Vn),ve.side=Ke,ve.needsUpdate=!0,xe=!0}}xe===!0&&(Dt.updateMultisampleRenderTarget(Qt),Dt.updateRenderTargetMipmap(Qt))}C.setRenderTarget(te,ce,ye),C.setClearColor(et,st),Ve!==void 0&&(_t.viewport=Ve),C.toneMapping=Ce}function oe(A,Q,At){let _t=Q.isScene===!0?Q.overrideMaterial:null;for(let Mt=0,Qt=A.length;Mt<Qt;Mt++){let pe=A[Mt],{object:te,geometry:ce,group:ye}=pe,Ce=pe.material;Ce.allowOverride===!0&&_t!==null&&(Ce=_t),te.layers.test(At.layers)&&Kt(te,Q,At,ce,Ce,ye)}}function Kt(A,Q,At,_t,Mt,Qt){F!==null&&Mt.isNodeMaterial&&F.setObject(A,Mt),A.onBeforeRender(C,Q,At,_t,Mt,Qt),A.modelViewMatrix.multiplyMatrices(At.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Mt.onBeforeRender(C,Q,At,_t,A,Qt),Mt.transparent===!0&&Mt.side===Xe&&Mt.forceSinglePass===!1?(Mt.side=$n,Mt.needsUpdate=!0,C.renderBufferDirect(At,Q,_t,Mt,A,Qt),Mt.side=zn,Mt.needsUpdate=!0,C.renderBufferDirect(At,Q,_t,Mt,A,Qt),Mt.side=Xe):C.renderBufferDirect(At,Q,_t,Mt,A,Qt),A.onAfterRender(C,Q,At,_t,Mt,Qt)}function ie(A){let Q=0;for(let At of A)At.texture!==null&&Q++;return Q}function ge(A,Q,At){Q.isScene!==!0&&(Q=Se);let _t=St.get(A),Mt=d.state.lights,Qt=d.state.shadowsArray,pe=Mt.state.version,te=rt.getParameters(A,Mt.state,Qt,Q,At,d.state.lightProbeGridArray),ce=rt.getProgramCacheKey(te),ye=_t.programs;_t.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Q.environment:null,_t.fog=Q.fog;let Ce=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;_t.envMap=P.get(A.envMap||_t.environment,Ce),_t.envMapRotation=_t.environment!==null&&A.envMap===null?Q.environmentRotation:A.envMapRotation,ye===void 0&&(A.addEventListener("dispose",q),ye=new Map,_t.programs=ye,_t.programVariants=new Map);let Ve=ye.get(ce);if(Ve!==void 0){if(_t.currentProgram===Ve&&_t.lightsStateVersion===pe)return Be(A,te),Ve}else te.uniforms=rt.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,At,te),A.onBeforeCompile(te,C),Ve=rt.acquireProgram(te,ce),ye.set(ce,Ve),_t.uniforms=te.uniforms;let xe=_t.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(xe.clippingPlanes=It.uniform),Be(A,te),_t.needsLights=An(A),_t.lightsStateVersion=pe,_t.needsLights&&(xe.ambientLightColor.value=Mt.state.ambient,xe.lightProbe.value=Mt.state.probe,xe.sunLights.value=Mt.state.sun,xe.sunLightShadows.value=Mt.state.sunShadow,xe.directionalLights.value=Mt.state.directional,xe.directionalLightShadows.value=Mt.state.directionalShadow,xe.spotLights.value=Mt.state.spot,xe.spotLightShadows.value=Mt.state.spotShadow,xe.rectAreaLights.value=Mt.state.rectArea,xe.ltc_1.value=Mt.state.rectAreaLTC1,xe.ltc_2.value=Mt.state.rectAreaLTC2,xe.pointLights.value=Mt.state.point,xe.pointLightShadows.value=Mt.state.pointShadow,xe.hemisphereLights.value=Mt.state.hemi,xe.sunShadowMatrix.value=Mt.state.sunShadowMatrix,xe.sunShadowCascade.value=Mt.state.sunShadowCascade,xe.directionalShadowMatrix.value=Mt.state.directionalShadowMatrix,xe.spotLightMatrix.value=Mt.state.spotLightMatrix,xe.spotLightMap.value=Mt.state.spotLightMap,xe.pointShadowMatrix.value=Mt.state.pointShadowMatrix),_t.numLightProbeGrids=ie(d.state.lightProbeGridArray),_t.currentProgram=Ve,_t.uniformsList=null,Ve}function be(A,Q,At,_t,Mt){let Qt=St.get(A),pe=Qt.currentProgram.id+","+_t+","+Mt,te=Qt.programVariants.get(pe);return te===void 0?(te=ge(A,Q,At),Qt.programVariants.set(pe,te)):(Qt.currentProgram=te,Qt.uniformsList=null,Qt.outputColorSpace=_t,Qt.toneMapping=Mt),te}function we(A){if(A.uniformsList===null){let Q=A.currentProgram.getUniforms();A.uniformsList=ho.seqWithValue(Q.seq,A.uniforms)}return A.uniformsList}function Be(A,Q){let At=St.get(A);At.outputColorSpace=Q.outputColorSpace,At.batching=Q.batching,At.batchingColor=Q.batchingColor,At.instancing=Q.instancing,At.instancingColor=Q.instancingColor,At.instancingMorph=Q.instancingMorph,At.skinning=Q.skinning,At.morphTargets=Q.morphTargets,At.morphNormals=Q.morphNormals,At.morphColors=Q.morphColors,At.morphTargetsCount=Q.morphTargetsCount,At.numClippingPlanes=Q.numClippingPlanes,At.numIntersection=Q.numClipIntersection,At.vertexAlphas=Q.vertexAlphas,At.vertexTangents=Q.vertexTangents,At.toneMapping=Q.toneMapping}function He(A,Q,At,_t,Mt){Q.isScene!==!0&&(Q=Se),Dt.resetTextureUnits();let Qt=Q.fog,pe=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?Q.environment:null,te=yt===null?C.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:qe.workingColorSpace,ce=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,ye=P.get(_t.envMap||pe,ce),Ce=_t.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,Ve=!!At.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),xe=!!At.morphAttributes.position,Te=!!At.morphAttributes.normal,En=!!At.morphAttributes.color,je=Ni;_t.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(je=C.toneMapping);let tn=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,vn=tn!==void 0?tn.length:0,ve=St.get(_t),Vn=d.state.lights;if(me===!0&&(fe===!0||A!==H)){let on=A===H&&_t.id===tt;It.setState(_t,A,on)}let Ke=!1,Un=!1;_t.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==Vn.state.version||Mt.isBatchedMesh&&ve.batching===!1||!Mt.isBatchedMesh&&ve.batching===!0||Mt.isBatchedMesh&&ve.batchingColor===!0&&Mt._colorsTexture===null||Mt.isBatchedMesh&&ve.batchingColor===!1&&Mt._colorsTexture!==null||Mt.isInstancedMesh&&ve.instancing===!1||!Mt.isInstancedMesh&&ve.instancing===!0||Mt.isSkinnedMesh&&ve.skinning===!1||!Mt.isSkinnedMesh&&ve.skinning===!0||Mt.isInstancedMesh&&ve.instancingColor===!0&&Mt.instanceColor===null||Mt.isInstancedMesh&&ve.instancingColor===!1&&Mt.instanceColor!==null||Mt.isInstancedMesh&&ve.instancingMorph===!0&&Mt.morphTexture===null||Mt.isInstancedMesh&&ve.instancingMorph===!1&&Mt.morphTexture!==null||ve.envMap!==ye||_t.fog===!0&&ve.fog!==Qt||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==It.numPlanes||ve.numIntersection!==It.numIntersection)||ve.vertexAlphas!==Ce||ve.vertexTangents!==Ve||ve.morphTargets!==xe||ve.morphNormals!==Te||ve.morphColors!==En||ve.morphTargetsCount!==vn||ve.numLightProbeGrids!==ie(d.state.lightProbeGridArray)?Ke=!0:(ve.outputColorSpace!==te||ve.toneMapping!==je)&&(Un=!0):(Ke=!0,ve.__version=_t.version);let Fn=ve.currentProgram;(Ke===!0||Un===!0)&&(Fn=Un===!0?be(_t,Q,Mt,te,je):ge(_t,Q,Mt),F&&_t.isNodeMaterial&&F.onUpdateProgram(_t,Fn,ve));let Ks=!1,jn=!1,$i=!1,Ye=Fn.getUniforms(),Sn=ve.uniforms;if(Tt.useProgram(Fn.program)&&(Ks=!0,jn=!0,$i=!0),_t.id!==tt&&(tt=_t.id,jn=!0),Ks||H!==A){Tt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ye.setValue(Y,"projectionMatrix",A.projectionMatrix),Ye.setValue(Y,"viewMatrix",A.matrixWorldInverse);let Rn=Ye.map.cameraPosition;Rn!==void 0&&Rn.setValue(Y,Jt.setFromMatrixPosition(A.matrixWorld)),he.logarithmicDepthBuffer&&Ye.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Ye.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,jn=!0,$i=!0)}if(ve.needsLights&&(Vn.state.sunShadowMap.length>0&&Ye.setValue(Y,"sunShadowMap",Vn.state.sunShadowMap,Dt),Vn.state.directionalShadowMap.length>0&&Ye.setValue(Y,"directionalShadowMap",Vn.state.directionalShadowMap,Dt),Vn.state.spotShadowMap.length>0&&Ye.setValue(Y,"spotShadowMap",Vn.state.spotShadowMap,Dt),Vn.state.pointShadowMap.length>0&&Ye.setValue(Y,"pointShadowMap",Vn.state.pointShadowMap,Dt)),Mt.isSkinnedMesh){Ye.setOptional(Y,Mt,"bindMatrix"),Ye.setOptional(Y,Mt,"bindMatrixInverse");let on=Mt.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ye.setValue(Y,"boneTexture",on.boneTexture,Dt))}Mt.isBatchedMesh&&(Ye.setOptional(Y,Mt,"batchingTexture"),Ye.setValue(Y,"batchingTexture",Mt._matricesTexture,Dt),Ye.setOptional(Y,Mt,"batchingIdTexture"),Ye.setValue(Y,"batchingIdTexture",Mt._indirectTexture,Dt),Ye.setOptional(Y,Mt,"batchingColorTexture"),Mt._colorsTexture!==null&&Ye.setValue(Y,"batchingColorTexture",Mt._colorsTexture,Dt));let ri=At.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&Lt.update(Mt,At,Fn),(jn||ve.receiveShadow!==Mt.receiveShadow)&&(ve.receiveShadow=Mt.receiveShadow,Ye.setValue(Y,"receiveShadow",Mt.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&Q.environment!==null&&(Sn.envMapIntensity.value=Q.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=FM()),jn){if(Ye.setValue(Y,"toneMappingExposure",C.toneMappingExposure),ve.needsLights&&Qe(Sn,$i),Qt&&_t.fog===!0&&Bt.refreshFogUniforms(Sn,Qt),Bt.refreshMaterialUniforms(Sn,_t,j,Rt,d.state.transmissionRenderTarget[A.id]),ve.needsLights&&ve.numLightProbeGrids>0){let on=b,Rn=0;for(let Fi of d.state.lightProbeGridArray)Fi.texture!==null&&(on.textures[Rn]=Fi.texture,on.min[Rn]=Fi.boundingBox.min,on.max[Rn]=Fi.boundingBox.max,on.resolution[Rn]=Fi.resolution,Rn++);for(let Fi in on)on[Fi].length=Rn;Sn.probesSH.value=on.textures,Sn.probesMin.value=on.min,Sn.probesMax.value=on.max,Sn.probesResolution.value=on.resolution}ho.upload(Y,we(ve),Sn,Dt)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(ho.upload(Y,we(ve),Sn,Dt),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Ye.setValue(Y,"center",Mt.center),Ye.setValue(Y,"modelViewMatrix",Mt.modelViewMatrix),Ye.setValue(Y,"normalMatrix",Mt.normalMatrix),Ye.setValue(Y,"modelMatrix",Mt.matrixWorld),_t.uniformsGroups!==void 0){let on=_t.uniformsGroups;for(let Rn=0,Fi=on.length;Rn<Fi;Rn++){let vr=on[Rn];mt.update(vr,Fn),mt.bind(vr,Fn)}}return Fn}function Qe(A,Q){A.ambientLightColor.needsUpdate=Q,A.lightProbe.needsUpdate=Q,A.sunLights.needsUpdate=Q,A.sunLightShadows.needsUpdate=Q,A.directionalLights.needsUpdate=Q,A.directionalLightShadows.needsUpdate=Q,A.pointLights.needsUpdate=Q,A.pointLightShadows.needsUpdate=Q,A.spotLights.needsUpdate=Q,A.spotLightShadows.needsUpdate=Q,A.rectAreaLights.needsUpdate=Q,A.hemisphereLights.needsUpdate=Q}function An(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return yt},this.setRenderTargetTextures=function(A,Q,At){let _t=St.get(A);_t.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),St.get(A.texture).__webglTexture=Q,St.get(A.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:At,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Q){let At=St.get(A);At.__webglFramebuffer=Q,At.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(A,Q=0,At=0){yt=A,V=Q,K=At;let _t=null,Mt=!1,Qt=!1;if(A){let te=St.get(A);if(te.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(Y.FRAMEBUFFER,te.__webglFramebuffer),U.copy(A.viewport),bt.copy(A.scissor),dt=A.scissorTest,Tt.viewport(U),Tt.scissor(bt),Tt.setScissorTest(dt),tt=-1;return}else if(te.__webglFramebuffer===void 0)Dt.setupRenderTarget(A);else if(te.__hasExternalTextures)Dt.rebindTextures(A,St.get(A.texture).__webglTexture,St.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(te.__boundDepthTexture!==Ce){if(Ce!==null&&St.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(A)}}let ce=A.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Qt=!0);let ye=St.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ye[Q])?_t=ye[Q][At]:_t=ye[Q],Mt=!0):A.samples>0&&Dt.useMultisampledRTT(A)===!1?_t=St.get(A).__webglMultisampledFramebuffer:Array.isArray(ye)?_t=ye[At]:_t=ye,U.copy(A.viewport),bt.copy(A.scissor),dt=A.scissorTest}else U.copy(kt).multiplyScalar(j).floor(),bt.copy(Ot).multiplyScalar(j).floor(),dt=Wt;if(At!==0&&(_t=k),Tt.bindFramebuffer(Y.FRAMEBUFFER,_t)&&Tt.drawBuffers(A,_t),Tt.viewport(U),Tt.scissor(bt),Tt.setScissorTest(dt),Mt){let te=St.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te.__webglTexture,At)}else if(Qt){let te=Q;for(let ce=0;ce<A.textures.length;ce++){let ye=St.get(A.textures[ce]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+ce,ye.__webglTexture,At,te)}}else if(A!==null&&At!==0){let te=St.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,te.__webglTexture,At)}tt=-1};function Ue(A){let Q=St.get(A);return(Q.__readFormat!==A.format||Q.__readType!==A.type)&&(Q.__readFormat=A.format,Q.__readType=A.type,Q.__formatReadable=he.textureFormatReadable(A.format),Q.__typeReadable=he.textureTypeReadable(A.type)),Q}this.readRenderTargetPixels=function(A,Q,At,_t,Mt,Qt,pe,te=0){if(!(A&&A.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(ce=ce[pe],Array.isArray(ce)&&(ce=ce[0])),ce){Tt.bindFramebuffer(Y.FRAMEBUFFER,ce);try{let ye=A.textures[te],Ce=ye.format,Ve=ye.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+te);let xe=Ue(ye);if(xe.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=A.width-_t&&At>=0&&At<=A.height-Mt&&Y.readPixels(Q,At,_t,Mt,N.convert(Ce),N.convert(Ve),Qt)}finally{let ye=yt!==null?St.get(yt).__webglFramebuffer:null;Tt.bindFramebuffer(Y.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(A,Q,At,_t,Mt,Qt,pe,te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=St.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(ce=ce[pe],Array.isArray(ce)&&(ce=ce[0])),ce)if(Q>=0&&Q<=A.width-_t&&At>=0&&At<=A.height-Mt){Tt.bindFramebuffer(Y.FRAMEBUFFER,ce);let ye=A.textures[te],Ce=ye.format,Ve=ye.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+te);let xe=Ue(ye);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Te),Y.bufferData(Y.PIXEL_PACK_BUFFER,Qt.byteLength,Y.STREAM_READ),Y.readPixels(Q,At,_t,Mt,N.convert(Ce),N.convert(Ve),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let En=yt!==null?St.get(yt).__webglFramebuffer:null;Tt.bindFramebuffer(Y.FRAMEBUFFER,En);let je=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Xp(Y,je,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Te),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Qt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Te),Y.deleteSync(je),Qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Q=null,At=0){let _t=Math.pow(2,-At),Mt=Math.floor(A.image.width*_t),Qt=Math.floor(A.image.height*_t),pe=Q!==null?Q.x:0,te=Q!==null?Q.y:0;Dt.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,At,0,0,pe,te,Mt,Qt),Tt.unbindTexture()},this.copyTextureToTexture=function(A,Q,At=null,_t=null,Mt=0,Qt=0){let pe,te,ce,ye,Ce,Ve,xe,Te,En,je=A.isCompressedTexture?A.mipmaps[Qt]:A.image;if(At!==null)pe=At.max.x-At.min.x,te=At.max.y-At.min.y,ce=At.isBox3?At.max.z-At.min.z:1,ye=At.min.x,Ce=At.min.y,Ve=At.isBox3?At.min.z:0;else{let Ye=Math.pow(2,-Mt);pe=Math.floor(je.width*Ye),te=Math.floor(je.height*Ye),A.isDataArrayTexture?ce=je.depth:A.isData3DTexture?ce=Math.floor(je.depth*Ye):ce=1,ye=0,Ce=0,Ve=0}_t!==null?(xe=_t.x,Te=_t.y,En=_t.z):(xe=0,Te=0,En=0);let tn=N.convert(Q.format),vn=N.convert(Q.type),ve;Q.isData3DTexture?(Dt.setTexture3D(Q,0),ve=Y.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Dt.setTexture2DArray(Q,0),ve=Y.TEXTURE_2D_ARRAY):(Dt.setTexture2D(Q,0),ve=Y.TEXTURE_2D),Tt.activeTexture(Y.TEXTURE0),Tt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,Q.flipY),Tt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Tt.pixelStorei(Y.UNPACK_ALIGNMENT,Q.unpackAlignment);let Vn=Tt.getParameter(Y.UNPACK_ROW_LENGTH),Ke=Tt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Un=Tt.getParameter(Y.UNPACK_SKIP_PIXELS),Fn=Tt.getParameter(Y.UNPACK_SKIP_ROWS),Ks=Tt.getParameter(Y.UNPACK_SKIP_IMAGES);Tt.pixelStorei(Y.UNPACK_ROW_LENGTH,je.width),Tt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,je.height),Tt.pixelStorei(Y.UNPACK_SKIP_PIXELS,ye),Tt.pixelStorei(Y.UNPACK_SKIP_ROWS,Ce),Tt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ve);let jn=A.isDataArrayTexture||A.isData3DTexture,$i=Q.isDataArrayTexture||Q.isData3DTexture;if(A.isDepthTexture){let Ye=St.get(A),Sn=St.get(Q),ri=St.get(Ye.__renderTarget),on=St.get(Sn.__renderTarget);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,ri.__webglFramebuffer),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Rn=0;Rn<ce;Rn++)jn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,St.get(A).__webglTexture,Mt,Ve+Rn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,St.get(Q).__webglTexture,Qt,En+Rn)),Y.blitFramebuffer(ye,Ce,ye+pe,Ce+te,xe,Te,xe+pe,Te+te,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Mt!==0||A.isRenderTargetTexture||St.has(A)){let Ye=St.get(A),Sn=St.get(Q);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,I),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,z);for(let ri=0;ri<ce;ri++)jn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ye.__webglTexture,Mt,Ve+ri):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ye.__webglTexture,Mt),$i?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Sn.__webglTexture,Qt,En+ri):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Sn.__webglTexture,Qt),Mt!==0?Y.blitFramebuffer(ye,Ce,ye+pe,Ce+te,xe,Te,xe+pe,Te+te,Y.COLOR_BUFFER_BIT,Y.NEAREST):$i?Y.copyTexSubImage3D(ve,Qt,xe,Te,En+ri,ye,Ce,pe,te):Y.copyTexSubImage2D(ve,Qt,xe,Te,ye,Ce,pe,te);Tt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else $i?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(ve,Qt,xe,Te,En,pe,te,ce,tn,vn,je.data):Q.isCompressedArrayTexture?Y.compressedTexSubImage3D(ve,Qt,xe,Te,En,pe,te,ce,tn,je.data):Y.texSubImage3D(ve,Qt,xe,Te,En,pe,te,ce,tn,vn,je):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Qt,xe,Te,pe,te,tn,vn,je.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Qt,xe,Te,je.width,je.height,tn,je.data):Y.texSubImage2D(Y.TEXTURE_2D,Qt,xe,Te,pe,te,tn,vn,je);Tt.pixelStorei(Y.UNPACK_ROW_LENGTH,Vn),Tt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ke),Tt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Un),Tt.pixelStorei(Y.UNPACK_SKIP_ROWS,Fn),Tt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ks),Qt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&Y.generateMipmap(ve),Tt.unbindTexture()},this.initRenderTarget=function(A){St.get(A).__webglFramebuffer===void 0&&Dt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Dt.setTextureCube(A,0):A.isData3DTexture?Dt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Dt.setTexture2DArray(A,0):Dt.setTexture2D(A,0),Tt.unbindTexture()},this.resetState=function(){V=0,K=0,yt=null,Tt.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var N0={type:"change"},Uf={type:"start"},F0={type:"end"},vh=new Os,U0=new xi,OM=Math.cos(70*bn.DEG2RAD),Hn=new X,ui=2*Math.PI,nn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nf=1e-6,xh=class extends Ma{constructor(t,e=null){super(t,e),this.state=nn.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Tn,this._lastTargetPosition=new X,this._quat=new Tn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new X,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new X,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zM.bind(this),this._onPointerDown=BM.bind(this),this._onPointerUp=kM.bind(this),this._onContextMenu=qM.bind(this),this._onMouseWheel=VM.bind(this),this._onKeyDown=WM.bind(this),this._onTouchStart=XM.bind(this),this._onTouchMove=YM.bind(this),this._onMouseDown=GM.bind(this),this._onMouseMove=HM.bind(this),this._interceptControlDown=ZM.bind(this),this._interceptControlUp=KM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=nn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(N0),this.update(),this.state=nn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Hn.copy(e).sub(this.target),Hn.applyQuaternion(this._quat),this._spherical.setFromVector3(Hn),this.autoRotate&&this.state===nn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ui:n>Math.PI&&(n-=ui),s<-Math.PI?s+=ui:s>Math.PI&&(s-=ui),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Hn.setFromSpherical(this._spherical),Hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Hn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new X(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vh.origin.copy(this.object.position),vh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vh.direction))<OM?this.object.lookAt(this.target):(U0.setFromNormalAndCoplanarPoint(this.object.up,this.target),vh.intersectPlane(U0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nf||this._lastTargetPosition.distanceToSquared(this.target)>Nf?(this.dispatchEvent(N0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ui/60*this.autoRotateSpeed*t:ui/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Hn.setFromMatrixColumn(e,0),Hn.multiplyScalar(-t),this._panOffset.add(Hn)}_panUp(t,e){this.screenSpacePanning===!0?Hn.setFromMatrixColumn(e,1):(Hn.setFromMatrixColumn(e,0),Hn.crossVectors(this.object.up,Hn)),Hn.multiplyScalar(t),this._panOffset.add(Hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Hn.copy(s).sub(this.target);let r=Hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/e.clientHeight),this._rotateUp(ui*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function BM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function kM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(F0),this.state=nn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function GM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=nn.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=nn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=nn.PAN}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Uf)}function HM(i){switch(this.state){case nn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case nn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function VM(i){this.enabled===!1||this.enableZoom===!1||this.state!==nn.NONE||(i.preventDefault(),this.dispatchEvent(Uf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(F0))}function WM(i){this.enabled!==!1&&this._handleKeyDown(i)}function XM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1){this.state=nn.NONE;break}this._handleTouchStartRotate(i),this.state=nn.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1){this.state=nn.NONE;break}this._handleTouchStartPan(i),this.state=nn.TOUCH_PAN;break;default:this.state=nn.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=nn.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=nn.TOUCH_DOLLY_ROTATE;break;default:this.state=nn.NONE}break;default:this.state=nn.NONE}this.state!==nn.NONE&&this.dispatchEvent(Uf)}function YM(i){switch(this._trackPointer(i),this.state){case nn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case nn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case nn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case nn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=nn.NONE}}function qM(i){this.enabled!==!1&&i.preventDefault()}function ZM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Im=Ed(B0(),1);var Jn=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;var fi={transparent:!0,depthWrite:!1,blending:pn,blendSrcAlpha:Sa,blendDstAlpha:Sa},Fa=`
  // \u8584\u9727\u7684 Mie \u524D\u5411\u6563\u5C04\uFF08Henyey-Greenstein\uFF0Cg = 0.64\uFF09\uFF1Ac \u662F\u5149\u8D70\u7684\u65B9\u5411\u548C\u300C\u5F80\u93E1\u982D\u300D\u65B9\u5411\u7684\u593E\u89D2\u9918\u5F26\uFF0C\u5149\u671D\u4F60\u4F86\u6700\u4EAE\u3001\u80CC\u8457\u4F60\u6700\u6697
  float hazePhase(float c) { return clamp(0.46 + 0.44 * 0.5904 / pow(max(0.08, 1.4096 - 1.28 * c), 1.5), 0.55, 2.95); }
  // \u76F4\u8996\u5149\u675F\u7684\u8EF8\u6642\u5713\u9310\u5074\u9762\u6703\u584C\u6210\u7A7A\u5FC3\u74B0\uFF1A\u6DE1\u6389\uFF0C\u4EA4\u7D66\u71C8\u53E3\u7729\u5149
  float axialFade(float c) { return 1.0 - smoothstep(0.84, 0.988, abs(c)); }
  // \u96D9\u5C64\u96FB\u5149\u8272\u5F69\uFF1A\u5916\u5C64\u7DAD\u6301\u6975\u9AD8\u98FD\u548C\u96FB\u5149\u7D14\u8272\uFF0C\u53EA\u6709\u6700\u7A84\u6838\u5FC3\u63A8\u5411\u71BE\u4EAE\uFF0C\u907F\u514D\u591A\u675F\u4EA4\u932F\u767C\u767D\u6D17\u6DE1
  vec3 beamColor(vec3 col, float core, float hdrGain) {
    float hot = pow(clamp(core, 0.0, 1.0), 4.5);
    vec3 vivid = pow(max(col, vec3(0.0)), vec3(1.12)) * 1.32;
    vec3 c = mix(vivid, mix(col * 1.55, vec3(1.08), 0.38), hot * 0.58);
    return mix(c / (1.0 + 0.32 * max(c.r, max(c.g, c.b))) * 1.38, c * 1.24, hdrGain);
  }
`;function z0(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Zt("#02b4f5")},uC2:{value:new Zt("#f8fafc")},uC3:{value:new Zt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Zt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStageCol:{value:new Zt("#02b4f5")},uWarmHeat:{value:0},uBeamSweep:{value:0},uStrobeK:{value:0},uBlackout:{value:0},uHdr:{value:0},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function k0(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function G0(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function $M(){let i=new un;return i.setAttribute("position",new We([-1,-1,0,3,-1,0,-1,3,0],3)),i.setAttribute("uv",new We([0,0,2,0,0,2],2)),i}var Oa=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,JM=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uThreshold, uKnee;
  varying vec2 vUv;
  vec3 sampleSafe(vec2 uv) {
    vec4 s = texture2D(tSrc, uv);
    // \u6316\u6D1E\uFF08YouTube \u900F\u660E\u8655\uFF09\u4E0D\u8CA2\u737B\u6CDB\u5149\uFF0C\u907F\u514D\u87A2\u5E55\u9ED1\u6D1E\u7522\u751F\u786C\u908A
    return min(s.rgb * s.a, vec3(14.0));
  }
  void main() {
    // 4-tap box filter \u6291\u5236\u7D30\u624B\u71C8\uFF0F\u71C8\u53E3\u9583\u720D\uFF08firefly suppression\uFF09
    vec3 c = (
      sampleSafe(vUv + uTexel * vec2(-0.5, -0.5)) +
      sampleSafe(vUv + uTexel * vec2( 0.5, -0.5)) +
      sampleSafe(vUv + uTexel * vec2(-0.5,  0.5)) +
      sampleSafe(vUv + uTexel * vec2( 0.5,  0.5))
    ) * 0.25;
    float br = max(c.r, max(c.g, c.b));
    float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = (soft * soft) / max(4.0 * uKnee, 1e-4);
    float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
    // \u7A0D\u5FAE\u62C9\u9AD8\u5F69\u5EA6\uFF0C\u907F\u514D\u6DF1\u85CD\uFF0F\u9752\uFF0F\u7D05\u5149\u6CDB\u958B\u5F8C\u892A\u8272\u6210\u7070\u767D
    vec3 outC = c * max(0.0, contrib);
    float l = dot(outC, vec3(0.2126, 0.7152, 0.0722));
    outC = mix(vec3(l), outC, 1.18);
    gl_FragColor = vec4(max(outC, vec3(0.0)), 1.0);
  }
`,jM=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 sum = texture2D(tSrc, vUv).rgb * 4.0;
    sum += texture2D(tSrc, vUv - uTexel).rgb;
    sum += texture2D(tSrc, vUv + uTexel).rgb;
    sum += texture2D(tSrc, vUv + vec2(uTexel.x, -uTexel.y)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-uTexel.x, uTexel.y)).rgb;
    gl_FragColor = vec4(sum * 0.125, 1.0);
  }
`,QM=`
  uniform sampler2D tSrc;
  uniform sampler2D tPrev;
  uniform vec2 uTexel;
  uniform float uWeight;
  varying vec2 vUv;
  void main() {
    vec2 h = uTexel;
    vec3 sum = texture2D(tSrc, vUv + vec2(-h.x * 2.0, 0.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-h.x,  h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2(0.0,   h.y * 2.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2( h.x,  h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2( h.x * 2.0, 0.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2( h.x, -h.y)).rgb * 2.0;
    sum += texture2D(tSrc, vUv + vec2(0.0,  -h.y * 2.0)).rgb;
    sum += texture2D(tSrc, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
    vec3 prev = texture2D(tPrev, vUv).rgb;
    gl_FragColor = vec4(prev + (sum / 12.0) * uWeight, 1.0);
  }
`,tb=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  uniform float uPass;
  varying vec2 vUv;
  void main() {
    float stepX = uTexel.x * (uPass < 0.5 ? 2.4 : 7.5);
    vec3 acc = vec3(0.0);
    float wSum = 0.0;
    for (int i = -4; i <= 4; i++) {
      float fi = float(i);
      float w = exp(-abs(fi) * 0.42);
      vec3 c = texture2D(tSrc, vUv + vec2(fi * stepX, 0.0)).rgb;
      if (uPass < 0.5) {
        float br = max(c.r, max(c.g, c.b));
        c *= smoothstep(0.65, 1.65, br);
      }
      acc += c * w;
      wSum += w;
    }
    gl_FragColor = vec4(acc / wSum, 1.0);
  }
`,eb=`
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform sampler2D tStreak;
  uniform float uBloomStrength, uStreakStrength, uExposure, uVignette, uShow;
  varying vec2 vUv;

  // \u8FD1\u4F3C ACES Filmic\uFF0C\u4F46\u5728\u6975\u9AD8\u4EAE\u5EA6\u85CD\uFF0F\u9752\uFF0F\u7D05\u4E0A\u7A0D\u5FAE\u4FDD\u7559\u5F69\u5EA6\uFF08\u907F\u514D\u5168\u8B8A\u6B7B\u767D\uFF09
  vec3 filmic(vec3 x) {
    x *= uExposure;
    // \u8F15\u5FAE\u8272\u76F8\u4FDD\u8B77\uFF1A\u628A\u6975\u4EAE\u901A\u9053\u505A\u67D4\u548C\u6EFE\u964D
    vec3 a = x * (2.51 * x + 0.03);
    vec3 b = x * (2.43 * x + 0.59) + 0.14;
    vec3 mapped = clamp(a / b, 0.0, 1.0);
    // \u5728\u4E2D\u9593\u8ABF\u4EE5\u4E0A\u88DC\u56DE\u4E00\u9EDE\u98FD\u548C\u5EA6\uFF0C\u8B93\u6F14\u5531\u6703\u85CD\uFF0F\u7D05\uFF0F\u91D1\u5149\u67F1\u66F4\u6709\u96FB\u5149\u611F
    float l = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
    return clamp(mix(vec3(l), mapped, 1.0 + 0.14 * uShow), 0.0, 1.0);
  }

  void main() {
    vec4 sc = texture2D(tScene, vUv);
    vec3 bloom = texture2D(tBloom, vUv).rgb * uBloomStrength;
    vec3 streak = texture2D(tStreak, vUv).rgb * uStreakStrength;
    vec3 glow = bloom + streak;

    // \u8F15\u5FAE\u96FB\u5F71\u6697\u89D2\uFF08\u53EA\u5728\u958B\u6F14\u6642\u958B\u555F\uFF0C\u805A\u7126\u4E2D\u592E\u821E\u53F0\u8207\u5149\u675F\uFF09
    vec2 q = vUv * 2.0 - 1.0;
    float vig = 1.0 - dot(q * vec2(0.85, 0.95), q * vec2(0.85, 0.95)) * uVignette * uShow;

    if (sc.a < 0.02) {
      // YouTube \u6316\u6D1E\u5340\uFF1A\u4FDD\u7559 alpha = 0 \u8B93\u5E95\u5C64\u5F71\u7247\u5B8C\u6574\u986F\u793A\uFF0C\u540C\u6642\u4EE5 premultiplied additive \u8B93\u908A\u7DE3\u5149\u6688\u67D4\u548C\u6EA2\u904E\u87A2\u5E55\u908A\u6846
      vec3 spill = filmic(glow * 0.42);
      gl_FragColor = vec4(spill, 1.0);
      #include <colorspace_fragment>
      gl_FragColor = vec4(gl_FragColor.rgb * 0.55, 0.0);
      return;
    }

    vec3 hdr = (sc.rgb + glow) * vig;
    vec3 col = filmic(hdr);
    gl_FragColor = vec4(col, sc.a);
    #include <colorspace_fragment>
  }
`;function H0(i,{mobile:t=!1}={}){let e=i.getContext(),n=!!i.capabilities.isWebGL2,s=!1;try{let F=e.getExtension("WEBGL_debug_renderer_info"),k=String(F?e.getParameter(F.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"");s=/swiftshader|llvmpipe|software|mesa offscreen/i.test(k)}catch{}let r=n&&!!(e.getExtension("EXT_color_buffer_half_float")||e.getExtension("EXT_color_buffer_float")),o=!s&&r,a=r?Si:ii,l=new fr(-1,1,1,-1,0,1),c=new ar,h=$M(),f=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new jt},uThreshold:{value:.88},uKnee:{value:.36}},vertexShader:Oa,fragmentShader:JM,depthTest:!1,depthWrite:!1}),u=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new jt}},vertexShader:Oa,fragmentShader:jM,depthTest:!1,depthWrite:!1}),p=new Ae({uniforms:{tSrc:{value:null},tPrev:{value:null},uTexel:{value:new jt},uWeight:{value:.85}},vertexShader:Oa,fragmentShader:QM,depthTest:!1,depthWrite:!1}),m=new Ae({uniforms:{tSrc:{value:null},uTexel:{value:new jt},uPass:{value:0}},vertexShader:Oa,fragmentShader:tb,depthTest:!1,depthWrite:!1}),_=new Ae({uniforms:{tScene:{value:null},tBloom:{value:null},tStreak:{value:null},uBloomStrength:{value:.58},uStreakStrength:{value:.32},uExposure:{value:1.12},uVignette:{value:.14},uShow:{value:1}},vertexShader:Oa,fragmentShader:eb,depthTest:!1,depthWrite:!1}),v=new ae(h,_);v.frustumCulled=!1,c.add(v);let g=null,S=[],M=[],b=null,w=null,d=0,x=0;function y(F,k,I={}){return new Kn(Math.max(1,F),Math.max(1,k),{type:a,minFilter:Pn,magFilter:Pn,wrapS:yi,wrapT:yi,depthBuffer:!!I.depth,stencilBuffer:!1,samples:I.samples||0})}function L(F,k){if(!o||(F=Math.max(2,Math.floor(F)),k=Math.max(2,Math.floor(k)),F===d&&k===x&&g))return;C(),d=F,x=k,g=y(F,k,{depth:!0,samples:t?0:2}),S=[],M=[];let I=Math.max(2,F>>1),z=Math.max(2,k>>1);for(let yt=0;yt<4;yt++)S.push(y(I,z)),yt<3&&M.push(y(I,z)),I=Math.max(2,I>>1),z=Math.max(2,z>>1);let V=Math.max(2,F>>2),K=Math.max(2,k>>2);b=y(V,K),w=y(V,K)}function C(){g&&(g.dispose(),g=null),S.forEach(F=>F.dispose()),S=[],M.forEach(F=>F.dispose()),M=[],b&&(b.dispose(),b=null),w&&(w.dispose(),w=null)}function D(F,k,{tier:I=2,showK:z=1,energy:V=.5,thermal:K=0,strobe:yt=0}={}){if(!o||I<=0||z<.04)return i.render(F,k),!1;let tt=i.getDrawingBufferSize(new jt);if(L(tt.x,tt.y),!g)return i.render(F,k),!1;let H=i.toneMapping,U=i.autoClear;i.toneMapping=Ni,i.autoClear=!0,i.setRenderTarget(g),i.render(F,k),v.material=f,f.uniforms.tSrc.value=g.texture,f.uniforms.uTexel.value.set(1/d,1/x),f.uniforms.uThreshold.value=.88-.08*Math.min(1,K+yt*.5),i.setRenderTarget(S[0]),i.render(c,l);let bt=I>=2?4:3;v.material=u;for(let it=1;it<bt;it++){let Rt=S[it-1];u.uniforms.tSrc.value=Rt.texture,u.uniforms.uTexel.value.set(1/Rt.width,1/Rt.height),i.setRenderTarget(S[it]),i.render(c,l)}v.material=p;let dt=S[bt-1];for(let it=bt-2;it>=0;it--)p.uniforms.tSrc.value=dt.texture,p.uniforms.tPrev.value=S[it].texture,p.uniforms.uTexel.value.set(1/dt.width,1/dt.height),p.uniforms.uWeight.value=it===0?.92:.82,i.setRenderTarget(M[it]),i.render(c,l),dt=M[it];let et=M[0].texture,st=0;return I>=2&&(v.material=m,m.uniforms.tSrc.value=S[1].texture,m.uniforms.uTexel.value.set(1/S[1].width,1/S[1].height),m.uniforms.uPass.value=0,i.setRenderTarget(b),i.render(c,l),m.uniforms.tSrc.value=b.texture,m.uniforms.uTexel.value.set(1/b.width,1/b.height),m.uniforms.uPass.value=1,i.setRenderTarget(w),i.render(c,l),et=w.texture,st=(.14+V*.09+K*.14+yt*.16)*z),v.material=_,_.uniforms.tScene.value=g.texture,_.uniforms.tBloom.value=M[0].texture,_.uniforms.tStreak.value=et,_.uniforms.uBloomStrength.value=(.26+V*.12+K*.1+yt*.1)*z,_.uniforms.uStreakStrength.value=st,_.uniforms.uShow.value=z,i.setRenderTarget(null),i.render(c,l),i.toneMapping=H,i.autoClear=U,!0}return{supported:o,render:D,resize(F,k){d&&(F!==d||k!==x)&&L(F,k)},dispose(){C(),h.dispose(),f.dispose(),u.dispose(),p.dispose(),m.dispose(),_.dispose()}}}function V0(i){return new Ae({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying float vX; uniform vec3 uC1, uC2, uC3; uniform float uTime, uHit, uRaise, uMono;
      vec3 hue(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
      void main() {
        float seg = floor(vX / .5), f = fract(vX / .5);
        float ph = fract(seg * .035 - uTime * .22);
        vec3 pen = ph < .3333 ? mix(uC1, uC2, ph * 3.0) : ph < .6667 ? mix(uC2, uC3, ph * 3.0 - 1.0) : mix(uC3, uC1, ph * 3.0 - 2.0);
        vec3 c = mix(pen, hue(fract(seg * .025 - uTime * .1)), uMono);
        float gap = smoothstep(.0, .08, f) * smoothstep(1.0, .92, f);
        float chase = .55 + .45 * pow(.5 + .5 * sin(seg * .55 - uTime * 3.2), 6.0);
        gl_FragColor = vec4(c * gap * chase * (.45 + uHit * .55 + uRaise * .3), 1.0);
      }`})}function W0(i,t,e){return new Ae({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv; uniform vec3 uC1, uC2; uniform float uN, uSwing, uHit, uRaise, uFireK; uniform vec2 uSize;
      void main() {
        float x = vUv.x * uN, seg = floor(x);
        vec2 p = vec2((fract(x) - .5) * uSize.x / uN, (vUv.y - .5) * uSize.y);
        float r = length(p);
        vec2 h = fract(p / .055) - .5;                       // \u71C8\u9762\u4E0A\u4E00\u9846\u9846\u7684 LED
        float dots = smoothstep(.5, .2, length(h));
        float disc = smoothstep(.3, .27, r);
        float on = mod(seg + floor(uSwing), 2.0);            // \u6BCF\u62CD\u55AE\u96D9\u865F\u8F2A\u6D41
        float k = .22 + uHit * on * 1.1 + uRaise * .35 + uFireK * .6;
        vec3 c = mix(mod(seg, 2.0) < 1.0 ? uC1 : uC2, vec3(1.0), .25);
        float a = (disc * (.35 + .65 * dots) + exp(-r * r * 30.0) * .35) * k;
        gl_FragColor = vec4(c, a);
      }`})}var Xs=Ed(Y0(),1),q0={flow:0,crowd:1,chart:2,lyric:3,vj:4},nb=["flow","crowd","chart","lyric","vj"],Z0={cut:0,glitch:1,flash:2,wipe:3,fade:4},ib=[0,280,420,480,700],sb={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},Mh=16,gr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',rb=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Ba=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function $0({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new lr(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new en(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:Mh},()=>new en(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=K0(.6,!0,l),f=K0(5,!1,l),u=lb(q=>{c.uPopTex.value=q}),p=cb(q=>{c.uYouTex.value=q}),m=!1,_=!1;function v(){m||(m=!0,c.uIcons.value=hb())}function g(q,vt,ct){let Gt=ct.w/ct.h,ht=Gt<1?h:f,J=new Ae({uniforms:{...e,...c,uLyTex:ht.u.tex,uLyG:ht.u.g,uLyN:ht.u.n,uLyS:ht.u.s,uLyT:ht.u.t,uFrame:{value:new en(0,0,1,1)},uGAsp:{value:Gt},uAsp:{value:Gt},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:vt==="side"||vt==="wall"?1:0},uDots:{value:vt==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:fb,fragmentShader:db});q.material=J,q.layers.set(2);let gt={mesh:q,mat:J,role:vt,typo:ht,side:ct.side||(ct.x>.5?"R":"L"),w:ct.w,h:ct.h,x:ct.x,y:ct.y,group:ct.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(gt),J}function S(){let q=new Map;for(let ct of a)ct.group&&(q.has(ct.group)||q.set(ct.group,[]),q.get(ct.group).push(ct));for(let ct of q.values()){let Gt=Math.min(...ct.map(Z=>Z.x-Z.w/2)),ht=Math.max(...ct.map(Z=>Z.x+Z.w/2)),J=Math.min(...ct.map(Z=>Z.y-Z.h/2)),gt=Math.max(...ct.map(Z=>Z.y+Z.h/2));for(let Z of ct)Z.mat.uniforms.uFrame.value.set((Z.x-Z.w/2-Gt)/(ht-Gt),(Z.y-Z.h/2-J)/(gt-J),Z.w/(ht-Gt),Z.h/(gt-J)),Z.mat.uniforms.uGAsp.value=(ht-Gt)/(gt-J)}for(let ct of a)ct.mat.uniforms.uMirror.value=!ct.group&&ct.x>.5?1:0,ct.delay=ct.role==="side"?0:Math.min(260,Math.abs(ct.x)*5);let vt=a.find(ct=>ct.role==="side");c.uCrowdAsp.value=st.aspect=vt?vt.w/vt.h:.6,st.updateProjectionMatrix()}let M=null,b=[],w=null,d={},x="",y="";function L(q){if(!q||!q.lines){M=null,b=[],w=null,Et=null;return}w={lines:q.lines,beat:q.beat||null,climax:q.climax!=null?+q.climax:null,ballad:!!q.ballad},M=Xs.default.plan(w,{dur:q.dur}),b=Xs.default.notes(w,M.dur);let vt=w.beat?60/w.beat[0]:0;c.uSpan.value=vt?Math.min(3.2,Math.max(1.6,4*vt)):2.5,Et=null}function C(q){q=q||{},q.cues&&(d=q.cues),q.youTitle!=null&&(x=q.youTitle,_=!0),q.you!=null&&(y=q.you,_=!0),c.uYouAsp.value=p.asp,yt=""}let D="",F=0,k=4,I="",z=null,V=!1,K=!1,yt="",tt=!1,H="",U=-1e9;function bt(){if(!z||!V&&!K)return;let q=!1,vt=!1;for(let ct=0;ct<a.length;ct++){let Gt=a[ct];(Gt.cur.m==="lyric"||Gt.trDur&&Gt.from.m==="lyric")&&(Gt.typo===h?q=!0:vt=!0)}V&&q&&(h.draw(z.text,z.sub,z.style),V=!1),K&&vt&&(f.draw(z.text,z.sub,z.style),K=!1)}function dt(q){if(q&&q.line){let vt=(q.idx!=null?q.idx:"")+"|"+q.line+"|"+(q.sub||"");if(vt!==D){D=vt,I=q.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let ct=w&&q.idx!=null&&w.lines[q.idx];F=ct?ct.t:0,k=ct?Math.max(.8,Xs.default.lineEnd(w,q.idx,M?M.dur:1e9)-ct.t):4;let Gt=w&&(w.ballad||Xs.default.kindOf(ct)==="listen"),ht=n||Gt?3:Math.floor(Ba((q.idx||0)*13+5)*3);z={text:I,sub:q.sub||"",style:ht},V=!0,K=!0,bt()}}tt=!!(q&&q.pop),tt&&et(q.pop,q.popLabel||"",1)}function et(q,vt,ct){let Gt=q+"|"+vt+"|"+ct;Gt!==yt&&(yt=Gt,H=q,u.draw(q,vt),c.uPopDim.value=ct,ct>=1&&(U=performance.now()))}let st=new Bn(60,.6,.5,900);st.layers.set(0),st.layers.enable(3);let it=null,Rt=0,j=0,Vt=0,re=-1e9,kt=0,Ot=0,Wt=16.7,Ut="",$t=0,me=8,fe=0,Xt=!1,Jt=!1,le=new X,Se=new X,_e=new X,Me=new X,Y=new X,de=o&&o.cage?new X(o.cage.x,o.cage.y,o.cage.z):new X(0,5,(o?o.front:-20)-8),ee=null,he=null;function Tt(){return he||(he=new Li(new _i({map:ub(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:pn})),he.layers.set(3),he.visible=!!ee,he.scale.set(2.2,2.2,1),ee&&he.position.copy(Me),t.add(he),he)}function pt(q){ee=q||null,q&&Me.set(q.x,q.y+1.25,q.z),he&&(he.visible=!!q,q&&he.position.copy(Me))}let St=r.length?Array.from({length:6},(q,vt)=>r[Math.floor(Ba(vt*97+11)*r.length)]):[];function Dt(q,vt,ct){let Gt=o,ht=(Gt.front+Gt.back)/2,J=Gt.back-Gt.front,gt=Gt.width,Z=Ft=>rb(Math.min(1,Math.max(0,Ft))),ot=60;if(q==="cageLow"){let Ft=fe>.5?1:-1,Yt=Z(vt/Math.max(3.5,ct));le.set(de.x+Ft*(3.2-Yt*1.4),de.y+(o.drum?.5:-.6)+Yt*.4,de.z+6.5-Yt*1.2),Se.set(de.x,de.y+1.65,de.z),ot=40-6*Yt}else if(q==="cageOrbit"){let Ft=fe>.5?1:-1,Yt=Ft*(.42+vt*.09),ne=7.4;le.set(de.x+Math.sin(Yt)*ne,de.y+1.4+Math.sin(vt*.25)*.35,de.z+Math.cos(Yt)*ne),Se.set(de.x,de.y+1.55,de.z),ot=38}else if(q==="bandLow"){let Ft=fe>.5?1:-1,Yt=Z(vt/Math.max(4,ct));le.set(Ft*(8.5-Yt*5),Gt.top+1.35,Gt.front-.6),Se.set(-Ft*3.5,Gt.top+1.9,de.z+2.5),ot=44}else if(q==="crane"){let Ft=Z(vt/3.5);le.set(Math.sin(vt*.12)*4,Gt.top+3+(Gt.truss+6-Gt.top-3)*Ft,Gt.front-1-4*Ft),Se.set(0,0,Gt.front+J*(.35+.15*Ft)),ot=72-8*Ft}else if(q==="low"){let Ft=fe>.5?1:-1;le.set(Ft*(5+vt*.4),1.25,Gt.front+1.2),Se.set(-Ft*(2+vt*.6),2.4,Gt.front+Math.min(28,J*.4)),ot=74}else if(q==="push"&&St.length){let Ft=St[Math.floor(fe*St.length)],Yt=Z(vt/Math.max(4,ct));le.set(Ft.x*.15,Gt.top+2.6+Yt*.5,Gt.front+.5+3*Yt),Se.set(Ft.x,Ft.y+1.2,Ft.z),ot=46-18*Yt}else{let Ft=Math.sin(fe*6.28+vt*.16);le.set(0,Gt.top+2.4,Gt.front+.6),Se.set(Ft*gt*.32,2.5+J*.04,ht),ot=58}if(q==="you"&&ee){Dt("pan",vt,ct),Y.copy(Se);let Ft=Z((vt-.6)/1.1),Yt=Z((vt-1.2)/1.8),ne=le.distanceTo(Me);return Se.lerpVectors(Y,Me,Ft),ot=58+(2*Math.atan(3.5/ne)*180/Math.PI-58)*Yt,P=Yt,ot}return ot}let P=0;function T(q,vt,ct){let Gt=Math.max(0,vt-$t);P=0;let ht=Dt(Ut,n?4:Gt,me);if(n||(le.x+=Math.sin(q*.0011)*.05,le.y+=Math.sin(q*.0017)*.04+ct*.04,Se.x+=Math.sin(q*7e-4)*.15),st.position.copy(le),st.fov=ht,st.updateProjectionMatrix(),st.lookAt(Se),Ut==="you"&&ee&&P>.05){(_||!p.ready())&&(_=!1,p.draw(x,y)),_e.copy(Me).project(st);let J=_e.z<1&&Math.abs(_e.x)<1.2&&Math.abs(_e.y)<1.2;c.uYou.value.set((_e.x+1)/2,(_e.y+1)/2,P,J?1:0)}else c.uYou.value.w=0}let $=["cageLow","cageOrbit","bandLow"],Et=null,rt=null,Bt=-1;function zt(q,vt){let ct=q.role==="side"?q.side==="R"?vt.R:vt.L:vt.looks&&vt.looks[q.role]||{m:"flow"};return!Jt&&ct.m==="chart"&&(q.role==="side"?ct=q.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:q.role==="wall"?ct={m:"vj",vj:2}:q.role==="riser"?ct={m:"vj",vj:0}:ct={m:"flow"}),ct}function Pt(q){if(!q)return"";if(!Jt&&q.type==="chart")return $[Math.floor(Ba(Math.round(q.t0*10)+17)*$.length)];if(!Jt&&q.cam&&q.cam!=="you"&&q.cam!=="crane"){let vt=Ba(Math.round(q.t0*10)+29);if(vt<.55)return $[Math.floor(vt/.55*$.length)]}return q.cam||""}function It(q,vt,ct){rt=q;let Gt=Pt(q);Gt&&(Ut!==Gt||$t!==q.t0)&&(Ut=Gt,$t=q.t0,me=q.t1-q.t0,fe=Ba(Math.round(q.t0*10)+3)),Gt||(Ut="");let ht=Z0[q.tr]||0;n&&ht&&(ht=Z0.fade);for(let J of a){let gt=zt(J,q);if(gt.m===J.cur.m&&(gt.vj||0)===(J.cur.vj||0))continue;J.from=J.cur,J.cur=gt;let Z=J.mat.uniforms;Z.uModeA.value=q0[J.from.m],Z.uVjA.value=J.from.vj||0,Z.uModeB.value=q0[gt.m],Z.uVjB.value=gt.vj||0,Z.uTrType.value=ht,J.trAt=vt,J.trDur=ib[ht],Z.uTr.value=J.trDur?0:1}}function qt(q){Jt=!!q,Jt&&v(),Et=null}function W(q,vt,ct,Gt){let ht=ct&&ct.t!=null?ct.t:q/1e3,J,gt;Gt?M&&ct?(Bt=Xs.default.at(M,ht),J=M.segs[Bt],gt="b"+Bt):(J=Xs.default.idle(q/1e3),gt="i"+J.key,Bt=-1):(J=Xs.default.standby(),gt="standby",Bt=-1),gt!==Et&&(Et=gt,It(J,q,ht));for(let ne of a){if(!ne.trDur)continue;let oe=(q-ne.trAt-ne.delay)/ne.trDur;ne.mat.uniforms.uTr.value=Math.min(1,Math.max(0,oe)),oe>=1&&(ne.trDur=0)}Xt=a.some(ne=>ne.cur.m==="crowd"||ne.trDur&&ne.from.m==="crowd"),Xt?(Tt(),T(q,M&&ct?ht:q/1e3,ct&&ct.hit||0)):c.uYou.value.w=0;let Z=w&&w.beat;c.uBeatX.value=Z?(ht-Z[1])/(60/Z[0]):-1,c.uBeatP.value=Z?60/Z[0]:.5;let ot=0,Ft=null;if(b.length&&M&&ct){let ne=0,oe=b.length;for(;ne<oe;){let Kt=ne+oe>>1;b[Kt].t+b[Kt].len<ht-.35?ne=Kt+1:oe=Kt}for(let Kt=ne;Kt<b.length&&ot<Mh;Kt++){let ie=b[Kt];if(ie.t>ht+c.uSpan.value*1.05)break;c.uNotes.value[ot++].set(ie.t-ht,sb[ie.kind]||0,ie.len,ie.first?1:0),!Ft&&ie.t>ht&&(Ft=ie)}}c.uNoteN.value=ot,!tt&&Ft&&d[Ft.kind]&&et(Ft.kind==="call"&&Ft.label?Ft.label:d[Ft.kind],"NEXT",.55);let Yt=tt?1:Ft?.85:0;c.uPop.value+=(Yt-c.uPop.value)*Math.min(1,vt*(Yt>c.uPop.value?12:5)),!n&&tt&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(q-U)/300))),bt(),h.u.t.value.x=f.u.t.value.x=M&&ct?ht-F:99,h.u.t.value.y=f.u.t.value.y=k}let Lt=new ts,B=new Pe,R=new X,N=s?[160,240,360]:[160,240,360,480,640];function G(q,vt,ct,Gt){if(Wt+=((ct||16.7)-Wt)*.08,!Xt)return;B.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Lt.setFromProjectionMatrix(B);let ht=0;for(let Z of a){if(Z.cur.m!=="crowd"&&!(Z.trDur&&Z.from.m==="crowd"))continue;Z.mesh.getWorldPosition(R),Z.mesh.geometry.boundingSphere||Z.mesh.geometry.computeBoundingSphere();let ot=Z.mesh.geometry.boundingSphere.radius*Math.max(Z.mesh.scale.x,Z.mesh.scale.y);if(!Lt.intersectsSphere({center:R,radius:ot}))continue;let Ft=Math.max(1,q.position.distanceTo(R));ht=Math.max(ht,Z.h/(2*Ft*Math.tan(q.fov*Math.PI/360))*vt)}if(ht<24)return;let J=N.find(Z=>Z>=ht*1.1)||N[N.length-1];if(J!==j&&(j=J,Vt=Gt),!it||J!==Rt&&Gt-Vt>1e3){Rt=J;let Z=Math.round(Rt*c.uCrowdAsp.value);it?it.setSize(Z,Rt):(it=new Kn(Z,Rt,{minFilter:Pn,magFilter:Pn,depthBuffer:!0}),c.uCrowd.value=it.texture)}if(Ot=Wt<18?s?20:30:Wt<24?s?15:24:Wt<33?12:8,ht<140&&(Ot=Math.min(Ot,15)),Gt-re<1e3/Ot-2)return;re=Gt;let gt=i.getRenderTarget();i.setRenderTarget(it),i.render(t,st),i.setRenderTarget(gt),kt++}let mt={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function nt(){return rt&&(mt.type=rt.type,mt.tr=rt.tr,mt.t0=rt.t0,mt.key=Bt>=0?Et:rt.key),mt.next=M&&Bt>=0&&M.segs[Bt+1]||null,mt}function lt(q){c.uLvl.value=q}let wt=()=>c.uLvl.value;function Nt(){let q=ct=>a.filter(Gt=>Gt.role===ct),vt={};for(let ct of a)ct.role!=="side"&&!(ct.role in vt)&&(vt[ct.role]=ct.cur.m+(ct.cur.m==="vj"?ct.cur.vj:""));return{seg:Bt,type:rt?rt.type:"",cam:Ut,chartMode:Jt,side:q("side").map(ct=>ct.cur.m+(ct.cur.m==="vj"?ct.cur.vj:"")),roles:vt,count:a.length,tr:a.map(ct=>+ct.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:kt,hz:Ot,res:it?[it.width,it.height]:null},notes:c.uNoteN.value,pop:H,popLvl:+c.uPop.value.toFixed(2),lyric:I,segs:M?M.segs.length:0,board:M?M.segs.map(ct=>[+ct.t0.toFixed(2),ct.type,ct.cam]):null}}function ut(){it&&(it.dispose(),it=null),h.dispose(),f.dispose(),u.dispose(),p.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),he&&(he.material.map&&he.material.map.dispose(),he.material.dispose(),t.remove(he),he=null);for(let q of a)q.mat.dispose()}return{add:g,finalize:S,setSong:L,setInfo:C,setLine:dt,setSeat:pt,setLevel:lt,level:wt,setChartMode:qt,currentSeg:nt,update:W,render:G,state:Nt,dispose:ut,MODE_NAME:nb}}function za(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var ob=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),ab=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function K0(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new en(1,1,0,0)},n:{value:new en(0,0,0,0)},s:{value:new X(n,s,t?1:0)},t:{value:new en(99,4,0,0)}};function c(){a||([r,o]=za(n,s),a=new dn(r),a.anisotropy=4,l.tex.value=a)}function h(p){let m=p.trim().split(/\s+/).filter(Boolean),_=Array.from(m.join("")),v=_.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(x=>Array.from(x).length))<=11)return m.map(x=>Array.from(x));let b=v<=7?1:v<=16?2:v<=27?3:4,w=Math.ceil(v/b),d=[];for(let x=0;x<v;x+=w)d.push(_.slice(x,x+w));return d}if(v<=12||m.length<2&&v<=16)return[_];let g=Math.ceil(v/2),S=0,M=1e9;for(let b=0;b<m.length-1;b++)S+=Array.from(m[b]).length,Math.abs(S-v/2)<M&&(M=Math.abs(S-v/2),g=S);return M>v*.25&&(g=Math.ceil(v/2)),[_.slice(0,g),_.slice(g)]}function f(p,m,_){c(),o.clearRect(0,0,n,s);let v=h(p).slice(0,4),g=v.reduce((d,x)=>d+x.length,0),S=Math.max(1,...v.map(d=>d.length)),M,b,w;if(t?(M=Math.min(s*.8/S,n*.9/(v.length*1.16),n*.42),b=M*1.16,w=s*.06):(M=Math.min(s*.66/v.length/1.1,n*.94/S),b=M*1.1,w=Math.max(s*.04,(s*.8-v.length*b)/2+(b-M)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(M*.86)}px ${gr}`,o.fillStyle="#fff",v.forEach((d,x)=>d.forEach((y,L)=>{let C,D;t?(C=n/2+(v.length-1)/2*b-x*b,D=w+(L+.5)*M):(C=(n-d.length*M)/2+(L+.5)*M,D=w+x*b+M/2),o.save(),o.translate(C,D),t&&ob.has(y)&&o.rotate(Math.PI/2),t&&ab.has(y)&&o.translate(M*.3,-M*.3),o.fillText(y,0,M*.04),o.restore()})),m){let d=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${d}px ${gr}`,!(o.measureText(m).width<=n*.92||d<=14);)d-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(M,b,w,v.length),l.n.value.set(v[0]?v[0].length:0,v[1]?v[1].length:0,v[2]?v[2].length:0,v[3]?v[3].length:0),l.t.value.z=_,l.t.value.w=g,a.needsUpdate=!0}function u(){a&&(a.dispose(),a=null)}return{u:l,draw:f,dispose:u}}function lb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=za(1024,256),r=new dn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let h=150;for(;s.font=`900 ${h}px ${gr}`,!(s.measureText(l).width<=1024*.94||h<=40);)h-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=h*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${gr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function cb(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=za(640,200),r=new dn(n),r.colorSpace=$e,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let h=40;s.beginPath(),s.moveTo(h,8),s.arcTo(632,8,632,192,h),s.arcTo(632,192,8,192,h),s.arcTo(8,192,8,8,h),s.arcTo(8,8,632,8,h),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${gr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${gr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function hb(){let[t,e]=za(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${gr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new dn(t);return s.colorSpace=$e,s}function ub(){let[i,t]=za(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new dn(i);return n.colorSpace=$e,n}var fb=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,db=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${Mh}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
  uniform sampler2D uLyTex; uniform vec4 uLyG, uLyN, uLyT; uniform vec3 uLyS;

  float h11(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  vec3 palAt(float i) {
    int k = int(mod(floor(i + .5), max(uNCol, 1.0)));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float inside(vec2 q) { return step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0); }
  // \u8CBC\u5716\u7167\u6BD4\u4F8B\u653E\u9032\u9019\u584A\uFF08contain\uFF09\u3001\u586B\u6EFF\uFF08cover\uFF09\uFF1BunCover \u662F\u53CD\u904E\u4F86
  vec2 fitIn(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.x *= a / ta; else p.y *= ta / a; return p + .5; }
  vec2 fitCover(vec2 uv, float a, float ta) { vec2 p = uv - .5; if (a > ta) p.y *= ta / a; else p.x *= a / ta; return p + .5; }
  vec2 unCover(vec2 q, float a, float ta) { vec2 p = q - .5; if (a > ta) p.y /= ta / a; else p.x /= a / ta; return p + .5; }

  // \u5E73\u5E38\u7684 LED \u756B\u9762\uFF1AAdo \u62DB\u724C\u9AD8\u53CD\u5DEE\u51B7\u85CD\u6DF1\u9ED1\u57FA\u5E95\uFF0B\u7DE9\u6162\u6D41\u52D5\u7684\u821E\u53F0\u5149\u5E55\uFF08\u4E16\u754C\u5EA7\u6A19\uFF0C\u76F8\u9130\u677F\u5B50\u9023\u6210\u4E00\u6574\u9762\uFF09
  vec3 flow() {
    vec2 p = vW.xy - uCen;
    vec3 coldBlue = vec3(0.01, 0.48, 0.96);
    vec3 base1 = mix(uC1, coldBlue, 0.35);
    float n1 = noise(p * 0.14 + vec2(uTime * 0.14, -uTime * 0.08));
    float n2 = noise(p * 0.32 - vec2(uTime * 0.11, uTime * 0.18));
    float wave = smoothstep(0.28, 0.85, n1 * 0.6 + n2 * 0.4);
    float band = exp(-pow((p.y * 0.14 + sin(p.x * 0.12 - uTime * 0.55) * 0.7), 2.0) * 3.2);
    vec3 c = vec3(0.006, 0.012, 0.028) + base1 * (wave * 0.16 + band * 0.32);
    c += mix(uC2, vec3(0.85, 0.95, 1.0), 0.45) * pow(band, 4.0) * (0.28 + uHit * 0.45 + uRaise * 0.35);
    c = mix(c, vec3(1.0, 0.38, 0.1), uFireK * 0.62);
    return c * (0.65 + uHit * 0.42 + uRaise * 0.35 + uFireK * 0.45);
  }

  // \u73FE\u4EE3\u65E5\u7CFB\u5927\u578B\u6F14\u5531\u6703 LED \u8996\u89BA\uFF08Ado \u9AD8\u53CD\u5DEE\u51B7\u85CD\u7F8E\u5B78\uFF09\uFF1A
  //   0 \u9AD8\u53CD\u5DEE\u983B\u9583\u5149\u67F5\uFF08Strobe Columns\uFF09\u30011 \u6D41\u52D5\u6697\u9ED1\u51B7\u7159\uFF08Obsidian Mist\uFF09\u3001
  //   2 \u6383\u63CF\u5149\u5E55\uFF08Horizon Light Curtains\uFF09\u30013 \u9AD8\u6F6E\u7206\u88C2\u5149\u675F\uFF08Climax Nova\uFF09\u30014 \u6975\u7C21\u77E9\u9663\u8108\u52D5\uFF08Pulse Matrix\uFF09
  vec3 vj(float k, vec2 g) {
    vec2 p = (g - .5) * vec2(uGAsp, 1.0);
    float t = uTime * (uReduce > .5 ? .2 : 1.0), hit = uReduce > .5 ? 0.0 : uHit;
    vec3 adoBlue = vec3(0.01, 0.58, 1.0);
    vec3 c1 = mix(palAt(uColIdx), adoBlue, 0.38);
    vec3 c2 = mix(palAt(uColIdx + 1.0), vec3(0.88, 0.96, 1.0), 0.35);
    vec3 bg = vec3(0.005, 0.009, 0.022), c = bg;
    float r = length(p) + 1e-3, a = atan(p.y, p.x);
    if (k < .5) {
      // 0: Architectural Strobe Columns \u2014 \u9AD8\u53CD\u5DEE\u76F4\u689D\u983B\u9583\u5149\u67F1
      float cols = max(4.0, floor(7.0 * uGAsp + 2.0));
      float cx = floor(g.x * cols), fx = fract(g.x * cols);
      float bar = smoothstep(0.08, 0.22, fx) * smoothstep(0.92, 0.78, fx);
      float ph = sin(cx * 1.35 - t * 3.6 + uSeed);
      float pulse = smoothstep(0.25, 0.95, 0.5 + 0.5 * ph);
      float strobe = step(0.62, h11(cx * 3.7 + floor(uSwing * 2.0))) * hit;
      float vGrad = smoothstep(0.0, 0.35, g.y) * smoothstep(1.0, 0.15, g.y);
      c += c1 * bar * (0.12 + pulse * 0.58) * vGrad + c2 * bar * (pow(pulse, 5.0) * 0.65 + strobe * 1.15);
      c += c1 * exp(-abs(g.y - 0.5) * 14.0) * (0.2 + hit * 0.55);
    } else if (k < 1.5) {
      // 1: Liquid Obsidian Mist \u2014 \u6697\u9ED1\u6DF1\u85CD\u51B7\u7159\u8207\u51B7\u767D\u8F2A\u5ED3\u5149\uFF08\u6292\u60C5\uFF0F\u524D\u594F\u8CEA\u611F\uFF09
      vec2 q = p * 1.9;
      float w1 = noise(q + vec2(t * 0.16, -t * 0.11));
      float w2 = noise(q * 1.8 + vec2(w1 * 1.6 - t * 0.14, w1 * 1.2 + t * 0.09));
      float mist = smoothstep(0.32, 0.82, w2);
      float edge = smoothstep(0.54, 0.62, w2) * smoothstep(0.74, 0.64, w2);
      c += c1 * mist * 0.42 * (1.0 - smoothstep(0.2, 1.25, r) * 0.65);
      c += c2 * edge * (0.95 + hit * 0.85);
    } else if (k < 2.5) {
      // 2: Horizon Light Curtains \u2014 \u92B3\u5229\u659C\u5411\u821E\u53F0\u6383\u63CF\u5149\u5E55
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float ang = sin(t * (0.38 + fi * 0.09) + fi * 1.9 + uSeed) * 0.65;
        vec2 o = vec2((fi / 3.0 - 0.5) * uGAsp * 0.72, -0.58);
        vec2 d = vec2(sin(ang), cos(ang)), rel = p - o;
        float along = dot(rel, d), dist = abs(rel.x * d.y - rel.y * d.x);
        float beam = exp(-dist * dist * 520.0) * step(0.0, along) * (1.0 - smoothstep(0.45, 1.65, along));
        c += mix(c1, c2, step(1.5, fi)) * beam * (1.15 + hit * 0.9);
      }
      float horizon = exp(-abs(g.y - 0.18) * 18.0);
      c += c1 * horizon * (0.25 + hit * 0.45);
    } else if (k < 3.5) {
      // 3: Climax Nova Flash \u2014 \u526F\u6B4C\u9AD8\u6F6E\u5F37\u70C8\u653E\u5C04\u5149\u675F\uFF0B\u71BE\u71B1\u706B\u5149\u9EDE\u7DB4
      float rays = pow(0.5 + 0.5 * cos(a * 12.0 - t * 1.8), 10.0) * exp(-r * 0.95);
      float sub = pow(0.5 + 0.5 * cos(a * 6.0 + t * 1.1), 16.0) * exp(-r * 0.6);
      float core = exp(-r * 5.2);
      c += c1 * rays * (0.9 + hit * 1.1) + c2 * (sub * 0.85 + core * (0.75 + hit * 1.3));
      c += vec3(1.0, 0.45, 0.16) * uFireK * (0.35 + rays * 0.85);
    } else {
      // 4: Minimalist Pulse Matrix \u2014 \u6975\u7C21\u9AD8\u53CD\u5DEE\u6A6B\u5411\u5149\u5E36\u8108\u52D5
      float rows = 14.0, ry = floor(g.y * rows), fy = fract(g.y * rows);
      float thin = smoothstep(0.18, 0.45, fy) * smoothstep(0.82, 0.55, fy);
      float wave = 0.5 + 0.5 * sin(ry * 0.75 - t * 3.2 + abs(g.x - 0.5) * 4.5);
      float mask = smoothstep(0.45, 0.96, wave) * (1.0 - abs(g.x - 0.5) * 1.1);
      c += mix(c1, c2, pow(wave, 3.0)) * thin * max(0.0, mask) * (0.8 + hit * 0.95 + uRaise * 0.35);
    }
    return c;
  }

  // \u821E\u53F0\uFF0F\u89C0\u773E\u5373\u6642\u8F49\u64AD\u93E1\u982D\uFF08IMAG\uFF09\uFF1AAdo \u9AD8\u53CD\u5DEE\u51B7\u85CD\u96FB\u5F71\u7D1A\u8ABF\u8272\uFF0B\u9AD8\u5149\u5FAE\u6CDB\u5149\uFF0B\u7D30\u7DFB\u6697\u89D2\uFF0B\u6975\u5FAE\u81A0\u7247\u9846\u7C92
  vec3 crowd(vec2 uv) {
    vec2 q = fitCover(uv, uAsp, uCrowdAsp);
    vec3 raw = texture2D(uCrowd, q).rgb;
    // \u5FAE\u5F31\u6A6B\u5411\u8B8A\u5F62\u93E1\u982D\u5149\u6688\uFF08Anamorphic highlight streak\uFF09\uFF1A\u9AD8\u5149\u8655\u62C9\u51FA\u4E00\u7D72\u51B7\u85CD\u5149\u7D72
    vec3 sL = texture2D(uCrowd, q - vec2(0.012, 0.0)).rgb;
    vec3 sR = texture2D(uCrowd, q + vec2(0.012, 0.0)).rgb;
    float hi = smoothstep(0.45, 1.0, max(raw.r, max(raw.g, raw.b)));
    vec3 streak = max(vec3(0.0), (sL + sR) * 0.5 - 0.35) * vec3(0.35, 0.78, 1.0) * 0.65;
    // \u96FB\u5F71\u7D1A S-curve \u9AD8\u53CD\u5DEE\uFF0B\u6DF1\u85CD\u6697\u90E8\u58D3\u6DF1\uFF0B\u51B7\u767D\u9AD8\u5149\u63D0\u4EAE
    vec3 c = raw * 1.28;
    c = smoothstep(vec3(0.025), vec3(0.96), c);
    vec3 coldTint = mix(vec3(0.012, 0.03, 0.068), vec3(0.94, 0.98, 1.0), c);
    c = mix(c, coldTint, 0.42) + streak + vec3(0.08, 0.22, 0.38) * hi * 0.22;
    // \u7D30\u7DFB\u96FB\u5F71\u6697\u89D2\u8207\u6975\u8F15\u5FAE\u6709\u6A5F\u566A\u9EDE\uFF08\u6E1B\u5C11\u52D5\u614B\u6642\u56FA\u5B9A\uFF09
    float vig = 1.0 - smoothstep(0.32, 0.84, length((uv - 0.5) * vec2(1.0, 1.12)));
    c *= 0.56 + 0.44 * vig;
    float grain = (h21(floor(uv * 320.0) + floor(uTime * (uReduce > 0.5 ? 0.0 : 18.0))) - 0.5) * 0.032;
    c += grain;
    if (uYou.w > .5) {
      vec2 f = unCover(uYou.xy, uAsp, uCrowdAsp);
      float k = uYou.z, h0 = .075 + .12 * (1.0 - k);
      vec2 half_ = vec2(h0 / uAsp, h0), d = abs(uv - f) / half_;
      float inBox = step(max(d.x, d.y), 1.0);
      c *= mix(1.0, .45, (1.0 - inBox) * k);
      float edge = step(.86, max(d.x, d.y)) * inBox * step(.55, min(d.x, d.y));
      vec3 amber = vec3(1.0, .78, .25);
      c = mix(c, amber * (1.1 + .4 * sin(uTime * 8.0)), edge * smoothstep(.2, .6, k));
      // \u6A19\u7C64\uFF1A\u6846\u7684\u6B63\u4E0A\u65B9\uFF08\u592A\u4E0A\u9762\u5C31\u653E\u4E0B\u9762\uFF09
      float th = .065, tw = th * uYouAsp / uAsp;
      vec2 tc = vec2(clamp(f.x, tw * .5 + .02, 1.0 - tw * .5 - .02), f.y + h0 + th * .75);
      if (tc.y > 1.0 - th * .6) tc.y = f.y - h0 - th * .75;
      vec2 tu = (uv - tc) / vec2(tw, th) + .5;
      vec4 tg = texture2D(uYouTex, tu) * inside(tu);
      c = mix(c, tg.rgb, tg.a * smoothstep(.5, .9, k));
    }
    return max(vec3(0.0), c);
  }

  // \u61C9\u63F4\u8B5C\u9762\uFF1A\u76F4\u7684\u87A2\u5E55\u97F3\u7B26\u5F80\u4E0B\u6389\u3001\u6A6B\u7684\u5F80\u5DE6\u8DD1\uFF1B\u4E09\u8ECC\uFF08\u62CD\u624B\u985E\uFF0F\u558A\u8072\u3001\u52D5\u4F5C\uFF0F\u8DF3\u3001\u63EE\u624B\u71C8\uFF09\uFF0C\u5224\u5B9A\u7DDA\u78B0\u5230\u6642\u9583
  vec3 chart(vec2 uv) {
    bool vert = uAsp < 1.0;
    vec2 P = vec2(uv.x * uAsp, uv.y);
    float Al = vert ? 1.0 : uAsp, Bl = vert ? uAsp : 1.0;
    float A = vert ? P.y : P.x, B = vert ? P.x : P.y;
    float Aj = Al * (vert ? .34 : .12), As = Al * (vert ? .8 : .98);
    vec3 c1 = palAt(uColIdx), c2 = palAt(uColIdx + 1.0);
    vec3 col = vec3(.01, .012, .03) + c1 * .05;
    float lb = fract(B / Bl * 3.0);
    float lane = smoothstep(.0, .02, lb) * smoothstep(1.0, .98, lb);
    col += c1 * .035 * lane * step(Aj - .02, A) * step(A, As);
    col += c1 * .25 * (1.0 - lane) * step(A, As);
    // \u62CD\u7DDA\uFF1A\u5C0F\u7BC0\u7DDA\u4EAE\u4E00\u9EDE
    if (uBeatX > -.5) {
      float kb = ceil(uBeatX);
      for (int i = 0; i < 12; i++) {
        float kk = kb + float(i), Ak = Aj + (kk - uBeatX) * uBeatP / uSpan * (As - Aj);
        if (Ak > As) break;
        float bar = mod(kk, 4.0) < .5 ? 1.0 : .35;
        col += c2 * bar * .25 * exp(-pow((A - Ak) * 180.0, 2.0));
      }
    }
    float R = min(Bl / 3.0 * .34, (As - Aj) * .1), hitK = 0.0;
    for (int i = 0; i < ${Mh}; i++) {
      if (float(i) >= uNoteN) break;
      vec4 nt = uNotes[i];
      float kind = nt.y, ln = kind > .5 && kind < 2.5 ? 0.0 : kind > 2.5 && kind < 4.5 ? 2.0 : 1.0;
      float Bc = Bl * (ln + .5) / 3.0, An = Aj + nt.x / uSpan * (As - Aj);
      vec2 cc = vert ? vec2(Bc, An) : vec2(An, Bc);
      vec3 nc = kind < .5 ? vec3(1.0, .8, .3) : kind > 2.5 && kind < 3.5 ? vec3(1.0, .45, .55) : mix(c1, vec3(1.0), .25);
      if (nt.x < 0.0) {
        hitK = max(hitK, exp(nt.x * 10.0) * step(-.3, nt.x));
        float rr = R * (1.0 + -nt.x * 7.0), dd = abs(length(P - (vert ? vec2(Bc, Aj) : vec2(Aj, Bc))) - rr);
        col += nc * exp(-dd * dd * 9000.0) * max(0.0, 1.0 + nt.x * 3.3) * 1.5;
      }
      // \u9577\u6309\uFF08\u558A\u8072\u3001\u52D5\u4F5C\uFF09\uFF1A\u62D6\u4E00\u689D\u5C3E\u5DF4
      if (nt.z > 0.05) {
        float a0 = max(An, Aj), a1 = Aj + (nt.x + nt.z) / uSpan * (As - Aj);
        float on = step(a0, A) * step(A, min(a1, As)) * step(abs(B - Bc), R * .32);
        col = mix(col, nc * .55, on * .8);
      }
      if (nt.x < -.06 || An > As + R) continue;
      float d = length(P - cc), fade = smoothstep(As + R, As - R * .5, An);
      float disc = smoothstep(R, R * .9, d), ring = smoothstep(R * .14, .0, abs(d - R * .93));
      vec2 iu = (P - cc) / (R * 1.5) + .5;
      vec4 ic = texture2D(uIcons, vec2((kind + clamp(iu.x, 0.0, 1.0)) / 6.0, clamp(iu.y, 0.0, 1.0))) * inside(iu);
      vec3 nb = mix(vec3(.02, .025, .05), nc * .35, .7) * (kind > 1.5 && kind < 2.5 ? .4 : 1.0);
      col = mix(col, nb, disc * fade);
      col = mix(col, ic.rgb, ic.a * disc * fade);
      col += nc * ring * fade * 1.3 + nc * exp(-pow(d / R - 1.0, 2.0) * 6.0) * .25 * fade;
    }
    // \u5224\u5B9A\u7DDA
    float jl = exp(-pow((A - Aj) * 120.0, 2.0));
    col += mix(c1, vec3(1.0), .35 + hitK * .5) * jl * (.8 + hitK * 2.0);
    col += c1 * hitK * .25 * exp(-abs(A - Aj) * 12.0);
    // \u76F4\u7684\u87A2\u5E55\uFF1A\u6700\u4E0A\u9762\u4E00\u689D\u653E\u63D0\u793A\u5927\u5B57
    if (vert) {
      vec2 band0 = vec2(0.02, As + .015), band1 = vec2(.98, .99);
      vec2 bu = (uv - band0) / (band1 - band0);
      float bAsp = (band1.x - band0.x) * uAsp / (band1.y - band0.y);
      vec2 pu = fitIn(bu, bAsp, 4.0);
      vec4 p = texture2D(uPopTex, pu) * inside(pu) * inside(bu);
      col = mix(col, p.rgb * uPopDim, p.a * min(uPop, 1.0));
      col += c1 * p.a * max(0.0, uPop - 1.0) * 2.0;
    }
    return col;
  }

  // \u6B4C\u8A5E\uFF1A\u6BCF\u500B\u5B57\u4E00\u683C\uFF0C\u7167\u9019\u53E5\u904E\u4E86\u591A\u4E45\u4E00\u500B\u4E00\u500B\u51FA\u4F86\uFF08\u6A23\u5F0F\u898B lyricTypo\uFF09\uFF0C\u5531\u5230\u7684\u5B57\u4EAE\u8D77\u4F86\uFF0C\u53E5\u5C3E\u6563\u958B
  vec3 lyric(vec2 uv) {
    vec3 c1 = palAt(uColIdx), c2 = palAt(uColIdx + 1.0);
    vec3 bg = vec3(.012, .014, .03) + mix(c1, c2, uv.y) * .13 * (1.0 - uv.y);
    bg += c1 * .04 * step(.5, fract((uv.x * uAsp + uv.y) * 4.0 - uTime * .12));
    bg *= .85 + uHit * .3;
    vec2 q = fitIn(uv, uAsp, uLyS.x / uLyS.y);
    if (inside(q) < .5) return bg;
    vec2 px = vec2(q.x * uLyS.x, (1.0 - q.y) * uLyS.y);
    float cell = uLyG.x, pitch = uLyG.y, ngr = uLyG.w, grp, idx, gN = 0.0, pre = 0.0;
    vec2 o;
    bool ok;
    if (uLyS.z > .5) {
      float right = uLyS.x * .5 + (ngr - 1.0) * .5 * pitch;
      grp = floor((right - px.x) / pitch + .5);
      float cx = right - grp * pitch;
      idx = floor((px.y - uLyG.z) / cell);
      o = vec2(cx - cell * .5, uLyG.z + idx * cell);
      ok = abs(px.x - cx) < cell * .5;
    } else {
      grp = floor((px.y - uLyG.z + (pitch - cell) * .5) / pitch);
      o.y = uLyG.z + grp * pitch;
      ok = px.y >= o.y && px.y < o.y + cell;
    }
    if (grp > -.5 && grp < 3.5) {
      gN = grp < .5 ? uLyN.x : grp < 1.5 ? uLyN.y : grp < 2.5 ? uLyN.z : uLyN.w;
      pre = grp < .5 ? 0.0 : grp < 1.5 ? uLyN.x : grp < 2.5 ? uLyN.x + uLyN.y : uLyN.x + uLyN.y + uLyN.z;
    }
    if (uLyS.z < .5) { float x0 = (uLyS.x - gN * cell) * .5; idx = floor((px.x - x0) / cell); o.x = x0 + idx * cell; }
    float echo = texture2D(uLyTex, (q - .5) * .42 + vec2(.5, .62)).a;
    bg += c1 * echo * .07;
    ok = ok && grp > -.5 && grp < ngr - .5 && idx > -.5 && idx < gN - .5;
    if (!ok) { vec4 tr = texture2D(uLyTex, q); return mix(bg, tr.rgb, tr.a * clamp(uLyT.x * 2.0, 0.0, 1.0)); }
    float k = pre + idx, N = max(uLyT.w, 1.0), el = uLyT.x, du = max(uLyT.y, .6), style = uLyT.z;
    vec2 L = (px - o) / cell - .5;
    float stag = min(.09, du * .55 / N), r = clamp((el - k * stag) / .32, 0.0, 1.0);
    float fill = clamp(el / (du * .92) * N - k, 0.0, 1.0);
    float e = clamp((el - du + .25) / .35, 0.0, 1.0) * step(el, 98.0);
    float a = r, s = 1.0;
    if (uReduce > .5 || style > 2.5) { a = r; }
    else if (style < .5) { s = r < 1.0 ? mix(.15, 1.0, 1.0 - pow(1.0 - r, 3.0)) * (1.0 + .12 * sin(r * 3.1416)) : 1.0; }
    else if (style < 1.5) { L.y += (1.0 - (1.0 - pow(1.0 - r, 3.0))) * 1.0; a = step(.01, r); }
    else { L.x += (h21(vec2(k, floor(uTime * 24.0))) - .5) * .45 * (1.0 - r); a = step(h21(vec2(k * 3.1, floor(uTime * 30.0))), r * 1.4); }
    if (uReduce < .5) { L += vec2(h11(k) - .5, h11(k + 7.0) - .9) * e * .9; s *= 1.0 - e * .4; }
    a *= 1.0 - e;
    L /= s * (1.0 + uHit * .05 * (1.0 - uReduce));
    if (abs(L.x) > .5 || abs(L.y) > .5) return bg;
    vec2 tp = (o + (L + .5) * cell) / uLyS.xy;
    tp.y = 1.0 - tp.y;
    float gA = texture2D(uLyTex, tp).a, glow = texture2D(uLyTex, tp, 3.5).a;
    vec3 txt = mix(vec3(.62, .66, .74), vec3(1.0), fill);
    vec3 col = bg + mix(c1, c2, .3) * glow * a * (.35 + .9 * fill);
    return mix(col, txt, gA * a);
  }

  vec3 content(float m, float k, vec2 uv, vec2 g) {
    vec3 c;
    if (m < .5) return flow();
    if (m < 1.5) c = crowd(uv);
    else if (m < 2.5) c = chart(uv);
    else if (m < 3.5) c = lyric(uv);
    else c = vj(k, g);
    return c * (uScreen > .5 ? uLvl : .8);
  }

  void main() {
    vec2 g = uFrame.xy + vUv * uFrame.zw;
    if (uMirror > .5) g.x = 1.0 - g.x;
    vec3 c = content(uModeB, uVjB, vUv, g);
    if (uTr < 1.0) {
      float t = uTr;
      if (uTrType < 1.5) {
        // \u6545\u969C\uFF1A\u65B9\u584A\u932F\u4F4D\u3001\u8272\u5DEE\uFF0C\u65B9\u584A\u4E00\u584A\u584A\u63DB\u6210\u65B0\u756B\u9762
        vec2 blk = floor(vUv * vec2(10.0, 14.0));
        float rnd = h21(blk + floor(uTime * 30.0)), w = 1.0 - abs(t * 2.0 - 1.0);
        vec2 off = vec2((rnd - .5) * .2 * w, 0.0);
        vec3 a = content(uModeA, uVjA, vUv + off, g + off), b = content(uModeB, uVjB, vUv - off, g - off);
        c = h21(blk) < t ? b : a;
        c.r = mix(c.r, content(uModeB, uVjB, vUv + vec2(.012 * w, 0.0), g).r, w * .6);
      } else if (uTrType < 2.5) {
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = mix(a, c, step(.45, t)) + vec3(1.0) * (1.0 - abs(t * 2.2 - 1.0)) * 1.3 * (uScreen > .5 ? uLvl : .6);
      } else if (uTrType < 3.5) {
        float e = vUv.x * .7 + vUv.y * .3, x = t * 1.25 - .1;
        vec3 a = content(uModeA, uVjA, vUv, g);
        c = e < x ? c : a;
        c += palAt(uColIdx) * exp(-pow((e - x) * 60.0, 2.0)) * (uScreen > .5 ? uLvl : .6);
      } else c = mix(content(uModeA, uVjA, vUv, g), c, t);
    }
    // \u5BE6\u9AD4 LED \u6A21\u7D44\u62FC\u63A5\u7E2B\uFF080.5m\xD70.5m \u7BB1\u9AD4\u7D30\u7E2B\uFF09\uFF0B LED \u71C8\u73E0\uFF0F\u6383\u63CF\u7DDA\uFF0B\u659C\u89D2\u8996\u89D2\u5FAE\u8870\u6E1B
    vec2 cab = abs(fract(vW.xy * 2.0) - 0.5);
    float seam = smoothstep(0.495, 0.465, max(cab.x, cab.y));
    c *= 0.84 + 0.16 * seam;
    if (uDots > .5) {
      float led = smoothstep(.48, .22, length(fract(vW.xy / .13) - .5));
      c *= .32 + .68 * led;
    } else c *= .94 + .06 * step(.5, fract(vUv.y * 180.0));
    float viewK = 0.72 + 0.28 * pow(abs(dot(normalize(vN), normalize(vV))), 0.45);
    c *= viewK;
    // \u5834\u71C8\u4EAE\u6642\u7684 LED \u9727\u9762\u9ED1\u73BB\u74B0\u5883\u53CD\u5149\uFF0C\u907F\u514D\u5F85\u6A5F\u87A2\u5E55\u50CF\u7D14\u9ED1\u7834\u6D1E\uFF1B\u958B\u6F14\u7184\u71C8\u5F8C\u6B78\u96F6
    c += vec3(0.055, 0.062, 0.075) * uHouse * (0.6 + 0.4 * seam) * (0.7 + 0.3 * (1.0 - viewK));
    float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    gl_FragColor = vec4(c * smoothstep(0.0, .012, edge), 1.0);
  }`;var pb=()=>{};function J0(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Ne(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=u;s.setAttribute("aSeed",new Ze(r,1));let o=new Ae({uniforms:{...i},transparent:!0,depthWrite:!1,blending:pn,side:Xe,vertexShader:`
      attribute float aSeed;
      varying vec2 vUv;
      varying float vS;
      void main() {
        vUv = uv;
        vS = aSeed;
        vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float sx = length(instanceMatrix[0].xyz);
        float sy = length(instanceMatrix[1].xyz);
        vec3 toCam = cameraPosition - base;
        vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
        vec3 right = vec3(h.x, 0.0, h.y);
        vec3 worldPos = base + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv;
      varying float vS;
      uniform float uFireT, uTime, uHdr;
      void main() {
        float life = uFireT - mod(vS, 3.0) * .07;               // \u6BCF\u652F\u932F\u958B\u4E00\u9EDE\u9EDE\u5674
        if (life < 0.0 || life > 2.2) discard;
        float h = smoothstep(0.0, .15, life) * (1.0 - smoothstep(1.0, 1.9, life));
        float y = vUv.y / max(h, .01);
        if (y > 1.0) discard;
        float n = sin(y * 11.0 - uTime * 18.0 + vS * 3.0) * .06 + sin(y * 27.0 - uTime * 29.0 + vS) * .03;
        float x = abs(vUv.x - .5 + n * y);
        float w = mix(.3, .03, pow(y, .8));
        float a = smoothstep(w, w * .25, x) * pow(1.0 - y, .5) * smoothstep(1.9, 1.2, life + y * .3);
        vec3 c = mix(vec3(1.0, .93, .72), vec3(1.0, .42, .08), smoothstep(.05, .55, y));
        c = mix(c, vec3(.75, .12, .02), smoothstep(.6, 1.0, y));
        float hdr = mix(1.0, 2.75, uHdr);
        gl_FragColor = vec4(c * hdr, a * .92);
        #include <colorspace_fragment>
      }`}),a=new fn(s,o,Math.max(1,n));a.count=n;let l=new Pe,c=new X,h=new Tn,f=new X;for(let u=0;u<n;u++){let p=e[u];l.compose(c.set(p.x,p.y,p.z),h,f.set(p.sx,p.sy,1)),a.setMatrixAt(u,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=pb,a}function j0(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var mb=["truss","pod","mh","up","back","boom","follow"],Ff={truss:28,pod:26,mh:34,up:26,back:30,boom:26,follow:44},Of={truss:.92,pod:1.05,mh:1.25,up:1.05,back:1.35,boom:.88,follow:.55},Ys={truss:[.11,2],pod:[.09,1.65],mh:[.045,.52],up:[.045,.72],back:[.045,.48],boom:[.06,.88],follow:[.12,1.3]},gb={truss:.62,pod:.58,mh:.64,up:.44,back:.58,boom:.58},Q0={truss:[6,1],pod:[5,.9],mh:[3,.85],up:[4,.65],back:[3,.2],boom:[4,.8],follow:[3,0]},ka=32,vb=new Zt("#ffeed6"),xb=new Zt("#f2f6ff"),bh=()=>{},tm=(i,t,e)=>Math.min(e,Math.max(t,i));function em(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let o=[],a=[];for(let Tt of mb){let pt=e[Tt]||0;for(let St=0;St<pt;St++){let Dt=o.length,P=Tt!=="follow"?a.length:-1;P>=0&&a.push(Dt),o.push({position:new X,dir:new X(0,Tt==="truss"||Tt==="pod"?-1:1,0),userData:{kind:Tt,i:St,n:pt,x:pt>1?St/(pt-1)*2-1:0,side:St%2?1:-1,ph:St*1.7,col:St%3,idx:Dt,lensIdx:P}})}}let l=o.length,c=a.length,h={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uFloorY:{value:0}},f=new ln(1,1,1,24,1,!0);f.translate(0,-.5,0);let u=new Float32Array(l*4),p=new Float32Array(l*3),m=new Float32Array(l*2),_=new Float32Array(l*3);o.forEach(({userData:{kind:Tt,ph:pt,side:St}},Dt)=>{u.set([Ys[Tt][0],Ys[Tt][1]*n,Ff[Tt]*n,Of[Tt]],Dt*4),_.set([Q0[Tt][0],Q0[Tt][1],pt*St],Dt*3),m[Dt*2]=Ff[Tt]*n});let v=new Ze(p,3),g=new Ze(m,2);f.setAttribute("aGeom",new Ze(u,4)),f.setAttribute("aGobo",new Ze(_,3)),f.setAttribute("aCol",v),f.setAttribute("aDyn",g);let S=new Ae({uniforms:{...t,...h},...fi,side:zn,vertexShader:`
      attribute vec4 aGeom; attribute vec3 aCol; attribute vec2 aDyn; attribute vec3 aGobo;
      uniform float uSpread;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo;
      void main() {
        if (aDyn.y * aGeom.w < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float t = -position.y, len = aDyn.x;
        float slope = (aGeom.y * uSpread - aGeom.x) / aGeom.z;
        float r = aGeom.x + slope * t * len;
        vec4 w = modelMatrix * instanceMatrix * vec4(position.x * r, position.y * len, position.z * r, 1.0);
        vec4 mv = viewMatrix * w;
        mat3 nm = mat3(viewMatrix) * mat3(modelMatrix) * mat3(instanceMatrix);
        vT = t;
        vN = nm * normalize(vec3(normal.x, slope, normal.z));
        vAxis = nm * vec3(0.0, -1.0, 0.0);
        vV = -mv.xyz;
        vD = -mv.z;
        vW = w.xyz;
        vAng = uv.x * 6.28318;
        vCol = aCol; vI = aDyn.y * aGeom.w; vGobo = aGobo;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo;
      uniform float uTime, uTier, uGobo, uSpin, uFloorY, uHdr;
      ${Jn}
      ${Fa}
      float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 91.7); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(vV), A = normalize(vAxis);
        float c = dot(A, V);
        float ndv = max(dot(normalize(vN), V), 0.0);
        // \u96D9\u5C64\u8F2A\u5ED3\uFF1A\u5916\u5C64\u67D4\u548C\u7159\u9727\u6688\uFF08pow 1.45\uFF09\uFF0B\u5167\u5C64\u9AD8\u80FD\u96F7\u5C04\u611F\u5BE6\u5FC3\u6838\u5FC3\uFF08pow 4.6\uFF09
        float sheath = pow(ndv, 1.45);
        float core = pow(ndv, 4.6);
        float profile = sheath * 0.56 + core * 0.92;
        // \u71C8\u53E3\u51FA\u5149\u71B1\u9EDE\uFF08throat\uFF09\uFF0B\u8DDD\u96E2\u53CD\u5E73\u65B9\u8870\u6E1B\uFF0B\u67D4\u5207\u5730\u677F
        float throat = 1.0 + 1.35 * exp(-vT * 14.0);
        float fall = (1.0 - smoothstep(0.76, 1.0, vT)) * smoothstep(0.0, 0.014, vT) * throat / (1.0 + vT * vT * 2.2);
        float ground = smoothstep(uFloorY - 0.15, uFloorY + 1.4, vW.y);
        float a = vI * profile * fall * ground * hazePhase(c) * axialFade(c) * mix(0.45, 1.0, fogK(vD)) * smoothstep(0.4, 2.8, vD);
        if (a < 0.004) discard;
        if (uTier > 0.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(vAng * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.03, 0.18, vT));
        }
        if (uTier > 1.5) {
          // \u96D9\u5C64\u6372\u52D5\u7159\u9727\u6CE2\u7D0B\uFF1A\u8B93\u7A7A\u6C23\u4E2D\u7684\u8584\u9727\u6D41\u52D5\u771F\u5BE6\u5728\u5149\u675F\u88E1\u6D6E\u73FE
          vec2 q1 = vec2(vW.x * 0.22 + vW.z * 0.14, vW.y * 0.2);
          float h1 = vn(q1 + vec2(uTime * 0.11, -uTime * 0.06));
          float h2 = vn(q1 * 2.25 + vec2(-uTime * 0.09, -uTime * 0.14) + h1 * 0.8);
          float haze = h1 * 0.58 + h2 * 0.42;
          a *= 0.58 + 0.92 * haze;
        }
        // HDR \u6A21\u5F0F\u4E0B\u8B93\u6838\u5FC3\u53EF\u7A81\u7834 1.0 \u89F8\u767C Bloom\uFF0C\u540C\u6642\u7DAD\u6301\u5916\u6688\u901A\u900F\u4E0D\u7CCA\u767D
        float gain = mix(min(a, 0.68), min(a * 0.64, 1.48), uHdr);
        vec3 col = beamColor(vCol, ndv, uHdr);
        gl_FragColor = vec4(col * gain, gain);
        #include <colorspace_fragment>
      }`}),M=new fn(f,S,Math.max(1,l));M.count=l,M.frustumCulled=!1,M.raycast=bh,l>0&&i.add(M);let b=new ln(.18,.24,.52,8);b.translate(0,.24,0);let w=new In({color:"#151923",metalness:.72,roughness:.36}),d=new fn(b,w,Math.max(1,c));d.count=c,d.frustumCulled=!1,d.raycast=bh,c>0&&i.add(d);let x=new Ne(1,1),y=new Float32Array(Math.max(1,c)*3),L=new Float32Array(Math.max(1,c)*4),C=new Ze(y,3),D=new Ze(L,4);x.setAttribute("aCol",C),x.setAttribute("aDir",D);let F=new Ae({uniforms:{...t,...h},...fi,vertexShader:`
      attribute vec3 aCol; attribute vec4 aDir;
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      void main() {
        vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(instanceMatrix[0].xyz);
        float align = max(0.0, dot(normalize(aDir.xyz), normalize(cameraPosition - c.xyz)));
        float I = min(1.6, aDir.w);
        vFlare = pow(align, 8.0) * I;
        vI = I * (0.38 + 0.62 * align);
        if (I < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float grow = 1.0 + 5.2 * vFlare;
        vP = position.xy * 2.0 * grow;
        vCol = aCol;
        vec4 mv = viewMatrix * c;
        vD = -mv.z;
        mv.xyz += normalize(-mv.xyz) * 0.35;
        mv.xy += position.xy * size * grow;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      uniform float uTier, uHdr;
      ${Jn}
      void main() {
        float r = length(vP), core = 1.0 - smoothstep(0.24, 0.4, r), halo = exp(-r * r * 5.2);
        float edge = 1.0 - smoothstep(0.72, 1.0, r / (1.0 + 5.2 * vFlare));
        float a = (core * 1.15 + halo * 0.55) * vI + exp(-r * 1.35) * vFlare * 0.95;
        if (uTier > 0.5 && vFlare > 0.01) {
          float ang = atan(vP.y, vP.x);
          float ray = pow(abs(cos(ang * 3.0)), 44.0) * exp(-r * 0.95);
          float streak = exp(-abs(vP.y) * 8.5) * exp(-abs(vP.x) * 0.62);
          a += (ray * 0.72 + streak * 0.75) * vFlare;
        }
        a *= edge * mix(0.55, 1.0, fogK(vD));
        float gain = mix(min(1.0, a), min(3.4, a * 1.65), uHdr);
        vec3 col = mix(vCol * 1.25, vec3(1.15), clamp(core * 0.68 + vFlare * exp(-r * 1.9), 0.0, 0.94));
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),k=new fn(x,F,Math.max(1,c));k.count=c,k.renderOrder=3,k.frustumCulled=!1,k.raycast=bh,c>0&&i.add(k);let I=new Ne(2,2),z=new Float32Array(ka*4),V=new Float32Array(ka*3),K=new Ze(z,4),yt=new Ze(V,3);I.setAttribute("aCol",K),I.setAttribute("aGobo",yt);let tt=new Ae({uniforms:{...t,...h},...fi,side:Xe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec4 aCol; attribute vec3 aGobo;
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      void main() {
        vP = uv * 2.0 - 1.0; vCol = aCol; vGobo = aGobo;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      uniform float uTier, uGobo, uSpin, uHdr;
      ${Jn}
      ${Fa}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.45, 1.0, r), core = exp(-r * r * 3.8);
        float a = vCol.a * (body * 0.72 + core * 0.65);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.16, 0.82, 0.5 + 0.5 * cos(atan(vP.y, vP.x) * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.22 + 1.12 * bars, uGobo * vGobo.y * smoothstep(0.06, 0.32, r));
        }
        a *= mix(0.45, 1.0, fogK(vD));
        float gain = mix(min(0.85, a), min(1.8, a * 1.15), uHdr);
        vec3 col = beamColor(vCol.rgb, core, uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),H=new fn(I,tt,ka);H.count=0,H.visible=!1,H.frustumCulled=!1,H.raycast=bh,i.add(H);let U=new X,bt=new X,dt=new Pe,et=new Tn,st=new Tn,it=new X(1,1,1),Rt=new X(0,-1,0),j=new X,Vt=new X,re=new X,kt=new X,Ot=new X(0,1,0);function Wt(){let Tt=Math.sqrt(n);a.forEach((pt,St)=>{let Dt=o[pt],P=gb[Dt.userData.kind]*Tt;U.copy(Dt.position),(Dt.userData.kind==="truss"||Dt.userData.kind==="pod")&&(U.y-=.26),k.setMatrixAt(St,dt.compose(U,st,bt.set(P,P,P)))}),k.instanceMatrix.needsUpdate=!0}let Ut=new Zt("#02b4f5"),$t=new Zt("#ff2e7e"),me=xb.clone(),fe="",Xt=!0,Jt={};function le(Tt){let pt=(Tt&&Tt.length?Tt:["#02b4f5"]).map(P=>{let T=new Zt(P);return T.getHSL(Jt),Jt.s>.3&&Jt.l<.93?T.setHSL(Jt.h,Math.min(1,Jt.s*1.25),tm(Jt.l,.42,.52)):T}),St=P=>P.getHSL(Jt).s>.3&&Jt.l>.12&&Jt.l<.93;Ut=pt.find(St)||pt[0];let Dt=pt.find(P=>St(P)&&Math.abs(P.r-Ut.r)+Math.abs(P.g-Ut.g)+Math.abs(P.b-Ut.b)>.24);Dt?$t=Dt:(Ut.getHSL(Jt),$t=new Zt().setHSL((Jt.h+.09)%1,.95,.56)),Xt=!0}function Se(Tt){if(!(!Xt&&Tt===fe)){fe=Tt,Xt=!1;for(let pt=0;pt<l;pt++){let{kind:St,i:Dt,x:P,lensIdx:T}=o[pt].userData,$=Ut;St==="follow"?$=vb:St==="back"?$=Dt%2&&Tt!=="primary"?me:Ut:Tt==="whiteAccent"?$=St==="mh"||St==="pod"&&Dt%2===1||St==="truss"&&Dt%4===1?me:Ut:Tt==="splitLR"?$=P<0?Ut:$t:Tt==="dual"&&($=St==="mh"||St==="boom"||St==="pod"?$t:Ut),p.set([$.r,$.g,$.b],pt*3),T>=0&&y.set([$.r,$.g,$.b],T*3)}v.needsUpdate=C.needsUpdate=!0}}function _e(Tt,pt,St,Dt,P,T){let{kind:$,i:Et,x:rt,side:Bt,ph:zt}=pt.userData,Pt=r?0:Math.sin(P.swing*Math.PI*.5+zt)*.045;if($==="truss"||$==="pod"){let B=$==="pod",R=0,N=B?.28:.16;if(St==="apex"){Tt.set(-rt*.35,-.78,.52).normalize();return}St==="curtain"||St==="standby"?(R=B?rt*.12:0,N=B?.24:.16):St==="xcross"?(R=Bt*(B?.92:1.18),N=B?.56:.52):St==="chase"?(R=Bt*.55,N=Et%2?.66:.24):St==="fanout"?(R=rt*(B?1.05:.88),N=(B?.88:.8)+.12*Math.sin(Dt*1.3+zt)):St==="wave"?(R=.4*Math.sin(Dt*.85+rt*2.2),N=.56+.38*Math.sin(Dt+rt*2.4+(B?1.2:0))):(R=.85*Math.sin(Dt*1.9+zt),N=.58+.42*Math.sin(Dt*1.15+zt*.85)),R+=Pt,Tt.set(Math.sin(R)*Math.sin(N),-Math.cos(N),Math.cos(R)*Math.sin(N));return}if($==="boom"){let B=Math.floor(Et/2),R=.04-B*.1,N=.12;if(St==="xcross")R=B%2?.32:-.18;else if(St==="chase")R=-.22+B*.24;else if(St==="fanout")R=.18+B*.11,N=.95;else if(St==="wave")R=.16*Math.sin(Dt+B*1.1);else if(St==="apex"){Tt.subVectors(T,pt.position).normalize();return}else St==="ballyhoo"&&(R=.32*Math.sin(Dt*1.7+zt),N=.38+.42*Math.sin(Dt*1.2+B));Tt.set(-Bt,R+Pt,N).normalize();return}let It=$==="back",qt=$==="up",W=0,Lt=It?.48:qt?.28:.26;if(St==="apex"){let B=Vt.set(T.x,T.y+($==="mh"?9:6),Math.max(T.z+8,pt.position.z+4));Tt.subVectors(B,pt.position).normalize();return}St==="curtain"||St==="standby"?W=It?rt*.22:qt?rt*.08:rt*.12:St==="xcross"?(W=Bt*(It?.38:.54),Lt+=.1):St==="chase"?(W=Bt*(It?.22:.34)+rt*.14,Lt+=.14):St==="fanout"?(W=rt*(It?.68:.86),Lt+=(It?.24:.44)+.08*Math.sin(Dt*1.3+zt)):St==="wave"?(W=.3*Math.sin(Dt+rt*2.8),Lt+=.16+.16*Math.sin(Dt*.75+rt)):(W=Bt*(.24+.46*(.5+.5*Math.sin(Dt*1.65+Math.floor(Et/2)*.7)))+rt*.2,Lt+=.28+.32*Math.sin(Dt*1.15+zt)),W+=Pt,Tt.set(Math.sin(W),Math.cos(W)*Math.cos(Lt),Math.sin(Lt)).normalize()}let Me=0;function Y(Tt,pt,St,Dt){for(let P of Dt){let T=(Tt.y-P.y)/-pt.y,$=Tt.x+pt.x*T,Et=Tt.z+pt.z*T;if(T>0&&$>P.x0&&$<P.x1&&Et>P.z0&&Et<P.z1)return Me=P.y,T}return Me=St,(Tt.y-St)/-pt.y}function de(Tt,pt,St,Dt,P,T,$,Et,rt,Bt=!1){let zt=Math.min(4.2,1/Math.max(.24,Math.abs(P.y)));re.set(P.x,0,P.z),re.lengthSq()<1e-4&&re.set(1,0,0),re.normalize(),kt.crossVectors(Ot,re),dt.makeBasis(re.multiplyScalar(T*zt),kt.multiplyScalar(T),Ot),dt.setPosition(pt,St+(Bt?-.18-Tt*.002:.035+Tt*.0012),Dt),H.setMatrixAt(Tt,dt),z.set([p[$],p[$+1],p[$+2],Et],Tt*4),V.set([_[rt],_[rt+1],_[rt+2]],Tt*3)}function ee(Tt,{light:pt,dt:St=.016,floorY:Dt=0,decks:P=[],apex:T,follow:$,roofY:Et=null,roofBounds:rt=null}){h.uSpread.value=pt.beamSpread,h.uGobo.value=pt.goboDepth,h.uSpin.value=pt.spinPhase,h.uFloorY.value=Dt,Se(pt.colorMode);let Bt=r?1:1-Math.exp(-St/(pt.preset==="ballyhoo"?.11:.26)),zt=Tt.hit||0,Pt=Math.floor(Tt.swing*(pt.preset==="ballyhoo"?2:1)),It=s>=2?18:s>=1?8:0,qt=Et&&s>=1?s>=2?14:6:0,W=0,Lt=0,B=0;for(let R=0;R<l;R++){let N=o[R],{kind:G,i:mt,lensIdx:nt}=N.userData,lt=Ff[G]*n,wt=pt[G]!=null?pt[G]:pt.truss,Nt=lt,ut=wt*(G==="follow"||G==="back"?.88+zt*.18:.78+zt*.55);if(pt.chase&&(G==="mh"||G==="up"||G==="truss"||G==="pod"||G==="boom")){let vt=(Pt+(G==="boom"?mt>>1:mt)&1)===0;ut*=pt.preset==="chase"?vt?1.25:.08:vt?1.12:.52}G==="follow"?($(N,Tt,Vt),N.dir.subVectors(Vt,N.position),Nt=N.dir.length()*1.12,N.dir.normalize()):(_e(j,N,pt.preset,pt.sweep,Tt,T),N.dir.lerp(j,Bt).normalize());let q=N.dir;if(q.y<-.08&&ut>.004){let vt=Y(N.position,q,Dt,P);if(G!=="follow"&&(Nt=Math.min(lt*1.55,vt*1.24)),Lt<It&&W<ka&&vt<lt*1.55&&!(N.userData.n>It&&mt%2)){let ct=Ys[G][0]+(Ys[G][1]*n*pt.beamSpread-Ys[G][0])*vt/lt,Gt=ut*Of[G]*1.35*(.38+.62*-q.y)/(.55+.38*ct/2);de(W,N.position.x+q.x*vt,Me,N.position.z+q.z*vt,q,ct,R*3,Gt,R*3,!1),W++,Lt++}}else if(Et&&q.y>.18&&ut>.08&&(G==="mh"||G==="up"||G==="back")){let vt=Et(N.position.x,N.position.z),ct=(vt-N.position.y)/q.y;if(ct>4&&ct<lt*2.4){let Gt=N.position.x+q.x*ct,ht=N.position.z+q.z*ct;if(vt=Et(Gt,ht),ct=(vt-N.position.y)/q.y,Gt=N.position.x+q.x*ct,ht=N.position.z+q.z*ct,(!rt||Math.abs(Gt)<rt.x&&Math.abs(ht)<rt.z)&&ct>4&&ct<lt*2.4&&(Nt=Math.min(Nt,ct*1.06),B<qt&&W<ka&&(mt%2===0||s>=2))){let gt=Math.min(6.5*n,Math.max(1.2,(Ys[G][0]+(Ys[G][1]*n*pt.beamSpread-Ys[G][0])*ct/lt)*1.35)),Z=ut*Of[G]*.68*(.3+.7*q.y)*Math.max(.2,1-ct/(lt*2.6));de(W,Gt,vt,ht,q,gt,R*3,Z,R*3,!0),W++,B++}}}et.setFromUnitVectors(Rt,q),M.setMatrixAt(R,dt.compose(N.position,et,it)),m[R*2]=Nt,m[R*2+1]=ut,nt>=0&&(L.set([q.x,q.y,q.z,ut],nt*4),d.setMatrixAt(nt,dt.compose(N.position,et,it)))}M.instanceMatrix.needsUpdate=g.needsUpdate=D.needsUpdate=!0,c>0&&(d.instanceMatrix.needsUpdate=!0),H.count=W,H.visible=W>0,W&&(H.instanceMatrix.needsUpdate=K.needsUpdate=yt.needsUpdate=!0)}function he(Tt){s=tm(Tt,0,2),h.uTier.value=s,s||(H.visible=!1)}return{beams:o,beamMesh:M,headMesh:d,lensMesh:k,poolMesh:H,placeLenses:Wt,setColors:le,setTier:he,update:ee,state:()=>({beams:l,pools:H.visible?H.count:0,tier:s})}}var Sh=()=>{},yb=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    float sx = length(instanceMatrix[0].xyz);
    float sy = length(instanceMatrix[1].xyz);
    vec3 toCam = cameraPosition - base;
    vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
    vec3 right = vec3(h.x, 0.0, h.y);
    vec3 worldPos = base + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
    vec4 mv = viewMatrix * vec4(worldPos, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,_b=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit, uHdr;
  ${Jn}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    if (uWater <= 0.01) discard;
    float x = abs(vUv.x - 0.5) * 2.0;
    float h = vUv.y;
    float maxH = 0.25 + 0.75 * uWater;
    float width = mix(0.24, 0.72, h) * (0.85 + 0.25 * uWater);
    float core = smoothstep(width, width * 0.18, x);
    float topFade = smoothstep(maxH, maxH * 0.55, h);
    float botFade = smoothstep(0.0, 0.08, h);
    float spray = noise(vec2(vUv.x * 10.0, h * 9.0 - uTime * 7.5)) * 0.65 + noise(vec2(vUv.x * 22.0, h * 18.0 - uTime * 12.0)) * 0.35;
    float a = core * topFade * botFade * (0.35 + 0.65 * spray) * uWater * 0.85 * mix(0.45, 1.0, fogK(vD));
    vec3 col = mix(mix(uC1, vec3(0.72, 0.92, 1.0), 0.55), vec3(1.15), smoothstep(0.45, 0.95, spray) * 0.72 + uHit * 0.22);
    float hdr = mix(1.0, 1.65, uHdr);
    gl_FragColor = vec4(col * hdr, a);
    #include <colorspace_fragment>
  }`,Mb=`
  attribute float aAlt;
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * (mat3(instanceMatrix) * normal));
    vCore = abs(dot(n, normalize(-mv.xyz)));
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,bb=`
  varying float vT; varying float vD; varying float vAlt; varying float vCore;
  uniform vec3 uC1, uC2; uniform float uI, uTime, uHdr;
  ${Jn}
  void main() {
    // \u771F\u5BE6\u540C\u8ABF\u96F7\u5C04\uFF1A\u6975\u92B3\u5229\u767D\u71B1\u82AF\uFF0B\u9AD8\u98FD\u548C\u96FB\u5149\u9752\uFF0F\u4E3B\u8272\uFF0F\u7D2B\u7D05\u908A\u7DE3\uFF0C\u9032 HDR Bloom \u6703\u7DBB\u653E\u5F37\u70C8\u96F7\u5C04\u5149\u6688
    vec3 base = mix(uC1 * 1.35, mix(uC2 * 1.35, vec3(0.3, 0.92, 1.0), 0.35), vAlt);
    float core = pow(clamp(vCore, 0.0, 1.0), 2.2);
    vec3 col = mix(base, vec3(1.15, 1.18, 1.25), core * 0.65);
    float shimmer = 0.86 + 0.14 * sin(vT * 38.0 - uTime * 14.0 + vAlt * 6.28);
    float a = uI * (0.45 + 0.85 * core) * shimmer * pow(1.0 - vT, 1.05) * smoothstep(0.0, 0.015, vT) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.95, a), min(3.2, a * 2.35), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,nm=`
  attribute float aAlt;
  varying vec2 vUv; varying float vD; varying float vAlt;
  void main() {
    vUv = uv;
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,Sb=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2; uniform float uI, uTime, uHdr;
  ${Jn}
  void main() {
    // \u6247\u5F62\u5E7E\u4F55\uFF08\u5E95\u908A\u7A84\u3001\u4E0A\u908A\u5C55\u958B\uFF09\uFF1AvUv.y = 0 \u5728\u767C\u5C04\u7AEF\uFF0C1 \u5728\u9060\u7AEF
    float spread = mix(0.06, 1.0, vUv.y);
    float x = (vUv.x - 0.5) * 2.0;
    if (abs(x) > spread) discard;
    float nx = x / max(spread, 0.01);
    float edge = 1.0 - smoothstep(0.75, 1.0, abs(nx));
    // \u9AD8\u983B\u6383\u63CF\u96F7\u5C04\u5149\u7DDA\u7D0B\uFF08\u591A\u9053\u7D30\u5C04\u7DDA\u5728\u8584\u9727\u6247\u9762\u4E2D\u9583\u52D5\uFF09
    float rays = pow(0.5 + 0.5 * sin(nx * 28.0 + uTime * (1.8 + vAlt) + vAlt * 4.0), 4.0);
    float fine = pow(0.5 + 0.5 * sin(nx * 74.0 - uTime * 3.6), 6.0);
    float fall = smoothstep(0.0, 0.04, vUv.y) * pow(1.0 - vUv.y, 1.25);
    vec3 base = mix(uC1 * 1.3, mix(uC2, vec3(0.25, 0.95, 1.0), 0.4), vAlt * 0.5);
    vec3 col = mix(base, vec3(1.15), fine * 0.55);
    float a = uI * edge * fall * (0.09 + 0.28 * rays + 0.32 * fine) * mix(0.45, 1.0, fogK(vD));
    float gain = mix(min(0.65, a), min(1.9, a * 1.45), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`,wb=`
  varying vec2 vUv; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2; uniform float uI, uHdr;
  ${Jn}
  void main() {
    float r = length(vUv * 2.0 - 1.0);
    if (r > 1.0) discard;
    float core = exp(-r * r * 14.0), halo = exp(-r * r * 3.2);
    vec3 base = mix(uC1 * 1.35, vec3(0.4, 0.95, 1.0), vAlt);
    vec3 col = mix(base, vec3(1.3), core * 0.85);
    float a = uI * (core * 1.25 + halo * 0.45) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(1.0, a), min(3.4, a * 2.4), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;function Tb({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let b=0;b<t.length;b++){let w=t[b];if(w.kind!=="floor")continue;c=!0,w.z<a&&(a=w.z);let d=Math.max(-o,Math.min(o,w.z)),x=Math.hypot(w.x,w.z-d);x>l&&(l=x)}c||(l=s*.84,a=e+5);let h=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),f=Math.min(a-2.2,(e+a)/2),u=Math.max(0,-o-f),p=Math.sqrt(Math.max(1,h*h-u*u)),m=Math.asin(Math.min(.95,u/h)),_=[],v=(b,w,d,x,y,L)=>{for(let C=0;C<L;C++){let D=x+(y-x)*(C/L);_.push([b+Math.cos(D)*d,w+Math.sin(D)*d])}};for(let b=0;b<24;b++)_.push([-p+2*p*b/24,f]);m>.01&&v(0,-o,h,-m,0,10);for(let b=0;b<24;b++)_.push([h,-o+2*o*b/24]);v(0,o,h,0,Math.PI,48);for(let b=0;b<24;b++)_.push([-h,o-2*o*b/24]);m>.01&&v(0,-o,h,Math.PI,Math.PI+m,10);let g=[0];for(let b=0;b<_.length;b++){let w=_[b],d=_[(b+1)%_.length];g.push(g[b]+Math.hypot(d[0]-w[0],d[1]-w[1]))}let S=g[_.length]||1;function M(b){let w=(b%1+1)%1*S,d=0,x=_.length;for(;x-d>1;){let F=d+x>>1;g[F]<=w?d=F:x=F}let y=_[d],L=_[(d+1)%_.length],C=g[d+1]-g[d]||1,D=(w-g[d])/C;return{x:y[0]+(L[0]-y[0])*D,z:y[1]+(L[1]-y[1])*D,yaw:Math.atan2(L[0]-y[0],L[1]-y[1])}}return{rx:h,zFront:f,total:S,at:M}}function Ab({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function im({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:h=[],fxCfg:f={},roofY:u=null,mobile:p=!1,reduce:m=!1,silhouetteTex:_,glowTex:v}){let g=f||{},S=new Mn;i.add(S);let M=new hn,b=null,w=0;if(g.splitScreen&&s){let{sc:Ot,pos:Wt}=s,Ut=Ot.w/2+.15,$t=new In({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),me=new Je({color:"#5fd4ff",transparent:!0,opacity:.8,blending:pn}),fe=Xt=>{let Jt=new Mn,le=new ae(new ke(Ut,Ot.h+.2,.14),$t);Jt.add(le);let Se=new ae(new Ne(.18,Ot.h),me);return Se.position.set(-Xt*(Ut/2-.09),0,.09),Jt.add(Se),Jt.position.set(Wt.x+Xt*(Ut/2),Wt.y,Wt.z+.12),t.add(Jt),{g:Jt,side:Xt,x0:Wt.x+Xt*(Ut/2),travel:Ut+1.4}};b={list:[fe(-1),fe(1)],seamMat:me,doorMat:$t}}let d={uWater:{value:0}},x=null,y=!1,L=0,C=0;function D(){if(y||!g.water)return;y=!0;let Ot=new Ae({uniforms:{...e,...d},transparent:!0,depthWrite:!1,blending:pn,side:Xe,vertexShader:yb,fragmentShader:_b}),Wt=new Ne(1,1);Wt.translate(0,.5,0);let Ut=p?4:6;x=new fn(Wt,Ot,Ut);for(let $t=0;$t<Ut;$t++){let me=($t+.5)/Ut-.5;M.position.set(me*(n.w*.78),n.h,o-.45),M.rotation.set(0,0,0),M.scale.set(2.8,12.5,1),M.updateMatrix(),x.setMatrixAt($t,M.matrix)}x.instanceMatrix.needsUpdate=!0,x.visible=!1,x.frustumCulled=!1,x.raycast=Sh,S.add(x)}let F={uI:{value:0}},k=null,I=null,z=null,V=[],K=!1;function yt(){if(K||!g.lasers)return;K=!0;let Ot=p?16:24,Wt=new ln(.04,.22,140,6,1,!0);Wt.translate(0,-70,0);let Ut=new Float32Array(Ot);for(let Xt=0;Xt<Ot;Xt++){let Jt=Xt/(Ot-1)*2-1;Ut[Xt]=Xt%2?1:0,V.push({k:Jt,x:Jt*(n.w*.48),y:a-.15,z:r.z+1.5})}Wt.setAttribute("aAlt",new Ze(Ut,1));let $t=new Ae({uniforms:{...e,...F},...fi,side:Xe,vertexShader:Mb,fragmentShader:bb});k=new fn(Wt,$t,Ot),k.visible=!1,k.frustumCulled=!1,k.raycast=Sh,S.add(k);let me=new Ne(110,125);me.translate(0,62.5,0),me.setAttribute("aAlt",new Ze(new Float32Array([0,.5,1]),1));let fe=new Ae({uniforms:{...e,...F},...fi,side:Xe,vertexShader:nm,fragmentShader:Sb});if(I=new fn(me,fe,3),I.visible=!1,I.frustumCulled=!1,I.raycast=Sh,S.add(I),u){let Xt=new Ne(2.6,2.6);Xt.rotateX(Math.PI/2),Xt.setAttribute("aAlt",new Ze(Ut.slice(),1));let Jt=new Ae({uniforms:{...e,...F},...fi,side:Xe,vertexShader:nm,fragmentShader:wb});z=new fn(Xt,Jt,Ot),z.visible=!1,z.frustumCulled=!1,z.raycast=Sh,S.add(z)}}let tt=null,H=!1,U=!1,bt=0,dt=null,et=null,st=null,it=null,Rt=g.roam||"";function j(){if(!(H||!Rt)){if(H=!0,Rt==="balloon"){tt=new Mn,et=new In({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Ot=new ae(new ma(4.2,20,14),et);Ot.position.y=6.2,tt.add(Ot),dt=new Li(new _i({map:v,color:"#5fd4ff",transparent:!0,opacity:.5,blending:pn,depthWrite:!1})),dt.scale.set(14,14,1),dt.position.y=6.2,tt.add(dt);let Wt=new Je({color:"#cbd5e1"});for(let[me,fe]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Xt=new ae(new ln(.03,.03,3.2,4),Wt);Xt.position.set(me,2.5,fe),tt.add(Xt)}let Ut=new ae(new ke(2.1,1.1,2.1),new In({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));Ut.position.y=.55,tt.add(Ut);let $t=new Li(new _i({map:_,transparent:!0,depthWrite:!1}));$t.scale.set(1.25,2.1,1),$t.position.set(0,1.55,0),tt.add($t),tt.visible=!1,i.add(tt)}else if(Rt==="cart"){st=Tb({venue:c,seats:h,front:o,zBack:l}),tt=new Mn,et=new In({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Ot=new ae(new ke(2.2,1.4,3.4),et);Ot.position.y=.7,tt.add(Ot);let Wt=new ae(new ke(2.35,.16,3.55),new Je({color:"#7dd3fc"}));Wt.position.y=1.42,tt.add(Wt),dt=new Li(new _i({map:v,color:"#5fd4ff",transparent:!0,opacity:.45,blending:pn,depthWrite:!1})),dt.scale.set(8,8,1),dt.position.y=2.4,tt.add(dt);let Ut=new Li(new _i({map:_,transparent:!0,depthWrite:!1}));Ut.scale.set(1.25,2.1,1),Ut.position.set(0,2.45,0),tt.add(Ut),tt.visible=!1,i.add(tt)}}}function Vt(Ot){if(tt){if(Rt==="balloon"){it=it||Ab({venue:c,front:o,zBack:l});let Wt=it.at(Ot);tt.position.set(Wt.x,Wt.y,Wt.z)}else if(Rt==="cart"&&st){let Wt=st.at(Ot);tt.position.set(Wt.x,.05,Wt.z),tt.rotation.y=Wt.yaw}}}function re(Ot){return Rt?(U=!!Ot,U&&(j(),Vt(bt)),U):!1}function kt(Ot,Wt,Ut,$t,me=1){if(b){w+=((Wt?1:0)-w)*Math.min(1,Ot*(m?40:1.8));let Jt=w<.5?2*w*w:1-Math.pow(-2*w+2,2)/2;b.list.forEach(le=>{le.g.position.x=le.x0+le.side*le.travel*Jt,le.g.visible=w<.995}),b.seamMat.color.copy(e.uC1.value),b.seamMat.opacity=(1-Jt)*(.45+.45*(1-$t))}let fe=Wt||$t<.98;if(g.water&&(fe||L>.02)){D(),fe&&e.uFireK.value>.1&&(C=Math.max(C,2.4)),C>0&&(C=Math.max(0,C-Ot));let Xt=fe&&Ut?Math.max(e.uFireK.value,C>0?Math.min(1,C*.8):0,Ut.raise>.65?(Ut.raise-.55)*1.6:0):0;L+=(Xt-L)*Math.min(1,Ot*(Xt>L?7:2.6)),d.uWater.value=L,x&&(x.visible=L>.02)}if(g.lasers&&(fe||K)){fe&&yt();let Xt=fe&&Ut,Jt=Ut&&Ut.t||0,le=Ut&&Ut.hit||0,Se=Ut&&Ut.raise||0,_e=e.uFireK.value,Me=Xt?bn.clamp(.24+le*.36+Se*.36+_e*.45,0,1)*me:0;if(k){let Y=Me>.04;if(k.visible=Y,I&&(I.visible=Y),z&&(z.visible=Y),F.uI.value=Me,Y){M.scale.set(1,1,1);for(let de=0;de<V.length;de++){let ee=V[de],he=m?0:Math.sin(Jt*.95+ee.k*2.2)*.32,Tt=-Math.PI*.68-Math.cos((m?0:Jt*.58)+Math.abs(ee.k)*1.6)*.16;if(M.position.set(ee.x,ee.y,ee.z),M.rotation.set(Tt,ee.k*.58+he,ee.k*.4),M.updateMatrix(),k.setMatrixAt(de,M.matrix),z&&u){let pt=-M.matrix.elements[4],St=-M.matrix.elements[5],Dt=-M.matrix.elements[6];if(St>.08){let P=u(ee.x,ee.z+35),T=Math.min(130,Math.max(10,(P-ee.y)/St)),$=ee.x+pt*T,Et=ee.z+Dt*T;P=u($,Et),M.position.set($,P-.25,Et),M.rotation.set(0,0,0),M.scale.setScalar(1+le*.5),M.updateMatrix(),z.setMatrixAt(de,M.matrix),M.scale.set(1,1,1)}}}if(k.instanceMatrix.needsUpdate=!0,z&&(z.instanceMatrix.needsUpdate=!0),I){let de=m?0:Jt;for(let ee=0;ee<3;ee++){let he=ee-1;M.position.set(he*(n.w*.22),a-.3,r.z+1.8),M.rotation.set(Math.PI*.41+Math.sin(de*.52+ee*2.1)*.09,he*.24+Math.cos(de*.38+ee)*.14,Math.sin(de*.45+ee*1.7)*.18),M.scale.set(1,1,1),M.updateMatrix(),I.setMatrixAt(ee,M.matrix)}I.instanceMatrix.needsUpdate=!0}}}}if(Rt&&(U||H)){let Xt=U&&fe;if(Xt&&j(),tt&&(tt.visible=Xt,Xt)){m||(bt=(bt+Ot/46)%1),Vt(bt);let Jt=e.uC1.value;et&&et.emissive.copy(Jt),dt&&dt.material.color.copy(Jt)}}}return{update:kt,setRoam:re,triggerWater(){g.water&&(D(),C=2.4)},isRoam:()=>U&&!!Rt,roamKind:()=>Rt,state:()=>({doors:b?+w.toFixed(2):null,water:g.water?+L.toFixed(2):null,lasers:k&&k.visible?V.length:0,roam:U&&Rt?Rt:null})}}var Eb=`
  attribute vec3 aSeed;
  uniform float uTime, uHit, uRaise, uHouse, uPR;
  uniform vec2 uSpan;
  varying float vAlpha; varying float vD;
  void main() {
    vec3 p = position;
    float t = uTime * (0.28 + aSeed.x * 0.35) + aSeed.y * 6.2831;
    p.x += sin(t * 0.7 + aSeed.z * 6.28) * 1.8;
    p.y = mod(p.y + uTime * (0.22 + aSeed.z * 0.25), uSpan.y) + 0.6;
    p.z += cos(t * 0.5 + aSeed.x * 6.28) * 1.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vD = -mv.z;
    float tw = 0.55 + 0.45 * sin(uTime * (1.8 + aSeed.x * 2.5) + aSeed.y * 12.0);
    vAlpha = tw * (0.28 + uHit * 0.36 + uRaise * 0.22) * (1.0 - uHouse * 0.85);
    gl_PointSize = clamp((18.0 + aSeed.z * 26.0) * uPR / max(2.5, vD), 1.5, 9.0);
    gl_Position = projectionMatrix * mv;
  }`,Cb=`
  uniform vec3 uC1; uniform float uFireK, uWarmHeat, uHdr;
  varying float vAlpha; varying float vD;
  ${Jn}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.84, 0.95, 1.0), 0.5), vec3(1.0, 0.72, 0.35), uWarmHeat * 0.65);
    col = mix(col, vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    float gain = mix(1.0, 1.6, uHdr);
    gl_FragColor = vec4(col * gain, g * vAlpha * fogK(vD));
    #include <colorspace_fragment>
  }`,sm=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,Rb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer, uWarmHeat, uBlackout, uHdr;
  ${Jn}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float edge = smoothstep(1.0, 0.2, length(p * vec2(0.95, 1.05)));
    vec2 q = vUv * vec2(4.2, 3.0) + vec2(uTime * (0.045 + uLayer * 0.028), -uTime * 0.032);
    float m = vn(q) * 0.6 + vn(q * 2.2 - vec2(uTime * 0.065, uTime * 0.025)) * 0.4;
    float wisps = smoothstep(0.28, 0.86, m);
    vec3 col = mix(mix(uC1, vec3(0.24, 0.58, 0.98), 0.34), uC2, smoothstep(0.2, 0.8, vUv.x));
    col = mix(col, vec3(1.0, 0.68, 0.3), uWarmHeat * 0.55);
    col = mix(col, vec3(1.0, 0.46, 0.16), uFireK * 0.72);
    float a = edge * wisps * (0.16 + uHit * 0.09 + uRaise * 0.09 + uWarmHeat * 0.1 + uFireK * 0.16) * (1.0 - uHouse * 0.88) * (1.0 - uBlackout * 0.85);
    float gain = mix(1.0, 1.15, uHdr);
    gl_FragColor = vec4(col * gain, a * mix(0.45, 1.0, fogK(vD)));
    #include <colorspace_fragment>
  }`,Pb=`
  attribute vec3 aOrigin;
  attribute vec3 aVel;
  attribute vec4 aMisc; // x: phase, y: spin, z: hueMix, w: delay
  uniform float uAge;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    float age = uAge - aMisc.w;
    if (age <= 0.0 || age > 10.5) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vAlpha = 0.0; vGlint = 0.0; vHue = 0.0;
      return;
    }
    // \u524D 0.9 \u79D2\u9AD8\u901F\u5C04\u51FA\uFF0C\u63A5\u8457\u7A7A\u6C23\u963B\u529B\u6E1B\u901F\u3001\u7DE9\u6162\u98C4\u843D\u4E26\u5DE6\u53F3\u6416\u64FA
    float burst = 1.0 - exp(-age * 2.1);
    float drift = max(0.0, age - 0.55);
    vec3 pos = aOrigin;
    pos.x += aVel.x * burst * 0.95 + sin(age * 1.9 + aMisc.x) * (0.4 + drift * 0.32);
    pos.z += aVel.z * burst * 1.15 + cos(age * 1.5 + aMisc.x * 1.7) * (0.3 + drift * 0.25);
    // \u62CB\u7269\u7DDA\u4E0A\u5347\u5F8C\u8F49\u70BA\u7D42\u7AEF\u901F\u5EA6\u7DE9\u6162\u98C4\u964D
    float up = aVel.y * (1.0 - exp(-age * 1.65)) * 0.82;
    float fall = 1.38 * drift + 0.045 * drift * drift;
    pos.y = max(0.18, pos.y + up - fall);

    // \u7D72\u5E36\u81EA\u8EAB\u7FFB\u6EFE\u65CB\u8F49\uFF08\u5728\u4E16\u754C\u7A7A\u9593\u7E5E X/Y/Z \u65CB\u8F49\u9802\u9EDE\uFF09
    float ang = age * aMisc.y + aMisc.x;
    float c1 = cos(ang), s1 = sin(ang);
    float c2 = cos(ang * 0.67 + aMisc.x), s2 = sin(ang * 0.67 + aMisc.x);
    // \u4FEE\u9577\u91D1\u5C6C\u5F69\u5E36\uFF08\u5BEC\u7D04 9.5cm \u517C\u9867\u4E2D\u9060\u666F\u5E73\u6ED1\u4E0D\u788E\u88C2\u3001\u9577 1.25m\uFF09\uFF0B\u6CBF\u5E36\u8EAB S \u578B\u98C4\u52D5\u6CE2\u6D6A
    float wave = sin(position.y * 5.0 + age * 8.2 + aMisc.x);
    vec3 lp = position * vec3(0.095, 1.25, 1.0);
    lp.x += wave * 0.11;
    lp.z += cos(position.y * 4.2 + age * 6.5 + aMisc.x) * 0.09;
    lp = vec3(lp.x * c1 - lp.z * s1, lp.y, lp.x * s1 + lp.z * c1);
    lp = vec3(lp.x, lp.y * c2 - lp.z * s2, lp.y * s2 + lp.z * c2);

    vec4 mv = modelViewMatrix * vec4(pos + lp, 1.0);
    // \u7528\u7D14\u4E58\u6CD5\u8A08\u7B97\u93E1\u9762\u9583\u5149\uFF0C\u5B8C\u5168\u907F\u514D GLSL pow(0.0, y) \u5728 Apple Metal \u7522\u751F NaN \u9ED1\u689D
    float gBase = clamp(abs(c1 * c2 + wave * 0.22), 0.0, 1.0);
    vGlint = gBase * gBase * gBase;
    vHue = aMisc.z;
    vAlpha = smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(7.8, 10.4, age)) * smoothstep(0.18, 0.65, pos.y);
    gl_Position = projectionMatrix * mv;
  }`,Ib=`
  uniform vec3 uC1; uniform float uHdr;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u7B94\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u53D7\u5149\u6642\u7206\u51FA\u92B3\u5229\u9280\u767D\u9583\u5149\uFF1Balpha \u56B4\u683C\u593E\u5728 [0, 1] \u9632\u6B62 HalfFloat \u6DF7\u5408\u53CD\u8F49
    vec3 silver = vec3(0.84, 0.91, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.35, 0.86, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.62, vec3(1.12, 1.16, 1.24), clamp(0.28 + vGlint * 0.72, 0.0, 1.0));
    float hdr = mix(1.0, 1.38 + vGlint * 0.95, uHdr);
    gl_FragColor = vec4(col * hdr, clamp(vAlpha * (0.72 + vGlint * 0.28), 0.0, 1.0));
    #include <colorspace_fragment>
  }`,Lb=`
  attribute vec3 aPos;
  attribute float aMode;
  uniform float uSize, uThermal, uStrobe;
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  void main() {
    vP = position.xy;
    vMode = aMode;
    if ((aMode < 0.5 ? uThermal : uStrobe) < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec4 w = modelMatrix * vec4(aPos, 1.0);
    vec4 mv = viewMatrix * w;
    vD = -mv.z;
    // \u71C8\u671D\u89C0\u773E\u5E2D\u5FAE\u5FAE\u5F80\u4E0B\u7167\uFF1A\u6B63\u5C0D\u8457\u7684\u6700\u523A\u773C\uFF0C\u5074\u9762\u3001\u80CC\u5F8C\u770B\u4E0D\u5230\u4EC0\u9EBC
    vDir = pow(max(0.0, dot(vec3(0.0, -0.25, 0.97), normalize(cameraPosition - w.xyz))), 1.5);
    mv.xy += position.xy * (aMode < 0.5 ? vec2(uSize * 2.15, uSize * 1.65) : vec2(uSize * 1.75, uSize * 0.72));
    gl_Position = projectionMatrix * mv;
  }`,Db=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uC1; uniform float uHouse, uThermal, uStrobe, uHdr;
  ${Jn}
  // \u93A2\u7D72\u8272\u6EAB\uFF08\u7DDA\u6027 HDR \u8868\u73FE\uFF09\uFF1A\u5FEB\u7184\u6EC5\u6642\u6DF1\u7425\u73C0\u7D05 1800K \u2192 \u6696\u91D1 2400K \u2192 \u5168\u4EAE\u7099\u767D\u6696\u93A2\u7D72 3200K
  vec3 tungsten(float k) {
    vec3 ember = vec3(1.0, 0.22, 0.015);
    vec3 warm  = vec3(1.0, 0.62, 0.18);
    vec3 full  = vec3(1.0, 0.89, 0.72);
    return k < 0.5 ? mix(ember, warm, k * 2.0) : mix(warm, full, k * 2.0 - 1.0);
  }
  void main() {
    float a; vec3 col;
    float rr = dot(vP, vP), edge = 1.0 - smoothstep(0.76, 1.0, max(abs(vP.x), abs(vP.y)));
    if (vMode < 0.5) {
      // \u4E00\u5EA7 4\xD72 \u9846 Molefay \u93A2\u7D72\u71C8\u6CE1\uFF1A\u6E05\u6670\u7368\u7ACB\u6696\u91D1\u71C8\u7D72\u9EDE\uFF0B\u6536\u6582\u7425\u73C0\u5149\u6688\uFF0B\u8B8A\u5F62\u6C34\u5E73\u5149\u7D72\uFF0B\u5411\u4E0B\u50BE\u7009\u6696\u5149\u9727
      vec2 q = vP / vec2(0.32, 0.21);
      vec2 cell = (fract((q * 0.5 + 0.5) * vec2(4.0, 2.0)) - 0.5) * 2.0;
      float bulb = max(abs(q.x), abs(q.y)) < 1.0 ? exp(-dot(cell, cell) * 3.6) : 0.0;
      float halo = exp(-dot(vP * vec2(2.3, 2.6), vP * vec2(2.3, 2.6)));
      float streak = exp(-abs(vP.y) * 18.0) * exp(-vP.x * vP.x * 3.2);
      float wash = smoothstep(0.05, -0.78, vP.y) * exp(-vP.x * vP.x * 2.8) * (1.0 - smoothstep(-0.45, -1.0, vP.y));
      float power = pow(uThermal, 1.5) * (0.14 + 0.86 * vDir);
      vec3 baseT = tungsten(uThermal);
      col = mix(baseT, vec3(1.0, 0.86, 0.56), bulb * uThermal * 0.65);
      a = bulb * min(1.15, power * 1.65 + uThermal * 0.22) + (halo * 0.48 + streak * 0.28 + wash * 0.24) * power;
      float hdrBoost = mix(1.0, 1.48, uHdr);
      a *= edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(2.15, a * hdrBoost), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    } else {
      // JDC1 \u6DF7\u5408\u51B7\u767D\u983B\u9583\u689D\uFF1A\u8D85\u9AD8\u80FD\u6A6B\u5411\u9583\u5149\u7BA1\uFF0B\u96FB\u5149\u8272\u908A\u6688
      float bar = exp(-pow(abs(vP.y) * 8.5, 2.0)) * (1.0 - smoothstep(0.44, 0.58, abs(vP.x)));
      float halo = exp(-rr * 4.5);
      col = mix(mix(uC1, vec3(0.86, 0.94, 1.0), 0.55), vec3(1.15), bar);
      a = (bar * 1.35 + halo * 0.5) * uStrobe * (0.3 + 0.7 * vDir) * edge * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
      float gain = mix(min(1.0, a), min(3.6, a * 2.5), uHdr);
      gl_FragColor = vec4(col * gain, min(1.0, gain));
    }
    #include <colorspace_fragment>
  }`,Nb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uFireK, uHouse, uBack, uWarmHeat, uHdr;
  ${Jn}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
    float shape = exp(-p.x * p.x * 2.8) * smoothstep(0.0, 0.05, p.y) * pow(1.0 - p.y, 1.15) * (1.0 - smoothstep(0.82, 1.0, abs(p.x)));
    if (shape < 0.004) discard;
    // \u5F9E\u7C60\u5B50\u5F8C\u65B9\u4E2D\u5FC3\uFF08Ado \u80CC\u5F8C\uFF09\u5411\u5916\u767C\u6563\u7684\u4E01\u9054\u723E\u5149\u67F1\uFF08God Rays\uFF09
    vec2 fromAdo = vec2(p.x * 1.4, p.y - 0.16);
    float ang = atan(fromAdo.x, max(0.04, fromAdo.y));
    float rays = 0.65 + 0.35 * pow(0.5 + 0.5 * sin(ang * 14.0 + sin(uTime * 0.45) * 0.8), 2.0);
    float coreBack = exp(-dot(fromAdo * vec2(2.2, 2.6), fromAdo * vec2(2.2, 2.6)));
    float m = vn(vec2(vUv.x * 5.0 + uTime * 0.06, vUv.y * 3.0 - uTime * 0.16)) * 0.62 + vn(vUv * vec2(11.0, 6.0) - uTime * vec2(0.08, 0.22)) * 0.38;
    vec3 col = mix(mix(uC1 * 1.25, uC2, smoothstep(0.15, 0.85, p.y) * 0.4), vec3(1.05, 0.98, 0.94), coreBack * 0.55);
    col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.25);
    col = mix(col, vec3(1.0, 0.5, 0.2), uFireK * 0.62);
    float a = (shape * (0.36 + 0.62 * m) * rays + coreBack * 0.34) * uBack * (0.36 + uHit * 0.1) * (1.0 - uHouse) * mix(0.5, 1.0, fogK(vD));
    float gain = mix(min(0.75, a), min(1.25, a * 1.05), uHdr);
    gl_FragColor = vec4(col * gain, min(1.0, gain));
    #include <colorspace_fragment>
  }`;function rm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,towers:l=[],backHaze:c=null,mobile:h=!1,reduce:f=!1,glowTex:u}){let p=h?180:380,m=h?140:280,_=!1,v=null,g=null,S=null,M=[],b=null,w=null,d=null,x=null,y=null,L=null,C=null,D=null,F=null,k=null,I=h?1:2,z=99,V=0,K=-99,yt=new Zt,tt=new Zt("#ffffff");function H(){_&&(v.visible=!f&&I>=1,g.setDrawRange(0,I>=2?p:Math.round(p*.55)),M[0].visible=I>=1,M[1].visible=I>=2,I<1&&L&&(L.visible=!1),b.instanceCount=I>=2?m:Math.round(m*.6))}function U(){if(_)return;_=!0;let st=new Mn;i.add(st);let it=a.floor.w,Rt=Math.min(95,Math.abs(o-s)+18),j=Math.max(16,r+4);g=new un;let Vt=new Float32Array(p*3),re=new Float32Array(p*3),kt=1337,Ot=()=>(kt=kt*16807%2147483647)/2147483647;for(let rt=0;rt<p;rt++)Vt[rt*3]=(Ot()-.5)*it*1.15,Vt[rt*3+1]=Ot()*j,Vt[rt*3+2]=s-6+Ot()*Rt,re[rt*3]=Ot(),re[rt*3+1]=Ot(),re[rt*3+2]=Ot();g.setAttribute("position",new Nn(Vt,3)),g.setAttribute("aSeed",new Nn(re,3)),S={uPR:{value:1},uSpan:{value:[it,j]}};let Wt=new Ae({uniforms:{...e,...S},transparent:!0,depthWrite:!1,blending:pn,vertexShader:Eb,fragmentShader:Cb});v=new cr(g,Wt),v.frustumCulled=!1,v.layers.set(2),st.add(v);let Ut=Math.min(it*.95,n.w*1.85),$t=Math.min(36,Math.max(20,Rt*.42)),me=new Ne(Ut,$t);for(let rt=0;rt<2;rt++){let Bt=new Ae({uniforms:{...e,uLayer:{value:rt}},transparent:!0,depthWrite:!1,blending:pn,side:Xe,vertexShader:sm,fragmentShader:Rb}),zt=new ae(me,Bt);zt.rotation.x=-Math.PI/2,zt.position.set(0,n.h+.35+rt*1.75,s+$t*.32-4),zt.layers.set(2),st.add(zt),M.push(zt)}let fe=new Ne(1,1,1,6);b=new Di,b.index=fe.index,b.attributes.position=fe.attributes.position;let Xt=new Float32Array(m*3),Jt=new Float32Array(m*3),le=new Float32Array(m*4);for(let rt=0;rt<m;rt++){let Bt=rt%4-1.5;Xt[rt*3]=Bt*(n.w*.24)+(Ot()-.5)*1.4,Xt[rt*3+1]=n.h+.3,Xt[rt*3+2]=s-.3,Jt[rt*3]=Bt*3.8+(Ot()-.5)*14,Jt[rt*3+1]=14+Ot()*13,Jt[rt*3+2]=9+Ot()*24,le[rt*4]=Ot()*Math.PI*2,le[rt*4+1]=3.2+Ot()*5.5,le[rt*4+2]=Ot(),le[rt*4+3]=Ot()*.28}b.setAttribute("aOrigin",new Ze(Xt,3)),b.setAttribute("aVel",new Ze(Jt,3)),b.setAttribute("aMisc",new Ze(le,4)),b.instanceCount=m,w={uAge:{value:99}};let Se=new Ae({uniforms:{...e,...w},transparent:!0,depthWrite:!1,side:Xe,vertexShader:Pb,fragmentShader:Ib});d=new ae(b,Se),d.frustumCulled=!1,d.visible=!1,st.add(d);let _e=h?6:8,Me=h?3:5,Y=_e+Me+l.length,de=new Ne(2,2),ee=new Di;ee.index=de.index,ee.attributes.position=de.attributes.position,ee.attributes.uv=de.attributes.uv;let he=new Float32Array(Y*3),Tt=new Float32Array(Y);for(let rt=0;rt<_e;rt++)he.set([((rt+.5)/_e-.5)*n.w*.88,r+.12,s+.2],rt*3);for(let rt=0;rt<Me;rt++)he.set([((rt+.5)/Me-.5)*n.w*.7,r+.28,s-.15],(_e+rt)*3);l.forEach((rt,Bt)=>he.set(rt,(_e+Me+Bt)*3)),Tt.fill(1,_e),ee.setAttribute("aPos",new Ze(he,3)),ee.setAttribute("aMode",new Ze(Tt,1)),ee.instanceCount=Y,y={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let pt=new Ae({uniforms:{...e,...y},...fi,vertexShader:Lb,fragmentShader:Db});x=new ae(ee,pt),x.frustumCulled=!1,x.renderOrder=4,x.layers.set(2),st.add(x),c&&(C={uBack:{value:0}},L=new ae(new Ne(c.w,c.h),new Ae({uniforms:{...e,...C},...fi,side:Xe,vertexShader:sm,fragmentShader:Nb})),L.position.set(c.x,c.y+c.h/2,c.z),L.visible=!1,L.raycast=()=>{},st.add(L)),D=new Mn,D.visible=!1,D.layers.set(2);let St=new ae(new ln(.0165,.0145,.13,14),new In({color:"#121622",roughness:.48,metalness:.4}));St.position.y=.065;let Dt=new ae(new ln(.0205,.0175,.022,14),new In({color:"#cbd5e1",roughness:.22,metalness:.88}));Dt.position.y=.134;let P={uStickCol:{value:new Zt("#02b4f5")},uBoost:{value:0},uHdr:e.uHdr};F=new Ae({uniforms:P,vertexShader:`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        uniform vec3 uStickCol; uniform float uBoost, uHdr;
        void main() {
          float ndv = abs(dot(normalize(vN), normalize(vV)));
          // \u4E2D\u5FC3\u9AD8\u4EAE LED \u5C0E\u5149\u82AF\uFF0B\u5916\u5C64\u78E8\u7802\u58D3\u514B\u529B\u98FD\u548C\u8272\uFF0B\u83F2\u6D85\u723E\u73BB\u7483\u53CD\u5149\u908A
          float core = pow(ndv, 2.8);
          float rim = pow(1.0 - ndv, 2.6);
          float grad = mix(1.15, 0.82, smoothstep(0.0, 1.0, vUv.y));
          vec3 col = mix(uStickCol * 1.15, vec3(1.0), core * (0.42 + uBoost * 0.28)) * grad + mix(uStickCol, vec3(1.0), 0.5) * rim * 0.35;
          float gain = mix(1.0, 1.38 + uBoost * 0.45, uHdr);
          gl_FragColor = vec4(col * gain, 1.0);
          #include <colorspace_fragment>
        }`}),F.userData={u:P};let T=new ae(new ln(.0185,.0175,.215,16),F);T.position.y=.252;let $=new ae(new ln(.013,.0185,.022,16),F);$.position.y=.37,k=new Je({map:u,color:"#02b4f5",transparent:!0,opacity:.42,blending:pn,depthWrite:!1,side:Xe});let Et=new ae(new Ne(.28,.4),k);Et.position.set(0,.255,-.012),D.add(St,Dt,T,$,Et),D.traverse(rt=>{rt.layers.set(2),rt.renderOrder=8}),t.add(D),t.parent||i.add(t),H()}function bt(){f||(U(),z=0,w.uAge.value=0,d.visible=!0)}function dt(){V=Math.min(1,V+.85)}function et(st,it,Rt,{house:j,mode:Vt,cmp:re,pr:kt,light:Ot}){let Wt=it&&j<.92;if(!_){if(!Wt&&z>=11)return;U()}S.uPR.value=kt||1,V=Math.max(0,V-st*3.4),z<11?(z+=st,w.uAge.value=z,d.visible=z<10.6):d.visible=!1,y.uThermal.value=Wt&&Ot?Ot.blinderThermal:0,y.uStrobe.value=Wt&&Ot&&!f?Ot.strobe:0,x.visible=y.uThermal.value>0||y.uStrobe.value>0,L&&(C.uBack.value=Ot?Ot.back:0,L.visible=Wt&&I>=1&&C.uBack.value>.02),I>=1&&(M[0].visible=Wt,M[1].visible=Wt&&I>=2),v.visible=Wt&&!f&&I>=1,Wt&&Rt&&(Rt.fire||Rt.raise>.88&&Rt.hit>.72)&&(Rt.t-K>15||z>10.5)&&(K=Rt.t,bt());let Ut=Wt&&Vt==="seat"&&!re;if(D.visible=Ut,Ut&&Rt){let $t=f?0:Math.sin(Rt.swing*Math.PI),me=Rt.hit||0,fe=Rt.raise||0,Xt=V*.11+fe*.04;D.position.set(.24-$t*.018,-.34+Math.abs($t)*.038+me*.016+Xt,-.52),D.rotation.set(.18-$t*.34-V*.45-fe*.14,-.14,.24-$t*.18),yt.copy(e.uC1.value),F.userData.u.uStickCol.value.copy(yt),F.userData.u.uBoost.value=Math.min(1,me*.45+V*.75),k.color.copy(yt),k.opacity=.34+me*.2+fe*.14+V*.24}}return{update:et,launchConfetti:bt,pump:dt,setTier(st){I=Math.max(0,Math.min(2,st)),H()},state(){return{tier:I,confetti:_?d.visible:!1,blinders:_?x.visible:!1,thermal:_?+y.uThermal.value.toFixed(2):0,penlight:_?D.visible:!1,haze:_?M.filter(st=>st.visible).length:0}}}}var Bf=new Ne(1,1);function kf(i,t){let e=new Di;return e.index=Bf.index,e.setAttribute("position",Bf.getAttribute("position")),e.setAttribute("uv",Bf.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Ze(new Float32Array(t*s),s))),e}var zf=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uAmp, uRaise, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
  // \u53F3\u624B\u70BA\u4E3B\uFF08\u7D04 80% \u53F3\u624B\u300120% \u5DE6\u624B\uFF09\uFF0C\u81EA\u7136\u5982\u771F\u5BE6\u6F14\u5531\u6703\u73FE\u5834
  float handSide(float ph) { return ph > .2 ? 1.0 : -1.0; }
  // \u62F3\u982D\u5728\u4EBA\u7269\u5C40\u90E8\u5EA7\u6A19\uFF08\u516C\u5C3A\uFF0C\u982D\u9802 y = .69\u3001\u80A9\u8180 y = .32\uFF09\u7684\u7CBE\u6E96\u4F4D\u7F6E\uFF1B\u982D\u80A9\u8457\u8272\u5668\u8207\u624B\u71C8\u8457\u8272\u5668\u5171\u7528
  vec2 handLocal(float ph, float lit) {
    float side = handSide(ph);
    float sw = sin(uSwing * 3.14159265 + ph * .5);
    // \u65E5\u672C\u6F14\u5531\u6703\u771F\u5BE6\u61C9\u63F4\u9AD8\u5EA6\uFF1A\u5E73\u5E38\u80F8\u524D\uFF5E\u8033\u969B\uFF08\u4E0D\u64CB\u5F8C\u65B9\u8996\u7DDA\uFF09\uFF0C\u5927\u5408\u5531\u6642\u81EA\u7136\u8209\u5230\u982D\u9802\u65C1
    float lift = uRaise * mix(.14, .22, uStand) + (lit - .5) * .05;
    float waveX = side * (.245 + .018 * uRaise - .022 * sw * uAmp);
    float waveY = .45 + lift + sw * uAmp * .075;
    float open = uClap * (1.0 - uClapPulse);
    float clapX = side * (.055 + open * .105);
    float clapY = .46 + open * .025;
    return mix(vec2(waveX, waveY), vec2(clapX, clapY), uClap);
  }
`,om=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  float bodySize() { return aMeta.y / 1.65; }                   // \u8207 headGeoC \u7684 aSeed.w \u4E00\u81F4\uFF0C\u78BA\u4FDD\u624B\u71C8\u8207\u624B\u81C2 1:1 \u9396\u5408
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,Ub=`
  float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
  float sdR(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
  float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }
  float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * .25; }
  float hairKind(float seed) { return floor(fract(seed * 7.31) * 4.0); }   // 0 \u77ED\u9AEE\u30011 \u9B91\u4F2F\u30012 \u9577\u76F4\u9AEE\u30013 \u99AC\u5C3E
  // \u99AC\u5C3E\u5782\u4E0B\u4F86\u7684\u90A3\u4E00\u675F\uFF08\u5FAE\u6372\uFF0C\u5F80\u5DE6\u6216\u5F80\u53F3\u504F\u4E00\u9EDE\uFF09
  float tailSd(vec2 p, float seed) {
    float cx = (fract(seed * 3.7) > .5 ? .013 : -.013) + .008 * sin(p.y * 38.0 + seed * 6.3);
    return sdR(vec2(p.x - cx, p.y - .45), vec2(mix(.016, .037, smoothstep(.32, .46, p.y)) * mix(1.0, .5, smoothstep(.49, .55, p.y)), .125), .012);
  }
  float hairSd(vec2 p, float kind, float seed) {
    float h;
    if (kind < .5) h = sdE(p - vec2(0.0, .568), vec2(.098, .122));
    else if (kind < 1.5) h = min(sdE(p - vec2(0.0, .56), vec2(.103, .13)), sdR(p - vec2(0.0, .5), vec2(.105 - .022 * smoothstep(.45, .395, p.y), .105), .05));
    else if (kind < 2.5) h = min(sdE(p - vec2(0.0, .56), vec2(.105, .13)), sdR(p - vec2(0.0, .42), vec2(.103 - .026 * smoothstep(.42, .25, p.y), .175), .05));
    else h = min(sdE(vec2(p.x * (1.0 + .015 * sin(p.y * 90.0 + seed * 20.0)), p.y - .568), vec2(.103, .122)), tailSd(p, seed));
    return max(h, max(abs(p.x) - .105, p.y - .69));
  }
  // \u982D\u9AEE\u84CB\u4E0D\u5230\u7684\u76AE\u819A\uFF1A\u5F8C\u8166\u4E0B\u7DE3\uFF0C\u77ED\u9AEE\u548C\u99AC\u5C3E\u518D\u52A0\u5169\u908A\u7684\u8033\u6735
  float skinSd(vec2 p, float kind) {
    float s = sdE(p - vec2(0.0, .545), vec2(.084, .115));
    return kind < .5 || kind > 2.5 ? min(s, sdE(vec2(abs(p.x) - .092, p.y - .545), vec2(.013, .029))) : s;
  }
  // \u8116\u5B50\uFF08\u534A\u5BEC .038\u2013.042\uFF09\u9806\u8457\u63A5\u5230\u659C\u80A9\uFF0C\u80A9\u5BEC\u6BCF\u500B\u4EBA\u5DEE\u4E00\u9EDE\uFF08\u534A\u5BEC .252\u2013.264\uFF09
  float torsoSd(vec2 p, float lit) {
    float x = abs(p.x);
    float neck = max(x - .042 + .004 * smoothstep(.36, .45, p.y), abs(p.y - .385) - .085);
    vec2 q = vec2(dot(vec2(x - .04, p.y - .352), vec2(.3872, .922)), x - .252 - .012 * lit + .02 * smoothstep(.2, 0.0, p.y)) + .06;
    return smin(neck, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - .06, .03);
  }
  // \u6F38\u7D30\u7DDA\u6BB5\u8DDD\u96E2\uFF08\u8B93\u4E0A\u81C2\u81EA\u7136\u6536\u7D30\u5230\u524D\u81C2\u3001\u624B\u8155\uFF0C\u8FD1\u770B\u6BD4\u4F8B\u4FEE\u9577\u771F\u5BE6\u4E0D\u7C97\u58EF\uFF09
  float sdTaper(vec2 p, vec2 a, vec2 b, float ra, float rb) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h) - mix(ra, rb, h);
  }
  // \u55AE\u652F\u624B\u81C2\uFF08\u6F38\u7D30\u8863\u8896\u4E0A\u81C2\uFF0B\u81EA\u7136\u5FAE\u5F4E\u624B\u8098\uFF0B\u4FEE\u9577\u524D\u81C2\uFF0B\u63E1\u7DCA\u624B\u71C8\u7684\u62F3\u982D\uFF0B\u63E1\u628A\u5C3E\u7AEF\uFF09
  float oneArmSd(vec2 p, float side, vec2 hand) {
    vec2 sh = vec2(side * .202, .312);
    float high = smoothstep(.46, .72, hand.y);
    vec2 mid = .5 * (sh + hand);
    vec2 elbow = mid + vec2(side * mix(.052, .022, high), -mix(.078, .03, high));
    float upper = sdTaper(p, sh, elbow, .032, .026);
    float fore = sdTaper(p, elbow, hand, .025, .018);
    float fist = sdE(p - hand, vec2(.022, .024));
    // \u63E1\u628A\u53EA\u5F9E\u62F3\u982D\u4E0B\u65B9\u5FAE\u5FAE\u9732\u51FA\u5C3E\u7AEF\uFF0C\u4E0D\u5F80\u4E0A\u5192\u51FA\u907F\u514D\u9060\u8FD1\u770B\u90FD\u50CF\u591A\u4E86\u4E00\u6839\u624B\u6307
    float gripTail = sdTaper(p, hand + vec2(-side * .002, -.036), hand + vec2(0.0, -.010), .010, .011);
    return min(min(smin(upper, fore, .014), fist), gripTail);
  }
`,Fb=`
  vec3 wardrobe(float k) {
    if (k < .20) return vec3(.137, .149, .169);   // \u70AD\u7070
    if (k < .42) return vec3(.075, .082, .098);   // \u9ED1
    if (k < .58) return vec3(.090, .122, .192);   // \u6DF1\u85CD
    if (k < .70) return vec3(.180, .220, .263);   // \u77F3\u677F\u7070
    if (k < .79) return vec3(.176, .188, .149);   // \u6A44\u6B16
    if (k < .88) return vec3(.208, .106, .133);   // \u9152\u7D05
    if (k < .92) return vec3(.114, .306, .471);   // Ado \u85CD
    if (k < .96) return vec3(.157, .376, .565);
    return vec3(.541, .557, .580);                // \u7070\u767D
  }
  vec3 dressed(vec2 p, float kind, float hair, float skin, float torso, float seed, float lit, float dist, vec3 amb) {
    float x = abs(p.x);
    vec3 hairCol = mix(vec3(.063, .071, .094), vec3(.145, .118, .102), fract(seed * 13.7 + lit * 3.1));
    if (hair < 0.0) {
      // \u9AEE\u7D72\u9806\u8457\u982D\u578B\u5F80\u982D\u9802\u6536\uFF1B\u9060\u4E86\u770B\u4E0D\u51FA\u4F86\u5C31\u6DE1\u6389\uFF0C\u514D\u5F97\u9583
      float up = max(p.y - .57, 0.0) / .13, u = p.x / sqrt(max(.08, 1.0 - up * up));
      float strand = (sin(u * 430.0 + sin(p.y * 23.0 + seed * 40.0) * 1.3) * .6 + sin(u * 797.0 + p.y * 17.0 + seed * 60.0) * .4) * smoothstep(9.0, 2.5, dist);
      float band = (p.y - .635 + p.x * p.x * 3.2) / .017;
      float sheen = exp(-band * band) * smoothstep(.095, .03, x);
      vec3 c = hairCol * (.62 + .5 * smoothstep(0.0, -.055, hair) + .17 * strand) + amb * sheen * (.32 + .16 * strand);
      if (kind > 2.5) {
        float tail = tailSd(p, seed);
        c *= mix(.55, 1.0, smoothstep(0.0, .012, abs(tail)));   // \u99AC\u5C3E\u7684\u908A\u58D3\u6697\uFF0C\u8DDF\u5F8C\u8166\u5206\u958B
        if (tail < 0.0) c = mix(c, mix(vec3(.03), vec3(.08, .17, .26), step(.7, lit)), smoothstep(.0065, .003, abs(p.y - .552 + p.x * p.x * 6.0)));   // \u9AEE\u5708
      }
      return c;
    }
    float collar = .372 + 5.0 * x * x;
    if (p.y > collar) {
      // \u9B91\u4F2F\u548C\u9577\u9AEE\u84CB\u4F4F\u5F8C\u9838\uFF1A\u9732\u51FA\u4F86\u7684\u7E2B\u662F\u982D\u9AEE\u7684\u9670\u5F71
      if (kind > .5 && kind < 2.5) return hairCol * .6;
      vec3 c = mix(vec3(.40, .285, .225), vec3(.56, .425, .345), fract(seed * 5.3 + lit));
      return c * mix(.6, 1.0, smoothstep(0.0, .025, hair)) * mix(.75, 1.0, smoothstep(0.0, -.02, min(skin, torso)));
    }
    vec3 c = wardrobe(fract(seed * 53.17 + lit * 17.9)) * (.9 + .2 * lit);
    c *= mix(.58, 1.04, smoothstep(0.0, .33, p.y));
    c += amb * smoothstep(-.05, 0.0, torso) * smoothstep(.15, .3, p.y) * .14;       // \u80A9\u8180\u4E0A\u7DE3\u63A5\u5230\u5834\u71C8
    c *= mix(.6, 1.0, smoothstep(.006, .013, collar - p.y));                        // \u9818\u53E3
    c *= 1.0 - .22 * smoothstep(.012, 0.0, abs(x - .188 - .05 * p.y)) * smoothstep(.24, .14, p.y);   // \u624B\u81C2\u548C\u8EAB\u9AD4\u7684\u7E2B
    return c * mix(.62, 1.0, smoothstep(0.0, .035, hair));                          // \u982D\u9AEE\u843D\u5728\u8863\u670D\u4E0A\u7684\u5F71\u5B50
  }
`;function am(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(a=>a.toFixed(3)).join(", ")})`,r=t?`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec2 o = localP * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec2 localP = vec2(position.x * .84, position.y * 1.06 + .51);
        vec3 w = aBase + vec3(localP, 0.0) * aSeed.w;`;return new Ae({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      ${zf}
      ${t?om:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        ${r}
        w.y += bounce(aSeed.x);
        vP = localP;
        vHand = handLocal(aSeed.x, aSeed.z);
        vCol = palAt(uColIdx + aSeed.y);
        vSeed = aSeed.x; vLit = aSeed.z; vW = w;
        vec4 mv = modelViewMatrix * vec4(w, 1.0); vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit; varying vec3 vW;
      varying vec2 vHand;
      uniform float uHit, uBright, uWarmHeat, uBeamSweep, uStrobeK, uBlackout, uHdr${n?", uHouse":""};
      uniform vec3 uStageCol;
      ${Jn}
      ${zf}
      ${Ub}
      ${n?Fb:""}
      void main() {
        float kind = hairKind(vSeed);
        float hair = hairSd(vP, kind, vSeed), skin = skinSd(vP, kind), torso = torsoSd(vP, vLit);
        float body = min(min(hair, skin), torso);
        // \u8209\u624B\u63E1\u71C8\u624B\u81C2\uFF1A\u5834\u71C8\u7184\u6389\u958B\u6F14\u6642\u5E73\u6ED1\u5347\u8D77\uFF0C\u5F85\u6A5F\u958B\u71C8\u6642\u653E\u4E0B\u4E0D\u5E72\u64FE\u5EA7\u4F4D\u906E\u64CB\u756B\u9762
        float armShow = ${n?"1.0 - smoothstep(.35, .85, uHouse)":"1.0"};
        float arm = 1.0;
        if (armShow > .02) {
          float side = handSide(vSeed);
          vec2 restHand = vec2(side * .24, .18);
          vec2 curHand = mix(restHand, vHand, armShow);
          arm = oneArmSd(vP, side, curHand);
          // \u62CD\u624B\u6642\u53E6\u4E00\u96BB\u624B\u4E5F\u8209\u8D77\u4F86\u5408\u638C
          if (uClap > .05) {
            vec2 otherHand = mix(vec2(-side * .24, .18), vec2(-vHand.x, vHand.y), uClap * armShow);
            arm = min(arm, oneArmSd(vP, -side, otherHand));
          }
        }
        float d = smin(body, arm, .022);
        if (d > 0.0) discard;
        // \u52FE\u908A\uFF1A\u982D\u9802\u3001\u80A9\u8180\u4E0A\u7DE3\u8207\u624B\u81C2\u5916\u5074\u8F2A\u5ED3
        float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
        float rim = smoothstep(-.03, 0.0, d) * edge;
        float topEdge = smoothstep(-.045, 0.0, d) * smoothstep(.35, .69, vP.y);
        // 1. \u81EA\u5DF1\u624B\u71C8\u7167\u4EAE\u62F3\u982D\u908A\u7DE3\u8207\u5074\u81C9\u8F2A\u5ED3\uFF08\u50C5\u52FE\u52D2\u5916\u7DE3\uFF0C\u907F\u514D\u624B\u81C2\u4E2D\u9593\u6CDB\u6210\u5BE6\u5FC3\u4EAE\u584A\uFF09
        float nearHand = exp(-length(vP - vHand) * 16.0) * armShow;
        float outlineRim = smoothstep(-.018, 0.0, d);
        vec3 glow = vCol * (rim * (.16 + uRaise * .26 + uHit * .1) + nearHand * (.34 + uHit * .18) * outlineRim) * uBright * fogK(vD);
        // 2. \u821E\u53F0\u5149\u8207\u6696\u93A2\u7D72\u76F2\u9583\u6383\u904E\u5168\u5834\u89C0\u773E\u5E2D\u982D\u9802\u3001\u80A9\u8180\u8207\u624B\u81C2\u6700\u5916\u7DE3\u8F2A\u5ED3\u7DDA
        float live = (1.0 - uBlackout)${n?" * (1.0 - uHouse)":""};
        float closeGuard = smoothstep(0.6, 2.2, vD);
        float wave = pow(0.5 + 0.5 * sin(vW.x * 0.085 + vW.z * 0.04 - uBeamSweep * 1.6), 4.0);
        float stageFade = exp(-max(0.0, vW.z + 40.0) * 0.0085);
        float armRim = smoothstep(-.014, 0.0, arm) * step(arm, body + .01) * .32 * (0.35 + 0.65 * closeGuard);
        vec3 stageWash = uStageCol * (topEdge + armRim) * (0.12 + 0.32 * wave + uHit * 0.12) * stageFade;
        vec3 warmWash = vec3(1.0, 0.64, 0.24) * ((topEdge + armRim * .45) * 0.38 + rim * 0.14) * uWarmHeat * (0.45 + 0.55 * stageFade) * (0.28 + 0.72 * closeGuard);
        vec3 strobeRim = vec3(0.92, 0.96, 1.0) * (topEdge + armRim) * uStrobeK * 0.52;
        vec3 col = ${s(e)} + glow + (stageWash + warmWash + strobeRim) * live;
        ${n?`if (uHouse > 0.0) { vec3 dr = body < arm ? dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${s(n)}) : vec3(.10, .11, .14); col = mix(col, dr, uHouse); }`:""}
        if (uHdr > 0.5) col = pow(max(col, vec3(0.0)), vec3(2.2));
        gl_FragColor = vec4(col, 1.0);
      }`})}function lm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
        float sz = bodySize();
        vec3 bodyB = aBase + vec3(0.0, headTop() - .69 * sz, 0.0);
        vec3 R = billR(bodyB), F = faceF();
        vec2 hand = handLocal(aSeed.x, aSeed.z);
        // \u63E1\u67C4\u652F\u9EDE\uFF1A\u7DCA\u8CBC\u5728\u8A72\u89C0\u773E\u81EA\u5DF1\u7684\u62F3\u982D\u4E0A\uFF08\u6975\u5C0F\u524D\u504F\u79FB 2cm\uFF0C\u5C31\u7B97\u96E2\u93E1\u982D\u53EA\u6709 0.9m \u4E5F\u56B4\u683C\u9396\u6B7B\u5728\u638C\u5FC3\u4E0D\u812B\u4F4D\uFF09
        vec3 grip = bodyB + R * (hand.x * sz) + vec3(0.0, hand.y * sz + bounce(aSeed.x), 0.0) + F * (.02 * sz);
        // \u4EE5\u624B\u8155\u70BA\u8EF8\u81EA\u7136\u524D\u5F8C\u63EE\u821E\uFF0B\u5FAE\u5411\u5916\u659C\uFF1B\u62CD\u624B\u6642\u5F80\u4E2D\u9593\u5FAE\u50BE
        float tilt = side * (.10 + open * .22);
        vec3 axis = normalize(R * sin(tilt) + vec3(0.0, cos(a) * cos(tilt), 0.0) + F * sin(a));
        // 24m \u5167\u56B4\u683C 1:1 \u63E1\u5728\u624B\u88E1\uFF1B\u9060\u8655\u770B\u53F0\u4EE5\u71C8\u7BA1\u4E2D\u6BB5\u70BA\u4E2D\u5FC3\u9069\u5EA6\u653E\u5927\uFF08\u4E0D\u5F80\u4E0A\u62C9\u96E2\u62F3\u982D\uFF09
        float distC = distance(cameraPosition, grip);
        float growX = max(1.0, distC / 24.0);
        float growY = max(1.0, distC / 34.0);
        float stickLen = sz * (.90 + aSeed.z * .14);
        float my = mix(m.y, (m.y - .13) * growY + .13, step(1.001, growY));
        vec3 w = grip + R * (m.x * stickLen * growX) + axis * (my * stickLen);`:`
        vec2 hand = handLocal(aSeed.x, aSeed.z);
        float tilt = side * (.12 + open * .22);
        vec3 axis = normalize(vec3(sin(tilt), cos(a) * cos(tilt), -sin(a)));
        vec3 grip = aBase + vec3(hand.x * aSeed.w, hand.y * aSeed.w + bounce(aSeed.x), 0.0);
        vec3 w = grip + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);`,s=t?" varying float vFar;":"";return new Ae({uniforms:i,transparent:!0,depthWrite:!1,blending:pn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.36, .36);
      ${Jn}
      ${zf}
      ${t?om:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        vec2 m = vec2(position.x, position.y + .5) * SIZE;
        vM = m;
        float free = 1.0 - uClap;
        float a = (uAmp * sin(uSwing * 3.14159265 + aSeed.x * .5) + .18 + (aSeed.x - .5) * .18) * free;
        float side = handSide(aSeed.x);
        float open = uClap * (1.0 - uClapPulse);
        ${n}
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float d = -mv.z;
        gl_Position = projectionMatrix * mv;
        vCol = palAt(uColIdx + aSeed.y);
        ${t?"vFar = smoothstep(20.0, 95.0, d);":""}
        vA = ${t?"pow(growX, -0.58) * mix(1.05, 0.92, smoothstep(20.0, 95.0, d)) *":""} mix(.3, 1.0, fogK(d)) * mix(.38, 1.0, smoothstep(${e[0].toFixed(1)}, ${e[1].toFixed(1)}, d)) * (.58 + aSeed.z * .42) * uBright * (1.0 + uClapPulse * uClapPulse * uClap * .7);
      }`,fragmentShader:`
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      uniform float uRaise, uHit, uHdr;
      void main() {
        // \u71C8\u7BA1\u76F4\u63A5\u5F9E\u62F3\u982D\u4E0A\u7DE3\uFF08y = .018 \u5230 .218\uFF09\u4EAE\u8D77\uFF1B\u56DB\u908A\u52A0\u67D4\u908A\u8870\u6E1B\u78BA\u4FDD\u8FD1\u770B\u7D55\u5C0D\u4E0D\u6703\u51FA\u73FE\u65B9\u5F62\u622A\u65B7\u908A
        float boxFade = smoothstep(.18, .08, abs(vM.x)) * smoothstep(0.0, .022, vM.y) * smoothstep(.36, .235, vM.y);
        if (boxFade < .004) discard;
        vec2 q = vec2(abs(vM.x), max(0.0, max(.018 - vM.y, vM.y - .218)));
        float d = length(q);
        float core = smoothstep(.0155, .0075, d);
        float r = length(vM - vec2(0.0, .12));
        // \u8FD1\u8655\uFF08vFar=0\uFF09\u5149\u6688\u7DCA\u8CBC\u71C8\u7BA1\u8868\u9762\uFF0C\u907F\u514D\u5728\u9694\u58C1\u4EBA\u982D\u4E0A\u7CCA\u51FA\u5DE8\u5927\u767D\u9727\u7403\uFF1B\u9060\u8655\uFF08vFar=1\uFF09\u4FDD\u7559\u842C\u4EBA\u661F\u6D77\u64F4\u6563\u611F
        float wideHalo = exp(-r * r * ${t?"mix(540.0, 195.0, vFar)":"420.0"}) * ${t?"mix(.085, .28, vFar)":".14"};
        float tightHalo = exp(-d * d * ${t?"mix(2100.0, 820.0, vFar)":"1400.0"}) * ${t?"mix(.24, .26, vFar)":".25"};
        float halo = (wideHalo + tightHalo) * boxFade;
        // \u7D14\u767D\u8272\u624B\u71C8\u80FD\u91CF\u7565\u5FAE\u6536\u6582\uFF0C\u907F\u514D\u6BD4\u5F69\u8272\u624B\u71C8\u986F\u5F97\u7C97\u80D6\u523A\u773C
        float whiteDamp = mix(1.0, 0.70, smoothstep(0.75, 0.95, min(vCol.r, min(vCol.g, vCol.b))));
        float a = (core * .92 + halo) * vA * whiteDamp * (.42 + uRaise * .24 + uHit * .2);
        if (a < .004) discard;
        vec3 col = mix(vCol, vec3(1.0), core * ${t?".34":".42"});
        if (uHdr > 0.5) { col = pow(max(col, vec3(0.0)), vec3(1.75)) * (0.95 + core * 0.34 * ${t?"smoothstep(0.0, 0.25, vFar)":"1.0"}); a *= 0.84; }
        gl_FragColor = vec4(col, a);
      }`})}function fo(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var Ga=(i,t)=>i*65536+t;function wh(){let i=new Map;return{map:i,add(t,e,n){let s=Ga(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){let f=i.get(Ga(c,h));if(f){let u=f.list;for(let p=0;p<u.length;p++)if(s(u[p]))return!0}}return!1}}}var cm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function Th(i){let t=wh(),e=new Map;for(let d=0;d<i.length;d++){let x=i[d];if(t.add(x.x,x.z,x),x.kind==="floor")continue;let y=cm(x),L=e.get(y);L||e.set(y,L=new Map);let C=L.get(x.row);C||L.set(x.row,C={block:x.block,row:x.row,y:x.y,yaw:x.yaw,ax:Math.cos(x.yaw),az:-Math.sin(x.yaw),nx:Math.sin(x.yaw),nz:Math.cos(x.yaw),t0:1/0,t1:-1/0,v:0,n:0});let D=x.x*C.ax+x.z*C.az;D<C.t0&&(C.t0=D),D>C.t1&&(C.t1=D),C.v+=x.x*C.nx+x.z*C.nz,C.n++}let n=[],s=[];for(let[d,x]of e){let y=[...x.values()].sort((C,D)=>C.y-D.y),L={key:d,rows:y};y.forEach((C,D)=>{C.v/=C.n,C.i=D,C.part=L,C.link=[null,null],C.grounded=!1,s.push(C)}),n.push(L)}let r=new Map;for(let d of s){let x=`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`,y=r.get(x);y?y.push(d):r.set(x,[d])}for(let d of s)d.inside=r.get(`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`).some(x=>x.part!==d.part&&Math.abs(x.v-d.v)<.25&&x.t0<d.t0&&x.t1>d.t1);for(let d of n)d.inside=d.rows.every(x=>x.inside);let o=(d,x,y=0)=>[d.ax*x+d.nx*(d.v+y),d.az*x+d.nz*(d.v+y)];function a(d,x,y,L,C,D){let F=Math.cos(y),k=-Math.sin(y),I=Math.sin(y),z=Math.cos(y),V=Math.hypot(L,C)+.3,K=D-.4,yt=Math.floor((d-V)/4),tt=Math.floor((d+V)/4),H=Math.floor((x-V)/4),U=Math.floor((x+V)/4),bt=t.map,dt=L+.25,et=C+.25,st=-1/0;for(let it=yt;it<=tt;it++)for(let Rt=H;Rt<=U;Rt++){let j=bt.get(Ga(it,Rt));if(!j||j.minY>K||j.maxY<=st)continue;let Vt=j.list;for(let re=0;re<Vt.length;re++){let kt=Vt[re];if(kt.y>K||kt.y<=st)continue;let Ot=kt.x-d,Wt=kt.z-x;Math.abs(Ot*F+Wt*k)<dt&&Math.abs(Ot*I+Wt*z)<et&&(st=kt.y)}}return st}function l(d,x,y,L,C,D,F){let k=Math.cos(y),I=-Math.sin(y),z=Math.sin(y),V=Math.cos(y),K=Math.hypot(L,C)+.3,yt=Math.floor((d-K)/4),tt=Math.floor((d+K)/4),H=Math.floor((x-K)/4),U=Math.floor((x+K)/4),bt=t.map,dt=L+.23,et=C+.2;for(let st=yt;st<=tt;st++)for(let it=H;it<=U;it++){let Rt=bt.get(Ga(st,it));if(!Rt||Rt.maxY+2.1<=D||Rt.minY>=F)continue;let j=Rt.list;for(let Vt=0;Vt<j.length;Vt++){let re=j[Vt];if(re.y+2.1<=D||re.y>=F)continue;let kt=re.x-d,Ot=re.z-x;if(Math.abs(kt*k+Ot*I)<dt&&Math.abs(kt*z+Ot*V)<et)return!0}}return!1}let c=wh(),h=1/0;for(let d of s){d.y<h&&(h=d.y);let x=Math.max(1,Math.ceil((d.t1-d.t0)/2));for(let y=0;y<=x;y++){let[L,C]=o(d,d.t0+(d.t1-d.t0)*y/x);c.add(L,C,{x:L,z:C,y:d.y})}}function f(d,x,y,L,C){let D=C-.4;if(h>D)return!1;let F=Math.cos(y),k=-Math.sin(y),I=Math.sin(y),z=Math.cos(y),V=36,K=V/2,yt=d-I*K,tt=x-z*K,H=Math.abs(F)*L+Math.abs(I)*K,U=Math.abs(k)*L+Math.abs(z)*K,bt=Math.floor((yt-H)/4),dt=Math.floor((yt+H)/4),et=Math.floor((tt-U)/4),st=Math.floor((tt+U)/4),it=c.map;for(let Rt=bt;Rt<=dt;Rt++)for(let j=et;j<=st;j++){let Vt=it.get(Ga(Rt,j));if(!Vt||Vt.minY>D)continue;let re=Vt.list;for(let kt=0;kt<re.length;kt++){let Ot=re[kt];if(Ot.y>D)continue;let Wt=Ot.x-d,Ut=Ot.z-x,$t=-(Wt*I+Ut*z);if($t>.3&&$t<V&&Math.abs(Wt*F+Ut*k)<L)return!0}}return!1}let u=d=>d.part.rows[0].y>=9;function p(d,x,y,L,C,D,F,k,I=!0){if(I&&a(d,x,y,L,C,D)===-1/0&&!f(d,x,y,L+(k?2.5:0),D))return{grounded:!0,h:D+.05};let z=a(d-Math.sin(y)*3,x-Math.cos(y)*3,y,L,C+3,D);return{grounded:!1,h:Math.min(D+.05,z===-1/0?2.2:Math.max(.35,F+.08,Math.min(2.2,D-z-2.1)))}}let m=[wh(),wh()];for(let d of s)d.end=[o(d,d.t0),o(d,d.t1)],m[0].add(d.end[0][0],d.end[0][1],d),m[1].add(d.end[1][0],d.end[1][1],d);function _(d,x){let[y,L]=d.end[x],C=x?1:-1,D=null,F=1/0;return m[1-x].near(y,L,11,k=>{if(k.part===d.part||Math.abs(k.y-d.y)>.36||k.nx*d.nx+k.nz*d.nz<.45)return!1;let I=k.end[1-x][0]-y,z=k.end[1-x][1]-L,V=Math.hypot(I,z),K=C*(I*d.ax+z*d.az),yt=Math.abs(I*d.nx+z*d.nz);if(V>11||K<.25||yt>.5+K*.6||V>9&&k.nx*d.nx+k.nz*d.nz>.995)return!1;let tt=V+Math.abs(k.y-d.y)*3;return tt<F&&(F=tt,D=k),!1}),D}let v=[],g=new Map;for(let d of s)g.set(d,_(d,0));for(let d of s){let x=_(d,1);if(!x||g.get(x)!==d)continue;let[y,L]=d.end[1],[C,D]=x.end[0],F=C-y,k=D-L,I=Math.hypot(F,k),z=Math.atan2(-k,F),V=Math.min(d.y,x.y),K={a:d,b:x,x:(y+C)/2,z:(L+D)/2,yaw:z,ax:Math.cos(z),az:-Math.sin(z),nx:Math.sin(z),nz:Math.cos(z),dist:I,y:V,grounded:!1,next:null,prev:null};I>.7&&l(K.x,K.z,z,I/2-.3,.2,V-.3,V-.01)||(d.link[1]=x.link[0]=K,v.push(K))}for(let d of v){let x=d.a.part.rows[d.a.i+1],y=d.b.part.rows[d.b.i+1],L=x&&x.link[1]||null;L&&L.b.part===d.b.part?(d.next=L,L.prev=d):y&&y.link[0]&&y.link[0].a.part===d.a.part&&(d.next=y.link[0],y.link[0].prev=d)}let S=(d,x)=>d.i===0&&d.y>x.y+.1;for(let d of s)d.open=[0,1].map(x=>{if(d.link[x])return!1;let[y,L]=d.end[x],C=x?1:-1;return!m.some(D=>D.near(y,L,2.2,F=>F.part!==d.part&&Math.abs(F.y-d.y)<=1.2&&!S(F,d)&&F.end.some(k=>{let I=k[0]-y,z=k[1]-L,V=C*(I*d.ax+z*d.az);return V>.3&&V<2.05&&Math.abs(I*d.nx+z*d.nz)<.65})))});function M(d,x){let[y,L]=d.end[x],C=x?1:-1,D=1/0;for(let z of m)z.near(y,L,2.6,V=>{if(V.part===d.part||Math.abs(V.y-d.y)>7||S(V,d))return!1;for(let K of V.end){let yt=K[0]-y,tt=K[1]-L,H=C*(yt*d.ax+tt*d.az);H>.2&&H<2.6&&Math.abs(yt*d.nx+tt*d.nz)<.7&&H<D&&(D=H)}return!1});let F=D<2.6?Math.max(0,D/2+.12-.35):0;if(F<.05)return 0;let[k,I]=o(d,x?d.hi+F/2:d.lo-F/2);return l(k,I,d.yaw,F/2,.3,d.y-.35,d.y-.01)?0:F}let b=[],w=(d,x,y,L,C,D,F)=>{let k=.375+C,I=(.375-C)/2;b.push({x:x+d.nx*I,y:D-F.h/2,z:y+d.nz*I,yaw:d.yaw,w:L,h:F.h,d:k,grounded:F.grounded})};for(let d of s){let x=d.part.rows,y=x[d.i-1],L=x[d.i+1];d.lo=d.t0-.35,d.hi=d.t1+.35;let C=L?d.v-L.v:0,D=C>.575+.375-.03&&C<=1.35?C-.375+.03:.575;if(y&&y.v-d.v<1.35)for(let[V,K,yt]of[[0,d.t0,y.t0],[1,d.t1,y.t1]]){let tt=V?yt-K:K-yt;if(tt<.3||tt>4)continue;let H=(K+yt)/2+(V?.4:-.4),[U,bt]=o(d,H);l(U,bt,d.yaw,Math.max(.05,tt/2-.1),.4,d.y-.5,d.y-.01)||l(U,bt,d.yaw,tt/2,.25,d.y-.01,d.y+.05)||(V?d.hi=yt+.35:d.lo=yt-.35)}d.link[0]||(d.lo-=M(d,0)),d.link[1]||(d.hi+=M(d,1));let F=d.hi-d.lo,[k,I]=o(d,(d.lo+d.hi)/2),z=p(k,I,d.yaw,F/2,.45,d.y,L?L.y-d.y:0,u(d));d.grounded=z.grounded,d.bottom=d.y-z.h,w(d,k,I,F,D,d.y,z)}for(let d of v){if(d.dist<.72){d.grounded=d.a.grounded&&d.b.grounded,d.bottom=Math.max(d.a.bottom,d.b.bottom);continue}let x=.575;d.next&&(x=Math.max(x,Math.min(9,-((d.next.x-d.x)*d.nx+(d.next.z-d.z)*d.nz)-.375+.06)));let y=d.dist-.2,L=(.375-x)/2,C=(.375+x)/2;for(;y>.3&&l(d.x+d.nx*L,d.z+d.nz*L,d.yaw,y/2,C-.2,d.y-.35,d.y-.01);)y-=.2;if(y<=.3)continue;let D=d.a.grounded&&d.b.grounded,F=p(d.x,d.z,d.yaw,y/2,.45,d.y,d.next?d.next.y-d.y:0,u(d.a),D);D||(F.h=Math.min(F.h,Math.max(.35,d.y-Math.max(d.a.bottom,d.b.bottom)))),d.grounded=F.grounded,d.bottom=d.y-F.h,w(d,d.x,d.z,y,x,d.y-.004,F)}return{rows:s,parts:n,links:v,treads:b,at:o,rowOf:new Map(s.map(d=>[`${d.part.key}|${d.row}`,d]))}}function hm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${cm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,h=0;for(let m of n){let _=m.x*r+m.z*o;a=Math.min(a,_),l=Math.max(l,_),c+=m.x,h+=m.z}let f=c/n.length,u=h/n.length,p=(a+l)/2-(f*r+u*o);e.push({x:f+r*p-Math.sin(s)*.1,y:n[0].y-2.2/2,z:u+o*p-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var mo=[0,23.5],Ah=4,Gf=()=>{};function Ob(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let f=-c,u=l;f*(mo[0]-t[r][0])+u*(mo[1]-t[r][1])<0&&(f=-f,u=-u),s.push([f,u])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),h=l-c,f=t[c],u=t[Math.min(e-1,c+1)],p=s[c],m=s[Math.min(e-1,c+1)],_=p[0]+(m[0]-p[0])*h,v=p[1]+(m[1]-p[1])*h,g=Math.hypot(_,v)||1;return _/=g,v/=g,{x:f[0]+(u[0]-f[0])*h+_*o,z:f[1]+(u[1]-f[1])*h+v*o,nx:_,nz:v,yaw:Math.atan2(_,v)}}}}var Eh=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function po(i){let t=Math.max(0,Math.min(Eh.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return Eh[e]+(Eh[e+1]-Eh[e])*n}var Bb=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],zb=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function um(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function kb(i){return i<32.5?um(Bb,i):i>287.22?um(zb,i):12.05}var Gb=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function Hb(i){let t=6;for(let[e,n,s]of Gb)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function Vb(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function Wb(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var fm=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],Xb=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],Yb=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function qb(i){let t={};for(let[H,U]of Object.entries(i.frames||{}))t[H]=Ob(U);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new hn;e.rotation.order="YXZ";let n=(H,U,bt,dt,et,st,it,Rt,j=0)=>{e.position.set(U,bt,dt),e.rotation.set(j,et,0),e.scale.set(st,it,Rt),e.updateMatrix(),H.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],h=[],f=[],u=[],p=[],m=[],_=[],v=[],g=[],S=[],M=(H,U,bt,dt,et)=>{let st=new Zt(et),it=v.length/3;for(let Rt of[H,U,bt,dt])v.push(Rt[0],Rt[1],Rt[2]),g.push(st.r,st.g,st.b);S.push(it,it+1,it+2,it,it+2,it+3)};function b({frame:H,u0:U,u1:bt,vFrontFn:dt,vBackFn:et,yOfV:st,ground:it,soffitThick:Rt=.85,rearTopY:j,step:Vt=2,topCol:re="#5a5e66",wallCol:kt="#4a4e57",fasciaCol:Ot="#7d828c"}){let Wt=Math.max(2,Math.ceil((bt-U)/Vt)),Ut=[];for(let fe=0;fe<=Wt;fe++){let Xt=U+(bt-U)*fe/Wt,Jt=dt(Xt),le=et(Xt);if(Jt<=le+.3){Ut.push(null);continue}let Se=H.pose(Xt,Jt),_e=H.pose(Xt,le),Me=st(Jt)-.16,Y=st(le)-.16,de=it?0:Me-Rt,ee=it?0:Y-Rt;Ut.push({u:Xt,vf:Jt,vb:le,pf:Se,pb:_e,yf:Me,yb:Y,yfBot:de,ybBot:ee,ft:[Se.x,Me,Se.z],fb:[Se.x,de,Se.z],bt:[_e.x,Y,_e.z],bb:[_e.x,ee,_e.z],rt:[_e.x,Math.max(Y+1.2,j||Y+2.4),_e.z]})}for(let fe=0;fe<Ut.length-1;fe++){let Xt=Ut[fe],Jt=Ut[fe+1];!Xt||!Jt||(M(Xt.ft,Jt.ft,Jt.bt,Xt.bt,re),it||M(Xt.bb,Jt.bb,Jt.fb,Xt.fb,"#4e535d"),M(Xt.fb,Jt.fb,Jt.ft,Xt.ft,it?kt:Ot),M(Jt.bb,Xt.bb,Xt.rt,Jt.rt,kt),Math.abs(Jt.vb-Xt.vb)>.6&&M(Xt.bb,Jt.bb,Jt.rt,Xt.rt,kt))}let $t=Ut.find(Boolean),me=Ut.slice().reverse().find(Boolean);$t&&(M($t.fb,$t.ft,$t.bt,$t.bb,kt),M($t.bb,$t.bt,$t.rt,[$t.pb.x,$t.ybBot,$t.pb.z],kt)),me&&M(me.bt,me.ft,me.fb,me.bb,kt)}function w({frame:H,u0:U,u1:bt,vFrontFn:dt,yOfV:et,ledgeH:st=.62,topH:it=1.14,bars:Rt=4,step:j=2.6,withLedge:Vt=!0,wallDown:re=!1}){let kt=Math.max(1,Math.ceil((bt-U)/j)),Ot=0;for(let Wt=0;Wt<kt;Wt++){let Ut=U+(bt-U)*Wt/kt,$t=U+(bt-U)*(Wt+1)/kt,me=dt(Ut),fe=dt($t),Xt=H.pose(Ut,me),Jt=H.pose($t,fe),le=et(me),Se=et(fe),_e=Jt.x-Xt.x,Me=Jt.z-Xt.z,Y=Se-le,de=Math.hypot(_e,Me);if(de<.05)continue;let ee=(Xt.x+Jt.x)/2,he=(Xt.z+Jt.z)/2,Tt=(le+Se)/2,pt=-Me/de,St=_e/de;pt*Xt.nx+St*Xt.nz<0&&(pt=-pt,St=-St);let Dt=Math.atan2(pt,St),P=de+.06,T=Math.hypot(de,Y)+.05;if(Vt)if(re){let $=Tt+st;n(a,ee,$/2,he,Dt,P,$,.28),n(o,ee,Tt+st+.04,he,Dt,P,.08,.32)}else n(r,ee,Tt+st/2-.06,he,Dt,P,st+.12,.22),n(o,ee,Tt+st+.03,he,Dt,P,.06,.25);if(Rt>0){let $=st+.11;for(let Et=0;Et<Rt;Et++){let rt=Tt+$+Et*(it-$)/Math.max(1,Rt-1),Bt=Et===Rt-1?.032:.016;n(h,ee,rt,he,Dt,T,Bt,Bt)}}else it>st+.05&&n(h,ee,Tt+it,he,Dt,T,.034,.034);if(Ot+=de,Wt===0||Wt===kt-1||Ot>=1.8){Ot=0;let $=Math.max(.14,it-st+.04);n(f,Xt.x,le+st+$/2-.02,Xt.z,Dt,.038,$,.038)}}}let d=(H,U,bt,dt,et,st,it,Rt,j=4.5)=>{let Vt=Math.max(1,Math.ceil(Math.abs(dt-bt)/j));for(let re=0;re<Vt;re++){let kt=bt+(dt-bt)*re/Vt,Ot=bt+(dt-bt)*(re+1)/Vt,Wt=U.pose(kt,et),Ut=U.pose(Ot,et),$t=U.pose((kt+Ot)/2,et),me=Math.hypot(Ut.x-Wt.x,Ut.z-Wt.z)+.08;n(H,$t.x,st,$t.z,$t.yaw,me,it,Rt)}},x=H=>.12+(Math.max(1,Math.min(38,38-(H-.35)/.855))-1)/37*(6.53-.12),y=H=>H>=79.8&&H<=128||H>=190.9&&H<=239.9?27.6:H>=128&&H<=140.6||H>=178.8&&H<=190.9?16.5:H>140.6&&H<178.8?28.4:po(H);b({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:po,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),b({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),b({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),b({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:po,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2});let L=H=>{let U=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(H<=0)return U[0][1];for(let bt=0;bt<U.length-1;bt++)if(H<=U[bt+1][0])return U[bt][1]+(H-U[bt][0])/(U[bt+1][0]-U[bt][0])*(U[bt+1][1]-U[bt][1]);return U[U.length-1][1]};for(let H of[1,-1]){let U=[[H*38,29.09],[H*54.91,4.67],[H*72.9,-13.3]],bt=[0,29.7033,55.1308];for(let dt=0;dt<2;dt++){let et=U[dt],st=U[dt+1],it=bt[dt],Rt=bt[dt+1],j=10;for(let Vt=0;Vt<j;Vt++){let re=Vt/j,kt=(Vt+1)/j,Ot=(re+kt)/2,Wt=et[0]+(st[0]-et[0])*re,Ut=et[1]+(st[1]-et[1])*re,$t=et[0]+(st[0]-et[0])*kt,me=et[1]+(st[1]-et[1])*kt,fe=it+(Rt-it)*Ot,Xt=L(fe),Jt=$t-Wt,le=me-Ut,Se=Math.hypot(Jt,le)+.06,_e=-le/Se,Me=Jt/Se;_e*(mo[0]-(Wt+$t)/2)+Me*(mo[1]-(Ut+me)/2)<0&&(_e=-_e,Me=-Me);let Y=Math.atan2(_e,Me),de=(Wt+$t)/2,ee=(Ut+me)/2;n(a,de,Xt/2,ee,Y,Se,Xt,.34),n(o,de,Xt+.04,ee,Y,Se,.08,.38),fe>=20&&(n(h,de,Xt+.24,ee,Y,Se,.045,.045),Vt%2===0&&n(f,Wt,Xt+.14,Ut,Y,.036,.22,.036))}}}w({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:po,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),w({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),w({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),w({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),w({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),w({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),w({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:po,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let C=H=>11.32+(Math.max(1,Math.min(19,19-(H- -4.005)/.845))-1)/18*(18.35-11.32),D=H=>kb(H)+.3;b({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:D,vBackFn:()=>-4.65,yOfV:C,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),w({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:D,yOfV:C,ledgeH:.56,topH:1.08,bars:4,step:2.8});let F=H=>15.62+(Math.max(12,Math.min(15,15-H/.845))-12)/3*(16.79-15.62);b({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:F,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),w({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:F,ledgeH:.56,topH:1.08,bars:4,step:2}),b({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:F,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),w({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:F,ledgeH:.56,topH:1.08,bars:4,step:2});let k=H=>20.64+(Math.max(1,Math.min(8,8-(H- -4.01)/.87))-1)/7*(24.14-20.64);for(let[H,U]of[[61.8,113.4],[206.1,257.6]])b({frame:t.IN,u0:H,u1:U,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:k,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),w({frame:t.IN,u0:H,u1:U,vFrontFn:()=>3.12,yOfV:k,ledgeH:.56,topH:1.08,bars:4,step:2.8});let I=H=>26.84+(Math.max(1,Math.min(7,7-(H- -9.74)/.87))-1)/6*(30.32-26.84);b({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:I,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),w({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:I,ledgeH:.56,topH:1.08,bars:4,step:2.8});let z=H=>33.11+(Math.max(1,Math.min(18,18-(H- -27.26)/.87))-1)/17*(42.49-33.11);b({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:Hb,yOfV:z,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),w({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:z,ledgeH:.56,topH:1.08,bars:4,step:2.8});let V=H=>2.83+(Math.max(1,Math.min(14,14-(H-.26)/.87))-1)/13*(6.73-2.83);b({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:Vb,yOfV:V,ground:!0,rearTopY:9.6,step:2.5}),w({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:V,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let K=H=>9.5+(Math.max(1,Math.min(19,19-(H- -12.33)/.87))-1)/18*(18.77-9.5);b({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:Wb,yOfV:K,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),w({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:K,ledgeH:.5,topH:1.2,bars:4,step:3});let yt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let H of[1,-1]){let U=H*72.39,bt=-19.12;n(s,U,10.325,bt,0,.32,20.65,.32);let dt=H>0?Math.PI*.25:-Math.PI*.25,et=U-H*.28,st=bt-.28,it=U-H*.54,Rt=bt-.54;n(s,it,12.36,Rt,dt,.06,16.54,.06);for(let j of yt)n(s,et,j,st,dt,.72,.08,.06);n(u,et,12.36,st,dt,.68,16.4,.02)}let tt=null;for(let H=0;H<fm.length;H++){let U=fm[H],bt=po(U)+.12,dt=t.IN2.pose(U,bt);if(n(l,dt.x,3.02,dt.z,dt.yaw,.075,5.15,.075),H%2===0&&n(l,dt.x+dt.nx*.2,5.15,dt.z+dt.nz*.2,dt.yaw,.22,.58,.2),tt&&Math.abs(U-tt.u)<12){let et=(dt.x+tt.x)/2,st=(dt.z+tt.z)/2,it=Math.hypot(dt.x-tt.x,dt.z-tt.z),Rt=Math.atan2(dt.nx+tt.nx,dt.nz+tt.nz);n(l,et,5.58,st,Rt,it,.03,.03),n(_,et,3.25,st,Rt,it,4.6,.02)}tt={u:U,x:dt.x,z:dt.z,nx:dt.nx,nz:dt.nz}}for(let[H,U]of[[79.8,128],[190.9,239.9]])d(a,t.IN2,H,U,32,.78,1.56,.34,4),d(o,t.IN2,H,U,32,1.58,.08,.38,4),d(l,t.IN2,H,U,29.8,.32,.64,4.2,5);for(let H of[128.05,140.55,178.85,190.85])for(let bt=0;bt<6;bt++){let dt=bt/6,et=(bt+1)/6,st=32.2-(dt+et)/2*15.6,it=1.48+(dt+et)/2*2.15,Rt=t.IN2.pose(H,st);n(a,Rt.x,it/2,Rt.z,Rt.yaw,.3,it,15.6/6+.08)}d(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let H=16;H<=304;H+=3.6){let U=t.IN2.pose(H,6.4);n(a,U.x,10.22,U.z,U.yaw,.46,.48,10.8)}for(let H=22;H<=298;H+=9.5){let U=t.IN2.pose(H,11.2);n(l,U.x,9.92,U.z,U.yaw,.5,.45,.95)}d(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),d(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),d(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),d(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),d(h,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),d(u,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),d(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),d(p,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let H=0;H<=18;H++){let U=113.4+92.69999999999999*H/18,bt=t.IN.pose(U,-7.25);n(r,bt.x,24.15,bt.z,bt.yaw,.26,4.25,.42);let dt=t.IN.pose(U,-3.28);n(f,dt.x,22.84,dt.z,dt.yaw,.04,.28,.04)}d(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),d(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),d(u,t.OUT,38,197.5,-10,25.8,2.55,.08,6),d(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),d(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let H of Xb){let U=t.OUT.pose(H,-15);n(r,U.x,21.75,U.z,U.yaw,.54,5.2,.54);let bt=t.OUT.pose(H,-12);n(p,bt.x,21.35,bt.z,bt.yaw,1.4,.14,.28)}for(let H of Yb){let U=t.OUT.pose(H,-9.4);n(r,U.x,25.85,U.z,U.yaw,.42,2.85,.95)}for(let H of[1,-1]){let U=H*(50.2*Math.PI/180),bt=104.5,dt=mo[0]+Math.sin(U)*bt,et=mo[1]-Math.cos(U)*bt,st=Math.atan2(-Math.sin(U),Math.cos(U));n(r,dt,18.6,et,st,19.5,17.5,2.2),n(o,dt-Math.sin(U)*1.18,18.35,et+Math.cos(U)*1.18,st,20,.48,.55),n(o,dt-Math.sin(U)*1.18,23.85,et+Math.cos(U)*1.18,st,20,.48,.55),n(l,dt,31.1,et,st,14.2,7.5,1.4);for(let it of[-1,1]){let Rt=Math.cos(U)*(it*8.4),j=Math.sin(U)*(it*8.4);n(r,dt+Rt,31.1,et+j,st,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),d(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),d(m,t.IN,62,110,3.22,20.68,.88,.14,5),d(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),d(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),d(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),d(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),d(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:v,col:g,idx:S},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:h,posts:f,glass:u,warmGlow:p,ribbon:m,netMesh:_}}function dm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new fn(i,t,s),o=new Zt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let h=0;h<c.length;h++)r.setMatrixAt(a,c[h]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Gf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Ha(i,t,e,n){if(!e.length)return null;let s=new fn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Gf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function pm({scene:i,venue:t}){let e=qb(t);if(!e)return null;let n=new un;n.setAttribute("position",new We(e.bowl.pos,3)),n.setAttribute("color",new We(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new ae(n,new gn({vertexColors:!0,side:Xe}));s.raycast=Gf,s.frustumCulled=!1,i.add(s);let r=new ke(1,1,1),o=new ke(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let f=0;f<a.count;f++){let u=a.getY(f)>0?1.1:.5;l[f*3]=l[f*3+1]=l[f*3+2]=u}o.setAttribute("color",new Nn(l,3));let c=new gn({vertexColors:!0}),h=[dm(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),dm(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],Ah),Ha(r,new gn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Ha(r,new Je({color:"#5e1c26"}),e.ribbon),Ha(r,new Je({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,Ah),Ha(r,new Je({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Xe}),e.glass,Ah),Ha(r,new Je({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Xe}),e.netMesh,Ah)];for(let f of h)f&&i.add(f);return[s,...h]}var mm=()=>{};function Va(i,t,e,n=0){if(!e.length)return null;let s=new fn(i,t,e.length);s.raycast=mm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Hf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new fn(i,t,s);r.raycast=mm;let o=new Zt,a=0;for(let[l,c]of e){o.set(l);for(let h of c)r.setMatrixAt(a,h),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function Zb(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var Kb=[1.15,1.55],bs=1440;function $b({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(_,v,g,S,M,b)=>b;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(_=>_.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(_=>!r.has(_.block)):e,f=h.length,u=Math.PI*2,p=_=>Math.min(bs-1,Math.floor((_+Math.PI)/u*bs)),m=o.map(([_,v,g])=>{let S=new Uint16Array(f),M=new Uint32Array(bs+1),b=new Uint32Array(f);for(let d=0;d<f;d++)M[(S[d]=p(Math.atan2(h[d].x-_,h[d].z-g)))+1]++;for(let d=0;d<bs;d++)M[d+1]+=M[d];let w=M.slice();for(let d=0;d<f;d++)b[w[S[d]]++]=d;return{x:_,y:v,z:g,start:M,order:b}});return(_,v,g,S,M,b,w,d=1.2)=>{let x=Math.cos(g),y=-Math.sin(g),L=Math.sin(g),C=Math.cos(g),D=w-d,F=S+.02,k=M+.02,I=b;for(let z of m){let V=(z.x-_)*x+(z.z-v)*y,K=(z.x-_)*L+(z.z-v)*C,yt=Math.atan2(_-z.x,v-z.z),tt=0,H=0;for(let dt of[-F,F])for(let et of[-k,k]){let st=Math.atan2(_+x*dt+L*et-z.x,v+y*dt+C*et-z.z)-yt;st>Math.PI?st-=u:st<-Math.PI&&(st+=u),st<tt&&(tt=st),st>H&&(H=st)}let U=Math.floor((yt+tt+Math.PI)/u*bs),bt=Math.floor((yt+H+Math.PI)/u*bs);for(let dt=U;dt<=bt;dt++){let et=(dt%bs+bs)%bs;for(let st=z.start[et];st<z.start[et+1];st++){let it=h[z.order[st]],Rt=(it.x-_)*x+(it.z-v)*y-V,j=(it.x-_)*L+(it.z-v)*C-K,Vt=0,re=1;if(Math.abs(Rt)>1e-9){let kt=(-F-V)/Rt,Ot=(F-V)/Rt;Vt=Math.max(Vt,Math.min(kt,Ot)),re=Math.min(re,Math.max(kt,Ot))}else if(Math.abs(V)>F)continue;if(Math.abs(j)>1e-9){let kt=(-k-K)/j,Ot=(k-K)/j;Vt=Math.max(Vt,Math.min(kt,Ot)),re=Math.min(re,Math.max(kt,Ot))}else if(Math.abs(K)>k)continue;if(!(Vt>re))for(let kt of Kb){let Ot=it.y+kt-z.y,Wt=z.y+Ot*Vt,Ut=z.y+Ot*re;if(!(Math.min(Wt,Ut)>w)){for(;Math.max(Wt,Ut)>=I;)if(I+=.5,I>D)return null}}}}}return I}}function Jb({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(R,N)=>R*65536+N,l=new Map,c=new Map,h=0,f=1/0,u=1/0,p=-1/0,m=!1,_=new Set,v=new Set;for(let R=0;R<e.length;R++){let N=e[R],G=a(Math.floor(N.x/2),Math.floor(N.z/2)),mt=l.get(G);if(mt||(mt=[],l.set(G,mt)),mt.push(N),N.kind==="floor"){m=!0,N.z<u&&(u=N.z),N.z>p&&(p=N.z),_.add(Math.round(N.x*10)/10),v.add(Math.round(N.z*10)/10);continue}N.y>h&&(h=N.y),N.y<f&&(f=N.y);let nt=`${N.block}|${N.yaw.toFixed(2)}`,lt=c.get(nt);lt||(lt=new Map,c.set(nt,lt));let wt=lt.get(N.row);if(!wt){let ut=N.yaw,q=Math.cos(ut),vt=-Math.sin(ut);wt={rowNum:N.row,y:N.y,yaw:ut,ax:q,az:vt,nx:Math.sin(ut),nz:Math.cos(ut),ts:[],sx:0,sz:0,n:0},lt.set(N.row,wt)}let Nt=N.x*wt.ax+N.z*wt.az;wt.ts.push(Nt),wt.sx+=N.x,wt.sz+=N.z,wt.n++}function g(R,N,G,mt,nt,lt,wt){let Nt=Math.cos(G),ut=-Math.sin(G),q=Math.sin(G),vt=Math.cos(G),ct=Math.hypot(mt,nt)+.35,Gt=Math.floor((R-ct)/2),ht=Math.floor((R+ct)/2),J=Math.floor((N-ct)/2),gt=Math.floor((N+ct)/2);for(let Z=Gt;Z<=ht;Z++)for(let ot=J;ot<=gt;ot++){let Ft=l.get(a(Z,ot));if(Ft)for(let Yt=0;Yt<Ft.length;Yt++){let ne=Ft[Yt];if(ne.y+2.1<=lt||ne.y>=wt)continue;let oe=ne.x-R,Kt=ne.z-N,ie=oe*Nt+Kt*ut,ge=oe*q+Kt*vt;if(Math.abs(ie)<mt+.23&&Math.abs(ge)<nt+.22)return!1}}return!0}let S=$b({venue:i,prod:t,seats:e,zStage:n});function M(R){let N=R.px+R.ax*(R.t1-R.mid+.23),G=R.pz+R.az*(R.t1-R.mid+.23),mt=N+R.ax*.6,nt=G+R.az*.6,lt=Math.floor((mt-1.6)/2),wt=Math.floor((mt+1.6)/2),Nt=Math.floor((nt-1.6)/2),ut=Math.floor((nt+1.6)/2),q=.85;for(let vt=lt;vt<=wt;vt++)for(let ct=Nt;ct<=ut;ct++){let Gt=l.get(a(vt,ct));if(Gt)for(let ht=0;ht<Gt.length;ht++){let J=Gt[ht];if(Math.abs(J.y-R.y)>.8)continue;let gt=J.x-N,Z=J.z-G,ot=gt*R.ax+Z*R.az,Ft=gt*R.nx+Z*R.nz;if(ot>.05&&Math.abs(Ft)<.65){let Yt=ot-.23;Yt<q&&(q=Yt)}}}return{eX:N,eZ:G,gap:Math.max(0,q)}}let b=[];for(let R of c.values()){let N=[];for(let G of R.values()){G.ts.sort((q,vt)=>q-vt);let mt=G.ts[0],nt=G.ts[G.ts.length-1],lt=G.sx/G.n,wt=G.sz/G.n,Nt=lt*G.ax+wt*G.az,ut=(mt+nt)/2;N.push({rowNum:G.rowNum,y:G.y,yaw:G.yaw,ax:G.ax,az:G.az,nx:G.nx,nz:G.nz,ts:G.ts,t0:mt,t1:nt,tc:Nt,mid:ut,width:nt-mt,px:lt+G.ax*(ut-Nt),pz:wt+G.az*(ut-Nt)})}if(N.sort((G,mt)=>G.y-mt.y),N.length){let G=1/0,mt=-1/0;for(let nt of N)nt.t0<G&&(G=nt.t0),nt.t1>mt&&(mt=nt.t1);b.push({rows:N,partT0:G,partT1:mt,partMid:(G+mt)/2,partW:mt-G})}}let w=new hn;w.rotation.order="YXZ";let d=(R,N,G,mt,nt,lt,wt,Nt,ut=0)=>{w.position.set(N,G,mt),w.rotation.set(ut,nt,0),w.scale.set(lt,wt,Nt),w.updateMatrix(),R.push(w.matrix.clone())},x=[],y=[],L=[],C=[],D=[],F=[],k=[],I=[],z=[],V=[],K=[],yt=[],tt=[],H=[],U=[],bt=[],dt=[],et=[],st=[],it=[],Rt=[],j=[],Vt=[],re=[],kt=[],Ot=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Wt=Ot.roof||{y0:25,k:0},Ut=(R,N)=>fo(i,R,N),$t=!!Wt.open,me=Wt.y0?Wt.y0-3:h+14,fe=Math.min(me,h+13),Xt=h<8?0:h*.65,Jt=0,le=Ot.canopy||{depth:28,outerY:fe,innerY:fe},Se=2.2,_e=R=>{let N=R.rows[R.rows.length-1];return!b.some(G=>{let mt=G.rows[G.rows.length-1];if(mt.y<=N.y||mt.nx*N.nx+mt.nz*N.nz<.9)return!1;let nt=mt.px-N.px,lt=mt.pz-N.pz,wt=-(nt*N.nx+lt*N.nz),Nt=Math.abs(nt*N.ax+lt*N.az);return wt>1&&wt<40&&Nt<R.partW/2})},Me=[],Y=i.railStyle==="bars4",de=i.id==="taipei-dome"&&!!i.frames;!de&&!r&&(r=Th(e));function ee(R,N,G,mt,nt,lt,wt){if(Y){if(wt>=8){if(lt<.4||!g(R,N,G,lt/2-.02,.12,wt,wt+.72))return;d(y,R,wt+.085,N,G,lt,.17,.2);for(let vt=0;vt<4;vt++){let ct=wt+.25+vt*.44/3;d(C,R,ct,N,G,lt,vt===3?.048:.026,vt===3?.048:.026)}let q=Math.max(2,Math.round(lt/1.8)+1);for(let vt=0;vt<q;vt++){let ct=-lt/2+.08+(lt-.16)*vt/Math.max(1,q-1);d(D,R+mt*ct,wt+.43,N+nt*ct,G,.04,.54,.04)}return}if(lt<.4||!g(R,N,G,lt/2-.02,.12,wt,wt+.65))return;d(x,R,wt+.225,N,G,lt,.45,.24),d(C,R,wt+.58,N,G,lt,.045,.045);let ut=Math.max(2,Math.round(lt/2.2)+1);for(let q=0;q<ut;q++){let vt=-lt/2+.08+(lt-.16)*q/Math.max(1,ut-1);d(D,R+mt*vt,wt+.515,N+nt*vt,G,.036,.14,.036)}return}if(lt<.4||!g(R,N,G,lt/2-.02,.12,wt,wt+.55))return;d(L,R,wt+.23,N,G,lt,.46,.03),d(C,R,wt+.47,N,G,lt,.05,.05);let Nt=Math.max(2,Math.round(lt/2.2)+1);for(let ut=0;ut<Nt;ut++){let q=-lt/2+.08+(lt-.16)*ut/Math.max(1,Nt-1);d(D,R+mt*q,wt+.235,N+nt*q,G,.045,.47,.045)}}function he(R,N,G,mt,nt,lt,wt,Nt=!0){return de?nt<.34||!g(R,G,mt.yaw,nt/2,.44,N-lt-.1,N+.35)?!1:(d(K,R+mt.nx*.2,N-lt*.55,G+mt.nz*.2,mt.yaw,nt,.22,.44),d(K,R-mt.nx*.2,N-lt*.12,G-mt.nz*.2,mt.yaw,nt,.22,.44),wt&&(d(yt,R+mt.nx*.41,N-lt*.44,G+mt.nz*.41,mt.yaw,nt-.06,.03,.04),d(yt,R+mt.nx*.01,N-lt*.01,G+mt.nz*.01,mt.yaw,nt-.06,.03,.04)),!0):nt<.34||!g(R,G,mt.yaw,nt/2,.38,N-lt-.1,N+.35)?!1:(Nt&&(Nt=g(R+mt.nx*.55,G+mt.nz*.55,mt.yaw,nt/2,.18,N-lt-.1,N)),d(K,R,N-.045,G,mt.yaw,nt,.12,.77),Nt&&d(K,R+mt.nx*.55,N-lt*.75-.03,G+mt.nz*.55,mt.yaw,nt,lt*.5+.06,.36),wt&&(d(yt,R+mt.nx*.37,N+.005,G+mt.nz*.37,mt.yaw,nt-.06,.03,.04),Nt&&d(yt,R+mt.nx*.72,N-lt*.5-.01,G+mt.nz*.72,mt.yaw,nt-.06,.03,.04)),!0)}let Tt=(R,N,G)=>({x:R.px+R.ax*(G-R.mid),z:R.pz+R.az*(G-R.mid)}),pt=(R,N,G,mt,nt,lt)=>{let wt=[0];for(let Nt=.5;Nt<=lt-1.2;Nt+=.5)wt.push(Nt);for(let Nt of wt)if(g(R,N,G,mt,nt,Nt+.08,lt))return Nt;return null},St=i.floor||{w:54,d:76},Dt=!de&&!$t&&f>=5&&f<=7?St.w/2+St.d/2-(St.chamfer||0):null,P=[];for(let R=0;R<=4;R++)for(let N=0;N<=4;N++)P.push([R*.25,N*.25]);P.sort((R,N)=>R[0]+R[1]-N[0]-N[1]||Math.max(...R)-Math.max(...N));function T(R,N,G,mt,nt){for(let[lt,wt]of P){let Nt=mt-lt-wt;if(Nt<.4)continue;let ut=(lt-wt)/2,q=N+R.ax*ut,vt=G+R.az*ut;if(nt(q,vt,Nt))return{x:q,z:vt,w:Nt}}return null}function $(R,N,G,mt,nt,lt,wt=0,Nt=0,ut=0){let vt=T(R,N,G,mt,(Ft,Yt,ne)=>g(Ft+R.nx*.5,Yt+R.nz*.5,R.yaw,ne/2-.02,.14,nt-.2,nt+1));if(!vt)return null;let{x:ct,z:Gt,w:ht}=vt,J=ct+R.nx*.5,gt=Gt+R.nz*.5,Z=ht/2,ot=null;if(nt<=6.5&&g(J,gt,R.yaw,Z-.02,.2,.2,nt-.1))d(x,J,(nt+.44)/2,gt,R.yaw,ht,nt+.44,.28),g(J,gt,R.yaw,Z-.02,.18,nt+.1,nt+.55)&&d(y,J,nt+.29,gt,R.yaw,ht,.32,.34);else{let Ft=J-R.nx*1.25,Yt=gt-R.nz*1.25,ne=(Kt,ie)=>g(J,gt,R.yaw,Z-.02,.14,ie,nt+1)&&g(Ft,Yt,R.yaw,Z-.02,1.35,ie,nt+.45)?Kt:0,oe=nt>6.5&&ne(2.2,nt-1.75)||nt>4&&ne(1.5,nt-1.05)||.65;if(d(y,J,nt+.45-oe/2,gt,R.yaw,ht,oe,.24),nt>=4&&Nt!==null&&ut!==null){let Kt=lt?.26:.14,ie=ct+R.nx*Kt,ge=Gt+R.nz*Kt,be=nt-.35;ot=pt(ie,ge,R.yaw,Z-.05+wt,.24,be),ot!==null&&(ot=Math.max(ot,Nt,ut)),ot!==null&&(ot=S(ie,ge,R.yaw,Z,.22,ot,be)),ot!==null&&be-ot>=1.2?d(F,ie,ot+(be-ot)/2,ge,R.yaw,ht,be-ot,.44):ot=null}}return ee(J,gt,R.yaw,R.ax,R.az,ht,nt+.45),Me.push({x:J,z:gt,nx:R.nx,nz:R.nz,hw:Z}),ot}function Et(R,N,G,mt,nt,lt,wt,Nt){for(let ut=lt;ut-nt>=.2;ut-=Math.max(.3,(lt-nt)*.25)){let q=(nt+ut)/2,vt=(ut-nt)/2,ct=wt-Nt,Gt=T(R,N-R.nx*q,G-R.nz*q,mt,(ht,J,gt)=>g(ht,J,R.yaw,gt/2-.06,Math.max(.05,vt-.12),ct+.05,wt+.25));if(Gt)return S(Gt.x,Gt.z,R.yaw,Gt.w/2,vt,ct,wt,0)!==ct?!1:(d(z,Gt.x,wt-Nt/2,Gt.z,R.yaw,Gt.w,Nt,vt*2),!0)}return!1}function rt(R,N,G,mt,nt){let lt=1/0,wt=0,Nt=9,ut=Math.hypot(mt/2,Nt/2),q=N-R.nx*Nt/2,vt=G-R.nz*Nt/2;for(let ct=Math.floor((q-ut)/2);ct<=Math.floor((q+ut)/2);ct++)for(let Gt=Math.floor((vt-ut)/2);Gt<=Math.floor((vt+ut)/2);Gt++){let ht=l.get(a(ct,Gt));if(ht)for(let J=0;J<ht.length;J++){let gt=ht[J];if(gt.y<nt-.6||gt.y>nt+7)continue;let Z=gt.x-N,ot=gt.z-G,Ft=-(Z*R.nx+ot*R.nz);Ft>.7&&Ft<lt&&Math.abs(Z*R.ax+ot*R.az)<mt/2&&(lt=Ft,wt=gt.y)}}return lt<Nt?{g:lt,y:wt}:null}function Bt(R,N,G,mt,nt,lt=0){let wt=Math.max(0,nt+1.4-($t?4.5:6)),Nt=.8,ut=rt(R,N,G,mt,nt),q=ut&&ut.y>nt-.1?Math.max(nt+.15,ut.y+.44):1/0,vt=(Gt,ht,J)=>{for(let gt of[1.4,.9,.45,.15]){let Z=Math.min(nt+gt,q),ot=wt;for(;ot<Z-.6&&!(g(Gt,ht,R.yaw,J/2-.04,.25,ot+.08,Z+.2)&&(!lt||g(Gt,ht,R.yaw,J/2+lt,.25,ot+.08,nt-1)));)ot+=.5;if(!(ot>=Z-.6)&&(ot=S(Gt,ht,R.yaw,J/2,.23,ot,Z,.6),ot!==null))return d(V,Gt,(Z+ot)/2,ht,R.yaw,J,Z-ot,.46),!0}return!1},ct=!!T(R,N-R.nx*Nt,G-R.nz*Nt,mt,vt);return ut?ut.g>1.1&&Et(R,N,G,mt,.55,ut.g-.38,nt+.05,.8):nt<h-1&&!Et(R,N,G,mt,.55,3.3,nt+.05,nt+.05)&&Et(R,N,G,mt,.55,3.3,nt+.05,.8),ct}let zt=(R,N,G,mt)=>{let nt=Math.max(1,Math.round((G-N)/7.5)),lt=(G-N)/nt;for(let wt=0;wt<nt;wt++){let[Nt,ut]=r.at(R,N+(wt+.5)*lt);mt(Nt,ut,lt,wt,nt)}return nt},Pt=(R,N)=>R.open[N],It=(R,N)=>N>0&&Math.abs((R[N].px-R[N-1].px)*R[N].nx+(R[N].pz-R[N-1].pz)*R[N].nz)<=1.35;function qt(R){let N=R[0],G=R[R.length-1],mt=ht=>R[ht-1].v-R[ht].v,nt=(ht,J)=>J?ht.hi-.35:ht.lo+.35,lt=(ht,J,gt)=>gt?ht-J:J-ht,wt=[N.t0,N.t1],Nt=[0,0];for(let ht of[0,1]){let J=!1;for(let gt=1;gt<=Math.min(3,R.length-1);gt++){J=J||mt(gt)>1.35;let Z=ht?R[gt].t1:R[gt].t0;if(!J||N.link[ht]||lt(Z,wt[ht],ht)<2.5)continue;let ot=Math.min(Z,wt[ht]),Ft=Math.max(Z,wt[ht]),Yt=N.v-R[gt].v,ne=!0;zt(N,ot,Ft,(oe,Kt,ie)=>{let ge=Yt/2-.1;ne=ne&&g(oe-N.nx*ge,Kt-N.nz*ge,N.yaw,ie/2-.3,Yt/2-.3,N.y-1.5,N.y+.4)}),ne&&(zt(N,ot,Ft,(oe,Kt,ie)=>Et(N,oe,Kt,ie+.04,-.4,Yt-.35,N.y+.01,N.grounded?N.y:1.6)),wt[ht]=Z,Nt[ht]=gt);break}}if(Dt)for(let ht of[0,1]){let J=ht?N.t1:N.t0,gt=ht?-.25:.25,Z=Kt=>{let[ie,ge]=r.at(N,Kt,.5);return Math.abs(ie)+Math.abs(ge)>Dt+.1};if(Nt[ht]){for(;lt(wt[ht],J,ht)>.3&&Z(wt[ht]-gt);)wt[ht]+=gt;continue}let ot=J;for(;Math.abs(ot-J)<1.6&&!Z(ot);)ot-=gt;if(ot===J||!Z(ot))continue;let Ft=Math.min(ot,J)+(ht?.44:-.21),Yt=Math.max(ot,J)+(ht?.21:-.44),[ne,oe]=r.at(N,(Ft+Yt)/2);Yt-Ft>.3&&Et(N,ne,oe,Yt-Ft,-.4,3,N.y-.02,.8),wt[ht]=ot}let ut=wt[0]-.21,q=wt[1]+.21,vt=[],ct=zt(N,ut,q,(ht,J,gt)=>vt.push($(N,ht,J,gt,N.y,N.grounded))),Gt=vt.filter(ht=>ht!==null);N.part.wallBot=N.y<4||!Gt.length?null:Math.max(...Gt);for(let ht=0;ht<=ct;ht++){if(ht===ct&&N.link[1]&&N.link[1].dist<4)continue;let J=[vt[ht-1],vt[ht]].filter(Yt=>Yt!=null);if(!J.length)continue;let[gt,Z]=r.at(N,ut+(q-ut)*ht/ct,N.grounded?.32:.22),ot=N.y-.35,Ft=S(gt,Z,N.yaw,.26,.25,Math.max(...J),ot);Ft!==null&&ot-Ft>=1.2&&g(gt,Z,N.yaw,.28,.28,Ft+.08,ot)&&d(k,gt,Ft+(ot-Ft)/2,Z,N.yaw,.52,ot-Ft,.5)}for(let ht=1;ht<R.length;ht++){let J=R[ht],gt=R[ht-1],Z=mt(ht);if(Z>1.35){let ot=Math.min(gt.lo,J.lo),Ft=Math.max(gt.hi,J.hi);zt(gt,ot,Ft,(Yt,ne,oe)=>Et(gt,Yt,ne,oe+.04,.5,Z-.33,gt.y+.01,gt.grounded?gt.y:1.6)),zt(J,J.t0-.21,J.t1+.21,(Yt,ne,oe)=>{let Kt=T(J,Yt,ne,oe,(we,Be,He)=>g(we+J.nx*.5,Be+J.nz*.5,J.yaw,He/2-.04,.14,J.y-.65,J.y+.95));if(!Kt)return;let ie=Kt.x+J.nx*.5,ge=Kt.z+J.nz*.5,be=Math.min(J.y-.36,gt.y);d(y,ie,(J.y+.46+be)/2,ge,J.yaw,Kt.w,J.y+.46-be,.22),ee(ie,ge,J.yaw,J.ax,J.az,Kt.w,J.y+.45)})}for(let ot of[0,1]){let Ft=ot?J.t1:J.t0,Yt=nt(gt,ot),ne=lt(Ft,Yt,ot),oe=ot?1:-1;if(ne<=.35||gt.link[ot]||Z>1.35)continue;if(ne<=1.3&&Pt(J,ot)&&Pt(gt,ot)){let[be,we]=r.at(gt,Yt+oe*.42,.42),[Be,He]=r.at(J,Ft+oe*.42,.42),Qe=Math.hypot(Be-be,He-we),An=oe*(we-He)/Qe,Ue=oe*(Be-be)/Qe,A=Math.atan2(An,Ue),Q=(be+Be)/2,At=(we+He)/2,_t=J.y+.45,Mt=pt(Q,At,A,Qe/2-.1,.1,_t),Qt=Mt===null?J.y-.65:Math.max(Mt,gt.bottom);if(g(Q,At,A,Qe/2-.12,.08,Qt+.08,_t+.5)){d(x,Q,(_t+Qt)/2,At,A,Qe+.12,_t-Qt,.2),ee(Q,At,A,Math.cos(A),-Math.sin(A),Qe,_t);let[pe,te]=[Q-An*.28,At-Ue*.28],ce=Math.max(.4,gt.y-Qt);g(pe,te,A,Qe/2-.25,.05,gt.y-ce,gt.y)&&d(z,pe,gt.y-.01-ce/2,te,A,Qe,ce,.44)}continue}let Kt=ot?Yt+.21:Ft-.21,ie=ot?Ft+.21:Yt-.21;if(ie-Kt<.4)continue;zt(J,Kt,ie,(be,we,Be)=>$(J,be,we,Be,J.y,J.grounded));let ge=ht-1;for(;ge>=0&&lt(Ft,nt(R[ge],ot),ot)>.6;)ge--;if(!(ge<0&&!Nt[ot])&&ge>=0){let be=R[ge],we=be.v-J.v;we>1.35&&zt(be,Kt,ie,(Be,He,Qe)=>Et(be,Be,He,Qe,.5,we-.33,be.y+.01,be.grounded?be.y:1.6))}}}for(let ht of[0,1]){let J=ht?1:-1,gt=null;for(let Z=0;Z<R.length;Z++){let ot=R[Z];if(!Pt(ot,ht)){gt=null;continue}let Ft=Z+1<R.length&&mt(Z+1)<=1.35?Math.max(.48,mt(Z+1)-.42):.56,Yt=ht?ot.hi+.09:ot.lo-.09,ne=(.46-Ft)/2,oe=(.46+Ft)/2,[Kt,ie]=r.at(ot,Yt,ne),ge=pt(Kt,ie,ot.yaw,.17,oe-.02,ot.y+.2),be=ge===null?ot.y-1:Math.max(ge,ot.bottom),we=Qe=>S(Kt,ie,ot.yaw,.17,oe,be,ot.y+Qe,0)===be,Be=we(.25)?.25:we(.01)?.01:-9,He=ot.y+Be-be;if(He<.3||!g(Kt,ie,ot.yaw,.17,oe-.02,be+.08,ot.y+.45)){gt=null;continue}if(d(I,Kt,be+He/2,ie,ot.yaw,.34,He,oe*2),gt&&Math.abs(gt.t-Yt)<.3&&gt.i===Z-1&&mt(Z)<=1.35){let Qe=mt(Z),An=ot.y-gt.r.y,[Ue,A]=r.at(ot,Yt,Qe/2);if(g(Ue,A,ot.yaw,.03,Qe/2,ot.y-An+.7,ot.y+.95)&&(d(C,Ue,ot.y-An/2+.88,A,ot.yaw,.045,.045,Math.hypot(Qe,An)+.05,Math.atan2(An,Qe)),Z%2===0)){let[Q,At]=r.at(ot,Yt);d(D,Q,ot.y+.56,At,ot.yaw,.04,.64,.04)}}gt={t:Yt,i:Z,r:ot}}for(let Z=1;Z<R.length;Z++){let ot=R[Z-1];if(lt(nt(ot,ht),nt(R[Z],ht),ht)<2||ot.link[ht])continue;let Yt=nt(ot,ht),ne=nt(R[Z],ht);zt(ot,Math.min(Yt,ne)+(ht?.4:-.35),Math.max(Yt,ne)+(ht?.35:-.4),(oe,Kt,ie)=>Bt(ot,oe,Kt,ie,ot.y))}}zt(G,G.lo-.15,G.hi+.15,(ht,J,gt)=>Bt(G,ht,J,gt,G.y))}for(let R=0;R<b.length;R++){let N=b[R],{rows:G,partT0:mt,partT1:nt,partMid:lt,partW:wt}=N,Nt=G[0],ut=G[G.length-1],q=wt+.42,vt=de?null:r.parts[R].rows;if(!de)r.parts[R].inside||qt(vt);else for(let ht=0;ht<G.length-1;ht++){let J=G[ht],gt=G[ht+1],Z=-((gt.px-J.px)*J.nx+(gt.pz-J.pz)*J.nz);if(Z<=1.35)continue;let ot=Tt(J,lt,lt),Ft=Tt(gt,lt,lt),Yt=Z-.65;if(Yt>.3){let Kt=Math.max(1,Math.round((wt+.6)/7.5)),ie=(wt+.6)/Kt,ge=(ot.x+Ft.x)/2,be=(ot.z+Ft.z)/2;for(let we=0;we<Kt;we++){let Be=-(wt+.6)/2+(we+.5)*ie,He=ge+J.ax*Be,Qe=be+J.az*Be;if(g(He,Qe,J.yaw,ie/2-.04,Yt/2,J.y-1.55,J.y+.3)&&d(z,He,J.y+.02-.8,Qe,J.yaw,ie,1.6,Yt),ht<=2){let An=-((J.px-Nt.px)*J.nx+(J.pz-Nt.pz)*J.nz)+.8;if(An>.7){let Ue=Tt(Nt,lt,Nt.t0-.21+(we+.5)*ie),A=Ue.x-Nt.nx*(An/2-.35),Q=Ue.z-Nt.nz*(An/2-.35);g(A,Q,Nt.yaw,ie/2-.08,An/2,Nt.y-1.55,Nt.y+.4)&&d(z,A,Nt.y+.02-.8,Q,Nt.yaw,ie,1.6,An)}}}}let ne=Math.max(1,Math.round((gt.width+.42)/7.5)),oe=(gt.width+.42)/ne;for(let Kt=0;Kt<ne;Kt++){let ie=-(gt.width+.42)/2+(Kt+.5)*oe,ge=gt.px+gt.ax*ie+gt.nx*.5,be=gt.pz+gt.az*ie+gt.nz*.5;g(ge,be,gt.yaw,oe/2-.04,.14,gt.y-.65,gt.y+.5)&&d(y,ge,gt.y+.05,be,gt.yaw,oe,.82,.22),ee(ge,be,gt.yaw,gt.ax,gt.az,oe,gt.y+.45)}}let ct=[],Gt=[];for(let ht=0;ht<G.length;ht++){let J=G[ht],gt=ht>0?Math.max(.28,Math.min(.65,J.y-G[ht-1].y)):.42,Z=[];for(let oe=0;oe<J.ts.length-1;oe++){let Kt=J.ts[oe+1]-J.ts[oe],ie=(J.ts[oe]+J.ts[oe+1])/2;if(Kt>1.15&&Kt<3.2){let ge=Math.min(.88,Kt-.54),be=J.px+J.ax*(ie-J.mid),we=J.pz+J.az*(ie-J.mid);he(be,J.y,we,J,ge,gt,ht%2===0,It(G,ht))}else Kt>=2.4&&Kt<=12&&Z.push({ri:ht,tMid:ie,gap:Kt,y:J.y,r:J})}for(let oe of Z){let Kt=null;for(let ie of Gt)if(Math.abs(oe.tMid-ie.tMid)<1.2&&Math.abs(oe.gap-ie.gap)<1.8){Kt=ie;break}if(Kt)Kt.rows.push(oe),Kt.tMid=(Kt.tMid*(Kt.rows.length-1)+oe.tMid)/Kt.rows.length;else{let ie={tMid:oe.tMid,gap:oe.gap,rows:[oe]};ct.push(ie),Z._groups=Z._groups||[]}oe._group=Kt||ct[ct.length-1]}Gt=Z.map(oe=>oe._group);let{eX:ot,eZ:Ft,gap:Yt}=M(J),ne=!de&&Pt(vt[ht],1)?0:Math.min(.76,Yt-.08);if(ne>=.34){let oe=ot+J.ax*(Yt/2),Kt=Ft+J.az*(Yt/2),ie=It(G,ht)&&(de||!vt[ht].link[1]||!!vt[ht].link[1].prev);if(he(oe,J.y,Kt,J,ne,gt,ht%2===0,ie)&&Y&&J.y>=26&&ne>=.5&&(ht%2===0&&g(oe,Kt,J.yaw,.05,.05,J.y,J.y+.92)&&d(D,oe,J.y+.45,Kt,J.yaw,.036,.9,.036),ht>0)){let be=G[ht-1],we=Math.max(.7,Math.hypot((J.px-be.px)*J.nx+(J.pz-be.pz)*J.nz,.01)),Be=Math.hypot(we,gt),He=Math.atan2(gt,we),Qe=oe+J.nx*(we/2),An=Kt+J.nz*(we/2);g(Qe,An,J.yaw,.05,we/2-.05,J.y-gt+.78,J.y+.95)&&d(C,Qe,J.y-gt/2+.88,An,J.yaw,.042,.042,Be+.06,He)}}}for(let ht of ct){if(ht.rows.length<2)continue;let J=ht.rows[0],gt=ht.rows[ht.rows.length-1],Z=J.r,ot=gt.r,Ft=Z.px+Z.ax*(ht.tMid-Z.mid),Yt=Z.pz+Z.az*(ht.tMid-Z.mid),ne=ot.px+ot.ax*(ht.tMid-ot.mid),oe=ot.pz+ot.az*(ht.tMid-ot.mid);if(ht.gap<=5.8){let Kt=Math.min(ht.gap-.85,2.8);if(Kt>=1.2){let ie=ne-ot.nx*.25,ge=oe-ot.nz*.25;g(ie,ge,ot.yaw,Kt/2+.25,.7,ot.y-.1,ot.y+2.5)&&(d(tt,ie,ot.y+1,ge,ot.yaw,Kt,2,1),d(y,ie,ot.y+2.15,ge,ot.yaw,Kt+.5,.28,1.15),d(U,ie+ot.nx*.62,ot.y+2.15,ge+ot.nz*.62,ot.yaw,.52,.15,.06));for(let be of[-1,1])for(let we of ht.rows){let Be=we.r.px+we.r.ax*(ht.tMid+be*(Kt/2+.15)-we.r.mid),He=we.r.pz+we.r.az*(ht.tMid+be*(Kt/2+.15)-we.r.mid);g(Be,He,we.r.yaw,.08,.42,we.y,we.y+.95)&&d(D,Be,we.y+.42,He,we.r.yaw,.04,.84,.04)}}}else{let Kt=Math.min(ht.gap-1,8.2),ie=(Ft+ne)/2,ge=(Yt+oe)/2,be=Math.max(1.8,Math.hypot(ne-Ft,oe-Yt)+.5),we=Math.max(2.2,ot.y-Z.y+2);for(;Kt>=3&&S(ie,ge,ot.yaw,Kt/2+.15,be/2+.125,Z.y,Z.y+we+.28)!==Z.y;)Kt-=.5;Kt>=3&&g(ie,ge,ot.yaw,Kt/2,be/2,Z.y-.1,Z.y+we+.4)&&(d(F,ie,Z.y+we/2,ge,ot.yaw,Kt,we,be),d(y,ie,Z.y+we+.14,ge,ot.yaw,Kt+.3,.28,be+.25),d(re,ie+ot.nx*(be/2+.02),Z.y+we*.58,ge+ot.nz*(be/2+.02),ot.yaw,Kt*.72,.22,.05))}}if(Nt.y>5&&Nt.width>9){let ht=ut.px-ut.nx*1.35,J=ut.pz-ut.nz*1.35;g(ht,J,ut.yaw,1.5,.75,ut.y-.2,ut.y+2.6)&&(d(tt,ht,ut.y+1.05,J,ut.yaw,2.4,2.1,1.1),d(H,ht,ut.y+2.22,J,ut.yaw,2.9,.32,1.3),d(U,ut.px-ut.nx*.66,ut.y+2.22,ut.pz-ut.nz*.66,ut.yaw,.52,.14,.06))}if($t&&ut.y>=Xt&&_e(N)){let ht=Tt(ut,lt,lt),[J,gt]=Ot.plan&&Ot.plan.center||[0,0],Z=le.openDeg||0,ot=Math.abs(Math.atan2(ht.x-J,-(ht.z-gt)))*180/Math.PI;if(Z>0&&ot<Z)continue;let{depth:Ft,outerY:Yt,innerY:ne}=le,oe=Math.atan2(Yt-ne,Ft),Kt=Math.hypot(Ft,Yt-ne),ie=(Yt+ne)/2,ge=Ft/2-Se,be=Ft-Se;if(q>15||Jt%2===0){let Be=ut.px-ut.nx*Se,He=ut.pz-ut.nz*Se;g(Be,He,ut.yaw,.7,.8,0,Yt)&&(d(bt,Be,Yt/2,He,ut.yaw,1.15,Yt,1.35),d(dt,ut.px+ut.nx*ge,ie+.35,ut.pz+ut.nz*ge,ut.yaw,.55,.75,Kt,oe))}let we=q+2.6;d(et,ht.x+ut.nx*ge,ie,ht.z+ut.nz*ge,ut.yaw,we,1,Kt,oe),d(st,ht.x+ut.nx*be,ne-.35,ht.z+ut.nz*be,ut.yaw,we,.9,.45),Jt++}}let W=R=>R.i>0?0:R.part.wallBot;if(!de)for(let R of r.links)R.dist<.76||(R.prev||$(R,R.x,R.z,R.dist-.36,R.y,R.grounded,1.5,W(R.a),W(R.b)),R.next||Bt(R,R.x,R.z,R.dist-.5,R.y,1.5));if(!$t&&isFinite(f)&&f>=3&&f<=7){let R=Zb(i),N=t&&t.stage,G=N&&n?n(N.setback)-.6:1e9,mt=N&&n?n(N.setback+N.d)+.6:-1e9,nt=N?N.w/2+.6:0,lt=(wt,Nt,ut,q)=>{for(let vt=0;vt<Me.length;vt++){let ct=Me[vt];if(ct.nx*ut+ct.nz*q<.7)continue;let Gt=wt-ct.x,ht=Nt-ct.z,J=Math.abs(Gt*ct.nx+ht*ct.nz),gt=Math.abs(Gt*-ct.nz+ht*ct.nx);if(J<1.25&&gt<ct.hw+.3)return!0}return!1};for(let wt=0;wt<R.length;wt++){let Nt=R[wt],ut=R[(wt+1)%R.length],q=ut[0]-Nt[0],vt=ut[1]-Nt[1],ct=Math.hypot(q,vt);if(ct<.5)continue;let Gt=q/ct,J=-(vt/ct),gt=Gt,Z=(Nt[0]+ut[0])/2,ot=(Nt[1]+ut[1])/2;J*-Z+gt*-ot<0&&(J=-J,gt=-gt);let Ft=Math.atan2(J,gt),Yt=Math.max(1,Math.round(ct/5)),ne=ct/Yt;for(let oe=0;oe<Yt;oe++){let Kt=(oe+.5)/Yt,ie=Nt[0]+q*Kt-J*.32,ge=Nt[1]+vt*Kt-gt*.32;if(Math.abs(ie)<nt&&ge>G&&ge<mt||lt(ie,ge,J,gt)||!g(ie,ge,Ft,ne/2-.04,.24,.1,f+1))continue;let be=f+.44;if(d(x,ie,be/2,ge,Ft,ne+.25,be,.28),d(y,ie,f+.29,ge,Ft,ne+.25,.32,.34),ee(ie,ge,Ft,Math.cos(Ft),-Math.sin(Ft),ne+.2,f+.45),Math.abs(J)>.3&&Math.abs(gt)>.3){let Be=ie-J*1.4,He=ge-gt*1.4;g(Be,He,Ft,ne/2,1.1,f-.6,f+.4)&&d(z,Be,f-.35,He,Ft,ne+1.2,.8,2.4)}}}}if(Dt){let R=St,N=Ot.walls,G=3,mt=R.chamfer||0,nt=Math.floor((N.x-R.w/2+mt)/G),lt=Math.floor((N.z-R.d/2+mt)/G),wt=f-.02;for(let Nt of[-1,1])for(let ut of[-1,1])for(let q=0;q<nt;q++)for(let vt=0;vt<lt;vt++){let ct=N.x-(q+.5)*G,Gt=N.z-(vt+.5)*G;ct-G/2+Gt-G/2<Dt+.6||g(Nt*ct,ut*Gt,0,G/2-.02,G/2-.02,wt-.7,wt+.2)&&d(z,Nt*ct,wt-.4,ut*Gt,0,G,.8,G)}}let Lt=!1;if(s>1.2&&h>12&&m){let R=[..._].sort((ot,Ft)=>ot-Ft),N=[...v].sort((ot,Ft)=>ot-Ft),G=[],mt=[];for(let ot=1;ot<R.length;ot++)R[ot]-R[ot-1]>=1.4&&G.push((R[ot]+R[ot-1])/2);for(let ot=1;ot<N.length;ot++)N[ot]-N[ot-1]>=2.2&&mt.push((N[ot]+N[ot-1])/2);let nt=(ot,Ft)=>ot.length?ot.reduce((Yt,ne)=>Math.abs(Yt-Ft)<Math.abs(ne-Ft)?Yt:ne):Ft,lt=(i.floor&&i.floor.d||160)/2,wt=nt(G,-20),Nt=nt(G,20),ut=nt(mt,u+(p-u)*.48),q=Math.min(p+3,lt-3.5),vt=[[wt,ut],[Nt,ut],[wt,q],[Nt,q]];for(let[ot,Ft]of vt)if(g(ot,Ft,0,.55,.55,-.5,5)){for(let Yt of[-.36,.36])for(let ne of[-.36,.36])d(it,ot+Yt,7.25,Ft+ne,0,.12,14.5,.12);for(let Yt of[4.5,9,13.8])d(it,ot,Yt,Ft,0,.92,.11,.92);for(let Yt=0;Yt<6;Yt++)d(Rt,ot,11.2+Yt*.46,Ft+.46,0,1,.38,.62,.18+Yt*.03);d(j,ot,14.75,Ft,0,.18,.18,.18)}let ct=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Gt=ct?ct.at[0]:0,ht=ct?n(ct.at[1]):Math.min(p+4.5,lt-3.5),J=ct?ct.w-.6:9,gt=ct?ct.d-.4:5,Z=ct&&ct.h||3;g(Gt,ht,0,J/2+.2,gt/2+.2,-.5,Z+1)&&(Lt=!!ct,d(Vt,Gt,Z/2,ht,0,J,Z,gt),d(Vt,Gt,Z+.15,ht,0,J+.6,.24,gt+.4),d(re,Gt,Math.min(1.35,Z*.55),ht-(ct?gt/2-.1:1.6),0,Math.min(5.5,J*.72),.18,.35))}let B=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(B&&n&&!Lt){let[R,N]=[B.at[0],n(B.at[1])],{w:G,d:mt}=B;if(g(R,N,0,G/2,mt/2,-.5,1.4)){d(Vt,R,.08,N,0,G,.16,mt),d(Vt,R,.56,N-mt/2+.45,0,G*.86,.8,.7);for(let nt of[-1,1])d(Vt,R+nt*G*.36,.7,N+mt/2-.35,0,G*.2,1.08,.55);for(let nt of[-.28,0,.28])d(Vt,R+nt*G,1.12,N-mt/2+.4,0,.72,.34,.05),d(re,R+nt*G,1.12,N-mt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let R=t.stage,N=Array.isArray(t.screens)?t.screens:[],G=16;for(let vt of N)Math.abs(vt.at[0])-vt.w/2<R.w/2+2&&(G=Math.max(G,vt.at[1]+vt.h/2+1));$t||(G=Math.min(G,Ut(0,n(R.setback+R.d))-2.2));let mt=n(R.setback+3),nt=n(R.setback+R.d-1.5),lt=(mt+nt)/2,wt=Math.max(2,Math.abs(nt-mt));d(kt,0,G+.3,nt,0,R.w+2,.45,.45);for(let vt of[-1,1]){let ct=vt*(R.w*.38);if(d(kt,ct,G+.3,lt,0,.42,.42,wt),!$t){let Gt=Math.max(.5,Ut(ct,nt)-(G+.5));d(kt,ct,G+.5+Gt/2,nt,0,.09,Gt,.09)}}let Nt=Math.min(R.w*.44,(i.floor&&i.floor.w||54)*.36),ut=nt-.3,q=Math.min(G-.5,14.5*Math.max(1,s*.85));for(let vt of[-1,1]){let ct=vt*Nt;if(!g(ct,ut,0,.85,.85,q-5.2,q+1))continue;d(kt,ct,q,ut,0,1.35,.22,.95);let Gt=Math.max(.3,G-q);d(kt,ct,q+Gt/2,ut,0,.1,Gt,.1);for(let ht=0;ht<8;ht++)d(Rt,ct,q-.45-ht*.42,ut+Math.pow(ht,1.4)*.03,0,1.25,.34,.72,.08+ht*.055)}}return{parapets:x,fascia:y,glassPanels:L,rails:C,posts:D,underWalls:F,pilasters:k,sideCaps:I,concourses:z,rearWalls:V,stairs:K,strips:yt,vomTunnels:tt,vomHeaders:H,vomSigns:U,cols:bt,trusses:dt,canopies:et,canopyLips:st,darkMetal:it,spkBoxes:Rt,beacons:j,fohParts:Vt,fohGlow:re,stageRig:kt}}var Ch=4;function gm({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=Jb({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new ke(1,1,1),h=new Ne(1,1,2,2);h.rotateX(Math.PI/2);{let w=h.attributes.position,d=new Float32Array(w.count*3);for(let x=0;x<w.count;x++){let y=w.getZ(x)+.5,L=Math.abs(w.getX(x))>.25?.9:1,C=(.68+.42*y)*L;d[x*3]=d[x*3+1]=d[x*3+2]=C}h.setAttribute("color",new Nn(d,3))}let f=new ke(1,1,1),u=f.attributes.position,p=new Float32Array(u.count*3);for(let w=0;w<u.count;w++){let d=u.getY(w)>0?1.12:.42;p[w*3]=p[w*3+1]=p[w*3+2]=d}f.setAttribute("color",new Nn(p,3));let m=new gn({vertexColors:!0}),_=[Hf(f,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Hf(f,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],Ch),Hf(c,new Je({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Va(c,new Je({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,Ch),Va(c,new Je({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let w of _)w&&i.add(w);let v=new Je({color:"#247a58",toneMapped:!1}),g=Va(c,v,l.vomSigns);g&&i.add(g);let S=new Je({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),M=Va(c,S,l.strips,Ch);M&&i.add(M),o||(o=new Mn,i.add(o));let b=[[c,new gn({color:"#5a606c"}),l.trusses],[h,new gn({color:"#505766",vertexColors:!0,side:zn}),l.canopies],[c,new gn({color:"#3a3f4a"}),l.canopyLips]];for(let[w,d,x]of b){let y=Va(w,d,x,Ch);y&&o.add(y)}return t.id==="taipei-dome"&&t.frames&&pm({scene:i,venue:t}),{ceilingGroup:o,stripsMat:M?S:null,exitMat:g?v:null}}var Wf=1024,Xf=1024,jb={half:84.39/2,r:36.5,lane:1.22},Qb={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},t2={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},e2={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},n2={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Wa=27.43,Vf=1.4;function vm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new jr;l.forEach(([M,b],w)=>w?c.lineTo(M,-b):c.moveTo(M,-b));let h=new pa(c),f=h.attributes.position,u=h.attributes.uv,p=-r,m=r,_=-o,v=o;for(let M=0;M<f.count;M++)p=Math.min(p,f.getX(M)),m=Math.max(m,f.getX(M)),_=Math.min(_,f.getY(M)),v=Math.max(v,f.getY(M));for(let M=0;M<f.count;M++)u.setXY(M,(f.getX(M)-p)/(m-p),(f.getY(M)-_)/(v-_));let g=new In({color:"#c4c8d0",map:i2({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:p,x1:m,y0:_,y1:v}),roughness:.88,metalness:.04}),S=new ae(h,g);return S.rotation.x=-Math.PI/2,S.raycast=()=>{},{mesh:S}}function i2({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=Wf,c.height=Xf;let h=c.getContext("2d"),f=Wf/(o-r),u=Xf/(l-a),p=I=>(I-r)*f,m=I=>(I+l)*u,_=-a,v=(I,z,V,K,yt)=>{h.fillStyle=I,h.fillRect(p(z),m(V),(K-z)*f,(yt-V)*u)},g=(I,z,V,K,yt)=>{let tt=Math.max(1,Math.round(yt*f));h.fillStyle=I,h.fillRect(Math.round(p(z)-tt/2),m(V),tt,(K-V)*u)},S=(I,z,V,K,yt)=>{let tt=Math.max(1,Math.round(yt*u));h.fillStyle=I,h.fillRect(p(V),Math.round(m(z)-tt/2),(K-V)*f,tt)},M=I=>{h.save(),h.setTransform(f,0,0,u,p(0),m(0)),I(),h.restore()},b=(I,z)=>M(()=>{h.beginPath(),s.forEach(([V,K],yt)=>yt?h.lineTo(V,K):h.moveTo(V,K)),h.closePath(),h.lineJoin="round",h.strokeStyle=I,h.lineWidth=z*2,h.stroke()}),w={g:h,x0:r,x1:o,zMin:-l,zMax:_,rect:v,vLine:g,hLine:S,inMetres:M,strokePoly:b},d=i.floor.d/2,x=e&&e.stage,y=x&&n?n(x.setback+x.d):-d,L=x?x.w:24,C=(t||[]).filter(I=>I.kind==="floor"),D=null;if(C.length){D={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let I of C)D.x0=Math.min(D.x0,I.x),D.x1=Math.max(D.x1,I.x),D.z0=Math.min(D.z0,I.z),D.z1=Math.max(D.z1,I.z)}let F=s2(i);if(F==="hall"?a2(w):(F==="track"?l2(w,{...t2,...Qb[i.id]}):h2(w,e2[i.id]??d*.78,n2[i.id]),D&&xm(w,"#3e414a",D.x0-Vf,y,D.x1+Vf,Math.min(_,D.z1+Vf),!0)),o2(h),D){let I=Math.max(y+1.2,D.z0-.5);v("#262932",-L/2,y,L/2,I),S("#5a606e",I,-L/2,L/2,.12);let{x:z,w:V}=r2(C),K=y+1,yt=Math.min(_,D.z1+3);v("#282b33",z-V/2,K,z+V/2,yt);for(let tt of[-1,1])g("#6e6a56",z+tt*(V/2-.06),K,yt,.1)}let k=new dn(c);return k.colorSpace=$e,k.anisotropy=4,k}function s2(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function r2(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function Yf(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function o2(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(Yf(t,1)*Wf),Math.floor(Yf(t,2)*Xf),1+(t%3===0),1)}function xm({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let h="rgba(12,14,20,.34)",f="rgba(12,14,20,.55)";i(n,s,r,o,a);let u=Math.ceil((o-s)/2),p=Math.ceil((a-r)/2);for(let m=0;m<u;m++)for(let _=0;_<p;_++){let v=Yf(m+1,_+1)-.5,g=s+m*2,S=r+_*2;i(v>0?`rgba(255,255,255,${(v*.07).toFixed(3)})`:`rgba(0,0,0,${(-v*.2).toFixed(3)})`,g,S,Math.min(o,g+2),Math.min(a,S+2))}for(let m=1;m<u;m++)t(m%4?h:f,s+m*2,r,a,.05);for(let m=1;m<p;m++)e(m%4?h:f,r+m*2,s,o,.05);if(l){for(let m of[s,o])t("#2c2f37",m,r,a,.3);e("#2c2f37",a,s,o,.3)}}function a2(i){xm(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function l2({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:h,outer:f,turf:u}){let{half:p,r:m,lane:_}=jb,v=g=>{i.beginPath(),i.moveTo(-g,-p),i.arc(0,-p,g,Math.PI,Math.PI*2),i.lineTo(g,p),i.arc(0,p,g,0,Math.PI),i.closePath()};r(f,t,n,e,s),o(()=>{v(m+a*_),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let M=0;M<=a;M++)v(m+M*_),i.stroke();v(m-.3),i.clip();let g=26,S=(p+m)*2/g;for(let M=0;M<g;M++)i.fillStyle=u[M%2?0:1],i.fillRect(-m,-p-m+M*S,m*2,S+.1);l&&(i.beginPath(),i.rect(-m,-p-m,m*2,(p+m)*2),c2(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function c2(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function h2({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let f=6;for(let u=n,p=0;u<s;u+=f,p++)p%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+f));o(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Wa*u,l-Wa*u),i.lineTo(0,l-Wa*u*2),i.lineTo(-Wa*u,l-Wa*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),a("#322f2c",4.7),a(h,4.5)}var qf=192,go=72,u2=.69,_m=6.5,ym="system-ui, -apple-system, sans-serif";function f2(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,h,f){let u=Math.cos(a),p=Math.sin(a),m=Math.hypot(l,c)+.35;for(let _=Math.floor((r-m)/2);_<=Math.floor((r+m)/2);_++)for(let v=Math.floor((o-m)/2);v<=Math.floor((o+m)/2);v++)for(let g of e.get(n(_,v))||[]){if(g.y+2.1<=h||g.y>=f)continue;let S=g.x-r,M=g.z-o;if(Math.abs(S*u-M*p)<l+.23&&Math.abs(S*p+M*u)<c+.22)return!1}return!0}}function d2(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,h=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*h,a.pz=c+a.az*h}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function p2({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,f=i.pz+i.az*c+i.nz*.5,u=a/2-.02;if(!(i.y<=_m&&s(h,f,i.yaw,u,.2,.2,i.y-.1))&&!s(h,f,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function m2({seats:i,behind:t,big:e,openRoof:n}){let s=d2(i),r=f2(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:h}=l,{block:f,y:u,yaw:p,width:m}=h;if(t.has(f)||c<4||!(m>=2.2)||!(u>=.45))continue;let _=`${f}|${h.level}`,v=a.get(_);if(v&&v.width>=m)continue;let g=u<=_m,S=u+(g?.29:.12),M=Math.min(Math.max(1.15,m*.16),2.2*o),b=Math.min(g?.3:.62,.44*o);if(!p2(l,M,r))continue;let w=u2;for(let{rb:y,t0:L,t1:C}of s){let D=y.nx*h.nx+y.nz*h.nz;if(D<.96)continue;let F=(L+C)/2-y.mid,k=y.px+y.ax*F-y.nx*.675-h.px,I=y.pz+y.az*F-y.nz*.675-h.pz,z=(k*y.nx+I*y.nz)/D+Math.sqrt(Math.max(0,1-D*D))/D*M/2;if(z+.02<=w||z>1.2||Math.abs(k*y.ax+I*y.az)>(C-L+1.02+M)/2)continue;let V=y.y+1.4,K=n?Math.min(4.5,y.y+1.2):Math.min(6,y.y+2.4);if(V<=S-b/2||V-K>=S+b/2)continue;let yt=C-L+1.02,tt=Math.max(1,Math.round(yt/7.5)),H=yt/tt;for(let U=0;U<tt;U++){let bt=(U+.5)*H-yt/2;if(Math.abs(bt+k*y.ax+I*y.az)>=(H+M)/2)continue;let dt=h.px+k+y.ax*bt-y.nx*.175,et=h.pz+I+y.az*bt-y.nz*.175;if(r(dt,et,y.yaw,H/2-.04,.25,V-K,V+.2)){w=z+.02;break}}}let d=h.px+h.nx*w,x=h.pz+h.nz*w;r(d,x,p,M/2,.02,S-b/2,S+b/2)&&a.set(_,{block:f,yaw:p,width:m,x:d,y:S,z:x,w:M,h:b})}return[...a.values()]}function g2(i,t,e,n){let s=document.createElement("canvas");s.width=e*qf,s.height=n*go;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},h)=>{let f=go*l/c;r.setTransform(qf/f,0,0,1,h%e*qf,Math.floor(h/e)*go),r.fillStyle="#171b24",r.fillRect(0,0,f,go),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,f-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,f-5,go-5);let u=String(t&&t[a]||a),p=f-24,m=46;r.font=`700 ${m}px ${ym}`;let _=r.measureText(u).width;_>p&&(m=Math.floor(m*p/_),r.font=`700 ${m}px ${ym}`),r.fillStyle="#eef2f8",r.fillText(u,f/2,go/2+3)});let o=new dn(s);return o.colorSpace=$e,o.anisotropy=4,o}function Mm({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=m2({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),h=new Float32Array(a*3),f=new Float32Array(a),u=new Float32Array(a*2),p=new Float32Array(a*2);o.forEach((S,M)=>{h.set([S.x,S.y,S.z],M*3),f[M]=S.yaw,u.set([S.w,S.h],M*2),p.set([M%l,Math.floor(M/l)],M*2)});let m=new Ne(1,1),_=new Di;_.index=m.index,_.setAttribute("position",m.getAttribute("position")),_.setAttribute("uv",m.getAttribute("uv")),_.setAttribute("aPos",new Ze(h,3)),_.setAttribute("aYaw",new Ze(f,1)),_.setAttribute("aSize",new Ze(u,2)),_.setAttribute("aCell",new Ze(p,2)),_.instanceCount=a;let v=new Ae({uniforms:{uMap:{value:g2(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:zn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      attribute vec3 aPos;
      attribute float aYaw;
      attribute vec2 aSize;
      attribute vec2 aCell;
      uniform vec2 uGrid;
      varying vec2 vUv;
      void main() {
        vUv = vec2((aCell.x + uv.x) / uGrid.x, 1.0 - (aCell.y + (1.0 - uv.y)) / uGrid.y);
        vec2 local = position.xy * aSize;
        float c = cos(aYaw), s = sin(aYaw);
        vec3 world = aPos + vec3(c * local.x, local.y, -s * local.x);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uHouse;
      varying vec2 vUv;
      void main() {
        gl_FragColor = vec4(texture2D(uMap, vUv).rgb, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= mix(0.20, 1.0, uHouse);
      }`}),g=new ae(_,v);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var Zf=()=>{},Sm=4,vo=.25,v2=new X(0,1,0),x2=new X(0,0,1);function wm({scene:i,venue:t,roofY:e=(a,l)=>fo(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(y2(n,s)),{lightsMat:null};let c=a.walls.x,h=a.walls.z,f=a.plan||{shape:"rect"},u=a.structure||{type:"none"},p=a.finish||{},m={wx:c,wz:h,roof:l,plan:f,struct:u,finish:p,big:n,center:f.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},_=_2(m,o());_.raycast=Zf,i.add(_);let v=[],g=[];u.type==="trusses"?(m.profile==="flat"?C2:E2)(m,v,g):u.type==="trigrid"?R2(m,v,g):u.type==="crossed"?P2(m,v,g):u.type==="rings"?D2(m,v,g):(xo(m,g,12,f.r*.35),xo(m,g,18,f.r*.68));let S=g.length?new Je({color:"#fff4e0",transparent:!0,opacity:.92}):null,M=[b2(m),bm(A2(),new gn({color:u.color||"#626873"}),v),bm(new ln(.5,.5,1,12),S,g)];for(let b of M)b&&(b.raycast=Zf,b.layers.set(Sm),r.add(b));return{lightsMat:S}}function y2(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new un;s.setAttribute("position",new We(e,3));let r=new cr(s,new $r({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=Zf,r.layers.set(Sm),r}function _2({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:h},f){let u=e.shape==="circle",p=e.r,m;u?m=Math.max(h(o,a),h(o+p,a),h(o,a+p))+1.5:(m=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),f.repeat.set(u?Math.max(12,Math.round(2*Math.PI*p/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let _=new ae(u?new ln(p,p,m,64,1,!0):new ke(i*2,m,t*2),new In({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:f,roughness:.9,metalness:.05,side:$n}));return _.position.set(u?o:0,m/2-.05,u?a:0),_}var M2={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function b2({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let _=M2[s.roof]||"#646874",v=n.type==="rings",g=new gn({color:_,vertexColors:!0,side:v?Xe:zn}),S=S2(o,e.r+.5,c,v?(M,b,w)=>L2({plan:e,center:o,yAt:c},M,b,w):null);if(s.roof==="membrane"){let{pitch:M,offset:b}=Tm(e,n),w=S.attributes.position,d=[];for(let x=0;x<w.count;x++){let y=w.getX(x)-o[0],L=w.getZ(x)-o[1];d.push((y+L)*Math.SQRT1_2/M-b,(L-y)*Math.SQRT1_2/M-b)}S.setAttribute("uv",new We(d,2)),g.map=w2()}return new ae(S,g)}let h=a==="flat",f=h?2:28,u=new Ne(i*2,t*2,f,f);if(u.rotateX(Math.PI/2),h){let _=new ae(u,new gn({color:"#42464e",side:zn}));return _.position.y=r.y0+(n.side==="above"?l:0)+.15,_}let p=u.attributes.position;for(let _=0;_<p.count;_++)p.setY(_,c(p.getX(_),p.getZ(_))+vo);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new ae(u,new gn({color:"#42464e",side:zn}));let m=T2();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new ae(u,new gn({color:"#c4b4a0",map:m,side:zn}))}function S2([i,t],e,n,s){let a=[],l=[],c=[],h=(p,m,_)=>{a.push(p,n(p,m)+vo,m);let v=1.05-.33*(_/10);l.push(v,v,v)};h(i,t,0);for(let p=1;p<=10;p++)for(let m=0;m<48;m++){let _=m/48*Math.PI*2,v=e*p/10;h(i+Math.cos(_)*v,t+Math.sin(_)*v,p)}let f=(p,m)=>p?1+(p-1)*48+m%48:0;for(let p=0;p<10;p++)for(let m=0;m<48;m++){let _=f(p,m),v=f(p+1,m),g=f(p+1,m+1),S=f(p,m+1);c.push(_,v,g),p&&c.push(_,g,S)}s&&s(a,l,c);let u=new un;return u.setAttribute("position",new We(a,3)),u.setAttribute("color",new We(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function w2(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),h=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,f=Math.round(255*c*h),u=(r*128+o)*4;n.data[u]=f,n.data[u+1]=f,n.data[u+2]=Math.round(f*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new dn(t);return s.wrapS=s.wrapT=Ri,s.colorSpace=$e,s.anisotropy=4,s}function T2(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new dn(i);return s.wrapS=s.wrapT=Ri,s.colorSpace=$e,s.anisotropy=4,s}function A2(){let i=new ke(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function bm(i,t,e){if(!e.length)return null;let n=new fn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function di(i,t,e,n,s){let r=new X(...t),o=new X(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new Pe().compose(r.add(o).multiplyScalar(.5),new Tn().setFromUnitVectors(x2,a),new X(n,s,l))))}function Kf(i,t,e,n,s,r){let a=new X((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Pe().compose(new X(e,t(e,n)+s,n),new Tn().setFromUnitVectors(v2,a),new X(r,.08,r)))}function xo({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;Kf(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function E2({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let h=0;h<a;h++){let f=-t+3+(t*2-6)*h/(a-1),u=(p,m)=>{let _=-c+c*2*p/l;return[_,s(_,f)+m,f]};for(let p=0;p<=l&&(di(r,u(p,-.25),u(p,.9),.2,.2),p!==l);p++)di(r,u(p,-.25),u(p+1,-.25),.34,.16),di(r,u(p,.9),u(p+1,.9),.3,.16);if(h%3===1)for(let p=-2;p<=2;p++)Kf(o,s,p/2*i*.74,f,-.32,.9*n)}}function C2({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,h=8,f=i-.5,u=.24,p=e.y0+u/2,m=e.y0+s;for(let _=0;_<c;_++){let v=-t+6+(t*2-12)*_/(c-1),g=(S,M)=>[-f+f*2*S/h,M,v];for(let S=0;S<=h&&(di(a,g(S,p),g(S,m),.14,.14),S!==h);S++){di(a,g(S,p),g(S+1,p),u,u),di(a,g(S,m),g(S+1,m),u,u);let M=S%2===0;di(a,g(S,M?p:m),g(S+1,M?m:p),.16,.16)}if(_%2===0)for(let S=0;S<6;S++)Kf(l,o,i*(-.85+.34*S),v,-.04,1.1*r)}}function R2({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,h=i.r-.4,f=.2,u=(p,m)=>{let _=m/c*Math.PI*2,v=h*p/l,g=e+Math.cos(_)*v,S=n+Math.sin(_)*v;return[g,s(g,S)-.35,S]};for(let p=1;p<=l;p++)for(let m=0;m<c;m++){if(di(o,u(p,m),u(p,m+1),f,f),di(o,u(p-1,m),u(p,m),f,f),p===1)continue;let _=(p+m)%2;di(o,u(p-1,m+_),u(p,m+1-_),f*.8,f*.8)}xo({center:[e,n],yAt:s,big:r},a,8,h*1.5/l),xo({center:[e,n],yAt:s,big:r},a,24,h*(l-1.5)/l)}function Tm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function P2({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=Tm(i,t),h=i.r-.4,f=t.thick,u=Math.SQRT1_2;for(let p=0;p<l;p++){let m=(p-(l-1)/2)*c,_=Math.sqrt(h*h-m*m),v=[-_];for(let g=0;g<l;g++){let S=(g-(l-1)/2)*c;Math.abs(S)<_-.5&&v.push(S)}v.push(_);for(let g of[1,-1]){let S=M=>{let b=e+(g>0?m-M:M-m)*u,w=n+(m+M)*u;return[b,s(b,w)+vo-f/2,w]};for(let M=1;M<v.length;M++)di(o,S(v[M-1]),S(v[M]),f,f)}}xo({center:[e,n],yAt:(p,m)=>s(p,m)-f,big:r},a,36,i.r*.94)}var I2=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Am=.21,Xa=48;function L2({plan:i,center:[t,e],yAt:n},s,r,o){let a=u=>n(t+u,e),l=(u,p,m,_,v,g)=>{let S=s.length/3;for(let M=0;M<Xa;M++){let b=M/Xa*Math.PI*2,w=Math.cos(b),d=Math.sin(b);s.push(t+w*u,p,e+d*u,t+w*m,_,e+d*m),r.push(v,v,v,g,g,g)}for(let M=0;M<Xa;M++){let b=S+M*2,w=b+1,d=(M+1)%Xa,x=S+d*2,y=x+1;o.push(b,w,y,b,y,x)}};for(let[u,p]of I2){let m=u*i.r,_=p*i.r,v=a(_)-.45,g=v+(a(m)-a(_))*.45;l(m,g,_,v,2.9*.82,2.9),l(m,a(m)+vo,m,g,2.9*.3,2.9*.55),l(_,v,_,a(_)+vo,2.9*.6,2.9*.35)}let h=Am*i.r,f=a(h)-.45;l(.02,f+1.1,h*.5,f+.8,2.9*.75,2.9*.85),l(h*.5,f+.8,h,f,2.9*.85,2.9),l(h,f,h,a(h)+vo,2.9*.6,2.9*.35)}function D2({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=Xa,l=(h,f,u)=>{let p=f/a*Math.PI*2,m=t+Math.cos(p)*h*i.r,_=e+Math.sin(p)*h*i.r;return[m,n(m,_)+u,_]};for(let[h,f]of[[Am,.24],[.36,.405],[.525,.565]])for(let u=0;u<a;u++)di(r,l(u%2?h:f,u,-.3),l(u%2?f:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let f=0;f<a;f++){let u=(h+f)%2;di(r,l(c[h],f,-.45),l(c[h],f+1,-.45),.4,.4),di(r,l(c[h-1],f+u,-.45),l(c[h],f+1-u,-.45),.36,.36)}xo({center:[t,e],yAt:(h,f)=>n(h,f)-.6,big:s},o,36,i.r*.712)}var Em=.45,N2=.3,U2=6,F2=new Zt("#15171c"),O2=new Zt("#101824"),B2=new Zt("#263850");function z2(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/U2)):1,c=s.w/s.r;for(let h=0;h<l;h++){let f=a*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??N2,single:l===1,yaw:f+Math.PI,x:r+Math.sin(f)*s.r,y:s.y0+s.h/2,z:o+Math.cos(f)*s.r})}}}return n}function k2(i){return new Pe().compose(new X(i.x,i.y,i.z),new Tn().setFromEuler(new Pi(0,i.yaw,0)),new X(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Em))}function Cm({venue:i,ceilingGroup:t}){let e=z2(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(u,p,m)=>{u.applyMatrix4(p);let _=u.attributes.position,v=n.length/3;for(let g=0;g<_.count;g++){let S=m(_.getY(g));n.push(_.getX(g),_.getY(g),_.getZ(g)),s.push(S.r,S.g,S.b)}for(let g of u.index.array)r.push(v+g)},a=new X,l=new Zt;for(let u of e){o(new ke(1,1,1),k2(u),()=>F2),a.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(Em/2+.03);let p=new Pe().makeRotationY(u.yaw).setPosition(u.x+a.x,u.y,u.z+a.z);o(new Ne(u.w,u.h),p,m=>l.lerpColors(O2,B2,(m-u.y)/u.h+.5))}let c=new un;c.setAttribute("position",new We(n,3)),c.setAttribute("color",new We(s,3)),c.setIndex(r);let h=new Je({vertexColors:!0}),f=new ae(c,h);return f.raycast=()=>{},f.layers.set(4),t.add(f),{boardsMat:h}}function G2(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Rm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,h]]of r){let f=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;o.set(a,e.rules.find(u=>(!u.prefix||a.startsWith(u.prefix))&&(!u.a||f>=u.a[0]&&f<=u.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(G2(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/h)}`)*l.colors.length)]}}var H2=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],V2={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Pm=new Zt("#f59e0b"),qs=60,Rh=28,W2=new X(46,52,78),X2=new X(0,4,-6),Ph=()=>{},Ya=new hn;function li(i,t,e,n=1,s=1,r=1,o=0,a=0){return Ya.position.set(i,t,e),Ya.rotation.set(a,o,0),Ya.scale.set(n,s,r),Ya.updateMatrix(),Ya.matrix.clone()}function Zs(i,t,e,n){if(!n.length)return;let s=new fn(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=Ph,i.add(s)}function x3(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:f=!0,canvas:u=null,context:p=null,initialSeat:m=null,initialEye:_=1.55,initialStand:v=!0,initialCompare:g=null,onPick:S,onZoom:M,onContextLost:b=null,onContextRestored:w=null}={}){let d=e.venues&&e.venues[t.id]||{},x=new Set(d.behind||[]),y=a?a.z0:-t.floor.d/2,L=y>-t.floor.d/2+.5,C=E=>y+E,D=((e.venues||{})[t.id]||{}).partition,F=D!=null?C(D):null,k=a?a.z1:t.floor.d/2,I=k-y,z=F!=null||L,V=Math.max(1,t.shell.walls.x/57),K=!z||V>1,yt=K?W2.clone().multiplyScalar(V>1?V*1.1:1):new X(t.shell.walls.x*.9,I*.42,k-I*.05),tt=K?X2.clone().multiplyScalar(V):new X(0,0,y+I*.45),H=o||e.screens||[],U=(E,O=0)=>new X(E[0],E[1]+O,C(E[2])),bt={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&p&&(bt.canvas=u,bt.context=p);let dt=new ph(bt);dt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let et=Math.min(devicePixelRatio||1,h?1.5:2),st=et;dt.setPixelRatio(st),dt.outputColorSpace=$e,dt.toneMapping=wa,dt.toneMappingExposure=1.12,dt.domElement.setAttribute("aria-hidden","true"),dt.domElement.tabIndex=-1,i.prepend(dt.domElement);let it=new ar,Rt=t.shell.roof.open?"#090f1d":"#15161a";it.background=new Zt(Rt),it.fog=new jo(Rt,90*V,220*V);let j=new Bn(50,1,m?.2:1.5,500*V);j.position.copy(yt),j.lookAt(tt);let Vt=new va("#fff3e2","#a89f92",1.6);it.add(Vt);let re=new no("#fff6ea",1.4);re.position.set(-30,60,40),it.add(re);let kt=new no("#7cc8ff",1.2);kt.position.set(0,20,-40),it.add(kt);let Ot=t.floor,{mesh:Wt}=vm({venue:t,seats:n,prod:e,zStage:C});it.add(Wt);let Ut=t.shell.plan||{},[$t,me]=Ut.center||[0,0],fe=Math.max(t.shell.walls.x,(Ut.r||0)+Math.abs($t))+4,Xt=Math.max(t.shell.walls.z,(Ut.r||0)+Math.abs(me))+4,Jt=new ae(new Ne(fe*2,Xt*2),new gn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));Jt.rotation.x=-Math.PI/2,Jt.position.y=-.02,it.add(Jt);let le=t.shell.walls.x,Se=t.shell.walls.z,_e=t.shell.roof,Me=(E,O)=>fo(t,E,O),Y=new Mn;it.add(Y);let de=wm({scene:it,venue:t,roofY:Me,big:V,mobile:h,ceilingGroup:Y,wallPanelTexture:eS}),{boardsMat:ee}=Cm({venue:t,ceilingGroup:Y});{let E=new gn({color:"#121829"}),O=new gn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ft=t.shell.dropWalls;if(ft)for(let at of ft.z){if(F!=null&&at>=F-.5||L&&at<=y+.5)continue;let Ct=Me(0,at),xt=new ae(new ke(le*2,Ct-ft.y,.4),O);xt.position.set(0,(Ct+ft.y)/2,at),it.add(xt)}if(L){let at=_e.open||!!Ot.shape,Ct=at?Math.min(e.stage.header?e.stage.header.y:28,Me(0,y)):Me(0,y),xt=new ae(new Ne(at?Math.min(le*2,e.stage.w):le*2,Ct),new gn({color:"#05070c"}));xt.position.set(0,Ct/2,y),it.add(xt)}if(F!=null){let at=Me(0,F),Ct=new ae(new Ne(le*2,at),E);Ct.rotation.y=Math.PI,Ct.position.set(0,at/2,F),it.add(Ct)}}let he=new hn,Tt=t.id==="taipei-dome"&&t.frames?null:Th(n);{let E=Tt?Tt.treads:hm(n),O=new ke(1,1,1);{let at=O.attributes.position,Ct=new Float32Array(at.count*3);for(let xt=0;xt<at.count;xt++){let Ht=at.getY(xt)>0?at.getZ(xt)>0?1.15:.6:.25;Ct[xt*3]=Ct[xt*3+1]=Ct[xt*3+2]=Ht}O.setAttribute("color",new We(Ct,3))}let ft=new fn(O,new gn({color:"#6b6e76",vertexColors:!0}),E.length);E.forEach((at,Ct)=>{he.position.set(at.x,at.y,at.z),he.rotation.set(0,at.yaw,0),he.scale.set(at.w,at.h,at.d),he.updateMatrix(),ft.setMatrixAt(Ct,he.matrix)}),it.add(ft)}let{stripsMat:pt,exitMat:St}=gm({scene:it,venue:t,prod:e,seats:n,zStage:C,big:V,ceilingGroup:Y,bowl:Tt}),Dt=J2(),P=new gn({color:"#ffffff",vertexColors:!0}),T=[],$=new Array(n.length),Et=new Array(n.length),rt=new Map,Bt=Et,zt="level",Pt=Rm(t,n),It=null;{let E=new Map,O=(at,Ct)=>{let xt=at+(Ct?"|b":""),Ht=E.get(xt);return Ht||(Ht=new Zt(V2[at]||"#556"),Ct&&Ht.multiplyScalar(.45),E.set(xt,Ht)),Ht},ft=Array.from({length:9},()=>[]);for(let at=0;at<n.length;at++){let Ct=n[at];ft[Ct.kind==="floor"?0:1+(Math.floor((Math.atan2(Ct.x,Ct.z)+Math.PI)/(Math.PI*2)*8)&7)].push(at)}for(let at of ft){let Ct=at.length;if(!Ct)continue;let xt=new fn(Dt,P,Ct),Ht=xt.instanceMatrix.array,se=new Uint32Array(Ct);for(let Ie=0;Ie<Ct;Ie++){let Oe=at[Ie],an=n[Oe],Fe=Ie*16,Xn=Math.cos(an.yaw),xn=Math.sin(an.yaw);Ht[Fe]=Xn,Ht[Fe+1]=0,Ht[Fe+2]=-xn,Ht[Fe+3]=0,Ht[Fe+4]=0,Ht[Fe+5]=1,Ht[Fe+6]=0,Ht[Fe+7]=0,Ht[Fe+8]=xn,Ht[Fe+9]=0,Ht[Fe+10]=Xn,Ht[Fe+11]=0,Ht[Fe+12]=an.x,Ht[Fe+13]=an.y,Ht[Fe+14]=an.z,Ht[Fe+15]=1;let Le=O(an.kind==="floor"?"1F":an.level,x.has(an.block));xt.setColorAt(Ie,Le),se[Ie]=Oe,$[Oe]={mesh:xt,localIdx:Ie},rt.set(an,Oe),Et[Oe]=Le}xt.instanceMatrix.needsUpdate=!0,xt.instanceColor&&(xt.instanceColor.needsUpdate=!0),xt.computeBoundingBox(),xt.computeBoundingSphere(),xt.frustumCulled=!0,xt.layers.set(4),xt.userData.globalIndices=se,it.add(xt),T.push(xt)}}let qt=new Mn;qt.visible=!1,it.add(qt);let W=!1;function Lt(){if(W)return;W=!0;let E=new Map;for(let O=0;O<n.length;O++){let ft=n[O],at=E.get(ft.block);at||(at={n:0,x:0,y:0,z:0,floor:ft.kind==="floor"},E.set(ft.block,at)),at.n++,at.x+=ft.x,ft.y>at.y&&(at.y=ft.y),at.z+=ft.z}E.size&&qt.add(Y2(E,t.names))}let B=e.stage,R=new Mn;it.add(R);let N=tS();N.repeat.set(Math.max(4,Math.round(B.w/4)),Math.max(2,Math.round(B.d/4)));let G=new In({color:"#1a2030",map:N,roughness:.16,metalness:.62}),mt=new ae(new ke(B.w,B.h,B.d),G);mt.position.set(0,B.h/2,C(B.setback+B.d/2)),R.add(mt);let nt=z0(),lt=new Ae({uniforms:nt,...fi,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uStageCol, uC2; uniform float uTime, uHit, uRaise, uFireK, uWarmHeat, uHouse, uBlackout, uHdr;
      void main() {
        float x = (vUv.x - 0.5) * 2.0, z = vUv.y;
        // \u4E2D\u592E\u7C60\u5B50\u8207\u4E3B\u87A2\u5E55\u7684\u62C9\u9577\u93E1\u9762\u53CD\u5C04\u5E36\uFF0B\u5169\u5074\u526F\u87A2\u5E55\u5149\u5E36\uFF0B\u7D30\u5FAE\u821E\u53F0\u63A5\u7E2B\u7D0B\u7406
        float center = exp(-x * x * 5.2) * smoothstep(0.0, 0.15, z) * (1.0 - smoothstep(0.55, 1.0, z));
        float wings = (exp(-pow((abs(x) - 0.62) * 3.4, 2.0)) * 0.55) * smoothstep(0.05, 0.25, z) * (1.0 - smoothstep(0.65, 1.0, z));
        float micro = 0.82 + 0.18 * sin(vUv.x * 160.0) * sin(vUv.y * 55.0 + uTime * 0.2);
        vec3 col = mix(uStageCol * 1.2, uC2, wings * 0.5);
        col = mix(col, vec3(1.0, 0.72, 0.34), uWarmHeat * 0.55);
        col = mix(col, vec3(1.0, 0.48, 0.16), uFireK * 0.78);
        float a = (center * 0.52 + wings * 0.34) * micro * (0.35 + uHit * 0.25 + uRaise * 0.18 + uWarmHeat * 0.28 + uFireK * 0.45) * (1.0 - uHouse) * (1.0 - uBlackout * 0.9);
        float gain = mix(min(0.6, a), min(1.25, a * 1.15), uHdr);
        gl_FragColor = vec4(col * gain, min(1.0, gain));
        #include <colorspace_fragment>
      }`}),wt=new ae(new Ne(B.w*.98,B.d*.96),lt);wt.rotation.x=-Math.PI/2,wt.position.set(0,B.h+.016,C(B.setback+B.d/2)),wt.raycast=Ph,R.add(wt);let Nt=new Ne(1,1),ut={value:new Zt("#5fd4ff")};function q(E,O=1,ft=.65){let at=new Ae({uniforms:{...nt,uMap:{value:E},uRimCol:ut,uOp:{value:O},uRim:{value:ft},uStep:{value:[1/(E.image?E.image.width:160),1/(E.image?E.image.height:180)]}},transparent:!0,depthWrite:!1,side:Xe,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 center = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          float sx = length(modelMatrix[0].xyz);
          float sy = length(modelMatrix[1].xyz);
          vec3 toCam = cameraPosition - center;
          vec2 h = normalize(vec2(toCam.z, -toCam.x) + vec2(1e-5, 0.0));
          vec3 right = vec3(h.x, 0.0, h.y);
          vec3 worldPos = center + right * (position.x * sx) + vec3(0.0, position.y * sy, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }`,fragmentShader:`
        uniform sampler2D uMap;
        uniform vec3 uRimCol;
        uniform vec2 uStep;
        uniform float uOp, uRim, uHit, uRaise, uFireK, uHouse;
        varying vec2 vUv;
        void main() {
          vec4 c = texture2D(uMap, vUv);
          if (c.a < 0.03) discard;
          // \u4EE5\u76F8\u9130\u50CF\u7D20\u900F\u660E\u5EA6\u5DEE\u5075\u6E2C\u526A\u5F71\u5916\u8F2A\u5ED3\uFF0C\u758A\u52A0\u7D30\u5FAE\u821E\u53F0\u80CC\u5149\u52FE\u908A\uFF08\u5834\u71C8\u4EAE\u6642\u6DE1\u51FA\uFF09
          float aL = texture2D(uMap, vUv - vec2(uStep.x * 2.0, 0.0)).a;
          float aR = texture2D(uMap, vUv + vec2(uStep.x * 2.0, 0.0)).a;
          float aU = texture2D(uMap, vUv + vec2(0.0, uStep.y * 2.0)).a;
          float edge = clamp(c.a - min(min(aL, aR), aU), 0.0, 1.0) * smoothstep(0.12, 0.65, vUv.y);
          float rimK = uRim * (1.0 - uHouse * 0.65) * (0.55 + uHit * 0.45 + uRaise * 0.25 + uFireK * 0.6);
          vec3 col = c.rgb + uRimCol * edge * rimK;
          gl_FragColor = vec4(col, c.a * uOp);
        }`}),Ct=new ae(Nt,at);return Ct.raycast=Ph,Ct.frustumCulled=!1,Ct}{let E=new In({color:"#10141f",roughness:.65,metalness:.25}),O=new ke(.95,.36,.55),ft=C(B.setback+B.d-.7),at=B.w>45?8:6,Ct=[];for(let Oe=0;Oe<at;Oe++)Ct.push(li(((Oe+.5)/at-.5)*(B.w*.72),B.h+.18,ft,1,1,1,0,.28));Zs(R,O,E,Ct);let xt=e.cage&&e.cage.baseH?e.cage:null,Ht=C(B.setback+Math.min(B.d-2,xt?xt.at[2]-B.setback+xt.d/2+1.4:B.riser?(B.riser.z||0)+B.riser.d+2.2:B.d*.55)),se=xt?Math.max(xt.w*.76,8.6):Math.min(B.w*.36,14),Ie=[["guitar",-se],["drums",-se*.34],["bass",se*.34],["keys",se]];for(let[Oe,an]of Ie){let Fe=q(nS(Oe),.9,.55);Fe.scale.set(Oe==="drums"?2.1:1.4,1.95,1),Fe.position.set(an,B.h+.98,Ht),R.add(Fe)}}let vt=Mm({scene:it,venue:t,seats:n,behind:x,big:V,U:nt});nt.uFog.value=.011,nt.uCen.value=[0,7];let ct=V0(nt),Gt=new ae(new ke(B.w,.12,.05),ct);Gt.position.set(0,B.h-.08,C(B.setback+B.d)+.03),R.add(Gt);let ht={front:C(B.setback+B.d),top:B.h,truss:16,back:k,width:t.floor.w,cage:U(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},J=$0({renderer:dt,scene:it,U:nt,reduce:c,mobile:h,seats:n,stage:ht}),gt=B.riser;if(gt){let E=B.setback+(gt.z||0),O=new ae(new ke(gt.w,gt.h,gt.d),G);O.position.set(0,B.h+gt.h/2,C(E+gt.d/2)),R.add(O);let ft=new ae(new Ne(gt.w,gt.h));J.add(ft,"riser",{w:gt.w,h:gt.h,x:0,y:B.h+gt.h/2}),ft.position.set(0,B.h+gt.h/2,C(E+gt.d)+.03),R.add(ft);for(let at of gt.boxes||[]){let Ct=E+(at.z==null?(gt.d-at.d)/2:at.z)+at.d/2,xt=B.h+gt.h,Ht=new ae(new ke(at.w,at.h,at.d),G);Ht.position.set(at.x,xt+at.h/2,C(Ct)),R.add(Ht);let se=new ae(new Ne(at.w,at.h));J.add(se,"box",{w:at.w,h:at.h,x:at.x,y:xt+at.h/2}),se.position.set(at.x,xt+at.h/2,C(Ct+at.d/2)+.03),R.add(se)}}for(let[E,O,ft,at]of B.hang||[]){let Ct=new ae(new ke(ft,at,1.2),new gn({color:"#07090f"}));Ct.position.set(E,O+at/2,C(B.setback+1)),R.add(Ct)}let Z=e.cage,ot=U(Z.at),Ft=new Mn;Ft.position.copy(ot),R.add(Ft);let Yt=new In({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),ne=new eo("#5fd4ff",16,95*V,1.35);ne.position.set(ot.x,ot.y+3.2,ot.z+5),it.add(ne);let oe=Math.min(34,Math.max(18,I*.42)),Kt={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},ie=new Ae({uniforms:{...nt,...Kt},transparent:!0,depthWrite:!1,blending:pn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec2 vUv;
      uniform vec3 uC1, uC2, uVidCol; uniform float uHit, uRaise, uFireK, uHouse, uVidMix, uVidLuma;
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        float glow = exp(-p.x * p.x * 2.2) * pow(1.0 - p.y, 1.85) * smoothstep(0.0, 0.08, p.y);
        vec3 baseCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.x));
        vec3 col = mix(baseCol, uVidCol, uVidMix * 0.85);
        col = mix(col, vec3(1.0, 0.44, 0.12), uFireK * 0.72);
        float lumaMul = mix(1.0, 0.45 + uVidLuma * 0.95, uVidMix);
        float k = mix((0.28 + uHit * 0.24 + uRaise * 0.18 + uFireK * 0.42) * lumaMul, 0.08, uHouse);
        gl_FragColor = vec4(col, glow * k);
      }`}),ge=new ae(new Ne(B.w*1.45,oe),ie);ge.rotation.x=-Math.PI/2,ge.position.set(0,.025,C(B.setback+B.d)+oe/2-1),it.add(ge);{let E=2*(Z.w+Z.d),O=Z.bars,ft=new ln(Z.bar,Z.bar,Z.h,6),at=[];if(Z.shape==="round")for(let Ct=0;Ct<O;Ct++){let xt=Ct/O*Math.PI*2;at.push(li(Math.cos(xt)*Z.w/2,Z.h/2,Math.sin(xt)*Z.d/2))}else for(let Ct=0;Ct<O;Ct++){let xt=Ct/O*E,Ht,se;xt<Z.w?(Ht=-Z.w/2+xt,se=-Z.d/2):(xt-=Z.w)<Z.d?(Ht=Z.w/2,se=-Z.d/2+xt):(xt-=Z.d)<Z.w?(Ht=Z.w/2-xt,se=Z.d/2):(xt-=Z.w,Ht=-Z.w/2,se=Z.d/2-xt),at.push(li(Ht,Z.h/2,se))}if(Zs(Ft,ft,Yt,at),Z.shape==="round"){if(Z.baseH){let Ht=new Ae({uniforms:{...nt},side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              vec3 showCol = mix(uC1, uC2, 0.5 + 0.5 * sin(vUv.x * 12.566 + uTime * 0.8));
              showCol = mix(showCol, vec3(1.0, 0.55, 0.25), uFireK * 0.55);
              // \u5E95\u5EA7\u767C\u767D\u4EAE\u5149\u5E36\uFF08\u6771\u4EAC\u5DE8\u86CB\u5EE3\u89D2\u7167\u88E1\u821E\u53F0\u4E2D\u592E\u6700\u6436\u773C\u7684\u767D\u8272\u5713\u5F27\uFF09
              float band = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
              // \u4EAE\u5EA6\u58D3\u5728\u5168\u767D\u4EE5\u4E0B\uFF1A\u592A\u4EAE\u6703\u7CCA\u6210\u4E00\u584A\u767D\uFF0C\u770B\u4E0D\u5230\u624B\u71C8\u8272\u6CBF\u8457\u5713\u5F27\u6D41\u52D5\uFF0C\u8F49\u64AD\u93E1\u982D\u4E5F\u6703\u904E\u66DD
              vec3 col = mix(vec3(0.92, 0.96, 1.0), showCol, 0.52) * (0.55 + 0.27 * band + uHit * 0.12 + uRaise * 0.06);
              col = mix(col, vec3(0.18, 0.21, 0.28), uHouse * 0.78);
              gl_FragColor = vec4(col, 1.0);
            }`}),se=new ae(new ln(Z.w/2,Z.w/2,Z.baseH,48,1,!0),Ht);se.position.y=-Z.baseH/2,Ft.add(se);let Ie=new ae(new ln(Z.w/2,Z.w/2,.08,48),G);Ie.position.y=-.04,Ft.add(Ie)}if(Z.ledMesh){let Ht=new Ae({uniforms:{...nt},transparent:!0,depthWrite:!1,side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN; varying vec3 vV;
            uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse;
            void main() {
              float gx = smoothstep(0.76, 0.96, abs(cos(vUv.x * 3.14159 * 72.0)));
              float gy = smoothstep(0.78, 0.96, abs(cos(vUv.y * 3.14159 * 28.0)));
              float grid = max(gx, gy);
              float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.35);
              float topGlow = smoothstep(0.18, 0.88, vUv.y);
              vec3 showCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.y) + 0.15 * sin(vUv.x * 6.283 + uTime * 0.7));
              showCol = mix(showCol, vec3(1.0, 0.45, 0.18), uFireK * 0.65);
              vec3 col = mix(showCol * 0.85, vec3(0.95, 0.97, 1.0), topGlow * 0.35 * (0.4 + uHit * 0.6));
              col = mix(col, vec3(0.22, 0.26, 0.35), uHouse * 0.82);
              // \u4E2D\u592E\u4E0B\u6BB5\uFF08Ado \u7AD9\u7ACB\u8655\uFF09\u964D\u4F4E\u906E\u7F69\u4E0D\u900F\u660E\u5EA6\uFF0C\u78BA\u4FDD\u526A\u5F71\u6E05\u6670\u92B3\u5229\uFF1B\u4E0A\u6BB5\u8207\u5169\u5074\u8F2A\u5ED3\u8F03\u4EAE
              float centerClear = mix(0.24, 1.0, smoothstep(0.05, 0.42, vUv.y));
              float alpha = (grid * 0.38 + rim * 0.34 + topGlow * 0.16) * centerClear * mix(0.92 + uHit * 0.18 + uRaise * 0.12, 0.32, uHouse);
              gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
            }`}),se=new ae(new ln(Z.w/2-.03,Z.w/2-.03,Z.h,48,1,!0),Ht);se.position.y=Z.h/2,se.renderOrder=2,Ft.add(se)}let Ct=Math.max(2,Math.round(Z.h/2.2)+1),xt=Z.ledMesh?Array.from({length:Ct},(Ht,se)=>se===0?.04:se===Ct-1?Z.h:se/(Ct-1)*Z.h):[.04,Z.h];for(let Ht of xt){let se=new ae(new ln(Z.w/2,Z.w/2,Ht===Z.h||Ht<.1?.12:.04,40,1,!0),Yt);se.position.y=Ht,Ft.add(se)}}else{let Ct=[];for(let xt of[.04,Z.h])for(let[Ht,se,Ie,Oe]of[[Z.w,.08,0,-Z.d/2],[Z.w,.08,0,Z.d/2],[.08,Z.d,-Z.w/2,0],[.08,Z.d,Z.w/2,0]])Ct.push(li(Ie,xt,Oe,Ht,.08,se));Zs(Ft,new ke(1,1,1),Yt,Ct)}if(Z.roof==="flat"){let Ct=new ae(Z.shape==="round"?new ln(Z.w/2,Z.w/2,.04,32).toNonIndexed():new Ne(Z.w,Z.d),new Je({color:"#101522",transparent:!0,opacity:.6,side:Xe}));Z.shape!=="round"&&(Ct.rotation.x=-Math.PI/2),Ct.position.y=Z.h,Ft.add(Ct)}var be=$2(),we=K2(),Be=new Li(new _i({map:be,color:"#5fd4ff",transparent:!0,opacity:.55,blending:pn,depthWrite:!1,toneMapped:!1}));Be.scale.set(2.8,3.2,1),Be.position.set(0,1.25,-.05),Ft.add(Be);var He=q(we,1,.85);He.scale.set(1.25,2.1,1),He.position.set(0,1.05,0),He.renderOrder=1,Ft.add(He);var Qe=new Ae({uniforms:{...nt,uCol:{value:new Zt("#7cc8ff")},uI:{value:.22}},...fi,vertexShader:`
        varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vAxis;
        void main() {
          vT = clamp((6.0 - position.y) / 12.0, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalMatrix * normal;
          vV = -mv.xyz;
          vAxis = normalMatrix * vec3(0.0, -1.0, 0.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying float vT; varying vec3 vN; varying vec3 vV; varying vec3 vAxis;
        uniform vec3 uCol; uniform float uI, uHdr;
        ${Fa}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), ndv = max(dot(normalize(vN), V), 0.0);
          float profile = pow(ndv, 1.5) * 0.6 + pow(ndv, 4.4) * 0.9;
          float fall = (1.0 - smoothstep(0.74, 1.0, vT)) * smoothstep(0.0, 0.06, vT) / (1.0 + vT * vT * 2.2);
          float a = uI * 1.35 * profile * fall * hazePhase(c) * axialFade(c);
          float gain = mix(min(0.8, a), min(1.85, a * 1.15), uHdr);
          gl_FragColor = vec4(beamColor(uCol, ndv, uHdr) * gain, min(1.0, gain));
          #include <colorspace_fragment>
        }`}),An=new ae(new ra(Z.w*.75,12,24,1,!0),Qe);An.position.set(0,6,0),Ft.add(An)}let Ue=null,A=[],Q=j2(),At=new Zt("#3a404c"),_t=new Zt("#9aa4b8"),Mt=new Zt("#768096"),Qt=new ur({matcap:Q,color:At}),pe=new ur({matcap:Q,color:_t}),te=new Je({color:"#28324a"}),ce=be,ye=[],Ce=[],Ve=[];for(let E of H){let O=U(E.at),ft=(E.yaw||0)*Math.PI/180,at=Math.sin(ft),Ct=Math.cos(ft);ye.push(li(O.x-at*.25,O.y,O.z-Ct*.25,E.w+.5,E.h+.5,.42,ft));let xt=new ae(new Ne(E.w,E.h),E.feed==="penlight"?new Je({map:q2(E.w/E.h,l),toneMapped:!1}):void 0);E.feed!=="penlight"&&J.add(xt,E.role||(E.feed==="cam"?"side":E.w/E.h<.3?"strip":"wall"),{w:E.w,h:E.h,x:O.x,y:O.y}),xt.position.copy(O),xt.rotation.y=ft,it.add(xt),E.feed==="penlight"&&!Ue&&(Ue={sc:E,mesh:xt,pos:O,art:xt.material});let Ht=O.y+E.h/2+.38;Ce.push(li(O.x-at*.22,Ht,O.z-Ct*.22,E.w+.6,.32,.52,ft));let se=Math.max(.55,E.w*.34);for(let Ie of[-1,1]){let Oe=O.x+Ct*(Ie*se)-at*.24,an=O.z-at*(Ie*se)-Ct*.24;if(_e.open){let Fe=O.y+E.h/2;if(Fe>.4){let Xn=O.x+Ct*(Ie*se)-at*.56,xn=O.z-at*(Ie*se)-Ct*.56;Ce.push(li(Xn,Fe/2,xn,.36,Fe,.36,ft))}}else{let Xn=Me(Oe,an)-Ht;Xn>.4&&Ve.push(li(Oe,Ht+Xn/2,an,1,Xn,1))}}if(E.w>=3&&E.h>=2.5){let Ie=new Je({map:ce,color:"#3898e8",transparent:!0,opacity:.06,blending:pn,depthWrite:!1,side:Xe,toneMapped:!1}),Oe=new ae(new Ne(E.w*1.48,E.h*1.42),Ie);Oe.position.set(O.x-at*.52,O.y,O.z-Ct*.52),Oe.rotation.y=ft,Oe.layers.set(2),it.add(Oe),A.push({mat:Ie,isMain:E.feed==="penlight"})}}Zs(it,new ke(1,1,1),Qt,ye);let xe=(E,O,ft,at,Ct)=>n.some(xt=>xt.kind!=="floor"&&xt.y<Ct&&xt.x>E-.4&&xt.x<O+.4&&xt.z>ft-.4&&xt.z<at+.4),Te=C(B.setback+B.d),En=[2.5,5.5,8.5],je=Te-1.2,tn=[-1,1].map(E=>{let O=E*(B.w/2+1.2);return xe(O-.5,O+.5,je-.5,je+.5,B.h+10)?E*(B.w/2-.8):O});for(let E of tn){let O=Math.abs(E)>B.w/2?0:B.h,ft=B.h+9.1;for(let at of[-.28,.28])Ce.push(li(E,(O+ft)/2,je+at,.07,ft-O,.07));for(let at=O+.6;at<ft;at+=1.1)Ce.push(li(E,at,je,.05,.05,.56))}Zs(it,new ke(1,1,1),pe,Ce),Zs(it,new ln(.04,.04,1,5),te,Ve);let vn=new Mn;vn.visible=!1,it.add(vn);let ve=B.w+4,Vn=Q2(ve),Ke=new ur({matcap:Q,color:Mt,alphaMap:Vn,alphaTest:.45,side:Xe}),Un=Math.max(16,...H.filter(E=>Math.abs(E.at[0])-E.w/2<B.w/2+2).map(E=>E.at[1]+E.h/2+1));ht.truss=Un;let Fn=new ae(new ke(ve,.65,.65),Ke);Fn.position.set(0,Un+.3,C(B.setback+3)),R.add(Fn);let Ks=new ae(new ke(ve,.52,.52),Ke);Ks.position.set(0,Un+.35,Te-.3),R.add(Ks);let jn=B.w>=50?5:3,$i=Un+.45,Ye=Te+2.2,Sn=Math.min(8.5,B.w*.16),ri=[],on=[],Rn=[];for(let E=0;E<jn;E++){let O=jn>1?E/(jn-1)*2-1:0,ft=O*(B.w*.38),at=Math.min(_e.open?$i+1.2:Me(ft,Ye)-1.2,$i+Math.abs(O)*.35),Ct=Ye+(1-Math.abs(O))*1.1,xt=-O*.22;ri.push({x:ft,y:at,z:Ct,yaw:xt,w:Sn}),on.push(li(ft,at+.24,Ct,Sn,.34,.42,xt));let Ht=new ae(new ke(Sn*.94,.1,.06),ct);if(Ht.position.set(ft,at+.04,Ct+.22),Ht.rotation.y=xt,Ht.raycast=Ph,R.add(Ht),_e.open){let se=Math.max(1.2,Ct-(Te-.3));on.push(li(ft,at+.35,(Ct+Te-.3)/2,.22,.24,se))}else for(let se of[-1,1]){let Ie=ft+Math.cos(xt)*se*(Sn*.36),Oe=Ct-Math.sin(xt)*se*(Sn*.36),an=Me(Ie,Oe)-(at+.4);an>.5&&Rn.push(li(Ie,at+.4+an/2,Oe,1,an,1))}}if(_e.open){let E=Un+.35-B.h;for(let O of[-1,1])on.push(li(O*(B.w/2+.4),B.h+E/2,Te-.3,.38,E,.38)),on.push(li(O*(B.w/2+.4),Un+.35,(C(B.setback+3)+Te-.3)/2,.32,.34,Math.abs(Te-.3-C(B.setback+3))))}if(Zs(R,new ke(1,1,1),pe,on),Zs(R,new ln(.035,.035,1,5),te,Rn),B.header){let E=C(B.setback+(B.header.z||1.8)),O=B.header.y||Un-.2,ft=new ae(new ke(B.header.w,.36,.42),pe);ft.position.set(0,O+.22,E),R.add(ft);let at=new ae(new ke(B.header.w,.16,.08),ct);at.position.set(0,O,E+.24),R.add(at)}let Fi=h?10:14,vr=new ae(new Ne(1,1),W0(nt,Fi,[B.w-2,B.h*.8]));vr.scale.set(B.w-2,B.h*.8,1),vr.position.set(0,B.h/2,Te+.04),vn.add(vr);let qa=Ue?Ue.sc.w:20,Ih=Ue?Ue.pos.y+Ue.sc.h/2:12.6,Lm=Ue?Ue.pos.z:C(1);Ue&&(nt.uCen.value=[Ue.pos.x,Ue.pos.y]);let Dm=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let E of B.panels===!1?[]:[-1,1]){let O=qa/2+.8;for(let[ft,at,Ct]of Dm){let xt=E*(O+ft/2),Ht=Lm-.4-Ct;if(xe(xt-ft/2,xt+ft/2,Ht-.2,Ht+.2,Ih+at))break;let se=_e.open?Ih+at:Math.min(Ih+at,Me(xt,Ht)-1),Ie=new ae(new Ne(1,1));J.add(Ie,"panel",{w:ft,h:se-B.h,x:xt,y:(B.h+se)/2,group:"panels"}),Ie.scale.set(ft,se-B.h,1),Ie.position.set(xt,(B.h+se)/2,Ht),vn.add(Ie),O+=ft+.4}}J.finalize();let yo=new eo("#5fd4ff",0,145*V,1.4);yo.position.set(0,Math.min(20,Un+2),Te+Math.min(18,I*.2)),it.add(yo);let Nm=[[-(B.w/2-1.5),1],[B.w/2-1.5,1],[-(B.w/2-6),1],[B.w/2-6,1],[-(qa/2+1),0],[qa/2+1,0]],Lh=J0(nt,Nm.map(([E,O])=>({x:E,y:B.h+(!O&&gt&&Math.abs(E)<gt.w/2+.5?gt.h:0),z:O?Te-1:C(B.setback+1),sx:O?2.2:1.8,sy:O?10:8})));Lh.visible=!1,vn.add(Lh);let Dh=h?jn*2:jn*3,Ss=em(vn,nt,h?{truss:8,pod:Dh,mh:8,up:8,back:6,boom:4,follow:2}:{truss:14,pod:Dh,mh:14,up:14,back:10,boom:6,follow:2},{scale:1.65,tier:h?1:2,reduce:c}),Um=Z.at[2]-Z.d/2,Fm=Math.min(1/0,...(gt&&gt.boxes||[]).map(E=>Math.abs(E.x)-E.w/2-.2)),Om=C(Math.min(B.setback+1.2,Um-.35)),sS=Math.min(Z.w/2+2.2,Fm,gt?gt.w/2-.4:1/0),Nh=[];if(gt){let E=B.setback+(gt.z||0);Nh.push({x0:-gt.w/2,x1:gt.w/2,z0:C(E),z1:C(E+gt.d),y:B.h+gt.h})}Nh.push({x0:-B.w/2,x1:B.w/2,z0:C(B.setback),z1:Te,y:B.h});let Bm=new X(ot.x,ot.y+Z.h+1.2,ot.z),Za=Math.max(1,Math.round(Dh/jn));Ss.beams.forEach(E=>{let{kind:O,i:ft,n:at}=E.userData,Ct=(ft-(at-1)/2)/Math.max(1,(at-1)/2);if(O==="truss")E.position.set(Ct*(B.w/2),Un,Te-.3);else if(O==="pod"){let xt=Math.min(jn-1,Math.floor(ft/Za)),Ht=Za>1?ft%Za/(Za-1)*2-1:0,se=ri[xt];E.position.set(se.x+Math.cos(se.yaw)*Ht*(se.w*.38),se.y,se.z-Math.sin(se.yaw)*Ht*(se.w*.38))}else if(O==="mh")E.position.set(Ct*(B.w/2-1.4),B.h+.14,Te+.08);else if(O==="up")E.position.set(Ct*(B.w/2-.8),.16,Te+.55);else if(O==="back"){let xt=Math.max(1,at/2),Ht=ft>=xt,se=xt>1?ft%xt/(xt-1):.5,Ie=Math.min(B.w*.42,Math.max(qa*.46,Z.w*.7)),Oe=B.w/2-.6,an=(Ht?1:-1)*(Ie+se*Math.max(1.5,Oe-Ie));E.position.set(an,.16,Te+.95)}else if(O==="boom")E.position.set(tn[ft%2],B.h+En[Math.floor(ft/2)],je);else{let xt=Math.min(k-6,Se-4),Ht=(ft?1:-1)*Math.min(30,le-8);E.position.set(Ht,Math.min(20,Me(Ht,xt)-2),xt)}}),Ss.placeLenses();let xr=im({scene:it,stage:R,U:nt,st:B,mainScreen:Ue,cagePos:ot,front:Te,trussY:Un,zBack:k,venue:t,seats:n,fxCfg:d.fx,roofY:_e.open?null:Me,mobile:h,reduce:c,silhouetteTex:we,glowTex:be}),is=rm({scene:it,camera:j,U:nt,st:B,front:Te,trussY:Un,zBack:k,venue:t,towers:[...tn.flatMap(E=>[4,7].map(O=>[E,B.h+O,je+.3])),...ri.map(E=>[E.x,E.y-.05,E.z+.25])],backHaze:{x:ot.x,y:ot.y,z:Om+.12,w:Math.max(7,Z.w*1.45),h:Math.max(5.5,Z.h*1.15)},mobile:h,reduce:c,glowTex:be}),$s=H0(dt,{mobile:h}),ci=Im.default.createLighting({reduce:c}),zm=new Zt("#ffb45e"),Ka=new Zt,km=Math.min(B.w*.3,Z.w/2+7),Gm=C(B.setback+Math.min(B.d-2,Z.at[2]-B.setback+Z.d/2+1.4)),$a=-99,yr=99,Uh=0,mn=1,$f=1,pi=!1,Fh=null,Oh=-1,Bh=h?1:2,ss=0,Ln=Bh,Js=null,_o=!1;function Jf(E){let O=k0(nt,E&&E.length?E:["#02b4f5","#f8fafc"]);ct.uniforms.uMono.value=new Set(O.map(ft=>ft.toLowerCase())).size<2?1:0,Ss.setColors(O)}Jf(["#02b4f5","#f8fafc"]);function Hm(E){let O=c?0:E*2,ft=O-Math.floor(O);return{t:E,swing:O,amp:.42,hit:c?0:Math.exp(-ft*3.2),raise:.35,colIdx:Math.floor(O/2),bright:1,clap:0,clapPulse:0,jump:0}}let Vm=new Zt("#fff3e2"),Wm=new Zt("#7f93d8"),Xm=new Zt("#a89f92"),Ym=new Zt("#1d202b"),qm=new Zt(_e.open?"#090f1d":"#15161a"),Zm=new Zt("#020308"),Km=new Zt("#c8b078"),$m=new Zt("#f5c86b"),Jm=new Zt("#247a58"),jm=new Zt("#34e09e"),Qm=new Zt("#ff6b2b"),jf=new Zt("#101c32"),wi=new Zt,Wn={active:!1,c1:new Zt("#02b4f5"),c2:new Zt("#5fd4ff"),luma:.6};function tg(E,O,ft){if(!E){Wn.active=!1,Kt.uVidMix.value=0;return}Wn.active=!0,Wn.c1.setRGB(E[0],E[1],E[2]),O?Wn.c2.setRGB(O[0],O[1],O[2]):Wn.c2.copy(Wn.c1),Wn.luma=bn.clamp(ft??.6,0,1),Kt.uVidCol.value.copy(Wn.c1),Kt.uVidMix.value=1,Kt.uVidLuma.value=Wn.luma}function eg(E,O){mn+=($f-mn)*Math.min(1,O*(c?60:2.5)),Vt.intensity=.18+2.1*mn,Vt.color.copy(Wm).lerp(Vm,mn),Vt.groundColor.copy(Ym).lerp(Xm,mn),de&&de.lightsMat&&(de.lightsMat.opacity=.05+.87*mn),ee&&ee.color.setScalar(.1+.9*mn),pt&&(pt.color.copy($m).lerp(Km,mn),pt.opacity=.72-.47*mn),St&&St.color.copy(jm).lerp(Jm,mn),nt.uHouse.value=mn,re.intensity=1.4*mn,it.background.copy(Zm).lerp(qm,mn),it.fog.color.copy(it.background);let ft=.32+.68*mn;if(Qt.color.copy(At).multiplyScalar(ft),pe.color.copy(_t).multiplyScalar(ft),Ke.color.copy(Mt).multiplyScalar(ft),Ue){let Le=Oh<0?1:Math.min(1,(E-Oh)/900),_n=pi&&!c&&Le<1?Le<.35?Math.floor(Le*26)%2?.85:.12:.35+.65*(Le-.35)/.65:.22+.78*(1-mn),Ai=pi&&Le>=1?Math.max(_n,1-mn*.78):_n;Ue.art.color.setScalar(Ai),J.setLevel(Ai)}if(As>=0&&Wh(O),Hh.visible=!(Cn==="over"&&zt!=="level"&&!pi),vn.visible=wo.visible=pi||mn<.98,!vn.visible){kt.color.set("#7cc8ff"),kt.intensity=.45,ne.color.set("#5fd4ff"),ne.intensity=14,yo.intensity=0,ut.value.set("#5fd4ff"),Yt.emissive.copy(jf),Yt.emissiveIntensity=.24,Qe.uniforms.uCol.value.set("#7cc8ff"),Qe.uniforms.uI.value=.22,Be.material.color.set("#5fd4ff"),Be.material.opacity=.45,He.position.set(0,1.05,0),He.scale.set(1.25,2.1,1);let Le=.055*(.4+.6*J.level());for(let _n of A)_n.mat.color.set("#3898e8"),_n.mat.opacity=Le;xr.update(O,pi,null,mn),is.update(O,!1,null,{house:mn,mode:Cn,cmp:cn,pr:st}),Js=null,ss=0,ci.reset(),nt.uWarmHeat.value=0,nt.uStrobeK.value=0,nt.uBlackout.value=0,nt.uHdr.value=0,_o&&Cn==="seat"&&sn&&!On&&!oi&&(_o=!1,Rs()),Cn!=="ado"&&(He.visible=!0,Be.visible=!0),J.update(E,O,null,!1);return}let at=E/1e3,Ct=Fh&&Fh(at)||Hm(at);Js=Ct,G0(nt,Ct),J.update(E,O,Ct,pi),Ct.fire?($a=Ct.t,yr=.02,ss=Math.max(ss,.95)):$a>Ct.t+.5?($a=-99,yr=99):yr<3&&(yr+=O),ss=Math.max(0,ss-O*1.9),Uh=Ct.t,Lh.visible=j0(nt,yr);let xt=ci.step(Ct,J.currentSeg(),nt.uFireK.value,O);if(xr.update(O,pi,Ct,mn,xt.laserGain),is.update(O,pi,Ct,{house:mn,mode:Cn,cmp:cn,pr:st,light:xt}),Cn!=="ado"){let Le=!xr.isRoam();He.visible=Le,Be.visible=Le}let Ht=nt.uFireK.value,se=Ct.hit||0,Ie=Ct.raise||0,Oe=Wn.active?.45+Wn.luma*.95:1;wi.copy(nt.uC1.value),Wn.active&&wi.lerp(Wn.c1,.85),wi.lerp(Qm,Ht*.78),ut.value.copy(wi);let an=1-mn,Fe=xt.blackout?.12:.42+xt.energy,Xn=xt.blinderThermal;nt.uStageCol.value.copy(wi),nt.uWarmHeat.value=Xn,nt.uBeamSweep.value=xt.sweep,nt.uStrobeK.value=xt.strobe,nt.uBlackout.value=xt.blackout,nt.uHdr.value=$s.supported&&Ln>0&&!cn&&an>=.04?1:0,Ka.copy(wi).lerp(zm,Math.min(.82,Xn*1.15)),Vt.groundColor.lerp(Ka,an*(.24+se*.14+Ht*.32)*Math.min(1,Fe)),Vt.color.lerp(Ka,an*(.16+se*.1+Ht*.22+Xn*.2)*Math.min(1.2,Fe)),Vt.intensity+=an*((se*.08+Ie*.05+Ht*.14)*Oe*Fe+Xn*.12),kt.color.copy(wi),kt.intensity=(.95+se*.95+Ie*.55+Ht*1.4)*Oe*Fe,ne.color.copy(wi),ne.intensity=(18+se*18+Ie*10+Ht*28)*Oe*Fe,yo.color.copy(Ka),yo.intensity=an*((11+se*12+Ie*7+Ht*22)*Oe*Fe+Xn*34+xt.strobe*14),Yt.emissive.copy(jf).lerp(wi,.55+se*.35+Ht*.4),Yt.emissiveIntensity=(.42+se*.45+Ie*.22+Ht*.75)*Oe*Fe,Qe.uniforms.uCol.value.copy(Wn.active?Wn.c2:wi),Qe.uniforms.uI.value=xt.cageCone*(.85+se*.35+Ht*.4)*Oe,Be.material.color.copy(wi),Be.material.opacity=(.12+xt.back*.62+se*.2+Ht*.3)*Math.min(1.25,Oe)*(xt.blackout?.2:1);let xn=J.level();for(let Le of A)Le.mat.color.copy(Le.isMain&&Wn.active?Wn.c1:wi),Le.mat.opacity=((Le.isMain?.24:.28)*xn+se*.14+Ie*.07+Ht*.12)*Oe;if(!c){let Le=Math.sin(Ct.swing*Math.PI*.5)*(.06+Ie*.05),_n=se*.055+(Ct.jump||0)*Math.abs(Math.sin(Ct.swing*Math.PI))*.14;He.position.set(Le,1.05+_n,0),He.scale.set(1.25*(1+se*.025),2.1*(1+se*.03),1),Be.position.set(Le,1.25+_n,-.05)}Ss.update(Ct,{light:xt,dt:O,floorY:0,decks:Nh,apex:Bm,roofY:_e.open?null:Me,roofBounds:{x:le,z:Se},follow:(Le,_n,Ai)=>Ai.set((Le.userData.i?1:-1)*km+Math.sin(_n.t*.21+Le.userData.ph)*1.2,B.h+.9,Gm+Math.sin(_n.t*.17+Le.userData.ph)*.6)})}let zh=1280,Mo=new Je({color:0,transparent:!1,opacity:0,blending:vs,fog:!1}),bo="art",Qn=null,ws=null,kh=0,Ts=null,Qf=new Pe,td=new Pe,ed=new Pe,ng=new Pe,nd=new X;function ig(){Qn||(Qn=document.createElement("div"),Qn.className="venue-css3d",Qn.setAttribute("aria-hidden","true"),Object.assign(Qn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Qn,dt.domElement))}function sg(E,O={}){if(!Ue)return;let{sc:ft,mesh:at}=Ue;if(ws&&(ws.remove(),ws=null),bo=E,E==="video"&&O.el){ig();let Ct=O.el;kh=Math.round(zh*ft.h/ft.w),Object.assign(Ct.style,{position:"absolute",left:"0",top:"0",width:zh+"px",height:kh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Qn.appendChild(Ct),ws=Ct,at.material=Mo,Qn.hidden=!1}else Qn&&(Qn.hidden=!0),E==="lyrics"?(Ts||(Ts=Z2(ft.w/ft.h)),Ts.draw(O),at.material=Ts.material):at.material=Ue.art}function rg(){let{sc:E,mesh:O}=Ue,ft=i.clientWidth,at=i.clientHeight;O.updateMatrixWorld(),j.updateMatrixWorld(),nd.setFromMatrixPosition(j.matrixWorld).applyMatrix4(ng.copy(O.matrixWorld).invert());let Ct=nd.z>.05;if(O.material=Ct?Mo:Ue.art,!Ct||!ft||!at){ws.style.visibility="hidden";return}Qf.set(E.w/zh,0,0,-E.w/2,0,-E.h/kh,0,E.h/2,0,0,1,0,0,0,0,1),ed.set(ft/2,0,0,ft/2,0,-at/2,0,at/2,0,0,1,0,0,0,0,1),td.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse).multiply(O.matrixWorld).multiply(Qf).premultiply(ed);let xt=td.elements;xt[2]=0,xt[6]=0,xt[10]=1,xt[14]=0,ws.style.transform="matrix3d("+xt.map(Ht=>+Ht.toPrecision(9)).join(",")+")",ws.style.visibility="visible"}function og(E){bo==="lyrics"&&Ts&&Ts.draw(E)}let Oi=[];for(let E=0;E<n.length;E++)x.has(n[E].block)||Oi.push(E);let Gh=h?6e3:3e4,id=h?14:22,sd=id*id,ag=h?16:36,So=Math.min(Gh,Oi.length),Bi=kf({aBase:3,aSeed:4,aMeta:2},So),_r=kf({aSeed:4},So);_r.setAttribute("aBase",Bi.attributes.aBase),_r.setAttribute("aMeta",Bi.attributes.aMeta);let Hh=new ae(Bi,am(nt,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),wo=new ae(_r,lm(nt,{billboard:!0,near:[.45,.95]}));Hh.frustumCulled=wo.frustumCulled=!1,wo.renderOrder=2,wo.visible=!1,it.add(Hh,wo);let Mr=E=>{let O=Math.imul(E^2654435769,2246822507);return O^=O>>>13,O=Math.imul(O,3266489909),O^=O>>>16,(O>>>0)/4294967296};Oi.sort((E,O)=>Mr(E*7+5)-Mr(O*7+5));let Vh=0,As=-1,rd=!1,To=null,lg=7e3;function Wh(E=0){let O=Vh;if(As>=0&&!c&&!pi){As+=Math.max(0,E)*1e3;let ft=Math.min(1,As/lg);O=Math.round(Vh*(1-Math.pow(1-ft,2))),ft>=1&&(As=-1)}else As=-1;Bi.instanceCount=_r.instanceCount=O}function cg(E,O){let ft=nt.uSkipA.value,at=nt.uSkipB.value;E?(ft[0]=E.x,ft[1]=E.y,ft[2]=E.z):ft[0]=ft[1]=ft[2]=1e9,O?(at[0]=O.x,at[1]=O.y,at[2]=O.z):at[0]=at[1]=at[2]=1e9}function Ja(E,O){cg(E,O);let ft=Oi.length>Gh;if(rd){if(!ft||!E&&!To)return;if(E&&To){let xn=E.x-To[0],Le=E.z-To[1];if(xn*xn+Le*Le<ag)return}}rd=!0,To=E?[E.x,E.z]:null;let at=Bi.attributes.aBase.array,Ct=Bi.attributes.aSeed.array,xt=Bi.attributes.aMeta.array,Ht=_r.attributes.aSeed.array,Ie=Math.max(.05,(Gh-(h?600:2800))/Math.max(1,Oi.length)),Oe=E?E.x:0,an=E?E.z:0,Fe=0,Xn=(xn,Le)=>{let _n=r?r[xn]:1.65,Ai=_n/1.65,Ps=Mr(xn*3+1),Qh=Mr(xn*3+2),Sd=Le.row+Le.num,wd=Fe*2,tu=Fe*3,Is=Fe*4;at[tu]=Le.x,at[tu+1]=Le.y,at[tu+2]=Le.z,xt[wd]=Le.yaw,xt[wd+1]=_n,Ct[Is]=Ps,Ct[Is+1]=Sd,Ct[Is+2]=Qh,Ct[Is+3]=Ai,Ht[Is]=Ps,Ht[Is+1]=Sd,Ht[Is+2]=Qh,Ht[Is+3]=.7+Qh*.2,Fe++};if(ft&&E){for(let xn=0;xn<Oi.length&&Fe<So;xn++){let Le=Oi[xn],_n=n[Le],Ai=_n.x-Oe,Ps=_n.z-an;Ai*Ai+Ps*Ps<sd&&Xn(Le,_n)}for(let xn=0;xn<Oi.length&&Fe<So;xn++){let Le=Oi[xn],_n=n[Le],Ai=_n.x-Oe,Ps=_n.z-an;Ai*Ai+Ps*Ps<sd||Mr(Le)<Ie&&Xn(Le,_n)}}else for(let xn=0;xn<Oi.length&&Fe<So;xn++){let Le=Oi[xn],_n=n[Le];ft&&Mr(Le)>=Ie||Xn(Le,_n)}Vh=Fe,Wh(0),Bi.attributes.aBase.needsUpdate=!0,Bi.attributes.aSeed.needsUpdate=!0,Bi.attributes.aMeta.needsUpdate=!0,_r.attributes.aSeed.needsUpdate=!0}f&&(As=0);let zi=new Mn,od=new ae(new ln(.25,.25,30,12,1,!0),new Je({color:"#f59e0b",transparent:!0,opacity:.35,blending:pn,depthWrite:!1,toneMapped:!1}));od.position.y=15,zi.add(od);let ad=new ae(new ln(.9,.9,.06,24),new Je({color:"#f59e0b",toneMapped:!1}));ad.position.y=.05,zi.add(ad),zi.visible=!1,it.add(zi);let cn=null,Ji=new Bn(50,1,.2,500*V),js=zi.clone(!0);js.traverse(E=>{E.material&&(E.material=E.material.clone(),E.material.color.set("#5fd4ff"))}),js.traverse(E=>E.layers.set(1)),j.layers.enable(1),j.layers.enable(2),Ji.layers.enable(2),j.layers.enable(4),Ji.layers.enable(4),it.add(js);let Ao=()=>i.clientHeight>i.clientWidth*1.05,ti=new xh(j,dt.domElement);ti.target.copy(tt),ti.enableDamping=!0,ti.dampingFactor=.08,ti.minDistance=12,ti.maxDistance=170*V,ti.maxPolarAngle=Math.PI/2-.04,ti.update();let Cn="over",sn=null,Qs=-1,br=1.55,tr=0,Es=0,mi=qs,ja=0,On=null,rs=new X(...s.cage),Xh=ot.clone().add(new X(0,1.5,0)),ld=80,Yh=()=>Cn==="ado"?Xh.clone():new X(sn.x,sn.y+br,sn.z),Cs=()=>Cn==="seat"||Cn==="ado",er=()=>Cn==="ado"?ld:qs,Qa=()=>Cs()?+(er()/mi).toFixed(2):1,os=null,hg=()=>{let E=(cn&&!Ao()?i.clientWidth/2:i.clientWidth)*os.mm;return bn.clamp(bn.radToDeg(2*Math.atan(E/2/os.dist)),3,er())},qh=()=>{os&&(os=null,tl=null)},tl=null;function Ti(){os&&Cs()&&(mi=hg());let E=j.aspect||1,O=Cs()?mi:62;j.near=Cn==="over"?1.5:.2,j.fov=Math.min(80,bn.radToDeg(2*Math.atan(Math.tan(bn.degToRad(O)/2)/E))),j.updateProjectionMatrix();let ft=Qa();M&&ft!==tl&&(tl=ft,M(ft,!!os))}function ug(){return new X(Math.sin(tr)*Math.cos(Es),Math.sin(Es),Math.cos(tr)*Math.cos(Es))}function el(E){let O=E.clone().sub(j.position);tr=Math.atan2(O.x,O.z),Es=Math.atan2(O.y,Math.hypot(O.x,O.z))}let fg=E=>Math.atan2(Math.sin(E),Math.cos(E));function nl(){let E=fg(tr-ja),O=bn.degToRad(150);tr=ja+bn.clamp(E,-O,O),Es=bn.clamp(Es,-bn.degToRad(60),bn.degToRad(60))}function Rs(E=0,O=0,ft=0){let at=Yh();E&&(at.y+=E),j.position.copy(at);let Ct=tr+O,xt=Es+ft;j.lookAt(at.x+Math.sin(Ct)*Math.cos(xt),at.y+Math.sin(xt),at.z+Math.cos(Ct)*Math.cos(xt))}function Zh(E,O,ft){let at=j.position.clone(),Ct=j.position.clone().add(j.getWorldDirection(new X).multiplyScalar(20));if(c){j.position.copy(E),j.lookAt(O),ft();return}let xt=at.clone().lerp(E,.5),Ht=new X(xt.x*.5,Math.max(at.y,E.y)+Math.min(30,at.distanceTo(E)*.35),xt.z*.5);On={t0:performance.now(),dur:1200,fromPos:at,toPos:E,fromLook:Ct,toLook:O,ctrl:Ht,done:ft}}function dg(E){let O=Math.min(1,(E-On.t0)/On.dur),ft=O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2,at=On.fromPos.clone().lerp(On.ctrl,ft),Ct=On.ctrl.clone().lerp(On.toPos,ft);if(j.position.copy(at.lerp(Ct,ft)),j.lookAt(On.fromLook.clone().lerp(On.toLook,ft)),O>=1){let xt=On.done;On=null,xt()}}function il(E){He.visible=E,Be.visible=E,An.visible=E}function pg(E={}){oi=null,Cn="ado",Eo(!1),ti.enabled=!1,qt.visible=!1,Y&&(Y.visible=!0),vt&&vt.mesh&&(vt.mesh.visible=!0),zi.visible=!!sn,il(!1),ja=0,mi=ld;let O=sn?new X(sn.x,sn.y+1,sn.z):new X(0,6,k),ft=()=>{j.position.copy(Xh),el(O),nl(),Rs(),Ti()};E.fly?Zh(Xh,O,ft):ft()}let oi=null;function mg(E,O,ft){let at=E.map(Ht=>new X(Ht.at[0],Ht.at[1]+O,Ht.at[2])),Ct=[0];for(let Ht=1;Ht<at.length;Ht++)Ct.push(Ct[Ht-1]+at[Ht].distanceTo(at[Ht-1]));let xt=Ct[Ct.length-1];Cn="walk",Eo(!1),On=null,ti.enabled=!1,qt.visible=!1,Y&&(Y.visible=!0),vt&&vt.mesh&&(vt.mesh.visible=!0),zi.visible=!0,il(!0),mi=qs,Ti(),oi={P:at,cum:Ct,L:xt,t0:performance.now(),speed:Math.max(3,xt/14),done:ft,look:null},hd(oi.t0)}function cd(E){let{P:O,cum:ft}=oi,at=1;for(;at<O.length-1&&ft[at]<E;)at++;let Ct=ft[at]>ft[at-1]?(E-ft[at-1])/(ft[at]-ft[at-1]):1;return O[at-1].clone().lerp(O[at],bn.clamp(Ct,0,1))}function hd(E){let O=oi,ft;if(c){let se=Math.min(O.P.length-1,Math.floor((E-O.t0)/1200));ft=O.cum[se]}else ft=Math.min(O.L,(E-O.t0)/1e3*O.speed);let at=cd(ft),Ct=cd(Math.min(O.L,ft+5)).setY(at.y),xt=bn.clamp(1-(O.L-ft)/6,0,1),Ht=Ct.distanceTo(at)<.3?rs.clone():Ct.lerp(rs,xt*xt);O.look=O.look?O.look.lerp(Ht,c?1:.12):Ht,j.position.copy(at),j.lookAt(O.look),ft>=O.L&&(!c||E-O.t0>=1200*O.P.length)&&ud()}function ud(){let E=oi&&oi.done;oi=null,sl({fly:!1}),E&&E()}function sl(E={}){oi=null,il(!0),Cn="seat",Eo(!1),ti.enabled=!1,qt.visible=!1,Y&&(Y.visible=!0),vt&&vt.mesh&&(vt.mesh.visible=!0),zi.visible=!1,ja=sn.yaw;let O=Yh(),ft=()=>{j.position.copy(O),el(rs),nl(),Rs(),Ti()};mi=qs,E.fly?Zh(O,rs,ft):ft()}function gg(E={}){oi=null,il(!0),Cn="over",Eo(!0),Lt(),qt.visible=!0,Y&&(Y.visible=!1),vt&&vt.mesh&&(vt.mesh.visible=!1),zi.visible=!!sn,Ti();let O=yt.clone(),ft=tt.clone();if(sn){let Ct=new X(sn.x,sn.y,sn.z),xt=new X(sn.x-rs.x,0,sn.z-rs.z).normalize();O=Ct.clone().add(xt.multiplyScalar(22)).add(new X(0,24,0)),ft=Ct.clone().lerp(rs,.45)}let at=()=>{j.position.copy(O),ti.target.copy(ft),ti.enabled=!0,ti.update()};E.fly?(ti.enabled=!1,Zh(O,ft,at)):at()}let fd=new Zt("#ffffff");function dd(E){if(Qs>=0&&$[Qs]){let O=$[Qs];O.mesh.setColorAt(O.localIdx,Bt[Qs]||Et[Qs]),O.mesh.instanceColor.needsUpdate=!0}if(Qs=E,E>=0&&$[E]){let O=$[E];O.mesh.setColorAt(O.localIdx,zt==="level"?Pm:fd),O.mesh.instanceColor.needsUpdate=!0}}function Eo(E){zt==="level"&&pd(E||!Pt?Et:It=It||vg())}function vg(){let E=new Map;return n.map((O,ft)=>{let at=Pt(O);if(!at)return Et[ft];let Ct=x.has(O.block),xt=Ct?at+"|b":at;return E.has(xt)||E.set(xt,new Zt(at).multiplyScalar(Ct?.45:1)),E.get(xt)})}function pd(E){if(E!==Bt){Bt=E;for(let O=0;O<n.length;O++){let{mesh:ft,localIdx:at}=$[O];ft.setColorAt(at,O===Qs?zt==="level"?Pm:fd:E[O])}for(let O of T)O.instanceColor.needsUpdate=!0}}function xg(E,O){zt=O?E||"custom":"level",O?pd(O.map((ft,at)=>ft?new Zt(ft):Et[at])):Eo(Cn==="over")}let hi=dt.domElement,ki=new Map,Gi=null,rl=0,md=qs,Co=!1;hi.addEventListener("pointerdown",E=>{if(oi){ud();return}if(ki.set(E.pointerId,{x:E.clientX,y:E.clientY}),ki.size===1&&!Co)Gi={x:E.clientX,y:E.clientY,t:performance.now(),moved:!1};else if(ki.size>=2){Co=!0,Gi&&(Gi.moved=!0);let[O,ft]=[...ki.values()];rl=Math.hypot(O.x-ft.x,O.y-ft.y),md=mi}Cs()&&hi.setPointerCapture(E.pointerId)}),hi.addEventListener("pointermove",E=>{let O=ki.get(E.pointerId);if(!O)return;let ft=E.clientX-O.x,at=E.clientY-O.y;if(O.x=E.clientX,O.y=E.clientY,Gi&&Math.hypot(E.clientX-Gi.x,E.clientY-Gi.y)>6&&(Gi.moved=!0),!Cs()||On)return;if(ki.size===2){Co=!0;let[xt,Ht]=[...ki.values()],se=Math.hypot(xt.x-Ht.x,xt.y-Ht.y);rl>0&&se>0&&(qh(),mi=bn.clamp(md*rl/se,Rh,er()),Ti());return}let Ct=bn.degToRad(j.fov)/(cn&&Ao()?hi.clientHeight/2:hi.clientHeight);tr+=ft*Ct,Es+=at*Ct,nl(),Rs()});let gd=E=>{ki.delete(E.pointerId),ki.size<2&&(rl=0),!Co&&ki.size===0&&Gi&&!Gi.moved&&performance.now()-Gi.t<500&&E.type==="pointerup"&&yg(E),ki.size||(Gi=null,Co=!1)};hi.addEventListener("pointerup",gd),hi.addEventListener("pointercancel",gd),hi.addEventListener("wheel",E=>{Cs()&&(E.preventDefault(),qh(),mi=bn.clamp(mi*Math.exp(E.deltaY*.0015),Rh,er()),Ti())},{passive:!1});let Kh=new _a,vd=new jt;Kh.layers.enable(4);function yg(E){let O=hi.getBoundingClientRect(),ft=(E.clientX-O.left)/O.width,at=(E.clientY-O.top)/O.height;if(cn)if(Ao()){if(at>.5)return;at*=2}else{if(ft>.5)return;ft*=2}vd.set(ft*2-1,-at*2+1),Kh.setFromCamera(vd,j);let Ct=Kh.intersectObjects(T,!1)[0],xt=Ct&&Ct.instanceId!=null?Ct.object.userData.globalIndices[Ct.instanceId]:-1;xt>=0&&S&&S(n[xt])}function _g(){let E=i.clientWidth,O=i.clientHeight;return Ao()?{a:[0,O/2,E,O/2],b:[0,0,E,O/2]}:{a:[0,0,E/2,O],b:[E/2,0,E/2,O]}}function Mg(){let{a:E,b:O}=_g();dt.setScissorTest(!0),j.aspect=E[2]/E[3],Ti(),dt.setViewport(...E),dt.setScissor(...E),dt.render(it,j),Ji.aspect=O[2]/O[3],Ji.fov=Math.min(80,bn.radToDeg(2*Math.atan(Math.tan(bn.degToRad(qs)/2)/Ji.aspect))),Ji.updateProjectionMatrix(),dt.setViewport(...O),dt.setScissor(...O),dt.render(it,Ji),dt.setScissorTest(!1),dt.setViewport(0,0,i.clientWidth,i.clientHeight)}function ol(){cn&&(Ji.position.set(cn.seat.x,cn.seat.y+br,cn.seat.z),Ji.lookAt(rs))}function nr(){let E=i.clientWidth,O=i.clientHeight;!E||!O||(dt.setSize(E,O,!1),j.aspect=E/O,Ti())}let xd=new ResizeObserver(nr);xd.observe(i),nr();let $h=!1,al=!1,ll=!1,cl=!0,Hi=0,Jh=0,jh=0,hl=0,ul=90,Ro=performance.now(),yd=new IntersectionObserver(E=>{cl=E[0].isIntersecting,cl&&!Hi&&Po()});yd.observe(i);function Po(){if(Hi=0,!$h||al||ll||!cl||document.hidden)return;let E=performance.now(),O=E-Ro;if(Ro=E,eg(E,Math.min(.1,Math.max(0,O)/1e3)),On)dg(E);else if(oi)hd(E);else if(Cn==="over")ti.update();else if(Cn==="seat"&&sn&&pi&&!c&&Js){let ft=E/1e3,at=Js.hit||0,Ct=Js.raise||0,xt=Math.sin(ft*1.15)*.0022+Math.sin(ft*2.7)*9e-4,Ht=Math.sin(ft*1.75)*.014+at*.012+(Js.jump||0)*Math.abs(Math.sin(Js.swing*Math.PI))*.045,se=ss>.01?ss*ss:0,Ie=xt+(se?Math.sin(ft*48)*.009*se:0),Oe=Math.cos(ft*.92)*.0016+at*.0018*(.5+Ct*.5)+(se?Math.cos(ft*54)*.008*se:0);Rs(Ht,Ie,Oe),_o=!0}else _o&&Cn==="seat"&&sn&&!On&&!oi&&(_o=!1,Rs());if(J.render(j,i.clientHeight*st,Math.min(100,Math.max(0,O)),E),cn){let ft=bo==="video"&&Ue;ft&&(Ue.mesh.material=Ue.art),Qn&&(Qn.style.visibility="hidden"),nt.uHdr.value=0,Mg(),ft&&(Ue.mesh.material=Mo)}else{Qn&&(Qn.style.visibility=""),ws&&rg();let ft=1-mn,at=$s.supported&&Ln>0&&ft>=.04;nt.uHdr.value=at?1:0,at?$s.render(it,j,{tier:Ln,showK:ft,energy:ci.state.energy,thermal:ci.state.blinderThermal,strobe:ci.state.strobe}):dt.render(it,j)}if(ul>0)ul--;else if(O>0&&O<=250&&(jh+=Math.min(100,O),++Jh===60)){let ft=jh/Jh;ft>28?(hl=0,st>1.25?(st=Math.max(1,st-.25),dt.setPixelRatio(st),nr()):ft>34&&Ln>1?(Ln=1,is.setTier(Ln),Ss.setTier(Ln)):ft>48&&Ln>0&&(Ln=0,is.setTier(Ln),Ss.setTier(Ln))):ft<24&&(Ln<Bh||st<et)?++hl>=2&&(hl=0,Ln<Bh?(Ln++,is.setTier(Ln),Ss.setTier(Ln)):st<et&&(st=Math.min(et,st+.25),dt.setPixelRatio(st),nr())):hl=0,Jh=0,jh=0}Hi=requestAnimationFrame(Po)}let _d=()=>{!document.hidden&&!ll&&!Hi&&(Ro=performance.now(),Po())};document.addEventListener("visibilitychange",_d);let Md=E=>{E.preventDefault(),ll=!0,Hi&&(cancelAnimationFrame(Hi),Hi=0),b&&b(E)},bd=E=>{ll=!1,Ro=performance.now(),nr(),w&&w(E),$h&&!al&&cl&&!document.hidden&&!Hi&&Po()};if(hi.addEventListener("webglcontextlost",Md,!1),hi.addEventListener("webglcontextrestored",bd,!1),g&&(cn={seat:g},js.visible=!0,js.position.set(g.x,g.y,g.z)),m){sn=m,br=_,nt.uStand.value=v?1:0;let E=rt.has(m)?rt.get(m):n.indexOf(m);dd(E),Ja(m,cn&&cn.seat),J.setSeat(m),zi.position.set(m.x,m.y,m.z),cn&&ol(),sl({fly:!1})}else br=_,nt.uStand.value=v?1:0,Ja(null,cn&&cn.seat),cn&&ol(),Lt(),qt.visible=!0,Y&&(Y.visible=!1),vt&&vt.mesh&&(vt.mesh.visible=!1);function bg(){return dt.getContext().isContextLost()||dt.info.programs.every(E=>E.isReady())}dt.compile(it,j);let Sg=performance.now();return{ready:new Promise((E,O)=>{(function ft(){if(al){E(!1);return}if(!bg()&&performance.now()-Sg<15e3){setTimeout(ft,10);return}try{$h=!0,Ro=performance.now(),Hi||Po(),E(!0)}catch(at){O(at)}})()}),setSeat(E,O,ft={}){sn=E,br=O,nt.uStand.value=ft.stand??O>1.3?1:0,dd(rt.has(E)?rt.get(E):n.indexOf(E)),Ja(E,cn&&cn.seat),J.setSeat(E),zi.position.set(E.x,E.y,E.z),sl({fly:!!ft.fly})},setEye(E,O=E>1.3){if(br=E,ol(),nt.uStand.value=O?1:0,Cn==="seat"&&sn&&!On){let ft=ug();j.position.copy(Yh()),el(j.position.clone().add(ft)),Rs()}},setMode(E,O={}){E==="seat"&&sn?sl(O):E==="over"?gg(O):E==="ado"&&pg(O)},getState(){return{mode:Cn,flying:!!On||!!oi,crowd:Bi.instanceCount,compare:cn&&`${cn.seat.block}-${cn.seat.row}-${cn.seat.num}`,split:cn?Ao()?"v":"h":null,cam2:cn?Ji.position.toArray().map(E=>+E.toFixed(2)):null,seat:sn&&`${sn.block}-${sn.row}-${sn.num}`,camera:j.position.toArray().map(E=>+E.toFixed(2)),fov:+j.fov.toFixed(1),pixelRatio:st,show:pi,house:+mn.toFixed(2),fire:nt.uFireK.value>0,screen:bo,heat:zt,venueFx:xr.state(),immersion:is.state(),lighting:{cue:ci.state.cue,preset:ci.state.preset,thermal:+ci.state.blinderThermal.toFixed(2),laser:+ci.state.laserGain.toFixed(2),energy:+ci.state.energy.toFixed(2),blackout:ci.state.blackout,bloom:$s.supported&&Ln>0&&1-mn>=.04,...Ss.state()},draw:dt.info.render.calls,perf:{tier:Ln,pixelRatio:st},videoColor:Wn.active,led:J.state(),sides:J.state().side.map(()=>+J.level().toFixed(2)),dir:j.getWorldDirection(new X).toArray().map(E=>+E.toFixed(2))}},setShow(E,O){E&&!pi&&(Oh=performance.now(),As=-1,Wh(0),ul=Math.max(ul,45)),pi=!!E,$f=E?0:1,O!==void 0&&(Fh=O)},setCompare(E){cn=E?{seat:E}:null,js.visible=!!E,E&&(js.position.set(E.x,E.y,E.z),ol()),Ja(sn,E),E||nr()},snapshot(E=1200){let O=bo==="video"&&Ue;O&&(Ue.mesh.material=Ue.art),cn&&(j.aspect=i.clientWidth/i.clientHeight,Ti());let ft=1-mn;$s.supported&&Ln>0&&ft>=.04?(nt.uHdr.value=1,$s.render(it,j,{tier:Ln,showK:ft,energy:ci.state.energy,thermal:ci.state.blinderThermal,strobe:ci.state.strobe})):(nt.uHdr.value=0,dt.render(it,j));let at=dt.domElement,Ct=Math.min(1,E/at.width),xt=document.createElement("canvas");xt.width=Math.round(at.width*Ct),xt.height=Math.round(at.height*Ct);let Ht=xt.getContext("2d");return Ht.fillStyle="#020308",Ht.fillRect(0,0,xt.width,xt.height),Ht.drawImage(at,0,0,xt.width,xt.height),O&&(Ue.mesh.material=Mo),xt},zoom(E){return qh(),Cs()?(mi=bn.clamp(er()/Math.max(1,E),Rh,er()),Ti(),Qa()):1},zoomMax:()=>+(qs/Rh).toFixed(2),lifeSize(E){return os=E&&E.mm>0&&E.dist>0?{mm:E.mm,dist:E.dist}:null,!os&&Cs()&&(mi=er()),tl=null,Ti(),Qa()},isLife:()=>!!os,getZoom:Qa,walk(E,O,ft){sn&&E&&E.length>1&&mg(E,O,ft)},look(E){Cn!=="seat"||!sn||On||(el(E==="screen"&&s.screen?new X(...s.screen):rs),nl(),mi=qs,Rs(),Ti())},setPen:Jf,setVideoColor:tg,setHeat:xg,setRoam:E=>xr.setRoam(E),setLedChart:E=>J.setChartMode(E),setScreen:sg,setScreenText:og,setSideText:E=>J.setLine(E),setSideSong:E=>J.setSong(E),setSideInfo:E=>J.setInfo(E),fire(){$a=Uh>0?Uh:performance.now()/1e3,yr=.02,ss=1,xr.triggerWater(),is.launchConfetti()},pump:()=>is.pump(),confetti:()=>is.launchConfetti(),resize:nr,dispose(){al=!0,cancelAnimationFrame(Hi),Hi=0,document.removeEventListener("visibilitychange",_d),hi.removeEventListener("webglcontextlost",Md),hi.removeEventListener("webglcontextrestored",bd),xd.disconnect(),yd.disconnect(),ti.dispose(),J.dispose(),$s.dispose();let E=new Set,O=new Set,ft=new Set,at=xt=>{xt&&xt instanceof Zn&&!ft.has(xt)&&(ft.add(xt),xt.dispose())},Ct=xt=>{if(!(!xt||O.has(xt))){O.add(xt);for(let Ht of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])at(xt[Ht]);if(xt.uniforms)for(let Ht of Object.values(xt.uniforms))Ht&&Ht.value&&at(Ht.value);xt.dispose()}};it.traverse(xt=>{xt.geometry&&!E.has(xt.geometry)&&(E.add(xt.geometry),xt.geometry.dispose()),Array.isArray(xt.material)?xt.material.forEach(Ct):Ct(xt.material)}),Ct(Mo),Ue&&Ct(Ue.art),Ts&&Ct(Ts.material),at(Q),at(Vn),at(N),at(be),at(we),dt.dispose(),hi.remove(),Qn&&Qn.remove()}}}function Ki(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Y2(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=Ki(r*s,o*s),c=s/2,h=s*(56/128),f=s*(104/128),u=new Float32Array(n*3),p=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let M=0;M<n;M++){let[b,w]=e[M],d=M%r,x=Math.floor(M/r),y=d*s+c,L=x*s+c,C=t&&t[b]||b;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(y,L,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let D=Math.round(s*(C.length>1?50:64)/128);l.font=`700 ${D}px system-ui, sans-serif`;let F=l.measureText(C).width;F>f&&(D=Math.floor(D*f/F),l.font=`700 ${D}px system-ui, sans-serif`),l.fillText(C,y,L+s*(4/128)),u[M*3]=w.x/w.n,u[M*3+1]=w.y+(w.floor?3:5),u[M*3+2]=w.z/w.n,p[M*3]=d,p[M*3+1]=x,p[M*3+2]=w.floor?2.6:4}let m=new dn(a),_=new Ne(1,1),v=new Di;v.index=_.index,v.setAttribute("position",_.getAttribute("position")),v.setAttribute("uv",_.getAttribute("uv")),v.setAttribute("aPos",new Ze(u,3)),v.setAttribute("aCell",new Ze(p,3)),v.instanceCount=n;let g=new Ae({uniforms:{uMap:{value:m},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec3 aPos;
      attribute vec3 aCell;
      uniform vec2 uGrid;
      varying vec2 vUv;
      void main() {
        vUv = vec2((aCell.x + uv.x) / uGrid.x, 1.0 - (aCell.y + (1.0 - uv.y)) / uGrid.y);
        vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
        mv.xy += position.xy * aCell.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(uMap, vUv);
        if (c.a < 0.02) discard;
        gl_FragColor = c;
      }`}),S=new ae(v,g);return S.frustumCulled=!1,S.renderOrder=10,S}function q2(i,t=null){let n=Math.round(1024/i),[s,r]=Ki(1024,n),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#04060c"),o.addColorStop(1,"#0b1830"),r.fillStyle=o,r.fillRect(0,0,1024,n);let a=32,l=H2.map(m=>{let[_,v]=Ki(a,a),g=v.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return g.addColorStop(0,m),g.addColorStop(1,"transparent"),v.fillStyle=g,v.fillRect(0,0,a,a),_}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let m=0;m<200;m++){let _=h()*1024,v=n*(.45+h()*.6),g=4+h()*h()*26,S=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(S,_-g,v-g,g*2,g*2)}r.globalAlpha=1;let f=r.createLinearGradient(0,n*.3,0,n*.5);f.addColorStop(0,"transparent"),f.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),f.addColorStop(1,"transparent"),r.fillStyle=f,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let m=n*.06,_=n*.12;for(let[v,g,S,M]of[[m,m,1,1],[1024-m,m,-1,1],[m,n-m,1,-1],[1024-m,n-m,-1,-1]])r.beginPath(),r.moveTo(v,g+M*_),r.lineTo(v,g),r.lineTo(v+S*_,g),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let p=new dn(s);return p.colorSpace=$e,p.anisotropy=4,p}function Z2(i){let e=Math.round(1024/i),[n,s]=Ki(1024,e),r=new dn(n);r.colorSpace=$e,r.anisotropy=4;let o=new Je({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:h=[]}={}){let f=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),f.slice(0,4).forEach((p,m,_)=>{let v=1024*(m+.5)/_.length,g=s.createRadialGradient(v,e*1.05,0,v,e*1.05,e*.9);g.addColorStop(0,p),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=f[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function K2(){let[i,t]=Ki(256,432);iS(t,128,20,400,"#020308");let e=new dn(i);return e.colorSpace=$e,e}function $2(){let[i,t]=Ki(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new dn(i);return n.colorSpace=$e,n}function J2(){let i=[],t=[],e=(o,a,l,c,h,f)=>{i.push(...o,...a,...l,...o,...l,...c);for(let u of[h,h,f,h,f,f])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new un;return r.setAttribute("position",new We(i,3)),r.setAttribute("color",new We(t,3)),r.computeVertexNormals(),r}function j2(){let[t,e]=Ki(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new dn(t);return r.colorSpace=$e,r}function Q2(i){let[t,e]=Ki(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new dn(t);return n.wrapS=Ri,n.wrapT=Ri,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function tS(){let[i,t]=Ki(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new dn(i);return e.wrapS=e.wrapT=Ri,e.colorSpace=$e,e.anisotropy=4,e}function eS(){let[i,t]=Ki(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new dn(i);return e.wrapS=e.wrapT=Ri,e.colorSpace=$e,e}function nS(i){let[t,e]=Ki(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new dn(t);return s.colorSpace=$e,s}function iS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{x3 as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
