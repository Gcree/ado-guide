var lg=Object.create;var dd=Object.defineProperty;var cg=Object.getOwnPropertyDescriptor;var hg=Object.getOwnPropertyNames;var ug=Object.getPrototypeOf,fg=Object.prototype.hasOwnProperty;var pd=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var dg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of hg(t))!fg.call(i,s)&&s!==e&&dd(i,s,{get:()=>t[s],enumerable:!(n=cg(t,s))||n.enumerable});return i};var md=(i,t,e)=>(e=i!=null?lg(ug(i)):{},dg(t||!i||!i.__esModule?dd(e,"default",{value:i,enumerable:!0}):e,i));var Am=pd((Tm,ph)=>{(function(i,t){typeof ph=="object"&&ph.exports?ph.exports=t():i.ADO_LIGHTING=t()})(typeof globalThis<"u"?globalThis:Tm,function(){"use strict";var i=["truss","mh","up","back","boom","follow","cageCone"],t={standby:{lv:[0,0,0,.1,0,0,.22],preset:"standby",spread:.9,gobo:0,spin:0,speed:.15,color:"primary",laser:0,blind:0},idle:{lv:[.34,.42,.2,.6,.2,.15,.42],preset:"xcross",spread:.85,gobo:.3,spin:.2,speed:.5,color:"whiteAccent",laser:.5,blind:0},intro:{lv:[.12,.3,.08,.75,.06,0,.4],preset:"apex",spread:.7,gobo:.25,spin:.15,speed:.3,color:"primary",laser:.25,blind:0},calm:{lv:[.26,0,0,.5,.04,0,.42],preset:"wave",spread:1.3,gobo:.5,spin:.1,speed:.28,color:"primary",laser:0,blind:0},lyric:{lv:[.4,.06,0,.62,.08,.1,.42],preset:"curtain",spread:.95,gobo:.2,spin:.1,speed:.35,color:"whiteAccent",laser:0,blind:0},build:{lv:[.45,.42,.12,.85,.12,0,.55],preset:"apex",spread:.6,gobo:.2,spin:.4,speed:.6,color:"primary",laser:0,blind:0},chart:{lv:[.4,.68,.5,.55,.4,.15,.4],preset:"chase",spread:.65,gobo:.15,spin:.6,speed:.8,color:"splitLR",laser:.55,blind:0},gap:{lv:[.22,.72,.3,.6,.5,.15,.36],preset:"xcross",spread:.6,gobo:.35,spin:.7,speed:.7,color:"dual",laser:.75,blind:0},sing:{lv:[.72,.68,.46,.8,.45,.4,.52],preset:"fanout",spread:1.05,gobo:.3,spin:.35,speed:.55,color:"whiteAccent",laser:.35,blind:.5},climax:{lv:[1,1,.9,1,.95,.6,.75],preset:"ballyhoo",spread:.85,gobo:.35,spin:1.2,speed:1.25,color:"dual",laser:1,blind:.72},outro:{lv:[.42,.12,.05,.6,.1,.2,.42],preset:"wave",spread:1.35,gobo:.4,spin:.12,speed:.3,color:"whiteAccent",laser:0,blind:.4},balladLift:{lv:[.55,.1,0,.9,.1,.1,.62],preset:"wave",spread:1.35,gobo:.5,spin:.12,speed:.35,color:"whiteAccent",laser:0,blind:0}},e=["xcross","fanout","curtain","wave"],n=.06,s=.55,r=.34,o=function(h,f,u){return h<f?f:h>u?u:h},a=function(h,f){return h<=0?1:1-Math.exp(-f/h)};function l(h,f){var u=f&&f.type||"idle";if(u==="standby")return"standby";if(h&&h.ballad)return u==="sing"||u==="climax"||h.climax?"balladLift":"calm";if(h&&h.climax)return"climax";if(u==="lyric"||u==="calm"||u==="gap"||u==="intro"){var p=f.next&&h?f.next.t0-h.t:1/0,m=h&&h.beatP?8*h.beatP:3;if(u!=="calm"&&p>0&&p<=m&&(f.next.type==="sing"||f.next.type==="climax"))return"build";if(u==="lyric"&&h&&h.cue==="listen")return"calm"}return t[u]?u:"idle"}function c(h){var f=!!(h&&h.reduce),u={cue:"standby",preset:"standby",colorMode:"primary",truss:0,mh:0,up:0,back:0,boom:0,follow:0,cageCone:0,beamSpread:1,goboDepth:0,goboSpin:0,spinPhase:0,sweep:0,chase:0,blinderThermal:0,strobe:0,laserGain:0,blackout:0,energy:0},p=i.map(function(){return 0}),m=0,_=0,x=null,g=-99,b=null,S=null,M=0,w=0;function d(){for(var y=0;y<p.length;y++)p[y]=0,u[i[y]]=0;u.cue="standby",u.preset="standby",u.colorMode="primary",u.blinderThermal=u.strobe=u.laserGain=u.blackout=u.energy=u.chase=0,x=null,g=-99,b=null,S=null,M=0,w=0}function v(y,D,E,I){y=y||{},D=D||{type:"idle"},E=E||0,I=o(I||0,0,.1);var F=y.t||0,K=l(y,D),P=t[K],H=y.playing===!1;b!=null&&F<b-.05&&(g=-99,x=null),b=F;var G=D.key!=null?D.key:D.type+"@"+(D.t0||0);G!==S&&(S!=null&&D.tr==="flash"&&!y.ballad&&(w=.9),S=G,M=0),M+=I,w=Math.max(0,w-I);var Z=D.next&&D.next.tr==="flash"?D.next.t0-F:-1;Z>0&&y.toClimax>0&&(Z=Math.min(Z,y.toClimax)),u.blackout=!H&&!y.ballad&&!y.climax&&Z>0&&Z<=o(y.beatP||.35,.25,.6)?1:0;for(var pt=0,nt=K==="climax"||w>0,k=0;k<i.length;k++){var N=P.lv[k];p[k]+=(N-p[k])*a(N>p[k]?nt?.05:.22:.45,I),Math.abs(p[k]-N)<.002&&(p[k]=N),u[i[k]]=u.blackout?0:p[k],pt+=u[i[k]]}u.energy=pt/i.length,u.cue=K,u.colorMode=P.color,u.preset=K==="idle"&&typeof D.key=="number"?e[(D.key%4+4)%4]:P.preset,u.beamSpread+=(P.spread-u.beamSpread)*a(.35,I),u.goboDepth+=(P.gobo-u.goboDepth)*a(.4,I),u.goboSpin=f?0:P.spin,f||(_+=I*P.speed*(H?.4:1),m+=I*P.spin),u.sweep=_,u.spinPhase=m,u.chase=!f&&!H&&(u.preset==="chase"||u.preset==="ballyhoo")?1:0;var St=!y.ballad&&K!=="calm"&&K!=="standby",ut=0;St&&(ut=P.blind,K==="sing"?ut=o(.5+(y.hit||0)*.13,.45,.65):K==="climax"?ut=M<1.2||y.down&&!f?1:P.blind:K==="outro"&&(ut=P.blind*Math.exp(-M/5)),H&&(ut*=.4),ut=Math.max(ut,w>0?1:0,o(E*1.2,0,1)),u.blackout&&(ut=0)),u.blinderThermal+=(ut-u.blinderThermal)*a(ut>u.blinderThermal?n:s,I),ut===0&&u.blinderThermal<.004&&(u.blinderThermal=0),u.strobe*=Math.exp(-I/.055),u.strobe<.02&&(u.strobe=0);var et=y.beatP>0,tt=null;!f&&!H&&et&&!u.blackout&&St&&(K==="climax"?tt=Math.floor(y.swing*2):K==="chart"&&(tt=y.cue==="jump"?Math.floor(y.swing):Math.floor(y.swing/4))),tt!==null&&x!==null&&tt!==x&&F-g>=r&&(u.strobe=1,g=F),x=tt,(f||!St||u.blackout)&&(u.strobe=0);var rt=!St||u.blackout?0:P.laser;return u.laserGain+=(rt-u.laserGain)*a(rt>u.laserGain?.15:.3,I),rt===0&&(u.laserGain<.01||u.blackout)&&(u.laserGain=0),u}return{step:v,reset:d,state:u}}return{GROUPS:i,CUES:t,FLASH_GAP:r,cueName:l,createLighting:c}})});var Dm=pd((Lm,mh)=>{(function(i,t){typeof mh=="object"&&mh.exports?mh.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:Lm,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(w){return{m:"vj",vj:w}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(w,d){return(w%d+d)%d},h=function(w){var d=Math.imul((w|0)^2654435769,2246822507);return d^=d>>>13,d=Math.imul(d,3266489909),(d^d>>>16)>>>0};function f(w){if(!w)return"";if(w.listen)return"listen";var d=w.acts&&w.acts.length?w.acts[0]:"";return d==="clap"&&w.call&&String(w.call).indexOf("\u53CD\u62CD")>=0?"offbeat":d}function u(w,d,v){var y=w.lines[d],D=w.lines[d+1];return y.dur!=null?y.t+y.dur:D?Math.min(D.t,y.t+10):Math.min(v,y.t+6)}function p(w){return w.beat?{P:60/w.beat[0],b0:+w.beat[1]||0,bars:!!w.beat[2]}:null}function m(w){return function(d){if(!w)return d;var v=Math.round((d-w.b0)/w.P),y=w.b0+v*w.P;if(w.bars){var D=Math.round((d-w.b0)/(4*w.P))*4,E=w.b0+D*w.P;Math.abs(E-d)<=.75*w.P&&(y=E)}return Math.max(0,y)}}function _(w,d){var v=p(w),y=[];return d=d||1e9,w.lines.forEach(function(D,E){var I=f(D);if(i[I]){var F=u(w,E,d),K=y.length;if(v&&(I==="clap"||I==="offbeat"||I==="jump"||I==="wave"))for(var P=Math.ceil((D.t-v.b0)/v.P-.3),H=Math.floor((F-.05-v.b0)/v.P),G=P;G<=H&&y.length-K<64;G++)I==="offbeat"&&c(G,2)!==1||I==="wave"&&c(G,2)!==0||y.push({t:v.b0+G*v.P,kind:I,len:0,label:"",line:E,first:y.length===K});y.length===K&&y.push({t:D.t,kind:I,len:Math.max(0,Math.min(F-D.t,6)),label:I==="call"?String(D.call||""):"",line:E,first:!0})}}),y.sort(function(D,E){return D.t-E.t})}function x(w,d){d=d||{};var v=w.lines||[],y=v.length,D=p(w),E=m(D),I=y?u(w,y-1,1/0):0,F=d.dur>0?d.dur:y?I+6:60,K=function(Mt){return D?Mt*D.P:Mt*.5},P=D?Math.min(3,Math.max(1.5,K(4))):2,H=D?Math.max(3,K(8)):3.5,G=D?Math.max(6,K(16)):8,Z=[];v.forEach(function(Mt,kt){var Vt=f(Mt),L=u(w,kt,F);i[Vt]?Z.push({t0:Math.max(0,Mt.t-P),t1:L+.3,type:"chart",pri:3,line:kt}):Z.push({t0:Mt.t,t1:L,type:Vt==="sing"?"sing":Vt==="listen"||w.ballad?"calm":"lyric",pri:Vt==="sing"?2:1,line:kt})}),w.climax!=null&&w.climax<F&&Z.push({t0:w.climax,t1:Math.min(F,w.climax+Math.max(4,K(8))),type:"climax",pri:4,line:-1});var pt=[0,F];Z.forEach(function(Mt){pt.push(Math.min(F,Math.max(0,Mt.t0)),Math.min(F,Math.max(0,Mt.t1)))}),pt.sort(function(Mt,kt){return Mt-kt});for(var nt=y?v[0].t:F,k=[],N=0;N<pt.length-1;N++){var St=pt[N],ut=pt[N+1];if(!(ut-St<.001)){var et=(St+ut)/2,tt=null;Z.forEach(function(Mt){et>=Mt.t0&&et<Mt.t1&&(!tt||Mt.pri>tt.pri||Mt.pri===tt.pri&&Mt.t0>tt.t0)&&(tt=Mt)});var rt=tt?tt.type:et<nt?"intro":et>=I?"outro":"gap";k.push({t0:St,t1:ut,type:rt,line:tt?tt.line:-1,starts:tt&&tt.type!=="chart"&&tt.type!=="climax"&&Math.abs(St-v[tt.line].t)<.001?[St]:[]})}}var Lt=Math.max(2.5,K(4)),$=[];k.forEach(function(Mt){var kt=$[$.length-1];if(kt&&kt.type===Mt.type){kt.t1=Mt.t1,kt.starts=kt.starts.concat(Mt.starts);return}$.push({t0:Mt.t0,t1:Mt.t1,type:Mt.type,line:Mt.line,starts:Mt.starts.slice()})});var It=function(Mt){return Mt.type==="chart"||Mt.type==="climax"};for(N=1;N<$.length-1;N++)!It($[N])&&$[N-1].type==="chart"&&$[N+1].type==="chart"&&$[N].t1-$[N].t0<Lt&&($[N-1].t1=$[N+1].t1,$.splice(N,2),N--);var Xt=function(Mt){return Mt&&(Mt.type==="lyric"||Mt.type==="calm"||Mt.type==="sing")};for(N=0;N<$.length;N++){var bt=$[N];bt.type!=="gap"||bt.t1-bt.t0>=H||(Xt($[N-1])?($[N-1].t1=bt.t1,$.splice(N,1),N--):Xt($[N+1])&&($[N+1].t0=bt.t0,$.splice(N,1),N--))}for(N=1;N<$.length;N++)$[N].type===$[N-1].type&&$[N].type!=="climax"&&($[N-1].t1=$[N].t1,$[N-1].starts=$[N-1].starts.concat($[N].starts),$.splice(N,1),N--);for(var Bt=0,qt=!0;qt&&Bt<200;Bt++){for(qt=!1,N=0;N<$.length;N++){var Gt=$[N];if(!(It(Gt)||Gt.t1-Gt.t0>=H||$.length===1)){var Zt=$[N-1],ue=$[N+1];Zt&&!It(Zt)?(Zt.t1=Gt.t1,Zt.starts=Zt.starts.concat(Gt.starts)):ue&&!It(ue)?(ue.t0=Gt.t0,ue.starts=Gt.starts.concat(ue.starts)):Zt?Zt.t1=Gt.t1:ue.t0=Gt.t0,$.splice(N,1),qt=!0;break}}for(N=1;N<$.length;N++)$[N].type===$[N-1].type&&$[N].type!=="climax"&&($[N-1].t1=$[N].t1,$[N-1].starts=$[N-1].starts.concat($[N].starts),$.splice(N,1),N--,qt=!0)}for(N=1;N<$.length;N++){var ve=E($[N].t0);ve>$[N-1].t0+.2&&ve<$[N].t1-.2?($[N-1].t1=ve,$[N].t0=ve):$[N].t0=$[N-1].t1}var ne=[];$.forEach(function(Mt){if(It(Mt)||Mt.t1-Mt.t0<=G){ne.push(_e(Mt,Mt.t0,Mt.t1,0));return}for(var kt=Mt.starts.map(E).filter(function(vt){return vt>Mt.t0+H-.001&&vt<Mt.t1-H+.001}),Vt=Mt.t0,L=0;Mt.t1-Vt>G;){var T=kt.filter(function(vt){return vt>=Vt+H-.001&&vt<=Vt+G+.001}),V=T.length?T[T.length-1]:E(Vt+G);if(V<=Vt+.5||Mt.t1-V<H*.75)break;ne.push(_e(Mt,Vt,V,L++)),Vt=V}ne.push(_e(Mt,Vt,Mt.t1,L))});function _e(Mt,kt,Vt,L){return{t0:kt,t1:Vt,type:Mt.type,line:Mt.line,part:L}}var fe=0,we="",be=["pan","push","low"],$t=[t.tunnel,t.lasers,t.eq,t.kaleido];ne.forEach(function(Mt,kt){var Vt,L,T="",V=(fe>>1)%2,vt;if(Mt.type==="chart")Vt=L={m:"chart"};else if(Mt.type==="climax"){var mt=Z.some(function(yt){return yt.type==="chart"&&yt.t0<Mt.t1&&yt.t1>Mt.t0});Vt={m:"crowd"},L=mt?{m:"chart"}:{m:"vj",vj:t.burst},T="crane"}else if(Mt.type==="sing")vt={m:"crowd"},T=Mt.part%2?"pan":"crane",Vt=V?vt:{m:"lyric"},L=V?{m:"lyric"}:vt,fe++;else if(Mt.type==="lyric"||Mt.type==="calm")vt=fe%2?{m:"vj",vj:Mt.type==="calm"?t.kaleido:$t[(fe>>1)%4]}:{m:"crowd"},Vt=V?vt:{m:"lyric"},L=V?{m:"lyric"}:vt,fe++;else if(Mt.type==="outro")Vt={m:"crowd"},L={m:"vj",vj:t.eq},T="crane",Mt.part%2&&(Vt={m:"vj",vj:t.kaleido},L={m:"crowd"},T="pan");else{var Dt=Mt.type==="intro"?Mt.part%2?t.tunnel:t.kaleido:Mt.part%2?t.lasers:t.eq;Vt=Mt.part%2?{m:"crowd"}:{m:"vj",vj:Dt},L=Mt.part%2?{m:"vj",vj:Dt}:{m:"crowd"}}(Vt.m==="crowd"||L.m==="crowd")&&!T&&(T=be[h(kt*31+fe)%3],T===we&&(T=be[(be.indexOf(T)+1)%3])),T&&(we=T);var Ft=ne[kt-1];Mt.tr=Ft?Mt.type==="climax"?"flash":Mt.type==="chart"?"glitch":Ft.type==="chart"||Ft.type==="climax"?"wipe":Mt.type==="calm"||w.ballad?"fade":fe%4===3?"wipe":"cut":"cut",Mt.L=Vt,Mt.R=L,Mt.cam=T,Mt.looks=a[Mt.type==="lyric"&&(fe>>1)%2?"lyric2":Mt.type]||a.idle});var B=[],Ht=Math.min(20,F*.15),Wt=function(Mt){var kt={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[Mt.type]||0,Vt=(Mt.t0+Mt.t1)/2/F;return kt+(Vt>.3&&Vt<.75?1:0)+Math.min(1,(Mt.t1-Mt.t0)/G)*.5},te=ne.map(function(Mt,kt){return{s:Mt,idx:kt}}).filter(function(Mt){var kt=Mt.s;return kt.type!=="climax"&&(kt.L.m==="crowd"||kt.R.m==="crowd")&&kt.t1-kt.t0>=Math.min(H,4)&&kt.t0>=Ht}).sort(function(Mt,kt){return Wt(kt.s)-Wt(Mt.s)||Mt.s.t0-kt.s.t0});if(te[0]&&B.push(te[0].idx),F>150){var zt=te.filter(function(Mt){return Math.abs(Mt.s.t0-te[0].s.t0)>=60})[0];zt&&B.push(zt.idx)}return B.forEach(function(Mt){ne[Mt].cam="you"}),{dur:F,segs:ne,you:B.sort(function(Mt,kt){return Mt-kt})}}function g(w,d){var v=w.segs,y=0,D=v.length-1;if(!v.length)return-1;if(d<v[0].t0)return 0;for(;y<D;){var E=y+D+1>>1;v[E].t0<=d?y=E:D=E-1}return y}var b=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function S(w){var d=Math.floor(w/8),v=b[c(d,b.length)];return{key:d,t0:d*8,t1:d*8+8,type:"idle",L:v.L,R:v.R,cam:v.cam,tr:v.tr,line:-1,looks:a.idle}}function M(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:u,kindOf:f,notes:_,plan:x,at:g,idle:S,standby:M}})});var Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},np=0,Cu=1,ip=2;var va=1,sp=2,jr=3,Fn=0,Yn=1,Je=2,ms=0,Qr=1,dn=2,Ru=3,Pu=4,gc=5;var gs=100,rp=101,op=102,ap=103,lp=104,cp=200,to=201,hp=202,up=203,Iu=204,Lu=205,fp=206,dp=207,pp=208,xc=209,mp=210,gp=211,xp=212,vp=213,yp=214,Ul=0,Fl=1,Ol=2,Fr=3,Bl=4,zl=5,kl=6,Gl=7,vc=0,_p=1,Mp=2,Ki=0,Du=1,Nu=2,Uu=3,ya=4,Fu=5,Ou=6,Bu=7;var zu=300,ar=301,eo=302,yc=303,_c=304,bi=1e3,Yi=1001,Vl=1002,Vn=1003,bp=1004;var _a=1005;var Hn=1006,Mc=1007;var xs=1008;var ri=1009,ku=1010,Gu=1011,no=1012,bc=1013,ki=1014,Ei=1015,Gi=1016,Sc=1017,wc=1018,lr=1020,Vu=35902,Hu=35899,Wu=1021,Xu=1022,Vi=1023,fs=1026,vs=1027,Tc=1028,Ac=1029,Ws=1030,Ec=1031;var Cc=1033,Ma=33776,ba=33777,Sa=33778,wa=33779,Rc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Uc=37496,Fc=37488,Oc=37489,Ta=37490,Bc=37491,zc=37808,kc=37809,Gc=37810,Vc=37811,Hc=37812,Wc=37813,Xc=37814,Yc=37815,qc=37816,Zc=37817,Kc=37818,$c=37819,Jc=37820,jc=37821,Qc=36492,th=36494,eh=36495,nh=36283,ih=36284,Aa=36285,sh=36286;var ko=2300,Hl=2301,Dl=2302,mu=2303,gu=2400,xu=2401,vu=2402;var Sp=3200;var io=0,wp=1,ys="",Ke="srgb",Go="srgb-linear",Vo="linear",sn="srgb";var Nl=7680;var Tp=519,Ap=512,Ep=513,Cp=514,Yu=515,Rp=516,Pp=517,qu=518,Zu=519,Ku=35044;var $u="300 es",Mi=2e3,Or=2001;function pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=Ho("canvas");return i.style.display="block",i}var gd={},Br=null;function Wo(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}function Lp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=Lp(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ee(...i){i=Lp(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Uo(...i){let t=i.join(" ");t in gd||(gd[t]=!0,Ae(...i))}function Dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Np={[Ul]:Ul,[Ol]:kl,[Bl]:Bl,[Fr]:zl,[Fl]:Fl,[kl]:Ol,[Gl]:Gl,[zl]:Fr},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,Fo=Math.PI/180,zr=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function Ju(i,t){return(i%t+t)%t}function gg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xg(i,t,e){return i!==t?(e-i)/(t-i):0}function Oo(i,t,e){return(1-e)*i+e*t}function vg(i,t,e,n){return Oo(i,t,1-Math.exp(-e*n))}function yg(i,t=1){return t-Math.abs(Ju(i,t*2)-t)}function _g(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Sg(i,t){return i+Math.random()*(t-i)}function wg(i){return i*(.5-Math.random())}function Tg(i){i!==void 0&&(xd=i);let t=xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ag(i){return i*Fo}function Eg(i){return i*zr}function Cg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(i,t){if(t.constructor===Float32Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tf(i,t){if(t.constructor===Float32Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _n={DEG2RAD:Fo,RAD2DEG:zr,generateUUID:_s,clamp:Oe,euclideanModulo:Ju,mapLinear:gg,inverseLerp:xg,lerp:Oo,damp:vg,pingpong:yg,smoothstep:_g,smootherstep:Mg,randInt:bg,randFloat:Sg,randFloatSpread:wg,seededRandom:Tg,degToRad:Ag,radToDeg:Eg,isPowerOfTwo:Cg,ceilPowerOfTwo:Rg,floorPowerOfTwo:ju,setQuaternionFromProperEuler:Pg,normalize:tf,denormalize:Qu},af=class af{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};af.prototype.isVector2=!0;var re=af,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==m){let x=l*u+c*p+h*m+f*_;x<0&&(u=-u,p=-p,m=-m,_=-_,x=-x);let g=1-a;if(x<.9995){let b=Math.acos(x),S=Math.sin(b);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S,l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,f=f*g+_*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,f=f*g+_*a;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lf=class lf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lf.prototype.isVector3=!0;var W=lf,Xh=new W,vd=new Tn,cf=class cf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],_=s[0],x=s[3],g=s[6],b=s[1],S=s[4],M=s[7],w=s[2],d=s[5],v=s[8];return r[0]=o*_+a*b+l*w,r[3]=o*x+a*S+l*d,r[6]=o*g+a*M+l*v,r[1]=c*_+h*b+f*w,r[4]=c*x+h*S+f*d,r[7]=c*g+h*M+f*v,r[2]=u*_+p*b+m*w,r[5]=u*x+p*S+m*d,r[8]=u*g+p*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return Uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return Uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cf.prototype.isMatrix3=!0;var Ie=cf,Yh=new Ie,yd=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ig(){let i={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===sn&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Go]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:sn,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var Ve=Ig();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,Wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=Ho("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lg=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qh(s[o].image)):r.push(qh(s[o]))}else r=qh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var Dg=0,Zh=new W,Xn=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=Hn,o=xs,a=Vi,l=ri,c=i.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=_s(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=zu;Xn.DEFAULT_ANISOTROPY=1;var hf=class hf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(p+1)/2,w=(g+1)/2,d=(h+u)/4,v=(f+_)/4,y=(m+x)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=d/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=d/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=y/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-m)*(x-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-m)/b,this.y=(f-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hf.prototype.isVector4=!0;var Qe=hf,Xl=class extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var mc=class mc{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,x)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=m,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u+_*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ng,t,Ug)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ds.crossVectors(n,ui),Ds.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ds.crossVectors(n,ui)),Ds.normalize(),rl.crossVectors(ui,Ds),s[0]=Ds.x,s[4]=rl.x,s[8]=ui.x,s[1]=Ds.y,s[5]=rl.y,s[9]=ui.y,s[2]=Ds.z,s[6]=rl.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],_=n[6],x=n[10],g=n[14],b=n[3],S=n[7],M=n[11],w=n[15],d=s[0],v=s[4],y=s[8],D=s[12],E=s[1],I=s[5],F=s[9],K=s[13],P=s[2],H=s[6],G=s[10],Z=s[14],pt=s[3],nt=s[7],k=s[11],N=s[15];return r[0]=o*d+a*E+l*P+c*pt,r[4]=o*v+a*I+l*H+c*nt,r[8]=o*y+a*F+l*G+c*k,r[12]=o*D+a*K+l*Z+c*N,r[1]=h*d+f*E+u*P+p*pt,r[5]=h*v+f*I+u*H+p*nt,r[9]=h*y+f*F+u*G+p*k,r[13]=h*D+f*K+u*Z+p*N,r[2]=m*d+_*E+x*P+g*pt,r[6]=m*v+_*I+x*H+g*nt,r[10]=m*y+_*F+x*G+g*k,r[14]=m*D+_*K+x*Z+g*N,r[3]=b*d+S*E+M*P+w*pt,r[7]=b*v+S*I+M*H+w*nt,r[11]=b*y+S*F+M*G+w*k,r[15]=b*D+S*K+M*Z+w*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],_=t[7],x=t[11],g=t[15],b=l*p-c*u,S=a*p-c*f,M=a*u-l*f,w=o*p-c*h,d=o*u-l*h,v=o*f-a*h;return e*(_*b-x*S+g*M)-n*(m*b-x*w+g*d)+s*(m*S-_*w+g*v)-r*(m*M-_*d+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],_=t[13],x=t[14],g=t[15],b=e*a-n*o,S=e*l-s*o,M=e*c-r*o,w=n*l-s*a,d=n*c-r*a,v=s*c-r*l,y=h*_-f*m,D=h*x-u*m,E=h*g-p*m,I=f*x-u*_,F=f*g-p*_,K=u*g-p*x,P=b*K-S*F+M*I+w*E-d*D+v*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(a*K-l*F+c*I)*H,t[1]=(s*F-n*K-r*I)*H,t[2]=(_*v-x*d+g*w)*H,t[3]=(u*d-f*v-p*w)*H,t[4]=(l*E-o*K-c*D)*H,t[5]=(e*K-s*E+r*D)*H,t[6]=(x*M-m*v-g*S)*H,t[7]=(h*v-u*M+p*S)*H,t[8]=(o*F-a*E+c*y)*H,t[9]=(n*E-e*F-r*y)*H,t[10]=(m*d-_*M+g*b)*H,t[11]=(f*M-h*d-p*b)*H,t[12]=(a*D-o*I-l*y)*H,t[13]=(e*I-n*D+s*y)*H,t[14]=(_*S-m*w-x*b)*H,t[15]=(h*w-f*S+u*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,m=r*f,_=o*h,x=o*f,g=a*f,b=l*c,S=l*h,M=l*f,w=n.x,d=n.y,v=n.z;return s[0]=(1-(_+g))*w,s[1]=(p+M)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(p-M)*d,s[5]=(1-(u+g))*d,s[6]=(x+b)*d,s[7]=0,s[8]=(m+S)*v,s[9]=(x-b)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fi.copy(this);let c=1/o,h=1/a,f=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,e.setFromRotationMatrix(Fi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Mi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Mi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Mi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};mc.prototype.isMatrix4=!0;var Ce=mc,xr=new W,Fi=new Ce,Ng=new W(0,0,0),Ug=new W(1,1,1),Ds=new W,rl=new W,ui=new W,Md=new Ce,bd=new Tn,Si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fg=0,Sd=new W,vr=new Tn,rs=new Ce,ol=new W,To=new W,Og=new W,Bg=new Tn,wd=new W(1,0,0),Td=new W(0,1,0),Ad=new W(0,0,1),Ed={type:"added"},zg={type:"removed"},yr={type:"childadded",child:null},Kh={type:"childremoved",child:null},cn=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Si,n=new Tn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Ie}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return Sd.copy(t).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ol.copy(t):ol.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(To,ol,this.up):rs.lookAt(ol,To,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(rs),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),yr.child=t,this.dispatchEvent(yr),yr.child=null):Ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zg),Kh.child=t,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,Og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Bg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};cn.DEFAULT_UP=new W(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),g=this._getHandJoint(c,_);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},al={h:0,s:0,l:0};function $h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=Ju(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$h(o,r,t+1/3),this.g=$h(o,r,t),this.b=$h(o,r,t-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Ve.workingToColorSpace(Jn.copy(this),t),Math.round(Oe(Jn.r*255,0,255))*65536+Math.round(Oe(Jn.g*255,0,255))*256+Math.round(Oe(Jn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.workingToColorSpace(Jn.copy(this),e);let n=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=Ke){Ve.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,n=Jn.g,s=Jn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(al);let n=Oo(Ns.h,al.h,e),s=Oo(Ns.s,al.s,e),r=Oo(Ns.l,al.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Qt;Qt.NAMES=Up;var Yo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qo=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new W,os=new W,Jh=new W,as=new W,_r=new W,Mr=new W,Cd=new W,jh=new W,Qh=new W,tu=new W,eu=new Qe,nu=new Qe,iu=new Qe,hs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Oi.subVectors(s,e),os.subVectors(n,e),Jh.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(os),l=Oi.dot(Jh),c=os.dot(os),h=os.dot(Jh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,n),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,n,s){return Oi.subVectors(n,e),os.subVectors(t,e),Oi.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Oi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),Mr.subVectors(r,n),jh.subVectors(t,n);let l=_r.dot(jh),c=Mr.dot(jh);if(l<=0&&c<=0)return e.copy(n);Qh.subVectors(t,s);let h=_r.dot(Qh),f=Mr.dot(Qh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(_r,o);tu.subVectors(t,r);let p=_r.dot(tu),m=Mr.dot(tu);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Mr,a);let x=h*m-p*f;if(x<=0&&f-h>=0&&p-m>=0)return Cd.subVectors(r,s),a=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Cd,a);let g=1/(x+_+u);return o=_*g,a=u*g,e.copy(n).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ll.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)),ll.applyMatrix4(t.matrixWorld),this.union(ll)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ao),cl.subVectors(this.max,Ao),br.subVectors(t.a,Ao),Sr.subVectors(t.b,Ao),wr.subVectors(t.c,Ao),Us.subVectors(Sr,br),Fs.subVectors(wr,Sr),Qs.subVectors(br,wr);let e=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-Qs.z,Qs.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,Qs.z,0,-Qs.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-Qs.y,Qs.x,0];return!su(e,br,Sr,wr,cl)||(e=[1,0,0,0,1,0,0,0,1],!su(e,br,Sr,wr,cl))?!1:(hl.crossVectors(Us,Fs),e=[hl.x,hl.y,hl.z],su(e,br,Sr,wr,cl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new W,new W,new W,new W,new W,new W,new W,new W],Bi=new W,ll=new qi,br=new W,Sr=new W,wr=new W,Us=new W,Fs=new W,Qs=new W,Ao=new W,cl=new W,hl=new W,tr=new W;function su(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pn=new W,ul=new re,Gg=0,In=class extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.array)}};var Zo=class extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vg=new qi,Eo=new W,ru=new W,ds=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Eo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(ru)),this.expandByPoint(Eo.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hg=0,_i=new Ce,ou=new cn,Tr=new W,fi=new qi,Co=new qi,Gn=new W,gn=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pg(t)?Ko:Zo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(Gn.addVectors(fi.min,Co.min),fi.expandByPoint(Gn),Gn.addVectors(fi.max,Co.max),fi.expandByPoint(Gn)):(fi.expandByPoint(Co.min),fi.expandByPoint(Co.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gn.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(t,c),Gn.add(Tr)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new W,l[D]=new W;let h=new W,f=new W,u=new W,p=new re,m=new re,_=new re,x=new W,g=new W;function b(D,E,I){c[D]=c[E]=c[I]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),f.sub(h),u.sub(h),m.sub(p),_.sub(p);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(F),a[D].add(x),a[E].add(x),a[I].add(x),l[D].add(g),l[E].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,E=S.length;D<E;++D){let I=S[D],F=I.start,K=I.count;for(let P=F,H=F+K;P<H;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new W,w=new W,d=new W,v=new W;function y(D){d.fromBufferAttribute(s,D),v.copy(d);let E=a[D];M.copy(E),M.sub(d.multiplyScalar(d.dot(E))).normalize(),w.crossVectors(v,E);let F=w.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,E=n.count;D<E;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new In(u,h,f)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ti=new W,$o=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?rh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.data.array)}},au=new W,Wg=new W,Xg=new Ie,di=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=au.subVectors(n,e).cross(Wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xg.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yg=0,wi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Qr,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Lu,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pi=class extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,Ro=new W,Er=new W,Cr=new W,Rr=new re,Po=new re,Fp=new Ce,fl=new W,Io=new W,dl=new W,Pd=new re,lu=new re,Id=new re,Ti=class extends cn{constructor(t=new pi){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new gn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ql(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new $o(n,3,0,!1)),Ar.setAttribute("uv",new $o(n,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new re(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;pl(fl.set(-.5,-.5,0),Cr,o,Er,s,r),pl(Io.set(.5,-.5,0),Cr,o,Er,s,r),pl(dl.set(.5,.5,0),Cr,o,Er,s,r),Pd.set(0,0),lu.set(1,0),Id.set(1,1);let a=t.ray.intersectTriangle(fl,Io,dl,!1,Ro);if(a===null&&(pl(Io.set(-.5,.5,0),Cr,o,Er,s,r),lu.set(0,1),a=t.ray.intersectTriangle(fl,dl,Io,!1,Ro),a===null))return;let l=t.ray.origin.distanceTo(Ro);l<t.near||l>t.far||e.push({distance:l,point:Ro.clone(),uv:hs.getInterpolation(Ro,fl,Io,dl,Pd,lu,Id,new re),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function pl(i,t,e,n,s,r){Rr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Po.x=r*Rr.x-s*Rr.y,Po.y=s*Rr.x+r*Rr.y):Po.copy(Rr),i.copy(t),i.x+=Po.x,i.y+=Po.y,i.applyMatrix4(Fp)}var cs=new W,cu=new W,ml=new W,gl=new W,Bs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cu.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),gl.copy(this.origin).sub(cu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ml),a=gl.dot(this.direction),l=-gl.dot(ml),c=gl.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cu).addScaledVector(ml,u),p}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,_=e.y-o.y,x=e.z-o.z,g=n.x-o.x,b=n.y-o.y,S=n.z-o.z,M=Math.abs(l),w=Math.abs(c),d=Math.abs(h),v,y,D,E,I,F,K,P,H,G,Z,pt;if(M>=w&&M>=d?(D=l,F=f,H=m,pt=g,l>=0?(v=c,y=h,E=u,I=p,K=_,P=x,G=b,Z=S):(v=h,y=c,E=p,I=u,K=x,P=_,G=S,Z=b)):w>=d?(D=c,F=u,H=_,pt=b,c>=0?(v=h,y=l,E=p,I=f,K=x,P=m,G=S,Z=g):(v=l,y=h,E=f,I=p,K=m,P=x,G=g,Z=S)):(D=h,F=p,H=x,pt=S,h>=0?(v=l,y=c,E=f,I=u,K=m,P=_,G=g,Z=b):(v=c,y=l,E=u,I=f,K=_,P=m,G=b,Z=g)),D===0)return null;let nt=v/D,k=y/D,N=1/D,St=E-nt*F,ut=I-k*F,et=K-nt*H,tt=P-k*H,rt=G-nt*pt,Lt=Z-k*pt,$=rt*tt-Lt*et,It=St*Lt-ut*rt,Xt=et*ut-tt*St;if(s){if($<0||It<0||Xt<0)return null}else if(($<0||It<0||Xt<0)&&($>0||It>0||Xt>0))return null;let bt=$+It+Xt;if(bt===0)return null;let Bt=N*($*F+It*H+Xt*pt);return(bt>0?Bt<0:Bt>0)?null:this.at(Bt/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ld=new Ce,er=new Bs,xl=new ds,Dd=new W,vl=new W,yl=new W,_l=new W,hu=new W,Ml=new W,Nd=new W,bl=new W,ce=class extends cn{constructor(t=new gn,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(hu.fromBufferAttribute(f,t),o?Ml.addScaledVector(hu,h):Ml.addScaledVector(hu.sub(e),h))}e.add(Ml)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(xl.containsPoint(er.origin)===!1&&(er.intersectSphere(xl,Dd)===null||er.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(Ld.copy(r).invert(),er.copy(t.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let x=u[m],g=o[x.materialIndex],b=Math.max(x.start,p.start),S=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let M=b,w=S;M<w;M+=3){let d=a.getX(M),v=a.getX(M+1),y=a.getX(M+2);s=Sl(this,g,t,n,c,h,f,d,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=m,g=_;x<g;x+=3){let b=a.getX(x),S=a.getX(x+1),M=a.getX(x+2);s=Sl(this,o,t,n,c,h,f,b,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let x=u[m],g=o[x.materialIndex],b=Math.max(x.start,p.start),S=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let M=b,w=S;M<w;M+=3){let d=M,v=M+1,y=M+2;s=Sl(this,g,t,n,c,h,f,d,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=m,g=_;x<g;x+=3){let b=x,S=x+1,M=x+2;s=Sl(this,o,t,n,c,h,f,b,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function qg(i,t,e,n,s,r,o,a){let l;if(t.side===Yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fn,a),l===null)return null;bl.copy(a),bl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bl);return c<e.near||c>e.far?null:{distance:c,point:bl.clone(),object:i}}function Sl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,vl),i.getVertexPosition(l,yl),i.getVertexPosition(c,_l);let h=qg(i,t,e,n,vl,yl,_l,Nd);if(h){let f=new W;hs.getBarycoord(Nd,vl,yl,_l,f),s&&(h.uv=hs.getInterpolatedAttribute(s,a,l,c,f,new re)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,l,c,f,new re)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};hs.getNormal(vl,yl,_l,u.normal),h.face=u,h.barycoord=f}return h}var ir=class extends Xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Vn,h=Vn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends In{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new Ce,Ud=new Ce,wl=[],Fd=new qi,Zg=new Ce,Lo=new ce,Do=new ds,yn=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $e(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Fd.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Do.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Do)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),t.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Ud.multiplyMatrices(n,Pr),Lo.matrixWorld=Ud,Lo.raycast(t,wl);for(let o=0,a=wl.length;o<a;o++){let l=wl[o];l.instanceId=r,l.object=this,e.push(l)}wl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $e(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,Tc,Ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new ds,Kg=new re(.5,.5),Tl=new W,Zi=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],x=r[10],g=r[11],b=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,g-m,w-b).normalize(),s[1].setComponents(c+o,p+h,g+m,w+b).normalize(),s[2].setComponents(c+a,p+f,g+_,w+S).normalize(),s[3].setComponents(c-a,p-f,g-_,w-S).normalize(),n)s[4].setComponents(l,u,x,M).normalize(),s[5].setComponents(c-l,p-u,g-x,w-M).normalize();else if(s[4].setComponents(c-l,p-u,g-x,w-M).normalize(),e===Mi)s[5].setComponents(c+l,p+u,g+x,w+M).normalize();else if(e===Or)s[5].setComponents(l,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=Kg.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tl.x=s.normal.x>0?t.max.x:t.min.x,Tl.y=s.normal.y>0?t.max.y:t.min.y,Tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new Ce,Zl=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hr=class extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bd=new Ce,yu=new Bs,Al=new ds,El=new W,sr=class extends cn{constructor(t=new gn,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,t.ray.intersectsSphere(Al)===!1)return;Bd.copy(s).invert(),yu.copy(t.ray).applyMatrix4(Bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,_=p;m<_;m++){let x=c.getX(m);El.fromBufferAttribute(f,x),zd(El,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,_=p;m<_;m++)El.fromBufferAttribute(f,m),zd(El,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zd(i,t,e,n,s,r,o){let a=yu.distanceSqToPoint(i);if(a<e){let l=new W;yu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends Xn{constructor(t=[],e=ar,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hn=class extends Xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Xn{constructor(t,e,n=ki,s,r,o,a=Vn,l=Vn,c,h=fs,f=1){if(h!==fs&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jo=class extends ps{constructor(t,e=ki,n=ar,s,r,o=Vn,a=Vn,l,c=fs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(f,2));function m(_,x,g,b,S,M,w,d,v,y,D){let E=M/v,I=w/y,F=M/2,K=w/2,P=d/2,H=v+1,G=y+1,Z=0,pt=0,nt=new W;for(let k=0;k<G;k++){let N=k*I-K;for(let St=0;St<H;St++){let ut=St*E-F;nt[_]=ut*b,nt[x]=N*S,nt[g]=P,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[x]=0,nt[g]=d>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(St/v),f.push(1-k/y),Z+=1}}for(let k=0;k<y;k++)for(let N=0;N<v;N++){let St=u+N+H*k,ut=u+N+H*(k+1),et=u+(N+1)+H*(k+1),tt=u+(N+1)+H*k;l.push(St,ut,tt),l.push(ut,et,tt),pt+=6}a.addGroup(p,pt,D),p+=pt,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var un=class i extends gn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,_=[],x=n/2,g=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(p,2));function b(){let M=new W,w=new W,d=0,v=(e-t)/n;for(let y=0;y<=r;y++){let D=[],E=y/r,I=E*(e-t)+t;for(let F=0;F<=s;F++){let K=F/s,P=K*l+a,H=Math.sin(P),G=Math.cos(P);w.x=I*H,w.y=-E*n+x,w.z=I*G,f.push(w.x,w.y,w.z),M.set(H,v,G).normalize(),u.push(M.x,M.y,M.z),p.push(K,1-E),D.push(m++)}_.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let E=_[D][y],I=_[D+1][y],F=_[D+1][y+1],K=_[D][y+1];(t>0||D!==0)&&(h.push(E,I,K),d+=3),(e>0||D!==r-1)&&(h.push(I,F,K),d+=3)}c.addGroup(g,d,0),g+=d}function S(M){let w=m,d=new re,v=new W,y=0,D=M===!0?t:e,E=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,x*E,0),u.push(0,E,0),p.push(.5,.5),m++;let I=m;for(let F=0;F<=s;F++){let P=F/s*l+a,H=Math.cos(P),G=Math.sin(P);v.x=D*G,v.y=x*E,v.z=D*H,f.push(v.x,v.y,v.z),u.push(0,E,0),d.x=H*.5+.5,d.y=G*.5*E+.5,p.push(d.x,d.y),m++}for(let F=0;F<s;F++){let K=w+F,P=I+F;M===!0?h.push(P,P+1,K):h.push(P+1,P,K),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class i extends un{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new re:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Ce;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new re){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends Wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var kd=new W,Gd=new W,uu=new ef,fu=new ef,du=new ef,$l=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gd.subVectors(s[0],s[1]).add(s[0]),c=Gd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),x<1e-4&&(x=_),uu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,x),fu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,x),du.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,x)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),fu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),du.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(uu.calc(l),fu.calc(l),du.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function $g(i,t){let e=1-i;return e*e*t}function Jg(i,t){return 2*(1-i)*i*t}function jg(i,t){return i*i*t}function Bo(i,t,e,n){return $g(i,t)+Jg(i,e)+jg(i,n)}function Qg(i,t){let e=1-i;return e*e*e*t}function tx(i,t){let e=1-i;return 3*e*e*i*t}function ex(i,t){return 3*(1-i)*i*i*t}function nx(i,t){return i*i*i*t}function zo(i,t,e,n,s){return Qg(i,t)+tx(i,e)+ex(i,n)+nx(i,s)}var ea=class extends mi{constructor(t=new re,e=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new re){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends mi{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y),zo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends mi{constructor(t=new re,e=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new re){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new re){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends mi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends mi{constructor(t=new re,e=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new re){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends mi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y),Bo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new re){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Vd(a,l.x,c.x,h.x,f.x),Vd(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new re().fromArray(s))}return this}},Hd=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:$l,CubicBezierCurve:ea,CubicBezierCurve3:Jl,EllipseCurve:Wr,LineCurve:na,LineCurve3:jl,QuadraticBezierCurve:ia,QuadraticBezierCurve3:Ql,SplineCurve:sa}),tc=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new re,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new na(this.currentPoint.clone(),new re(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ia(this.currentPoint.clone(),new re(t,e),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ea(this.currentPoint.clone(),new re(t,e),new re(n,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Wr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xr=class extends ra{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}};function ix(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Op(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=lx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],m=i[u+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return oa(r,o,e,a,l,c,0),o}function Op(i,t,e,n,s){let r;if(s===yx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Wd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Wd(o/n|0,i[o],i[o+1],r);return r&&Yr(r,r.next)&&(la(r),r=r.next),r}function rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yr(e,e.next)||wn(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rx(i,n,s,r):sx(i)){t.push(l.i,i.i,c.i),la(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ox(rr(i),t),oa(i,t,e,n,s,r,2)):o===2&&ax(i,t,e,n,s,r):oa(rr(i),t,e,n,s,r,1);break}}}function sx(i){let t=i.prev,e=i,n=i.next;if(wn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&No(s,a,r,l,o,c,m.x,m.y)&&wn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(wn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),m=Math.min(h,f,u),_=Math.max(a,l,c),x=Math.max(h,f,u),g=_u(p,m,t,e,n),b=_u(_,x,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=b;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=x&&S!==s&&S!==o&&No(a,h,l,f,c,u,S.x,S.y)&&wn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=_&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&No(a,h,l,f,c,u,M.x,M.y)&&wn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=_&&S.y>=m&&S.y<=x&&S!==s&&S!==o&&No(a,h,l,f,c,u,S.x,S.y)&&wn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=b;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&No(a,h,l,f,c,u,M.x,M.y)&&wn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ox(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Yr(n,s)&&zp(n,e,e.next,s)&&aa(n,s)&&aa(s,n)&&(t.push(n.i,e.i,s.i),la(e),la(e.next),e=i=s),e=e.next}while(e!==i);return rr(e)}function ax(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gx(o,a)){let l=kp(o,a);o=rr(o,o.next),l=rr(l,l.next),oa(o,t,e,n,s,r,0),oa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function lx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Op(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mx(c))}s.sort(cx);for(let r=0;r<s.length;r++)e=hx(s[r],e);return e}function cx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hx(i,t){let e=ux(i,t);if(!e)return t;let n=kp(e,i);return rr(n,n.next),rr(e,e.next)}function ux(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Yr(i,e))return e;do{if(Yr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);aa(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&fx(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function fx(i,t){return wn(i.prev,i,t.prev)<0&&wn(t.next,i,i.next)<0}function dx(i,t,e,n){let s=i;do s.z===0&&(s.z=_u(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,px(s)}function px(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _u(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function No(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Bp(i,t,e,n,s,r,o,a)}function gx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xx(i,t)&&(aa(i,t)&&aa(t,i)&&vx(i,t)&&(wn(i.prev,i,t.prev)||wn(i,t.prev,t))||Yr(i,t)&&wn(i.prev,i,i.next)>0&&wn(t.prev,t,t.next)>0)}function wn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yr(i,t){return i.x===t.x&&i.y===t.y}function zp(i,t,e,n){let s=Rl(wn(i,t,e)),r=Rl(wn(i,t,n)),o=Rl(wn(e,n,i)),a=Rl(wn(e,n,t));return!!(s!==r&&o!==a||s===0&&Cl(i,e,t)||r===0&&Cl(i,n,t)||o===0&&Cl(e,i,n)||a===0&&Cl(e,t,n))}function Cl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rl(i){return i>0?1:i<0?-1:0}function xx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return wn(i.prev,i,i.next)<0?wn(i,t,i.next)>=0&&wn(i,i.prev,t)>=0:wn(i,t,i.prev)<0||wn(i,i.next,t)<0}function vx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kp(i,t){let e=Mu(i.i,i.x,i.y),n=Mu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wd(i,t,e,n){let s=Mu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bu=class{static triangulate(t,e,n=2){return ix(t,e,n)}},Ur=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xd(t),Yd(n,t);let o=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Yd(n,e[l]);let a=bu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Le=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],_=[],x=[];for(let g=0;g<h;g++){let b=g*u-o;for(let S=0;S<c;S++){let M=S*f-r;m.push(M,-b,0),_.push(0,0,1),x.push(S/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let S=b+c*g,M=b+c*(g+1),w=b+1+c*(g+1),d=b+1+c*g;p.push(S,M,d),p.push(M,w,d)}this.setIndex(p),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ca=class i extends gn{constructor(t=new Xr([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,m=u.holes;Ur.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,g=m.length;x<g;x++){let b=m[x];Ur.isClockWise(b)===!0&&(m[x]=b.reverse())}let _=Ur.triangulateShape(p,m);for(let x=0,g=m.length;x<g;x++){let b=m[x];p=p.concat(b)}for(let x=0,g=p.length;x<g;x++){let b=p[x];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let x=0,g=_.length;x<g;x++){let b=_[x],S=b[0]+f,M=b[1]+f,w=b[2]+f;n.push(S,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _x(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function _x(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ha=class i extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,u=new W,p=[],m=[],_=[],x=[];for(let g=0;g<=n;g++){let b=[],S=g/n,M=o+S*a,w=t*Math.cos(M),d=Math.sqrt(t*t-w*w),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let D=y/e,E=s+D*r;f.x=-d*Math.cos(E),f.y=w,f.z=d*Math.sin(E),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),x.push(D+v,1-S),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let S=h[g][b+1],M=h[g][b],w=h[g+1][b],d=h[g+1][b+1];(g!==0||o>0)&&p.push(S,M,d),(g!==n-1||l<Math.PI)&&p.push(M,w,d)}this.setIndex(p),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qd(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function jn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function qd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}var Gp={clone:cr,merge:jn},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=Sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Mx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ec=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Un=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fn=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nc=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},or=class extends wi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Qt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ir(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=t,a=2*e-n;break;case vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:o=t,l=2*n-e;break;case vu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,x=_*m,g=-u*x+2*u*_-u*m,b=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*m+1,S=(-1-p)*x+(1.5+p)*_+.5*m,M=p*x-p*_;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+b*o[c+w]+S*o[l+w]+M*o[f+w];return r}},rc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},oc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*_+o[l+x]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let _=o[c+m],x=o[l+m],g=p*u+m*2,b=f[g],S=f[g+1],M=t*u+m*2,w=h[M],d=h[M+1],v=Tx(n,e,b,w,s);r[m]=Vp(v,_,S,d,x)}return r}};function Vp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Vp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=wx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Pl(t.settings)&&(n.settings={inTangents:Ir(t.settings.inTangents,Array),outTangents:Ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Dl:e=this.InterpolantFactoryMethodSmooth;break;case mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Pl(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Pl(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&mg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Hl;var ks=class extends gi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=ko;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="color";var cc=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="number";var hc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ua=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends gi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=ko;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new fc,dc=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fa=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pu=new Ce,$d=new W,Jd=new W,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Il=new W,Ll=new Tn,Xi=new W,pa=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Il,Ll,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Il,Ll,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new W,jd=new re,Qd=new re,Nn=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Qd),e.subVectors(Qd,jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Su=class extends da{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},Zr=class extends qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ma=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends da{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ai=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lr=-90,Dr=1,$r=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let l=new Nn(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let c=new Nn(Lr,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pc=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sf="\\[\\]\\.:\\/",Ax=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",Ex="[^"+sf.replace("\\.","")+"]",Cx=/((?:WC+[\/:])*)/.source.replace("WC",rf),Rx=/(WCOD+)?/.source.replace("WCOD",Ex),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),Lx=new RegExp("^"+Cx+Rx+Px+Ix+"$"),Dx=["material","materials","bones","map"],Tu=class{constructor(t,e,n){let s=n||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ax,"")}static parseTrackName(t){let e=Lx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Tu;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FS=new Float32Array(1);var tp=new Ce,ga=class{constructor(t,e,n=0,s=1/0){this.ray=new Bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(t,e=!0,n=[]){return Au(t,this,n,e),n.sort(ep),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Au(t[s],this,n,e);return n.sort(ep),n}};function ep(i,t){return i.distance-t.distance}function Au(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Au(r[o],t,e,!0)}}var Jr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uf=class uf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uf.prototype.isMatrix2=!0;var Eu=uf;var xa=class extends zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function of(i,t,e,n){let s=Nx(n);switch(e){case Wu:return i*t;case Tc:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Ws:return i*t*2/s.components*s.byteLength;case Ec:return i*t*2/s.components*s.byteLength;case Xu:return i*t*3/s.components*s.byteLength;case Vi:return i*t*4/s.components*s.byteLength;case Cc:return i*t*4/s.components*s.byteLength;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Nc:case Fc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Ta:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qc:case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Aa:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nx(i){switch(i){case ri:case ku:return{byteLength:1,components:1};case no:case Gu:case Gi:return{byteLength:2,components:1};case Sc:case wc:return{byteLength:2,components:4};case ki:case bc:case Ei:return{byteLength:4,components:1};case Vu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function um(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],_=f[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let _=f[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xx=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$x=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ov=`#define PI 3.141592653589793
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
} // validated`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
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
#endif`,Nv=`uniform sampler2D dfgLUT;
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
}`,Uv=`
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,My=`float getShadowMask() {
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
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform float backgroundBlurriness;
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`#include <common>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:zx,alphamap_pars_fragment:kx,alphatest_fragment:Gx,alphatest_pars_fragment:Vx,aomap_fragment:Hx,aomap_pars_fragment:Wx,batching_pars_vertex:Xx,batching_vertex:Yx,begin_vertex:qx,beginnormal_vertex:Zx,bsdfs:Kx,iridescence_fragment:$x,bumpmap_pars_fragment:Jx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:tv,clipping_planes_vertex:ev,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:sv,color_vertex:rv,common:ov,defaultnormal_vertex:av,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:hv,emissivemap_pars_fragment:uv,colorspace_fragment:fv,colorspace_pars_fragment:dv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Cv,envmap_vertex:vv,fog_vertex:yv,fog_pars_vertex:_v,fog_fragment:Mv,fog_pars_fragment:bv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:wv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Av,lights_pars_begin:Ev,lights_toon_fragment:Rv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Nv,lights_fragment_begin:Uv,lights_fragment_maps:Fv,lights_fragment_end:Ov,lightprobes_pars_fragment:Bv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:Gv,logdepthbuf_vertex:Vv,map_fragment:Hv,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:Yv,metalnessmap_fragment:qv,metalnessmap_pars_fragment:Zv,morphinstance_vertex:Kv,morphcolor_vertex:$v,morphnormal_vertex:Jv,morphtarget_pars_vertex:jv,morphtarget_vertex:Qv,normal_fragment_begin:ty,normal_fragment_maps:ey,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:sy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:ly,iridescence_pars_fragment:cy,opaque_fragment:hy,packing:uy,premultiplied_alpha_fragment:fy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:yy,shadowmap_vertex:_y,shadowmask_pars_fragment:My,skinbase_vertex:by,skinning_pars_vertex:Sy,skinning_vertex:wy,skinnormal_vertex:Ty,specularmap_fragment:Ay,specularmap_pars_fragment:Ey,tonemapping_fragment:Cy,tonemapping_pars_fragment:Ry,transmission_fragment:Py,transmission_pars_fragment:Iy,uv_pars_fragment:Ly,uv_pars_vertex:Dy,uv_vertex:Ny,worldpos_vertex:Uy,background_vert:Fy,background_frag:Oy,backgroundCube_vert:By,backgroundCube_frag:zy,cube_vert:ky,cube_frag:Gy,depth_vert:Vy,depth_frag:Hy,distance_vert:Wy,distance_frag:Xy,equirect_vert:Yy,equirect_frag:qy,linedashed_vert:Zy,linedashed_frag:Ky,meshbasic_vert:$y,meshbasic_frag:Jy,meshlambert_vert:jy,meshlambert_frag:Qy,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:f_,shadow_frag:d_,sprite_vert:p_,sprite_frag:m_},he={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Ji={basic:{uniforms:jn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:jn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:jn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:jn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:jn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:jn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:jn([he.points,he.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:jn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:jn([he.common,he.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:jn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:jn([he.sprite,he.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:jn([he.common,he.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:jn([he.lights,he.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Ji.physical={uniforms:jn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var oh={r:0,b:0,g:0},g_=new Ce,fm=new Ie;fm.set(-1,0,0,0,1,0,0,0,1);function x_(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let M=b.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(b){let S=!1,M=p(b);M===null?x(o,a):M&&M.isColor&&(x(M,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let M=p(S);M&&M.isCubeTexture?(c===void 0&&(c=new ce(new ke(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:cr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,d,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=Ve.getTransfer(M.colorSpace)!==sn,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ce(new Le(2,2),new Ne({name:"BackgroundMaterial",uniforms:cr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(M.colorSpace)!==sn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,S){b.getRGB(oh,nf(i)),e.buffers.color.setClear(oh.r,oh.g,oh.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,x(o,a)},render:m,addToRenderList:_,dispose:g}}function v_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,F,K,P,H){let G=!1,Z=f(I,P,K,F);r!==Z&&(r=Z,c(r.object)),G=p(I,P,K,H),G&&m(I,P,K,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(I,F,K,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,F,K,P){let H=P.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let Z=I.isInstancedMesh===!0?I.id:0,pt=G[Z];pt===void 0&&(pt={},G[Z]=pt);let nt=pt[K.id];nt===void 0&&(nt={},pt[K.id]=nt);let k=nt[H];return k===void 0&&(k=u(l()),nt[H]=k),k}function u(I){let F=[],K=[],P=[];for(let H=0;H<e;H++)F[H]=0,K[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,F,K,P){let H=r.attributes,G=F.attributes,Z=0,pt=K.getAttributes();for(let nt in pt)if(pt[nt].location>=0){let N=H[nt],St=G[nt];if(St===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),N===void 0||N.attribute!==St||St&&N.data!==St.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function m(I,F,K,P){let H={},G=F.attributes,Z=0,pt=K.getAttributes();for(let nt in pt)if(pt[nt].location>=0){let N=G[nt];N===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(N=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(N=I.instanceColor));let St={};St.attribute=N,N&&N.data&&(St.data=N.data),H[nt]=St,Z++}r.attributes=H,r.attributesNum=Z,r.index=P}function _(){let I=r.newAttributes;for(let F=0,K=I.length;F<K;F++)I[F]=0}function x(I){g(I,0)}function g(I,F){let K=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;K[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),H[I]!==F&&(i.vertexAttribDivisor(I,F),H[I]=F)}function b(){let I=r.newAttributes,F=r.enabledAttributes;for(let K=0,P=F.length;K<P;K++)F[K]!==I[K]&&(i.disableVertexAttribArray(K),F[K]=0)}function S(I,F,K,P,H,G,Z){Z===!0?i.vertexAttribIPointer(I,F,K,H,G):i.vertexAttribPointer(I,F,K,P,H,G)}function M(I,F,K,P){_();let H=P.attributes,G=K.getAttributes(),Z=F.defaultAttributeValues;for(let pt in G){let nt=G[pt];if(nt.location>=0){let k=H[pt];if(k===void 0&&(pt==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),pt==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){let N=k.normalized,St=k.itemSize,ut=t.get(k);if(ut===void 0)continue;let et=ut.buffer,tt=ut.type,rt=ut.bytesPerElement,Lt=tt===i.INT||tt===i.UNSIGNED_INT||k.gpuType===bc;if(k.isInterleavedBufferAttribute){let $=k.data,It=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Xt=k.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let bt=0;bt<nt.locationSize;bt++)g(nt.location+bt,$.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let bt=0;bt<nt.locationSize;bt++)x(nt.location+bt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let bt=0;bt<nt.locationSize;bt++)S(nt.location+bt,St/nt.locationSize,tt,N,It*rt,(Xt+St/nt.locationSize*bt)*rt,Lt)}else{if(k.isInstancedBufferAttribute){for(let $=0;$<nt.locationSize;$++)g(nt.location+$,k.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let $=0;$<nt.locationSize;$++)x(nt.location+$);i.bindBuffer(i.ARRAY_BUFFER,et);for(let $=0;$<nt.locationSize;$++)S(nt.location+$,St/nt.locationSize,tt,N,St*rt,St/nt.locationSize*$*rt,Lt)}}else if(Z!==void 0){let N=Z[pt];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(nt.location,N);break;case 3:i.vertexAttrib3fv(nt.location,N);break;case 4:i.vertexAttrib4fv(nt.location,N);break;default:i.vertexAttrib1fv(nt.location,N)}}}}b()}function w(){D();for(let I in n){let F=n[I];for(let K in F){let P=F[K];for(let H in P){let G=P[H];for(let Z in G)h(G[Z].object),delete G[Z];delete P[H]}}delete n[I]}}function d(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let K in F){let P=F[K];for(let H in P){let G=P[H];for(let Z in G)h(G[Z].object),delete G[Z];delete P[H]}}delete n[I.id]}function v(I){for(let F in n){let K=n[F];for(let P in K){let H=K[P];if(H[I.id]===void 0)continue;let G=H[I.id];for(let Z in G)h(G[Z].object),delete G[Z];delete H[I.id]}}}function y(I){for(let F in n){let K=n[F],P=I.isInstancedMesh===!0?I.id:0,H=K[P];if(H!==void 0){for(let G in H){let Z=H[G];for(let pt in Z)h(Z[pt].object),delete Z[pt];delete H[G]}delete K[P],Object.keys(K).length===0&&delete n[F]}}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:d,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:x,disableUnusedAttributes:b}}function y_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function __(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Vi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ri&&v!==Ei&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),d=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:d}}function M_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let b=r?0:n,S=b*4,M=g.clippingState||null;l.value=M,M=h(m,u,S,p);for(let w=0;w!==S;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let _=f!==null?f.length:0,x=null;if(_!==0){if(x=l.value,m!==!0||x===null){let g=p+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<g)&&(x=new Float32Array(g));for(let S=0,M=p;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(b,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var Ra=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:ms});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=Hn),new $r(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wp=256,b_=3,S_=20,dm=256,pm=16,w_=3,T_=new W,A_=new Qt,lh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new ce(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=T_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(A_));let x=new $r(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wp,ju(t))}_fromTexture(t,e){t.mapping===ar||t.mapping===eo?this._setSize(t.image.length===0?Wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xp(t,!1,!1),n=Math.log2(t)-b_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ar||t.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=qp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E_(),this._integrationMaterial=C_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-w_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Xp(i,t,e){return new Ra(i,{minFilter:xs,generateMipmaps:t,type:Gi,colorSpace:Go,depthBuffer:e})}function Pa(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:Yn,blending:ms,depthTest:!1,depthWrite:!1})}function E_(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function C_(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function R_(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S_}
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
	`)}function Yp(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qp(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===yc||p===_c)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Ra(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===yc||p===_c,_=p===ar||p===eo;if(m||_){let x=e.get(u),g=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new lh(i)),x=m?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let b=u.image;return m&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new lh(i)),x=m?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,p){return p===yc?u.mapping=ar:p===_c&&(u.mapping=eo),u}function l(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function I_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Uo("WebGLRenderer: "+n+" extension not supported."),s}}}function L_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function f(m){let _=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let b=_!==null?_.array.length:x.array.length/3-1,S=x.count>=65535?Ko:Zo,M=new S(Math.ceil(b/3)*6,1),w=M.array;if(_!==null){let v=_.array;g=_.version;for(let y=0,D=0;y<b;y+=3){let E=v[y+0],I=v[y+1],F=v[y+2];w[D++]=E,w[D++]=I,w[D++]=I,w[D++]=F,w[D++]=F,w[D++]=E}}else{g=x.version;for(let v=0,y=0;v<b;v+=3){let D=v+0,E=v+1,I=v+2;w[y++]=D,w[y++]=E,w[y++]=E,w[y++]=I,w[y++]=I,w[y++]=D}}M.version=g;let d=r.get(m);d&&t.remove(d),r.set(m,M)}function u(m){let _=r.get(m);if(_){let x=m.index;x!==null&&_.version<x.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function D_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,t,e){let n=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let D=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let d=new Float32Array(M*w*4*f),v=new Xo(d,M,w,f);v.type=Ei,v.needsUpdate=!0;let y=S*4;for(let E=0;E<f;E++){let I=x[E],F=g[E],K=b[E],P=M*w*4*E;for(let H=0;H<I.count;H++){let G=H*y;p===!0&&(s.fromBufferAttribute(I,H),d[P+G+0]=s.x,d[P+G+1]=s.y,d[P+G+2]=s.z,d[P+G+3]=0),m===!0&&(s.fromBufferAttribute(F,H),d[P+G+4]=s.x,d[P+G+5]=s.y,d[P+G+6]=s.z,d[P+G+7]=0),_===!0&&(s.fromBufferAttribute(K,H),d[P+G+8]=s.x,d[P+G+9]=s.y,d[P+G+10]=s.z,d[P+G+11]=K.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new re(M,w)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function F_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var O_={[Du]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function B_(i,t,e,n,s,r){let o=new ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let f=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,f),p=new ma(-1,1,1,-1,0,1),m=null,_=null,x=!1,g,b=null,S=[],M=!1;this.setSize=function(w,d){o.setSize(w,d),a!==null&&a.setSize(w,d),l!==null&&l.setSize(w,d);for(let v=0;v<S.length;v++){let y=S[v];y.setSize&&y.setSize(w,d)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let d=o.width,v=o.height;S.length>0&&a===null&&(a=new ei(d,v,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new ei(d,v,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(D=>D.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new ps(d,v),r===!0&&(c.format=vs,c.type=lr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let D=0;D<S.length;D++){let E=S[D];E.setSize&&E.setSize(d,v),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,d){if(x||w.toneMapping===Ki&&S.length===0)return!1;if(b=d,d!==null){let v=d.width,y=d.height;(o.width!==v||o.height!==y)&&this.setSize(v,y)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ki,!0},this.hasRenderPass=function(){return M},this.end=function(w,d){w.toneMapping=g,x=!0;let v=o,y=a;for(let D=0;D<S.length;D++){let E=S[D];E.enabled!==!1&&(E.render(w,y,v,d),E.needsSwap!==!1&&(v=y,y=y===a?l:a))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,f.defines={},Ve.getTransfer(m)===sn&&(f.defines.SRGB_TRANSFER="");let D=O_[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(b),w.render(u,p),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var mm=new Xn,gm=new ps(1,1),xm=new jo(1),vm=new Xo,ym=new Yl,_m=new Jo,Zp=[],Kp=[],$p=new Float32Array(16),Jp=new Float32Array(9),jp=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function On(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hh(i,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2fv(this.addr,t),Bn(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;i.uniform3fv(this.addr,t),Bn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4fv(this.addr,t),Bn(e,t)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),Bn(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;Jp.set(n),i.uniformMatrix3fv(this.addr,!1,Jp),Bn(e,n)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),Bn(e,n)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2iv(this.addr,t),Bn(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3iv(this.addr,t),Bn(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4iv(this.addr,t),Bn(e,t)}}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2uiv(this.addr,t),Bn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3uiv(this.addr,t),Bn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4uiv(this.addr,t),Bn(e,t)}}function uh(i){return i.version===0&&(i.compareFunction=Zu,i.needsUpdate=!0),i}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uh(gm):r=mm,e.setTexture2D(t||r,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ym,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uh(xm):r=_m,e.setTextureCube(t||r,s)}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vm,s)}function s1(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return Y_;case 35667:case 35671:return q_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return $_;case 36294:return J_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(i,t){i.uniform1fv(this.addr,t)}function o1(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function a1(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function l1(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function c1(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h1(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u1(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f1(i,t){i.uniform1iv(this.addr,t)}function d1(i,t){i.uniform2iv(this.addr,t)}function p1(i,t){i.uniform3iv(this.addr,t)}function m1(i,t){i.uniform4iv(this.addr,t)}function g1(i,t){i.uniform1uiv(this.addr,t)}function x1(i,t){i.uniform2uiv(this.addr,t)}function v1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function _1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uh(gm):o=mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function M1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ym,r[o])}function b1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uh(xm):o=_m;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function S1(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vm,r[o])}function w1(i){switch(i){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}var pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s1(e.type)}},mf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ff=/(\w+)(\])?(\[|\.)?/g;function Qp(i,t){i.seq.push(t),i.map[t.id]=t}function T1(i,t,e){let n=i.name,s=n.length;for(ff.lastIndex=0;;){let r=ff.exec(n),o=ff.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qp(e,c===void 0?new pf(a,i,t):new mf(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new gf(a),Qp(e,f)),e=f}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);T1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A1=37297,E1=0;function C1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var em=new Ie;function R1(i){Ve._getMatrix(em,Ve.workingColorSpace,i);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+C1(i.getShaderSource(t),a)}else return r}function P1(i,t){let e=R1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I1={[Du]:"Linear",[Nu]:"Reinhard",[Uu]:"Cineon",[ya]:"ACESFilmic",[Ou]:"AgX",[Bu]:"Neutral",[Fu]:"Custom"};function L1(i,t){let e=I1[t];return e===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ah=new W;function D1(){Ve.getLuminanceCoefficients(ah);let i=ah.x.toFixed(4),t=ah.y.toFixed(4),e=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function U1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ca(i){return i!==""}function im(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xf(i){return i.replace(O1,B1)}function B1(i,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xf(e)}var z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(i){return i.replace(z1,k1)}function k1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function om(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var G1={[va]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function V1(i){return G1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[eo]:"ENVMAP_MODE_REFRACTION"};function W1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X1={[vc]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[Mp]:"ENVMAP_BLENDING_ADD"};function Y1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X1[i.combine]||"ENVMAP_BLENDING_NONE"}function q1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=V1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W1(e),f=Y1(e),u=N1(e),p=U1(r),m=s.createProgram(),_,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ca).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ca).join(`
`),x.length>0&&(x+=`
`)):(_=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),x=[om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Be.tonemapping_pars_fragment:"",e.toneMapping!==Ki?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,P1("linearToOutputTexel",e.outputColorSpace),D1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),o=xf(o),o=im(o,e),o=sm(o,e),a=xf(a),a=im(a,e),a=sm(a,e),o=rm(o),a=rm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=g+_+o,S=g+x+a,M=tm(s,s.VERTEX_SHADER,b),w=tm(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function d(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",K=s.getShaderInfoLog(w)||"",P=I.trim(),H=F.trim(),G=K.trim(),Z=!0,pt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,w);else{let nt=nm(s,M,"vertex"),k=nm(s,w,"fragment");Ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+nt+`
`+k)}else P!==""?Ae("WebGLProgram: Program Info Log:",P):(H===""||G==="")&&(pt=!1);pt&&(E.diagnostics={runnable:Z,programLog:P,vertexShader:{log:H,prefix:_},fragmentShader:{log:G,prefix:x}})}s.deleteShader(M),s.deleteShader(w),v=new so(s,m),y=F1(s,m)}let v;this.getUniforms=function(){return v===void 0&&d(this),v};let y;this.getAttributes=function(){return y===void 0&&d(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,A1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var Z1=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yf(t),e.set(t,n)),n}},yf=class{constructor(t){this.id=Z1++,this.code=t,this.usedTimes=0}};function K1(i){return i===Ws||i===Ta||i===Aa}function $1(i,t,e,n,s,r){let o=new Gr,a=new vf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,D,E,I,F){let K=E.fog,P=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Z=t.get(v.envMap||H,G),pt=u[v.type],nt=n.precision;v.precision!==null&&(nt=n.getMaxPrecision(v.precision),nt!==v.precision&&Ae("WebGLProgram.getParameters:",v.precision,"not supported, using",nt,"instead."));let k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,N=k!==void 0?k.length:0,St=0;P.morphAttributes.position!==void 0&&(St=1),P.morphAttributes.normal!==void 0&&(St=2),P.morphAttributes.color!==void 0&&(St=3);let ut,et,tt,rt;if(pt){let it=Ji[pt];ut=it.vertexShader,et=it.fragmentShader}else{ut=v.vertexShader,et=v.fragmentShader;let it=a.getVertexShaderStage(v),Q=a.getFragmentShaderStage(v);a.update(v,it,Q),tt=it.id,rt=Q.id}let Lt=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),It=I.isInstancedMesh===!0,Xt=I.isBatchedMesh===!0,bt=!!v.map,Bt=!!v.matcap,qt=!!Z,Gt=qt&&Z.isPMREMTexture===!0,Zt=!!v.aoMap,ue=!!v.lightMap,ve=!!v.bumpMap&&v.wireframe===!1,ne=!!v.normalMap,_e=!!v.displacementMap,fe=!!v.emissiveMap,we=!!v.metalnessMap,be=!!v.roughnessMap,$t=v.anisotropy>0,B=v.clearcoat>0,Ht=v.diffuseRoughness>0,Wt=v.dispersion>0,te=v.retroreflectivity>0,zt=v.iridescence>0,Mt=v.sheen>0,kt=v.transmission>0,Vt=$t&&!!v.anisotropyMap,L=B&&!!v.clearcoatMap,T=B&&!!v.clearcoatNormalMap,V=B&&!!v.clearcoatRoughnessMap,vt=Ht&&!!v.diffuseRoughnessMap,mt=zt&&!!v.iridescenceMap,Dt=zt&&!!v.iridescenceThicknessMap,Ft=Mt&&!!v.sheenColorMap,yt=Mt&&!!v.sheenRoughnessMap,Pt=!!v.specularMap,Kt=!!v.specularColorMap,Y=!!v.specularIntensityMap,Rt=kt&&!!v.transmissionMap,X=kt&&!!v.thicknessMap,R=!!v.gradientMap,U=!!v.alphaMap,q=v.alphaTest>0,ft=!!v.alphaHash,ot=!!v.extensions,at=Ki;v.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(at=i.toneMapping);let wt=Gt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Ut={shaderID:pt,shaderType:v.type,shaderName:v.name,vertexShader:ut,fragmentShader:et,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:nt,batching:Xt,batchingColor:Xt&&I._colorsTexture!==null,instancing:It,instancingColor:It&&I.instanceColor!==null,instancingMorph:It&&I.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:bt,matcap:Bt,envMap:qt,envMapMode:qt&&Z.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?wt.length-1:null,envMapSize:Gt?wt[0].width:null,aoMap:Zt,lightMap:ue,bumpMap:ve,normalMap:ne,displacementMap:_e,emissiveMap:fe,normalMapObjectSpace:ne&&v.normalMapType===wp,normalMapTangentSpace:ne&&v.normalMapType===io,packedNormalMap:ne&&v.normalMapType===io&&K1(v.normalMap.format),metalnessMap:we,roughnessMap:be,anisotropy:$t,anisotropyMap:Vt,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Ht,diffuseRoughnessMap:vt,dispersion:Wt,retroreflection:te,iridescence:zt,iridescenceMap:mt,iridescenceThicknessMap:Dt,sheen:Mt,sheenColorMap:Ft,sheenRoughnessMap:yt,specularMap:Pt,specularColorMap:Kt,specularIntensityMap:Y,transmission:kt,transmissionMap:Rt,thicknessMap:X,gradientMap:R,opaque:v.transparent===!1&&v.blending===Qr&&v.alphaToCoverage===!1,alphaMap:U,alphaTest:q,alphaHash:ft,combine:v.combine,mapUv:bt&&p(v.map.channel),aoMapUv:Zt&&p(v.aoMap.channel),lightMapUv:ue&&p(v.lightMap.channel),bumpMapUv:ve&&p(v.bumpMap.channel),normalMapUv:ne&&p(v.normalMap.channel),displacementMapUv:_e&&p(v.displacementMap.channel),emissiveMapUv:fe&&p(v.emissiveMap.channel),metalnessMapUv:we&&p(v.metalnessMap.channel),roughnessMapUv:be&&p(v.roughnessMap.channel),anisotropyMapUv:Vt&&p(v.anisotropyMap.channel),clearcoatMapUv:L&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:yt&&p(v.sheenRoughnessMap.channel),specularMapUv:Pt&&p(v.specularMap.channel),specularColorMapUv:Kt&&p(v.specularColorMap.channel),specularIntensityMapUv:Y&&p(v.specularIntensityMap.channel),transmissionMapUv:Rt&&p(v.transmissionMap.channel),thicknessMapUv:X&&p(v.thicknessMap.channel),alphaMapUv:U&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ne||$t),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(bt||U),fog:!!K,useFog:v.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&ne===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:St,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(it=>it.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:bt&&v.map.isVideoTexture===!0&&Ve.getTransfer(v.map.colorSpace)===sn,decodeVideoTextureEmissive:fe&&v.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(v.emissiveMap.colorSpace)===sn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Je,flipSided:v.side===Yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function _(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)y.push(D),y.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(x(y,v),g(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function x(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let y=u[v.type],D;if(y){let E=Ji[y];D=Gp.clone(E.uniforms)}else D=v.uniforms;return D}function S(v,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new q1(i,y,v,s),c.push(D),h.set(y,D)),D}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function d(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:b,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:d}}function J1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,_,x,g){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},i[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=m,b.materialVariant=o(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=x,b.group=g),t++,b}function l(u,p,m,_,x,g,b){b.reversedDepth===!0&&(x=-x);let S=a(u,p,m,_,x,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(u,p,m,_,x,g){let b=a(u,p,m,_,x,g);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||j1),n.length>1&&n.sort(p||am),s.length>1&&s.sort(p||am)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Q1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lm,i.set(n,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Qt};break;case"SpotLight":e={position:new W,direction:new W,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function eM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nM=0;function iM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sM(i){let t=new tM,e=eM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Ce,o=new Ce;function a(c){let h=0,f=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,m=0,_=0,x=0,g=0,b=0,S=0,M=0,w=0,d=0,v=0,y=0,D=0,E=0;c.sort(iM);for(let F=0,K=c.length;F<K;F++){let P=c[F],H=P.color,G=P.intensity,Z=P.distance,pt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ws?pt=P.shadow.map.texture:pt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*G,f+=H.g*G,u+=H.b*G;else if(P.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(P.sh.coefficients[nt],G);E++}else if(P.isSunLight){let nt=t.get(P);if(nt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,N=e.get(P);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=N,n.sunShadowMap[m]=pt;let St=k.getViewportCount();for(let ut=0;ut<St;ut++)n.sunShadowMatrix[_+ut]=k.getMatrix(ut),n.sunShadowCascade[_+ut]=k._cascadeData[ut];_+=St,m++}n.sun[p]=nt,p++}else if(P.isDirectionalLight){let nt=t.get(P);if(nt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,N=e.get(P);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.directionalShadow[x]=N,n.directionalShadowMap[x]=pt,n.directionalShadowMatrix[x]=P.shadow.matrix,w++}n.directional[x]=nt,x++}else if(P.isSpotLight){let nt=t.get(P);nt.position.setFromMatrixPosition(P.matrixWorld),nt.color.copy(H).multiplyScalar(G),nt.distance=Z,nt.coneCos=Math.cos(P.angle),nt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),nt.decay=P.decay,n.spot[b]=nt;let k=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,k.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[b]=k.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.spotShadow[b]=N,n.spotShadowMap[b]=pt,v++}b++}else if(P.isRectAreaLight){let nt=t.get(P);nt.color.copy(H).multiplyScalar(G),nt.halfWidth.set(P.width*.5,0,0),nt.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=nt,S++}else if(P.isPointLight){let nt=t.get(P);if(nt.color.copy(P.color).multiplyScalar(P.intensity),nt.distance=P.distance,nt.decay=P.decay,P.castShadow){let k=P.shadow,N=e.get(P);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=pt,n.pointShadowMatrix[g]=P.shadow.matrix,d++}n.point[g]=nt,g++}else if(P.isHemisphereLight){let nt=t.get(P);nt.skyColor.copy(P.color).multiplyScalar(G),nt.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[M]=nt,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==p||I.directionalLength!==x||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==w||I.numPointShadows!==d||I.numSpotShadows!==v||I.numSpotMaps!==y||I.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=x,n.spot.length=b,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=d,n.pointShadowMap.length=d,n.pointShadowMatrix.length=d,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=E,I.sunLength=p,I.directionalLength=x,I.pointLength=g,I.spotLength=b,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=w,I.numPointShadows=d,I.numSpotShadows=v,I.numSpotMaps=y,I.numLightProbes=E,n.version=nM++)}function l(c,h){let f=0,u=0,p=0,m=0,_=0,x=0,g=h.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let M=c[b];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function cm(i){let t=new sM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function rM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cm(i),t.set(s,[a])):r>=o.length?(a=new cm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var oM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aM=`uniform sampler2D shadow_pass;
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
}`,lM=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],cM=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],hm=new Ce,Ea=new W,df=new W;function hM(i,t,e){let n=new Zi,s=new re,r=new re,o=new Qe,a=new nc,l=new ic,c={},h=e.maxTextureSize,f={[Fn]:Yn,[Yn]:Fn,[Je]:Je},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:oM,fragmentShader:aM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new gn;m.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let g=this.type;this.render=function(d,v,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||d.length===0)return;this.type===sp&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let D=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ms),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let K=g!==this.type;K&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=d.length;P<H;P++){let G=d[P],Z=G.shadow;if(Z===void 0){Ae("WebGLShadowMap:",G,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pt=Z.getFrameExtents();s.multiply(pt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,Z.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=nt,Z.map===null||K===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===jr){if(G.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ei(s.x,s.y,{format:Ws,type:Gi,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),Z.map.texture.name=G.name+".shadowMap",Z.map.depthTexture=new ps(s.x,s.y,Ei),Z.map.depthTexture.name=G.name+".shadowMapDepth",Z.map.depthTexture.format=fs,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Vn,Z.map.depthTexture.magFilter=Vn}else G.isPointLight?(Z.map=new Ra(s.x),Z.map.depthTexture=new jo(s.x,ki)):(Z.map=new ei(s.x,s.y),Z.map.depthTexture=new ps(s.x,s.y,ki)),Z.map.depthTexture.name=G.name+".shadowMap",Z.map.depthTexture.format=fs,this.type===va?(Z.map.depthTexture.compareFunction=nt?qu:Yu,Z.map.depthTexture.minFilter=Hn,Z.map.depthTexture.magFilter=Hn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Vn,Z.map.depthTexture.magFilter=Vn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let k=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();G.isPointLight!==!0&&Z.updateMatrices(G,y);let N=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:y.layers;for(let St=0;St<k;St++){let ut=Z.getCamera(St);if(G.isPointLight){let et=Z.camera,tt=Z.matrix,rt=G.distance||et.far;rt!==et.far&&(et.far=rt,et.updateProjectionMatrix()),Ea.setFromMatrixPosition(G.matrixWorld),et.position.copy(Ea),df.copy(et.position),df.add(lM[St]),et.up.copy(cM[St]),et.lookAt(df),et.updateMatrixWorld(),tt.makeTranslation(-Ea.x,-Ea.y,-Ea.z),hm.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(hm,et.coordinateSystem,et.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,St),i.clear();else{St===0&&(i.setRenderTarget(Z.map),i.clear());let et=Z.getViewport(St);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(o)}n=Z.getFrustum(St),M(v,y,ut,G,N,this.type)}Z.isPointLightShadow!==!0&&this.type===jr&&b(Z,y),Z.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(D,E,I)};function b(d,v){let y=t.update(_);u.defines.VSM_SAMPLES!==d.blurSamples&&(u.defines.VSM_SAMPLES=d.blurSamples,p.defines.VSM_SAMPLES=d.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),d.mapPass===null?d.mapPass=new ei(s.x,s.y,{format:Ws,type:Gi}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),u.uniforms.shadow_pass.value=d.map.depthTexture,u.uniforms.resolution.value.set(d.map.width,d.map.height),u.uniforms.radius.value=d.radius,i.setRenderTarget(d.mapPass),i.clear(),i.renderBufferDirect(v,null,y,u,_,null),p.uniforms.shadow_pass.value=d.mapPass.texture,p.uniforms.resolution.value.set(d.map.width,d.map.height),p.uniforms.radius.value=d.radius,i.setRenderTarget(d.map),i.clear(),i.renderBufferDirect(v,null,y,p,_,null)}function S(d,v,y,D){let E=null,I=y.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(I!==void 0)E=I;else if(E=y.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=E.uuid,K=v.uuid,P=c[F];P===void 0&&(P={},c[F]=P);let H=P[K];H===void 0&&(H=E.clone(),P[K]=H,v.addEventListener("dispose",w)),E=H}if(E.visible=v.visible,E.wireframe=v.wireframe,D===jr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:f[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=y}return E}function M(d,v,y,D,E,I){if(d.visible===!1)return;if(d.layers.test(E)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&I===jr)&&(!d.frustumCulled||d.intersectsFrustum(n))){d.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,d.matrixWorld);let P=t.update(d),H=d.material;if(Array.isArray(H)){let G=P.groups;for(let Z=0,pt=G.length;Z<pt;Z++){let nt=G[Z],k=H[nt.materialIndex];if(k&&k.visible){let N=S(d,k,D,I);d.onBeforeShadow(i,d,v,y,P,N,nt),i.renderBufferDirect(y,null,P,N,d,nt),d.onAfterShadow(i,d,v,y,P,N,nt)}}}else if(H.visible){let G=S(d,H,D,I);d.onBeforeShadow(i,d,v,y,P,G,null),i.renderBufferDirect(y,null,P,G,d,null),d.onAfterShadow(i,d,v,y,P,G,null)}}let K=d.children;for(let P=0,H=K.length;P<H;P++)M(K[P],v,y,D,E,I)}function w(d){d.target.removeEventListener("dispose",w);for(let y in c){let D=c[y],E=d.target.uuid;E in D&&(D[E].dispose(),delete D[E])}}}function uM(i,t){function e(){let Y=!1,Rt=new Qe,X=null,R=new Qe(0,0,0,0);return{setMask:function(U){X!==U&&!Y&&(i.colorMask(U,U,U,U),X=U)},setLocked:function(U){Y=U},setClear:function(U,q,ft,ot,at){at===!0&&(U*=ot,q*=ot,ft*=ot),Rt.set(U,q,ft,ot),R.equals(Rt)===!1&&(i.clearColor(U,q,ft,ot),R.copy(Rt))},reset:function(){Y=!1,X=null,R.set(-1,0,0,0)}}}function n(){let Y=!1,Rt=!1,X=null,R=null,U=null;return{setReversed:function(q){if(Rt!==q){let ft=t.get("EXT_clip_control");q?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),Rt=q;let ot=U;U=null,this.setClear(ot)}},getReversed:function(){return Rt},setTest:function(q){q?$(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(q){X!==q&&!Y&&(i.depthMask(q),X=q)},setFunc:function(q){if(Rt&&(q=Np[q]),R!==q){switch(q){case Ul:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case Bl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=q}},setLocked:function(q){Y=q},setClear:function(q){U!==q&&(U=q,Rt&&(q=1-q),i.clearDepth(q))},reset:function(){Y=!1,X=null,R=null,U=null,Rt=!1}}}function s(){let Y=!1,Rt=null,X=null,R=null,U=null,q=null,ft=null,ot=null,at=null;return{setTest:function(wt){Y||(wt?$(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(wt){Rt!==wt&&!Y&&(i.stencilMask(wt),Rt=wt)},setFunc:function(wt,Ut,it){(X!==wt||R!==Ut||U!==it)&&(i.stencilFunc(wt,Ut,it),X=wt,R=Ut,U=it)},setOp:function(wt,Ut,it){(q!==wt||ft!==Ut||ot!==it)&&(i.stencilOp(wt,Ut,it),q=wt,ft=Ut,ot=it)},setLocked:function(wt){Y=wt},setClear:function(wt){at!==wt&&(i.clearStencil(wt),at=wt)},reset:function(){Y=!1,Rt=null,X=null,R=null,U=null,q=null,ft=null,ot=null,at=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],_=null,x=!1,g=null,b=null,S=null,M=null,w=null,d=null,v=null,y=new Qt(0,0,0),D=0,E=!1,I=null,F=null,K=null,P=null,H=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,pt=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Z=pt>=1):nt.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Z=pt>=2);let k=null,N={},St=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),et=new Qe().fromArray(St),tt=new Qe().fromArray(ut);function rt(Y,Rt,X,R){let U=new Uint8Array(4),q=i.createTexture();i.bindTexture(Y,q),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<X;ft++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(Rt+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return q}let Lt={};Lt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Fr),ve(!1),ne(Cu),$(i.CULL_FACE),Zt(ms);function $(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function It(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Xt(Y,Rt){return u[Y]!==Rt?(i.bindFramebuffer(Y,Rt),u[Y]=Rt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function bt(Y,Rt){let X=m,R=!1;if(Y){X=p.get(Rt),X===void 0&&(X=[],p.set(Rt,X));let U=Y.textures;if(X.length!==U.length||X[0]!==i.COLOR_ATTACHMENT0){for(let q=0,ft=U.length;q<ft;q++)X[q]=i.COLOR_ATTACHMENT0+q;X.length=U.length,R=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,R=!0);R&&i.drawBuffers(X)}function Bt(Y){return _!==Y?(i.useProgram(Y),_=Y,!0):!1}let qt={[gs]:i.FUNC_ADD,[rp]:i.FUNC_SUBTRACT,[op]:i.FUNC_REVERSE_SUBTRACT};qt[ap]=i.MIN,qt[lp]=i.MAX;let Gt={[cp]:i.ZERO,[to]:i.ONE,[hp]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[pp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[up]:i.ONE_MINUS_SRC_COLOR,[Lu]:i.ONE_MINUS_SRC_ALPHA,[xc]:i.ONE_MINUS_DST_COLOR,[dp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[vp]:i.CONSTANT_ALPHA,[yp]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(Y,Rt,X,R,U,q,ft,ot,at,wt){if(Y===ms){x===!0&&(It(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),Y!==gc){if(Y!==g||wt!==E){if((b!==gs||w!==gs)&&(i.blendEquation(i.FUNC_ADD),b=gs,w=gs),wt)switch(Y){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ee("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:Ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ee("WebGLState: Invalid blending: ",Y);break}S=null,M=null,d=null,v=null,y.set(0,0,0),D=0,g=Y,E=wt}return}U=U||Rt,q=q||X,ft=ft||R,(Rt!==b||U!==w)&&(i.blendEquationSeparate(qt[Rt],qt[U]),b=Rt,w=U),(X!==S||R!==M||q!==d||ft!==v)&&(i.blendFuncSeparate(Gt[X],Gt[R],Gt[q],Gt[ft]),S=X,M=R,d=q,v=ft),(ot.equals(y)===!1||at!==D)&&(i.blendColor(ot.r,ot.g,ot.b,at),y.copy(ot),D=at),g=Y,E=!1}function ue(Y,Rt){Y.side===Je?It(i.CULL_FACE):$(i.CULL_FACE);let X=Y.side===Yn;Rt&&(X=!X),ve(X),Y.blending===Qr&&Y.transparent===!1?Zt(ms):Zt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let R=Y.stencilWrite;a.setTest(R),R&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),fe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(Y){I!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),I=Y)}function ne(Y){Y!==np?($(i.CULL_FACE),Y!==F&&(Y===Cu?i.cullFace(i.BACK):Y===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),F=Y}function _e(Y){Y!==K&&(Z&&i.lineWidth(Y),K=Y)}function fe(Y,Rt,X){Y?($(i.POLYGON_OFFSET_FILL),(P!==Rt||H!==X)&&(P=Rt,H=X,o.getReversed()&&(Rt=-Rt,X=-X),i.polygonOffset(Rt,X))):It(i.POLYGON_OFFSET_FILL)}function we(Y){Y?$(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function be(Y){Y===void 0&&(Y=i.TEXTURE0+G-1),k!==Y&&(i.activeTexture(Y),k=Y)}function $t(Y,Rt,X){X===void 0&&(k===null?X=i.TEXTURE0+G-1:X=k);let R=N[X];R===void 0&&(R={type:void 0,texture:void 0},N[X]=R),(R.type!==Y||R.texture!==Rt)&&(k!==X&&(i.activeTexture(X),k=X),i.bindTexture(Y,Rt||Lt[Y]),R.type=Y,R.texture=Rt)}function B(){let Y=N[k];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function te(){try{i.texSubImage2D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function zt(){try{i.texSubImage3D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function Vt(){try{i.texStorage2D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function L(){try{i.texStorage3D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function T(){try{i.texImage2D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function V(){try{i.texImage3D(...arguments)}catch(Y){Ee("WebGLState:",Y)}}function vt(Y){return f[Y]!==void 0?f[Y]:i.getParameter(Y)}function mt(Y,Rt){f[Y]!==Rt&&(i.pixelStorei(Y,Rt),f[Y]=Rt)}function Dt(Y){et.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),et.copy(Y))}function Ft(Y){tt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function yt(Y,Rt){let X=c.get(Rt);X===void 0&&(X=new WeakMap,c.set(Rt,X));let R=X.get(Y);R===void 0&&(R=i.getUniformBlockIndex(Rt,Y.name),i.uniformBlockBinding(Rt,R,R),X.set(Y,R))}function Pt(Y,Rt,X){let U=c.get(Rt).get(Y);l[U]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,U,X),l[U]=X)}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},k=null,N={},u={},l={},p=new WeakMap,m=[],_=null,x=!1,g=null,b=null,S=null,M=null,w=null,d=null,v=null,y=new Qt(0,0,0),D=0,E=!1,I=null,F=null,K=null,P=null,H=null,et.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:It,bindFramebuffer:Xt,drawBuffers:bt,useProgram:Bt,setBlending:Zt,setMaterial:ue,setFlipSided:ve,setCullFace:ne,setLineWidth:_e,setPolygonOffset:fe,setScissorTest:we,activeTexture:be,bindTexture:$t,unbindTexture:B,compressedTexImage2D:Ht,compressedTexImage3D:Wt,texImage2D:T,texImage3D:V,pixelStorei:mt,getParameter:vt,updateUBOMapping:yt,uniformBlockBinding:Pt,texStorage2D:Vt,texStorage3D:L,texSubImage2D:te,texSubImage3D:zt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:kt,scissor:Dt,viewport:Ft,reset:Kt}}function fM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(L=>m.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return x?new OffscreenCanvas(L,T):Ho("canvas")}function b(L,T,V){let vt=1,mt=Vt(L);if((mt.width>V||mt.height>V)&&(vt=V/Math.max(mt.width,mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Dt=Math.floor(vt*mt.width),Ft=Math.floor(vt*mt.height);u===void 0&&(u=g(Dt,Ft));let yt=T?g(Dt,Ft):u;return yt.width=Dt,yt.height=Ft,yt.getContext("2d").drawImage(L,0,0,Dt,Ft),Ae("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Dt+"x"+Ft+")."),yt}else return"data"in L&&Ae("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),L;return L}function S(L){return L.generateMipmaps}function M(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function d(L,T,V,vt,mt,Dt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ft;vt&&(Ft=t.get("EXT_texture_norm16"),Ft||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=T;if(T===i.RED&&(V===i.FLOAT&&(yt=i.R32F),V===i.HALF_FLOAT&&(yt=i.R16F),V===i.UNSIGNED_BYTE&&(yt=i.R8),V===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.R16_EXT),V===i.SHORT&&Ft&&(yt=Ft.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(yt=i.R8UI),V===i.UNSIGNED_SHORT&&(yt=i.R16UI),V===i.UNSIGNED_INT&&(yt=i.R32UI),V===i.BYTE&&(yt=i.R8I),V===i.SHORT&&(yt=i.R16I),V===i.INT&&(yt=i.R32I)),T===i.RG&&(V===i.FLOAT&&(yt=i.RG32F),V===i.HALF_FLOAT&&(yt=i.RG16F),V===i.UNSIGNED_BYTE&&(yt=i.RG8),V===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.RG16_EXT),V===i.SHORT&&Ft&&(yt=Ft.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(yt=i.RG8UI),V===i.UNSIGNED_SHORT&&(yt=i.RG16UI),V===i.UNSIGNED_INT&&(yt=i.RG32UI),V===i.BYTE&&(yt=i.RG8I),V===i.SHORT&&(yt=i.RG16I),V===i.INT&&(yt=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),V===i.UNSIGNED_INT&&(yt=i.RGB32UI),V===i.BYTE&&(yt=i.RGB8I),V===i.SHORT&&(yt=i.RGB16I),V===i.INT&&(yt=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),V===i.UNSIGNED_INT&&(yt=i.RGBA32UI),V===i.BYTE&&(yt=i.RGBA8I),V===i.SHORT&&(yt=i.RGBA16I),V===i.INT&&(yt=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.RGB16_EXT),V===i.SHORT&&Ft&&(yt=Ft.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),T===i.RGBA){let Pt=Dt?Vo:Ve.getTransfer(mt);V===i.FLOAT&&(yt=i.RGBA32F),V===i.HALF_FLOAT&&(yt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(yt=Pt===sn?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Ft&&(yt=Ft.RGBA16_EXT),V===i.SHORT&&Ft&&(yt=Ft.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function v(L,T){let V;return L?T===null||T===ki||T===lr?V=i.DEPTH24_STENCIL8:T===Ei?V=i.DEPTH32F_STENCIL8:T===no&&(V=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ki||T===lr?V=i.DEPTH_COMPONENT24:T===Ei?V=i.DEPTH_COMPONENT32F:T===no&&(V=i.DEPTH_COMPONENT16),V}function y(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function D(L){let T=new WeakRef(L);n.get(L).__ref=T,m.add(T),_.register(L,T,T)}function E(L){let T=n.get(L).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function I(L){K(L.target)}function F(L){P(L.target)}function K(L){L.removeEventListener("dispose",I),E(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function P(L){L.removeEventListener("dispose",F),E(L),pt(L)}function H(){for(let L of m){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):K(T))}m.clear(),f.clear()}function G(L){let T=n.get(L);if(T.__webglInit===void 0)return;let V=L.source,vt=p.get(V);if(vt){let mt=vt[T.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&Z(L),Object.keys(vt).length===0&&p.delete(V)}n.remove(L)}function Z(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let V=L.source,vt=p.get(V);delete vt[T.__cacheKey],o.memory.textures--}function pt(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&K(V),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let Dt=0;Dt<T.__webglFramebuffer[mt].length;Dt++)i.deleteFramebuffer(T.__webglFramebuffer[mt][Dt]);else i.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)i.deleteFramebuffer(T.__webglFramebuffer[mt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let vt=L.textures;for(let mt=0,Dt=vt.length;mt<Dt;mt++){let Ft=n.get(vt[mt]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),o.memory.textures--),n.remove(vt[mt])}n.remove(L)}let nt=0;function k(){nt=0}function N(){return nt}function St(L){nt=L}function ut(){let L=nt;return L>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,L}function et(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function tt(L,T){let V=n.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let vt=L.image;if(vt===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function rt(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ue(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Lt(L,T){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ue(V,L,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function $(L,T){let V=n.get(L);if(L.version>0&&V.__version!==L.version){ve(V,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let It={[bi]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},Xt={[Vn]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Mc]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},bt={[Ap]:i.NEVER,[Zu]:i.ALWAYS,[Ep]:i.LESS,[Yu]:i.LEQUAL,[Cp]:i.EQUAL,[qu]:i.GEQUAL,[Rp]:i.GREATER,[Pp]:i.NOTEQUAL};function Bt(L,T){if(T.type===Ei&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===Mc||T.magFilter===_a||T.magFilter===xs||T.minFilter===Hn||T.minFilter===Mc||T.minFilter===_a||T.minFilter===xs)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,It[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,It[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,It[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Xt[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Xt[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vn||T.minFilter!==_a&&T.minFilter!==xs||T.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qt(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),D(T));let vt=T.source,mt=p.get(vt);mt===void 0&&(mt={},p.set(vt,mt));let Dt=et(T);if(Dt!==L.__cacheKey){mt[Dt]===void 0&&(mt[Dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),mt[Dt].usedTimes++;let Ft=mt[L.__cacheKey];Ft!==void 0&&(mt[L.__cacheKey].usedTimes--,Ft.usedTimes===0&&Z(T)),L.__cacheKey=Dt,L.__webglTexture=mt[Dt].texture}return V}function Gt(L,T,V){return Math.floor(Math.floor(L/V)/T)}function Zt(L,T,V,vt){let Dt=L.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,vt,T.data);else{Dt.sort((Y,Rt)=>Y.start-Rt.start);let Ft=0;for(let Y=1;Y<Dt.length;Y++){let Rt=Dt[Ft],X=Dt[Y],R=Rt.start+Rt.count,U=Gt(X.start,T.width,4),q=Gt(Rt.start,T.width,4);X.start<=R+1&&U===q&&Gt(X.start+X.count-1,T.width,4)===U?Rt.count=Math.max(Rt.count,X.start+X.count-Rt.start):(++Ft,Dt[Ft]=X)}Dt.length=Ft+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),Pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Y=0,Rt=Dt.length;Y<Rt;Y++){let X=Dt[Y],R=Math.floor(X.start/4),U=Math.ceil(X.count/4),q=R%T.width,ft=Math.floor(R/T.width),ot=U,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,q,ft,ot,at,V,vt,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt)}}function ue(L,T,V){let vt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=i.TEXTURE_3D);let mt=qt(L,T),Dt=T.source;e.bindTexture(vt,L.__webglTexture,i.TEXTURE0+V);let Ft=n.get(Dt);if(Dt.version!==Ft.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=Ve.getPrimaries(Ve.workingColorSpace),wt=T.colorSpace===ys?null:Ve.getPrimaries(T.colorSpace),Ut=T.colorSpace===ys||at===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Pt=b(T.image,!1,s.maxTextureSize);Pt=kt(T,Pt);let Kt=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),Rt=d(T.internalFormat,Kt,Y,T.normalized,T.colorSpace,T.isVideoTexture);Bt(vt,T);let X,R=T.mipmaps,U=T.isVideoTexture!==!0,q=Ft.__version===void 0||mt===!0,ft=Dt.dataReady,ot=y(T,Pt);if(T.isDepthTexture)Rt=v(T.format===vs,T.type),q&&(U?e.texStorage2D(i.TEXTURE_2D,1,Rt,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,Rt,Pt.width,Pt.height,0,Kt,Y,null));else if(T.isDataTexture)if(R.length>0){U&&q&&e.texStorage2D(i.TEXTURE_2D,ot,Rt,R[0].width,R[0].height);for(let at=0,wt=R.length;at<wt;at++)X=R[at],U?ft&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,X.width,X.height,Kt,Y,X.data):e.texImage2D(i.TEXTURE_2D,at,Rt,X.width,X.height,0,Kt,Y,X.data);T.generateMipmaps=!1}else U?(q&&e.texStorage2D(i.TEXTURE_2D,ot,Rt,Pt.width,Pt.height),ft&&Zt(T,Pt,Kt,Y)):e.texImage2D(i.TEXTURE_2D,0,Rt,Pt.width,Pt.height,0,Kt,Y,Pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){U&&q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Rt,R[0].width,R[0].height,Pt.depth);for(let at=0,wt=R.length;at<wt;at++)if(X=R[at],T.format!==Vi)if(Kt!==null)if(U){if(ft)if(T.layerUpdates.size>0){let Ut=of(X.width,X.height,T.format,T.type);for(let it of T.layerUpdates){let Q=X.data.subarray(it*Ut/X.data.BYTES_PER_ELEMENT,(it+1)*Ut/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,it,X.width,X.height,1,Kt,Q)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,X.width,X.height,Pt.depth,Kt,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Rt,X.width,X.height,Pt.depth,0,X.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,X.width,X.height,Pt.depth,Kt,Y,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Rt,X.width,X.height,Pt.depth,0,Kt,Y,X.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{U&&q&&e.texStorage2D(i.TEXTURE_2D,ot,Rt,R[0].width,R[0].height);for(let at=0,wt=R.length;at<wt;at++)X=R[at],T.format!==Vi?Kt!==null?U?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,X.width,X.height,Kt,X.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Rt,X.width,X.height,0,X.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ft&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,X.width,X.height,Kt,Y,X.data):e.texImage2D(i.TEXTURE_2D,at,Rt,X.width,X.height,0,Kt,Y,X.data)}else if(T.isDataArrayTexture)if(U){if(q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Rt,Pt.width,Pt.height,Pt.depth),ft)if(T.layerUpdates.size>0){let at=of(Pt.width,Pt.height,T.format,T.type);for(let wt of T.layerUpdates){let Ut=Pt.data.subarray(wt*at/Pt.data.BYTES_PER_ELEMENT,(wt+1)*at/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,Pt.width,Pt.height,1,Kt,Y,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,Kt,Y,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,Pt.width,Pt.height,Pt.depth,0,Kt,Y,Pt.data);else if(T.isData3DTexture)U?(q&&e.texStorage3D(i.TEXTURE_3D,ot,Rt,Pt.width,Pt.height,Pt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,Kt,Y,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,Pt.width,Pt.height,Pt.depth,0,Kt,Y,Pt.data);else if(T.isFramebufferTexture){if(q)if(U)e.texStorage2D(i.TEXTURE_2D,ot,Rt,Pt.width,Pt.height);else{let at=Pt.width,wt=Pt.height;for(let Ut=0;Ut<ot;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Rt,at,wt,0,Kt,Y,null),at>>=1,wt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Pt.parentNode!==at){at.appendChild(Pt),f.add(T),at.onpaint=wt=>{let Ut=wt.changedElements;for(let it of f)Ut.includes(it.image)&&(it.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Pt);else{let Ut=i.RGBA,it=i.RGBA,Q=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ut,it,Q,Pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(R.length>0){if(U&&q){let at=Vt(R[0]);e.texStorage2D(i.TEXTURE_2D,ot,Rt,at.width,at.height)}for(let at=0,wt=R.length;at<wt;at++)X=R[at],U?ft&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Kt,Y,X):e.texImage2D(i.TEXTURE_2D,at,Rt,Kt,Y,X);T.generateMipmaps=!1}else if(U){if(q){let at=Vt(Pt);e.texStorage2D(i.TEXTURE_2D,ot,Rt,at.width,at.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,Y,Pt)}else e.texImage2D(i.TEXTURE_2D,0,Rt,Kt,Y,Pt);S(T)&&T.mipmapsAutoUpdate===!0&&M(vt),Ft.__version=Dt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ve(L,T,V){if(T.image.length!==6)return;let vt=qt(L,T),mt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let Dt=n.get(mt);if(mt.version!==Dt.__version||vt===!0){e.activeTexture(i.TEXTURE0+V);let Ft=Ve.getPrimaries(Ve.workingColorSpace),yt=T.colorSpace===ys?null:Ve.getPrimaries(T.colorSpace),Pt=T.colorSpace===ys||Ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Kt=T.isCompressedTexture||T.image[0].isCompressedTexture,Y=T.image[0]&&T.image[0].isDataTexture,Rt=[];for(let it=0;it<6;it++)!Kt&&!Y?Rt[it]=b(T.image[it],!0,s.maxCubemapSize):Rt[it]=Y?T.image[it].image:T.image[it],Rt[it]=kt(T,Rt[it]);let X=Rt[0],R=r.convert(T.format,T.colorSpace),U=r.convert(T.type),q=d(T.internalFormat,R,U,T.normalized,T.colorSpace),ft=T.isVideoTexture!==!0,ot=Dt.__version===void 0||vt===!0,at=mt.dataReady,wt=y(T,X);Bt(i.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(q=v(T.format===vs,T.type),ot)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,q,X.width,X.height);else for(let it=0;it<6;it++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,q,X.width,X.height,0,R,U,null)}else if(Kt){ft&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,q,X.width,X.height);for(let it=0;it<6;it++){Ut=Rt[it].mipmaps;for(let Q=0;Q<Ut.length;Q++){let Ct=Ut[Q];T.format!==Vi?R!==null?ft?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q,0,0,Ct.width,Ct.height,R,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q,q,Ct.width,Ct.height,0,Ct.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q,0,0,Ct.width,Ct.height,R,U,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q,q,Ct.width,Ct.height,0,R,U,Ct.data)}}}else{if(Ut=T.mipmaps,ft&&ot){Ut.length>0&&wt++;let it=Vt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,q,it.width,it.height)}for(let it=0;it<6;it++)if(Y){ft?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt[it].width,Rt[it].height,R,U,Rt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,q,Rt[it].width,Rt[it].height,0,R,U,Rt[it].data);for(let Q=0;Q<Ut.length;Q++){let ht=Ut[Q].image[it].image;ft?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q+1,0,0,ht.width,ht.height,R,U,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q+1,q,ht.width,ht.height,0,R,U,ht.data)}}else{ft?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,R,U,Rt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,q,R,U,Rt[it]);for(let Q=0;Q<Ut.length;Q++){let Ct=Ut[Q];ft?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q+1,0,0,R,U,Ct.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Q+1,q,R,U,Ct.image[it])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Dt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ne(L,T,V,vt,mt,Dt){let Ft=r.convert(V.format,V.colorSpace),yt=r.convert(V.type),Pt=d(V.internalFormat,Ft,yt,V.normalized,V.colorSpace),Kt=n.get(T),Y=n.get(V);if(Y.__renderTarget=T,!Kt.__hasExternalTextures){let Rt=Math.max(1,T.width>>Dt),X=Math.max(1,T.height>>Dt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Dt,Pt,Rt,X,T.depth,0,Ft,yt,null):e.texImage2D(mt,Dt,Pt,Rt,X,0,Ft,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),zt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,mt,Y.__webglTexture,0,te(T)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,mt,Y.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(L,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let vt=T.depthTexture,mt=vt&&vt.isDepthTexture?vt.type:null,Dt=v(T.stencilBuffer,mt),Ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(T),Dt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(T),Dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,L)}else{let vt=T.textures;for(let mt=0;mt<vt.length;mt++){let Dt=vt[mt],Ft=r.convert(Dt.format,Dt.colorSpace),yt=r.convert(Dt.type),Pt=d(Dt.internalFormat,Ft,yt,Dt.normalized,Dt.colorSpace);zt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(T),Pt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(T),Pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(L,T,V){let vt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(T.depthTexture);mt.__renderTarget=T;let Dt=vt?T.depthTexture.image[0]:T.depthTexture.image;(!mt.__webglTexture||Dt.width!==T.width||Dt.height!==T.height)&&(Dt.width=T.width,Dt.height=T.height,T.depthTexture.needsUpdate=!0),vt?$(T.depthTexture,0):tt(T.depthTexture,0);let Ft=mt.__webglTexture,yt=te(T),Pt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Kt=T.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===fs)zt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Pt,Ft,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Pt,Ft,0);else if(T.depthTexture.format===vs)zt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Pt,Ft,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Pt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(L){let T=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let vt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){let mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",mt)};vt.addEventListener("dispose",mt),T.__depthDisposeCallback=mt}T.__boundDepthTexture=vt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let vt=0;vt<6;vt++)fe(T.__webglFramebuffer[vt],L,vt);else L.texture.mipmaps.length>0?fe(T.__webglFramebuffer[0],L,0):fe(T.__webglFramebuffer,L,0);else if(V){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=i.createRenderbuffer(),_e(T.__webglDepthbuffer[vt],L,!1);else{let mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),_e(T.__webglDepthbuffer,L,!1);else{let mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(L,T,V){let vt=n.get(L);T!==void 0&&ne(vt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&we(L)}function $t(L){let T=L.texture,V=n.get(L),vt=n.get(T);L.addEventListener("dispose",F),D(L);let mt=L.textures,Dt=L.isWebGLCubeRenderTarget===!0,Ft=mt.length>1;if(Ft||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=T.version,o.memory.textures++),Dt){V.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(T.mipmaps.length>0){V.__webglFramebuffer[yt]=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)V.__webglFramebuffer[yt][Pt]=i.createFramebuffer()}else V.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let yt=0;yt<T.mipmaps.length;yt++)V.__webglFramebuffer[yt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let yt=0,Pt=mt.length;yt<Pt;yt++){let Kt=n.get(mt[yt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&zt(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let yt=0;yt<mt.length;yt++){let Pt=mt[yt];V.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[yt]);let Kt=r.convert(Pt.format,Pt.colorSpace),Y=r.convert(Pt.type),Rt=d(Pt.internalFormat,Kt,Y,Pt.normalized,Pt.colorSpace,L.isXRRenderTarget===!0),X=te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,Rt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,V.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,T);for(let yt=0;yt<6;yt++)if(T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)ne(V.__webglFramebuffer[yt][Pt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt);else ne(V.__webglFramebuffer[yt],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let yt=0,Pt=mt.length;yt<Pt;yt++){let Kt=mt[yt],Y=n.get(Kt),Rt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,Y.__webglTexture),Bt(Rt,Kt),ne(V.__webglFramebuffer,L,Kt,i.COLOR_ATTACHMENT0+yt,Rt,0),S(Kt)&&M(Rt)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,vt.__webglTexture),Bt(yt,T),T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)ne(V.__webglFramebuffer[Pt],L,T,i.COLOR_ATTACHMENT0,yt,Pt);else ne(V.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,yt,0);S(T)?M(yt):T.mipmaps.length>0&&i.texParameteri(yt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&we(L)}function B(L){let T=L.textures;for(let V=0,vt=T.length;V<vt;V++){let mt=T[V];if(S(mt)&&mt.mipmapsAutoUpdate===!0){let Dt=w(L),Ft=n.get(mt).__webglTexture;e.bindTexture(Dt,Ft),M(Dt),e.unbindTexture()}}}let Ht=[];function Wt(L){if(L.samples>0){if(zt(L)===!1){let T=L.textures,V=L.width,vt=L.height,mt=i.COLOR_BUFFER_BIT,Dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(L),yt=T.length>1;if(yt)for(let Kt=0;Kt<T.length;Kt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Kt=0;Kt<T.length;Kt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Kt]);let Y=n.get(T[Kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,V,vt,0,0,V,vt,mt,i.NEAREST),l===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+Kt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ht.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Kt=0;Kt<T.length;Kt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Kt]);let Y=n.get(T[Kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function te(L){return Math.min(s.maxSamples,L.samples)}function zt(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function kt(L,T){let V=L.colorSpace,vt=L.format,mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Go&&V!==ys&&(Ve.getTransfer(V)===sn?(vt!==Vi||mt!==ri)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ee("WebGLTextures: Unsupported texture color space:",V)),T}function Vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=k,this.getTextureUnits=N,this.setTextureUnits=St,this.setTexture2D=tt,this.setTexture2DArray=rt,this.setTexture3D=Lt,this.setTextureCube=$,this.rebindTextures=be,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=zt,this.dispose=H}function dM(i,t){function e(n,s=ys){let r,o=Ve.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===Gu)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===bc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===Vi)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===Ec)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Ma||n===ba||n===Sa||n===wa)if(o===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Ta||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===Yc||n===qc||n===Zc||n===Kc||n===$c||n===Jc||n===jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===th||n===eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===Aa||n===sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mM=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:pM,fragmentShader:mM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",x=new _f,g={},b=e.getContextAttributes(),S=null,M=null,w=[],d=[],v=new re,y=null,D=null,E=new Nn;E.viewport=new Qe;let I=new Nn;I.viewport=new Qe;let F=[E,I],K=new pc,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let tt=w[et];return tt===void 0&&(tt=new Vr,w[et]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(et){let tt=w[et];return tt===void 0&&(tt=new Vr,w[et]=tt),tt.getGripSpace()},this.getHand=function(et){let tt=w[et];return tt===void 0&&(tt=new Vr,w[et]=tt),tt.getHandSpace()};function G(et){let tt=d.indexOf(et.inputSource);if(tt===-1)return;let rt=w[tt];rt!==void 0&&(rt.update(et.inputSource,et.frame,c||o),rt.dispatchEvent({type:et.type,data:et.inputSource}))}function Z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",pt);for(let et=0;et<w.length;et++){let tt=d[et];tt!==null&&(d[et]=null,w[et].disconnect(tt))}P=null,H=null,x.reset();for(let et in g)delete g[et];if(t.setRenderTarget(S),p=null,u=null,f=null,s=null,M=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),D!==null){let et=D.camera;et.fov=D.fov,et.zoom=D.zoom,et.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",pt),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Lt=null,$=null;b.depth&&($=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=b.stencil?vs:fs,Lt=b.stencil?lr:ki);let It={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ei(u.textureWidth,u.textureHeight,{format:Vi,type:ri,depthTexture:new ps(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ei(p.framebufferWidth,p.framebufferHeight,{format:Vi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function pt(et){for(let tt=0;tt<et.removed.length;tt++){let rt=et.removed[tt],Lt=d.indexOf(rt);Lt>=0&&(d[Lt]=null,w[Lt].disconnect(rt))}for(let tt=0;tt<et.added.length;tt++){let rt=et.added[tt],Lt=d.indexOf(rt);if(Lt===-1){for(let It=0;It<w.length;It++)if(It>=d.length){d.push(rt),Lt=It;break}else if(d[It]===null){d[It]=rt,Lt=It;break}if(Lt===-1)break}let $=w[Lt];$&&$.connect(rt)}}function nt(et,tt){tt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(tt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let tt=et.near,rt=et.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(rt=x.depthFar)),K.near=I.near=E.near=tt,K.far=I.far=E.far=rt,(P!==K.near||H!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),P=K.near,H=K.far),K.layers.mask=et.layers.mask|6,E.layers.mask=K.layers.mask&-5,I.layers.mask=K.layers.mask&-3;let Lt=et.parent,$=K.cameras;nt(K,Lt);for(let It=0;It<$.length;It++)nt($[It],Lt);K.projectionMatrix.copy(E.projectionMatrix),K.projectionMatrixInverse.copy(E.projectionMatrixInverse),D===null&&et.isPerspectiveCamera&&(D={camera:et,fov:et.fov,zoom:et.zoom}),k(et,K,Lt)};function k(et,tt,rt){rt===null?et.matrix.copy(tt.matrixWorld):(et.matrix.copy(rt.matrixWorld),et.matrix.invert(),et.matrix.multiply(tt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(tt.projectionMatrix),et.projectionMatrixInverse.copy(tt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=zr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(K)},this.getCameraTexture=function(et){return g[et]};let N=null;function St(et,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Lt=!1;rt.length!==K.cameras.length&&(K.cameras.length=0,Lt=!0);for(let bt=0;bt<rt.length;bt++){let Bt=rt[bt],qt=null;if(p!==null)qt=p.getViewport(Bt);else{let Zt=f.getViewSubImage(u,Bt);qt=Zt.viewport,bt===0&&(t.setRenderTargetTextures(M,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(M))}let Gt=F[bt];Gt===void 0&&(Gt=new Nn,Gt.layers.enable(bt),Gt.viewport=new Qe,F[bt]=Gt),Gt.matrix.fromArray(Bt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Bt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(qt.x,qt.y,qt.width,qt.height),bt===0&&(K.matrix.copy(Gt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Lt===!0&&K.cameras.push(Gt)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let bt=f.getDepthInformation(rt[0]);bt&&bt.isValid&&bt.texture&&x.init(bt,s.renderState)}if($&&$.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let bt=0;bt<rt.length;bt++){let Bt=rt[bt].camera;if(Bt){let qt=g[Bt];qt||(qt=new Qo,g[Bt]=qt);let Gt=f.getCameraImage(Bt);qt.sourceTexture=Gt}}}}for(let rt=0;rt<w.length;rt++){let Lt=d[rt],$=w[rt];Lt!==null&&$!==void 0&&$.update(Lt,tt,c||o)}N&&N(et,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let ut=new um;ut.setAnimationLoop(St),this.setAnimationLoop=function(et){N=et},this.dispose=function(){}}},gM=new Ce,Mm=new Ie;Mm.set(-1,0,0,0,1,0,0,0,1);function xM(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,nf(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,b,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),u(x,g),g.isMeshPhysicalMaterial&&p(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),_(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,b,S):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Yn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Yn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let b=t.get(g),S=b.envMap,M=b.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(gM.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Mm),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,b,S){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*b,x.scale.value=S*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function u(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function p(x,g,b){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function _(x,g){let b=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vM(i,t,e,n){let s={},r={};function o(b,S){let M=S.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,S){let M=s[b.id];M===void 0&&(m(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",x));let w=S.program;n.updateUBOMapping(b,w);let d=t.render.frame;r[b.id]!==d&&(c(b),r[b.id]=d)}function l(b){let S=i.createBuffer(),M=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],M=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let d=0,v=M.length;d<v;d++){let y=M[d];if(Array.isArray(y))for(let D=0,E=y.length;D<E;D++)h(y[D],d,D,w);else h(y,d,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,S,M,w){if(u(b,S,M,w)===!0){let d=b.__offset,v=b.value;if(Array.isArray(v)){let y=0;for(let D=0;D<v.length;D++){let E=v[D],I=_(E,!0);f(E,b.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,b.__data)}}function f(b,S,M){typeof b=="number"||typeof b=="boolean"?S[M]=b:b.isMatrix3?(S[M]=b.elements[0],S[M+1]=b.elements[1],S[M+2]=b.elements[2],S[M+3]=0,S[M+4]=b.elements[3],S[M+5]=b.elements[4],S[M+6]=b.elements[5],S[M+7]=0,S[M+8]=b.elements[6],S[M+9]=b.elements[7],S[M+10]=b.elements[8],S[M+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-M),M):b.toArray(S,M)}function u(b,S,M,w){let d=b.value,v=S+"_"+M;if(Array.isArray(d)){w[v]===void 0&&(w[v]=[]);let y=w[v],D=!1;for(let E=0;E<d.length;E++)p(d[E],y,E)===!0&&(D=!0);return D}return p(d,w,v)}function p(b,S,M){if(S[M]===void 0)return typeof b=="number"||typeof b=="boolean"?S[M]=b:ArrayBuffer.isView(b)?S[M]=b.slice():S[M]=b.clone(),!0;{let w=S[M];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return S[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function m(b){let S=b.uniforms,M=0,w=16;for(let v=0,y=S.length;v<y;v++){let D=Array.isArray(S[v])?S[v]:[S[v]];for(let E=0,I=D.length;E<I;E++){let F=D[E],K=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(S[v])||Array.isArray(F.value),H=M;for(let Z=0,pt=K.length;Z<pt;Z++){let nt=K[Z],k=_(nt,P),N=M%w,St=N%k.boundary,ut=N+St;M+=St,ut!==0&&w-ut<k.storage&&(M+=w-ut),Z===0&&(H=M),M+=k.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let d=M%w;return d>0&&(M+=w-d),b.__size=M,b.__cache={},this}function _(b,S){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(b){let S=b.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function _M(){return $i===null&&($i=new ir(yM,16,16,Ws,Gi),$i.name="DFG_LUT",$i.minFilter=Hn,$i.magFilter=Hn,$i.wrapS=Yi,$i.wrapT=Yi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var ch=class{constructor(t={}){let{canvas:e=Ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ri}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=p,x=new Set([Cc,Ec,Ac]),g=new Set([ri,ki,no,lr,Sc,wc]),b=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,d=null,v=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,F=null,K=null,P=null,H=null;this._outputColorSpace=Ke;let G=0,Z=0,pt=null,nt=-1,k=null,N=new Qe,St=new Qe,ut=null,et=new Qt(0),tt=0,rt=e.width,Lt=e.height,$=1,It=null,Xt=null,bt=new Qe(0,0,rt,Lt),Bt=new Qe(0,0,rt,Lt),qt=!1,Gt=new Zi,Zt=new Zl,ue=!1,ve=!1,ne=new Ce,_e=new W,fe=new Qe,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function $t(){return pt===null?$:1}let B=n;function Ht(A,j){return e.getContext(A,j)}let Wt,te,zt,Mt,kt,Vt,L,T,V,vt,mt,Dt,Ft,yt,Pt,Kt,Y,Rt,X,R,U,q,ft;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",it,!1),B===null){let j="webgl2";if(B=Ht(j,A),B===null)throw Ht(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(A){throw e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Ee("WebGLRenderer: "+A.message),A}function ot(){Wt=new I_(B),Wt.init(),U=new dM(B,Wt),te=new __(B,Wt,t,U),zt=new uM(B,Wt),te.reversedDepthBuffer&&u&&zt.buffers.depth.setReversed(!0),K=B.createFramebuffer(),P=B.createFramebuffer(),H=B.createFramebuffer(),Mt=new N_(B),kt=new J1,Vt=new fM(B,Wt,zt,kt,te,U,Mt),L=new P_(E),T=new Fx(B),q=new v_(B,T),V=new L_(B,T,Mt,q),vt=new F_(B,V,T,q,Mt),Rt=new U_(B,te,Vt),Pt=new M_(kt),mt=new $1(E,L,Wt,te,q,Pt),Dt=new xM(E,kt),Ft=new Q1,yt=new rM(Wt),Y=new x_(E,L,zt,vt,m,l),Kt=new hM(E,vt,te),ft=new vM(B,Mt,te,zt),X=new y_(B,Wt,Mt),R=new D_(B,Wt,Mt),Mt.programs=mt.programs,E.capabilities=te,E.extensions=Wt,E.properties=kt,E.renderLists=Ft,E.shadowMap=Kt,E.state=zt,E.info=Mt}_!==ri&&(D=new B_(_,e.width,e.height,a,s,r));let at=new Mf(E,B);this.xr=at,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(rt,Lt,!1))},this.getSize=function(A){return A.set(rt,Lt)},this.setSize=function(A,j,Tt=!0){if(at.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=A,Lt=j,e.width=Math.floor(A*$),e.height=Math.floor(j*$),Tt===!0&&(e.style.width=A+"px",e.style.height=j+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(rt*$,Lt*$).floor()},this.setDrawingBufferSize=function(A,j,Tt){rt=A,Lt=j,$=Tt,e.width=Math.floor(A*Tt),e.height=Math.floor(j*Tt),this.setViewport(0,0,A,j)},this.setEffects=function(A){if(_===ri){Ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let j=0;j<A.length;j++)if(A[j].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(bt)},this.setViewport=function(A,j,Tt,dt){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,j,Tt,dt),zt.viewport(N.copy(bt).multiplyScalar($t()).round())},this.getScissor=function(A){return A.copy(Bt)},this.setScissor=function(A,j,Tt,dt){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,j,Tt,dt),zt.scissor(St.copy(Bt).multiplyScalar($t()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(A){zt.setScissorTest(qt=A)},this.setOpaqueSort=function(A){It=A},this.setTransparentSort=function(A){Xt=A},this.getClearColor=function(A){return A.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,Tt=!0){let dt=0;if(A){let xt=!1;if(pt!==null){let ie=pt.texture.format;xt=x.has(ie)}if(xt){let ie=pt.texture.type,pe=g.has(ie),se=Y.getClearColor(),ae=Y.getClearAlpha(),Se=se.r,Re=se.g,ze=se.b;pe?(b[0]=Se,b[1]=Re,b[2]=ze,b[3]=ae,B.clearBufferuiv(B.COLOR,0,b)):(S[0]=Se,S[1]=Re,S[2]=ze,S[3]=ae,B.clearBufferiv(B.COLOR,0,S))}else dt|=B.COLOR_BUFFER_BIT}j&&(dt|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Tt&&(dt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&B.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Y.dispose(),Ft.dispose(),yt.dispose(),Vt.dispose(),kt.dispose(),L.dispose(),vt.dispose(),V.dispose(),q.dispose(),ft.dispose(),mt.dispose(),at.dispose(),at.removeEventListener("sessionstart",_t),at.removeEventListener("sessionend",gt),st.stop()};function wt(A){A.preventDefault(),Wo("WebGLRenderer: Context Lost."),I=!0}function Ut(){Wo("WebGLRenderer: Context Restored."),I=!1;let A=Mt.autoReset,j=Kt.enabled,Tt=Kt.autoUpdate,dt=Kt.needsUpdate,xt=Kt.type;ot(),Mt.autoReset=A,Kt.enabled=j,Kt.autoUpdate=Tt,Kt.needsUpdate=dt,Kt.type=xt}function it(A){Ee("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){let j=A.target;j.removeEventListener("dispose",Q),Ct(j)}function Ct(A){ht(A),kt.remove(A)}function ht(A){let j=kt.get(A).programs;j!==void 0&&(j.forEach(function(Tt){mt.releaseProgram(Tt)}),A.isShaderMaterial&&mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,Tt,dt,xt,ie){j===null&&(j=we);let pe=xt.isMesh&&xt.matrixWorld.determinantAffine()<0,se=je(A,j,Tt,dt,xt);zt.setMaterial(dt,pe);let ae=Tt.index,Se=1;if(dt.wireframe===!0){if(ae=V.getWireframeAttribute(Tt),ae===void 0)return;Se=2}let Re=Tt.drawRange,ze=Tt.attributes.position,de=Re.start*Se,Ue=(Re.start+Re.count)*Se;ie!==null&&(de=Math.max(de,ie.start*Se),Ue=Math.min(Ue,(ie.start+ie.count)*Se)),ae!==null?(de=Math.max(de,0),Ue=Math.min(Ue,ae.count)):ze!=null&&(de=Math.max(de,0),Ue=Math.min(Ue,ze.count));let rn=Ue-de;if(rn<0||rn===1/0)return;q.setup(xt,dt,se,Tt,ae);let qe,en=X;if(ae!==null&&(qe=T.get(ae),en=R,en.setIndex(qe)),xt.isMesh)dt.wireframe===!0?(zt.setLineWidth(dt.wireframeLinewidth*$t()),en.setMode(B.LINES)):en.setMode(B.TRIANGLES);else if(xt.isLine){let Ln=dt.linewidth;Ln===void 0&&(Ln=1),zt.setLineWidth(Ln*$t()),xt.isLineSegments?en.setMode(B.LINES):xt.isLineLoop?en.setMode(B.LINE_LOOP):en.setMode(B.LINE_STRIP)}else xt.isPoints?en.setMode(B.POINTS):xt.isSprite&&en.setMode(B.TRIANGLES);if(xt.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))en.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Ln=xt._multiDrawStarts,ye=xt._multiDrawCounts,Mn=xt._multiDrawCount,Ze=ae?T.get(ae).bytesPerElement:1,Qi=kt.get(dt).currentProgram.getUniforms();for(let Rn=0;Rn<Mn;Rn++)Qi.setValue(B,"_gl_DrawID",Rn),en.render(Ln[Rn]/Ze,ye[Rn])}else if(xt.isInstancedMesh)en.renderInstances(de,rn,xt.count);else if(Tt.isInstancedBufferGeometry){let Ln=Tt._maxInstanceCount!==void 0?Tt._maxInstanceCount:1/0,ye=Math.min(Tt.instanceCount,Ln);en.renderInstances(de,rn,ye)}else en.render(de,rn)};function Nt(A,j,Tt,dt){F!==null&&A.isNodeMaterial&&F.setObject(dt,A),ue===!0&&Pt.setState(A,Tt,!1),A.transparent===!0&&A.side===Je&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,xe(A,j,dt),A.side=Fn,A.needsUpdate=!0,xe(A,j,dt),A.side=Je):xe(A,j,dt)}this.compile=function(A,j,Tt=null){Tt===null&&(Tt=A),F!==null&&F.renderStart(A,j,Tt),d=yt.get(Tt),d.init(j),y.push(d),Tt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(j.layers)&&(d.pushLight(xt),xt.castShadow&&d.pushShadow(xt))}),A!==Tt&&A.traverseVisible(function(xt){xt.isLight&&xt.layers.test(j.layers)&&(d.pushLight(xt),xt.castShadow&&d.pushShadow(xt))}),d.setupLights(),F!==null&&F.updateLights(d.state.lightsArray),ve=this.localClippingEnabled,ue=Pt.init(this.clippingPlanes,ve),ue===!0&&Pt.setGlobalState(this.clippingPlanes,j),F!==null&&Kt.render(d.state.shadowsArray,Tt,j);let dt=new Set;return A.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let ie=xt.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let se=ie[pe];Nt(se,Tt,j,xt),dt.add(se)}else Nt(ie,Tt,j,xt),dt.add(ie)}),d=y.pop(),F!==null&&F.renderEnd(),dt},this.compileAsync=function(A,j,Tt=null){let dt=this.compile(A,j,Tt);return new Promise(xt=>{function ie(){if(dt.forEach(function(pe){let ae=kt.get(pe).currentProgram;(ae===void 0||ae.isReady())&&dt.delete(pe)}),dt.size===0){xt(A);return}setTimeout(ie,10)}Wt.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let J=null;function O(A){J&&J(A)}function _t(){st.stop()}function gt(){st.start()}let st=new um;st.setAnimationLoop(O),typeof self<"u"&&st.setContext(self),this.setAnimationLoop=function(A){J=A,at.setAnimationLoop(A),A===null?st.stop():st.start()},at.addEventListener("sessionstart",_t),at.addEventListener("sessionend",gt),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){Ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,j);let Tt=at.enabled===!0&&at.isPresenting===!0,dt=D!==null&&(pt===null||Tt)&&D.begin(E,pt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(j),j=at.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,j,pt),d=yt.get(A,y.length),d.init(j),d.state.textureUnits=Vt.getTextureUnits(),y.push(d),ne.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Zt.setFromArrayCamera(j):Gt.setFromProjectionMatrix(ne,Mi,j.reversedDepth),ve=this.localClippingEnabled,ue=Pt.init(this.clippingPlanes,ve),w=Ft.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let pe=E.xr.getDepthSensingMesh();pe!==null&&Ot(pe,j,-1/0,E.sortObjects)}Ot(A,j,0,E.sortObjects),w.finish(),F!==null&&F.updateLights(d.state.lightsArray),E.sortObjects===!0&&w.sort(It,Xt),be=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,be&&Y.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Pt.beginShadows();let xt=d.state.shadowsArray;if(Kt.render(xt,A,j),ue===!0&&Pt.endShadows(),(dt&&D.hasRenderPass())===!1){let pe=w.opaque,se=w.transmissive;if(d.setupLights(),j.isArrayCamera){let ae=j.cameras;if(se.length>0)for(let Se=0,Re=ae.length;Se<Re;Se++){let ze=ae[Se];oe(pe,se,A,ze)}be&&Y.render(A);for(let Se=0,Re=ae.length;Se<Re;Se++){let ze=ae[Se];Jt(w,A,ze,ze.viewport)}}else se.length>0&&oe(pe,se,A,j),be&&Y.render(A),Jt(w,A,j)}pt!==null&&Z===0&&(Vt.updateMultisampleRenderTarget(pt),Vt.updateRenderTargetMipmap(pt)),dt&&D.end(E),A.isScene===!0&&A.onAfterRender(E,A,j),q.resetDefaultState(),nt=-1,k=null,y.pop(),y.length>0?(d=y[y.length-1],Vt.setTextureUnits(d.state.textureUnits),ue===!0&&Pt.setGlobalState(E.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,F!==null&&F.renderEnd()};function Ot(A,j,Tt,dt){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)Tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){let pe=j.isArrayCamera?Zt:Gt;if(!A.frustumCulled||A.intersectsFrustum(pe)){dt&&fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);let se=vt.update(A),ae=A.material;ae.visible&&w.push(A,se,ae,Tt,fe.z,null,j)}}else if(A.isMesh||A.isLine||A.isPoints){let pe=j.isArrayCamera?Zt:Gt;if(!A.frustumCulled||A.intersectsFrustum(pe)){let se=vt.update(A),ae=A.material;if(dt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),fe.copy(A.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),fe.copy(se.boundingSphere.center)),fe.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(ae)){let Se=se.groups;for(let Re=0,ze=Se.length;Re<ze;Re++){let de=Se[Re],Ue=ae[de.materialIndex];Ue&&Ue.visible&&w.push(A,se,Ue,Tt,fe.z,de,j)}}else ae.visible&&w.push(A,se,ae,Tt,fe.z,null,j)}}}let ie=A.children;for(let pe=0,se=ie.length;pe<se;pe++)Ot(ie[pe],j,Tt,dt)}function Jt(A,j,Tt,dt){let{opaque:xt,transmissive:ie,transparent:pe}=A;d.setupLightsView(Tt),ue===!0&&Pt.setGlobalState(E.clippingPlanes,Tt),dt&&zt.viewport(N.copy(dt)),xt.length>0&&le(xt,j,Tt),ie.length>0&&le(ie,j,Tt),pe.length>0&&le(pe,j,Tt),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function oe(A,j,Tt,dt){if((Tt.isScene===!0?Tt.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[dt.id]===void 0){let de=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[dt.id]=new ei(1,1,{generateMipmaps:!0,type:de?Gi:ri,minFilter:xs,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let ie=d.state.transmissionRenderTarget[dt.id],pe=dt.viewport||N;ie.setSize(pe.z*E.transmissionResolutionScale,pe.w*E.transmissionResolutionScale);let se=E.getRenderTarget(),ae=E.getActiveCubeFace(),Se=E.getActiveMipmapLevel();E.setRenderTarget(ie),E.getClearColor(et),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),be&&Y.render(Tt);let Re=E.toneMapping;E.toneMapping=Ki;let ze=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),d.setupLightsView(dt),ue===!0&&Pt.setGlobalState(E.clippingPlanes,dt),le(A,Tt,dt),Vt.updateMultisampleRenderTarget(ie),Vt.updateRenderTargetMipmap(ie),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ue=0,rn=j.length;Ue<rn;Ue++){let qe=j[Ue],{object:en,geometry:Ln,material:ye,group:Mn}=qe;if(ye.side===Je&&en.layers.test(dt.layers)){let Ze=ye.side;ye.side=Yn,ye.needsUpdate=!0,jt(en,Tt,dt,Ln,ye,Mn),ye.side=Ze,ye.needsUpdate=!0,de=!0}}de===!0&&(Vt.updateMultisampleRenderTarget(ie),Vt.updateRenderTargetMipmap(ie))}E.setRenderTarget(se,ae,Se),E.setClearColor(et,tt),ze!==void 0&&(dt.viewport=ze),E.toneMapping=Re}function le(A,j,Tt){let dt=j.isScene===!0?j.overrideMaterial:null;for(let xt=0,ie=A.length;xt<ie;xt++){let pe=A[xt],{object:se,geometry:ae,group:Se}=pe,Re=pe.material;Re.allowOverride===!0&&dt!==null&&(Re=dt),se.layers.test(Tt.layers)&&jt(se,j,Tt,ae,Re,Se)}}function jt(A,j,Tt,dt,xt,ie){F!==null&&xt.isNodeMaterial&&F.setObject(A,xt),A.onBeforeRender(E,j,Tt,dt,xt,ie),A.modelViewMatrix.multiplyMatrices(Tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),xt.onBeforeRender(E,j,Tt,dt,A,ie),xt.transparent===!0&&xt.side===Je&&xt.forceSinglePass===!1?(xt.side=Yn,xt.needsUpdate=!0,E.renderBufferDirect(Tt,j,dt,xt,A,ie),xt.side=Fn,xt.needsUpdate=!0,E.renderBufferDirect(Tt,j,dt,xt,A,ie),xt.side=Je):E.renderBufferDirect(Tt,j,dt,xt,A,ie),A.onAfterRender(E,j,Tt,dt,xt,ie)}function ee(A){let j=0;for(let Tt of A)Tt.texture!==null&&j++;return j}function xe(A,j,Tt){j.isScene!==!0&&(j=we);let dt=kt.get(A),xt=d.state.lights,ie=d.state.shadowsArray,pe=xt.state.version,se=mt.getParameters(A,xt.state,ie,j,Tt,d.state.lightProbeGridArray),ae=mt.getProgramCacheKey(se),Se=dt.programs;dt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?j.environment:null,dt.fog=j.fog;let Re=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;dt.envMap=L.get(A.envMap||dt.environment,Re),dt.envMapRotation=dt.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,Se===void 0&&(A.addEventListener("dispose",Q),Se=new Map,dt.programs=Se,dt.programVariants=new Map);let ze=Se.get(ae);if(ze!==void 0){if(dt.currentProgram===ze&&dt.lightsStateVersion===pe)return Ye(A,se),ze}else se.uniforms=mt.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,Tt,se),A.onBeforeCompile(se,E),ze=mt.acquireProgram(se,ae),Se.set(ae,ze),dt.uniforms=se.uniforms;let de=dt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(de.clippingPlanes=Pt.uniform),Ye(A,se),dt.needsLights=An(A),dt.lightsStateVersion=pe,dt.needsLights&&(de.ambientLightColor.value=xt.state.ambient,de.lightProbe.value=xt.state.probe,de.sunLights.value=xt.state.sun,de.sunLightShadows.value=xt.state.sunShadow,de.directionalLights.value=xt.state.directional,de.directionalLightShadows.value=xt.state.directionalShadow,de.spotLights.value=xt.state.spot,de.spotLightShadows.value=xt.state.spotShadow,de.rectAreaLights.value=xt.state.rectArea,de.ltc_1.value=xt.state.rectAreaLTC1,de.ltc_2.value=xt.state.rectAreaLTC2,de.pointLights.value=xt.state.point,de.pointLightShadows.value=xt.state.pointShadow,de.hemisphereLights.value=xt.state.hemi,de.sunShadowMatrix.value=xt.state.sunShadowMatrix,de.sunShadowCascade.value=xt.state.sunShadowCascade,de.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,de.spotLightMatrix.value=xt.state.spotLightMatrix,de.spotLightMap.value=xt.state.spotLightMap,de.pointShadowMatrix.value=xt.state.pointShadowMatrix),dt.numLightProbeGrids=ee(d.state.lightProbeGridArray),dt.currentProgram=ze,dt.uniformsList=null,ze}function ge(A,j,Tt,dt,xt){let ie=kt.get(A),pe=ie.currentProgram.id+","+dt+","+xt,se=ie.programVariants.get(pe);return se===void 0?(se=xe(A,j,Tt),ie.programVariants.set(pe,se)):(ie.currentProgram=se,ie.uniformsList=null,ie.outputColorSpace=dt,ie.toneMapping=xt),se}function Me(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=so.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Ye(A,j){let Tt=kt.get(A);Tt.outputColorSpace=j.outputColorSpace,Tt.batching=j.batching,Tt.batchingColor=j.batchingColor,Tt.instancing=j.instancing,Tt.instancingColor=j.instancingColor,Tt.instancingMorph=j.instancingMorph,Tt.skinning=j.skinning,Tt.morphTargets=j.morphTargets,Tt.morphNormals=j.morphNormals,Tt.morphColors=j.morphColors,Tt.morphTargetsCount=j.morphTargetsCount,Tt.numClippingPlanes=j.numClippingPlanes,Tt.numIntersection=j.numClipIntersection,Tt.vertexAlphas=j.vertexAlphas,Tt.vertexTangents=j.vertexTangents,Tt.toneMapping=j.toneMapping}function je(A,j,Tt,dt,xt){j.isScene!==!0&&(j=we),Vt.resetTextureUnits();let ie=j.fog,pe=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?j.environment:null,se=pt===null?E.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ve.workingColorSpace,ae=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,Se=L.get(dt.envMap||pe,ae),Re=dt.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,ze=!!Tt.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),de=!!Tt.morphAttributes.position,Ue=!!Tt.morphAttributes.normal,rn=!!Tt.morphAttributes.color,qe=Ki;dt.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(qe=E.toneMapping);let en=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,Ln=en!==void 0?en.length:0,ye=kt.get(dt),Mn=d.state.lights;if(ue===!0&&(ve===!0||A!==k)){let on=A===k&&dt.id===nt;Pt.setState(dt,A,on)}let Ze=!1,Qi=!1;dt.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Mn.state.version||xt.isBatchedMesh&&ye.batching===!1||!xt.isBatchedMesh&&ye.batching===!0||xt.isBatchedMesh&&ye.batchingColor===!0&&xt._colorsTexture===null||xt.isBatchedMesh&&ye.batchingColor===!1&&xt._colorsTexture!==null||xt.isInstancedMesh&&ye.instancing===!1||!xt.isInstancedMesh&&ye.instancing===!0||xt.isSkinnedMesh&&ye.skinning===!1||!xt.isSkinnedMesh&&ye.skinning===!0||xt.isInstancedMesh&&ye.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&ye.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&ye.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&ye.instancingMorph===!1&&xt.morphTexture!==null||ye.envMap!==Se||dt.fog===!0&&ye.fog!==ie||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Pt.numPlanes||ye.numIntersection!==Pt.numIntersection)||ye.vertexAlphas!==Re||ye.vertexTangents!==ze||ye.morphTargets!==de||ye.morphNormals!==Ue||ye.morphColors!==rn||ye.morphTargetsCount!==Ln||ye.numLightProbeGrids!==ee(d.state.lightProbeGridArray)?Ze=!0:(ye.outputColorSpace!==se||ye.toneMapping!==qe)&&(Qi=!0):(Ze=!0,ye.__version=dt.version);let Rn=ye.currentProgram;(Ze===!0||Qi===!0)&&(Rn=Qi===!0?ge(dt,j,xt,se,qe):xe(dt,j,xt),F&&dt.isNodeMaterial&&F.onUpdateProgram(dt,Rn,ye));let Ss=!1,xi=!1,ts=!1,We=Rn.getUniforms(),bn=ye.uniforms;if(zt.useProgram(Rn.program)&&(Ss=!0,xi=!0,ts=!0),dt.id!==nt&&(nt=dt.id,xi=!0),Ss||k!==A){zt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),We.setValue(B,"projectionMatrix",A.projectionMatrix),We.setValue(B,"viewMatrix",A.matrixWorldInverse);let an=We.map.cameraPosition;an!==void 0&&an.setValue(B,_e.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&We.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&We.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,xi=!0,ts=!0)}if(ye.needsLights&&(Mn.state.sunShadowMap.length>0&&We.setValue(B,"sunShadowMap",Mn.state.sunShadowMap,Vt),Mn.state.directionalShadowMap.length>0&&We.setValue(B,"directionalShadowMap",Mn.state.directionalShadowMap,Vt),Mn.state.spotShadowMap.length>0&&We.setValue(B,"spotShadowMap",Mn.state.spotShadowMap,Vt),Mn.state.pointShadowMap.length>0&&We.setValue(B,"pointShadowMap",Mn.state.pointShadowMap,Vt)),xt.isSkinnedMesh){We.setOptional(B,xt,"bindMatrix"),We.setOptional(B,xt,"bindMatrixInverse");let on=xt.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),We.setValue(B,"boneTexture",on.boneTexture,Vt))}xt.isBatchedMesh&&(We.setOptional(B,xt,"batchingTexture"),We.setValue(B,"batchingTexture",xt._matricesTexture,Vt),We.setOptional(B,xt,"batchingIdTexture"),We.setValue(B,"batchingIdTexture",xt._indirectTexture,Vt),We.setOptional(B,xt,"batchingColorTexture"),xt._colorsTexture!==null&&We.setValue(B,"batchingColorTexture",xt._colorsTexture,Vt));let li=Tt.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&Rt.update(xt,Tt,Rn),(xi||ye.receiveShadow!==xt.receiveShadow)&&(ye.receiveShadow=xt.receiveShadow,We.setValue(B,"receiveShadow",xt.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&j.environment!==null&&(bn.envMapIntensity.value=j.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=_M()),xi){if(We.setValue(B,"toneMappingExposure",E.toneMappingExposure),ye.needsLights&&Te(bn,ts),ie&&dt.fog===!0&&Dt.refreshFogUniforms(bn,ie),Dt.refreshMaterialUniforms(bn,dt,$,Lt,d.state.transmissionRenderTarget[A.id]),ye.needsLights&&ye.numLightProbeGrids>0){let on=M,an=0;for(let Ci of d.state.lightProbeGridArray)Ci.texture!==null&&(on.textures[an]=Ci.texture,on.min[an]=Ci.boundingBox.min,on.max[an]=Ci.boundingBox.max,on.resolution[an]=Ci.resolution,an++);for(let Ci in on)on[Ci].length=an;bn.probesSH.value=on.textures,bn.probesMin.value=on.min,bn.probesMax.value=on.max,bn.probesResolution.value=on.resolution}so.upload(B,Me(ye),bn,Vt)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(so.upload(B,Me(ye),bn,Vt),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&We.setValue(B,"center",xt.center),We.setValue(B,"modelViewMatrix",xt.modelViewMatrix),We.setValue(B,"normalMatrix",xt.normalMatrix),We.setValue(B,"modelMatrix",xt.matrixWorld),dt.uniformsGroups!==void 0){let on=dt.uniformsGroups;for(let an=0,Ci=on.length;an<Ci;an++){let Va=on[an];ft.update(Va,Rn),ft.bind(Va,Rn)}}return Rn}function Te(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.sunLights.needsUpdate=j,A.sunLightShadows.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function An(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(A,j,Tt){let dt=kt.get(A);dt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),kt.get(A.texture).__webglTexture=j,kt.get(A.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:Tt,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){let Tt=kt.get(A);Tt.__webglFramebuffer=j,Tt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(A,j=0,Tt=0){pt=A,G=j,Z=Tt;let dt=null,xt=!1,ie=!1;if(A){let se=kt.get(A);if(se.__useDefaultFramebuffer!==void 0){zt.bindFramebuffer(B.FRAMEBUFFER,se.__webglFramebuffer),N.copy(A.viewport),St.copy(A.scissor),ut=A.scissorTest,zt.viewport(N),zt.scissor(St),zt.setScissorTest(ut),nt=-1;return}else if(se.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(se.__hasExternalTextures)Vt.rebindTextures(A,kt.get(A.texture).__webglTexture,kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Re=A.depthTexture;if(se.__boundDepthTexture!==Re){if(Re!==null&&kt.has(Re)&&(A.width!==Re.image.width||A.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let ae=A.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(ie=!0);let Se=kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Se[j])?dt=Se[j][Tt]:dt=Se[j],xt=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?dt=kt.get(A).__webglMultisampledFramebuffer:Array.isArray(Se)?dt=Se[Tt]:dt=Se,N.copy(A.viewport),St.copy(A.scissor),ut=A.scissorTest}else N.copy(bt).multiplyScalar($).floor(),St.copy(Bt).multiplyScalar($).floor(),ut=qt;if(Tt!==0&&(dt=K),zt.bindFramebuffer(B.FRAMEBUFFER,dt)&&zt.drawBuffers(A,dt),zt.viewport(N),zt.scissor(St),zt.setScissorTest(ut),xt){let se=kt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,se.__webglTexture,Tt)}else if(ie){let se=j;for(let ae=0;ae<A.textures.length;ae++){let Se=kt.get(A.textures[ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ae,Se.__webglTexture,Tt,se)}}else if(A!==null&&Tt!==0){let se=kt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,se.__webglTexture,Tt)}nt=-1};function qn(A){let j=kt.get(A);return(j.__readFormat!==A.format||j.__readType!==A.type)&&(j.__readFormat=A.format,j.__readType=A.type,j.__formatReadable=te.textureFormatReadable(A.format),j.__typeReadable=te.textureTypeReadable(A.type)),j}this.readRenderTargetPixels=function(A,j,Tt,dt,xt,ie,pe,se=0){if(!(A&&A.isWebGLRenderTarget)){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(ae=ae[pe],Array.isArray(ae)&&(ae=ae[0])),ae){zt.bindFramebuffer(B.FRAMEBUFFER,ae);try{let Se=A.textures[se],Re=Se.format,ze=Se.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+se);let de=qn(Se);if(de.__formatReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-dt&&Tt>=0&&Tt<=A.height-xt&&B.readPixels(j,Tt,dt,xt,U.convert(Re),U.convert(ze),ie)}finally{let Se=pt!==null?kt.get(pt).__webglFramebuffer:null;zt.bindFramebuffer(B.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(A,j,Tt,dt,xt,ie,pe,se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(ae=ae[pe],Array.isArray(ae)&&(ae=ae[0])),ae)if(j>=0&&j<=A.width-dt&&Tt>=0&&Tt<=A.height-xt){zt.bindFramebuffer(B.FRAMEBUFFER,ae);let Se=A.textures[se],Re=Se.format,ze=Se.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+se);let de=qn(Se);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ue),B.bufferData(B.PIXEL_PACK_BUFFER,ie.byteLength,B.STREAM_READ),B.readPixels(j,Tt,dt,xt,U.convert(Re),U.convert(ze),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let rn=pt!==null?kt.get(pt).__webglFramebuffer:null;zt.bindFramebuffer(B.FRAMEBUFFER,rn);let qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dp(B,qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ue),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ie),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ue),B.deleteSync(qe),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,j=null,Tt=0){let dt=Math.pow(2,-Tt),xt=Math.floor(A.image.width*dt),ie=Math.floor(A.image.height*dt),pe=j!==null?j.x:0,se=j!==null?j.y:0;Vt.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Tt,0,0,pe,se,xt,ie),zt.unbindTexture()},this.copyTextureToTexture=function(A,j,Tt=null,dt=null,xt=0,ie=0){let pe,se,ae,Se,Re,ze,de,Ue,rn,qe=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(Tt!==null)pe=Tt.max.x-Tt.min.x,se=Tt.max.y-Tt.min.y,ae=Tt.isBox3?Tt.max.z-Tt.min.z:1,Se=Tt.min.x,Re=Tt.min.y,ze=Tt.isBox3?Tt.min.z:0;else{let We=Math.pow(2,-xt);pe=Math.floor(qe.width*We),se=Math.floor(qe.height*We),A.isDataArrayTexture?ae=qe.depth:A.isData3DTexture?ae=Math.floor(qe.depth*We):ae=1,Se=0,Re=0,ze=0}dt!==null?(de=dt.x,Ue=dt.y,rn=dt.z):(de=0,Ue=0,rn=0);let en=U.convert(j.format),Ln=U.convert(j.type),ye;j.isData3DTexture?(Vt.setTexture3D(j,0),ye=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Vt.setTexture2DArray(j,0),ye=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(j,0),ye=B.TEXTURE_2D),zt.activeTexture(B.TEXTURE0),zt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),zt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),zt.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);let Mn=zt.getParameter(B.UNPACK_ROW_LENGTH),Ze=zt.getParameter(B.UNPACK_IMAGE_HEIGHT),Qi=zt.getParameter(B.UNPACK_SKIP_PIXELS),Rn=zt.getParameter(B.UNPACK_SKIP_ROWS),Ss=zt.getParameter(B.UNPACK_SKIP_IMAGES);zt.pixelStorei(B.UNPACK_ROW_LENGTH,qe.width),zt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qe.height),zt.pixelStorei(B.UNPACK_SKIP_PIXELS,Se),zt.pixelStorei(B.UNPACK_SKIP_ROWS,Re),zt.pixelStorei(B.UNPACK_SKIP_IMAGES,ze);let xi=A.isDataArrayTexture||A.isData3DTexture,ts=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){let We=kt.get(A),bn=kt.get(j),li=kt.get(We.__renderTarget),on=kt.get(bn.__renderTarget);zt.bindFramebuffer(B.READ_FRAMEBUFFER,li.__webglFramebuffer),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let an=0;an<ae;an++)xi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(A).__webglTexture,xt,ze+an),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(j).__webglTexture,ie,rn+an)),B.blitFramebuffer(Se,Re,Se+pe,Re+se,de,Ue,de+pe,Ue+se,B.DEPTH_BUFFER_BIT,B.NEAREST);zt.bindFramebuffer(B.READ_FRAMEBUFFER,null),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(xt!==0||A.isRenderTargetTexture||kt.has(A)){let We=kt.get(A),bn=kt.get(j);zt.bindFramebuffer(B.READ_FRAMEBUFFER,P),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let li=0;li<ae;li++)xi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.__webglTexture,xt,ze+li):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,xt),ts?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,bn.__webglTexture,ie,rn+li):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,bn.__webglTexture,ie),xt!==0?B.blitFramebuffer(Se,Re,Se+pe,Re+se,de,Ue,de+pe,Ue+se,B.COLOR_BUFFER_BIT,B.NEAREST):ts?B.copyTexSubImage3D(ye,ie,de,Ue,rn+li,Se,Re,pe,se):B.copyTexSubImage2D(ye,ie,de,Ue,Se,Re,pe,se);zt.bindFramebuffer(B.READ_FRAMEBUFFER,null),zt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ts?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(ye,ie,de,Ue,rn,pe,se,ae,en,Ln,qe.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(ye,ie,de,Ue,rn,pe,se,ae,en,qe.data):B.texSubImage3D(ye,ie,de,Ue,rn,pe,se,ae,en,Ln,qe):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ie,de,Ue,pe,se,en,Ln,qe.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ie,de,Ue,qe.width,qe.height,en,qe.data):B.texSubImage2D(B.TEXTURE_2D,ie,de,Ue,pe,se,en,Ln,qe);zt.pixelStorei(B.UNPACK_ROW_LENGTH,Mn),zt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ze),zt.pixelStorei(B.UNPACK_SKIP_PIXELS,Qi),zt.pixelStorei(B.UNPACK_SKIP_ROWS,Rn),zt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ss),ie===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&B.generateMipmap(ye),zt.unbindTexture()},this.initRenderTarget=function(A){kt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),zt.unbindTexture()},this.resetState=function(){G=0,Z=0,pt=null,zt.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}};var bm={type:"change"},Sf={type:"start"},wm={type:"end"},fh=new Bs,Sm=new di,MM=Math.cos(70*_n.DEG2RAD),zn=new W,oi=2*Math.PI,tn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bf=1e-6,dh=class extends xa{constructor(t,e=null){super(t,e),this.state=tn.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Tn,this._lastTargetPosition=new W,this._quat=new Tn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jr,this._sphericalDelta=new Jr,this._scale=1,this._panOffset=new W,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new W,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=SM.bind(this),this._onPointerDown=bM.bind(this),this._onPointerUp=wM.bind(this),this._onContextMenu=IM.bind(this),this._onMouseWheel=EM.bind(this),this._onKeyDown=CM.bind(this),this._onTouchStart=RM.bind(this),this._onTouchMove=PM.bind(this),this._onMouseDown=TM.bind(this),this._onMouseMove=AM.bind(this),this._interceptControlDown=LM.bind(this),this._interceptControlUp=DM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=tn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bm),this.update(),this.state=tn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;zn.copy(e).sub(this.target),zn.applyQuaternion(this._quat),this._spherical.setFromVector3(zn),this.autoRotate&&this.state===tn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),s<-Math.PI?s+=oi:s>Math.PI&&(s-=oi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(zn.setFromSpherical(this._spherical),zn.applyQuaternion(this._quatInverse),e.copy(this.target).add(zn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=zn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new W(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=zn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fh.origin.copy(this.object.position),fh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fh.direction))<MM?this.object.lookAt(this.target):(Sm.setFromNormalAndCoplanarPoint(this.object.up,this.target),fh.intersectPlane(Sm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bf||this._lastTargetPosition.distanceToSquared(this.target)>bf?(this.dispatchEvent(bm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){zn.setFromMatrixColumn(e,0),zn.multiplyScalar(-t),this._panOffset.add(zn)}_panUp(t,e){this.screenSpacePanning===!0?zn.setFromMatrixColumn(e,1):(zn.setFromMatrixColumn(e,0),zn.crossVectors(this.object.up,zn)),zn.multiplyScalar(t),this._panOffset.add(zn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zn.copy(s).sub(this.target);let r=zn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new re,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function SM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wm),this.state=tn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function TM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=tn.DOLLY;break;case Vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tn.ROTATE}break;case Vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tn.PAN}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent(Sf)}function AM(i){switch(this.state){case tn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case tn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case tn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function EM(i){this.enabled===!1||this.enableZoom===!1||this.state!==tn.NONE||(i.preventDefault(),this.dispatchEvent(Sf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(wm))}function CM(i){this.enabled!==!1&&this._handleKeyDown(i)}function RM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1){this.state=tn.NONE;break}this._handleTouchStartRotate(i),this.state=tn.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1){this.state=tn.NONE;break}this._handleTouchStartPan(i),this.state=tn.TOUCH_PAN;break;default:this.state=tn.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=tn.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=tn.TOUCH_DOLLY_ROTATE;break;default:this.state=tn.NONE}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent(Sf)}function PM(i){switch(this._trackPointer(i),this.state){case tn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case tn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case tn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case tn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=tn.NONE}}function IM(i){this.enabled!==!1&&i.preventDefault()}function LM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function DM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var y0=md(Am(),1);var ni=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`,Ms={transparent:!0,depthWrite:!1,blending:gc,blendEquation:gs,blendSrc:xc,blendDst:to,blendSrcAlpha:to,blendDstAlpha:to},Ia=`
  // \u8584\u9727\u7684 Mie \u524D\u5411\u6563\u5C04\uFF08Henyey-Greenstein\uFF0Cg = 0.58\uFF09\uFF1Ac \u662F\u5149\u8D70\u7684\u65B9\u5411\u548C\u300C\u5F80\u93E1\u982D\u300D\u65B9\u5411\u7684\u593E\u89D2\u9918\u5F26\uFF0C\u5149\u671D\u4F60\u4F86\u6700\u4EAE\u3001\u80CC\u8457\u4F60\u6700\u6697
  float hazePhase(float c) { return clamp(0.55 + 0.42 * 0.6636 / pow(1.3364 - 1.16 * c, 1.5), 0.65, 2.3); }
  // \u76F4\u8996\u5149\u675F\u7684\u8EF8\u6642\u5713\u9310\u5074\u9762\u6703\u584C\u6210\u7A7A\u5FC3\u74B0\uFF1A\u6DE1\u6389\uFF0C\u4EA4\u7D66\u71C8\u53E3\u7729\u5149
  float axialFade(float c) { return 1.0 - smoothstep(0.82, 0.985, abs(c)); }
  // \u984F\u8272\u4FDD\u8B77\uFF1A\u5916\u7DE3\u4FDD\u6301\u539F\u8272\u3001\u53EA\u6709\u6838\u5FC3\u5FAE\u5FAE\u63D0\u4EAE\uFF0C\u518D\u628A\u4EAE\u90E8\u67D4\u548C\u58D3\u4E0B\u4F86
  vec3 beamColor(vec3 col, float core) {
    vec3 c = mix(col, vec3(1.0), 0.22 * core * core * core);
    return c / (1.0 + 0.35 * max(c.r, max(c.g, c.b))) * 1.35;
  }
`;function Em(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Qt("#02b4f5")},uC2:{value:new Qt("#f8fafc")},uC3:{value:new Qt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Qt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function Cm(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function Rm(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function Pm(i){return new Ne({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function Im(i,t,e){return new Ne({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:dn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Xs=md(Dm(),1),Nm={flow:0,crowd:1,chart:2,lyric:3,vj:4},NM=["flow","crowd","chart","lyric","vj"],Um={cut:0,glitch:1,flash:2,wipe:3,fade:4},UM=[0,280,420,480,700],FM={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},gh=16,hr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',OM=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,La=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function Om({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new ir(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new Qe(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:gh},()=>new Qe(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=Fm(.6,!0,l),f=Fm(5,!1,l),u=kM(Q=>{c.uPopTex.value=Q}),p=GM(Q=>{c.uYouTex.value=Q}),m=!1,_=!1;function x(){m||(m=!0,c.uIcons.value=VM())}function g(Q,Ct,ht){let Nt=ht.w/ht.h,J=Nt<1?h:f,O=new Ne({uniforms:{...e,...c,uLyTex:J.u.tex,uLyG:J.u.g,uLyN:J.u.n,uLyS:J.u.s,uLyT:J.u.t,uFrame:{value:new Qe(0,0,1,1)},uGAsp:{value:Nt},uAsp:{value:Nt},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:Ct==="side"||Ct==="wall"?1:0},uDots:{value:Ct==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:WM,fragmentShader:XM});Q.material=O,Q.layers.set(2);let _t={mesh:Q,mat:O,role:Ct,typo:J,side:ht.side||(ht.x>.5?"R":"L"),w:ht.w,h:ht.h,x:ht.x,y:ht.y,group:ht.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(_t),O}function b(){let Q=new Map;for(let ht of a)ht.group&&(Q.has(ht.group)||Q.set(ht.group,[]),Q.get(ht.group).push(ht));for(let ht of Q.values()){let Nt=Math.min(...ht.map(gt=>gt.x-gt.w/2)),J=Math.max(...ht.map(gt=>gt.x+gt.w/2)),O=Math.min(...ht.map(gt=>gt.y-gt.h/2)),_t=Math.max(...ht.map(gt=>gt.y+gt.h/2));for(let gt of ht)gt.mat.uniforms.uFrame.value.set((gt.x-gt.w/2-Nt)/(J-Nt),(gt.y-gt.h/2-O)/(_t-O),gt.w/(J-Nt),gt.h/(_t-O)),gt.mat.uniforms.uGAsp.value=(J-Nt)/(_t-O)}for(let ht of a)ht.mat.uniforms.uMirror.value=!ht.group&&ht.x>.5?1:0,ht.delay=ht.role==="side"?0:Math.min(260,Math.abs(ht.x)*5);let Ct=a.find(ht=>ht.role==="side");c.uCrowdAsp.value=tt.aspect=Ct?Ct.w/Ct.h:.6,tt.updateProjectionMatrix()}let S=null,M=[],w=null,d={},v="",y="";function D(Q){if(!Q||!Q.lines){S=null,M=[],w=null,vt=null;return}w={lines:Q.lines,beat:Q.beat||null,climax:Q.climax!=null?+Q.climax:null,ballad:!!Q.ballad},S=Xs.default.plan(w,{dur:Q.dur}),M=Xs.default.notes(w,S.dur);let Ct=w.beat?60/w.beat[0]:0;c.uSpan.value=Ct?Math.min(3.2,Math.max(1.6,4*Ct)):2.5,vt=null}function E(Q){Q=Q||{},Q.cues&&(d=Q.cues),Q.youTitle!=null&&(v=Q.youTitle,_=!0),Q.you!=null&&(y=Q.you,_=!0),c.uYouAsp.value=p.asp,pt=""}let I="",F=0,K=4,P="",H=null,G=!1,Z=!1,pt="",nt=!1,k="",N=-1e9;function St(){if(!H||!G&&!Z)return;let Q=!1,Ct=!1;for(let ht=0;ht<a.length;ht++){let Nt=a[ht];(Nt.cur.m==="lyric"||Nt.trDur&&Nt.from.m==="lyric")&&(Nt.typo===h?Q=!0:Ct=!0)}G&&Q&&(h.draw(H.text,H.sub,H.style),G=!1),Z&&Ct&&(f.draw(H.text,H.sub,H.style),Z=!1)}function ut(Q){if(Q&&Q.line){let Ct=(Q.idx!=null?Q.idx:"")+"|"+Q.line+"|"+(Q.sub||"");if(Ct!==I){I=Ct,P=Q.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let ht=w&&Q.idx!=null&&w.lines[Q.idx];F=ht?ht.t:0,K=ht?Math.max(.8,Xs.default.lineEnd(w,Q.idx,S?S.dur:1e9)-ht.t):4;let Nt=w&&(w.ballad||Xs.default.kindOf(ht)==="listen"),J=n||Nt?3:Math.floor(La((Q.idx||0)*13+5)*3);H={text:P,sub:Q.sub||"",style:J},G=!0,Z=!0,St()}}nt=!!(Q&&Q.pop),nt&&et(Q.pop,Q.popLabel||"",1)}function et(Q,Ct,ht){let Nt=Q+"|"+Ct+"|"+ht;Nt!==pt&&(pt=Nt,k=Q,u.draw(Q,Ct),c.uPopDim.value=ht,ht>=1&&(N=performance.now()))}let tt=new Nn(60,.6,.5,900);tt.layers.set(0),tt.layers.enable(3);let rt=null,Lt=0,$=0,It=0,Xt=-1e9,bt=0,Bt=0,qt=16.7,Gt="",Zt=0,ue=8,ve=0,ne=!1,_e=!1,fe=new W,we=new W,be=new W,$t=new W,B=new W,Ht=o&&o.cage?new W(o.cage.x,o.cage.y,o.cage.z):new W(0,5,(o?o.front:-20)-8),Wt=null,te=null;function zt(){return te||(te=new Ti(new pi({map:HM(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:dn})),te.layers.set(3),te.visible=!!Wt,te.scale.set(2.2,2.2,1),Wt&&te.position.copy($t),t.add(te),te)}function Mt(Q){Wt=Q||null,Q&&$t.set(Q.x,Q.y+1.25,Q.z),te&&(te.visible=!!Q,Q&&te.position.copy($t))}let kt=r.length?Array.from({length:6},(Q,Ct)=>r[Math.floor(La(Ct*97+11)*r.length)]):[];function Vt(Q,Ct,ht){let Nt=o,J=(Nt.front+Nt.back)/2,O=Nt.back-Nt.front,_t=Nt.width,gt=Ot=>OM(Math.min(1,Math.max(0,Ot))),st=60;if(Q==="cageLow"){let Ot=ve>.5?1:-1,Jt=gt(Ct/Math.max(3.5,ht));fe.set(Ht.x+Ot*(3.2-Jt*1.4),Ht.y+(o.drum?.5:-.6)+Jt*.4,Ht.z+6.5-Jt*1.2),we.set(Ht.x,Ht.y+1.65,Ht.z),st=40-6*Jt}else if(Q==="cageOrbit"){let Ot=ve>.5?1:-1,Jt=Ot*(.42+Ct*.09),oe=7.4;fe.set(Ht.x+Math.sin(Jt)*oe,Ht.y+1.4+Math.sin(Ct*.25)*.35,Ht.z+Math.cos(Jt)*oe),we.set(Ht.x,Ht.y+1.55,Ht.z),st=38}else if(Q==="bandLow"){let Ot=ve>.5?1:-1,Jt=gt(Ct/Math.max(4,ht));fe.set(Ot*(8.5-Jt*5),Nt.top+1.35,Nt.front-.6),we.set(-Ot*3.5,Nt.top+1.9,Ht.z+2.5),st=44}else if(Q==="crane"){let Ot=gt(Ct/3.5);fe.set(Math.sin(Ct*.12)*4,Nt.top+3+(Nt.truss+6-Nt.top-3)*Ot,Nt.front-1-4*Ot),we.set(0,0,Nt.front+O*(.35+.15*Ot)),st=72-8*Ot}else if(Q==="low"){let Ot=ve>.5?1:-1;fe.set(Ot*(5+Ct*.4),1.25,Nt.front+1.2),we.set(-Ot*(2+Ct*.6),2.4,Nt.front+Math.min(28,O*.4)),st=74}else if(Q==="push"&&kt.length){let Ot=kt[Math.floor(ve*kt.length)],Jt=gt(Ct/Math.max(4,ht));fe.set(Ot.x*.15,Nt.top+2.6+Jt*.5,Nt.front+.5+3*Jt),we.set(Ot.x,Ot.y+1.2,Ot.z),st=46-18*Jt}else{let Ot=Math.sin(ve*6.28+Ct*.16);fe.set(0,Nt.top+2.4,Nt.front+.6),we.set(Ot*_t*.32,2.5+O*.04,J),st=58}if(Q==="you"&&Wt){Vt("pan",Ct,ht),B.copy(we);let Ot=gt((Ct-.6)/1.1),Jt=gt((Ct-1.2)/1.8),oe=fe.distanceTo($t);return we.lerpVectors(B,$t,Ot),st=58+(2*Math.atan(3.5/oe)*180/Math.PI-58)*Jt,L=Jt,st}return st}let L=0;function T(Q,Ct,ht){let Nt=Math.max(0,Ct-Zt);L=0;let J=Vt(Gt,n?4:Nt,ue);if(n||(fe.x+=Math.sin(Q*.0011)*.05,fe.y+=Math.sin(Q*.0017)*.04+ht*.04,we.x+=Math.sin(Q*7e-4)*.15),tt.position.copy(fe),tt.fov=J,tt.updateProjectionMatrix(),tt.lookAt(we),Gt==="you"&&Wt&&L>.05){(_||!p.ready())&&(_=!1,p.draw(v,y)),be.copy($t).project(tt);let O=be.z<1&&Math.abs(be.x)<1.2&&Math.abs(be.y)<1.2;c.uYou.value.set((be.x+1)/2,(be.y+1)/2,L,O?1:0)}else c.uYou.value.w=0}let V=["cageLow","cageOrbit","bandLow"],vt=null,mt=null,Dt=-1;function Ft(Q,Ct){let ht=Q.role==="side"?Q.side==="R"?Ct.R:Ct.L:Ct.looks&&Ct.looks[Q.role]||{m:"flow"};return!_e&&ht.m==="chart"&&(Q.role==="side"?ht=Q.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:Q.role==="wall"?ht={m:"vj",vj:2}:Q.role==="riser"?ht={m:"vj",vj:0}:ht={m:"flow"}),ht}function yt(Q){if(!Q)return"";if(!_e&&Q.type==="chart")return V[Math.floor(La(Math.round(Q.t0*10)+17)*V.length)];if(!_e&&Q.cam&&Q.cam!=="you"&&Q.cam!=="crane"){let Ct=La(Math.round(Q.t0*10)+29);if(Ct<.55)return V[Math.floor(Ct/.55*V.length)]}return Q.cam||""}function Pt(Q,Ct,ht){mt=Q;let Nt=yt(Q);Nt&&(Gt!==Nt||Zt!==Q.t0)&&(Gt=Nt,Zt=Q.t0,ue=Q.t1-Q.t0,ve=La(Math.round(Q.t0*10)+3)),Nt||(Gt="");let J=Um[Q.tr]||0;n&&J&&(J=Um.fade);for(let O of a){let _t=Ft(O,Q);if(_t.m===O.cur.m&&(_t.vj||0)===(O.cur.vj||0))continue;O.from=O.cur,O.cur=_t;let gt=O.mat.uniforms;gt.uModeA.value=Nm[O.from.m],gt.uVjA.value=O.from.vj||0,gt.uModeB.value=Nm[_t.m],gt.uVjB.value=_t.vj||0,gt.uTrType.value=J,O.trAt=Ct,O.trDur=UM[J],gt.uTr.value=O.trDur?0:1}}function Kt(Q){_e=!!Q,_e&&x(),vt=null}function Y(Q,Ct,ht,Nt){let J=ht&&ht.t!=null?ht.t:Q/1e3,O,_t;Nt?S&&ht?(Dt=Xs.default.at(S,J),O=S.segs[Dt],_t="b"+Dt):(O=Xs.default.idle(Q/1e3),_t="i"+O.key,Dt=-1):(O=Xs.default.standby(),_t="standby",Dt=-1),_t!==vt&&(vt=_t,Pt(O,Q,J));for(let oe of a){if(!oe.trDur)continue;let le=(Q-oe.trAt-oe.delay)/oe.trDur;oe.mat.uniforms.uTr.value=Math.min(1,Math.max(0,le)),le>=1&&(oe.trDur=0)}ne=a.some(oe=>oe.cur.m==="crowd"||oe.trDur&&oe.from.m==="crowd"),ne?(zt(),T(Q,S&&ht?J:Q/1e3,ht&&ht.hit||0)):c.uYou.value.w=0;let gt=w&&w.beat;c.uBeatX.value=gt?(J-gt[1])/(60/gt[0]):-1,c.uBeatP.value=gt?60/gt[0]:.5;let st=0,Ot=null;if(M.length&&S&&ht){let oe=0,le=M.length;for(;oe<le;){let jt=oe+le>>1;M[jt].t+M[jt].len<J-.35?oe=jt+1:le=jt}for(let jt=oe;jt<M.length&&st<gh;jt++){let ee=M[jt];if(ee.t>J+c.uSpan.value*1.05)break;c.uNotes.value[st++].set(ee.t-J,FM[ee.kind]||0,ee.len,ee.first?1:0),!Ot&&ee.t>J&&(Ot=ee)}}c.uNoteN.value=st,!nt&&Ot&&d[Ot.kind]&&et(Ot.kind==="call"&&Ot.label?Ot.label:d[Ot.kind],"NEXT",.55);let Jt=nt?1:Ot?.85:0;c.uPop.value+=(Jt-c.uPop.value)*Math.min(1,Ct*(Jt>c.uPop.value?12:5)),!n&&nt&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(Q-N)/300))),St(),h.u.t.value.x=f.u.t.value.x=S&&ht?J-F:99,h.u.t.value.y=f.u.t.value.y=K}let Rt=new Zi,X=new Ce,R=new W,U=s?[160,240,360]:[160,240,360,480,640];function q(Q,Ct,ht,Nt){if(qt+=((ht||16.7)-qt)*.08,!ne)return;X.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Rt.setFromProjectionMatrix(X);let J=0;for(let gt of a){if(gt.cur.m!=="crowd"&&!(gt.trDur&&gt.from.m==="crowd"))continue;gt.mesh.getWorldPosition(R),gt.mesh.geometry.boundingSphere||gt.mesh.geometry.computeBoundingSphere();let st=gt.mesh.geometry.boundingSphere.radius*Math.max(gt.mesh.scale.x,gt.mesh.scale.y);if(!Rt.intersectsSphere({center:R,radius:st}))continue;let Ot=Math.max(1,Q.position.distanceTo(R));J=Math.max(J,gt.h/(2*Ot*Math.tan(Q.fov*Math.PI/360))*Ct)}if(J<24)return;let O=U.find(gt=>gt>=J*1.1)||U[U.length-1];if(O!==$&&($=O,It=Nt),!rt||O!==Lt&&Nt-It>1e3){Lt=O;let gt=Math.round(Lt*c.uCrowdAsp.value);rt?rt.setSize(gt,Lt):(rt=new ei(gt,Lt,{minFilter:Hn,magFilter:Hn,depthBuffer:!0}),c.uCrowd.value=rt.texture)}if(Bt=qt<18?s?20:30:qt<24?s?15:24:qt<33?12:8,J<140&&(Bt=Math.min(Bt,15)),Nt-Xt<1e3/Bt-2)return;Xt=Nt;let _t=i.getRenderTarget();i.setRenderTarget(rt),i.render(t,tt),i.setRenderTarget(_t),bt++}let ft={type:"standby",tr:"fade",key:"standby",t0:0,next:null};function ot(){return mt&&(ft.type=mt.type,ft.tr=mt.tr,ft.t0=mt.t0,ft.key=Dt>=0?vt:mt.key),ft.next=S&&Dt>=0&&S.segs[Dt+1]||null,ft}function at(Q){c.uLvl.value=Q}let wt=()=>c.uLvl.value;function Ut(){let Q=ht=>a.filter(Nt=>Nt.role===ht),Ct={};for(let ht of a)ht.role!=="side"&&!(ht.role in Ct)&&(Ct[ht.role]=ht.cur.m+(ht.cur.m==="vj"?ht.cur.vj:""));return{seg:Dt,type:mt?mt.type:"",cam:Gt,chartMode:_e,side:Q("side").map(ht=>ht.cur.m+(ht.cur.m==="vj"?ht.cur.vj:"")),roles:Ct,count:a.length,tr:a.map(ht=>+ht.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:bt,hz:Bt,res:rt?[rt.width,rt.height]:null},notes:c.uNoteN.value,pop:k,popLvl:+c.uPop.value.toFixed(2),lyric:P,segs:S?S.segs.length:0,board:S?S.segs.map(ht=>[+ht.t0.toFixed(2),ht.type,ht.cam]):null}}function it(){rt&&(rt.dispose(),rt=null),h.dispose(),f.dispose(),u.dispose(),p.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),te&&(te.material.map&&te.material.map.dispose(),te.material.dispose(),t.remove(te),te=null);for(let Q of a)Q.mat.dispose()}return{add:g,finalize:b,setSong:D,setInfo:E,setLine:ut,setSeat:Mt,setLevel:at,level:wt,setChartMode:Kt,currentSeg:ot,update:Y,render:q,state:Ut,dispose:it,MODE_NAME:NM}}function Da(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var BM=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),zM=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function Fm(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new Qe(1,1,0,0)},n:{value:new Qe(0,0,0,0)},s:{value:new W(n,s,t?1:0)},t:{value:new Qe(99,4,0,0)}};function c(){a||([r,o]=Da(n,s),a=new hn(r),a.anisotropy=4,l.tex.value=a)}function h(p){let m=p.trim().split(/\s+/).filter(Boolean),_=Array.from(m.join("")),x=_.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(v=>Array.from(v).length))<=11)return m.map(v=>Array.from(v));let M=x<=7?1:x<=16?2:x<=27?3:4,w=Math.ceil(x/M),d=[];for(let v=0;v<x;v+=w)d.push(_.slice(v,v+w));return d}if(x<=12||m.length<2&&x<=16)return[_];let g=Math.ceil(x/2),b=0,S=1e9;for(let M=0;M<m.length-1;M++)b+=Array.from(m[M]).length,Math.abs(b-x/2)<S&&(S=Math.abs(b-x/2),g=b);return S>x*.25&&(g=Math.ceil(x/2)),[_.slice(0,g),_.slice(g)]}function f(p,m,_){c(),o.clearRect(0,0,n,s);let x=h(p).slice(0,4),g=x.reduce((d,v)=>d+v.length,0),b=Math.max(1,...x.map(d=>d.length)),S,M,w;if(t?(S=Math.min(s*.8/b,n*.9/(x.length*1.16),n*.42),M=S*1.16,w=s*.06):(S=Math.min(s*.66/x.length/1.1,n*.94/b),M=S*1.1,w=Math.max(s*.04,(s*.8-x.length*M)/2+(M-S)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(S*.86)}px ${hr}`,o.fillStyle="#fff",x.forEach((d,v)=>d.forEach((y,D)=>{let E,I;t?(E=n/2+(x.length-1)/2*M-v*M,I=w+(D+.5)*S):(E=(n-d.length*S)/2+(D+.5)*S,I=w+v*M+S/2),o.save(),o.translate(E,I),t&&BM.has(y)&&o.rotate(Math.PI/2),t&&zM.has(y)&&o.translate(S*.3,-S*.3),o.fillText(y,0,S*.04),o.restore()})),m){let d=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${d}px ${hr}`,!(o.measureText(m).width<=n*.92||d<=14);)d-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(S,M,w,x.length),l.n.value.set(x[0]?x[0].length:0,x[1]?x[1].length:0,x[2]?x[2].length:0,x[3]?x[3].length:0),l.t.value.z=_,l.t.value.w=g,a.needsUpdate=!0}function u(){a&&(a.dispose(),a=null)}return{u:l,draw:f,dispose:u}}function kM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Da(1024,256),r=new hn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let h=150;for(;s.font=`900 ${h}px ${hr}`,!(s.measureText(l).width<=1024*.94||h<=40);)h-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=h*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${hr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function GM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Da(640,200),r=new hn(n),r.colorSpace=Ke,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let h=40;s.beginPath(),s.moveTo(h,8),s.arcTo(632,8,632,192,h),s.arcTo(632,192,8,192,h),s.arcTo(8,192,8,8,h),s.arcTo(8,8,632,8,h),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${hr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${hr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function VM(){let[t,e]=Da(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${hr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new hn(t);return s.colorSpace=Ke,s}function HM(){let[i,t]=Da(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new hn(i);return n.colorSpace=Ke,n}var WM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,XM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${gh}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${gh}; i++) {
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
  }`;var YM=()=>{};function Bm(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Le(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=u;s.setAttribute("aSeed",new $e(r,1));let o=new Ne({uniforms:{...i},transparent:!0,depthWrite:!1,blending:dn,side:Je,vertexShader:`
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
      uniform float uFireT, uTime;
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
        gl_FragColor = vec4(c, a * .9);
      }`}),a=new yn(s,o,Math.max(1,n));a.count=n;let l=new Ce,c=new W,h=new Tn,f=new W;for(let u=0;u<n;u++){let p=e[u];l.compose(c.set(p.x,p.y,p.z),h,f.set(p.sx,p.sy,1)),a.setMatrixAt(u,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=YM,a}function zm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var qM=["truss","mh","up","back","boom","follow"],wf={truss:24,mh:30,up:22,back:26,boom:24,follow:40},km={truss:.72,mh:1.05,up:.8,back:.95,boom:.66,follow:.4},Na={truss:[.1,2.2],mh:[.04,.55],up:[.05,.9],back:[.04,.42],boom:[.06,.9],follow:[.12,1.3]},ZM={truss:.55,mh:.6,up:.4,back:.5,boom:.55},Gm={truss:[5,1],mh:[3,.8],up:[4,.7],back:[3,.25],boom:[4,.8],follow:[3,0]},Ua=16,KM=new Qt("#fff3df"),xh=new Qt("#eef2ff"),Tf=()=>{},$M=(i,t,e)=>Math.min(e,Math.max(t,i));function Vm(i,t,e,{scale:n=1,tier:s=2,reduce:r=!1}={}){let o=[],a=[];for(let $t of qM){let B=e[$t]||0;for(let Ht=0;Ht<B;Ht++){let Wt=o.length,te=$t!=="follow"?a.length:-1;te>=0&&a.push(Wt),o.push({position:new W,dir:new W(0,$t==="truss"?-1:1,0),userData:{kind:$t,i:Ht,n:B,x:B>1?Ht/(B-1)*2-1:0,side:Ht%2?1:-1,ph:Ht*1.7,col:Ht%3,idx:Wt,lensIdx:te}})}}let l=o.length,c=a.length,h={uTier:{value:s},uSpread:{value:1},uGobo:{value:0},uSpin:{value:0},uFloorY:{value:0}},f=new un(1,1,1,28,1,!0);f.translate(0,-.5,0);let u=new Float32Array(l*4),p=new Float32Array(l*3),m=new Float32Array(l*2),_=new Float32Array(l*3);o.forEach(({userData:{kind:$t,ph:B,side:Ht}},Wt)=>{u.set([Na[$t][0],Na[$t][1]*n,wf[$t]*n,km[$t]],Wt*4),_.set([Gm[$t][0],Gm[$t][1],B*Ht],Wt*3),m[Wt*2]=wf[$t]*n});let x=new $e(p,3),g=new $e(m,2);f.setAttribute("aGeom",new $e(u,4)),f.setAttribute("aGobo",new $e(_,3)),f.setAttribute("aCol",x),f.setAttribute("aDyn",g);let b=new Ne({uniforms:{...t,...h},...Ms,side:Fn,vertexShader:`
      attribute vec4 aGeom; attribute vec3 aCol; attribute vec2 aDyn; attribute vec3 aGobo;
      uniform float uSpread;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vAxis;
      varying vec3 vCol; varying float vI; varying float vAng; varying vec3 vW; varying vec3 vGobo;
      void main() {
        // \u6C92\u4EAE\u7684\u71C8\u6574\u652F\u4E0D\u756B\uFF08\u6536\u6210\u756B\u9762\u5916\u7684\u4E00\u500B\u9EDE\uFF0C\u4E0D\u4F54\u586B\u5145\u7387\uFF09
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
      uniform float uTime, uTier, uGobo, uSpin, uFloorY;
      ${ni}
      ${Ia}
      float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 91.7); }
      float vn(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
      }
      void main() {
        vec3 V = normalize(vV), A = normalize(vAxis);
        float c = dot(A, V), face = pow(max(dot(normalize(vN), V), 0.0), 1.8);
        // \u5E7E\u4F55\u64F4\u6563\u8870\u6E1B\u3001\u71C8\u53E3\u548C\u5C3E\u7AEF\u6DE1\u51FA\u3001\u78B0\u5230\u5730\u677F\u524D\u67D4\u548C\u6536\u6389\u3001\u93E1\u982D\u8CBC\u8FD1\u5149\u675F\u6642\u6DE1\u6389\uFF08\u514D\u5F97\u8D70\u9032\u5149\u675F\u88E1\u7A81\u7136\u6D88\u5931\uFF09
        float fall = (1.0 - smoothstep(0.78, 1.0, vT)) * smoothstep(0.0, 0.02, vT) / (1.0 + vT * vT * 2.6);
        float ground = smoothstep(uFloorY - 0.15, uFloorY + 1.6, vW.y);
        float a = vI * face * fall * ground * hazePhase(c) * axialFade(c) * mix(0.45, 1.0, fogK(vD)) * smoothstep(0.4, 3.0, vD);
        if (a < 0.004) discard;                                         // \u770B\u4E0D\u51FA\u4F86\u7684\u5730\u65B9\u4E0D\u7528\u7B97\u689D\u7D0B\u548C\u9727
        if (uTier > 0.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.18, 0.8, 0.5 + 0.5 * cos(vAng * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.25 + 1.05 * bars, uGobo * vGobo.y * smoothstep(0.03, 0.2, vT));
        }
        if (uTier > 1.5) {
          vec2 q = vec2(vW.x + vW.z * 0.6, vW.y);
          float haze = vn(q * 0.24 + vec2(uTime * 0.12, -uTime * 0.05));
          haze = haze * 0.68 + (0.5 + 0.5 * sin(q.x * 0.9 + haze * 5.0 - uTime * 0.35) * sin(q.y * 0.7 - uTime * 0.22)) * 0.32;
          a *= 0.62 + 0.76 * haze;
        }
        a = min(a, 0.9);
        gl_FragColor = vec4(beamColor(vCol, face), 1.0);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
      }`}),S=new yn(f,b,Math.max(1,l));S.count=l,S.frustumCulled=!1,S.raycast=Tf,l>0&&i.add(S);let M=new Le(1,1),w=new Float32Array(Math.max(1,c)*3),d=new Float32Array(Math.max(1,c)*4),v=new $e(w,3),y=new $e(d,4);M.setAttribute("aCol",v),M.setAttribute("aDir",y);let D=new Ne({uniforms:{...t,...h},...Ms,vertexShader:`
      attribute vec3 aCol; attribute vec4 aDir;
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      void main() {
        vec4 c = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = length(instanceMatrix[0].xyz);
        float align = max(0.0, dot(normalize(aDir.xyz), normalize(cameraPosition - c.xyz)));
        float I = min(1.4, aDir.w);
        vFlare = pow(align, 10.0) * I;
        vI = I * (0.35 + 0.65 * align);
        if (I < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
        float grow = 1.0 + 4.5 * vFlare;                                // \u7729\u5149\u6642\u56DB\u908A\u5F62\u653E\u5927\uFF0C\u88DD\u5F97\u4E0B\u661F\u8292\uFF1B\u71C8\u53E3\u672C\u8EAB\u5927\u5C0F\u4E0D\u8B8A
        vP = position.xy * 2.0 * grow;
        vCol = aCol;
        vec4 mv = viewMatrix * c;
        vD = -mv.z;
        mv.xyz += normalize(-mv.xyz) * 0.35;                            // \u5F80\u93E1\u982D\u62C9\u4E00\u9EDE\uFF0C\u4E0D\u6703\u5361\u9032\u71C8\u67B6
        mv.xy += position.xy * size * grow;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vCol; varying float vI; varying float vFlare; varying float vD;
      uniform float uTier;
      ${ni}
      void main() {
        float r = length(vP), core = 1.0 - smoothstep(0.28, 0.42, r), halo = exp(-r * r * 6.0);
        float edge = 1.0 - smoothstep(0.7, 1.0, r / (1.0 + 4.5 * vFlare));
        float a = (core * 0.8 + halo * 0.45) * vI + exp(-r * 1.5) * vFlare * 0.7;
        if (uTier > 0.5 && vFlare > 0.01) {
          float ray = pow(abs(cos(atan(vP.y, vP.x) * 3.0)), 48.0) * exp(-r * 1.1);
          float streak = exp(-abs(vP.y) * 9.0) * exp(-abs(vP.x) * 0.75);
          a += (ray * 0.55 + streak * 0.5) * vFlare;
        }
        a = min(1.0, a * edge) * mix(0.55, 1.0, fogK(vD));
        gl_FragColor = vec4(mix(vCol, vec3(1.0), clamp(core * 0.6 + vFlare * exp(-r * 2.2), 0.0, 0.92)), 1.0);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
      }`}),E=new yn(M,D,Math.max(1,c));E.count=c,E.renderOrder=3,E.frustumCulled=!1,E.raycast=Tf,c>0&&i.add(E);let I=new Le(2,2),F=new Float32Array(Ua*4),K=new Float32Array(Ua*3),P=new $e(F,4),H=new $e(K,3);I.setAttribute("aCol",P),I.setAttribute("aGobo",H);let G=new Ne({uniforms:{...t,...h},...Ms,side:Je,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
      attribute vec4 aCol; attribute vec3 aGobo;
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      void main() {
        vP = uv * 2.0 - 1.0; vCol = aCol; vGobo = aGobo;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying vec4 vCol; varying vec3 vGobo; varying float vD;
      uniform float uTier, uGobo, uSpin;
      ${ni}
      ${Ia}
      void main() {
        float r = length(vP);
        if (r > 1.0) discard;
        float body = 1.0 - smoothstep(0.5, 1.0, r), core = exp(-r * r * 4.0);
        float a = vCol.a * (body * 0.65 + core * 0.5);
        if (uTier > 1.5) {
          float dir = vGobo.z < 0.0 ? -1.0 : 1.0;
          float bars = smoothstep(0.18, 0.8, 0.5 + 0.5 * cos(atan(vP.y, vP.x) * vGobo.x + vGobo.z + uSpin * dir));
          a *= mix(1.0, 0.25 + 1.05 * bars, uGobo * vGobo.y * smoothstep(0.08, 0.35, r));
        }
        a = min(0.85, a) * mix(0.4, 1.0, fogK(vD));
        gl_FragColor = vec4(beamColor(vCol.rgb, core), 1.0);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
      }`}),Z=new yn(I,G,Ua);Z.count=0,Z.visible=!1,Z.frustumCulled=!1,Z.raycast=Tf,i.add(Z);let pt=new W,nt=new W,k=new Ce,N=new Tn,St=new Tn,ut=new W(1,1,1),et=new W(0,-1,0),tt=new W,rt=new W,Lt=new W,$=new W,It=new W(0,1,0);function Xt(){let $t=Math.sqrt(n);a.forEach((B,Ht)=>{let Wt=o[B],te=ZM[Wt.userData.kind]*$t;pt.copy(Wt.position),Wt.userData.kind==="truss"&&(pt.y-=.3),E.setMatrixAt(Ht,k.compose(pt,St,nt.set(te,te,te)))}),E.instanceMatrix.needsUpdate=!0}let bt=new Qt("#02b4f5"),Bt=xh.clone(),qt="",Gt=!0,Zt={};function ue($t){let B=($t&&$t.length?$t:["#02b4f5"]).map(Wt=>{let te=new Qt(Wt);return te.getHSL(Zt),Zt.s>.35&&Zt.l<.93?te.setHSL(Zt.h,Math.min(1,Zt.s*1.2),Math.min(Zt.l,.5)):te}),Ht=Wt=>Wt.getHSL(Zt).s>.35&&Zt.l>.12&&Zt.l<.93;bt=B.find(Ht)||B[0],Bt=B.find(Wt=>Ht(Wt)&&Math.abs(Wt.r-bt.r)+Math.abs(Wt.g-bt.g)+Math.abs(Wt.b-bt.b)>.25)||xh.clone(),Gt=!0}function ve($t){if(!(!Gt&&$t===qt)){qt=$t,Gt=!1;for(let B=0;B<l;B++){let{kind:Ht,i:Wt,x:te,lensIdx:zt}=o[B].userData,Mt=bt;Ht==="follow"?Mt=KM:Ht==="back"?Mt=Wt%2&&$t!=="primary"?xh:bt:$t==="whiteAccent"?Mt=Ht==="mh"||Ht==="truss"&&Wt%4===1?xh:bt:$t==="splitLR"?Mt=te<0?bt:Bt:$t==="dual"&&(Mt=Ht==="mh"||Ht==="boom"?Bt:bt),p.set([Mt.r,Mt.g,Mt.b],B*3),zt>=0&&w.set([Mt.r,Mt.g,Mt.b],zt*3)}x.needsUpdate=v.needsUpdate=!0}}function ne($t,B,Ht,Wt,te,zt){let{kind:Mt,i:kt,x:Vt,side:L,ph:T}=B.userData,V=r?0:Math.sin(te.swing*Math.PI*.5+T)*.04;if(Mt==="truss"){let Ft=0,yt=.14;if(Ht==="apex"){$t.subVectors(zt,B.position).normalize();return}Ht==="curtain"||Ht==="standby"?yt=.16:Ht==="xcross"?(Ft=L*1.15,yt=.5):Ht==="chase"?(Ft=L*.5,yt=kt%2?.62:.22):Ht==="fanout"?(Ft=Vt*.85,yt=.78+.1*Math.sin(Wt*1.3+T)):Ht==="wave"?(Ft=.35*Math.sin(Wt*.8+Vt*2),yt=.52+.36*Math.sin(Wt+Vt*2.4)):(Ft=.75*Math.sin(Wt*1.9+T),yt=.55+.4*Math.sin(Wt*1.1+T*.8)),Ft+=V,$t.set(Math.sin(Ft)*Math.sin(yt),-Math.cos(yt),Math.cos(Ft)*Math.sin(yt));return}if(Mt==="boom"){let Ft=Math.floor(kt/2),yt=.02-Ft*.1,Pt=.08;if(Ht==="xcross")yt=Ft%2?.3:-.18;else if(Ht==="chase")yt=-.2+Ft*.22;else if(Ht==="fanout")yt=.16+Ft*.1,Pt=.95;else if(Ht==="wave")yt=.12*Math.sin(Wt+Ft);else if(Ht==="apex"){$t.subVectors(zt,B.position).normalize();return}else Ht==="ballyhoo"&&(yt=.28*Math.sin(Wt*1.7+T),Pt=.35+.4*Math.sin(Wt*1.2+Ft));$t.set(-L,yt+V,Pt).normalize();return}let vt=Mt==="back",mt=0,Dt=vt?.42:.1;if(Ht==="apex"&&!vt){$t.subVectors(rt.copy(zt).setY(zt.y+(Mt==="mh"?6:3)),B.position).normalize();return}Ht==="apex"?mt=-Vt*.12:Ht==="curtain"||Ht==="standby"?mt=vt?Vt*.1:0:Ht==="xcross"?(mt=L*(vt?.3:.5),Dt+=.06):Ht==="chase"?(mt=L*(vt?.16:.3)+Vt*.12,Dt+=.1):Ht==="fanout"?(mt=Vt*(vt?.5:.78),Dt+=(vt?.16:.42)+.06*Math.sin(Wt*1.3+T)):Ht==="wave"?(mt=.24*Math.sin(Wt+Vt*2.6),Dt+=.12+.12*Math.sin(Wt*.7+Vt)):(mt=L*(.18+.42*(.5+.5*Math.sin(Wt*1.6+Math.floor(kt/2)*.7)))+Vt*.15,Dt+=.26+.3*Math.sin(Wt*1.15+T)),mt+=V,$t.set(Math.sin(mt),Math.cos(mt)*Math.cos(Dt),Math.sin(Dt)).normalize()}let _e=0;function fe($t,B,Ht,Wt){for(let te of Wt){let zt=($t.y-te.y)/-B.y,Mt=$t.x+B.x*zt,kt=$t.z+B.z*zt;if(zt>0&&Mt>te.x0&&Mt<te.x1&&kt>te.z0&&kt<te.z1)return _e=te.y,zt}return _e=Ht,($t.y-Ht)/-B.y}function we($t,{light:B,dt:Ht=.016,floorY:Wt=0,decks:te=[],apex:zt,follow:Mt}){h.uSpread.value=B.beamSpread,h.uGobo.value=B.goboDepth,h.uSpin.value=B.spinPhase,h.uFloorY.value=Wt,ve(B.colorMode);let kt=r?1:1-Math.exp(-Ht/(B.preset==="ballyhoo"?.12:.28)),Vt=$t.hit||0,L=Math.floor($t.swing*(B.preset==="ballyhoo"?2:1)),T=s>=2?Ua:s>=1?Ua/2:0,V=0;for(let vt=0;vt<l;vt++){let mt=o[vt],{kind:Dt,i:Ft,lensIdx:yt}=mt.userData,Pt=wf[Dt]*n,Kt=Pt,Y=B[Dt]*(Dt==="follow"||Dt==="back"?.85+Vt*.15:.72+Vt*.5);if(B.chase&&(Dt==="mh"||Dt==="up"||Dt==="truss"||Dt==="boom")){let X=(L+(Dt==="boom"?Ft>>1:Ft)&1)===0;Y*=B.preset==="chase"?X?1.2:.1:X?1.1:.55}Dt==="follow"?(Mt(mt,$t,rt),mt.dir.subVectors(rt,mt.position),Kt=mt.dir.length()*1.12,mt.dir.normalize()):(ne(tt,mt,B.preset,B.sweep,$t,zt),mt.dir.lerp(tt,kt).normalize());let Rt=mt.dir;if(Rt.y<-.08&&Y>.004){let X=fe(mt.position,Rt,Wt,te);if(Dt!=="follow"&&(Kt=Math.min(Pt*1.5,X*1.25)),V<T&&X<Pt*1.5&&!(Dt==="truss"&&mt.userData.n>T&&Ft%2)){let R=Na[Dt][0]+(Na[Dt][1]*n*B.beamSpread-Na[Dt][0])*X/Pt,U=Math.min(4.5,1/Math.max(.22,-Rt.y));Lt.set(Rt.x,0,Rt.z),Lt.lengthSq()<1e-4&&Lt.set(1,0,0),Lt.normalize(),$.crossVectors(It,Lt),k.makeBasis(Lt.multiplyScalar(R*U),$.multiplyScalar(R),It),k.setPosition(mt.position.x+Rt.x*X,_e+.035+V*.0012,mt.position.z+Rt.z*X),Z.setMatrixAt(V,k),F.set([p[vt*3],p[vt*3+1],p[vt*3+2],Y*km[Dt]*1.15*(.35+.65*-Rt.y)/(.6+.4*R/2)],V*4),K.set([_[vt*3],_[vt*3+1],_[vt*3+2]],V*3),V++}}S.setMatrixAt(vt,k.compose(mt.position,N.setFromUnitVectors(et,Rt),ut)),m[vt*2]=Kt,m[vt*2+1]=Y,yt>=0&&d.set([Rt.x,Rt.y,Rt.z,Y],yt*4)}S.instanceMatrix.needsUpdate=g.needsUpdate=y.needsUpdate=!0,Z.count=V,Z.visible=V>0,V&&(Z.instanceMatrix.needsUpdate=P.needsUpdate=H.needsUpdate=!0)}function be($t){s=$M($t,0,2),h.uTier.value=s,s||(Z.visible=!1)}return{beams:o,beamMesh:S,lensMesh:E,poolMesh:Z,placeLenses:Xt,setColors:ue,setTier:be,update:we,state:()=>({beams:l,pools:Z.visible?Z.count:0,tier:s})}}var Hm=()=>{},JM=`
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
  }`,jM=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit;
  ${ni}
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
    float a = core * topFade * botFade * (0.35 + 0.65 * spray) * uWater * 0.82 * mix(0.45, 1.0, fogK(vD));
    vec3 col = mix(mix(uC1, vec3(0.72, 0.92, 1.0), 0.55), vec3(1.0), smoothstep(0.45, 0.95, spray) * 0.7 + uHit * 0.2);
    gl_FragColor = vec4(col, a);
  }`,QM=`
  attribute float aAlt;
  varying float vT; varying float vD; varying float vAlt;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,tb=`
  varying float vT; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2; uniform float uI;
  ${ni}
  void main() {
    vec3 col = mix(uC1, uC2, vAlt);
    float a = uI * pow(1.0 - vT, 1.15) * smoothstep(0.0, 0.02, vT) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(col, a);
  }`;function eb({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let M=0;M<t.length;M++){let w=t[M];if(w.kind!=="floor")continue;c=!0,w.z<a&&(a=w.z);let d=Math.max(-o,Math.min(o,w.z)),v=Math.hypot(w.x,w.z-d);v>l&&(l=v)}c||(l=s*.84,a=e+5);let h=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),f=Math.min(a-2.2,(e+a)/2),u=Math.max(0,-o-f),p=Math.sqrt(Math.max(1,h*h-u*u)),m=Math.asin(Math.min(.95,u/h)),_=[],x=(M,w,d,v,y,D)=>{for(let E=0;E<D;E++){let I=v+(y-v)*(E/D);_.push([M+Math.cos(I)*d,w+Math.sin(I)*d])}};for(let M=0;M<24;M++)_.push([-p+2*p*M/24,f]);m>.01&&x(0,-o,h,-m,0,10);for(let M=0;M<24;M++)_.push([h,-o+2*o*M/24]);x(0,o,h,0,Math.PI,48);for(let M=0;M<24;M++)_.push([-h,o-2*o*M/24]);m>.01&&x(0,-o,h,Math.PI,Math.PI+m,10);let g=[0];for(let M=0;M<_.length;M++){let w=_[M],d=_[(M+1)%_.length];g.push(g[M]+Math.hypot(d[0]-w[0],d[1]-w[1]))}let b=g[_.length]||1;function S(M){let w=(M%1+1)%1*b,d=0,v=_.length;for(;v-d>1;){let F=d+v>>1;g[F]<=w?d=F:v=F}let y=_[d],D=_[(d+1)%_.length],E=g[d+1]-g[d]||1,I=(w-g[d])/E;return{x:y[0]+(D[0]-y[0])*I,z:y[1]+(D[1]-y[1])*I,yaw:Math.atan2(D[0]-y[0],D[1]-y[1])}}return{rx:h,zFront:f,total:b,at:S}}function nb({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function Wm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:h=[],fxCfg:f={},mobile:u=!1,reduce:p=!1,silhouetteTex:m,glowTex:_}){let x=f||{},g=new vn;i.add(g);let b=new cn,S=null,M=0;if(x.splitScreen&&s){let{sc:It,pos:Xt}=s,bt=It.w/2+.15,Bt=new Un({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),qt=new Xe({color:"#5fd4ff",transparent:!0,opacity:.8,blending:dn}),Gt=Zt=>{let ue=new vn,ve=new ce(new ke(bt,It.h+.2,.14),Bt);ue.add(ve);let ne=new ce(new Le(.18,It.h),qt);return ne.position.set(-Zt*(bt/2-.09),0,.09),ue.add(ne),ue.position.set(Xt.x+Zt*(bt/2),Xt.y,Xt.z+.12),t.add(ue),{g:ue,side:Zt,x0:Xt.x+Zt*(bt/2),travel:bt+1.4}};S={list:[Gt(-1),Gt(1)],seamMat:qt,doorMat:Bt}}let w={uWater:{value:0}},d=null,v=!1,y=0,D=0;function E(){if(v||!x.water)return;v=!0;let It=new Ne({uniforms:{...e,...w},transparent:!0,depthWrite:!1,blending:dn,side:Je,vertexShader:JM,fragmentShader:jM}),Xt=new Le(1,1);Xt.translate(0,.5,0);let bt=u?4:6;d=new yn(Xt,It,bt);for(let Bt=0;Bt<bt;Bt++){let qt=(Bt+.5)/bt-.5;b.position.set(qt*(n.w*.78),n.h,o-.45),b.rotation.set(0,0,0),b.scale.set(2.8,12.5,1),b.updateMatrix(),d.setMatrixAt(Bt,b.matrix)}d.instanceMatrix.needsUpdate=!0,d.visible=!1,d.frustumCulled=!1,d.raycast=Hm,g.add(d)}let I={uI:{value:0}},F=null,K=[],P=!1;function H(){if(P||!x.lasers)return;P=!0;let It=u?12:20,Xt=new un(.035,.18,140,6,1,!0);Xt.translate(0,-70,0);let bt=new Float32Array(It);for(let qt=0;qt<It;qt++){let Gt=qt/(It-1)*2-1;bt[qt]=qt%2?1:0,K.push({k:Gt,x:Gt*(n.w*.44),y:a-.2,z:r.z+1.5})}Xt.setAttribute("aAlt",new $e(bt,1));let Bt=new Ne({uniforms:{...e,...I},transparent:!0,depthWrite:!1,blending:dn,side:Je,vertexShader:QM,fragmentShader:tb});F=new yn(Xt,Bt,It),F.visible=!1,F.frustumCulled=!1,F.raycast=Hm,g.add(F)}let G=null,Z=!1,pt=!1,nt=0,k=null,N=null,St=null,ut=null,et=x.roam||"";function tt(){if(!(Z||!et)){if(Z=!0,et==="balloon"){G=new vn,N=new Un({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let It=new ce(new ha(4.2,20,14),N);It.position.y=6.2,G.add(It),k=new Ti(new pi({map:_,color:"#5fd4ff",transparent:!0,opacity:.5,blending:dn,depthWrite:!1})),k.scale.set(14,14,1),k.position.y=6.2,G.add(k);let Xt=new Xe({color:"#cbd5e1"});for(let[qt,Gt]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Zt=new ce(new un(.03,.03,3.2,4),Xt);Zt.position.set(qt,2.5,Gt),G.add(Zt)}let bt=new ce(new ke(2.1,1.1,2.1),new Un({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));bt.position.y=.55,G.add(bt);let Bt=new Ti(new pi({map:m,transparent:!0,depthWrite:!1}));Bt.scale.set(1.25,2.1,1),Bt.position.set(0,1.55,0),G.add(Bt),G.visible=!1,i.add(G)}else if(et==="cart"){St=eb({venue:c,seats:h,front:o,zBack:l}),G=new vn,N=new Un({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let It=new ce(new ke(2.2,1.4,3.4),N);It.position.y=.7,G.add(It);let Xt=new ce(new ke(2.35,.16,3.55),new Xe({color:"#7dd3fc"}));Xt.position.y=1.42,G.add(Xt),k=new Ti(new pi({map:_,color:"#5fd4ff",transparent:!0,opacity:.45,blending:dn,depthWrite:!1})),k.scale.set(8,8,1),k.position.y=2.4,G.add(k);let bt=new Ti(new pi({map:m,transparent:!0,depthWrite:!1}));bt.scale.set(1.25,2.1,1),bt.position.set(0,2.45,0),G.add(bt),G.visible=!1,i.add(G)}}}function rt(It){if(G){if(et==="balloon"){ut=ut||nb({venue:c,front:o,zBack:l});let Xt=ut.at(It);G.position.set(Xt.x,Xt.y,Xt.z)}else if(et==="cart"&&St){let Xt=St.at(It);G.position.set(Xt.x,.05,Xt.z),G.rotation.y=Xt.yaw}}}function Lt(It){return et?(pt=!!It,pt&&(tt(),rt(nt)),pt):!1}function $(It,Xt,bt,Bt,qt=1){if(S){M+=((Xt?1:0)-M)*Math.min(1,It*(p?40:1.8));let ue=M<.5?2*M*M:1-Math.pow(-2*M+2,2)/2;S.list.forEach(ve=>{ve.g.position.x=ve.x0+ve.side*ve.travel*ue,ve.g.visible=M<.995}),S.seamMat.color.copy(e.uC1.value),S.seamMat.opacity=(1-ue)*(.45+.45*(1-Bt))}let Gt=Xt||Bt<.98;if(x.water&&(Gt||y>.02)){E(),Gt&&e.uFireK.value>.1&&(D=Math.max(D,2.4)),D>0&&(D=Math.max(0,D-It));let Zt=Gt&&bt?Math.max(e.uFireK.value,D>0?Math.min(1,D*.8):0,bt.raise>.65?(bt.raise-.55)*1.6:0):0;y+=(Zt-y)*Math.min(1,It*(Zt>y?7:2.6)),w.uWater.value=y,d&&(d.visible=y>.02)}if(x.lasers&&(Gt||P)){Gt&&H();let Zt=Gt&&bt,ue=bt&&bt.t||0,ve=bt&&bt.hit||0,ne=bt&&bt.raise||0,_e=e.uFireK.value,fe=Zt?_n.clamp(.16+ve*.34+ne*.36+_e*.45,0,.95)*qt:0;if(F&&(F.visible=fe>.04,I.uI.value=fe,F.visible)){b.scale.set(1,1,1);for(let we=0;we<K.length;we++){let be=K[we],$t=p?0:Math.sin(ue*.9+be.k*2.2)*.28,B=-Math.PI*.68-Math.cos((p?0:ue*.55)+Math.abs(be.k)*1.6)*.16;b.position.set(be.x,be.y,be.z),b.rotation.set(B,be.k*.55+$t,be.k*.38),b.updateMatrix(),F.setMatrixAt(we,b.matrix)}F.instanceMatrix.needsUpdate=!0}}if(et&&(pt||Z)){let Zt=pt&&Gt;if(Zt&&tt(),G&&(G.visible=Zt,Zt)){p||(nt=(nt+It/46)%1),rt(nt);let ue=e.uC1.value;N&&N.emissive.copy(ue),k&&k.material.color.copy(ue)}}}return{update:$,setRoam:Lt,triggerWater(){x.water&&(E(),D=2.4)},isRoam:()=>pt&&!!et,roamKind:()=>et,state:()=>({doors:S?+M.toFixed(2):null,water:x.water?+y.toFixed(2):null,lasers:F&&F.visible?K.length:0,roam:pt&&et?et:null})}}var ib=`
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
  }`,sb=`
  uniform vec3 uC1; uniform float uFireK;
  varying float vAlpha; varying float vD;
  ${ni}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.82, 0.94, 1.0), 0.55), vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    gl_FragColor = vec4(col, g * vAlpha * fogK(vD));
  }`,Xm=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,rb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer;
  ${ni}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float edge = smoothstep(1.0, 0.22, length(p * vec2(0.95, 1.05)));
    vec2 q = vUv * vec2(4.2, 3.0) + vec2(uTime * (0.04 + uLayer * 0.025), -uTime * 0.03);
    float m = vn(q) * 0.62 + vn(q * 2.15 - vec2(uTime * 0.06, uTime * 0.02)) * 0.38;
    float wisps = smoothstep(0.32, 0.86, m);
    vec3 col = mix(mix(uC1, vec3(0.28, 0.62, 0.96), 0.38), uC2, smoothstep(0.2, 0.8, vUv.x));
    col = mix(col, vec3(1.0, 0.46, 0.16), uFireK * 0.72);
    float a = edge * wisps * (0.14 + uHit * 0.08 + uRaise * 0.08 + uFireK * 0.14) * (1.0 - uHouse * 0.88);
    gl_FragColor = vec4(col, a * mix(0.45, 1.0, fogK(vD)));
  }`,ob=`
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
    vec3 lp = position;
    // \u7D30\u9577\u91D1\u5C6C\u5F69\u5E36\u5C3A\u5BF8
    lp *= vec3(0.16, 1.15, 1.0);
    lp = vec3(lp.x * c1 - lp.z * s1, lp.y, lp.x * s1 + lp.z * c1);
    lp = vec3(lp.x, lp.y * c2 - lp.z * s2, lp.y * s2 + lp.z * c2);

    vec4 mv = modelViewMatrix * vec4(pos + lp, 1.0);
    vGlint = pow(abs(c1 * c2), 2.2);
    vHue = aMisc.z;
    vAlpha = smoothstep(0.0, 0.12, age) * (1.0 - smoothstep(7.8, 10.4, age)) * smoothstep(0.18, 0.65, pos.y);
    gl_Position = projectionMatrix * mv;
  }`,ab=`
  uniform vec3 uC1;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u5230\u53D7\u5149\u89D2\u6642\u9583\u767D\u5149
    vec3 silver = vec3(0.82, 0.90, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.45, 0.88, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.65, vec3(1.0, 1.0, 1.0), 0.35 + vGlint * 0.65);
    gl_FragColor = vec4(col, vAlpha * (0.65 + vGlint * 0.35));
  }`,lb=`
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
    mv.xy += position.xy * (aMode < 0.5 ? vec2(uSize * 3.0, uSize * 2.2) : vec2(uSize * 1.9, uSize * 0.8));
    gl_Position = projectionMatrix * mv;
  }`,cb=`
  varying vec2 vP; varying float vMode; varying float vD; varying float vDir;
  uniform vec3 uC1; uniform float uHouse, uThermal, uStrobe;
  ${ni}
  // \u93A2\u7D72\u8272\u6EAB\uFF08\u986F\u793A\u8272\uFF09\uFF1A\u5FEB\u7184\u6EC5\u6642\u6DF1\u7425\u73C0\u7D05 1800K \u2192 \u6696\u91D1 2400K \u2192 \u5168\u4EAE\u6696\u767D 3200K
  vec3 tungsten(float k) {
    return k < 0.5 ? mix(vec3(1.0, 0.278, 0.031), vec3(1.0, 0.678, 0.278), k * 2.0) : mix(vec3(1.0, 0.678, 0.278), vec3(1.0, 0.922, 0.78), k * 2.0 - 1.0);
  }
  void main() {
    float a; vec3 col;
    float rr = dot(vP, vP), edge = 1.0 - smoothstep(0.75, 1.0, max(abs(vP.x), abs(vP.y)));
    if (vMode < 0.5) {
      // \u4E00\u5EA7 4\xD72 \u9846\u71C8\u6CE1\uFF1A\u770B\u5F97\u5230\u4E00\u9846\u9846\u71C8\u7D72\uFF0C\u5916\u9762\u4E00\u5708\u6696\u5149\u6688
      vec2 q = vP / vec2(0.26, 0.17);
      vec2 cell = (fract((q * 0.5 + 0.5) * vec2(4.0, 2.0)) - 0.5) * 2.0;
      float bulb = max(abs(q.x), abs(q.y)) < 1.0 ? exp(-dot(cell, cell) * 2.6) : 0.0;
      float halo = exp(-dot(vP * vec2(2.0, 2.4), vP * vec2(2.0, 2.4)));
      float streak = exp(-abs(vP.y) * 16.0) * exp(-vP.x * vP.x * 3.5);
      float power = pow(uThermal, 1.5) * (0.12 + 0.88 * vDir);
      col = mix(tungsten(uThermal), vec3(1.0, 0.95, 0.86), bulb * uThermal * 0.7);
      a = bulb * min(1.0, power * 1.7 + uThermal * 0.25) + (halo * 0.72 + streak * 0.3) * power;
    } else {
      // \u983B\u9583\u71C8\u689D\uFF1A\u4E00\u689D\u51B7\u767D\u6A6B\u689D\uFF0C\u5149\u6688\u5E36\u4E00\u9EDE\u4E3B\u8272
      float bar = exp(-pow(abs(vP.y) * 9.0, 2.0)) * (1.0 - smoothstep(0.42, 0.55, abs(vP.x)));
      float halo = exp(-rr * 5.0);
      col = mix(mix(uC1, vec3(0.86, 0.93, 1.0), 0.6), vec3(1.0), bar);
      a = (bar + halo * 0.4) * uStrobe * (0.3 + 0.7 * vDir);
    }
    a = min(1.0, a * edge) * (1.0 - uHouse) * mix(0.45, 1.0, fogK(vD));
    gl_FragColor = vec4(col * a, a);
  }`,hb=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1; uniform float uTime, uHit, uFireK, uHouse, uBack;
  ${ni}
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
    float shape = exp(-p.x * p.x * 3.5) * smoothstep(0.0, 0.06, p.y) * pow(1.0 - p.y, 1.4) * (1.0 - smoothstep(0.8, 1.0, abs(p.x)));
    if (shape < 0.004) discard;
    float m = vn(vec2(vUv.x * 5.0 + uTime * 0.05, vUv.y * 3.0 - uTime * 0.14)) * 0.65 + vn(vUv * vec2(11.0, 6.0) - uTime * vec2(0.07, 0.2)) * 0.35;
    vec3 col = mix(mix(uC1, vec3(0.8, 0.9, 1.0), 0.3), vec3(1.0, 0.5, 0.2), uFireK * 0.6);
    float a = shape * (0.45 + 0.75 * m) * uBack * (0.34 + uHit * 0.06) * (1.0 - uHouse) * mix(0.5, 1.0, fogK(vD));
    gl_FragColor = vec4(col * a, a);
  }`;function Ym({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,towers:l=[],backHaze:c=null,mobile:h=!1,reduce:f=!1,glowTex:u}){let p=h?180:380,m=h?140:280,_=!1,x=null,g=null,b=null,S=[],M=null,w=null,d=null,v=null,y=null,D=null,E=null,I=null,F=null,K=null,P=h?1:2,H=99,G=0,Z=-99,pt=new Qt,nt=new Qt("#ffffff");function k(){_&&(x.visible=!f&&P>=1,g.setDrawRange(0,P>=2?p:Math.round(p*.55)),S[0].visible=P>=1,S[1].visible=P>=2,P<1&&D&&(D.visible=!1),M.instanceCount=P>=2?m:Math.round(m*.6))}function N(){if(_)return;_=!0;let tt=new vn;i.add(tt);let rt=a.floor.w,Lt=Math.min(95,Math.abs(o-s)+18),$=Math.max(16,r+4);g=new gn;let It=new Float32Array(p*3),Xt=new Float32Array(p*3),bt=1337,Bt=()=>(bt=bt*16807%2147483647)/2147483647;for(let V=0;V<p;V++)It[V*3]=(Bt()-.5)*rt*1.15,It[V*3+1]=Bt()*$,It[V*3+2]=s-6+Bt()*Lt,Xt[V*3]=Bt(),Xt[V*3+1]=Bt(),Xt[V*3+2]=Bt();g.setAttribute("position",new In(It,3)),g.setAttribute("aSeed",new In(Xt,3)),b={uPR:{value:1},uSpan:{value:[rt,$]}};let qt=new Ne({uniforms:{...e,...b},transparent:!0,depthWrite:!1,blending:dn,vertexShader:ib,fragmentShader:sb});x=new sr(g,qt),x.frustumCulled=!1,x.layers.set(2),tt.add(x);let Gt=Math.min(rt*.95,n.w*1.85),Zt=Math.min(36,Math.max(20,Lt*.42)),ue=new Le(Gt,Zt);for(let V=0;V<2;V++){let vt=new Ne({uniforms:{...e,uLayer:{value:V}},transparent:!0,depthWrite:!1,blending:dn,side:Je,vertexShader:Xm,fragmentShader:rb}),mt=new ce(ue,vt);mt.rotation.x=-Math.PI/2,mt.position.set(0,n.h+.35+V*1.75,s+Zt*.32-4),mt.layers.set(2),tt.add(mt),S.push(mt)}let ve=new Le(1,1);M=new Ai,M.index=ve.index,M.attributes.position=ve.attributes.position;let ne=new Float32Array(m*3),_e=new Float32Array(m*3),fe=new Float32Array(m*4);for(let V=0;V<m;V++){let vt=V%4-1.5;ne[V*3]=vt*(n.w*.24)+(Bt()-.5)*1.4,ne[V*3+1]=n.h+.3,ne[V*3+2]=s-.3,_e[V*3]=vt*3.8+(Bt()-.5)*14,_e[V*3+1]=14+Bt()*13,_e[V*3+2]=9+Bt()*24,fe[V*4]=Bt()*Math.PI*2,fe[V*4+1]=3.2+Bt()*5.5,fe[V*4+2]=Bt(),fe[V*4+3]=Bt()*.28}M.setAttribute("aOrigin",new $e(ne,3)),M.setAttribute("aVel",new $e(_e,3)),M.setAttribute("aMisc",new $e(fe,4)),M.instanceCount=m,w={uAge:{value:99}};let we=new Ne({uniforms:{...e,...w},transparent:!0,depthWrite:!1,side:Je,vertexShader:ob,fragmentShader:ab});d=new ce(M,we),d.frustumCulled=!1,d.visible=!1,tt.add(d);let be=h?6:8,$t=h?3:5,B=be+$t+l.length,Ht=new Le(2,2),Wt=new Ai;Wt.index=Ht.index,Wt.attributes.position=Ht.attributes.position,Wt.attributes.uv=Ht.attributes.uv;let te=new Float32Array(B*3),zt=new Float32Array(B);for(let V=0;V<be;V++)te.set([((V+.5)/be-.5)*n.w*.88,r-.45,s-1.2],V*3);for(let V=0;V<$t;V++)te.set([((V+.5)/$t-.5)*n.w*.7,r-.1,s-1.6],(be+V)*3);l.forEach((V,vt)=>te.set(V,(be+$t+vt)*3)),zt.fill(1,be),Wt.setAttribute("aPos",new $e(te,3)),Wt.setAttribute("aMode",new $e(zt,1)),Wt.instanceCount=B,y={uSize:{value:Math.max(1.8,Math.min(3,n.w*.06))},uThermal:{value:0},uStrobe:{value:0}};let Mt=new Ne({uniforms:{...e,...y},...Ms,vertexShader:lb,fragmentShader:cb});v=new ce(Wt,Mt),v.frustumCulled=!1,v.renderOrder=4,v.layers.set(2),tt.add(v),c&&(E={uBack:{value:0}},D=new ce(new Le(c.w,c.h),new Ne({uniforms:{...e,...E},...Ms,vertexShader:Xm,fragmentShader:hb})),D.position.set(c.x,c.y+c.h/2,c.z),D.visible=!1,D.raycast=()=>{},tt.add(D)),I=new vn,I.visible=!1,I.layers.set(2);let kt=new ce(new un(.017,.015,.13,10),new Un({color:"#151926",roughness:.55,metalness:.35}));kt.position.y=.065;let Vt=new ce(new un(.021,.018,.024,10),new Un({color:"#94a3b8",roughness:.3,metalness:.8}));Vt.position.y=.135,F=new Xe({color:"#02b4f5",toneMapped:!1});let L=new ce(new un(.019,.018,.22,12),F);L.position.y=.255,K=new Xe({map:u,color:"#02b4f5",transparent:!0,opacity:.52,blending:dn,depthWrite:!1,side:Je});let T=new ce(new Le(.32,.44),K);T.position.set(0,.255,-.01),I.add(kt,Vt,L,T),I.traverse(V=>{V.layers.set(2),V.renderOrder=8}),t.add(I),t.parent||i.add(t),k()}function St(){f||(N(),H=0,w.uAge.value=0,d.visible=!0)}function ut(){G=Math.min(1,G+.85)}function et(tt,rt,Lt,{house:$,mode:It,cmp:Xt,pr:bt,light:Bt}){let qt=rt&&$<.92;if(!_){if(!qt&&H>=11)return;N()}b.uPR.value=bt||1,G=Math.max(0,G-tt*3.4),H<11?(H+=tt,w.uAge.value=H,d.visible=H<10.6):d.visible=!1,y.uThermal.value=qt&&Bt?Bt.blinderThermal:0,y.uStrobe.value=qt&&Bt&&!f?Bt.strobe:0,v.visible=y.uThermal.value>0||y.uStrobe.value>0,D&&(E.uBack.value=Bt?Bt.back:0,D.visible=qt&&P>=1&&E.uBack.value>.02),P>=1&&(S[0].visible=qt,S[1].visible=qt&&P>=2),x.visible=qt&&!f&&P>=1,qt&&Lt&&(Lt.fire||Lt.raise>.88&&Lt.hit>.72)&&(Lt.t-Z>15||H>10.5)&&(Z=Lt.t,St());let Gt=qt&&It==="seat"&&!Xt;if(I.visible=Gt,Gt&&Lt){let Zt=f?0:Math.sin(Lt.swing*Math.PI),ue=Lt.hit||0,ve=Lt.raise||0,ne=G*.11+ve*.04;I.position.set(.24-Zt*.018,-.34+Math.abs(Zt)*.038+ue*.016+ne,-.52),I.rotation.set(.18-Zt*.34-G*.45-ve*.14,-.14,.24-Zt*.18),pt.copy(e.uC1.value),F.color.copy(pt).lerp(nt,.22+ue*.25+G*.3),K.color.copy(pt),K.opacity=.42+ue*.24+ve*.16+G*.28}}return{update:et,launchConfetti:St,pump:ut,setTier(tt){P=Math.max(0,Math.min(2,tt)),k()},state(){return{tier:P,confetti:_?d.visible:!1,blinders:_?v.visible:!1,thermal:_?+y.uThermal.value.toFixed(2):0,penlight:_?I.visible:!1,haze:_?S.filter(tt=>tt.visible).length:0}}}}var Af=new Le(1,1);function Ef(i,t){let e=new Ai;return e.index=Af.index,e.setAttribute("position",Af.getAttribute("position")),e.setAttribute("uv",Af.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new $e(new Float32Array(t*s),s))),e}var qm=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`,Zm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,ub=`
  float sdE(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
  float sdR(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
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
`,fb=`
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
`;function Km(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(a=>a.toFixed(3)).join(", ")})`,r=t?`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;return new Ne({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit;
      ${qm}
      ${t?Zm:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        ${r}
        w.y += bounce(aSeed.x);
        vP = vec2(position.x * .62, position.y * .78 + .39);
        vCol = palAt(uColIdx + aSeed.y);
        vSeed = aSeed.x; vLit = aSeed.z;
        vec4 mv = modelViewMatrix * vec4(w, 1.0); vD = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit;
      uniform float uRaise, uHit, uBright${n?", uHouse":""};
      ${ni}
      ${ub}
      ${n?fb:""}
      void main() {
        float kind = hairKind(vSeed);
        float hair = hairSd(vP, kind, vSeed), skin = skinSd(vP, kind), torso = torsoSd(vP, vLit);
        float d = min(min(hair, skin), torso);
        if (d > 0.0) discard;
        // \u52FE\u908A\uFF1A\u982D\u9802\u6700\u4EAE\uFF0C\u80A9\u7DDA\u6DE1\u4E00\u9EDE\uFF0C\u8116\u5B50\u548C\u624B\u81C2\u4E0D\u52FE
        float edge = smoothstep(.5, .7, vP.y) + .5 * smoothstep(.18, .3, vP.y) * smoothstep(.4, .33, vP.y);
        float rim = smoothstep(-.03, 0.0, d) * edge;
        vec3 glow = vCol * rim * (.16 + uRaise * .3 + uHit * .1) * uBright * fogK(vD);
        vec3 col = ${s(e)} + glow;
        ${n?`if (uHouse > 0.0) col = mix(col, dressed(vP, kind, hair, skin, torso, vSeed, vLit, vD, ${s(n)}), uHouse);`:""}
        gl_FragColor = vec4(col, 1.0);
      }`})}function $m(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
        vec3 R = billR(aBase), F = faceF(), S = vec3(F.z, 0.0, -F.x);
        vec3 b = aBase + vec3(0.0, headTop() - .05 + (aSeed.z - .5) * .2, 0.0) + S * side * .2;
        vec3 axis = R * sin(r) + vec3(0.0, cos(a) * cos(r), 0.0) + F * sin(a);
        // \u9060\u7684\u624B\u71C8\u653E\u5927\uFF08\u4E0D\u7136\u5C0F\u65BC\u4E00\u500B\u50CF\u7D20\u6703\u9583\u3001\u6703\u6D88\u5931\uFF09\uFF0C\u4EAE\u5EA6\u7167\u6BD4\u4F8B\u8ABF\u4F4E\uFF1A\u9060\u770B\u662F\u4E00\u9846\u9846\u5149\u9EDE
        float grow = max(1.0, distance(cameraPosition, aBase) / 16.0);
        vec3 w = b + (R * (m.x * aSeed.w) + axis * (m.y * aSeed.w)) * grow - S * side * open * .07 * aSeed.w;
        w.y += uRaise * (.3 + aSeed.z * .25) * uStand + uClap * (.1 + open * .02) + bounce(aSeed.x);`:`
        vec3 axis = vec3(sin(r), cos(a) * cos(r), -sin(a));
        vec3 w = aBase + vec3(m.x * aSeed.w, 0.0, 0.0) + axis * (m.y * aSeed.w);
        w.x += side * open * .07 * aSeed.w;
        w.y += uRaise * (.3 + aSeed.z * .25) + uClap * (.1 + open * .02) + bounce(aSeed.x);`,s=t?" varying float vFar;":"";return new Ne({uniforms:i,transparent:!0,depthWrite:!1,blending:dn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.3, .36);
      ${ni}
      ${qm}
      ${t?Zm:""}
      void main() {
        ${t?"if (isSkipped(aBase)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }":""}
        vec2 m = vec2(position.x, position.y + .5) * SIZE;
        vM = m;
        float free = 1.0 - uClap;
        float a = (uAmp * sin(uSwing * 3.14159265 + aSeed.x * .5) + .16 + (aSeed.x - .5) * .2) * free;
        // \u62CD\u624B\uFF1A\u624B\u5728\u80F8\u524D\u4E00\u958B\u4E00\u5408\uFF08uClapPulse 1 = \u5169\u624B\u5408\u8D77\u4F86\uFF09\uFF0C\u63E1\u71C8\u7684\u90A3\u96BB\u624B\u5F80\u4E2D\u9593\u9760\u3001\u68D2\u5B50\u8DDF\u8457\u5F80\u5167\u659C\u4E00\u9EDE
        float side = aSeed.x > .5 ? 1.0 : -1.0;
        float open = uClap * (1.0 - uClapPulse);
        float r = side * open * .28;
        ${n}
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float d = -mv.z;
        gl_Position = projectionMatrix * mv;
        vCol = palAt(uColIdx + aSeed.y);
        ${t?"vFar = smoothstep(20.0, 95.0, d);":""}
        vA = ${t?"pow(grow, -0.62) * mix(1.25, 0.9, smoothstep(18.0, 95.0, d)) *":""} mix(.3, 1.0, fogK(d)) * mix(.35, 1.0, smoothstep(${e[0].toFixed(1)}, ${e[1].toFixed(1)}, d)) * (.55 + aSeed.z * .45) * uBright * (1.0 + pow(uClapPulse, 6.0) * uClap * .7);
      }`,fragmentShader:`
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      uniform float uRaise, uHit;
      void main() {
        // \u68D2\u5B50\uFF1A\u5F9E\u770B\u53F0\u770B\u904E\u53BB\u53EA\u5269\u4E00\u5C0F\u622A\u767C\u5149\u7684\u68D2\u5B50\uFF0B\u4E00\u5718\u5713\u5713\u7684\u5149
        vec2 q = vec2(abs(vM.x), max(0.0, max(.07 - vM.y, vM.y - .23)));
        float d = length(q);
        float core = smoothstep(.026, .014, d);
        float r = length(vM - vec2(0.0, .16));
        float halo = exp(-r * r * ${t?"mix(110.0, 170.0, vFar)":"110.0"}) * ${t?"mix(.5, .36, vFar)":".5"} + exp(-d * d * 500.0) * .35;
        float a = (core * .9 + halo) * vA * (.4 + uRaise * .25 + uHit * .2);
        if (a < .004) discard;
        gl_FragColor = vec4(mix(vCol, vec3(1.0), core * ${t?".35":".45"}), a);
      }`})}function oo(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var Fa=(i,t)=>i*65536+t;function vh(){let i=new Map;return{map:i,add(t,e,n){let s=Fa(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){let f=i.get(Fa(c,h));if(f){let u=f.list;for(let p=0;p<u.length;p++)if(s(u[p]))return!0}}return!1}}}var Jm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function yh(i){let t=vh(),e=new Map;for(let d=0;d<i.length;d++){let v=i[d];if(t.add(v.x,v.z,v),v.kind==="floor")continue;let y=Jm(v),D=e.get(y);D||e.set(y,D=new Map);let E=D.get(v.row);E||D.set(v.row,E={block:v.block,row:v.row,y:v.y,yaw:v.yaw,ax:Math.cos(v.yaw),az:-Math.sin(v.yaw),nx:Math.sin(v.yaw),nz:Math.cos(v.yaw),t0:1/0,t1:-1/0,v:0,n:0});let I=v.x*E.ax+v.z*E.az;I<E.t0&&(E.t0=I),I>E.t1&&(E.t1=I),E.v+=v.x*E.nx+v.z*E.nz,E.n++}let n=[],s=[];for(let[d,v]of e){let y=[...v.values()].sort((E,I)=>E.y-I.y),D={key:d,rows:y};y.forEach((E,I)=>{E.v/=E.n,E.i=I,E.part=D,E.link=[null,null],E.grounded=!1,s.push(E)}),n.push(D)}let r=new Map;for(let d of s){let v=`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`,y=r.get(v);y?y.push(d):r.set(v,[d])}for(let d of s)d.inside=r.get(`${d.yaw.toFixed(2)}|${d.y.toFixed(1)}`).some(v=>v.part!==d.part&&Math.abs(v.v-d.v)<.25&&v.t0<d.t0&&v.t1>d.t1);for(let d of n)d.inside=d.rows.every(v=>v.inside);let o=(d,v,y=0)=>[d.ax*v+d.nx*(d.v+y),d.az*v+d.nz*(d.v+y)];function a(d,v,y,D,E,I){let F=Math.cos(y),K=-Math.sin(y),P=Math.sin(y),H=Math.cos(y),G=Math.hypot(D,E)+.3,Z=I-.4,pt=Math.floor((d-G)/4),nt=Math.floor((d+G)/4),k=Math.floor((v-G)/4),N=Math.floor((v+G)/4),St=t.map,ut=D+.25,et=E+.25,tt=-1/0;for(let rt=pt;rt<=nt;rt++)for(let Lt=k;Lt<=N;Lt++){let $=St.get(Fa(rt,Lt));if(!$||$.minY>Z||$.maxY<=tt)continue;let It=$.list;for(let Xt=0;Xt<It.length;Xt++){let bt=It[Xt];if(bt.y>Z||bt.y<=tt)continue;let Bt=bt.x-d,qt=bt.z-v;Math.abs(Bt*F+qt*K)<ut&&Math.abs(Bt*P+qt*H)<et&&(tt=bt.y)}}return tt}function l(d,v,y,D,E,I,F){let K=Math.cos(y),P=-Math.sin(y),H=Math.sin(y),G=Math.cos(y),Z=Math.hypot(D,E)+.3,pt=Math.floor((d-Z)/4),nt=Math.floor((d+Z)/4),k=Math.floor((v-Z)/4),N=Math.floor((v+Z)/4),St=t.map,ut=D+.23,et=E+.2;for(let tt=pt;tt<=nt;tt++)for(let rt=k;rt<=N;rt++){let Lt=St.get(Fa(tt,rt));if(!Lt||Lt.maxY+2.1<=I||Lt.minY>=F)continue;let $=Lt.list;for(let It=0;It<$.length;It++){let Xt=$[It];if(Xt.y+2.1<=I||Xt.y>=F)continue;let bt=Xt.x-d,Bt=Xt.z-v;if(Math.abs(bt*K+Bt*P)<ut&&Math.abs(bt*H+Bt*G)<et)return!0}}return!1}let c=vh(),h=1/0;for(let d of s){d.y<h&&(h=d.y);let v=Math.max(1,Math.ceil((d.t1-d.t0)/2));for(let y=0;y<=v;y++){let[D,E]=o(d,d.t0+(d.t1-d.t0)*y/v);c.add(D,E,{x:D,z:E,y:d.y})}}function f(d,v,y,D,E){let I=E-.4;if(h>I)return!1;let F=Math.cos(y),K=-Math.sin(y),P=Math.sin(y),H=Math.cos(y),G=36,Z=G/2,pt=d-P*Z,nt=v-H*Z,k=Math.abs(F)*D+Math.abs(P)*Z,N=Math.abs(K)*D+Math.abs(H)*Z,St=Math.floor((pt-k)/4),ut=Math.floor((pt+k)/4),et=Math.floor((nt-N)/4),tt=Math.floor((nt+N)/4),rt=c.map;for(let Lt=St;Lt<=ut;Lt++)for(let $=et;$<=tt;$++){let It=rt.get(Fa(Lt,$));if(!It||It.minY>I)continue;let Xt=It.list;for(let bt=0;bt<Xt.length;bt++){let Bt=Xt[bt];if(Bt.y>I)continue;let qt=Bt.x-d,Gt=Bt.z-v,Zt=-(qt*P+Gt*H);if(Zt>.3&&Zt<G&&Math.abs(qt*F+Gt*K)<D)return!0}}return!1}let u=d=>d.part.rows[0].y>=9;function p(d,v,y,D,E,I,F,K,P=!0){if(P&&a(d,v,y,D,E,I)===-1/0&&!f(d,v,y,D+(K?2.5:0),I))return{grounded:!0,h:I+.05};let H=a(d-Math.sin(y)*3,v-Math.cos(y)*3,y,D,E+3,I);return{grounded:!1,h:Math.min(I+.05,H===-1/0?2.2:Math.max(.35,F+.08,Math.min(2.2,I-H-2.1)))}}let m=[vh(),vh()];for(let d of s)d.end=[o(d,d.t0),o(d,d.t1)],m[0].add(d.end[0][0],d.end[0][1],d),m[1].add(d.end[1][0],d.end[1][1],d);function _(d,v){let[y,D]=d.end[v],E=v?1:-1,I=null,F=1/0;return m[1-v].near(y,D,11,K=>{if(K.part===d.part||Math.abs(K.y-d.y)>.36||K.nx*d.nx+K.nz*d.nz<.45)return!1;let P=K.end[1-v][0]-y,H=K.end[1-v][1]-D,G=Math.hypot(P,H),Z=E*(P*d.ax+H*d.az),pt=Math.abs(P*d.nx+H*d.nz);if(G>11||Z<.25||pt>.5+Z*.6||G>9&&K.nx*d.nx+K.nz*d.nz>.995)return!1;let nt=G+Math.abs(K.y-d.y)*3;return nt<F&&(F=nt,I=K),!1}),I}let x=[],g=new Map;for(let d of s)g.set(d,_(d,0));for(let d of s){let v=_(d,1);if(!v||g.get(v)!==d)continue;let[y,D]=d.end[1],[E,I]=v.end[0],F=E-y,K=I-D,P=Math.hypot(F,K),H=Math.atan2(-K,F),G=Math.min(d.y,v.y),Z={a:d,b:v,x:(y+E)/2,z:(D+I)/2,yaw:H,ax:Math.cos(H),az:-Math.sin(H),nx:Math.sin(H),nz:Math.cos(H),dist:P,y:G,grounded:!1,next:null,prev:null};P>.7&&l(Z.x,Z.z,H,P/2-.3,.2,G-.3,G-.01)||(d.link[1]=v.link[0]=Z,x.push(Z))}for(let d of x){let v=d.a.part.rows[d.a.i+1],y=d.b.part.rows[d.b.i+1],D=v&&v.link[1]||null;D&&D.b.part===d.b.part?(d.next=D,D.prev=d):y&&y.link[0]&&y.link[0].a.part===d.a.part&&(d.next=y.link[0],y.link[0].prev=d)}let b=(d,v)=>d.i===0&&d.y>v.y+.1;for(let d of s)d.open=[0,1].map(v=>{if(d.link[v])return!1;let[y,D]=d.end[v],E=v?1:-1;return!m.some(I=>I.near(y,D,2.2,F=>F.part!==d.part&&Math.abs(F.y-d.y)<=1.2&&!b(F,d)&&F.end.some(K=>{let P=K[0]-y,H=K[1]-D,G=E*(P*d.ax+H*d.az);return G>.3&&G<2.05&&Math.abs(P*d.nx+H*d.nz)<.65})))});function S(d,v){let[y,D]=d.end[v],E=v?1:-1,I=1/0;for(let H of m)H.near(y,D,2.6,G=>{if(G.part===d.part||Math.abs(G.y-d.y)>7||b(G,d))return!1;for(let Z of G.end){let pt=Z[0]-y,nt=Z[1]-D,k=E*(pt*d.ax+nt*d.az);k>.2&&k<2.6&&Math.abs(pt*d.nx+nt*d.nz)<.7&&k<I&&(I=k)}return!1});let F=I<2.6?Math.max(0,I/2+.12-.35):0;if(F<.05)return 0;let[K,P]=o(d,v?d.hi+F/2:d.lo-F/2);return l(K,P,d.yaw,F/2,.3,d.y-.35,d.y-.01)?0:F}let M=[],w=(d,v,y,D,E,I,F)=>{let K=.375+E,P=(.375-E)/2;M.push({x:v+d.nx*P,y:I-F.h/2,z:y+d.nz*P,yaw:d.yaw,w:D,h:F.h,d:K,grounded:F.grounded})};for(let d of s){let v=d.part.rows,y=v[d.i-1],D=v[d.i+1];d.lo=d.t0-.35,d.hi=d.t1+.35;let E=D?d.v-D.v:0,I=E>.575+.375-.03&&E<=1.35?E-.375+.03:.575;if(y&&y.v-d.v<1.35)for(let[G,Z,pt]of[[0,d.t0,y.t0],[1,d.t1,y.t1]]){let nt=G?pt-Z:Z-pt;if(nt<.3||nt>4)continue;let k=(Z+pt)/2+(G?.4:-.4),[N,St]=o(d,k);l(N,St,d.yaw,Math.max(.05,nt/2-.1),.4,d.y-.5,d.y-.01)||l(N,St,d.yaw,nt/2,.25,d.y-.01,d.y+.05)||(G?d.hi=pt+.35:d.lo=pt-.35)}d.link[0]||(d.lo-=S(d,0)),d.link[1]||(d.hi+=S(d,1));let F=d.hi-d.lo,[K,P]=o(d,(d.lo+d.hi)/2),H=p(K,P,d.yaw,F/2,.45,d.y,D?D.y-d.y:0,u(d));d.grounded=H.grounded,d.bottom=d.y-H.h,w(d,K,P,F,I,d.y,H)}for(let d of x){if(d.dist<.72){d.grounded=d.a.grounded&&d.b.grounded,d.bottom=Math.max(d.a.bottom,d.b.bottom);continue}let v=.575;d.next&&(v=Math.max(v,Math.min(9,-((d.next.x-d.x)*d.nx+(d.next.z-d.z)*d.nz)-.375+.06)));let y=d.dist-.2,D=(.375-v)/2,E=(.375+v)/2;for(;y>.3&&l(d.x+d.nx*D,d.z+d.nz*D,d.yaw,y/2,E-.2,d.y-.35,d.y-.01);)y-=.2;if(y<=.3)continue;let I=d.a.grounded&&d.b.grounded,F=p(d.x,d.z,d.yaw,y/2,.45,d.y,d.next?d.next.y-d.y:0,u(d.a),I);I||(F.h=Math.min(F.h,Math.max(.35,d.y-Math.max(d.a.bottom,d.b.bottom)))),d.grounded=F.grounded,d.bottom=d.y-F.h,w(d,d.x,d.z,y,v,d.y-.004,F)}return{rows:s,parts:n,links:x,treads:M,at:o,rowOf:new Map(s.map(d=>[`${d.part.key}|${d.row}`,d]))}}function jm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${Jm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,h=0;for(let m of n){let _=m.x*r+m.z*o;a=Math.min(a,_),l=Math.max(l,_),c+=m.x,h+=m.z}let f=c/n.length,u=h/n.length,p=(a+l)/2-(f*r+u*o);e.push({x:f+r*p-Math.sin(s)*.1,y:n[0].y-2.2/2,z:u+o*p-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var lo=[0,23.5],_h=4,Cf=()=>{};function db(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let f=-c,u=l;f*(lo[0]-t[r][0])+u*(lo[1]-t[r][1])<0&&(f=-f,u=-u),s.push([f,u])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),h=l-c,f=t[c],u=t[Math.min(e-1,c+1)],p=s[c],m=s[Math.min(e-1,c+1)],_=p[0]+(m[0]-p[0])*h,x=p[1]+(m[1]-p[1])*h,g=Math.hypot(_,x)||1;return _/=g,x/=g,{x:f[0]+(u[0]-f[0])*h+_*o,z:f[1]+(u[1]-f[1])*h+x*o,nx:_,nz:x,yaw:Math.atan2(_,x)}}}}var Mh=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function ao(i){let t=Math.max(0,Math.min(Mh.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return Mh[e]+(Mh[e+1]-Mh[e])*n}var pb=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],mb=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function Qm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function gb(i){return i<32.5?Qm(pb,i):i>287.22?Qm(mb,i):12.05}var xb=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function vb(i){let t=6;for(let[e,n,s]of xb)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function yb(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function _b(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var t0=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],Mb=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],bb=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function Sb(i){let t={};for(let[k,N]of Object.entries(i.frames||{}))t[k]=db(N);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new cn;e.rotation.order="YXZ";let n=(k,N,St,ut,et,tt,rt,Lt,$=0)=>{e.position.set(N,St,ut),e.rotation.set($,et,0),e.scale.set(tt,rt,Lt),e.updateMatrix(),k.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],h=[],f=[],u=[],p=[],m=[],_=[],x=[],g=[],b=[],S=(k,N,St,ut,et)=>{let tt=new Qt(et),rt=x.length/3;for(let Lt of[k,N,St,ut])x.push(Lt[0],Lt[1],Lt[2]),g.push(tt.r,tt.g,tt.b);b.push(rt,rt+1,rt+2,rt,rt+2,rt+3)};function M({frame:k,u0:N,u1:St,vFrontFn:ut,vBackFn:et,yOfV:tt,ground:rt,soffitThick:Lt=.85,rearTopY:$,step:It=2,topCol:Xt="#5a5e66",wallCol:bt="#4a4e57",fasciaCol:Bt="#7d828c"}){let qt=Math.max(2,Math.ceil((St-N)/It)),Gt=[];for(let ve=0;ve<=qt;ve++){let ne=N+(St-N)*ve/qt,_e=ut(ne),fe=et(ne);if(_e<=fe+.3){Gt.push(null);continue}let we=k.pose(ne,_e),be=k.pose(ne,fe),$t=tt(_e)-.16,B=tt(fe)-.16,Ht=rt?0:$t-Lt,Wt=rt?0:B-Lt;Gt.push({u:ne,vf:_e,vb:fe,pf:we,pb:be,yf:$t,yb:B,yfBot:Ht,ybBot:Wt,ft:[we.x,$t,we.z],fb:[we.x,Ht,we.z],bt:[be.x,B,be.z],bb:[be.x,Wt,be.z],rt:[be.x,Math.max(B+1.2,$||B+2.4),be.z]})}for(let ve=0;ve<Gt.length-1;ve++){let ne=Gt[ve],_e=Gt[ve+1];!ne||!_e||(S(ne.ft,_e.ft,_e.bt,ne.bt,Xt),rt||S(ne.bb,_e.bb,_e.fb,ne.fb,"#4e535d"),S(ne.fb,_e.fb,_e.ft,ne.ft,rt?bt:Bt),S(_e.bb,ne.bb,ne.rt,_e.rt,bt),Math.abs(_e.vb-ne.vb)>.6&&S(ne.bb,_e.bb,_e.rt,ne.rt,bt))}let Zt=Gt.find(Boolean),ue=Gt.slice().reverse().find(Boolean);Zt&&(S(Zt.fb,Zt.ft,Zt.bt,Zt.bb,bt),S(Zt.bb,Zt.bt,Zt.rt,[Zt.pb.x,Zt.ybBot,Zt.pb.z],bt)),ue&&S(ue.bt,ue.ft,ue.fb,ue.bb,bt)}function w({frame:k,u0:N,u1:St,vFrontFn:ut,yOfV:et,ledgeH:tt=.62,topH:rt=1.14,bars:Lt=4,step:$=2.6,withLedge:It=!0,wallDown:Xt=!1}){let bt=Math.max(1,Math.ceil((St-N)/$)),Bt=0;for(let qt=0;qt<bt;qt++){let Gt=N+(St-N)*qt/bt,Zt=N+(St-N)*(qt+1)/bt,ue=ut(Gt),ve=ut(Zt),ne=k.pose(Gt,ue),_e=k.pose(Zt,ve),fe=et(ue),we=et(ve),be=_e.x-ne.x,$t=_e.z-ne.z,B=we-fe,Ht=Math.hypot(be,$t);if(Ht<.05)continue;let Wt=(ne.x+_e.x)/2,te=(ne.z+_e.z)/2,zt=(fe+we)/2,Mt=-$t/Ht,kt=be/Ht;Mt*ne.nx+kt*ne.nz<0&&(Mt=-Mt,kt=-kt);let Vt=Math.atan2(Mt,kt),L=Ht+.06,T=Math.hypot(Ht,B)+.05;if(It)if(Xt){let V=zt+tt;n(a,Wt,V/2,te,Vt,L,V,.28),n(o,Wt,zt+tt+.04,te,Vt,L,.08,.32)}else n(r,Wt,zt+tt/2-.06,te,Vt,L,tt+.12,.22),n(o,Wt,zt+tt+.03,te,Vt,L,.06,.25);if(Lt>0){let V=tt+.11;for(let vt=0;vt<Lt;vt++){let mt=zt+V+vt*(rt-V)/Math.max(1,Lt-1),Dt=vt===Lt-1?.032:.016;n(h,Wt,mt,te,Vt,T,Dt,Dt)}}else rt>tt+.05&&n(h,Wt,zt+rt,te,Vt,T,.034,.034);if(Bt+=Ht,qt===0||qt===bt-1||Bt>=1.8){Bt=0;let V=Math.max(.14,rt-tt+.04);n(f,ne.x,fe+tt+V/2-.02,ne.z,Vt,.038,V,.038)}}}let d=(k,N,St,ut,et,tt,rt,Lt,$=4.5)=>{let It=Math.max(1,Math.ceil(Math.abs(ut-St)/$));for(let Xt=0;Xt<It;Xt++){let bt=St+(ut-St)*Xt/It,Bt=St+(ut-St)*(Xt+1)/It,qt=N.pose(bt,et),Gt=N.pose(Bt,et),Zt=N.pose((bt+Bt)/2,et),ue=Math.hypot(Gt.x-qt.x,Gt.z-qt.z)+.08;n(k,Zt.x,tt,Zt.z,Zt.yaw,ue,rt,Lt)}},v=k=>.12+(Math.max(1,Math.min(38,38-(k-.35)/.855))-1)/37*(6.53-.12),y=k=>k>=79.8&&k<=128||k>=190.9&&k<=239.9?27.6:k>=128&&k<=140.6||k>=178.8&&k<=190.9?16.5:k>140.6&&k<178.8?28.4:ao(k);M({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:ao,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:ao,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2});let D=k=>{let N=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(k<=0)return N[0][1];for(let St=0;St<N.length-1;St++)if(k<=N[St+1][0])return N[St][1]+(k-N[St][0])/(N[St+1][0]-N[St][0])*(N[St+1][1]-N[St][1]);return N[N.length-1][1]};for(let k of[1,-1]){let N=[[k*38,29.09],[k*54.91,4.67],[k*72.9,-13.3]],St=[0,29.7033,55.1308];for(let ut=0;ut<2;ut++){let et=N[ut],tt=N[ut+1],rt=St[ut],Lt=St[ut+1],$=10;for(let It=0;It<$;It++){let Xt=It/$,bt=(It+1)/$,Bt=(Xt+bt)/2,qt=et[0]+(tt[0]-et[0])*Xt,Gt=et[1]+(tt[1]-et[1])*Xt,Zt=et[0]+(tt[0]-et[0])*bt,ue=et[1]+(tt[1]-et[1])*bt,ve=rt+(Lt-rt)*Bt,ne=D(ve),_e=Zt-qt,fe=ue-Gt,we=Math.hypot(_e,fe)+.06,be=-fe/we,$t=_e/we;be*(lo[0]-(qt+Zt)/2)+$t*(lo[1]-(Gt+ue)/2)<0&&(be=-be,$t=-$t);let B=Math.atan2(be,$t),Ht=(qt+Zt)/2,Wt=(Gt+ue)/2;n(a,Ht,ne/2,Wt,B,we,ne,.34),n(o,Ht,ne+.04,Wt,B,we,.08,.38),ve>=20&&(n(h,Ht,ne+.24,Wt,B,we,.045,.045),It%2===0&&n(f,qt,ne+.14,Gt,B,.036,.22,.036))}}}w({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:ao,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),w({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),w({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),w({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),w({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),w({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),w({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:ao,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let E=k=>11.32+(Math.max(1,Math.min(19,19-(k- -4.005)/.845))-1)/18*(18.35-11.32),I=k=>gb(k)+.3;M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:I,vBackFn:()=>-4.65,yOfV:E,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),w({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:I,yOfV:E,ledgeH:.56,topH:1.08,bars:4,step:2.8});let F=k=>15.62+(Math.max(12,Math.min(15,15-k/.845))-12)/3*(16.79-15.62);M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:F,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),w({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:F,ledgeH:.56,topH:1.08,bars:4,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:F,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),w({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:F,ledgeH:.56,topH:1.08,bars:4,step:2});let K=k=>20.64+(Math.max(1,Math.min(8,8-(k- -4.01)/.87))-1)/7*(24.14-20.64);for(let[k,N]of[[61.8,113.4],[206.1,257.6]])M({frame:t.IN,u0:k,u1:N,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:K,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),w({frame:t.IN,u0:k,u1:N,vFrontFn:()=>3.12,yOfV:K,ledgeH:.56,topH:1.08,bars:4,step:2.8});let P=k=>26.84+(Math.max(1,Math.min(7,7-(k- -9.74)/.87))-1)/6*(30.32-26.84);M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:P,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),w({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:P,ledgeH:.56,topH:1.08,bars:4,step:2.8});let H=k=>33.11+(Math.max(1,Math.min(18,18-(k- -27.26)/.87))-1)/17*(42.49-33.11);M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:vb,yOfV:H,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),w({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:H,ledgeH:.56,topH:1.08,bars:4,step:2.8});let G=k=>2.83+(Math.max(1,Math.min(14,14-(k-.26)/.87))-1)/13*(6.73-2.83);M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:yb,yOfV:G,ground:!0,rearTopY:9.6,step:2.5}),w({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:G,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let Z=k=>9.5+(Math.max(1,Math.min(19,19-(k- -12.33)/.87))-1)/18*(18.77-9.5);M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:_b,yOfV:Z,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),w({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:Z,ledgeH:.5,topH:1.2,bars:4,step:3});let pt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let k of[1,-1]){let N=k*72.39,St=-19.12;n(s,N,10.325,St,0,.32,20.65,.32);let ut=k>0?Math.PI*.25:-Math.PI*.25,et=N-k*.28,tt=St-.28,rt=N-k*.54,Lt=St-.54;n(s,rt,12.36,Lt,ut,.06,16.54,.06);for(let $ of pt)n(s,et,$,tt,ut,.72,.08,.06);n(u,et,12.36,tt,ut,.68,16.4,.02)}let nt=null;for(let k=0;k<t0.length;k++){let N=t0[k],St=ao(N)+.12,ut=t.IN2.pose(N,St);if(n(l,ut.x,3.02,ut.z,ut.yaw,.075,5.15,.075),k%2===0&&n(l,ut.x+ut.nx*.2,5.15,ut.z+ut.nz*.2,ut.yaw,.22,.58,.2),nt&&Math.abs(N-nt.u)<12){let et=(ut.x+nt.x)/2,tt=(ut.z+nt.z)/2,rt=Math.hypot(ut.x-nt.x,ut.z-nt.z),Lt=Math.atan2(ut.nx+nt.nx,ut.nz+nt.nz);n(l,et,5.58,tt,Lt,rt,.03,.03),n(_,et,3.25,tt,Lt,rt,4.6,.02)}nt={u:N,x:ut.x,z:ut.z,nx:ut.nx,nz:ut.nz}}for(let[k,N]of[[79.8,128],[190.9,239.9]])d(a,t.IN2,k,N,32,.78,1.56,.34,4),d(o,t.IN2,k,N,32,1.58,.08,.38,4),d(l,t.IN2,k,N,29.8,.32,.64,4.2,5);for(let k of[128.05,140.55,178.85,190.85])for(let St=0;St<6;St++){let ut=St/6,et=(St+1)/6,tt=32.2-(ut+et)/2*15.6,rt=1.48+(ut+et)/2*2.15,Lt=t.IN2.pose(k,tt);n(a,Lt.x,rt/2,Lt.z,Lt.yaw,.3,rt,15.6/6+.08)}d(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let k=16;k<=304;k+=3.6){let N=t.IN2.pose(k,6.4);n(a,N.x,10.22,N.z,N.yaw,.46,.48,10.8)}for(let k=22;k<=298;k+=9.5){let N=t.IN2.pose(k,11.2);n(l,N.x,9.92,N.z,N.yaw,.5,.45,.95)}d(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),d(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),d(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),d(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),d(h,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),d(u,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),d(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),d(p,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let k=0;k<=18;k++){let N=113.4+92.69999999999999*k/18,St=t.IN.pose(N,-7.25);n(r,St.x,24.15,St.z,St.yaw,.26,4.25,.42);let ut=t.IN.pose(N,-3.28);n(f,ut.x,22.84,ut.z,ut.yaw,.04,.28,.04)}d(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),d(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),d(u,t.OUT,38,197.5,-10,25.8,2.55,.08,6),d(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),d(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let k of Mb){let N=t.OUT.pose(k,-15);n(r,N.x,21.75,N.z,N.yaw,.54,5.2,.54);let St=t.OUT.pose(k,-12);n(p,St.x,21.35,St.z,St.yaw,1.4,.14,.28)}for(let k of bb){let N=t.OUT.pose(k,-9.4);n(r,N.x,25.85,N.z,N.yaw,.42,2.85,.95)}for(let k of[1,-1]){let N=k*(50.2*Math.PI/180),St=104.5,ut=lo[0]+Math.sin(N)*St,et=lo[1]-Math.cos(N)*St,tt=Math.atan2(-Math.sin(N),Math.cos(N));n(r,ut,18.6,et,tt,19.5,17.5,2.2),n(o,ut-Math.sin(N)*1.18,18.35,et+Math.cos(N)*1.18,tt,20,.48,.55),n(o,ut-Math.sin(N)*1.18,23.85,et+Math.cos(N)*1.18,tt,20,.48,.55),n(l,ut,31.1,et,tt,14.2,7.5,1.4);for(let rt of[-1,1]){let Lt=Math.cos(N)*(rt*8.4),$=Math.sin(N)*(rt*8.4);n(r,ut+Lt,31.1,et+$,tt,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),d(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),d(m,t.IN,62,110,3.22,20.68,.88,.14,5),d(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),d(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),d(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),d(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),d(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:x,col:g,idx:b},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:h,posts:f,glass:u,warmGlow:p,ribbon:m,netMesh:_}}function e0(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new yn(i,t,s),o=new Qt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let h=0;h<c.length;h++)r.setMatrixAt(a,c[h]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=Cf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Oa(i,t,e,n){if(!e.length)return null;let s=new yn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=Cf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function n0({scene:i,venue:t}){let e=Sb(t);if(!e)return null;let n=new gn;n.setAttribute("position",new He(e.bowl.pos,3)),n.setAttribute("color",new He(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new ce(n,new fn({vertexColors:!0,side:Je}));s.raycast=Cf,s.frustumCulled=!1,i.add(s);let r=new ke(1,1,1),o=new ke(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let f=0;f<a.count;f++){let u=a.getY(f)>0?1.1:.5;l[f*3]=l[f*3+1]=l[f*3+2]=u}o.setAttribute("color",new In(l,3));let c=new fn({vertexColors:!0}),h=[e0(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),e0(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],_h),Oa(r,new fn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Oa(r,new Xe({color:"#5e1c26"}),e.ribbon),Oa(r,new Xe({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,_h),Oa(r,new Xe({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Je}),e.glass,_h),Oa(r,new Xe({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Je}),e.netMesh,_h)];for(let f of h)f&&i.add(f);return[s,...h]}var i0=()=>{};function Ba(i,t,e,n=0){if(!e.length)return null;let s=new yn(i,t,e.length);s.raycast=i0;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Rf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new yn(i,t,s);r.raycast=i0;let o=new Qt,a=0;for(let[l,c]of e){o.set(l);for(let h of c)r.setMatrixAt(a,h),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function wb(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var Tb=[1.15,1.55],bs=1440;function Ab({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(_,x,g,b,S,M)=>M;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(_=>_.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(_=>!r.has(_.block)):e,f=h.length,u=Math.PI*2,p=_=>Math.min(bs-1,Math.floor((_+Math.PI)/u*bs)),m=o.map(([_,x,g])=>{let b=new Uint16Array(f),S=new Uint32Array(bs+1),M=new Uint32Array(f);for(let d=0;d<f;d++)S[(b[d]=p(Math.atan2(h[d].x-_,h[d].z-g)))+1]++;for(let d=0;d<bs;d++)S[d+1]+=S[d];let w=S.slice();for(let d=0;d<f;d++)M[w[b[d]]++]=d;return{x:_,y:x,z:g,start:S,order:M}});return(_,x,g,b,S,M,w,d=1.2)=>{let v=Math.cos(g),y=-Math.sin(g),D=Math.sin(g),E=Math.cos(g),I=w-d,F=b+.02,K=S+.02,P=M;for(let H of m){let G=(H.x-_)*v+(H.z-x)*y,Z=(H.x-_)*D+(H.z-x)*E,pt=Math.atan2(_-H.x,x-H.z),nt=0,k=0;for(let ut of[-F,F])for(let et of[-K,K]){let tt=Math.atan2(_+v*ut+D*et-H.x,x+y*ut+E*et-H.z)-pt;tt>Math.PI?tt-=u:tt<-Math.PI&&(tt+=u),tt<nt&&(nt=tt),tt>k&&(k=tt)}let N=Math.floor((pt+nt+Math.PI)/u*bs),St=Math.floor((pt+k+Math.PI)/u*bs);for(let ut=N;ut<=St;ut++){let et=(ut%bs+bs)%bs;for(let tt=H.start[et];tt<H.start[et+1];tt++){let rt=h[H.order[tt]],Lt=(rt.x-_)*v+(rt.z-x)*y-G,$=(rt.x-_)*D+(rt.z-x)*E-Z,It=0,Xt=1;if(Math.abs(Lt)>1e-9){let bt=(-F-G)/Lt,Bt=(F-G)/Lt;It=Math.max(It,Math.min(bt,Bt)),Xt=Math.min(Xt,Math.max(bt,Bt))}else if(Math.abs(G)>F)continue;if(Math.abs($)>1e-9){let bt=(-K-Z)/$,Bt=(K-Z)/$;It=Math.max(It,Math.min(bt,Bt)),Xt=Math.min(Xt,Math.max(bt,Bt))}else if(Math.abs(Z)>K)continue;if(!(It>Xt))for(let bt of Tb){let Bt=rt.y+bt-H.y,qt=H.y+Bt*It,Gt=H.y+Bt*Xt;if(!(Math.min(qt,Gt)>w)){for(;Math.max(qt,Gt)>=P;)if(P+=.5,P>I)return null}}}}}return P}}function Eb({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(R,U)=>R*65536+U,l=new Map,c=new Map,h=0,f=1/0,u=1/0,p=-1/0,m=!1,_=new Set,x=new Set;for(let R=0;R<e.length;R++){let U=e[R],q=a(Math.floor(U.x/2),Math.floor(U.z/2)),ft=l.get(q);if(ft||(ft=[],l.set(q,ft)),ft.push(U),U.kind==="floor"){m=!0,U.z<u&&(u=U.z),U.z>p&&(p=U.z),_.add(Math.round(U.x*10)/10),x.add(Math.round(U.z*10)/10);continue}U.y>h&&(h=U.y),U.y<f&&(f=U.y);let ot=`${U.block}|${U.yaw.toFixed(2)}`,at=c.get(ot);at||(at=new Map,c.set(ot,at));let wt=at.get(U.row);if(!wt){let it=U.yaw,Q=Math.cos(it),Ct=-Math.sin(it);wt={rowNum:U.row,y:U.y,yaw:it,ax:Q,az:Ct,nx:Math.sin(it),nz:Math.cos(it),ts:[],sx:0,sz:0,n:0},at.set(U.row,wt)}let Ut=U.x*wt.ax+U.z*wt.az;wt.ts.push(Ut),wt.sx+=U.x,wt.sz+=U.z,wt.n++}function g(R,U,q,ft,ot,at,wt){let Ut=Math.cos(q),it=-Math.sin(q),Q=Math.sin(q),Ct=Math.cos(q),ht=Math.hypot(ft,ot)+.35,Nt=Math.floor((R-ht)/2),J=Math.floor((R+ht)/2),O=Math.floor((U-ht)/2),_t=Math.floor((U+ht)/2);for(let gt=Nt;gt<=J;gt++)for(let st=O;st<=_t;st++){let Ot=l.get(a(gt,st));if(Ot)for(let Jt=0;Jt<Ot.length;Jt++){let oe=Ot[Jt];if(oe.y+2.1<=at||oe.y>=wt)continue;let le=oe.x-R,jt=oe.z-U,ee=le*Ut+jt*it,xe=le*Q+jt*Ct;if(Math.abs(ee)<ft+.23&&Math.abs(xe)<ot+.22)return!1}}return!0}let b=Ab({venue:i,prod:t,seats:e,zStage:n});function S(R){let U=R.px+R.ax*(R.t1-R.mid+.23),q=R.pz+R.az*(R.t1-R.mid+.23),ft=U+R.ax*.6,ot=q+R.az*.6,at=Math.floor((ft-1.6)/2),wt=Math.floor((ft+1.6)/2),Ut=Math.floor((ot-1.6)/2),it=Math.floor((ot+1.6)/2),Q=.85;for(let Ct=at;Ct<=wt;Ct++)for(let ht=Ut;ht<=it;ht++){let Nt=l.get(a(Ct,ht));if(Nt)for(let J=0;J<Nt.length;J++){let O=Nt[J];if(Math.abs(O.y-R.y)>.8)continue;let _t=O.x-U,gt=O.z-q,st=_t*R.ax+gt*R.az,Ot=_t*R.nx+gt*R.nz;if(st>.05&&Math.abs(Ot)<.65){let Jt=st-.23;Jt<Q&&(Q=Jt)}}}return{eX:U,eZ:q,gap:Math.max(0,Q)}}let M=[];for(let R of c.values()){let U=[];for(let q of R.values()){q.ts.sort((Q,Ct)=>Q-Ct);let ft=q.ts[0],ot=q.ts[q.ts.length-1],at=q.sx/q.n,wt=q.sz/q.n,Ut=at*q.ax+wt*q.az,it=(ft+ot)/2;U.push({rowNum:q.rowNum,y:q.y,yaw:q.yaw,ax:q.ax,az:q.az,nx:q.nx,nz:q.nz,ts:q.ts,t0:ft,t1:ot,tc:Ut,mid:it,width:ot-ft,px:at+q.ax*(it-Ut),pz:wt+q.az*(it-Ut)})}if(U.sort((q,ft)=>q.y-ft.y),U.length){let q=1/0,ft=-1/0;for(let ot of U)ot.t0<q&&(q=ot.t0),ot.t1>ft&&(ft=ot.t1);M.push({rows:U,partT0:q,partT1:ft,partMid:(q+ft)/2,partW:ft-q})}}let w=new cn;w.rotation.order="YXZ";let d=(R,U,q,ft,ot,at,wt,Ut,it=0)=>{w.position.set(U,q,ft),w.rotation.set(it,ot,0),w.scale.set(at,wt,Ut),w.updateMatrix(),R.push(w.matrix.clone())},v=[],y=[],D=[],E=[],I=[],F=[],K=[],P=[],H=[],G=[],Z=[],pt=[],nt=[],k=[],N=[],St=[],ut=[],et=[],tt=[],rt=[],Lt=[],$=[],It=[],Xt=[],bt=[],Bt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},qt=Bt.roof||{y0:25,k:0},Gt=(R,U)=>oo(i,R,U),Zt=!!qt.open,ue=qt.y0?qt.y0-3:h+14,ve=Math.min(ue,h+13),ne=h<8?0:h*.65,_e=0,fe=Bt.canopy||{depth:28,outerY:ve,innerY:ve},we=2.2,be=R=>{let U=R.rows[R.rows.length-1];return!M.some(q=>{let ft=q.rows[q.rows.length-1];if(ft.y<=U.y||ft.nx*U.nx+ft.nz*U.nz<.9)return!1;let ot=ft.px-U.px,at=ft.pz-U.pz,wt=-(ot*U.nx+at*U.nz),Ut=Math.abs(ot*U.ax+at*U.az);return wt>1&&wt<40&&Ut<R.partW/2})},$t=[],B=i.railStyle==="bars4",Ht=i.id==="taipei-dome"&&!!i.frames;!Ht&&!r&&(r=yh(e));function Wt(R,U,q,ft,ot,at,wt){if(B){if(wt>=8){if(at<.4||!g(R,U,q,at/2-.02,.12,wt,wt+.72))return;d(y,R,wt+.085,U,q,at,.17,.2);for(let Ct=0;Ct<4;Ct++){let ht=wt+.25+Ct*.44/3;d(E,R,ht,U,q,at,Ct===3?.048:.026,Ct===3?.048:.026)}let Q=Math.max(2,Math.round(at/1.8)+1);for(let Ct=0;Ct<Q;Ct++){let ht=-at/2+.08+(at-.16)*Ct/Math.max(1,Q-1);d(I,R+ft*ht,wt+.43,U+ot*ht,q,.04,.54,.04)}return}if(at<.4||!g(R,U,q,at/2-.02,.12,wt,wt+.65))return;d(v,R,wt+.225,U,q,at,.45,.24),d(E,R,wt+.58,U,q,at,.045,.045);let it=Math.max(2,Math.round(at/2.2)+1);for(let Q=0;Q<it;Q++){let Ct=-at/2+.08+(at-.16)*Q/Math.max(1,it-1);d(I,R+ft*Ct,wt+.515,U+ot*Ct,q,.036,.14,.036)}return}if(at<.4||!g(R,U,q,at/2-.02,.12,wt,wt+.55))return;d(D,R,wt+.23,U,q,at,.46,.03),d(E,R,wt+.47,U,q,at,.05,.05);let Ut=Math.max(2,Math.round(at/2.2)+1);for(let it=0;it<Ut;it++){let Q=-at/2+.08+(at-.16)*it/Math.max(1,Ut-1);d(I,R+ft*Q,wt+.235,U+ot*Q,q,.045,.47,.045)}}function te(R,U,q,ft,ot,at,wt,Ut=!0){return Ht?ot<.34||!g(R,q,ft.yaw,ot/2,.44,U-at-.1,U+.35)?!1:(d(Z,R+ft.nx*.2,U-at*.55,q+ft.nz*.2,ft.yaw,ot,.22,.44),d(Z,R-ft.nx*.2,U-at*.12,q-ft.nz*.2,ft.yaw,ot,.22,.44),wt&&(d(pt,R+ft.nx*.41,U-at*.44,q+ft.nz*.41,ft.yaw,ot-.06,.03,.04),d(pt,R+ft.nx*.01,U-at*.01,q+ft.nz*.01,ft.yaw,ot-.06,.03,.04)),!0):ot<.34||!g(R,q,ft.yaw,ot/2,.38,U-at-.1,U+.35)?!1:(Ut&&(Ut=g(R+ft.nx*.55,q+ft.nz*.55,ft.yaw,ot/2,.18,U-at-.1,U)),d(Z,R,U-.045,q,ft.yaw,ot,.12,.77),Ut&&d(Z,R+ft.nx*.55,U-at*.75-.03,q+ft.nz*.55,ft.yaw,ot,at*.5+.06,.36),wt&&(d(pt,R+ft.nx*.37,U+.005,q+ft.nz*.37,ft.yaw,ot-.06,.03,.04),Ut&&d(pt,R+ft.nx*.72,U-at*.5-.01,q+ft.nz*.72,ft.yaw,ot-.06,.03,.04)),!0)}let zt=(R,U,q)=>({x:R.px+R.ax*(q-R.mid),z:R.pz+R.az*(q-R.mid)}),Mt=(R,U,q,ft,ot,at)=>{let wt=[0];for(let Ut=.5;Ut<=at-1.2;Ut+=.5)wt.push(Ut);for(let Ut of wt)if(g(R,U,q,ft,ot,Ut+.08,at))return Ut;return null},kt=i.floor||{w:54,d:76},Vt=!Ht&&!Zt&&f>=5&&f<=7?kt.w/2+kt.d/2-(kt.chamfer||0):null,L=[];for(let R=0;R<=4;R++)for(let U=0;U<=4;U++)L.push([R*.25,U*.25]);L.sort((R,U)=>R[0]+R[1]-U[0]-U[1]||Math.max(...R)-Math.max(...U));function T(R,U,q,ft,ot){for(let[at,wt]of L){let Ut=ft-at-wt;if(Ut<.4)continue;let it=(at-wt)/2,Q=U+R.ax*it,Ct=q+R.az*it;if(ot(Q,Ct,Ut))return{x:Q,z:Ct,w:Ut}}return null}function V(R,U,q,ft,ot,at,wt=0,Ut=0,it=0){let Ct=T(R,U,q,ft,(Ot,Jt,oe)=>g(Ot+R.nx*.5,Jt+R.nz*.5,R.yaw,oe/2-.02,.14,ot-.2,ot+1));if(!Ct)return null;let{x:ht,z:Nt,w:J}=Ct,O=ht+R.nx*.5,_t=Nt+R.nz*.5,gt=J/2,st=null;if(ot<=6.5&&g(O,_t,R.yaw,gt-.02,.2,.2,ot-.1))d(v,O,(ot+.44)/2,_t,R.yaw,J,ot+.44,.28),g(O,_t,R.yaw,gt-.02,.18,ot+.1,ot+.55)&&d(y,O,ot+.29,_t,R.yaw,J,.32,.34);else{let Ot=O-R.nx*1.25,Jt=_t-R.nz*1.25,oe=(jt,ee)=>g(O,_t,R.yaw,gt-.02,.14,ee,ot+1)&&g(Ot,Jt,R.yaw,gt-.02,1.35,ee,ot+.45)?jt:0,le=ot>6.5&&oe(2.2,ot-1.75)||ot>4&&oe(1.5,ot-1.05)||.65;if(d(y,O,ot+.45-le/2,_t,R.yaw,J,le,.24),ot>=4&&Ut!==null&&it!==null){let jt=at?.26:.14,ee=ht+R.nx*jt,xe=Nt+R.nz*jt,ge=ot-.35;st=Mt(ee,xe,R.yaw,gt-.05+wt,.24,ge),st!==null&&(st=Math.max(st,Ut,it)),st!==null&&(st=b(ee,xe,R.yaw,gt,.22,st,ge)),st!==null&&ge-st>=1.2?d(F,ee,st+(ge-st)/2,xe,R.yaw,J,ge-st,.44):st=null}}return Wt(O,_t,R.yaw,R.ax,R.az,J,ot+.45),$t.push({x:O,z:_t,nx:R.nx,nz:R.nz,hw:gt}),st}function vt(R,U,q,ft,ot,at,wt,Ut){for(let it=at;it-ot>=.2;it-=Math.max(.3,(at-ot)*.25)){let Q=(ot+it)/2,Ct=(it-ot)/2,ht=wt-Ut,Nt=T(R,U-R.nx*Q,q-R.nz*Q,ft,(J,O,_t)=>g(J,O,R.yaw,_t/2-.06,Math.max(.05,Ct-.12),ht+.05,wt+.25));if(Nt)return b(Nt.x,Nt.z,R.yaw,Nt.w/2,Ct,ht,wt,0)!==ht?!1:(d(H,Nt.x,wt-Ut/2,Nt.z,R.yaw,Nt.w,Ut,Ct*2),!0)}return!1}function mt(R,U,q,ft,ot){let at=1/0,wt=0,Ut=9,it=Math.hypot(ft/2,Ut/2),Q=U-R.nx*Ut/2,Ct=q-R.nz*Ut/2;for(let ht=Math.floor((Q-it)/2);ht<=Math.floor((Q+it)/2);ht++)for(let Nt=Math.floor((Ct-it)/2);Nt<=Math.floor((Ct+it)/2);Nt++){let J=l.get(a(ht,Nt));if(J)for(let O=0;O<J.length;O++){let _t=J[O];if(_t.y<ot-.6||_t.y>ot+7)continue;let gt=_t.x-U,st=_t.z-q,Ot=-(gt*R.nx+st*R.nz);Ot>.7&&Ot<at&&Math.abs(gt*R.ax+st*R.az)<ft/2&&(at=Ot,wt=_t.y)}}return at<Ut?{g:at,y:wt}:null}function Dt(R,U,q,ft,ot,at=0){let wt=Math.max(0,ot+1.4-(Zt?4.5:6)),Ut=.8,it=mt(R,U,q,ft,ot),Q=it&&it.y>ot-.1?Math.max(ot+.15,it.y+.44):1/0,Ct=(Nt,J,O)=>{for(let _t of[1.4,.9,.45,.15]){let gt=Math.min(ot+_t,Q),st=wt;for(;st<gt-.6&&!(g(Nt,J,R.yaw,O/2-.04,.25,st+.08,gt+.2)&&(!at||g(Nt,J,R.yaw,O/2+at,.25,st+.08,ot-1)));)st+=.5;if(!(st>=gt-.6)&&(st=b(Nt,J,R.yaw,O/2,.23,st,gt,.6),st!==null))return d(G,Nt,(gt+st)/2,J,R.yaw,O,gt-st,.46),!0}return!1},ht=!!T(R,U-R.nx*Ut,q-R.nz*Ut,ft,Ct);return it?it.g>1.1&&vt(R,U,q,ft,.55,it.g-.38,ot+.05,.8):ot<h-1&&!vt(R,U,q,ft,.55,3.3,ot+.05,ot+.05)&&vt(R,U,q,ft,.55,3.3,ot+.05,.8),ht}let Ft=(R,U,q,ft)=>{let ot=Math.max(1,Math.round((q-U)/7.5)),at=(q-U)/ot;for(let wt=0;wt<ot;wt++){let[Ut,it]=r.at(R,U+(wt+.5)*at);ft(Ut,it,at,wt,ot)}return ot},yt=(R,U)=>R.open[U],Pt=(R,U)=>U>0&&Math.abs((R[U].px-R[U-1].px)*R[U].nx+(R[U].pz-R[U-1].pz)*R[U].nz)<=1.35;function Kt(R){let U=R[0],q=R[R.length-1],ft=J=>R[J-1].v-R[J].v,ot=(J,O)=>O?J.hi-.35:J.lo+.35,at=(J,O,_t)=>_t?J-O:O-J,wt=[U.t0,U.t1],Ut=[0,0];for(let J of[0,1]){let O=!1;for(let _t=1;_t<=Math.min(3,R.length-1);_t++){O=O||ft(_t)>1.35;let gt=J?R[_t].t1:R[_t].t0;if(!O||U.link[J]||at(gt,wt[J],J)<2.5)continue;let st=Math.min(gt,wt[J]),Ot=Math.max(gt,wt[J]),Jt=U.v-R[_t].v,oe=!0;Ft(U,st,Ot,(le,jt,ee)=>{let xe=Jt/2-.1;oe=oe&&g(le-U.nx*xe,jt-U.nz*xe,U.yaw,ee/2-.3,Jt/2-.3,U.y-1.5,U.y+.4)}),oe&&(Ft(U,st,Ot,(le,jt,ee)=>vt(U,le,jt,ee+.04,-.4,Jt-.35,U.y+.01,U.grounded?U.y:1.6)),wt[J]=gt,Ut[J]=_t);break}}if(Vt)for(let J of[0,1]){let O=J?U.t1:U.t0,_t=J?-.25:.25,gt=jt=>{let[ee,xe]=r.at(U,jt,.5);return Math.abs(ee)+Math.abs(xe)>Vt+.1};if(Ut[J]){for(;at(wt[J],O,J)>.3&&gt(wt[J]-_t);)wt[J]+=_t;continue}let st=O;for(;Math.abs(st-O)<1.6&&!gt(st);)st-=_t;if(st===O||!gt(st))continue;let Ot=Math.min(st,O)+(J?.44:-.21),Jt=Math.max(st,O)+(J?.21:-.44),[oe,le]=r.at(U,(Ot+Jt)/2);Jt-Ot>.3&&vt(U,oe,le,Jt-Ot,-.4,3,U.y-.02,.8),wt[J]=st}let it=wt[0]-.21,Q=wt[1]+.21,Ct=[],ht=Ft(U,it,Q,(J,O,_t)=>Ct.push(V(U,J,O,_t,U.y,U.grounded))),Nt=Ct.filter(J=>J!==null);U.part.wallBot=U.y<4||!Nt.length?null:Math.max(...Nt);for(let J=0;J<=ht;J++){if(J===ht&&U.link[1]&&U.link[1].dist<4)continue;let O=[Ct[J-1],Ct[J]].filter(Jt=>Jt!=null);if(!O.length)continue;let[_t,gt]=r.at(U,it+(Q-it)*J/ht,U.grounded?.32:.22),st=U.y-.35,Ot=b(_t,gt,U.yaw,.26,.25,Math.max(...O),st);Ot!==null&&st-Ot>=1.2&&g(_t,gt,U.yaw,.28,.28,Ot+.08,st)&&d(K,_t,Ot+(st-Ot)/2,gt,U.yaw,.52,st-Ot,.5)}for(let J=1;J<R.length;J++){let O=R[J],_t=R[J-1],gt=ft(J);if(gt>1.35){let st=Math.min(_t.lo,O.lo),Ot=Math.max(_t.hi,O.hi);Ft(_t,st,Ot,(Jt,oe,le)=>vt(_t,Jt,oe,le+.04,.5,gt-.33,_t.y+.01,_t.grounded?_t.y:1.6)),Ft(O,O.t0-.21,O.t1+.21,(Jt,oe,le)=>{let jt=T(O,Jt,oe,le,(Me,Ye,je)=>g(Me+O.nx*.5,Ye+O.nz*.5,O.yaw,je/2-.04,.14,O.y-.65,O.y+.95));if(!jt)return;let ee=jt.x+O.nx*.5,xe=jt.z+O.nz*.5,ge=Math.min(O.y-.36,_t.y);d(y,ee,(O.y+.46+ge)/2,xe,O.yaw,jt.w,O.y+.46-ge,.22),Wt(ee,xe,O.yaw,O.ax,O.az,jt.w,O.y+.45)})}for(let st of[0,1]){let Ot=st?O.t1:O.t0,Jt=ot(_t,st),oe=at(Ot,Jt,st),le=st?1:-1;if(oe<=.35||_t.link[st]||gt>1.35)continue;if(oe<=1.3&&yt(O,st)&&yt(_t,st)){let[ge,Me]=r.at(_t,Jt+le*.42,.42),[Ye,je]=r.at(O,Ot+le*.42,.42),Te=Math.hypot(Ye-ge,je-Me),An=le*(Me-je)/Te,qn=le*(Ye-ge)/Te,A=Math.atan2(An,qn),j=(ge+Ye)/2,Tt=(Me+je)/2,dt=O.y+.45,xt=Mt(j,Tt,A,Te/2-.1,.1,dt),ie=xt===null?O.y-.65:Math.max(xt,_t.bottom);if(g(j,Tt,A,Te/2-.12,.08,ie+.08,dt+.5)){d(v,j,(dt+ie)/2,Tt,A,Te+.12,dt-ie,.2),Wt(j,Tt,A,Math.cos(A),-Math.sin(A),Te,dt);let[pe,se]=[j-An*.28,Tt-qn*.28],ae=Math.max(.4,_t.y-ie);g(pe,se,A,Te/2-.25,.05,_t.y-ae,_t.y)&&d(H,pe,_t.y-.01-ae/2,se,A,Te,ae,.44)}continue}let jt=st?Jt+.21:Ot-.21,ee=st?Ot+.21:Jt-.21;if(ee-jt<.4)continue;Ft(O,jt,ee,(ge,Me,Ye)=>V(O,ge,Me,Ye,O.y,O.grounded));let xe=J-1;for(;xe>=0&&at(Ot,ot(R[xe],st),st)>.6;)xe--;if(!(xe<0&&!Ut[st])&&xe>=0){let ge=R[xe],Me=ge.v-O.v;Me>1.35&&Ft(ge,jt,ee,(Ye,je,Te)=>vt(ge,Ye,je,Te,.5,Me-.33,ge.y+.01,ge.grounded?ge.y:1.6))}}}for(let J of[0,1]){let O=J?1:-1,_t=null;for(let gt=0;gt<R.length;gt++){let st=R[gt];if(!yt(st,J)){_t=null;continue}let Ot=gt+1<R.length&&ft(gt+1)<=1.35?Math.max(.48,ft(gt+1)-.42):.56,Jt=J?st.hi+.09:st.lo-.09,oe=(.46-Ot)/2,le=(.46+Ot)/2,[jt,ee]=r.at(st,Jt,oe),xe=Mt(jt,ee,st.yaw,.17,le-.02,st.y+.2),ge=xe===null?st.y-1:Math.max(xe,st.bottom),Me=Te=>b(jt,ee,st.yaw,.17,le,ge,st.y+Te,0)===ge,Ye=Me(.25)?.25:Me(.01)?.01:-9,je=st.y+Ye-ge;if(je<.3||!g(jt,ee,st.yaw,.17,le-.02,ge+.08,st.y+.45)){_t=null;continue}if(d(P,jt,ge+je/2,ee,st.yaw,.34,je,le*2),_t&&Math.abs(_t.t-Jt)<.3&&_t.i===gt-1&&ft(gt)<=1.35){let Te=ft(gt),An=st.y-_t.r.y,[qn,A]=r.at(st,Jt,Te/2);if(g(qn,A,st.yaw,.03,Te/2,st.y-An+.7,st.y+.95)&&(d(E,qn,st.y-An/2+.88,A,st.yaw,.045,.045,Math.hypot(Te,An)+.05,Math.atan2(An,Te)),gt%2===0)){let[j,Tt]=r.at(st,Jt);d(I,j,st.y+.56,Tt,st.yaw,.04,.64,.04)}}_t={t:Jt,i:gt,r:st}}for(let gt=1;gt<R.length;gt++){let st=R[gt-1];if(at(ot(st,J),ot(R[gt],J),J)<2||st.link[J])continue;let Jt=ot(st,J),oe=ot(R[gt],J);Ft(st,Math.min(Jt,oe)+(J?.4:-.35),Math.max(Jt,oe)+(J?.35:-.4),(le,jt,ee)=>Dt(st,le,jt,ee,st.y))}}Ft(q,q.lo-.15,q.hi+.15,(J,O,_t)=>Dt(q,J,O,_t,q.y))}for(let R=0;R<M.length;R++){let U=M[R],{rows:q,partT0:ft,partT1:ot,partMid:at,partW:wt}=U,Ut=q[0],it=q[q.length-1],Q=wt+.42,Ct=Ht?null:r.parts[R].rows;if(!Ht)r.parts[R].inside||Kt(Ct);else for(let J=0;J<q.length-1;J++){let O=q[J],_t=q[J+1],gt=-((_t.px-O.px)*O.nx+(_t.pz-O.pz)*O.nz);if(gt<=1.35)continue;let st=zt(O,at,at),Ot=zt(_t,at,at),Jt=gt-.65;if(Jt>.3){let jt=Math.max(1,Math.round((wt+.6)/7.5)),ee=(wt+.6)/jt,xe=(st.x+Ot.x)/2,ge=(st.z+Ot.z)/2;for(let Me=0;Me<jt;Me++){let Ye=-(wt+.6)/2+(Me+.5)*ee,je=xe+O.ax*Ye,Te=ge+O.az*Ye;if(g(je,Te,O.yaw,ee/2-.04,Jt/2,O.y-1.55,O.y+.3)&&d(H,je,O.y+.02-.8,Te,O.yaw,ee,1.6,Jt),J<=2){let An=-((O.px-Ut.px)*O.nx+(O.pz-Ut.pz)*O.nz)+.8;if(An>.7){let qn=zt(Ut,at,Ut.t0-.21+(Me+.5)*ee),A=qn.x-Ut.nx*(An/2-.35),j=qn.z-Ut.nz*(An/2-.35);g(A,j,Ut.yaw,ee/2-.08,An/2,Ut.y-1.55,Ut.y+.4)&&d(H,A,Ut.y+.02-.8,j,Ut.yaw,ee,1.6,An)}}}}let oe=Math.max(1,Math.round((_t.width+.42)/7.5)),le=(_t.width+.42)/oe;for(let jt=0;jt<oe;jt++){let ee=-(_t.width+.42)/2+(jt+.5)*le,xe=_t.px+_t.ax*ee+_t.nx*.5,ge=_t.pz+_t.az*ee+_t.nz*.5;g(xe,ge,_t.yaw,le/2-.04,.14,_t.y-.65,_t.y+.5)&&d(y,xe,_t.y+.05,ge,_t.yaw,le,.82,.22),Wt(xe,ge,_t.yaw,_t.ax,_t.az,le,_t.y+.45)}}let ht=[],Nt=[];for(let J=0;J<q.length;J++){let O=q[J],_t=J>0?Math.max(.28,Math.min(.65,O.y-q[J-1].y)):.42,gt=[];for(let le=0;le<O.ts.length-1;le++){let jt=O.ts[le+1]-O.ts[le],ee=(O.ts[le]+O.ts[le+1])/2;if(jt>1.15&&jt<3.2){let xe=Math.min(.88,jt-.54),ge=O.px+O.ax*(ee-O.mid),Me=O.pz+O.az*(ee-O.mid);te(ge,O.y,Me,O,xe,_t,J%2===0,Pt(q,J))}else jt>=2.4&&jt<=12&&gt.push({ri:J,tMid:ee,gap:jt,y:O.y,r:O})}for(let le of gt){let jt=null;for(let ee of Nt)if(Math.abs(le.tMid-ee.tMid)<1.2&&Math.abs(le.gap-ee.gap)<1.8){jt=ee;break}if(jt)jt.rows.push(le),jt.tMid=(jt.tMid*(jt.rows.length-1)+le.tMid)/jt.rows.length;else{let ee={tMid:le.tMid,gap:le.gap,rows:[le]};ht.push(ee),gt._groups=gt._groups||[]}le._group=jt||ht[ht.length-1]}Nt=gt.map(le=>le._group);let{eX:st,eZ:Ot,gap:Jt}=S(O),oe=!Ht&&yt(Ct[J],1)?0:Math.min(.76,Jt-.08);if(oe>=.34){let le=st+O.ax*(Jt/2),jt=Ot+O.az*(Jt/2),ee=Pt(q,J)&&(Ht||!Ct[J].link[1]||!!Ct[J].link[1].prev);if(te(le,O.y,jt,O,oe,_t,J%2===0,ee)&&B&&O.y>=26&&oe>=.5&&(J%2===0&&g(le,jt,O.yaw,.05,.05,O.y,O.y+.92)&&d(I,le,O.y+.45,jt,O.yaw,.036,.9,.036),J>0)){let ge=q[J-1],Me=Math.max(.7,Math.hypot((O.px-ge.px)*O.nx+(O.pz-ge.pz)*O.nz,.01)),Ye=Math.hypot(Me,_t),je=Math.atan2(_t,Me),Te=le+O.nx*(Me/2),An=jt+O.nz*(Me/2);g(Te,An,O.yaw,.05,Me/2-.05,O.y-_t+.78,O.y+.95)&&d(E,Te,O.y-_t/2+.88,An,O.yaw,.042,.042,Ye+.06,je)}}}for(let J of ht){if(J.rows.length<2)continue;let O=J.rows[0],_t=J.rows[J.rows.length-1],gt=O.r,st=_t.r,Ot=gt.px+gt.ax*(J.tMid-gt.mid),Jt=gt.pz+gt.az*(J.tMid-gt.mid),oe=st.px+st.ax*(J.tMid-st.mid),le=st.pz+st.az*(J.tMid-st.mid);if(J.gap<=5.8){let jt=Math.min(J.gap-.85,2.8);if(jt>=1.2){let ee=oe-st.nx*.25,xe=le-st.nz*.25;g(ee,xe,st.yaw,jt/2+.25,.7,st.y-.1,st.y+2.5)&&(d(nt,ee,st.y+1,xe,st.yaw,jt,2,1),d(y,ee,st.y+2.15,xe,st.yaw,jt+.5,.28,1.15),d(N,ee+st.nx*.62,st.y+2.15,xe+st.nz*.62,st.yaw,.52,.15,.06));for(let ge of[-1,1])for(let Me of J.rows){let Ye=Me.r.px+Me.r.ax*(J.tMid+ge*(jt/2+.15)-Me.r.mid),je=Me.r.pz+Me.r.az*(J.tMid+ge*(jt/2+.15)-Me.r.mid);g(Ye,je,Me.r.yaw,.08,.42,Me.y,Me.y+.95)&&d(I,Ye,Me.y+.42,je,Me.r.yaw,.04,.84,.04)}}}else{let jt=Math.min(J.gap-1,8.2),ee=(Ot+oe)/2,xe=(Jt+le)/2,ge=Math.max(1.8,Math.hypot(oe-Ot,le-Jt)+.5),Me=Math.max(2.2,st.y-gt.y+2);for(;jt>=3&&b(ee,xe,st.yaw,jt/2+.15,ge/2+.125,gt.y,gt.y+Me+.28)!==gt.y;)jt-=.5;jt>=3&&g(ee,xe,st.yaw,jt/2,ge/2,gt.y-.1,gt.y+Me+.4)&&(d(F,ee,gt.y+Me/2,xe,st.yaw,jt,Me,ge),d(y,ee,gt.y+Me+.14,xe,st.yaw,jt+.3,.28,ge+.25),d(Xt,ee+st.nx*(ge/2+.02),gt.y+Me*.58,xe+st.nz*(ge/2+.02),st.yaw,jt*.72,.22,.05))}}if(Ut.y>5&&Ut.width>9){let J=it.px-it.nx*1.35,O=it.pz-it.nz*1.35;g(J,O,it.yaw,1.5,.75,it.y-.2,it.y+2.6)&&(d(nt,J,it.y+1.05,O,it.yaw,2.4,2.1,1.1),d(k,J,it.y+2.22,O,it.yaw,2.9,.32,1.3),d(N,it.px-it.nx*.66,it.y+2.22,it.pz-it.nz*.66,it.yaw,.52,.14,.06))}if(Zt&&it.y>=ne&&be(U)){let J=zt(it,at,at),[O,_t]=Bt.plan&&Bt.plan.center||[0,0],gt=fe.openDeg||0,st=Math.abs(Math.atan2(J.x-O,-(J.z-_t)))*180/Math.PI;if(gt>0&&st<gt)continue;let{depth:Ot,outerY:Jt,innerY:oe}=fe,le=Math.atan2(Jt-oe,Ot),jt=Math.hypot(Ot,Jt-oe),ee=(Jt+oe)/2,xe=Ot/2-we,ge=Ot-we;if(Q>15||_e%2===0){let Ye=it.px-it.nx*we,je=it.pz-it.nz*we;g(Ye,je,it.yaw,.7,.8,0,Jt)&&(d(St,Ye,Jt/2,je,it.yaw,1.15,Jt,1.35),d(ut,it.px+it.nx*xe,ee+.35,it.pz+it.nz*xe,it.yaw,.55,.75,jt,le))}let Me=Q+2.6;d(et,J.x+it.nx*xe,ee,J.z+it.nz*xe,it.yaw,Me,1,jt,le),d(tt,J.x+it.nx*ge,oe-.35,J.z+it.nz*ge,it.yaw,Me,.9,.45),_e++}}let Y=R=>R.i>0?0:R.part.wallBot;if(!Ht)for(let R of r.links)R.dist<.76||(R.prev||V(R,R.x,R.z,R.dist-.36,R.y,R.grounded,1.5,Y(R.a),Y(R.b)),R.next||Dt(R,R.x,R.z,R.dist-.5,R.y,1.5));if(!Zt&&isFinite(f)&&f>=3&&f<=7){let R=wb(i),U=t&&t.stage,q=U&&n?n(U.setback)-.6:1e9,ft=U&&n?n(U.setback+U.d)+.6:-1e9,ot=U?U.w/2+.6:0,at=(wt,Ut,it,Q)=>{for(let Ct=0;Ct<$t.length;Ct++){let ht=$t[Ct];if(ht.nx*it+ht.nz*Q<.7)continue;let Nt=wt-ht.x,J=Ut-ht.z,O=Math.abs(Nt*ht.nx+J*ht.nz),_t=Math.abs(Nt*-ht.nz+J*ht.nx);if(O<1.25&&_t<ht.hw+.3)return!0}return!1};for(let wt=0;wt<R.length;wt++){let Ut=R[wt],it=R[(wt+1)%R.length],Q=it[0]-Ut[0],Ct=it[1]-Ut[1],ht=Math.hypot(Q,Ct);if(ht<.5)continue;let Nt=Q/ht,O=-(Ct/ht),_t=Nt,gt=(Ut[0]+it[0])/2,st=(Ut[1]+it[1])/2;O*-gt+_t*-st<0&&(O=-O,_t=-_t);let Ot=Math.atan2(O,_t),Jt=Math.max(1,Math.round(ht/5)),oe=ht/Jt;for(let le=0;le<Jt;le++){let jt=(le+.5)/Jt,ee=Ut[0]+Q*jt-O*.32,xe=Ut[1]+Ct*jt-_t*.32;if(Math.abs(ee)<ot&&xe>q&&xe<ft||at(ee,xe,O,_t)||!g(ee,xe,Ot,oe/2-.04,.24,.1,f+1))continue;let ge=f+.44;if(d(v,ee,ge/2,xe,Ot,oe+.25,ge,.28),d(y,ee,f+.29,xe,Ot,oe+.25,.32,.34),Wt(ee,xe,Ot,Math.cos(Ot),-Math.sin(Ot),oe+.2,f+.45),Math.abs(O)>.3&&Math.abs(_t)>.3){let Ye=ee-O*1.4,je=xe-_t*1.4;g(Ye,je,Ot,oe/2,1.1,f-.6,f+.4)&&d(H,Ye,f-.35,je,Ot,oe+1.2,.8,2.4)}}}}if(Vt){let R=kt,U=Bt.walls,q=3,ft=R.chamfer||0,ot=Math.floor((U.x-R.w/2+ft)/q),at=Math.floor((U.z-R.d/2+ft)/q),wt=f-.02;for(let Ut of[-1,1])for(let it of[-1,1])for(let Q=0;Q<ot;Q++)for(let Ct=0;Ct<at;Ct++){let ht=U.x-(Q+.5)*q,Nt=U.z-(Ct+.5)*q;ht-q/2+Nt-q/2<Vt+.6||g(Ut*ht,it*Nt,0,q/2-.02,q/2-.02,wt-.7,wt+.2)&&d(H,Ut*ht,wt-.4,it*Nt,0,q,.8,q)}}let Rt=!1;if(s>1.2&&h>12&&m){let R=[..._].sort((st,Ot)=>st-Ot),U=[...x].sort((st,Ot)=>st-Ot),q=[],ft=[];for(let st=1;st<R.length;st++)R[st]-R[st-1]>=1.4&&q.push((R[st]+R[st-1])/2);for(let st=1;st<U.length;st++)U[st]-U[st-1]>=2.2&&ft.push((U[st]+U[st-1])/2);let ot=(st,Ot)=>st.length?st.reduce((Jt,oe)=>Math.abs(Jt-Ot)<Math.abs(oe-Ot)?Jt:oe):Ot,at=(i.floor&&i.floor.d||160)/2,wt=ot(q,-20),Ut=ot(q,20),it=ot(ft,u+(p-u)*.48),Q=Math.min(p+3,at-3.5),Ct=[[wt,it],[Ut,it],[wt,Q],[Ut,Q]];for(let[st,Ot]of Ct)if(g(st,Ot,0,.55,.55,-.5,5)){for(let Jt of[-.36,.36])for(let oe of[-.36,.36])d(rt,st+Jt,7.25,Ot+oe,0,.12,14.5,.12);for(let Jt of[4.5,9,13.8])d(rt,st,Jt,Ot,0,.92,.11,.92);for(let Jt=0;Jt<6;Jt++)d(Lt,st,11.2+Jt*.46,Ot+.46,0,1,.38,.62,.18+Jt*.03);d($,st,14.75,Ot,0,.18,.18,.18)}let ht=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Nt=ht?ht.at[0]:0,J=ht?n(ht.at[1]):Math.min(p+4.5,at-3.5),O=ht?ht.w-.6:9,_t=ht?ht.d-.4:5,gt=ht&&ht.h||3;g(Nt,J,0,O/2+.2,_t/2+.2,-.5,gt+1)&&(Rt=!!ht,d(It,Nt,gt/2,J,0,O,gt,_t),d(It,Nt,gt+.15,J,0,O+.6,.24,_t+.4),d(Xt,Nt,Math.min(1.35,gt*.55),J-(ht?_t/2-.1:1.6),0,Math.min(5.5,O*.72),.18,.35))}let X=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(X&&n&&!Rt){let[R,U]=[X.at[0],n(X.at[1])],{w:q,d:ft}=X;if(g(R,U,0,q/2,ft/2,-.5,1.4)){d(It,R,.08,U,0,q,.16,ft),d(It,R,.56,U-ft/2+.45,0,q*.86,.8,.7);for(let ot of[-1,1])d(It,R+ot*q*.36,.7,U+ft/2-.35,0,q*.2,1.08,.55);for(let ot of[-.28,0,.28])d(It,R+ot*q,1.12,U-ft/2+.4,0,.72,.34,.05),d(Xt,R+ot*q,1.12,U-ft/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let R=t.stage,U=Array.isArray(t.screens)?t.screens:[],q=16;for(let Ct of U)Math.abs(Ct.at[0])-Ct.w/2<R.w/2+2&&(q=Math.max(q,Ct.at[1]+Ct.h/2+1));Zt||(q=Math.min(q,Gt(0,n(R.setback+R.d))-2.2));let ft=n(R.setback+3),ot=n(R.setback+R.d-1.5),at=(ft+ot)/2,wt=Math.max(2,Math.abs(ot-ft));d(bt,0,q+.3,ot,0,R.w+2,.45,.45);for(let Ct of[-1,1]){let ht=Ct*(R.w*.38);if(d(bt,ht,q+.3,at,0,.42,.42,wt),!Zt){let Nt=Math.max(.5,Gt(ht,ot)-(q+.5));d(bt,ht,q+.5+Nt/2,ot,0,.09,Nt,.09)}}let Ut=Math.min(R.w*.44,(i.floor&&i.floor.w||54)*.36),it=ot-.3,Q=Math.min(q-.5,14.5*Math.max(1,s*.85));for(let Ct of[-1,1]){let ht=Ct*Ut;if(!g(ht,it,0,.85,.85,Q-5.2,Q+1))continue;d(bt,ht,Q,it,0,1.35,.22,.95);let Nt=Math.max(.3,q-Q);d(bt,ht,Q+Nt/2,it,0,.1,Nt,.1);for(let J=0;J<8;J++)d(Lt,ht,Q-.45-J*.42,it+Math.pow(J,1.4)*.03,0,1.25,.34,.72,.08+J*.055)}}return{parapets:v,fascia:y,glassPanels:D,rails:E,posts:I,underWalls:F,pilasters:K,sideCaps:P,concourses:H,rearWalls:G,stairs:Z,strips:pt,vomTunnels:nt,vomHeaders:k,vomSigns:N,cols:St,trusses:ut,canopies:et,canopyLips:tt,darkMetal:rt,spkBoxes:Lt,beacons:$,fohParts:It,fohGlow:Xt,stageRig:bt}}var bh=4;function s0({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=Eb({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new ke(1,1,1),h=new Le(1,1,2,2);h.rotateX(Math.PI/2);{let w=h.attributes.position,d=new Float32Array(w.count*3);for(let v=0;v<w.count;v++){let y=w.getZ(v)+.5,D=Math.abs(w.getX(v))>.25?.9:1,E=(.68+.42*y)*D;d[v*3]=d[v*3+1]=d[v*3+2]=E}h.setAttribute("color",new In(d,3))}let f=new ke(1,1,1),u=f.attributes.position,p=new Float32Array(u.count*3);for(let w=0;w<u.count;w++){let d=u.getY(w)>0?1.12:.42;p[w*3]=p[w*3+1]=p[w*3+2]=d}f.setAttribute("color",new In(p,3));let m=new fn({vertexColors:!0}),_=[Rf(f,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),Rf(f,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],bh),Rf(c,new Xe({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Ba(c,new Xe({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,bh),Ba(c,new Xe({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let w of _)w&&i.add(w);let x=new Xe({color:"#247a58",toneMapped:!1}),g=Ba(c,x,l.vomSigns);g&&i.add(g);let b=new Xe({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),S=Ba(c,b,l.strips,bh);S&&i.add(S),o||(o=new vn,i.add(o));let M=[[c,new fn({color:"#5a606c"}),l.trusses],[h,new fn({color:"#505766",vertexColors:!0,side:Fn}),l.canopies],[c,new fn({color:"#3a3f4a"}),l.canopyLips]];for(let[w,d,v]of M){let y=Ba(w,d,v,bh);y&&o.add(y)}return t.id==="taipei-dome"&&t.frames&&n0({scene:i,venue:t}),{ceilingGroup:o,stripsMat:S?b:null,exitMat:g?x:null}}var If=1024,Lf=1024,Cb={half:84.39/2,r:36.5,lane:1.22},Rb={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},Pb={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},Ib={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},Lb={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},za=27.43,Pf=1.4;function r0({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new Xr;l.forEach(([S,M],w)=>w?c.lineTo(S,-M):c.moveTo(S,-M));let h=new ca(c),f=h.attributes.position,u=h.attributes.uv,p=-r,m=r,_=-o,x=o;for(let S=0;S<f.count;S++)p=Math.min(p,f.getX(S)),m=Math.max(m,f.getX(S)),_=Math.min(_,f.getY(S)),x=Math.max(x,f.getY(S));for(let S=0;S<f.count;S++)u.setXY(S,(f.getX(S)-p)/(m-p),(f.getY(S)-_)/(x-_));let g=new Un({color:"#c4c8d0",map:Db({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:p,x1:m,y0:_,y1:x}),roughness:.88,metalness:.04}),b=new ce(h,g);return b.rotation.x=-Math.PI/2,b.raycast=()=>{},{mesh:b}}function Db({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=If,c.height=Lf;let h=c.getContext("2d"),f=If/(o-r),u=Lf/(l-a),p=P=>(P-r)*f,m=P=>(P+l)*u,_=-a,x=(P,H,G,Z,pt)=>{h.fillStyle=P,h.fillRect(p(H),m(G),(Z-H)*f,(pt-G)*u)},g=(P,H,G,Z,pt)=>{let nt=Math.max(1,Math.round(pt*f));h.fillStyle=P,h.fillRect(Math.round(p(H)-nt/2),m(G),nt,(Z-G)*u)},b=(P,H,G,Z,pt)=>{let nt=Math.max(1,Math.round(pt*u));h.fillStyle=P,h.fillRect(p(G),Math.round(m(H)-nt/2),(Z-G)*f,nt)},S=P=>{h.save(),h.setTransform(f,0,0,u,p(0),m(0)),P(),h.restore()},M=(P,H)=>S(()=>{h.beginPath(),s.forEach(([G,Z],pt)=>pt?h.lineTo(G,Z):h.moveTo(G,Z)),h.closePath(),h.lineJoin="round",h.strokeStyle=P,h.lineWidth=H*2,h.stroke()}),w={g:h,x0:r,x1:o,zMin:-l,zMax:_,rect:x,vLine:g,hLine:b,inMetres:S,strokePoly:M},d=i.floor.d/2,v=e&&e.stage,y=v&&n?n(v.setback+v.d):-d,D=v?v.w:24,E=(t||[]).filter(P=>P.kind==="floor"),I=null;if(E.length){I={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let P of E)I.x0=Math.min(I.x0,P.x),I.x1=Math.max(I.x1,P.x),I.z0=Math.min(I.z0,P.z),I.z1=Math.max(I.z1,P.z)}let F=Nb(i);if(F==="hall"?Ob(w):(F==="track"?Bb(w,{...Pb,...Rb[i.id]}):kb(w,Ib[i.id]??d*.78,Lb[i.id]),I&&o0(w,"#3e414a",I.x0-Pf,y,I.x1+Pf,Math.min(_,I.z1+Pf),!0)),Fb(h),I){let P=Math.max(y+1.2,I.z0-.5);x("#262932",-D/2,y,D/2,P),b("#5a606e",P,-D/2,D/2,.12);let{x:H,w:G}=Ub(E),Z=y+1,pt=Math.min(_,I.z1+3);x("#282b33",H-G/2,Z,H+G/2,pt);for(let nt of[-1,1])g("#6e6a56",H+nt*(G/2-.06),Z,pt,.1)}let K=new hn(c);return K.colorSpace=Ke,K.anisotropy=4,K}function Nb(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function Ub(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function Df(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function Fb(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(Df(t,1)*If),Math.floor(Df(t,2)*Lf),1+(t%3===0),1)}function o0({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let h="rgba(12,14,20,.34)",f="rgba(12,14,20,.55)";i(n,s,r,o,a);let u=Math.ceil((o-s)/2),p=Math.ceil((a-r)/2);for(let m=0;m<u;m++)for(let _=0;_<p;_++){let x=Df(m+1,_+1)-.5,g=s+m*2,b=r+_*2;i(x>0?`rgba(255,255,255,${(x*.07).toFixed(3)})`:`rgba(0,0,0,${(-x*.2).toFixed(3)})`,g,b,Math.min(o,g+2),Math.min(a,b+2))}for(let m=1;m<u;m++)t(m%4?h:f,s+m*2,r,a,.05);for(let m=1;m<p;m++)e(m%4?h:f,r+m*2,s,o,.05);if(l){for(let m of[s,o])t("#2c2f37",m,r,a,.3);e("#2c2f37",a,s,o,.3)}}function Ob(i){o0(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function Bb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:h,outer:f,turf:u}){let{half:p,r:m,lane:_}=Cb,x=g=>{i.beginPath(),i.moveTo(-g,-p),i.arc(0,-p,g,Math.PI,Math.PI*2),i.lineTo(g,p),i.arc(0,p,g,0,Math.PI),i.closePath()};r(f,t,n,e,s),o(()=>{x(m+a*_),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let S=0;S<=a;S++)x(m+S*_),i.stroke();x(m-.3),i.clip();let g=26,b=(p+m)*2/g;for(let S=0;S<g;S++)i.fillStyle=u[S%2?0:1],i.fillRect(-m,-p-m+S*b,m*2,b+.1);l&&(i.beginPath(),i.rect(-m,-p-m,m*2,(p+m)*2),zb(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function zb(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function kb({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let f=6;for(let u=n,p=0;u<s;u+=f,p++)p%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+f));o(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(za*u,l-za*u),i.lineTo(0,l-za*u*2),i.lineTo(-za*u,l-za*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),a("#322f2c",4.7),a(h,4.5)}var Nf=192,co=72,Gb=.69,l0=6.5,a0="system-ui, -apple-system, sans-serif";function Vb(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,h,f){let u=Math.cos(a),p=Math.sin(a),m=Math.hypot(l,c)+.35;for(let _=Math.floor((r-m)/2);_<=Math.floor((r+m)/2);_++)for(let x=Math.floor((o-m)/2);x<=Math.floor((o+m)/2);x++)for(let g of e.get(n(_,x))||[]){if(g.y+2.1<=h||g.y>=f)continue;let b=g.x-r,S=g.z-o;if(Math.abs(b*u-S*p)<l+.23&&Math.abs(b*p+S*u)<c+.22)return!1}return!0}}function Hb(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,h=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*h,a.pz=c+a.az*h}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function Wb({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,f=i.pz+i.az*c+i.nz*.5,u=a/2-.02;if(!(i.y<=l0&&s(h,f,i.yaw,u,.2,.2,i.y-.1))&&!s(h,f,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function Xb({seats:i,behind:t,big:e,openRoof:n}){let s=Hb(i),r=Vb(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:h}=l,{block:f,y:u,yaw:p,width:m}=h;if(t.has(f)||c<4||!(m>=2.2)||!(u>=.45))continue;let _=`${f}|${h.level}`,x=a.get(_);if(x&&x.width>=m)continue;let g=u<=l0,b=u+(g?.29:.12),S=Math.min(Math.max(1.15,m*.16),2.2*o),M=Math.min(g?.3:.62,.44*o);if(!Wb(l,S,r))continue;let w=Gb;for(let{rb:y,t0:D,t1:E}of s){let I=y.nx*h.nx+y.nz*h.nz;if(I<.96)continue;let F=(D+E)/2-y.mid,K=y.px+y.ax*F-y.nx*.675-h.px,P=y.pz+y.az*F-y.nz*.675-h.pz,H=(K*y.nx+P*y.nz)/I+Math.sqrt(Math.max(0,1-I*I))/I*S/2;if(H+.02<=w||H>1.2||Math.abs(K*y.ax+P*y.az)>(E-D+1.02+S)/2)continue;let G=y.y+1.4,Z=n?Math.min(4.5,y.y+1.2):Math.min(6,y.y+2.4);if(G<=b-M/2||G-Z>=b+M/2)continue;let pt=E-D+1.02,nt=Math.max(1,Math.round(pt/7.5)),k=pt/nt;for(let N=0;N<nt;N++){let St=(N+.5)*k-pt/2;if(Math.abs(St+K*y.ax+P*y.az)>=(k+S)/2)continue;let ut=h.px+K+y.ax*St-y.nx*.175,et=h.pz+P+y.az*St-y.nz*.175;if(r(ut,et,y.yaw,k/2-.04,.25,G-Z,G+.2)){w=H+.02;break}}}let d=h.px+h.nx*w,v=h.pz+h.nz*w;r(d,v,p,S/2,.02,b-M/2,b+M/2)&&a.set(_,{block:f,yaw:p,width:m,x:d,y:b,z:v,w:S,h:M})}return[...a.values()]}function Yb(i,t,e,n){let s=document.createElement("canvas");s.width=e*Nf,s.height=n*co;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},h)=>{let f=co*l/c;r.setTransform(Nf/f,0,0,1,h%e*Nf,Math.floor(h/e)*co),r.fillStyle="#171b24",r.fillRect(0,0,f,co),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,f-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,f-5,co-5);let u=String(t&&t[a]||a),p=f-24,m=46;r.font=`700 ${m}px ${a0}`;let _=r.measureText(u).width;_>p&&(m=Math.floor(m*p/_),r.font=`700 ${m}px ${a0}`),r.fillStyle="#eef2f8",r.fillText(u,f/2,co/2+3)});let o=new hn(s);return o.colorSpace=Ke,o.anisotropy=4,o}function c0({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=Xb({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),h=new Float32Array(a*3),f=new Float32Array(a),u=new Float32Array(a*2),p=new Float32Array(a*2);o.forEach((b,S)=>{h.set([b.x,b.y,b.z],S*3),f[S]=b.yaw,u.set([b.w,b.h],S*2),p.set([S%l,Math.floor(S/l)],S*2)});let m=new Le(1,1),_=new Ai;_.index=m.index,_.setAttribute("position",m.getAttribute("position")),_.setAttribute("uv",m.getAttribute("uv")),_.setAttribute("aPos",new $e(h,3)),_.setAttribute("aYaw",new $e(f,1)),_.setAttribute("aSize",new $e(u,2)),_.setAttribute("aCell",new $e(p,2)),_.instanceCount=a;let x=new Ne({uniforms:{uMap:{value:Yb(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Fn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new ce(_,x);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var Uf=()=>{},u0=4,ho=.25,qb=new W(0,1,0),Zb=new W(0,0,1);function f0({scene:i,venue:t,roofY:e=(a,l)=>oo(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(Kb(n,s)),{lightsMat:null};let c=a.walls.x,h=a.walls.z,f=a.plan||{shape:"rect"},u=a.structure||{type:"none"},p=a.finish||{},m={wx:c,wz:h,roof:l,plan:f,struct:u,finish:p,big:n,center:f.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},_=$b(m,o());_.raycast=Uf,i.add(_);let x=[],g=[];u.type==="trusses"?(m.profile==="flat"?sS:iS)(m,x,g):u.type==="trigrid"?rS(m,x,g):u.type==="crossed"?oS(m,x,g):u.type==="rings"?cS(m,x,g):(uo(m,g,12,f.r*.35),uo(m,g,18,f.r*.68));let b=g.length?new Xe({color:"#fff4e0",transparent:!0,opacity:.92}):null,S=[jb(m),h0(nS(),new fn({color:u.color||"#626873"}),x),h0(new un(.5,.5,1,12),b,g)];for(let M of S)M&&(M.raycast=Uf,M.layers.set(u0),r.add(M));return{lightsMat:b}}function Kb(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new gn;s.setAttribute("position",new He(e,3));let r=new sr(s,new Hr({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=Uf,r.layers.set(u0),r}function $b({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:h},f){let u=e.shape==="circle",p=e.r,m;u?m=Math.max(h(o,a),h(o+p,a),h(o,a+p))+1.5:(m=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),f.repeat.set(u?Math.max(12,Math.round(2*Math.PI*p/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let _=new ce(u?new un(p,p,m,64,1,!0):new ke(i*2,m,t*2),new Un({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:f,roughness:.9,metalness:.05,side:Yn}));return _.position.set(u?o:0,m/2-.05,u?a:0),_}var Jb={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function jb({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let _=Jb[s.roof]||"#646874",x=n.type==="rings",g=new fn({color:_,vertexColors:!0,side:x?Je:Fn}),b=Qb(o,e.r+.5,c,x?(S,M,w)=>lS({plan:e,center:o,yAt:c},S,M,w):null);if(s.roof==="membrane"){let{pitch:S,offset:M}=d0(e,n),w=b.attributes.position,d=[];for(let v=0;v<w.count;v++){let y=w.getX(v)-o[0],D=w.getZ(v)-o[1];d.push((y+D)*Math.SQRT1_2/S-M,(D-y)*Math.SQRT1_2/S-M)}b.setAttribute("uv",new He(d,2)),g.map=tS()}return new ce(b,g)}let h=a==="flat",f=h?2:28,u=new Le(i*2,t*2,f,f);if(u.rotateX(Math.PI/2),h){let _=new ce(u,new fn({color:"#42464e",side:Fn}));return _.position.y=r.y0+(n.side==="above"?l:0)+.15,_}let p=u.attributes.position;for(let _=0;_<p.count;_++)p.setY(_,c(p.getX(_),p.getZ(_))+ho);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new ce(u,new fn({color:"#42464e",side:Fn}));let m=eS();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new ce(u,new fn({color:"#c4b4a0",map:m,side:Fn}))}function Qb([i,t],e,n,s){let a=[],l=[],c=[],h=(p,m,_)=>{a.push(p,n(p,m)+ho,m);let x=1.05-.33*(_/10);l.push(x,x,x)};h(i,t,0);for(let p=1;p<=10;p++)for(let m=0;m<48;m++){let _=m/48*Math.PI*2,x=e*p/10;h(i+Math.cos(_)*x,t+Math.sin(_)*x,p)}let f=(p,m)=>p?1+(p-1)*48+m%48:0;for(let p=0;p<10;p++)for(let m=0;m<48;m++){let _=f(p,m),x=f(p+1,m),g=f(p+1,m+1),b=f(p,m+1);c.push(_,x,g),p&&c.push(_,g,b)}s&&s(a,l,c);let u=new gn;return u.setAttribute("position",new He(a,3)),u.setAttribute("color",new He(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function tS(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),h=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,f=Math.round(255*c*h),u=(r*128+o)*4;n.data[u]=f,n.data[u+1]=f,n.data[u+2]=Math.round(f*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new hn(t);return s.wrapS=s.wrapT=bi,s.colorSpace=Ke,s.anisotropy=4,s}function eS(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new hn(i);return s.wrapS=s.wrapT=bi,s.colorSpace=Ke,s.anisotropy=4,s}function nS(){let i=new ke(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function h0(i,t,e){if(!e.length)return null;let n=new yn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function ai(i,t,e,n,s){let r=new W(...t),o=new W(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new Ce().compose(r.add(o).multiplyScalar(.5),new Tn().setFromUnitVectors(Zb,a),new W(n,s,l))))}function Ff(i,t,e,n,s,r){let a=new W((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Ce().compose(new W(e,t(e,n)+s,n),new Tn().setFromUnitVectors(qb,a),new W(r,.08,r)))}function uo({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;Ff(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function iS({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let h=0;h<a;h++){let f=-t+3+(t*2-6)*h/(a-1),u=(p,m)=>{let _=-c+c*2*p/l;return[_,s(_,f)+m,f]};for(let p=0;p<=l&&(ai(r,u(p,-.25),u(p,.9),.2,.2),p!==l);p++)ai(r,u(p,-.25),u(p+1,-.25),.34,.16),ai(r,u(p,.9),u(p+1,.9),.3,.16);if(h%3===1)for(let p=-2;p<=2;p++)Ff(o,s,p/2*i*.74,f,-.32,.9*n)}}function sS({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,h=8,f=i-.5,u=.24,p=e.y0+u/2,m=e.y0+s;for(let _=0;_<c;_++){let x=-t+6+(t*2-12)*_/(c-1),g=(b,S)=>[-f+f*2*b/h,S,x];for(let b=0;b<=h&&(ai(a,g(b,p),g(b,m),.14,.14),b!==h);b++){ai(a,g(b,p),g(b+1,p),u,u),ai(a,g(b,m),g(b+1,m),u,u);let S=b%2===0;ai(a,g(b,S?p:m),g(b+1,S?m:p),.16,.16)}if(_%2===0)for(let b=0;b<6;b++)Ff(l,o,i*(-.85+.34*b),x,-.04,1.1*r)}}function rS({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,h=i.r-.4,f=.2,u=(p,m)=>{let _=m/c*Math.PI*2,x=h*p/l,g=e+Math.cos(_)*x,b=n+Math.sin(_)*x;return[g,s(g,b)-.35,b]};for(let p=1;p<=l;p++)for(let m=0;m<c;m++){if(ai(o,u(p,m),u(p,m+1),f,f),ai(o,u(p-1,m),u(p,m),f,f),p===1)continue;let _=(p+m)%2;ai(o,u(p-1,m+_),u(p,m+1-_),f*.8,f*.8)}uo({center:[e,n],yAt:s,big:r},a,8,h*1.5/l),uo({center:[e,n],yAt:s,big:r},a,24,h*(l-1.5)/l)}function d0(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function oS({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=d0(i,t),h=i.r-.4,f=t.thick,u=Math.SQRT1_2;for(let p=0;p<l;p++){let m=(p-(l-1)/2)*c,_=Math.sqrt(h*h-m*m),x=[-_];for(let g=0;g<l;g++){let b=(g-(l-1)/2)*c;Math.abs(b)<_-.5&&x.push(b)}x.push(_);for(let g of[1,-1]){let b=S=>{let M=e+(g>0?m-S:S-m)*u,w=n+(m+S)*u;return[M,s(M,w)+ho-f/2,w]};for(let S=1;S<x.length;S++)ai(o,b(x[S-1]),b(x[S]),f,f)}}uo({center:[e,n],yAt:(p,m)=>s(p,m)-f,big:r},a,36,i.r*.94)}var aS=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],p0=.21,ka=48;function lS({plan:i,center:[t,e],yAt:n},s,r,o){let a=u=>n(t+u,e),l=(u,p,m,_,x,g)=>{let b=s.length/3;for(let S=0;S<ka;S++){let M=S/ka*Math.PI*2,w=Math.cos(M),d=Math.sin(M);s.push(t+w*u,p,e+d*u,t+w*m,_,e+d*m),r.push(x,x,x,g,g,g)}for(let S=0;S<ka;S++){let M=b+S*2,w=M+1,d=(S+1)%ka,v=b+d*2,y=v+1;o.push(M,w,y,M,y,v)}};for(let[u,p]of aS){let m=u*i.r,_=p*i.r,x=a(_)-.45,g=x+(a(m)-a(_))*.45;l(m,g,_,x,2.9*.82,2.9),l(m,a(m)+ho,m,g,2.9*.3,2.9*.55),l(_,x,_,a(_)+ho,2.9*.6,2.9*.35)}let h=p0*i.r,f=a(h)-.45;l(.02,f+1.1,h*.5,f+.8,2.9*.75,2.9*.85),l(h*.5,f+.8,h,f,2.9*.85,2.9),l(h,f,h,a(h)+ho,2.9*.6,2.9*.35)}function cS({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=ka,l=(h,f,u)=>{let p=f/a*Math.PI*2,m=t+Math.cos(p)*h*i.r,_=e+Math.sin(p)*h*i.r;return[m,n(m,_)+u,_]};for(let[h,f]of[[p0,.24],[.36,.405],[.525,.565]])for(let u=0;u<a;u++)ai(r,l(u%2?h:f,u,-.3),l(u%2?f:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let f=0;f<a;f++){let u=(h+f)%2;ai(r,l(c[h],f,-.45),l(c[h],f+1,-.45),.4,.4),ai(r,l(c[h-1],f+u,-.45),l(c[h],f+1-u,-.45),.36,.36)}uo({center:[t,e],yAt:(h,f)=>n(h,f)-.6,big:s},o,36,i.r*.712)}var m0=.45,hS=.3,uS=6,fS=new Qt("#15171c"),dS=new Qt("#101824"),pS=new Qt("#263850");function mS(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/uS)):1,c=s.w/s.r;for(let h=0;h<l;h++){let f=a*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??hS,single:l===1,yaw:f+Math.PI,x:r+Math.sin(f)*s.r,y:s.y0+s.h/2,z:o+Math.cos(f)*s.r})}}}return n}function gS(i){return new Ce().compose(new W(i.x,i.y,i.z),new Tn().setFromEuler(new Si(0,i.yaw,0)),new W(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,m0))}function g0({venue:i,ceilingGroup:t}){let e=mS(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(u,p,m)=>{u.applyMatrix4(p);let _=u.attributes.position,x=n.length/3;for(let g=0;g<_.count;g++){let b=m(_.getY(g));n.push(_.getX(g),_.getY(g),_.getZ(g)),s.push(b.r,b.g,b.b)}for(let g of u.index.array)r.push(x+g)},a=new W,l=new Qt;for(let u of e){o(new ke(1,1,1),gS(u),()=>fS),a.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(m0/2+.03);let p=new Ce().makeRotationY(u.yaw).setPosition(u.x+a.x,u.y,u.z+a.z);o(new Le(u.w,u.h),p,m=>l.lerpColors(dS,pS,(m-u.y)/u.h+.5))}let c=new gn;c.setAttribute("position",new He(n,3)),c.setAttribute("color",new He(s,3)),c.setIndex(r);let h=new Xe({vertexColors:!0}),f=new ce(c,h);return f.raycast=()=>{},f.layers.set(4),t.add(f),{boardsMat:h}}function xS(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function x0(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,h]]of r){let f=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;o.set(a,e.rules.find(u=>(!u.prefix||a.startsWith(u.prefix))&&(!u.a||f>=u.a[0]&&f<=u.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(xS(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/h)}`)*l.colors.length)]}}var vS=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],yS={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},v0=new Qt("#f59e0b"),Ys=60,Sh=28,_S=new W(46,52,78),MS=new W(0,4,-6),_0=()=>{},Ga=new cn;function ji(i,t,e,n=1,s=1,r=1,o=0,a=0){return Ga.position.set(i,t,e),Ga.rotation.set(a,o,0),Ga.scale.set(n,s,r),Ga.updateMatrix(),Ga.matrix.clone()}function fo(i,t,e,n){if(!n.length)return;let s=new yn(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=_0,i.add(s)}function VA(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:f=!0,canvas:u=null,context:p=null,initialSeat:m=null,initialEye:_=1.55,initialStand:x=!0,initialCompare:g=null,onPick:b,onZoom:S,onContextLost:M=null,onContextRestored:w=null}={}){let d=e.venues&&e.venues[t.id]||{},v=new Set(d.behind||[]),y=a?a.z0:-t.floor.d/2,D=y>-t.floor.d/2+.5,E=C=>y+C,I=((e.venues||{})[t.id]||{}).partition,F=I!=null?E(I):null,K=a?a.z1:t.floor.d/2,P=K-y,H=F!=null||D,G=Math.max(1,t.shell.walls.x/57),Z=!H||G>1,pt=Z?_S.clone().multiplyScalar(G>1?G*1.1:1):new W(t.shell.walls.x*.9,P*.42,K-P*.05),nt=Z?MS.clone().multiplyScalar(G):new W(0,0,y+P*.45),k=o||e.screens||[],N=(C,z=0)=>new W(C[0],C[1]+z,E(C[2])),St={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&p&&(St.canvas=u,St.context=p);let ut=new ch(St);ut.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let et=Math.min(devicePixelRatio||1,h?1.5:2),tt=et;ut.setPixelRatio(tt),ut.outputColorSpace=Ke,ut.toneMapping=ya,ut.toneMappingExposure=1.12,ut.domElement.setAttribute("aria-hidden","true"),ut.domElement.tabIndex=-1,i.prepend(ut.domElement);let rt=new qo,Lt=t.shell.roof.open?"#090f1d":"#15161a";rt.background=new Qt(Lt),rt.fog=new Yo(Lt,90*G,220*G);let $=new Nn(50,1,m?.2:1.5,500*G);$.position.copy(pt),$.lookAt(nt);let It=new fa("#fff3e2","#a89f92",1.6);rt.add(It);let Xt=new Kr("#fff6ea",1.4);Xt.position.set(-30,60,40),rt.add(Xt);let bt=new Kr("#7cc8ff",1.2);bt.position.set(0,20,-40),rt.add(bt);let Bt=t.floor,{mesh:qt}=r0({venue:t,seats:n,prod:e,zStage:E});rt.add(qt);let Gt=t.shell.plan||{},[Zt,ue]=Gt.center||[0,0],ve=Math.max(t.shell.walls.x,(Gt.r||0)+Math.abs(Zt))+4,ne=Math.max(t.shell.walls.z,(Gt.r||0)+Math.abs(ue))+4,_e=new ce(new Le(ve*2,ne*2),new fn({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));_e.rotation.x=-Math.PI/2,_e.position.y=-.02,rt.add(_e);let fe=t.shell.walls.x,we=t.shell.walls.z,be=t.shell.roof,$t=(C,z)=>oo(t,C,z),B=new vn;rt.add(B);let Ht=f0({scene:rt,venue:t,roofY:$t,big:G,mobile:h,ceilingGroup:B,wallPanelTexture:IS}),{boardsMat:Wt}=g0({venue:t,ceilingGroup:B});{let C=new fn({color:"#121829"}),z=new fn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ct=t.shell.dropWalls;if(ct)for(let lt of ct.z){if(F!=null&&lt>=F-.5||D&&lt<=y+.5)continue;let At=$t(0,lt),Et=new ce(new ke(fe*2,At-ct.y,.4),z);Et.position.set(0,(At+ct.y)/2,lt),rt.add(Et)}if(D){let lt=be.open||!!Bt.shape,At=lt?Math.min(e.stage.header?e.stage.header.y:28,$t(0,y)):$t(0,y),Et=new ce(new Le(lt?Math.min(fe*2,e.stage.w):fe*2,At),new fn({color:"#05070c"}));Et.position.set(0,At/2,y),rt.add(Et)}if(F!=null){let lt=$t(0,F),At=new ce(new Le(fe*2,lt),C);At.rotation.y=Math.PI,At.position.set(0,lt/2,F),rt.add(At)}}let te=new cn,zt=t.id==="taipei-dome"&&t.frames?null:yh(n);{let C=zt?zt.treads:jm(n),z=new ke(1,1,1);{let lt=z.attributes.position,At=new Float32Array(lt.count*3);for(let Et=0;Et<lt.count;Et++){let Yt=lt.getY(Et)>0?lt.getZ(Et)>0?1.15:.6:.25;At[Et*3]=At[Et*3+1]=At[Et*3+2]=Yt}z.setAttribute("color",new He(At,3))}let ct=new yn(z,new fn({color:"#6b6e76",vertexColors:!0}),C.length);C.forEach((lt,At)=>{te.position.set(lt.x,lt.y,lt.z),te.rotation.set(0,lt.yaw,0),te.scale.set(lt.w,lt.h,lt.d),te.updateMatrix(),ct.setMatrixAt(At,te.matrix)}),rt.add(ct)}let{stripsMat:Mt,exitMat:kt}=s0({scene:rt,venue:t,prod:e,seats:n,zStage:E,big:G,ceilingGroup:B,bowl:zt}),Vt=ES(),L=new fn({color:"#ffffff",vertexColors:!0}),T=[],V=new Array(n.length),vt=new Array(n.length),mt=new Map,Dt=vt,Ft="level",yt=x0(t,n),Pt=null;{let C=new Map,z=(lt,At)=>{let Et=lt+(At?"|b":""),Yt=C.get(Et);return Yt||(Yt=new Qt(yS[lt]||"#556"),At&&Yt.multiplyScalar(.45),C.set(Et,Yt)),Yt},ct=Array.from({length:9},()=>[]);for(let lt=0;lt<n.length;lt++){let At=n[lt];ct[At.kind==="floor"?0:1+(Math.floor((Math.atan2(At.x,At.z)+Math.PI)/(Math.PI*2)*8)&7)].push(lt)}for(let lt of ct){let At=lt.length;if(!At)continue;let Et=new yn(Vt,L,At),Yt=Et.instanceMatrix.array,me=new Uint32Array(At);for(let Fe=0;Fe<At;Fe++){let Ge=lt[Fe],Cn=n[Ge],De=Fe*16,Wn=Math.cos(Cn.yaw),pn=Math.sin(Cn.yaw);Yt[De]=Wn,Yt[De+1]=0,Yt[De+2]=-pn,Yt[De+3]=0,Yt[De+4]=0,Yt[De+5]=1,Yt[De+6]=0,Yt[De+7]=0,Yt[De+8]=pn,Yt[De+9]=0,Yt[De+10]=Wn,Yt[De+11]=0,Yt[De+12]=Cn.x,Yt[De+13]=Cn.y,Yt[De+14]=Cn.z,Yt[De+15]=1;let Pe=z(Cn.kind==="floor"?"1F":Cn.level,v.has(Cn.block));Et.setColorAt(Fe,Pe),me[Fe]=Ge,V[Ge]={mesh:Et,localIdx:Fe},mt.set(Cn,Ge),vt[Ge]=Pe}Et.instanceMatrix.needsUpdate=!0,Et.instanceColor&&(Et.instanceColor.needsUpdate=!0),Et.computeBoundingBox(),Et.computeBoundingSphere(),Et.frustumCulled=!0,Et.layers.set(4),Et.userData.globalIndices=me,rt.add(Et),T.push(Et)}}let Kt=new vn;Kt.visible=!1,rt.add(Kt);let Y=!1;function Rt(){if(Y)return;Y=!0;let C=new Map;for(let z=0;z<n.length;z++){let ct=n[z],lt=C.get(ct.block);lt||(lt={n:0,x:0,y:0,z:0,floor:ct.kind==="floor"},C.set(ct.block,lt)),lt.n++,lt.x+=ct.x,ct.y>lt.y&&(lt.y=ct.y),lt.z+=ct.z}C.size&&Kt.add(bS(C,t.names))}let X=e.stage,R=new vn;rt.add(R);let U=PS();U.repeat.set(Math.max(4,Math.round(X.w/4)),Math.max(2,Math.round(X.d/4)));let q=new Un({color:"#232a3e",map:U,roughness:.34,metalness:.45}),ft=new ce(new ke(X.w,X.h,X.d),q);ft.position.set(0,X.h/2,E(X.setback+X.d/2)),R.add(ft);let ot=Em(),at=new Le(1,1),wt={value:new Qt("#5fd4ff")};function Ut(C,z=1,ct=.65){let lt=new Ne({uniforms:{...ot,uMap:{value:C},uRimCol:wt,uOp:{value:z},uRim:{value:ct},uStep:{value:[1/(C.image?C.image.width:160),1/(C.image?C.image.height:180)]}},transparent:!0,depthWrite:!1,side:Je,vertexShader:`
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
        }`}),At=new ce(at,lt);return At.raycast=_0,At.frustumCulled=!1,At}{let C=new Un({color:"#10141f",roughness:.65,metalness:.25}),z=new ke(.95,.36,.55),ct=E(X.setback+X.d-.7),lt=X.w>45?8:6,At=[];for(let Ge=0;Ge<lt;Ge++)At.push(ji(((Ge+.5)/lt-.5)*(X.w*.72),X.h+.18,ct,1,1,1,0,.28));fo(R,z,C,At);let Et=e.cage&&e.cage.baseH?e.cage:null,Yt=E(X.setback+Math.min(X.d-2,Et?Et.at[2]-X.setback+Et.d/2+1.4:X.riser?(X.riser.z||0)+X.riser.d+2.2:X.d*.55)),me=Et?Math.max(Et.w*.76,8.6):Math.min(X.w*.36,14),Fe=[["guitar",-me],["drums",-me*.34],["bass",me*.34],["keys",me]];for(let[Ge,Cn]of Fe){let De=Ut(LS(Ge),.9,.55);De.scale.set(Ge==="drums"?2.1:1.4,1.95,1),De.position.set(Cn,X.h+.98,Yt),R.add(De)}}let it=c0({scene:rt,venue:t,seats:n,behind:v,big:G,U:ot});ot.uFog.value=.011,ot.uCen.value=[0,7];let Q=Pm(ot),Ct=new ce(new ke(X.w,.12,.05),Q);Ct.position.set(0,X.h-.08,E(X.setback+X.d)+.03),R.add(Ct);let ht={front:E(X.setback+X.d),top:X.h,truss:16,back:K,width:t.floor.w,cage:N(e.cage.at),drum:!!(e.cage.shape==="round"&&e.cage.baseH)},Nt=Om({renderer:ut,scene:rt,U:ot,reduce:c,mobile:h,seats:n,stage:ht}),J=X.riser;if(J){let C=X.setback+(J.z||0),z=new ce(new ke(J.w,J.h,J.d),q);z.position.set(0,X.h+J.h/2,E(C+J.d/2)),R.add(z);let ct=new ce(new Le(J.w,J.h));Nt.add(ct,"riser",{w:J.w,h:J.h,x:0,y:X.h+J.h/2}),ct.position.set(0,X.h+J.h/2,E(C+J.d)+.03),R.add(ct);for(let lt of J.boxes||[]){let At=C+(lt.z==null?(J.d-lt.d)/2:lt.z)+lt.d/2,Et=X.h+J.h,Yt=new ce(new ke(lt.w,lt.h,lt.d),q);Yt.position.set(lt.x,Et+lt.h/2,E(At)),R.add(Yt);let me=new ce(new Le(lt.w,lt.h));Nt.add(me,"box",{w:lt.w,h:lt.h,x:lt.x,y:Et+lt.h/2}),me.position.set(lt.x,Et+lt.h/2,E(At+lt.d/2)+.03),R.add(me)}}for(let[C,z,ct,lt]of X.hang||[]){let At=new ce(new ke(ct,lt,1.2),new fn({color:"#07090f"}));At.position.set(C,z+lt/2,E(X.setback+1)),R.add(At)}let O=e.cage,_t=N(O.at),gt=new vn;gt.position.copy(_t),R.add(gt);let st=new Un({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),Ot=new Zr("#5fd4ff",16,95*G,1.35);Ot.position.set(_t.x,_t.y+3.2,_t.z+5),rt.add(Ot);let Jt=Math.min(34,Math.max(18,P*.42)),oe={uVidCol:{value:new Qt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},le=new Ne({uniforms:{...ot,...oe},transparent:!0,depthWrite:!1,blending:dn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),jt=new ce(new Le(X.w*1.45,Jt),le);jt.rotation.x=-Math.PI/2,jt.position.set(0,.025,E(X.setback+X.d)+Jt/2-1),rt.add(jt);{let C=2*(O.w+O.d),z=O.bars,ct=new un(O.bar,O.bar,O.h,6),lt=[];if(O.shape==="round")for(let At=0;At<z;At++){let Et=At/z*Math.PI*2;lt.push(ji(Math.cos(Et)*O.w/2,O.h/2,Math.sin(Et)*O.d/2))}else for(let At=0;At<z;At++){let Et=At/z*C,Yt,me;Et<O.w?(Yt=-O.w/2+Et,me=-O.d/2):(Et-=O.w)<O.d?(Yt=O.w/2,me=-O.d/2+Et):(Et-=O.d)<O.w?(Yt=O.w/2-Et,me=O.d/2):(Et-=O.w,Yt=-O.w/2,me=O.d/2-Et),lt.push(ji(Yt,O.h/2,me))}if(fo(gt,ct,st,lt),O.shape==="round"){if(O.baseH){let Yt=new Ne({uniforms:{...ot},side:Je,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),me=new ce(new un(O.w/2,O.w/2,O.baseH,48,1,!0),Yt);me.position.y=-O.baseH/2,gt.add(me);let Fe=new ce(new un(O.w/2,O.w/2,.08,48),q);Fe.position.y=-.04,gt.add(Fe)}if(O.ledMesh){let Yt=new Ne({uniforms:{...ot},transparent:!0,depthWrite:!1,side:Je,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),me=new ce(new un(O.w/2-.03,O.w/2-.03,O.h,48,1,!0),Yt);me.position.y=O.h/2,me.renderOrder=2,gt.add(me)}let At=Math.max(2,Math.round(O.h/2.2)+1),Et=O.ledMesh?Array.from({length:At},(Yt,me)=>me===0?.04:me===At-1?O.h:me/(At-1)*O.h):[.04,O.h];for(let Yt of Et){let me=new ce(new un(O.w/2,O.w/2,Yt===O.h||Yt<.1?.12:.04,40,1,!0),st);me.position.y=Yt,gt.add(me)}}else{let At=[];for(let Et of[.04,O.h])for(let[Yt,me,Fe,Ge]of[[O.w,.08,0,-O.d/2],[O.w,.08,0,O.d/2],[.08,O.d,-O.w/2,0],[.08,O.d,O.w/2,0]])At.push(ji(Fe,Et,Ge,Yt,.08,me));fo(gt,new ke(1,1,1),st,At)}if(O.roof==="flat"){let At=new ce(O.shape==="round"?new un(O.w/2,O.w/2,.04,32).toNonIndexed():new Le(O.w,O.d),new Xe({color:"#101522",transparent:!0,opacity:.6,side:Je}));O.shape!=="round"&&(At.rotation.x=-Math.PI/2),At.position.y=O.h,gt.add(At)}var ee=AS(),xe=TS(),ge=new Ti(new pi({map:ee,color:"#5fd4ff",transparent:!0,opacity:.55,blending:dn,depthWrite:!1,toneMapped:!1}));ge.scale.set(2.8,3.2,1),ge.position.set(0,1.25,-.05),gt.add(ge);var Me=Ut(xe,1,.85);Me.scale.set(1.25,2.1,1),Me.position.set(0,1.05,0),Me.renderOrder=1,gt.add(Me);var Ye=new Ne({uniforms:{uCol:{value:new Qt("#7cc8ff")},uI:{value:.22}},...Ms,vertexShader:`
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
        uniform vec3 uCol; uniform float uI;
        ${Ia}
        void main() {
          vec3 V = normalize(vV);
          float c = dot(normalize(vAxis), V), f = pow(max(dot(normalize(vN), V), 0.0), 1.9);
          float fall = (1.0 - smoothstep(0.7, 1.0, vT)) * smoothstep(0.0, 0.08, vT) / (1.0 + vT * vT * 2.6);
          float a = min(0.8, uI * f * fall * hazePhase(c) * axialFade(c));
          gl_FragColor = vec4(beamColor(uCol, f), 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * a, a);
        }`}),je=new ce(new ta(O.w*.75,12,24,1,!0),Ye);je.position.set(0,6,0),gt.add(je)}let Te=null,An=[],qn=CS(),A=new Qt("#3a404c"),j=new Qt("#9aa4b8"),Tt=new Qt("#768096"),dt=new or({matcap:qn,color:A}),xt=new or({matcap:qn,color:j}),ie=new Xe({color:"#28324a"}),pe=ee,se=[],ae=[],Se=[];for(let C of k){let z=N(C.at),ct=(C.yaw||0)*Math.PI/180,lt=Math.sin(ct),At=Math.cos(ct);se.push(ji(z.x-lt*.25,z.y,z.z-At*.25,C.w+.5,C.h+.5,.42,ct));let Et=new ce(new Le(C.w,C.h),C.feed==="penlight"?new Xe({map:SS(C.w/C.h,l),toneMapped:!1}):void 0);C.feed!=="penlight"&&Nt.add(Et,C.role||(C.feed==="cam"?"side":C.w/C.h<.3?"strip":"wall"),{w:C.w,h:C.h,x:z.x,y:z.y}),Et.position.copy(z),Et.rotation.y=ct,rt.add(Et),C.feed==="penlight"&&!Te&&(Te={sc:C,mesh:Et,pos:z,art:Et.material});let Yt=z.y+C.h/2+.38;ae.push(ji(z.x-lt*.22,Yt,z.z-At*.22,C.w+.6,.32,.52,ct));let me=Math.max(.55,C.w*.34);for(let Fe of[-1,1]){let Ge=z.x+At*(Fe*me)-lt*.24,Cn=z.z-lt*(Fe*me)-At*.24;if(be.open){let De=z.y+C.h/2;if(De>.4){let Wn=z.x+At*(Fe*me)-lt*.56,pn=z.z-lt*(Fe*me)-At*.56;ae.push(ji(Wn,De/2,pn,.36,De,.36,ct))}}else{let Wn=$t(Ge,Cn)-Yt;Wn>.4&&Se.push(ji(Ge,Yt+Wn/2,Cn,1,Wn,1))}}if(C.w>=3&&C.h>=2.5){let Fe=new Xe({map:pe,color:"#3898e8",transparent:!0,opacity:.06,blending:dn,depthWrite:!1,side:Je,toneMapped:!1}),Ge=new ce(new Le(C.w*1.48,C.h*1.42),Fe);Ge.position.set(z.x-lt*.52,z.y,z.z-At*.52),Ge.rotation.y=ct,Ge.layers.set(2),rt.add(Ge),An.push({mat:Fe,isMain:C.feed==="penlight"})}}fo(rt,new ke(1,1,1),dt,se);let Re=(C,z,ct,lt,At)=>n.some(Et=>Et.kind!=="floor"&&Et.y<At&&Et.x>C-.4&&Et.x<z+.4&&Et.z>ct-.4&&Et.z<lt+.4),ze=[2.5,5.5,8.5],de=E(X.setback+X.d*.35),Ue=[-1,1].map(C=>{let z=C*(X.w/2+1.2);return Re(z-.5,z+.5,de-.5,de+.5,X.h+10)?C*(X.w/2-.8):z});for(let C of Ue){let z=Math.abs(C)>X.w/2?0:X.h,ct=X.h+9.1;for(let lt of[-.28,.28])ae.push(ji(C,(z+ct)/2,de+lt,.07,ct-z,.07));for(let lt=z+.6;lt<ct;lt+=1.1)ae.push(ji(C,lt,de,.05,.05,.56))}fo(rt,new ke(1,1,1),xt,ae),fo(rt,new un(.04,.04,1,5),ie,Se);let rn=new vn;rn.visible=!1,rt.add(rn);let qe=E(X.setback+X.d),en=X.w+4,Ln=RS(en),ye=new or({matcap:qn,color:Tt,alphaMap:Ln,alphaTest:.45,side:Je}),Mn=Math.max(16,...k.filter(C=>Math.abs(C.at[0])-C.w/2<X.w/2+2).map(C=>C.at[1]+C.h/2+1));ht.truss=Mn;let Ze=new ce(new ke(en,.65,.65),ye);if(Ze.position.set(0,Mn+.3,E(X.setback+3)),R.add(Ze),X.header){let C=E(X.setback+(X.header.z||1.8)),z=X.header.y||Mn-.2,ct=new ce(new ke(X.header.w,.36,.42),xt);ct.position.set(0,z+.22,C),R.add(ct);let lt=new ce(new ke(X.header.w,.16,.08),Q);lt.position.set(0,z,C+.24),R.add(lt)}let Qi=h?10:14,Rn=new ce(new Le(1,1),Im(ot,Qi,[X.w-2,X.h*.8]));Rn.scale.set(X.w-2,X.h*.8,1),Rn.position.set(0,X.h/2,qe+.04),rn.add(Rn);let Ss=Te?Te.sc.w:20,xi=Te?Te.pos.y+Te.sc.h/2:12.6,ts=Te?Te.pos.z:E(1);Te&&(ot.uCen.value=[Te.pos.x,Te.pos.y]);let We=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]];for(let C of X.panels===!1?[]:[-1,1]){let z=Ss/2+.8;for(let[ct,lt,At]of We){let Et=C*(z+ct/2),Yt=ts-.4-At;if(Re(Et-ct/2,Et+ct/2,Yt-.2,Yt+.2,xi+lt))break;let me=be.open?xi+lt:Math.min(xi+lt,$t(Et,Yt)-1),Fe=new ce(new Le(1,1));Nt.add(Fe,"panel",{w:ct,h:me-X.h,x:Et,y:(X.h+me)/2,group:"panels"}),Fe.scale.set(ct,me-X.h,1),Fe.position.set(Et,(X.h+me)/2,Yt),rn.add(Fe),z+=ct+.4}}Nt.finalize();let bn=new Zr("#5fd4ff",0,145*G,1.4);bn.position.set(0,Math.min(20,Mn+2),qe+Math.min(18,P*.2)),rt.add(bn);let li=[[-(X.w/2-1.5),1],[X.w/2-1.5,1],[-(X.w/2-6),1],[X.w/2-6,1],[-(Ss/2+1),0],[Ss/2+1,0]],on=Bm(ot,li.map(([C,z])=>({x:C,y:X.h+(!z&&J&&Math.abs(C)<J.w/2+.5?J.h:0),z:z?qe-1:E(X.setback+1),sx:z?2.2:1.8,sy:z?10:8})));on.visible=!1,rn.add(on);let an=Vm(rn,ot,h?{truss:6,mh:8,up:6,back:4,boom:4,follow:2}:{truss:12,mh:14,up:10,back:8,boom:6,follow:2},{scale:1.6,tier:h?1:2,reduce:c}),Ci=O.at[2]-O.d/2,Va=Math.min(1/0,...(J&&J.boxes||[]).map(C=>Math.abs(C.x)-C.w/2-.2)),Of=E(Math.min(X.setback+1.2,Ci-.35)),M0=Math.min(O.w/2+1.6,Va,J?J.w/2-.5:1/0),wh=[];if(J){let C=X.setback+(J.z||0);wh.push({x0:-J.w/2,x1:J.w/2,z0:E(C),z1:E(C+J.d),y:X.h+J.h})}wh.push({x0:-X.w/2,x1:X.w/2,z0:E(X.setback),z1:qe,y:X.h});let b0=new W(_t.x,_t.y+O.h+1.2,_t.z);an.beams.forEach(C=>{let{kind:z,i:ct,n:lt}=C.userData,At=(ct-(lt-1)/2)/Math.max(1,(lt-1)/2);if(z==="truss")C.position.set(At*(X.w/2),Mn,E(X.setback+3));else if(z==="mh")C.position.set(At*(X.w/2-2),X.h+.3,E(X.setback+X.d*.35));else if(z==="up")C.position.set(At*(X.w/2-1),X.h+.1,qe-.3);else if(z==="back")C.position.set(_t.x+At*M0,_t.y+.2,Of);else if(z==="boom")C.position.set(Ue[ct%2],X.h+ze[Math.floor(ct/2)],de);else{let Et=Math.min(K-6,we-4),Yt=(ct?1:-1)*Math.min(30,fe-8);C.position.set(Yt,Math.min(20,$t(Yt,Et)-2),Et)}}),an.placeLenses();let ur=Wm({scene:rt,stage:R,U:ot,st:X,mainScreen:Te,cagePos:_t,front:qe,trussY:Mn,zBack:K,venue:t,seats:n,fxCfg:d.fx,mobile:h,reduce:c,silhouetteTex:xe,glowTex:ee}),es=Ym({scene:rt,camera:$,U:ot,st:X,front:qe,trussY:Mn,zBack:K,venue:t,towers:Ue.flatMap(C=>[4,7].map(z=>[C,X.h+z,de+.3])),backHaze:{x:_t.x,y:_t.y,z:Of+.12,w:Math.max(12,O.w*2.6),h:Math.max(7,O.h*1.35)},mobile:h,reduce:c,glowTex:ee}),ws=y0.default.createLighting({reduce:c}),S0=new Qt("#ffb45e"),Ha=new Qt,w0=Math.min(X.w*.3,O.w/2+7),T0=E(X.setback+Math.min(X.d-2,O.at[2]-X.setback+O.d/2+1.4)),Wa=-99,fr=99,Th=0,Sn=1,Bf=1,ci=!1,Ah=null,Eh=-1,Ch=h?1:2,ns=0,ii=Ch,qs=null,po=!1;function zf(C){let z=Cm(ot,C&&C.length?C:["#02b4f5","#f8fafc"]);Q.uniforms.uMono.value=new Set(z.map(ct=>ct.toLowerCase())).size<2?1:0,an.setColors(z)}zf(["#02b4f5","#f8fafc"]);function A0(C){let z=c?0:C*2,ct=z-Math.floor(z);return{t:C,swing:z,amp:.42,hit:c?0:Math.exp(-ct*3.2),raise:.35,colIdx:Math.floor(z/2),bright:1,clap:0,clapPulse:0,jump:0}}let E0=new Qt("#fff3e2"),C0=new Qt("#7f93d8"),R0=new Qt("#a89f92"),P0=new Qt("#1d202b"),I0=new Qt(be.open?"#090f1d":"#15161a"),L0=new Qt("#020308"),D0=new Qt("#c8b078"),N0=new Qt("#f5c86b"),U0=new Qt("#247a58"),F0=new Qt("#34e09e"),O0=new Qt("#ff6b2b"),kf=new Qt("#101c32"),Ri=new Qt,kn={active:!1,c1:new Qt("#02b4f5"),c2:new Qt("#5fd4ff"),luma:.6};function B0(C,z,ct){if(!C){kn.active=!1,oe.uVidMix.value=0;return}kn.active=!0,kn.c1.setRGB(C[0],C[1],C[2]),z?kn.c2.setRGB(z[0],z[1],z[2]):kn.c2.copy(kn.c1),kn.luma=_n.clamp(ct??.6,0,1),oe.uVidCol.value.copy(kn.c1),oe.uVidMix.value=1,oe.uVidLuma.value=kn.luma}function z0(C,z){Sn+=(Bf-Sn)*Math.min(1,z*(c?60:2.5)),It.intensity=.18+2.1*Sn,It.color.copy(C0).lerp(E0,Sn),It.groundColor.copy(P0).lerp(R0,Sn),Ht&&Ht.lightsMat&&(Ht.lightsMat.opacity=.05+.87*Sn),Wt&&Wt.color.setScalar(.1+.9*Sn),Mt&&(Mt.color.copy(N0).lerp(D0,Sn),Mt.opacity=.72-.47*Sn),kt&&kt.color.copy(F0).lerp(U0,Sn),ot.uHouse.value=Sn,Xt.intensity=1.4*Sn,rt.background.copy(L0).lerp(I0,Sn),rt.fog.color.copy(rt.background);let ct=.32+.68*Sn;if(dt.color.copy(A).multiplyScalar(ct),xt.color.copy(j).multiplyScalar(ct),ye.color.copy(Tt).multiplyScalar(ct),Te){let Pe=Eh<0?1:Math.min(1,(C-Eh)/900),xn=ci&&!c&&Pe<1?Pe<.35?Math.floor(Pe*26)%2?.85:.12:.35+.65*(Pe-.35)/.65:.22+.78*(1-Sn),yi=ci&&Pe>=1?Math.max(xn,1-Sn*.78):xn;Te.art.color.setScalar(yi),Nt.setLevel(yi)}if(Es>=0&&Nh(z),Lh.visible=!(En==="over"&&Ft!=="level"&&!ci),rn.visible=vo.visible=ci||Sn<.98,!rn.visible){bt.color.set("#7cc8ff"),bt.intensity=.45,Ot.color.set("#5fd4ff"),Ot.intensity=14,bn.intensity=0,wt.value.set("#5fd4ff"),st.emissive.copy(kf),st.emissiveIntensity=.24,Ye.uniforms.uCol.value.set("#7cc8ff"),Ye.uniforms.uI.value=.22,ge.material.color.set("#5fd4ff"),ge.material.opacity=.45,Me.position.set(0,1.05,0),Me.scale.set(1.25,2.1,1);let Pe=.055*(.4+.6*Nt.level());for(let xn of An)xn.mat.color.set("#3898e8"),xn.mat.opacity=Pe;ur.update(z,ci,null,Sn),es.update(z,!1,null,{house:Sn,mode:En,cmp:ln,pr:tt}),qs=null,ns=0,ws.reset(),po&&En==="seat"&&nn&&!Dn&&!Qn&&(po=!1,Ps()),En!=="ado"&&(Me.visible=!0,ge.visible=!0),Nt.update(C,z,null,!1);return}let lt=C/1e3,At=Ah&&Ah(lt)||A0(lt);qs=At,Rm(ot,At),Nt.update(C,z,At,ci),At.fire?(Wa=At.t,fr=.02,ns=Math.max(ns,.95)):Wa>At.t+.5?(Wa=-99,fr=99):fr<3&&(fr+=z),ns=Math.max(0,ns-z*1.9),Th=At.t,on.visible=zm(ot,fr);let Et=ws.step(At,Nt.currentSeg(),ot.uFireK.value,z);if(ur.update(z,ci,At,Sn,Et.laserGain),es.update(z,ci,At,{house:Sn,mode:En,cmp:ln,pr:tt,light:Et}),En!=="ado"){let Pe=!ur.isRoam();Me.visible=Pe,ge.visible=Pe}let Yt=ot.uFireK.value,me=At.hit||0,Fe=At.raise||0,Ge=kn.active?.45+kn.luma*.95:1;Ri.copy(ot.uC1.value),kn.active&&Ri.lerp(kn.c1,.85),Ri.lerp(O0,Yt*.78),wt.value.copy(Ri);let Cn=1-Sn,De=Et.blackout?.12:.42+Et.energy,Wn=Et.blinderThermal;Ha.copy(Ri).lerp(S0,Math.min(.8,Wn*1.1)),It.groundColor.lerp(Ha,Cn*(.24+me*.14+Yt*.32)*Math.min(1,De)),It.color.lerp(Ha,Cn*(.16+me*.1+Yt*.22+Wn*.2)*Math.min(1.2,De)),It.intensity+=Cn*((me*.08+Fe*.05+Yt*.14)*Ge*De+Wn*.12),bt.color.copy(Ri),bt.intensity=(.95+me*.95+Fe*.55+Yt*1.4)*Ge*De,Ot.color.copy(Ri),Ot.intensity=(18+me*18+Fe*10+Yt*28)*Ge*De,bn.color.copy(Ha),bn.intensity=Cn*((11+me*12+Fe*7+Yt*22)*Ge*De+Wn*34+Et.strobe*14),st.emissive.copy(kf).lerp(Ri,.55+me*.35+Yt*.4),st.emissiveIntensity=(.42+me*.45+Fe*.22+Yt*.75)*Ge*De,Ye.uniforms.uCol.value.copy(kn.active?kn.c2:Ri),Ye.uniforms.uI.value=Et.cageCone*(.85+me*.35+Yt*.4)*Ge,ge.material.color.copy(Ri),ge.material.opacity=(.12+Et.back*.62+me*.2+Yt*.3)*Math.min(1.25,Ge)*(Et.blackout?.2:1);let pn=Nt.level();for(let Pe of An)Pe.mat.color.copy(Pe.isMain&&kn.active?kn.c1:Ri),Pe.mat.opacity=((Pe.isMain?.24:.28)*pn+me*.14+Fe*.07+Yt*.12)*Ge;if(!c){let Pe=Math.sin(At.swing*Math.PI*.5)*(.06+Fe*.05),xn=me*.055+(At.jump||0)*Math.abs(Math.sin(At.swing*Math.PI))*.14;Me.position.set(Pe,1.05+xn,0),Me.scale.set(1.25*(1+me*.025),2.1*(1+me*.03),1),ge.position.set(Pe,1.25+xn,-.05)}an.update(At,{light:Et,dt:z,floorY:0,decks:wh,apex:b0,follow:(Pe,xn,yi)=>yi.set((Pe.userData.i?1:-1)*w0+Math.sin(xn.t*.21+Pe.userData.ph)*1.2,X.h+.9,T0+Math.sin(xn.t*.17+Pe.userData.ph)*.6)})}let Rh=1280,mo=new Xe({color:0,transparent:!1,opacity:0,blending:ms,fog:!1}),go="art",Zn=null,Ts=null,Ph=0,As=null,Gf=new Ce,Vf=new Ce,Hf=new Ce,k0=new Ce,Wf=new W;function G0(){Zn||(Zn=document.createElement("div"),Zn.className="venue-css3d",Zn.setAttribute("aria-hidden","true"),Object.assign(Zn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Zn,ut.domElement))}function V0(C,z={}){if(!Te)return;let{sc:ct,mesh:lt}=Te;if(Ts&&(Ts.remove(),Ts=null),go=C,C==="video"&&z.el){G0();let At=z.el;Ph=Math.round(Rh*ct.h/ct.w),Object.assign(At.style,{position:"absolute",left:"0",top:"0",width:Rh+"px",height:Ph+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Zn.appendChild(At),Ts=At,lt.material=mo,Zn.hidden=!1}else Zn&&(Zn.hidden=!0),C==="lyrics"?(As||(As=wS(ct.w/ct.h)),As.draw(z),lt.material=As.material):lt.material=Te.art}function H0(){let{sc:C,mesh:z}=Te,ct=i.clientWidth,lt=i.clientHeight;z.updateMatrixWorld(),$.updateMatrixWorld(),Wf.setFromMatrixPosition($.matrixWorld).applyMatrix4(k0.copy(z.matrixWorld).invert());let At=Wf.z>.05;if(z.material=At?mo:Te.art,!At||!ct||!lt){Ts.style.visibility="hidden";return}Gf.set(C.w/Rh,0,0,-C.w/2,0,-C.h/Ph,0,C.h/2,0,0,1,0,0,0,0,1),Hf.set(ct/2,0,0,ct/2,0,-lt/2,0,lt/2,0,0,1,0,0,0,0,1),Vf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse).multiply(z.matrixWorld).multiply(Gf).premultiply(Hf);let Et=Vf.elements;Et[2]=0,Et[6]=0,Et[10]=1,Et[14]=0,Ts.style.transform="matrix3d("+Et.map(Yt=>+Yt.toPrecision(9)).join(",")+")",Ts.style.visibility="visible"}function W0(C){go==="lyrics"&&As&&As.draw(C)}let Pi=[];for(let C=0;C<n.length;C++)v.has(n[C].block)||Pi.push(C);let Ih=h?6e3:3e4,Xf=h?14:22,Yf=Xf*Xf,X0=h?16:36,xo=Math.min(Ih,Pi.length),Ii=Ef({aBase:3,aSeed:4,aMeta:2},xo),dr=Ef({aSeed:4},xo);dr.setAttribute("aBase",Ii.attributes.aBase),dr.setAttribute("aMeta",Ii.attributes.aMeta);let Lh=new ce(Ii,Km(ot,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),vo=new ce(dr,$m(ot,{billboard:!0,near:[1.2,3.5]}));Lh.frustumCulled=vo.frustumCulled=!1,vo.renderOrder=2,vo.visible=!1,rt.add(Lh,vo);let pr=C=>{let z=Math.imul(C^2654435769,2246822507);return z^=z>>>13,z=Math.imul(z,3266489909),z^=z>>>16,(z>>>0)/4294967296};Pi.sort((C,z)=>pr(C*7+5)-pr(z*7+5));let Dh=0,Es=-1,qf=!1,yo=null,Y0=7e3;function Nh(C=0){let z=Dh;if(Es>=0&&!c&&!ci){Es+=Math.max(0,C)*1e3;let ct=Math.min(1,Es/Y0);z=Math.round(Dh*(1-Math.pow(1-ct,2))),ct>=1&&(Es=-1)}else Es=-1;Ii.instanceCount=dr.instanceCount=z}function q0(C,z){let ct=ot.uSkipA.value,lt=ot.uSkipB.value;C?(ct[0]=C.x,ct[1]=C.y,ct[2]=C.z):ct[0]=ct[1]=ct[2]=1e9,z?(lt[0]=z.x,lt[1]=z.y,lt[2]=z.z):lt[0]=lt[1]=lt[2]=1e9}function Xa(C,z){q0(C,z);let ct=Pi.length>Ih;if(qf){if(!ct||!C&&!yo)return;if(C&&yo){let pn=C.x-yo[0],Pe=C.z-yo[1];if(pn*pn+Pe*Pe<X0)return}}qf=!0,yo=C?[C.x,C.z]:null;let lt=Ii.attributes.aBase.array,At=Ii.attributes.aSeed.array,Et=Ii.attributes.aMeta.array,Yt=dr.attributes.aSeed.array,Fe=Math.max(.05,(Ih-(h?600:2800))/Math.max(1,Pi.length)),Ge=C?C.x:0,Cn=C?C.z:0,De=0,Wn=(pn,Pe)=>{let xn=r?r[pn]:1.65,yi=xn/1.65,Is=pr(pn*3+1),Hh=pr(pn*3+2),ud=Pe.row+Pe.num,fd=De*2,Wh=De*3,Ls=De*4;lt[Wh]=Pe.x,lt[Wh+1]=Pe.y,lt[Wh+2]=Pe.z,Et[fd]=Pe.yaw,Et[fd+1]=xn,At[Ls]=Is,At[Ls+1]=ud,At[Ls+2]=Hh,At[Ls+3]=yi,Yt[Ls]=Is,Yt[Ls+1]=ud,Yt[Ls+2]=Hh,Yt[Ls+3]=.7+Hh*.2,De++};if(ct&&C){for(let pn=0;pn<Pi.length&&De<xo;pn++){let Pe=Pi[pn],xn=n[Pe],yi=xn.x-Ge,Is=xn.z-Cn;yi*yi+Is*Is<Yf&&Wn(Pe,xn)}for(let pn=0;pn<Pi.length&&De<xo;pn++){let Pe=Pi[pn],xn=n[Pe],yi=xn.x-Ge,Is=xn.z-Cn;yi*yi+Is*Is<Yf||pr(Pe)<Fe&&Wn(Pe,xn)}}else for(let pn=0;pn<Pi.length&&De<xo;pn++){let Pe=Pi[pn],xn=n[Pe];ct&&pr(Pe)>=Fe||Wn(Pe,xn)}Dh=De,Nh(0),Ii.attributes.aBase.needsUpdate=!0,Ii.attributes.aSeed.needsUpdate=!0,Ii.attributes.aMeta.needsUpdate=!0,dr.attributes.aSeed.needsUpdate=!0}f&&(Es=0);let Li=new vn,Zf=new ce(new un(.25,.25,30,12,1,!0),new Xe({color:"#f59e0b",transparent:!0,opacity:.35,blending:dn,depthWrite:!1,toneMapped:!1}));Zf.position.y=15,Li.add(Zf);let Kf=new ce(new un(.9,.9,.06,24),new Xe({color:"#f59e0b",toneMapped:!1}));Kf.position.y=.05,Li.add(Kf),Li.visible=!1,rt.add(Li);let ln=null,Wi=new Nn(50,1,.2,500*G),Zs=Li.clone(!0);Zs.traverse(C=>{C.material&&(C.material=C.material.clone(),C.material.color.set("#5fd4ff"))}),Zs.traverse(C=>C.layers.set(1)),$.layers.enable(1),$.layers.enable(2),Wi.layers.enable(2),$.layers.enable(4),Wi.layers.enable(4),rt.add(Zs);let _o=()=>i.clientHeight>i.clientWidth*1.05,Kn=new dh($,ut.domElement);Kn.target.copy(nt),Kn.enableDamping=!0,Kn.dampingFactor=.08,Kn.minDistance=12,Kn.maxDistance=170*G,Kn.maxPolarAngle=Math.PI/2-.04,Kn.update();let En="over",nn=null,Ks=-1,mr=1.55,$s=0,Cs=0,hi=Ys,Ya=0,Dn=null,is=new W(...s.cage),Uh=_t.clone().add(new W(0,1.5,0)),$f=80,Fh=()=>En==="ado"?Uh.clone():new W(nn.x,nn.y+mr,nn.z),Rs=()=>En==="seat"||En==="ado",Js=()=>En==="ado"?$f:Ys,qa=()=>Rs()?+(Js()/hi).toFixed(2):1,ss=null,Z0=()=>{let C=(ln&&!_o()?i.clientWidth/2:i.clientWidth)*ss.mm;return _n.clamp(_n.radToDeg(2*Math.atan(C/2/ss.dist)),3,Js())},Oh=()=>{ss&&(ss=null,Za=null)},Za=null;function vi(){ss&&Rs()&&(hi=Z0());let C=$.aspect||1,z=Rs()?hi:62;$.near=En==="over"?1.5:.2,$.fov=Math.min(80,_n.radToDeg(2*Math.atan(Math.tan(_n.degToRad(z)/2)/C))),$.updateProjectionMatrix();let ct=qa();S&&ct!==Za&&(Za=ct,S(ct,!!ss))}function K0(){return new W(Math.sin($s)*Math.cos(Cs),Math.sin(Cs),Math.cos($s)*Math.cos(Cs))}function Ka(C){let z=C.clone().sub($.position);$s=Math.atan2(z.x,z.z),Cs=Math.atan2(z.y,Math.hypot(z.x,z.z))}let $0=C=>Math.atan2(Math.sin(C),Math.cos(C));function $a(){let C=$0($s-Ya),z=_n.degToRad(150);$s=Ya+_n.clamp(C,-z,z),Cs=_n.clamp(Cs,-_n.degToRad(60),_n.degToRad(60))}function Ps(C=0,z=0,ct=0){let lt=Fh();C&&(lt.y+=C),$.position.copy(lt);let At=$s+z,Et=Cs+ct;$.lookAt(lt.x+Math.sin(At)*Math.cos(Et),lt.y+Math.sin(Et),lt.z+Math.cos(At)*Math.cos(Et))}function Bh(C,z,ct){let lt=$.position.clone(),At=$.position.clone().add($.getWorldDirection(new W).multiplyScalar(20));if(c){$.position.copy(C),$.lookAt(z),ct();return}let Et=lt.clone().lerp(C,.5),Yt=new W(Et.x*.5,Math.max(lt.y,C.y)+Math.min(30,lt.distanceTo(C)*.35),Et.z*.5);Dn={t0:performance.now(),dur:1200,fromPos:lt,toPos:C,fromLook:At,toLook:z,ctrl:Yt,done:ct}}function J0(C){let z=Math.min(1,(C-Dn.t0)/Dn.dur),ct=z<.5?4*z*z*z:1-Math.pow(-2*z+2,3)/2,lt=Dn.fromPos.clone().lerp(Dn.ctrl,ct),At=Dn.ctrl.clone().lerp(Dn.toPos,ct);if($.position.copy(lt.lerp(At,ct)),$.lookAt(Dn.fromLook.clone().lerp(Dn.toLook,ct)),z>=1){let Et=Dn.done;Dn=null,Et()}}function Ja(C){Me.visible=C,ge.visible=C,je.visible=C}function j0(C={}){Qn=null,En="ado",Mo(!1),Kn.enabled=!1,Kt.visible=!1,B&&(B.visible=!0),it&&it.mesh&&(it.mesh.visible=!0),Li.visible=!!nn,Ja(!1),Ya=0,hi=$f;let z=nn?new W(nn.x,nn.y+1,nn.z):new W(0,6,K),ct=()=>{$.position.copy(Uh),Ka(z),$a(),Ps(),vi()};C.fly?Bh(Uh,z,ct):ct()}let Qn=null;function Q0(C,z,ct){let lt=C.map(Yt=>new W(Yt.at[0],Yt.at[1]+z,Yt.at[2])),At=[0];for(let Yt=1;Yt<lt.length;Yt++)At.push(At[Yt-1]+lt[Yt].distanceTo(lt[Yt-1]));let Et=At[At.length-1];En="walk",Mo(!1),Dn=null,Kn.enabled=!1,Kt.visible=!1,B&&(B.visible=!0),it&&it.mesh&&(it.mesh.visible=!0),Li.visible=!0,Ja(!0),hi=Ys,vi(),Qn={P:lt,cum:At,L:Et,t0:performance.now(),speed:Math.max(3,Et/14),done:ct,look:null},jf(Qn.t0)}function Jf(C){let{P:z,cum:ct}=Qn,lt=1;for(;lt<z.length-1&&ct[lt]<C;)lt++;let At=ct[lt]>ct[lt-1]?(C-ct[lt-1])/(ct[lt]-ct[lt-1]):1;return z[lt-1].clone().lerp(z[lt],_n.clamp(At,0,1))}function jf(C){let z=Qn,ct;if(c){let me=Math.min(z.P.length-1,Math.floor((C-z.t0)/1200));ct=z.cum[me]}else ct=Math.min(z.L,(C-z.t0)/1e3*z.speed);let lt=Jf(ct),At=Jf(Math.min(z.L,ct+5)).setY(lt.y),Et=_n.clamp(1-(z.L-ct)/6,0,1),Yt=At.distanceTo(lt)<.3?is.clone():At.lerp(is,Et*Et);z.look=z.look?z.look.lerp(Yt,c?1:.12):Yt,$.position.copy(lt),$.lookAt(z.look),ct>=z.L&&(!c||C-z.t0>=1200*z.P.length)&&Qf()}function Qf(){let C=Qn&&Qn.done;Qn=null,ja({fly:!1}),C&&C()}function ja(C={}){Qn=null,Ja(!0),En="seat",Mo(!1),Kn.enabled=!1,Kt.visible=!1,B&&(B.visible=!0),it&&it.mesh&&(it.mesh.visible=!0),Li.visible=!1,Ya=nn.yaw;let z=Fh(),ct=()=>{$.position.copy(z),Ka(is),$a(),Ps(),vi()};hi=Ys,C.fly?Bh(z,is,ct):ct()}function tg(C={}){Qn=null,Ja(!0),En="over",Mo(!0),Rt(),Kt.visible=!0,B&&(B.visible=!1),it&&it.mesh&&(it.mesh.visible=!1),Li.visible=!!nn,vi();let z=pt.clone(),ct=nt.clone();if(nn){let At=new W(nn.x,nn.y,nn.z),Et=new W(nn.x-is.x,0,nn.z-is.z).normalize();z=At.clone().add(Et.multiplyScalar(22)).add(new W(0,24,0)),ct=At.clone().lerp(is,.45)}let lt=()=>{$.position.copy(z),Kn.target.copy(ct),Kn.enabled=!0,Kn.update()};C.fly?(Kn.enabled=!1,Bh(z,ct,lt)):lt()}let td=new Qt("#ffffff");function ed(C){if(Ks>=0&&V[Ks]){let z=V[Ks];z.mesh.setColorAt(z.localIdx,Dt[Ks]||vt[Ks]),z.mesh.instanceColor.needsUpdate=!0}if(Ks=C,C>=0&&V[C]){let z=V[C];z.mesh.setColorAt(z.localIdx,Ft==="level"?v0:td),z.mesh.instanceColor.needsUpdate=!0}}function Mo(C){Ft==="level"&&nd(C||!yt?vt:Pt=Pt||eg())}function eg(){let C=new Map;return n.map((z,ct)=>{let lt=yt(z);if(!lt)return vt[ct];let At=v.has(z.block),Et=At?lt+"|b":lt;return C.has(Et)||C.set(Et,new Qt(lt).multiplyScalar(At?.45:1)),C.get(Et)})}function nd(C){if(C!==Dt){Dt=C;for(let z=0;z<n.length;z++){let{mesh:ct,localIdx:lt}=V[z];ct.setColorAt(lt,z===Ks?Ft==="level"?v0:td:C[z])}for(let z of T)z.instanceColor.needsUpdate=!0}}function ng(C,z){Ft=z?C||"custom":"level",z?nd(z.map((ct,lt)=>ct?new Qt(ct):vt[lt])):Mo(En==="over")}let si=ut.domElement,Di=new Map,Ni=null,Qa=0,id=Ys,bo=!1;si.addEventListener("pointerdown",C=>{if(Qn){Qf();return}if(Di.set(C.pointerId,{x:C.clientX,y:C.clientY}),Di.size===1&&!bo)Ni={x:C.clientX,y:C.clientY,t:performance.now(),moved:!1};else if(Di.size>=2){bo=!0,Ni&&(Ni.moved=!0);let[z,ct]=[...Di.values()];Qa=Math.hypot(z.x-ct.x,z.y-ct.y),id=hi}Rs()&&si.setPointerCapture(C.pointerId)}),si.addEventListener("pointermove",C=>{let z=Di.get(C.pointerId);if(!z)return;let ct=C.clientX-z.x,lt=C.clientY-z.y;if(z.x=C.clientX,z.y=C.clientY,Ni&&Math.hypot(C.clientX-Ni.x,C.clientY-Ni.y)>6&&(Ni.moved=!0),!Rs()||Dn)return;if(Di.size===2){bo=!0;let[Et,Yt]=[...Di.values()],me=Math.hypot(Et.x-Yt.x,Et.y-Yt.y);Qa>0&&me>0&&(Oh(),hi=_n.clamp(id*Qa/me,Sh,Js()),vi());return}let At=_n.degToRad($.fov)/(ln&&_o()?si.clientHeight/2:si.clientHeight);$s+=ct*At,Cs+=lt*At,$a(),Ps()});let sd=C=>{Di.delete(C.pointerId),Di.size<2&&(Qa=0),!bo&&Di.size===0&&Ni&&!Ni.moved&&performance.now()-Ni.t<500&&C.type==="pointerup"&&ig(C),Di.size||(Ni=null,bo=!1)};si.addEventListener("pointerup",sd),si.addEventListener("pointercancel",sd),si.addEventListener("wheel",C=>{Rs()&&(C.preventDefault(),Oh(),hi=_n.clamp(hi*Math.exp(C.deltaY*.0015),Sh,Js()),vi())},{passive:!1});let zh=new ga,rd=new re;zh.layers.enable(4);function ig(C){let z=si.getBoundingClientRect(),ct=(C.clientX-z.left)/z.width,lt=(C.clientY-z.top)/z.height;if(ln)if(_o()){if(lt>.5)return;lt*=2}else{if(ct>.5)return;ct*=2}rd.set(ct*2-1,-lt*2+1),zh.setFromCamera(rd,$);let At=zh.intersectObjects(T,!1)[0],Et=At&&At.instanceId!=null?At.object.userData.globalIndices[At.instanceId]:-1;Et>=0&&b&&b(n[Et])}function sg(){let C=i.clientWidth,z=i.clientHeight;return _o()?{a:[0,z/2,C,z/2],b:[0,0,C,z/2]}:{a:[0,0,C/2,z],b:[C/2,0,C/2,z]}}function rg(){let{a:C,b:z}=sg();ut.setScissorTest(!0),$.aspect=C[2]/C[3],vi(),ut.setViewport(...C),ut.setScissor(...C),ut.render(rt,$),Wi.aspect=z[2]/z[3],Wi.fov=Math.min(80,_n.radToDeg(2*Math.atan(Math.tan(_n.degToRad(Ys)/2)/Wi.aspect))),Wi.updateProjectionMatrix(),ut.setViewport(...z),ut.setScissor(...z),ut.render(rt,Wi),ut.setScissorTest(!1),ut.setViewport(0,0,i.clientWidth,i.clientHeight)}function tl(){ln&&(Wi.position.set(ln.seat.x,ln.seat.y+mr,ln.seat.z),Wi.lookAt(is))}function js(){let C=i.clientWidth,z=i.clientHeight;!C||!z||(ut.setSize(C,z,!1),$.aspect=C/z,vi())}let od=new ResizeObserver(js);od.observe(i),js();let kh=!1,el=!1,nl=!1,il=!0,Ui=0,Gh=0,Vh=0,sl=0,So=performance.now(),ad=new IntersectionObserver(C=>{il=C[0].isIntersecting,il&&!Ui&&wo()});ad.observe(i);function wo(){if(Ui=0,!kh||el||nl||!il||document.hidden)return;let C=performance.now(),z=C-So;if(So=C,z0(C,Math.min(.1,Math.max(0,z)/1e3)),Dn)J0(C);else if(Qn)jf(C);else if(En==="over")Kn.update();else if(En==="seat"&&nn&&ci&&!c&&qs){let ct=C/1e3,lt=qs.hit||0,At=qs.raise||0,Et=Math.sin(ct*1.15)*.0022+Math.sin(ct*2.7)*9e-4,Yt=Math.sin(ct*1.75)*.014+lt*.012+(qs.jump||0)*Math.abs(Math.sin(qs.swing*Math.PI))*.045,me=ns>.01?ns*ns:0,Fe=Et+(me?Math.sin(ct*48)*.009*me:0),Ge=Math.cos(ct*.92)*.0016+lt*.0018*(.5+At*.5)+(me?Math.cos(ct*54)*.008*me:0);Ps(Yt,Fe,Ge),po=!0}else po&&En==="seat"&&nn&&!Dn&&!Qn&&(po=!1,Ps());if(Nt.render($,i.clientHeight*tt,Math.min(100,Math.max(0,z)),C),ln){let ct=go==="video"&&Te;ct&&(Te.mesh.material=Te.art),Zn&&(Zn.style.visibility="hidden"),rg(),ct&&(Te.mesh.material=mo)}else Zn&&(Zn.style.visibility=""),Ts&&H0(),ut.render(rt,$);if(z>0&&z<=250&&(Vh+=Math.min(100,z),++Gh===60)){let ct=Vh/Gh;ct>22?(sl=0,tt>1?(tt=Math.max(1,tt-.25),ut.setPixelRatio(tt),js()):ct>24&&ii>1?(ii=1,es.setTier(ii),an.setTier(ii)):ct>30&&ii>0&&(ii=0,es.setTier(ii),an.setTier(ii))):ct<18&&(ii<Ch||tt<et)?++sl>=3&&(sl=0,ii<Ch?(ii++,es.setTier(ii),an.setTier(ii)):tt<et&&(tt=Math.min(et,tt+.25),ut.setPixelRatio(tt),js())):sl=0,Gh=0,Vh=0}Ui=requestAnimationFrame(wo)}let ld=()=>{!document.hidden&&!nl&&!Ui&&(So=performance.now(),wo())};document.addEventListener("visibilitychange",ld);let cd=C=>{C.preventDefault(),nl=!0,Ui&&(cancelAnimationFrame(Ui),Ui=0),M&&M(C)},hd=C=>{nl=!1,So=performance.now(),js(),w&&w(C),kh&&!el&&il&&!document.hidden&&!Ui&&wo()};if(si.addEventListener("webglcontextlost",cd,!1),si.addEventListener("webglcontextrestored",hd,!1),g&&(ln={seat:g},Zs.visible=!0,Zs.position.set(g.x,g.y,g.z)),m){nn=m,mr=_,ot.uStand.value=x?1:0;let C=mt.has(m)?mt.get(m):n.indexOf(m);ed(C),Xa(m,ln&&ln.seat),Nt.setSeat(m),Li.position.set(m.x,m.y,m.z),ln&&tl(),ja({fly:!1})}else mr=_,ot.uStand.value=x?1:0,Xa(null,ln&&ln.seat),ln&&tl(),Rt(),Kt.visible=!0,B&&(B.visible=!1),it&&it.mesh&&(it.mesh.visible=!1);function og(){return ut.getContext().isContextLost()||ut.info.programs.every(C=>C.isReady())}ut.compile(rt,$);let ag=performance.now();return{ready:new Promise((C,z)=>{(function ct(){if(el){C(!1);return}if(!og()&&performance.now()-ag<15e3){setTimeout(ct,10);return}try{kh=!0,So=performance.now(),Ui||wo(),C(!0)}catch(lt){z(lt)}})()}),setSeat(C,z,ct={}){nn=C,mr=z,ot.uStand.value=ct.stand??z>1.3?1:0,ed(mt.has(C)?mt.get(C):n.indexOf(C)),Xa(C,ln&&ln.seat),Nt.setSeat(C),Li.position.set(C.x,C.y,C.z),ja({fly:!!ct.fly})},setEye(C,z=C>1.3){if(mr=C,tl(),ot.uStand.value=z?1:0,En==="seat"&&nn&&!Dn){let ct=K0();$.position.copy(Fh()),Ka($.position.clone().add(ct)),Ps()}},setMode(C,z={}){C==="seat"&&nn?ja(z):C==="over"?tg(z):C==="ado"&&j0(z)},getState(){return{mode:En,flying:!!Dn||!!Qn,crowd:Ii.instanceCount,compare:ln&&`${ln.seat.block}-${ln.seat.row}-${ln.seat.num}`,split:ln?_o()?"v":"h":null,cam2:ln?Wi.position.toArray().map(C=>+C.toFixed(2)):null,seat:nn&&`${nn.block}-${nn.row}-${nn.num}`,camera:$.position.toArray().map(C=>+C.toFixed(2)),fov:+$.fov.toFixed(1),pixelRatio:tt,show:ci,house:+Sn.toFixed(2),fire:ot.uFireK.value>0,screen:go,heat:Ft,venueFx:ur.state(),immersion:es.state(),lighting:{cue:ws.state.cue,preset:ws.state.preset,thermal:+ws.state.blinderThermal.toFixed(2),laser:+ws.state.laserGain.toFixed(2),energy:+ws.state.energy.toFixed(2),blackout:ws.state.blackout,...an.state()},draw:ut.info.render.calls,perf:{tier:ii,pixelRatio:tt},videoColor:kn.active,led:Nt.state(),sides:Nt.state().side.map(()=>+Nt.level().toFixed(2)),dir:$.getWorldDirection(new W).toArray().map(C=>+C.toFixed(2))}},setShow(C,z){C&&!ci&&(Eh=performance.now(),Es=-1,Nh(0)),ci=!!C,Bf=C?0:1,z!==void 0&&(Ah=z)},setCompare(C){ln=C?{seat:C}:null,Zs.visible=!!C,C&&(Zs.position.set(C.x,C.y,C.z),tl()),Xa(nn,C),C||js()},snapshot(C=1200){let z=go==="video"&&Te;z&&(Te.mesh.material=Te.art),ln&&($.aspect=i.clientWidth/i.clientHeight,vi()),ut.render(rt,$);let ct=ut.domElement,lt=Math.min(1,C/ct.width),At=document.createElement("canvas");At.width=Math.round(ct.width*lt),At.height=Math.round(ct.height*lt);let Et=At.getContext("2d");return Et.fillStyle="#020308",Et.fillRect(0,0,At.width,At.height),Et.drawImage(ct,0,0,At.width,At.height),z&&(Te.mesh.material=mo),At},zoom(C){return Oh(),Rs()?(hi=_n.clamp(Js()/Math.max(1,C),Sh,Js()),vi(),qa()):1},zoomMax:()=>+(Ys/Sh).toFixed(2),lifeSize(C){return ss=C&&C.mm>0&&C.dist>0?{mm:C.mm,dist:C.dist}:null,!ss&&Rs()&&(hi=Js()),Za=null,vi(),qa()},isLife:()=>!!ss,getZoom:qa,walk(C,z,ct){nn&&C&&C.length>1&&Q0(C,z,ct)},look(C){En!=="seat"||!nn||Dn||(Ka(C==="screen"&&s.screen?new W(...s.screen):is),$a(),hi=Ys,Ps(),vi())},setPen:zf,setVideoColor:B0,setHeat:ng,setRoam:C=>ur.setRoam(C),setLedChart:C=>Nt.setChartMode(C),setScreen:V0,setScreenText:W0,setSideText:C=>Nt.setLine(C),setSideSong:C=>Nt.setSong(C),setSideInfo:C=>Nt.setInfo(C),fire(){Wa=Th>0?Th:performance.now()/1e3,fr=.02,ns=1,ur.triggerWater(),es.launchConfetti()},pump:()=>es.pump(),confetti:()=>es.launchConfetti(),resize:js,dispose(){el=!0,cancelAnimationFrame(Ui),Ui=0,document.removeEventListener("visibilitychange",ld),si.removeEventListener("webglcontextlost",cd),si.removeEventListener("webglcontextrestored",hd),od.disconnect(),ad.disconnect(),Kn.dispose(),Nt.dispose();let C=new Set,z=new Set,ct=new Set,lt=Et=>{Et&&Et instanceof Xn&&!ct.has(Et)&&(ct.add(Et),Et.dispose())},At=Et=>{if(!(!Et||z.has(Et))){z.add(Et);for(let Yt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])lt(Et[Yt]);if(Et.uniforms)for(let Yt of Object.values(Et.uniforms))Yt&&Yt.value&&lt(Yt.value);Et.dispose()}};rt.traverse(Et=>{Et.geometry&&!C.has(Et.geometry)&&(C.add(Et.geometry),Et.geometry.dispose()),Array.isArray(Et.material)?Et.material.forEach(At):At(Et.material)}),At(mo),Te&&At(Te.art),As&&At(As.material),lt(qn),lt(Ln),lt(U),lt(ee),lt(xe),ut.dispose(),si.remove(),Zn&&Zn.remove()}}}function Hi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function bS(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=Hi(r*s,o*s),c=s/2,h=s*(56/128),f=s*(104/128),u=new Float32Array(n*3),p=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let S=0;S<n;S++){let[M,w]=e[S],d=S%r,v=Math.floor(S/r),y=d*s+c,D=v*s+c,E=t&&t[M]||M;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(y,D,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let I=Math.round(s*(E.length>1?50:64)/128);l.font=`700 ${I}px system-ui, sans-serif`;let F=l.measureText(E).width;F>f&&(I=Math.floor(I*f/F),l.font=`700 ${I}px system-ui, sans-serif`),l.fillText(E,y,D+s*(4/128)),u[S*3]=w.x/w.n,u[S*3+1]=w.y+(w.floor?3:5),u[S*3+2]=w.z/w.n,p[S*3]=d,p[S*3+1]=v,p[S*3+2]=w.floor?2.6:4}let m=new hn(a),_=new Le(1,1),x=new Ai;x.index=_.index,x.setAttribute("position",_.getAttribute("position")),x.setAttribute("uv",_.getAttribute("uv")),x.setAttribute("aPos",new $e(u,3)),x.setAttribute("aCell",new $e(p,3)),x.instanceCount=n;let g=new Ne({uniforms:{uMap:{value:m},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),b=new ce(x,g);return b.frustumCulled=!1,b.renderOrder=10,b}function SS(i,t=null){let n=Math.round(1024/i),[s,r]=Hi(1024,n),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#04060c"),o.addColorStop(1,"#0b1830"),r.fillStyle=o,r.fillRect(0,0,1024,n);let a=32,l=vS.map(m=>{let[_,x]=Hi(a,a),g=x.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return g.addColorStop(0,m),g.addColorStop(1,"transparent"),x.fillStyle=g,x.fillRect(0,0,a,a),_}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let m=0;m<200;m++){let _=h()*1024,x=n*(.45+h()*.6),g=4+h()*h()*26,b=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(b,_-g,x-g,g*2,g*2)}r.globalAlpha=1;let f=r.createLinearGradient(0,n*.3,0,n*.5);f.addColorStop(0,"transparent"),f.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),f.addColorStop(1,"transparent"),r.fillStyle=f,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let m=n*.06,_=n*.12;for(let[x,g,b,S]of[[m,m,1,1],[1024-m,m,-1,1],[m,n-m,1,-1],[1024-m,n-m,-1,-1]])r.beginPath(),r.moveTo(x,g+S*_),r.lineTo(x,g),r.lineTo(x+b*_,g),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let p=new hn(s);return p.colorSpace=Ke,p.anisotropy=4,p}function wS(i){let e=Math.round(1024/i),[n,s]=Hi(1024,e),r=new hn(n);r.colorSpace=Ke,r.anisotropy=4;let o=new Xe({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:h=[]}={}){let f=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),f.slice(0,4).forEach((p,m,_)=>{let x=1024*(m+.5)/_.length,g=s.createRadialGradient(x,e*1.05,0,x,e*1.05,e*.9);g.addColorStop(0,p),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=f[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function TS(){let[i,t]=Hi(256,432);DS(t,128,20,400,"#020308");let e=new hn(i);return e.colorSpace=Ke,e}function AS(){let[i,t]=Hi(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new hn(i);return n.colorSpace=Ke,n}function ES(){let i=[],t=[],e=(o,a,l,c,h,f)=>{i.push(...o,...a,...l,...o,...l,...c);for(let u of[h,h,f,h,f,f])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new gn;return r.setAttribute("position",new He(i,3)),r.setAttribute("color",new He(t,3)),r.computeVertexNormals(),r}function CS(){let[t,e]=Hi(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new hn(t);return r.colorSpace=Ke,r}function RS(i){let[t,e]=Hi(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new hn(t);return n.wrapS=bi,n.wrapT=bi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function PS(){let[i,t]=Hi(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new hn(i);return e.wrapS=e.wrapT=bi,e.colorSpace=Ke,e.anisotropy=4,e}function IS(){let[i,t]=Hi(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new hn(i);return e.wrapS=e.wrapT=bi,e.colorSpace=Ke,e}function LS(i){let[t,e]=Hi(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new hn(t);return s.colorSpace=Ke,s}function DS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{VA as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
