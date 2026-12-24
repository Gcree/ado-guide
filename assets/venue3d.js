var $m=Object.create;var Mf=Object.defineProperty;var Jm=Object.getOwnPropertyDescriptor;var jm=Object.getOwnPropertyNames;var Qm=Object.getPrototypeOf,t0=Object.prototype.hasOwnProperty;var e0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var n0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of jm(t))!t0.call(i,s)&&s!==e&&Mf(i,s,{get:()=>t[s],enumerable:!(n=Jm(t,s))||n.enumerable});return i};var i0=(i,t,e)=>(e=i!=null?$m(Qm(i)):{},n0(t||!i||!i.__esModule?Mf(e,"default",{value:i,enumerable:!0}):e,i));var kp=e0((zp,kc)=>{(function(i,t){typeof kc=="object"&&kc.exports?kc.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:zp,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},a=function(M){return{m:"vj",vj:M}},o={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:a(4),box:e},intro:{wall:a(1),strip:e,panel:a(4),riser:a(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:a(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:a(4),panel:a(1),riser:r,box:e},chart:{wall:s,strip:a(4),panel:a(2),riser:s,box:a(3)},climax:{wall:n,strip:a(3),panel:a(3),riser:a(3),box:a(3)},gap:{wall:a(0),strip:a(4),panel:a(2),riser:a(4),box:e},outro:{wall:n,strip:e,panel:a(1),riser:a(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(M,T){return(M%T+T)%T},h=function(M){var T=Math.imul((M|0)^2654435769,2246822507);return T^=T>>>13,T=Math.imul(T,3266489909),(T^T>>>16)>>>0};function p(M){if(!M)return"";if(M.listen)return"listen";var T=M.acts&&M.acts.length?M.acts[0]:"";return T==="clap"&&M.call&&String(M.call).indexOf("\u53CD\u62CD")>=0?"offbeat":T}function u(M,T,x){var w=M.lines[T],N=M.lines[T+1];return w.dur!=null?w.t+w.dur:N?Math.min(N.t,w.t+10):Math.min(x,w.t+6)}function f(M){return M.beat?{P:60/M.beat[0],b0:+M.beat[1]||0,bars:!!M.beat[2]}:null}function m(M){return function(T){if(!M)return T;var x=Math.round((T-M.b0)/M.P),w=M.b0+x*M.P;if(M.bars){var N=Math.round((T-M.b0)/(4*M.P))*4,P=M.b0+N*M.P;Math.abs(P-T)<=.75*M.P&&(w=P)}return Math.max(0,w)}}function v(M,T){var x=f(M),w=[];return T=T||1e9,M.lines.forEach(function(N,P){var D=p(N);if(i[D]){var B=u(M,P,T),nt=w.length;if(x&&(D==="clap"||D==="offbeat"||D==="jump"||D==="wave"))for(var R=Math.ceil((N.t-x.b0)/x.P-.3),$=Math.floor((B-.05-x.b0)/x.P),K=R;K<=$&&w.length-nt<64;K++)D==="offbeat"&&c(K,2)!==1||D==="wave"&&c(K,2)!==0||w.push({t:x.b0+K*x.P,kind:D,len:0,label:"",line:P,first:w.length===nt});w.length===nt&&w.push({t:N.t,kind:D,len:Math.max(0,Math.min(B-N.t,6)),label:D==="call"?String(N.call||""):"",line:P,first:!0})}}),w.sort(function(N,P){return N.t-P.t})}function g(M,T){T=T||{};var x=M.lines||[],w=x.length,N=f(M),P=m(N),D=w?u(M,w-1,1/0):0,B=T.dur>0?T.dur:w?D+6:60,nt=function(V){return N?V*N.P:V*.5},R=N?Math.min(3,Math.max(1.5,nt(4))):2,$=N?Math.max(3,nt(8)):3.5,K=N?Math.max(6,nt(16)):8,j=[];x.forEach(function(V,Y){var ht=p(V),E=u(M,Y,B);i[ht]?j.push({t0:Math.max(0,V.t-R),t1:E+.3,type:"chart",pri:3,line:Y}):j.push({t0:V.t,t1:E,type:ht==="sing"?"sing":ht==="listen"||M.ballad?"calm":"lyric",pri:ht==="sing"?2:1,line:Y})}),M.climax!=null&&M.climax<B&&j.push({t0:M.climax,t1:Math.min(B,M.climax+Math.max(4,nt(8))),type:"climax",pri:4,line:-1});var vt=[0,B];j.forEach(function(V){vt.push(Math.min(B,Math.max(0,V.t0)),Math.min(B,Math.max(0,V.t1)))}),vt.sort(function(V,Y){return V-Y});for(var lt=w?x[0].t:B,xt=[],k=0;k<vt.length-1;k++){var At=vt[k],Et=vt[k+1];if(!(Et-At<.001)){var Q=(At+Et)/2,it=null;j.forEach(function(V){Q>=V.t0&&Q<V.t1&&(!it||V.pri>it.pri||V.pri===it.pri&&V.t0>it.t0)&&(it=V)});var wt=it?it.type:Q<lt?"intro":Q>=D?"outro":"gap";xt.push({t0:At,t1:Et,type:wt,line:it?it.line:-1,starts:it&&it.type!=="chart"&&it.type!=="climax"&&Math.abs(At-x[it.line].t)<.001?[At]:[]})}}var Ct=Math.max(2.5,nt(4)),tt=[];xt.forEach(function(V){var Y=tt[tt.length-1];if(Y&&Y.type===V.type){Y.t1=V.t1,Y.starts=Y.starts.concat(V.starts);return}tt.push({t0:V.t0,t1:V.t1,type:V.type,line:V.line,starts:V.starts.slice()})});var Lt=function(V){return V.type==="chart"||V.type==="climax"};for(k=1;k<tt.length-1;k++)!Lt(tt[k])&&tt[k-1].type==="chart"&&tt[k+1].type==="chart"&&tt[k].t1-tt[k].t0<Ct&&(tt[k-1].t1=tt[k+1].t1,tt.splice(k,2),k--);var Xt=function(V){return V&&(V.type==="lyric"||V.type==="calm"||V.type==="sing")};for(k=0;k<tt.length;k++){var Dt=tt[k];Dt.type!=="gap"||Dt.t1-Dt.t0>=$||(Xt(tt[k-1])?(tt[k-1].t1=Dt.t1,tt.splice(k,1),k--):Xt(tt[k+1])&&(tt[k+1].t0=Dt.t0,tt.splice(k,1),k--))}for(k=1;k<tt.length;k++)tt[k].type===tt[k-1].type&&tt[k].type!=="climax"&&(tt[k-1].t1=tt[k].t1,tt[k-1].starts=tt[k-1].starts.concat(tt[k].starts),tt.splice(k,1),k--);for(var ee=0,Qt=!0;Qt&&ee<200;ee++){for(Qt=!1,k=0;k<tt.length;k++){var Yt=tt[k];if(!(Lt(Yt)||Yt.t1-Yt.t0>=$||tt.length===1)){var ue=tt[k-1],ne=tt[k+1];ue&&!Lt(ue)?(ue.t1=Yt.t1,ue.starts=ue.starts.concat(Yt.starts)):ne&&!Lt(ne)?(ne.t0=Yt.t0,ne.starts=Yt.starts.concat(ne.starts)):ue?ue.t1=Yt.t1:ne.t0=Yt.t0,tt.splice(k,1),Qt=!0;break}}for(k=1;k<tt.length;k++)tt[k].type===tt[k-1].type&&tt[k].type!=="climax"&&(tt[k-1].t1=tt[k].t1,tt[k-1].starts=tt[k-1].starts.concat(tt[k].starts),tt.splice(k,1),k--,Qt=!0)}for(k=1;k<tt.length;k++){var le=P(tt[k].t0);le>tt[k-1].t0+.2&&le<tt[k].t1-.2?(tt[k-1].t1=le,tt[k].t0=le):tt[k].t0=tt[k-1].t1}var se=[];tt.forEach(function(V){if(Lt(V)||V.t1-V.t0<=K){se.push(Te(V,V.t0,V.t1,0));return}for(var Y=V.starts.map(P).filter(function(z){return z>V.t0+$-.001&&z<V.t1-$+.001}),ht=V.t0,E=0;V.t1-ht>K;){var y=Y.filter(function(z){return z>=ht+$-.001&&z<=ht+K+.001}),G=y.length?y[y.length-1]:P(ht+K);if(G<=ht+.5||V.t1-G<$*.75)break;se.push(Te(V,ht,G,E++)),ht=G}se.push(Te(V,ht,V.t1,E))});function Te(V,Y,ht,E){return{t0:Y,t1:ht,type:V.type,line:V.line,part:E}}var re=0,ce="",Ne=["pan","push","low"],Ae=[t.tunnel,t.lasers,t.eq,t.kaleido];se.forEach(function(V,Y){var ht,E,y="",G=(re>>1)%2,z;if(V.type==="chart")ht=E={m:"chart"};else if(V.type==="climax"){var H=j.some(function(rt){return rt.type==="chart"&&rt.t0<V.t1&&rt.t1>V.t0});ht={m:"crowd"},E=H?{m:"chart"}:{m:"vj",vj:t.burst},y="crane"}else if(V.type==="sing")z={m:"crowd"},y=V.part%2?"pan":"crane",ht=G?z:{m:"lyric"},E=G?{m:"lyric"}:z,re++;else if(V.type==="lyric"||V.type==="calm")z=re%2?{m:"vj",vj:V.type==="calm"?t.kaleido:Ae[(re>>1)%4]}:{m:"crowd"},ht=G?z:{m:"lyric"},E=G?{m:"lyric"}:z,re++;else if(V.type==="outro")ht={m:"crowd"},E={m:"vj",vj:t.eq},y="crane",V.part%2&&(ht={m:"vj",vj:t.kaleido},E={m:"crowd"},y="pan");else{var _t=V.type==="intro"?V.part%2?t.tunnel:t.kaleido:V.part%2?t.lasers:t.eq;ht=V.part%2?{m:"crowd"}:{m:"vj",vj:_t},E=V.part%2?{m:"vj",vj:_t}:{m:"crowd"}}(ht.m==="crowd"||E.m==="crowd")&&!y&&(y=Ne[h(Y*31+re)%3],y===ce&&(y=Ne[(Ne.indexOf(y)+1)%3])),y&&(ce=y);var bt=se[Y-1];V.tr=bt?V.type==="climax"?"flash":V.type==="chart"?"glitch":bt.type==="chart"||bt.type==="climax"?"wipe":V.type==="calm"||M.ballad?"fade":re%4===3?"wipe":"cut":"cut",V.L=ht,V.R=E,V.cam=y,V.looks=o[V.type==="lyric"&&(re>>1)%2?"lyric2":V.type]||o.idle});var X=[],Le=Math.min(20,B*.15),ve=function(V){var Y={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[V.type]||0,ht=(V.t0+V.t1)/2/B;return Y+(ht>.3&&ht<.75?1:0)+Math.min(1,(V.t1-V.t0)/K)*.5},Gt=se.map(function(V,Y){return{s:V,idx:Y}}).filter(function(V){var Y=V.s;return Y.type!=="climax"&&(Y.L.m==="crowd"||Y.R.m==="crowd")&&Y.t1-Y.t0>=Math.min($,4)&&Y.t0>=Le}).sort(function(V,Y){return ve(Y.s)-ve(V.s)||V.s.t0-Y.s.t0});if(Gt[0]&&X.push(Gt[0].idx),B>150){var et=Gt.filter(function(V){return Math.abs(V.s.t0-Gt[0].s.t0)>=60})[0];et&&X.push(et.idx)}return X.forEach(function(V){se[V].cam="you"}),{dur:B,segs:se,you:X.sort(function(V,Y){return V-Y})}}function d(M,T){var x=M.segs,w=0,N=x.length-1;if(!x.length)return-1;if(T<x[0].t0)return 0;for(;w<N;){var P=w+N+1>>1;x[P].t0<=T?w=P:N=P-1}return w}var _=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function S(M){var T=Math.floor(M/8),x=_[c(T,_.length)];return{key:T,t0:T*8,t1:T*8+8,type:"idle",L:x.L,R:x.R,cam:x.cam,tr:x.tr,line:-1,looks:o.idle}}function b(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:a(1),R:a(1),cam:"",tr:"fade",line:-1,looks:o.standby}}return{POP:i,VJ:t,LOOK:o,ROLES:l,lineEnd:u,kindOf:p,notes:v,plan:g,at:d,idle:S,standby:b}})});var Ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ld=0,Xh=1,cd=2;var Ka=1,hd=2,Ur=3,Ln=0,Dn=1,tn=2,Qi=0,Fr=1,Ge=2,qh=3,Yh=4,ud=5;var Vs=100,fd=101,dd=102,pd=103,md=104,gd=200,xd=201,vd=202,_d=203,Zh=204,Kh=205,yd=206,Md=207,Sd=208,bd=209,wd=210,Td=211,Ad=212,Ed=213,Cd=214,cl=0,hl=1,ul=2,yr=3,fl=4,dl=5,pl=6,ml=7,Wl=0,Rd=1,Pd=2,Ni=0,$h=1,Jh=2,jh=3,$a=4,Qh=5,tu=6,eu=7;var nu=300,Hs=301,Or=302,Xl=303,ql=304,li=1e3,Ii=1001,gl=1002,Cn=1003,Id=1004;var Ja=1005;var Rn=1006,Yl=1007;var ts=1008;var Zn=1009,iu=1010,su=1011,Br=1012,Zl=1013,bi=1014,di=1015,wi=1016,Kl=1017,$l=1018,Ws=1020,ru=35902,au=35899,ou=1021,lu=1022,Ti=1023,$i=1026,es=1027,Jl=1028,jl=1029,bs=1030,Ql=1031;var tc=1033,ja=33776,Qa=33777,to=33778,eo=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37488,cc=37489,no=37490,hc=37491,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,vc=37815,_c=37816,yc=37817,Mc=37818,Sc=37819,bc=37820,wc=37821,Tc=36492,Ac=36494,Ec=36495,Cc=36283,Rc=36284,io=36285,Pc=36286;var ga=2300,xl=2301,ol=2302,Lh=2303,Dh=2400,Nh=2401,Uh=2402;var Ld=3200;var zr=0,Dd=1,ns="",De="srgb",xa="srgb-linear",va="linear",We="srgb";var ll=7680;var Nd=519,Ud=512,Fd=513,Od=514,cu=515,Bd=516,zd=517,hu=518,uu=519,fu=35044;var du="300 es",oi=2e3,Mr=2001;function s0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function r0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=_a("canvas");return i.style.display="block",i}var Sf={},Sr=null;function ya(...i){let t="THREE."+i.shift();Sr?Sr("log",t,...i):console.log(t,...i)}function Gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Gd(i);let t="THREE."+i.shift();if(Sr)Sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Gd(i);let t="THREE."+i.shift();if(Sr)Sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ua(...i){let t=i.join(" ");t in Sf||(Sf[t]=!0,oe(...i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hd={[cl]:cl,[ul]:pl,[fl]:fl,[yr]:dl,[hl]:hl,[pl]:ul,[ml]:ml,[dl]:yr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,fa=Math.PI/180,br=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function pu(i,t){return(i%t+t)%t}function a0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function o0(i,t,e){return i!==t?(e-i)/(t-i):0}function da(i,t,e){return(1-e)*i+e*t}function l0(i,t,e,n){return da(i,t,1-Math.exp(-e*n))}function c0(i,t=1){return t-Math.abs(pu(i,t*2)-t)}function h0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function u0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function f0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function d0(i,t){return i+Math.random()*(t-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(bf=i);let t=bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function g0(i){return i*fa}function x0(i){return i*br}function v0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function y0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gu(i,t){if(t.constructor===Float32Array)return i;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xu(i,t){if(t.constructor===Float32Array)return i;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var sn={DEG2RAD:fa,RAD2DEG:br,generateUUID:is,clamp:Se,euclideanModulo:pu,mapLinear:a0,inverseLerp:o0,lerp:da,damp:l0,pingpong:c0,smoothstep:h0,smootherstep:u0,randInt:f0,randFloat:d0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:x0,isPowerOfTwo:v0,ceilPowerOfTwo:_0,floorPowerOfTwo:mu,setQuaternionFromProperEuler:y0,normalize:xu,denormalize:gu},bu=class bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bu.prototype.isVector2=!0;var Ot=bu,xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(p!==v||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+p*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let d=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);d=Math.sin(d*_)/S,o=Math.sin(o*_)/S,l=l*d+u*o,c=c*d+f*o,h=h*d+m*o,p=p*d+v*o}else{l=l*d+u*o,c=c*d+f*o,h=h*d+m*o,p=p*d+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*p+l*f-c*u,t[e+1]=l*m+h*u+c*p-o*f,t[e+2]=c*m+h*f+o*u-l*p,t[e+3]=h*m-o*p-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*f*m,this._y=c*f*p-u*h*m,this._z=c*h*m+u*f*p,this._w=c*h*p-u*f*m;break;case"YXZ":this._x=u*h*p+c*f*m,this._y=c*f*p-u*h*m,this._z=c*h*m-u*f*p,this._w=c*h*p+u*f*m;break;case"ZXY":this._x=u*h*p-c*f*m,this._y=c*f*p+u*h*m,this._z=c*h*m+u*f*p,this._w=c*h*p-u*f*m;break;case"ZYX":this._x=u*h*p-c*f*m,this._y=c*f*p+u*h*m,this._z=c*h*m-u*f*p,this._w=c*h*p+u*f*m;break;case"YZX":this._x=u*h*p+c*f*m,this._y=c*f*p+u*h*m,this._z=c*h*m-u*f*p,this._w=c*h*p-u*f*m;break;case"XZY":this._x=u*h*p-c*f*m,this._y=c*f*p-u*h*m,this._z=c*h*m+u*f*p,this._w=c*h*p+u*f*m;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wu=class wu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lh.copy(this).projectOnVector(t),this.sub(lh)}reflect(t){return this.sub(lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wu.prototype.isVector3=!0;var O=wu,lh=new O,wf=new xn,Tu=class Tu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],d=s[6],_=s[1],S=s[4],b=s[7],M=s[2],T=s[5],x=s[8];return r[0]=a*v+o*_+l*M,r[3]=a*g+o*S+l*T,r[6]=a*d+o*b+l*x,r[1]=c*v+h*_+p*M,r[4]=c*g+h*S+p*T,r[7]=c*d+h*b+p*x,r[2]=u*v+f*_+m*M,r[5]=u*g+f*S+m*T,r[8]=u*d+f*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*p+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=p*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(t,e)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-t)),this}translate(t,e){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Tu.prototype.isMatrix3=!0;var pe=Tu,ch=new pe,Tf=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let i={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===We&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===We&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xa]:{primaries:t,whitePoint:n,transfer:va,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:We,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var Ie=M0();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=_a("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S0=0,wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hh(s[a].image)):r.push(hh(s[a]))}else r=hh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var b0=0,uh=new O,Vn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=Rn,a=ts,o=Ti,l=Zn,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=is(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=nu;Vn.DEFAULT_ANISOTROPY=1;var Au=class Au{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(f+1)/2,M=(d+1)/2,T=(h+u)/4,x=(p+v)/4,w=(m+g)/4;return S>b&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=x/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(p-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Au.prototype.isVector4=!0;var ze=Au,_l=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ma=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Hl=class Hl{constructor(t,e,n,s,r,a,o,l,c,h,p,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,u,f,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,p,u,f,m,v,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=u,d[3]=f,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*p,m=o*h,v=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*p,m=c*h,v=c*p;e[0]=u+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*p,m=c*h,v=c*p;e[0]=u-v*o,e[4]=-a*p,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*p,m=o*h,v=o*p;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*p,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*p,e[8]=m*p+f,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*p+m,e[10]=u-v*p}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+v,e[5]=a*h,e[9]=f*p-m,e[2]=m*p-f,e[6]=o*h,e[10]=v*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(w0,t,T0)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),fs.crossVectors(n,jn),fs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),fs.crossVectors(n,jn)),fs.normalize(),Do.crossVectors(jn,fs),s[0]=fs.x,s[4]=Do.x,s[8]=jn.x,s[1]=fs.y,s[5]=Do.y,s[9]=jn.y,s[2]=fs.z,s[6]=Do.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],d=n[14],_=n[3],S=n[7],b=n[11],M=n[15],T=s[0],x=s[4],w=s[8],N=s[12],P=s[1],D=s[5],B=s[9],nt=s[13],R=s[2],$=s[6],K=s[10],j=s[14],vt=s[3],lt=s[7],xt=s[11],k=s[15];return r[0]=a*T+o*P+l*R+c*vt,r[4]=a*x+o*D+l*$+c*lt,r[8]=a*w+o*B+l*K+c*xt,r[12]=a*N+o*nt+l*j+c*k,r[1]=h*T+p*P+u*R+f*vt,r[5]=h*x+p*D+u*$+f*lt,r[9]=h*w+p*B+u*K+f*xt,r[13]=h*N+p*nt+u*j+f*k,r[2]=m*T+v*P+g*R+d*vt,r[6]=m*x+v*D+g*$+d*lt,r[10]=m*w+v*B+g*K+d*xt,r[14]=m*N+v*nt+g*j+d*k,r[3]=_*T+S*P+b*R+M*vt,r[7]=_*x+S*D+b*$+M*lt,r[11]=_*w+S*B+b*K+M*xt,r[15]=_*N+S*nt+b*j+M*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],d=t[15],_=l*f-c*u,S=o*f-c*p,b=o*u-l*p,M=a*f-c*h,T=a*u-l*h,x=a*p-o*h;return e*(v*_-g*S+d*b)-n*(m*_-g*M+d*T)+s*(m*S-v*M+d*x)-r*(m*b-v*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],d=t[15],_=e*o-n*a,S=e*l-s*a,b=e*c-r*a,M=n*l-s*o,T=n*c-r*o,x=s*c-r*l,w=h*v-p*m,N=h*g-u*m,P=h*d-f*m,D=p*g-u*v,B=p*d-f*v,nt=u*d-f*g,R=_*nt-S*B+b*D+M*P-T*N+x*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/R;return t[0]=(o*nt-l*B+c*D)*$,t[1]=(s*B-n*nt-r*D)*$,t[2]=(v*x-g*T+d*M)*$,t[3]=(u*T-p*x-f*M)*$,t[4]=(l*P-a*nt-c*N)*$,t[5]=(e*nt-s*P+r*N)*$,t[6]=(g*b-m*x-d*S)*$,t[7]=(h*x-u*b+f*S)*$,t[8]=(a*B-o*P+c*w)*$,t[9]=(n*P-e*B-r*w)*$,t[10]=(m*T-v*b+d*_)*$,t[11]=(p*b-h*T-f*_)*$,t[12]=(o*N-a*D-l*w)*$,t[13]=(e*D-n*N+s*w)*$,t[14]=(v*S-m*M-g*_)*$,t[15]=(h*M-p*S+u*_)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,f=r*h,m=r*p,v=a*h,g=a*p,d=o*p,_=l*c,S=l*h,b=l*p,M=n.x,T=n.y,x=n.z;return s[0]=(1-(v+d))*M,s[1]=(f+b)*M,s[2]=(m-S)*M,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(u+d))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+S)*x,s[9]=(g-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let c=1/a,h=1/o,p=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=p,_i.elements[9]*=p,_i.elements[10]*=p,e.setFromRotationMatrix(_i),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===oi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Mr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===oi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Mr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hl.prototype.isMatrix4=!0;var me=Hl,er=new O,_i=new me,w0=new O(0,0,0),T0=new O(1,1,1),fs=new O,Do=new O,jn=new O,Ef=new me,Cf=new xn,ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A0=0,Rf=new O,nr=new xn,Hi=new me,No=new O,ea=new O,E0=new O,C0=new xn,Pf=new O(1,0,0),If=new O(0,1,0),Lf=new O(0,0,1),Df={type:"added"},R0={type:"removed"},ir={type:"childadded",child:null},fh={type:"childremoved",child:null},on=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new ci,n=new xn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new pe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(If,t)}rotateZ(t){return this.rotateOnAxis(Lf,t)}translateOnAxis(t,e){return Rf.copy(t).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(If,t)}translateZ(t){return this.translateOnAxis(Lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?No.copy(t):No.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ea,No,this.up):Hi.lookAt(No,ea,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Hi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),ir.child=t,this.dispatchEvent(ir),ir.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R0),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,E0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new O(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=pu(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dh(a,r,t+1/3),this.g=dh(a,r,t),this.b=dh(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Ie.workingToColorSpace(Bn.copy(this),t),Math.round(Se(Bn.r*255,0,255))*65536+Math.round(Se(Bn.g*255,0,255))*256+Math.round(Se(Bn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=De){Ie.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Uo);let n=da(ds.h,Uo.h,e),s=da(ds.s,Uo.s,e),r=da(ds.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Ut;Ut.NAMES=Wd;var Sa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ba=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new O,Wi=new O,ph=new O,Xi=new O,sr=new O,rr=new O,Nf=new O,mh=new O,gh=new O,xh=new O,vh=new ze,_h=new ze,yh=new ze,Zi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),Wi.subVectors(n,e),ph.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(Wi),l=yi.dot(ph),c=Wi.dot(Wi),h=Wi.dot(ph),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vh.setScalar(0),_h.setScalar(0),yh.setScalar(0),vh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),Wi.subVectors(t,e),yi.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),yi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,n),rr.subVectors(r,n),mh.subVectors(t,n);let l=sr.dot(mh),c=rr.dot(mh);if(l<=0&&c<=0)return e.copy(n);gh.subVectors(t,s);let h=sr.dot(gh),p=rr.dot(gh);if(h>=0&&p<=h)return e.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(sr,a);xh.subVectors(t,r);let f=sr.dot(xh),m=rr.dot(xh);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(rr,o);let g=h*m-f*p;if(g<=0&&p-h>=0&&f-m>=0)return Nf.subVectors(r,s),o=(p-h)/(p-h+(f-m)),e.copy(s).addScaledVector(Nf,o);let d=1/(g+v+u);return a=v*d,o=u*d,e.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),Oo.subVectors(this.max,na),ar.subVectors(t.a,na),or.subVectors(t.b,na),lr.subVectors(t.c,na),ps.subVectors(or,ar),ms.subVectors(lr,or),Ns.subVectors(ar,lr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Ns.z,Ns.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Ns.z,0,-Ns.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Ns.y,Ns.x,0];return!Mh(e,ar,or,lr,Oo)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,ar,or,lr,Oo))?!1:(Bo.crossVectors(ps,ms),e=[Bo.x,Bo.y,Bo.z],Mh(e,ar,or,lr,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new O,new O,new O,new O,new O,new O,new O,new O],Mi=new O,Fo=new Li,ar=new O,or=new O,lr=new O,ps=new O,ms=new O,Ns=new O,na=new O,Oo=new O,Bo=new O,Us=new O;function Mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gn=new O,zo=new Ot,I0=0,In=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=t!==void 0?Ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.array)}};var wa=class extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}},L0=new Li,ia=new O,Sh=new O,Ji=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):L0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Sh)),this.expandByPoint(ia.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},D0=0,ai=new me,bh=new on,cr=new O,Qn=new Li,sa=new Li,En=new O,ln=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(s0(t)?Ta:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(Qn.min,sa.min),Qn.expandByPoint(En),En.addVectors(Qn.max,sa.max),Qn.expandByPoint(En)):(Qn.expandByPoint(sa.min),Qn.expandByPoint(sa.max))}Qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)En.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),En.add(cr)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new O,l[N]=new O;let h=new O,p=new O,u=new O,f=new Ot,m=new Ot,v=new Ot,g=new O,d=new O;function _(N,P,D){c[N]=c[P]=c[D]=1,h.fromBufferAttribute(n,N),p.fromBufferAttribute(n,P),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,D),p.sub(h),u.sub(h),m.sub(f),v.sub(f);let B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(g.copy(p).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(B),d.copy(u).multiplyScalar(m.x).addScaledVector(p,-v.x).multiplyScalar(B),o[N].add(g),o[P].add(g),o[D].add(g),l[N].add(d),l[P].add(d),l[D].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,P=S.length;N<P;++N){let D=S[N],B=D.start,nt=D.count;for(let R=B,$=B+nt;R<$;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new O,M=new O,T=new O,x=new O;function w(N){T.fromBufferAttribute(s,N),x.copy(T);let P=o[N];b.copy(P),b.sub(T.multiplyScalar(T.dot(P))).normalize(),M.crossVectors(x,P);let B=M.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,B)}for(let N=0,P=n.count;N<P;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,p=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let d=0;d<h;d++)u[m++]=c[f++]}return new In(u,h,p)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new O,Aa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.data.array)}},wh=new O,N0=new O,U0=new pe,ti=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(N0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||U0.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},F0=0,hi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Fr,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Kh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wn=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,ra=new O,ur=new O,fr=new O,dr=new Ot,aa=new Ot,Xd=new me,ko=new O,oa=new O,Go=new O,Ff=new Ot,Th=new Ot,Of=new Ot,Yn=class extends on{constructor(t=new Wn){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new ln;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ml(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Aa(n,3,0,!1)),hr.setAttribute("uv",new Aa(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new Ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vo(ko.set(-.5,-.5,0),fr,a,ur,s,r),Vo(oa.set(.5,-.5,0),fr,a,ur,s,r),Vo(Go.set(.5,.5,0),fr,a,ur,s,r),Ff.set(0,0),Th.set(1,0),Of.set(1,1);let o=t.ray.intersectTriangle(ko,oa,Go,!1,ra);if(o===null&&(Vo(oa.set(-.5,.5,0),fr,a,ur,s,r),Th.set(0,1),o=t.ray.intersectTriangle(ko,Go,oa,!1,ra),o===null))return;let l=t.ray.origin.distanceTo(ra);l<t.near||l>t.far||e.push({distance:l,point:ra.clone(),uv:Zi.getInterpolation(ra,ko,oa,Go,Ff,Th,Of,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Vo(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(aa.x=r*dr.x-s*dr.y,aa.y=s*dr.x+r*dr.y):aa.copy(dr),i.copy(t),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(Xd)}var Yi=new O,Ah=new O,Ho=new O,Wo=new O,xs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ah.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=Wo.dot(this.direction),l=-Wo.dot(Ho),c=Wo.lengthSq(),h=Math.abs(1-a*a),p,u,f,m;if(h>0)if(p=a*l-o,u=a*o-l,m=r*h,p>=0)if(u>=-m)if(u<=m){let v=1/h;p*=v,u*=v,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-m?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c):u<=m?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ah).addScaledVector(Ho,u),f}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,d=n.x-a.x,_=n.y-a.y,S=n.z-a.z,b=Math.abs(l),M=Math.abs(c),T=Math.abs(h),x,w,N,P,D,B,nt,R,$,K,j,vt;if(b>=M&&b>=T?(N=l,B=p,$=m,vt=d,l>=0?(x=c,w=h,P=u,D=f,nt=v,R=g,K=_,j=S):(x=h,w=c,P=f,D=u,nt=g,R=v,K=S,j=_)):M>=T?(N=c,B=u,$=v,vt=_,c>=0?(x=h,w=l,P=f,D=p,nt=g,R=m,K=S,j=d):(x=l,w=h,P=p,D=f,nt=m,R=g,K=d,j=S)):(N=h,B=f,$=g,vt=S,h>=0?(x=l,w=c,P=p,D=u,nt=m,R=v,K=d,j=_):(x=c,w=l,P=u,D=p,nt=v,R=m,K=_,j=d)),N===0)return null;let lt=x/N,xt=w/N,k=1/N,At=P-lt*B,Et=D-xt*B,Q=nt-lt*$,it=R-xt*$,wt=K-lt*vt,Ct=j-xt*vt,tt=wt*it-Ct*Q,Lt=At*Ct-Et*wt,Xt=Q*Et-it*At;if(s){if(tt<0||Lt<0||Xt<0)return null}else if((tt<0||Lt<0||Xt<0)&&(tt>0||Lt>0||Xt>0))return null;let Dt=tt+Lt+Xt;if(Dt===0)return null;let ee=k*(tt*B+Lt*$+Xt*vt);return(Dt>0?ee<0:ee>0)?null:this.at(ee/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bf=new me,Fs=new xs,Xo=new Ji,zf=new O,qo=new O,Yo=new O,Zo=new O,Eh=new O,Ko=new O,kf=new O,$o=new O,qt=class extends on{constructor(t=new ln,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Eh.fromBufferAttribute(p,t),a?Ko.addScaledVector(Eh,h):Ko.addScaledVector(Eh.sub(e),h))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(Xo.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Xo,zf)===null||Fs.origin.distanceToSquared(zf)>(t.far-t.near)**2))&&(Bf.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],d=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,M=S;b<M;b+=3){let T=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);s=Jo(this,d,t,n,c,h,p,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,d=v;g<d;g+=3){let _=o.getX(g),S=o.getX(g+1),b=o.getX(g+2);s=Jo(this,a,t,n,c,h,p,_,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],d=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,M=S;b<M;b+=3){let T=b,x=b+1,w=b+2;s=Jo(this,d,t,n,c,h,p,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,d=v;g<d;g+=3){let _=g,S=g+1,b=g+2;s=Jo(this,a,t,n,c,h,p,_,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function O0(i,t,e,n,s,r,a,o){let l;if(t.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ln,o),l===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:i}}function Jo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,qo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,Zo);let h=O0(i,t,e,n,qo,Yo,Zo,kf);if(h){let p=new O;Zi.getBarycoord(kf,qo,Yo,Zo,p),s&&(h.uv=Zi.getInterpolatedAttribute(s,o,l,c,p,new Ot)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,o,l,c,p,new Ot)),a&&(h.normal=Zi.getInterpolatedAttribute(a,o,l,c,p,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Zi.getNormal(qo,Yo,Zo,u.normal),h.face=u,h.barycoord=p}return h}var Bs=class extends Vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Cn,h=Cn,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class extends In{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new me,Gf=new me,jo=[],Vf=new Li,B0=new me,la=new qt,ca=new Ji,ui=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,B0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Vf.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),ca.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Gf.multiplyMatrices(n,pr),la.matrixWorld=Gf,la.raycast(t,jo);for(let a=0,o=jo.length;a<o;a++){let l=jo[a];l.instanceId=r,l.object=this,e.push(l)}jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,Jl,di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new Ji,z0=new Ot(.5,.5),Qo=new O,Di=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],d=r[11],_=r[12],S=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,d-m,M-_).normalize(),s[1].setComponents(c+a,f+h,d+m,M+_).normalize(),s[2].setComponents(c+o,f+p,d+v,M+S).normalize(),s[3].setComponents(c-o,f-p,d-v,M-S).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,f-u,d-g,M-b).normalize();else if(s[4].setComponents(c-l,f-u,d-g,M-b).normalize(),e===oi)s[5].setComponents(c+l,f+u,d+g,M+b).normalize();else if(e===Mr)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=z0.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hf=new me,Sl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Hf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Er=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wf=new me,Fh=new xs,tl=new Ji,el=new O,zs=class extends on{constructor(t=new ln,e=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,t.ray.intersectsSphere(tl)===!1)return;Wf.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(Wf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,v=f;m<v;m++){let g=c.getX(m);el.fromBufferAttribute(p,g),Xf(el,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let m=u,v=f;m<v;m++)el.fromBufferAttribute(p,m),Xf(el,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xf(i,t,e,n,s,r,a){let o=Fh.distanceSqToPoint(i);if(o<e){let l=new O;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ea=class extends Vn{constructor(t=[],e=Hs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qe=class extends Vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Vn{constructor(t,e,n=bi,s,r,a,o=Cn,l=Cn,c,h=$i,p=1){if(h!==$i&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends ji{constructor(t,e=bi,n=Hs,s,r,a=Cn,o=Cn,l,c=$i){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ra=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(p,2));function m(v,g,d,_,S,b,M,T,x,w,N){let P=b/x,D=M/w,B=b/2,nt=M/2,R=T/2,$=x+1,K=w+1,j=0,vt=0,lt=new O;for(let xt=0;xt<K;xt++){let k=xt*D-nt;for(let At=0;At<$;At++){let Et=At*P-B;lt[v]=Et*_,lt[g]=k*S,lt[d]=R,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[g]=0,lt[d]=T>0?1:-1,h.push(lt.x,lt.y,lt.z),p.push(At/x),p.push(1-xt/w),j+=1}}for(let xt=0;xt<w;xt++)for(let k=0;k<x;k++){let At=u+k+$*xt,Et=u+k+$*(xt+1),Q=u+(k+1)+$*(xt+1),it=u+(k+1)+$*xt;l.push(At,Et,it),l.push(Et,Q,it),vt+=6}o.addGroup(f,vt,N),f+=vt,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cn=class i extends ln{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],f=[],m=0,v=[],g=n/2,d=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(f,2));function _(){let b=new O,M=new O,T=0,x=(e-t)/n;for(let w=0;w<=r;w++){let N=[],P=w/r,D=P*(e-t)+t;for(let B=0;B<=s;B++){let nt=B/s,R=nt*l+o,$=Math.sin(R),K=Math.cos(R);M.x=D*$,M.y=-P*n+g,M.z=D*K,p.push(M.x,M.y,M.z),b.set($,x,K).normalize(),u.push(b.x,b.y,b.z),f.push(nt,1-P),N.push(m++)}v.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let P=v[N][w],D=v[N+1][w],B=v[N+1][w+1],nt=v[N][w+1];(t>0||N!==0)&&(h.push(P,D,nt),T+=3),(e>0||N!==r-1)&&(h.push(D,B,nt),T+=3)}c.addGroup(d,T,0),d+=T}function S(b){let M=m,T=new Ot,x=new O,w=0,N=b===!0?t:e,P=b===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,g*P,0),u.push(0,P,0),f.push(.5,.5),m++;let D=m;for(let B=0;B<=s;B++){let R=B/s*l+o,$=Math.cos(R),K=Math.sin(R);x.x=N*K,x.y=g*P,x.z=N*$,p.push(x.x,x.y,x.z),u.push(0,P,0),T.x=$*.5+.5,T.y=K*.5*P+.5,f.push(T.x,T.y),m++}for(let B=0;B<s;B++){let nt=M+B,R=D+B;b===!0?h.push(R,R+1,nt):h.push(R+1,R,nt),w+=3}c.addGroup(d,w,b===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pa=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new me;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*p+this.aX,c=u*p+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bl=class extends Cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+p)+(l-o)/p;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qf=new O,Yf=new O,Ch=new vu,Rh=new vu,Ph=new vu,wl=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Yf.subVectors(s[0],s[1]).add(s[0]),c=Yf);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Ch.initNonuniformCatmullRom(c.x,p.x,u.x,h.x,m,v,g),Rh.initNonuniformCatmullRom(c.y,p.y,u.y,h.y,m,v,g),Ph.initNonuniformCatmullRom(c.z,p.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,p.x,u.x,h.x,this.tension),Rh.initCatmullRom(c.y,p.y,u.y,h.y,this.tension),Ph.initCatmullRom(c.z,p.z,u.z,h.z,this.tension));return n.set(Ch.calc(l),Rh.calc(l),Ph.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function k0(i,t){let e=1-i;return e*e*t}function G0(i,t){return 2*(1-i)*i*t}function V0(i,t){return i*i*t}function pa(i,t,e,n){return k0(i,t)+G0(i,e)+V0(i,n)}function H0(i,t){let e=1-i;return e*e*e*t}function W0(i,t){let e=1-i;return 3*e*e*i*t}function X0(i,t){return 3*(1-i)*i*i*t}function q0(i,t){return i*i*i*t}function ma(i,t,e,n,s){return H0(i,t)+W0(i,e)+X0(i,n)+q0(i,s)}var Ia=class extends ei{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends ei{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y),ma(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends ei{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends ei{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends ei{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends ei{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y),pa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Zf(o,l.x,c.x,h.x,p.x),Zf(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Kf=Object.freeze({__proto__:null,ArcCurve:bl,CatmullRomCurve3:wl,CubicBezierCurve:Ia,CubicBezierCurve3:Tl,EllipseCurve:Cr,LineCurve:La,LineCurve3:Al,QuadraticBezierCurve:Da,QuadraticBezierCurve3:El,SplineCurve:Na}),Cl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Kf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ua=class extends Cl{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new La(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Da(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ia(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Cr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rr=class extends Ua{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ua().fromJSON(s))}return this}};function Y0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=j0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>p&&(p=m)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Fa(r,a,e,o,l,c,0),a}function qd(i,t,e,n,s){let r;if(s===cg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$f(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$f(a/n|0,i[a],i[a+1],r);return r&&Pr(r,r.next)&&(Ba(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||an(e.prev,e,e.next)===0)){if(Ba(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ig(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?K0(i,n,s,r):Z0(i)){t.push(l.i,i.i,c.i),Ba(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$0(ks(i),t),Fa(i,t,e,n,s,r,2)):a===2&&J0(i,t,e,n,s,r):Fa(ks(i),t,e,n,s,r,1);break}}}function Z0(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=p&&m.y<=f&&ha(s,o,r,l,a,c,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function K0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,p,u),v=Math.max(o,l,c),g=Math.max(h,p,u),d=Oh(f,m,t,e,n),_=Oh(v,g,t,e,n),S=i.prevZ,b=i.nextZ;for(;S&&S.z>=d&&b&&b.z<=_;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&ha(o,h,l,p,c,u,S.x,S.y)&&an(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ha(o,h,l,p,c,u,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=d;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&ha(o,h,l,p,c,u,S.x,S.y)&&an(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ha(o,h,l,p,c,u,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Pr(n,s)&&Zd(n,e,e.next,s)&&Oa(n,s)&&Oa(s,n)&&(t.push(n.i,e.i,s.i),Ba(e),Ba(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function J0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ag(a,o)){let l=Kd(a,o);a=ks(a,a.next),l=ks(l,l.next),Fa(a,t,e,n,s,r,0),Fa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function j0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=qd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rg(c))}s.sort(Q0);for(let r=0;r<s.length;r++)e=tg(s[r],e);return e}function Q0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function tg(i,t){let e=eg(i,t);if(!e)return t;let n=Kd(e,i);return ks(n,n.next),ks(e,e.next)}function eg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Oa(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&ng(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function ng(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function ig(i,t,e,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sg(s)}function sg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ha(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Yd(i,t,e,n,s,r,a,o)}function ag(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!og(i,t)&&(Oa(i,t)&&Oa(t,i)&&lg(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Pr(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function Zd(i,t,e,n){let s=il(an(i,t,e)),r=il(an(i,t,n)),a=il(an(e,n,i)),o=il(an(e,n,t));return!!(s!==r&&a!==o||s===0&&nl(i,e,t)||r===0&&nl(i,n,t)||a===0&&nl(e,i,n)||o===0&&nl(e,t,n))}function nl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function il(i){return i>0?1:i<0?-1:0}function og(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oa(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function lg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kd(i,t){let e=Bh(i.i,i.x,i.y),n=Bh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $f(i,t,e,n){let s=Bh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zh=class{static triangulate(t,e,n=2){return Y0(t,e,n)}},_r=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jf(t),jf(n,t);let a=t.length;e.forEach(Jf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,jf(n,e[l]);let o=zh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var be=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=e/l,f=[],m=[],v=[],g=[];for(let d=0;d<h;d++){let _=d*u-a;for(let S=0;S<c;S++){let b=S*p-r;m.push(b,-_,0),v.push(0,0,1),g.push(S/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let S=_+c*d,b=_+c*(d+1),M=_+1+c*(d+1),T=_+1+c*d;f.push(S,b,T),f.push(b,M,T)}this.setIndex(f),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var za=class i extends ln{constructor(t=new Rr([new Ot(0,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2));function c(h){let p=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;_r.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,d=m.length;g<d;g++){let _=m[g];_r.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=_r.triangulateShape(f,m);for(let g=0,d=m.length;g<d;g++){let _=m[g];f=f.concat(_)}for(let g=0,d=f.length;g<d;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,d=v.length;g<d;g++){let _=v[g],S=_[0]+p,b=_[1]+p,M=_[2]+p;n.push(S,b,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function hg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ka=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new O,u=new O,f=[],m=[],v=[],g=[];for(let d=0;d<=n;d++){let _=[],S=d/n,b=a+S*o,M=t*Math.cos(b),T=Math.sqrt(t*t-M*M),x=0;d===0&&a===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let N=w/e,P=s+N*r;p.x=-T*Math.cos(P),p.y=M,p.z=T*Math.sin(P),m.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),g.push(N+x,1-S),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let S=h[d][_+1],b=h[d][_],M=h[d+1][_],T=h[d+1][_+1];(d!==0||a>0)&&f.push(S,b,T),(d!==n-1||l<Math.PI)&&f.push(b,M,T)}this.setIndex(f),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(v,3)),this.setAttribute("uv",new Ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qf(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var $d={clone:Xs,merge:zn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rl=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mn=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dn=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pl=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gs=class extends hi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ut(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,o=2*e-n;break;case Uh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=t,l=2*n-e;break;case Uh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,d=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,S=(-1-f)*g+(1.5+f)*v+.5*m,b=f*g-f*v;for(let M=0;M!==o;++M)r[M]=d*a[h+M]+_*a[c+M]+S*a[l+M]+b*a[p+M];return r}},Dl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},Nl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ul=class extends vs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],d=f*u+m*2,_=p[d],S=p[d+1],b=t*u+m*2,M=h[b],T=h[b+1],x=mg(n,e,_,M,s);r[m]=Jd(x,v,S,T,g)}return r}};function Jd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Jd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sl(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break;case Lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sl(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sl(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){he("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&r0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,f=p+n;for(let m=0;m!==n;++m){let v=e[p+m];if(v!==e[u+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=xl;var _s=class extends ni{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ga;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Fl.prototype.ValueTypeName="color";var Ol=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="number";var Bl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ni{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ga;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],m=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new kl,Gl=class{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Va=class extends Ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ih=new me,nd=new O,id=new O,Ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(nd),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rl=new O,al=new xn,Pi=new O,Wa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rl,al,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(rl,al,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new O,sd=new Ot,rd=new Ot,yn=class extends Wa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return br*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,sd,rd),e.subVectors(rd,sd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kh=class extends Ha{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Xa=class extends Ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qa=class extends Wa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends Ha{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fi=class extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,xr=1,Dr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new yn(gr,xr,t,e);r.layers=this.layers,this.add(r);let a=new yn(gr,xr,t,e);a.layers=this.layers,this.add(a);let o=new yn(gr,xr,t,e);o.layers=this.layers,this.add(o);let l=new yn(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new yn(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",gg=new RegExp("["+yu+"]","g"),Mu="[^"+yu+"]",xg="[^"+yu.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",Mu),_g=/(WCOD+)?/.source.replace("WCOD",xg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Sg=new RegExp("^"+vg+_g+yg+Mg+"$"),bg=["material","materials","bones","map"],Vh=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=Sg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Vh;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var ad=new me,Ya=class{constructor(t,e,n=0,s=1/0){this.ray=new xs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(t,e=!0,n=[]){return Hh(t,this,n,e),n.sort(od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hh(t[s],this,n,e);return n.sort(od),n}};function od(i,t){return i.distance-t.distance}function Hh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hh(r[a],t,e,!0)}}var Nr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eu=class Eu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Eu.prototype.isMatrix2=!0;var Wh=Eu;var Za=class extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Su(i,t,e,n){let s=wg(n);switch(e){case ou:return i*t;case Jl:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case lu:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case ac:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oc:case no:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ac:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case io:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(i){switch(i){case Zn:case iu:return{byteLength:1,components:1};case Br:case su:case wi:return{byteLength:2,components:1};case Kl:case $l:return{byteLength:2,components:4};case bi:case Zl:case di:return{byteLength:4,components:1};case ru:case au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ag(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<p.length;f++){let m=p[u],v=p[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,p[u]=v)}p.length=u+1;for(let f=0,m=p.length;f<m;f++){let v=p[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vx=`#ifdef USE_ENVMAP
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
#endif`,_x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
}`,Tx=`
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform float backgroundBlurriness;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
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
}`,Dv=`#if DEPTH_PACKING == 3200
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
}`,Nv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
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
}`,zv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,Zv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,jv=`#define TOON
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
}`,Qv=`#define TOON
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
}`,t_=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Eg,alphahash_pars_fragment:Cg,alphamap_fragment:Rg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:zg,iridescence_fragment:kg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:Kg,common:$g,defaultnormal_vertex:Jg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ax,envmap_pars_vertex:ox,envmap_physical_pars_fragment:vx,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:_x,lights_toon_pars_fragment:yx,lights_phong_fragment:Mx,lights_phong_pars_fragment:Sx,lights_physical_fragment:bx,lights_physical_pars_fragment:wx,lights_fragment_begin:Tx,lights_fragment_maps:Ax,lights_fragment_end:Ex,lightprobes_pars_fragment:Cx,logdepthbuf_fragment:Rx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Ux,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Bx,morphinstance_vertex:zx,morphcolor_vertex:kx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Hx,normal_fragment_begin:Wx,normal_fragment_maps:Xx,normal_pars_fragment:qx,normal_pars_vertex:Yx,normal_vertex:Zx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:tv,packing:ev,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:rv,roughnessmap_fragment:av,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:hv,shadowmask_pars_fragment:uv,skinbase_vertex:fv,skinning_pars_vertex:dv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:xv,tonemapping_fragment:vv,tonemapping_pars_fragment:_v,transmission_fragment:yv,transmission_pars_fragment:Mv,uv_pars_fragment:Sv,uv_pars_vertex:bv,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Av,background_frag:Ev,backgroundCube_vert:Cv,backgroundCube_frag:Rv,cube_vert:Pv,cube_frag:Iv,depth_vert:Lv,depth_frag:Dv,distance_vert:Nv,distance_frag:Uv,equirect_vert:Fv,equirect_frag:Ov,linedashed_vert:Bv,linedashed_frag:zv,meshbasic_vert:kv,meshbasic_frag:Gv,meshlambert_vert:Vv,meshlambert_frag:Hv,meshmatcap_vert:Wv,meshmatcap_frag:Xv,meshnormal_vert:qv,meshnormal_frag:Yv,meshphong_vert:Zv,meshphong_frag:Kv,meshphysical_vert:$v,meshphysical_frag:Jv,meshtoon_vert:jv,meshtoon_frag:Qv,points_vert:t_,points_frag:e_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},Wt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Fi={basic:{uniforms:zn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:zn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:zn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:zn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:zn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:zn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:zn([Wt.points,Wt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:zn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:zn([Wt.common,Wt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:zn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:zn([Wt.sprite,Wt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:zn([Wt.common,Wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:zn([Wt.lights,Wt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Fi.physical={uniforms:zn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var Lc={r:0,b:0,g:0},a_=new me,Mp=new pe;Mp.set(-1,0,0,0,1,0,0,0,1);function o_(i,t,e,n,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let b=_.backgroundBlurriness>0;S=t.get(S,b)}return S}function m(_){let S=!1,b=f(_);b===null?g(a,o):b&&b.isColor&&(g(b,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,S){let b=f(S);b&&b.isCubeTexture?(c===void 0&&(c=new qt(new Fe(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Xs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=Ie.getTransfer(b.colorSpace)!==We,(h!==b||p!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,p=b.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new qt(new be(2,2),new Re({name:"BackgroundMaterial",uniforms:Xs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(b.colorSpace)!==We,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,p=b.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,S){_.getRGB(Lc,_u(i)),e.buffers.color.setClear(Lc.r,Lc.g,Lc.b,S,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:v,dispose:d}}function l_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,B,nt,R,$){let K=!1,j=p(D,R,nt,B);r!==j&&(r=j,c(r.object)),K=f(D,R,nt,$),K&&m(D,R,nt,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(D,B,nt,R),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function p(D,B,nt,R){let $=R.wireframe===!0,K=n[B.id];K===void 0&&(K={},n[B.id]=K);let j=D.isInstancedMesh===!0?D.id:0,vt=K[j];vt===void 0&&(vt={},K[j]=vt);let lt=vt[nt.id];lt===void 0&&(lt={},vt[nt.id]=lt);let xt=lt[$];return xt===void 0&&(xt=u(l()),lt[$]=xt),xt}function u(D){let B=[],nt=[],R=[];for(let $=0;$<e;$++)B[$]=0,nt[$]=0,R[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:nt,attributeDivisors:R,object:D,attributes:{},index:null}}function f(D,B,nt,R){let $=r.attributes,K=B.attributes,j=0,vt=nt.getAttributes();for(let lt in vt)if(vt[lt].location>=0){let k=$[lt],At=K[lt];if(At===void 0&&(lt==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),lt==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),k===void 0||k.attribute!==At||At&&k.data!==At.data)return!0;j++}return r.attributesNum!==j||r.index!==R}function m(D,B,nt,R){let $={},K=B.attributes,j=0,vt=nt.getAttributes();for(let lt in vt)if(vt[lt].location>=0){let k=K[lt];k===void 0&&(lt==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),lt==="instanceColor"&&D.instanceColor&&(k=D.instanceColor));let At={};At.attribute=k,k&&k.data&&(At.data=k.data),$[lt]=At,j++}r.attributes=$,r.attributesNum=j,r.index=R}function v(){let D=r.newAttributes;for(let B=0,nt=D.length;B<nt;B++)D[B]=0}function g(D){d(D,0)}function d(D,B){let nt=r.newAttributes,R=r.enabledAttributes,$=r.attributeDivisors;nt[D]=1,R[D]===0&&(i.enableVertexAttribArray(D),R[D]=1),$[D]!==B&&(i.vertexAttribDivisor(D,B),$[D]=B)}function _(){let D=r.newAttributes,B=r.enabledAttributes;for(let nt=0,R=B.length;nt<R;nt++)B[nt]!==D[nt]&&(i.disableVertexAttribArray(nt),B[nt]=0)}function S(D,B,nt,R,$,K,j){j===!0?i.vertexAttribIPointer(D,B,nt,$,K):i.vertexAttribPointer(D,B,nt,R,$,K)}function b(D,B,nt,R){v();let $=R.attributes,K=nt.getAttributes(),j=B.defaultAttributeValues;for(let vt in K){let lt=K[vt];if(lt.location>=0){let xt=$[vt];if(xt===void 0&&(vt==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),vt==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor)),xt!==void 0){let k=xt.normalized,At=xt.itemSize,Et=t.get(xt);if(Et===void 0)continue;let Q=Et.buffer,it=Et.type,wt=Et.bytesPerElement,Ct=it===i.INT||it===i.UNSIGNED_INT||xt.gpuType===Zl;if(xt.isInterleavedBufferAttribute){let tt=xt.data,Lt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Xt=xt.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let Dt=0;Dt<lt.locationSize;Dt++)d(lt.location+Dt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Dt=0;Dt<lt.locationSize;Dt++)g(lt.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Dt=0;Dt<lt.locationSize;Dt++)S(lt.location+Dt,At/lt.locationSize,it,k,Lt*wt,(Xt+At/lt.locationSize*Dt)*wt,Ct)}else{if(xt.isInstancedBufferAttribute){for(let tt=0;tt<lt.locationSize;tt++)d(lt.location+tt,xt.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let tt=0;tt<lt.locationSize;tt++)g(lt.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let tt=0;tt<lt.locationSize;tt++)S(lt.location+tt,At/lt.locationSize,it,k,At*wt,At/lt.locationSize*tt*wt,Ct)}}else if(j!==void 0){let k=j[vt];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(lt.location,k);break;case 3:i.vertexAttrib3fv(lt.location,k);break;case 4:i.vertexAttrib4fv(lt.location,k);break;default:i.vertexAttrib1fv(lt.location,k)}}}}_()}function M(){N();for(let D in n){let B=n[D];for(let nt in B){let R=B[nt];for(let $ in R){let K=R[$];for(let j in K)h(K[j].object),delete K[j];delete R[$]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let nt in B){let R=B[nt];for(let $ in R){let K=R[$];for(let j in K)h(K[j].object),delete K[j];delete R[$]}}delete n[D.id]}function x(D){for(let B in n){let nt=n[B];for(let R in nt){let $=nt[R];if($[D.id]===void 0)continue;let K=$[D.id];for(let j in K)h(K[j].object),delete K[j];delete $[D.id]}}}function w(D){for(let B in n){let nt=n[B],R=D.isInstancedMesh===!0?D.id:0,$=nt[R];if($!==void 0){for(let K in $){let j=$[K];for(let vt in j)h(j[vt].object),delete j[vt];delete $[K]}delete nt[R],Object.keys(nt).length===0&&delete n[B]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function c_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function h_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ti&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==di&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:b,maxSamples:M,samples:T}}function u_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,f){let m=p.clippingPlanes,v=p.clipIntersection,g=p.clipShadows,d=i.get(p);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,S=_*4,b=d.clippingState||null;l.value=b,b=h(m,u,S,f);for(let M=0;M!==S;++M)b[M]=e[M];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,u,f,m){let v=p!==null?p.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let d=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,b=f;S!==v;++S,b+=4)a.copy(p[S]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ao=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Qi});r.uniforms.tEquirect.value=e;let a=new qt(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=Rn),new Dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qd=256,f_=3,d_=20,Sp=256,bp=16,p_=3,m_=new O,g_=new Ut,Nc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new qt(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=m_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(g_));let g=new Dr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qd,mu(t))}_fromTexture(t,e){t.mapping===Hs||t.mapping===Or?this._setSize(t.image.length===0?Qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tp(t,!1,!1),n=Math.log2(t)-f_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hs||t.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=v_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-p_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=__());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function tp(i,t,e){return new ao(i,{minFilter:ts,generateMipmaps:t,type:wi,colorSpace:xa,depthBuffer:e})}function oo(i,t,e){return new Re({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:Dn,blending:Qi,depthTest:!1,depthWrite:!1})}function x_(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function v_(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bp}},`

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
	`)}function __(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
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
	`)}function ep(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Xl||f===ql)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ao(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Xl||f===ql,v=f===Hs||f===Or;if(m||v){let g=e.get(u),d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Nc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Nc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Xl?u.mapping=Hs:f===ql&&(u.mapping=Or),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function M_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ua("WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function p(m){let v=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let _=v!==null?v.array.length:g.array.length/3-1,S=g.count>=65535?Ta:wa,b=new S(Math.ceil(_/3)*6,1),M=b.array;if(v!==null){let x=v.array;d=v.version;for(let w=0,N=0;w<_;w+=3){let P=x[w+0],D=x[w+1],B=x[w+2];M[N++]=P,M[N++]=D,M[N++]=D,M[N++]=B,M[N++]=B,M[N++]=P}}else{d=g.version;for(let x=0,w=0;x<_;x+=3){let N=x+0,P=x+1,D=x+2;M[w++]=N,M[w++]=P,M[w++]=P,M[w++]=D,M[w++]=D,M[w++]=N}}b.version=d;let T=r.get(m);T&&t.remove(T),r.set(m,b)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&p(m)}else p(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function b_(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),e.update(u,n,f))}function h(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T_(i,t,e){let n=new WeakMap,s=new ze;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let b=o.attributes.position.count*S,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*M*4*p),x=new Ma(T,b,M,p);x.type=di,x.needsUpdate=!0;let w=S*4;for(let P=0;P<p;P++){let D=g[P],B=d[P],nt=_[P],R=b*M*4*P;for(let $=0;$<D.count;$++){let K=$*w;f===!0&&(s.fromBufferAttribute(D,$),T[R+K+0]=s.x,T[R+K+1]=s.y,T[R+K+2]=s.z,T[R+K+3]=0),m===!0&&(s.fromBufferAttribute(B,$),T[R+K+4]=s.x,T[R+K+5]=s.y,T[R+K+6]=s.z,T[R+K+7]=0),v===!0&&(s.fromBufferAttribute(nt,$),T[R+K+8]=s.x,T[R+K+9]=s.y,T[R+K+10]=s.z,T[R+K+11]=nt.itemSize===4?s.w:1)}}u={count:p,texture:x,size:new Ot(b,M)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function A_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var E_={[$h]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[tu]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};function C_(i,t,e,n,s,r){let a=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ln;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let p=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new qt(h,p),f=new qa(-1,1,1,-1,0,1),m=null,v=null,g=!1,d,_=null,S=[],b=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),l!==null&&l.setSize(M,T);for(let x=0;x<S.length;x++){let w=S[x];w.setSize&&w.setSize(M,T)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let T=a.width,x=a.height;S.length>0&&o===null&&(o=new Hn(T,x,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(T,x,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(N=>N.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ji(T,x),r===!0&&(c.format=es,c.type=Ws)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let N=0;N<S.length;N++){let P=S[N];P.setSize&&P.setSize(T,x),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,T){if(g||M.toneMapping===Ni&&S.length===0)return!1;if(_=T,T!==null){let x=T.width,w=T.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return b===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=Ni,!0},this.hasRenderPass=function(){return b},this.end=function(M,T){M.toneMapping=d,g=!0;let x=a,w=o;for(let N=0;N<S.length;N++){let P=S[N];P.enabled!==!1&&(P.render(M,w,x,T),P.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,p.defines={},Ie.getTransfer(m)===We&&(p.defines.SRGB_TRANSFER="");let N=E_[v];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var wp=new Vn,Tp=new ji(1,1),Ap=new Ca(1),Ep=new Ma,Cp=new yl,Rp=new Ea,ip=[],sp=[],rp=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function Gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ip[s];if(r===void 0&&(r=new Float32Array(s),ip[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fc(i,t){let e=sp[t];e===void 0&&(e=new Int32Array(t),sp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;op.set(n),i.uniformMatrix2fv(this.addr,!1,op),bn(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),bn(e,n)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;rp.set(n),i.uniformMatrix4fv(this.addr,!1,rp),bn(e,n)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Oc(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(Tp):r=wp,e.setTexture2D(t||r,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cp,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(Ap):r=Rp,e.setTextureCube(t||r,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ep,s)}function Z_(i){switch(i){case 5126:return R_;case 35664:return P_;case 35665:return I_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return k_;case 36294:return G_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function K_(i,t){i.uniform1fv(this.addr,t)}function $_(i,t){let e=Gr(t,this.size,2);i.uniform2fv(this.addr,e)}function J_(i,t){let e=Gr(t,this.size,3);i.uniform3fv(this.addr,e)}function j_(i,t){let e=Gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Q_(i,t){let e=Gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ty(i,t){let e=Gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ey(i,t){let e=Gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ny(i,t){i.uniform1iv(this.addr,t)}function iy(i,t){i.uniform2iv(this.addr,t)}function sy(i,t){i.uniform3iv(this.addr,t)}function ry(i,t){i.uniform4iv(this.addr,t)}function ay(i,t){i.uniform1uiv(this.addr,t)}function oy(i,t){i.uniform2uiv(this.addr,t)}function ly(i,t){i.uniform3uiv(this.addr,t)}function cy(i,t){i.uniform4uiv(this.addr,t)}function hy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Oc(Tp):a=wp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function uy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cp,r[a])}function fy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oc(Ap):a=Rp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ep,r[a])}function py(i){switch(i){case 5126:return K_;case 35664:return $_;case 35665:return J_;case 35666:return j_;case 35674:return Q_;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return ay;case 36294:return oy;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}var Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z_(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=py(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function lp(i,t){i.seq.push(t),i.map[t.id]=t}function my(i,t,e){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lp(e,c===void 0?new Pu(o,i,t):new Iu(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Lu(o),lp(e,p)),e=p}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);my(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function cp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gy=37297,xy=0;function vy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hp=new pe;function _y(i){Ie._getMatrix(hp,Ie.workingColorSpace,i);let t=`mat3( ${hp.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function up(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vy(i.getShaderSource(t),o)}else return r}function yy(i,t){let e=_y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var My={[$h]:"Linear",[Jh]:"Reinhard",[jh]:"Cineon",[$a]:"ACESFilmic",[tu]:"AgX",[eu]:"Neutral",[Qh]:"Custom"};function Sy(i,t){let e=My[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dc=new O;function by(){Ie.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Ty(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ay(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ro(i){return i!==""}function fp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(Ey,Cy)}function Cy(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Du(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pp(i){return i.replace(Ry,Py)}function Py(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Iy={[Ka]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function Ly(i){return Iy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dy={[Or]:"ENVMAP_MODE_REFRACTION"};function Ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function Fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[i.combine]||"ENVMAP_BLENDING_NONE"}function Oy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ly(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ny(e),p=Fy(e),u=wy(e),f=Ty(r),m=s.createProgram(),v,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(v=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?we.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),a=Du(a),a=fp(a,e),a=dp(a,e),o=Du(o),o=fp(o,e),o=dp(o,e),a=pp(a),o=pp(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=d+v+a,S=d+g+o,b=cp(s,s.VERTEX_SHADER,_),M=cp(s,s.FRAGMENT_SHADER,S);s.attachShader(m,b),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(b)||"",nt=s.getShaderInfoLog(M)||"",R=D.trim(),$=B.trim(),K=nt.trim(),j=!0,vt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,M);else{let lt=up(s,b,"vertex"),xt=up(s,M,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+lt+`
`+xt)}else R!==""?oe("WebGLProgram: Program Info Log:",R):($===""||K==="")&&(vt=!1);vt&&(P.diagnostics={runnable:j,programLog:R,vertexShader:{log:$,prefix:v},fragmentShader:{log:K,prefix:g}})}s.deleteShader(b),s.deleteShader(M),x=new kr(s,m),w=Ay(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,gy)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=M,this}var By=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uu(t),e.set(t,n)),n}},Uu=class{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}};function zy(i){return i===bs||i===no||i===io}function ky(i,t,e,n,s,r){let a=new Tr,o=new Nu,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,N,P,D,B){let nt=P.fog,R=D.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=t.get(x.envMap||$,K),vt=u[x.type],lt=n.precision;x.precision!==null&&(lt=n.getMaxPrecision(x.precision),lt!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",lt,"instead."));let xt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,k=xt!==void 0?xt.length:0,At=0;R.morphAttributes.position!==void 0&&(At=1),R.morphAttributes.normal!==void 0&&(At=2),R.morphAttributes.color!==void 0&&(At=3);let Et,Q,it,wt;if(vt){let st=Fi[vt];Et=st.vertexShader,Q=st.fragmentShader}else{Et=x.vertexShader,Q=x.fragmentShader;let st=o.getVertexShaderStage(x),Tt=o.getFragmentShaderStage(x);o.update(x,st,Tt),it=st.id,wt=Tt.id}let Ct=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),Lt=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,Dt=!!x.map,ee=!!x.matcap,Qt=!!j,Yt=Qt&&j.isPMREMTexture===!0,ue=!!x.aoMap,ne=!!x.lightMap,le=!!x.bumpMap&&x.wireframe===!1,se=!!x.normalMap,Te=!!x.displacementMap,re=!!x.emissiveMap,ce=!!x.metalnessMap,Ne=!!x.roughnessMap,Ae=x.anisotropy>0,X=x.clearcoat>0,Le=x.diffuseRoughness>0,ve=x.dispersion>0,Gt=x.retroreflectivity>0,et=x.iridescence>0,V=x.sheen>0,Y=x.transmission>0,ht=Ae&&!!x.anisotropyMap,E=X&&!!x.clearcoatMap,y=X&&!!x.clearcoatNormalMap,G=X&&!!x.clearcoatRoughnessMap,z=Le&&!!x.diffuseRoughnessMap,H=et&&!!x.iridescenceMap,_t=et&&!!x.iridescenceThicknessMap,bt=V&&!!x.sheenColorMap,rt=V&&!!x.sheenRoughnessMap,U=!!x.specularMap,pt=!!x.specularColorMap,I=!!x.specularIntensityMap,ut=Y&&!!x.transmissionMap,ft=Y&&!!x.thicknessMap,Mt=!!x.gradientMap,St=!!x.alphaMap,Pt=x.alphaTest>0,Z=!!x.alphaHash,Rt=!!x.extensions,L=Ni;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(L=i.toneMapping);let q=Yt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,J={shaderID:vt,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:Q,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:lt,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&D.instanceColor!==null,instancingMorph:Lt&&D.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:ee,envMap:Qt,envMapMode:Qt&&j.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?q.length-1:null,envMapSize:Yt?q[0].width:null,aoMap:ue,lightMap:ne,bumpMap:le,normalMap:se,displacementMap:Te,emissiveMap:re,normalMapObjectSpace:se&&x.normalMapType===Dd,normalMapTangentSpace:se&&x.normalMapType===zr,packedNormalMap:se&&x.normalMapType===zr&&zy(x.normalMap.format),metalnessMap:ce,roughnessMap:Ne,anisotropy:Ae,anisotropyMap:ht,clearcoat:X,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Le,diffuseRoughnessMap:z,dispersion:ve,retroreflection:Gt,iridescence:et,iridescenceMap:H,iridescenceThicknessMap:_t,sheen:V,sheenColorMap:bt,sheenRoughnessMap:rt,specularMap:U,specularColorMap:pt,specularIntensityMap:I,transmission:Y,transmissionMap:ut,thicknessMap:ft,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===Fr&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Pt,alphaHash:Z,combine:x.combine,mapUv:Dt&&f(x.map.channel),aoMapUv:ue&&f(x.aoMap.channel),lightMapUv:ne&&f(x.lightMap.channel),bumpMapUv:le&&f(x.bumpMap.channel),normalMapUv:se&&f(x.normalMap.channel),displacementMapUv:Te&&f(x.displacementMap.channel),emissiveMapUv:re&&f(x.emissiveMap.channel),metalnessMapUv:ce&&f(x.metalnessMap.channel),roughnessMapUv:Ne&&f(x.roughnessMap.channel),anisotropyMapUv:ht&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:H&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(x.sheenRoughnessMap.channel),specularMapUv:U&&f(x.specularMap.channel),specularColorMapUv:pt&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:ut&&f(x.transmissionMap.channel),thicknessMapUv:ft&&f(x.thicknessMap.channel),alphaMapUv:St&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(se||Ae),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(Dt||St),fog:!!nt,useFog:x.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:At,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(st=>st.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:L,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&Ie.getTransfer(x.map.colorSpace)===We,decodeVideoTextureEmissive:re&&x.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(x.emissiveMap.colorSpace)===We,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Rt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&x.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return J.vertexUv1s=l.has(1),J.vertexUv2s=l.has(2),J.vertexUv3s=l.has(3),l.clear(),J}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(w,x),d(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=u[x.type],N;if(w){let P=Fi[w];N=$d.clone(P.uniforms)}else N=x.uniforms;return N}function S(x,w){let N=h.get(w);return N!==void 0?++N.usedTimes:(N=new Oy(i,w,x,s),c.push(N),h.set(w,N)),N}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:T}}function Gy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,g,d){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:d},i[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=d),t++,_}function l(u,f,m,v,g,d,_){_.reversedDepth===!0&&(g=-g);let S=o(u,f,m,v,g,d);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(u,f,m,v,g,d){let _=o(u,f,m,v,g,d);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||Vy),n.length>1&&n.sort(f||gp),s.length>1&&s.sort(f||gp)}function p(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Hy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xp,i.set(n,[a])):s>=r.length?(a=new xp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ut};break;case"SpotLight":e={position:new O,direction:new O,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Xy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qy=0;function Yy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zy(i){let t=new Wy,e=Xy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new me,a=new me;function o(c){let h=0,p=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,v=0,g=0,d=0,_=0,S=0,b=0,M=0,T=0,x=0,w=0,N=0,P=0;c.sort(Yy);for(let B=0,nt=c.length;B<nt;B++){let R=c[B],$=R.color,K=R.intensity,j=R.distance,vt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===bs?vt=R.shadow.map.texture:vt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=$.r*K,p+=$.g*K,u+=$.b*K;else if(R.isLightProbe){for(let lt=0;lt<9;lt++)n.probe[lt].addScaledVector(R.sh.coefficients[lt],K);P++}else if(R.isSunLight){let lt=t.get(R);if(lt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let xt=R.shadow,k=e.get(R);k.shadowIntensity=xt.intensity,k.shadowBias=xt.bias,k.shadowNormalBias=xt.normalBias,k.shadowRadius=xt.radius,k.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[m]=k,n.sunShadowMap[m]=vt;let At=xt.getViewportCount();for(let Et=0;Et<At;Et++)n.sunShadowMatrix[v+Et]=xt.getMatrix(Et),n.sunShadowCascade[v+Et]=xt._cascadeData[Et];v+=At,m++}n.sun[f]=lt,f++}else if(R.isDirectionalLight){let lt=t.get(R);if(lt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let xt=R.shadow,k=e.get(R);k.shadowIntensity=xt.intensity,k.shadowBias=xt.bias,k.shadowNormalBias=xt.normalBias,k.shadowRadius=xt.radius,k.shadowMapSize=xt.mapSize,n.directionalShadow[g]=k,n.directionalShadowMap[g]=vt,n.directionalShadowMatrix[g]=R.shadow.matrix,M++}n.directional[g]=lt,g++}else if(R.isSpotLight){let lt=t.get(R);lt.position.setFromMatrixPosition(R.matrixWorld),lt.color.copy($).multiplyScalar(K),lt.distance=j,lt.coneCos=Math.cos(R.angle),lt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),lt.decay=R.decay,n.spot[_]=lt;let xt=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,xt.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[_]=xt.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=xt.intensity,k.shadowBias=xt.bias,k.shadowNormalBias=xt.normalBias,k.shadowRadius=xt.radius,k.shadowMapSize=xt.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=vt,x++}_++}else if(R.isRectAreaLight){let lt=t.get(R);lt.color.copy($).multiplyScalar(K),lt.halfWidth.set(R.width*.5,0,0),lt.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=lt,S++}else if(R.isPointLight){let lt=t.get(R);if(lt.color.copy(R.color).multiplyScalar(R.intensity),lt.distance=R.distance,lt.decay=R.decay,R.castShadow){let xt=R.shadow,k=e.get(R);k.shadowIntensity=xt.intensity,k.shadowBias=xt.bias,k.shadowNormalBias=xt.normalBias,k.shadowRadius=xt.radius,k.shadowMapSize=xt.mapSize,k.shadowCameraNear=xt.camera.near,k.shadowCameraFar=xt.camera.far,n.pointShadow[d]=k,n.pointShadowMap[d]=vt,n.pointShadowMatrix[d]=R.shadow.matrix,T++}n.point[d]=lt,d++}else if(R.isHemisphereLight){let lt=t.get(R);lt.skyColor.copy(R.color).multiplyScalar(K),lt.groundColor.copy(R.groundColor).multiplyScalar(K),n.hemi[b]=lt,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==d||D.spotLength!==_||D.rectAreaLength!==S||D.hemiLength!==b||D.numSunShadows!==m||D.numDirectionalShadows!==M||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=d,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,D.sunLength=f,D.directionalLength=g,D.pointLength=d,D.spotLength=_,D.rectAreaLength=S,D.hemiLength=b,D.numSunShadows=m,D.numDirectionalShadows=M,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=P,n.version=qy++)}function l(c,h){let p=0,u=0,f=0,m=0,v=0,g=0,d=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let b=c[_];if(b.isSunLight){let M=n.sun[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(d),p++}else if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),u++}else if(b.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(b.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),f++}else if(b.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:o,setupView:l,state:n}}function vp(i){let t=new Zy(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ky(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vp(i),t.set(s,[o])):r>=a.length?(o=new vp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`,jy=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Qy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],_p=new me,so=new O,Ru=new O;function tM(i,t,e){let n=new Di,s=new Ot,r=new Ot,a=new ze,o=new Pl,l=new Il,c={},h=e.maxTextureSize,p={[Ln]:Dn,[Dn]:Ln,[tn]:tn},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:$y,fragmentShader:Jy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let d=this.type;this.render=function(T,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===hd&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ka);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Qi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let nt=d!==this.type;nt&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach($=>$.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,$=T.length;R<$;R++){let K=T[R],j=K.shadow;if(j===void 0){oe("WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let vt=j.getFrameExtents();s.multiply(vt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,j.mapSize.y=r.y));let lt=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=lt,j.map===null||nt===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Ur){if(K.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Hn(s.x,s.y,{format:bs,type:wi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),j.map.texture.name=K.name+".shadowMap",j.map.depthTexture=new ji(s.x,s.y,di),j.map.depthTexture.name=K.name+".shadowMapDepth",j.map.depthTexture.format=$i,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Cn,j.map.depthTexture.magFilter=Cn}else K.isPointLight?(j.map=new ao(s.x),j.map.depthTexture=new Ca(s.x,bi)):(j.map=new Hn(s.x,s.y),j.map.depthTexture=new ji(s.x,s.y,bi)),j.map.depthTexture.name=K.name+".shadowMap",j.map.depthTexture.format=$i,this.type===Ka?(j.map.depthTexture.compareFunction=lt?hu:cu,j.map.depthTexture.minFilter=Rn,j.map.depthTexture.magFilter=Rn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Cn,j.map.depthTexture.magFilter=Cn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let xt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();K.isPointLight!==!0&&j.updateMatrices(K,w);let k=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:w.layers;for(let At=0;At<xt;At++){let Et=j.getCamera(At);if(K.isPointLight){let Q=j.camera,it=j.matrix,wt=K.distance||Q.far;wt!==Q.far&&(Q.far=wt,Q.updateProjectionMatrix()),so.setFromMatrixPosition(K.matrixWorld),Q.position.copy(so),Ru.copy(Q.position),Ru.add(jy[At]),Q.up.copy(Qy[At]),Q.lookAt(Ru),Q.updateMatrixWorld(),it.makeTranslation(-so.x,-so.y,-so.z),_p.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),j._frustum.setFromProjectionMatrix(_p,Q.coordinateSystem,Q.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,At),i.clear();else{At===0&&(i.setRenderTarget(j.map),i.clear());let Q=j.getViewport(At);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(a)}n=j.getFrustum(At),b(x,w,Et,K,k,this.type)}j.isPointLightShadow!==!0&&this.type===Ur&&_(j,w),j.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(N,P,D)};function _(T,x){let w=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Hn(s.x,s.y,{format:bs,type:wi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,w,f,v,null)}function S(T,x,w,N){let P=null,D=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)P=D;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=P.uuid,nt=x.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let $=R[nt];$===void 0&&($=P.clone(),R[nt]=$,x.addEventListener("dispose",M)),P=$}if(P.visible=x.visible,P.wireframe=x.wireframe,N===Ur?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:p[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=i.properties.get(P);B.light=w}return P}function b(T,x,w,N,P,D){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Ur)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let R=t.update(T),$=T.material;if(Array.isArray($)){let K=R.groups;for(let j=0,vt=K.length;j<vt;j++){let lt=K[j],xt=$[lt.materialIndex];if(xt&&xt.visible){let k=S(T,xt,N,D);T.onBeforeShadow(i,T,x,w,R,k,lt),i.renderBufferDirect(w,null,R,k,T,lt),T.onAfterShadow(i,T,x,w,R,k,lt)}}}else if($.visible){let K=S(T,$,N,D);T.onBeforeShadow(i,T,x,w,R,K,null),i.renderBufferDirect(w,null,R,K,T,null),T.onAfterShadow(i,T,x,w,R,K,null)}}let nt=T.children;for(let R=0,$=nt.length;R<$;R++)b(nt[R],x,w,N,P,D)}function M(T){T.target.removeEventListener("dispose",M);for(let w in c){let N=c[w],P=T.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function eM(i,t){function e(){let I=!1,ut=new ze,ft=null,Mt=new ze(0,0,0,0);return{setMask:function(St){ft!==St&&!I&&(i.colorMask(St,St,St,St),ft=St)},setLocked:function(St){I=St},setClear:function(St,Pt,Z,Rt,L){L===!0&&(St*=Rt,Pt*=Rt,Z*=Rt),ut.set(St,Pt,Z,Rt),Mt.equals(ut)===!1&&(i.clearColor(St,Pt,Z,Rt),Mt.copy(ut))},reset:function(){I=!1,ft=null,Mt.set(-1,0,0,0)}}}function n(){let I=!1,ut=!1,ft=null,Mt=null,St=null;return{setReversed:function(Pt){if(ut!==Pt){let Z=t.get("EXT_clip_control");Pt?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),ut=Pt;let Rt=St;St=null,this.setClear(Rt)}},getReversed:function(){return ut},setTest:function(Pt){Pt?tt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Pt){ft!==Pt&&!I&&(i.depthMask(Pt),ft=Pt)},setFunc:function(Pt){if(ut&&(Pt=Hd[Pt]),Mt!==Pt){switch(Pt){case cl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Pt}},setLocked:function(Pt){I=Pt},setClear:function(Pt){St!==Pt&&(St=Pt,ut&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){I=!1,ft=null,Mt=null,St=null,ut=!1}}}function s(){let I=!1,ut=null,ft=null,Mt=null,St=null,Pt=null,Z=null,Rt=null,L=null;return{setTest:function(q){I||(q?tt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(q){ut!==q&&!I&&(i.stencilMask(q),ut=q)},setFunc:function(q,J,st){(ft!==q||Mt!==J||St!==st)&&(i.stencilFunc(q,J,st),ft=q,Mt=J,St=st)},setOp:function(q,J,st){(Pt!==q||Z!==J||Rt!==st)&&(i.stencilOp(q,J,st),Pt=q,Z=J,Rt=st)},setLocked:function(q){I=q},setClear:function(q){L!==q&&(i.clearStencil(q),L=q)},reset:function(){I=!1,ut=null,ft=null,Mt=null,St=null,Pt=null,Z=null,Rt=null,L=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},f=new WeakMap,m=[],v=null,g=!1,d=null,_=null,S=null,b=null,M=null,T=null,x=null,w=new Ut(0,0,0),N=0,P=!1,D=null,B=null,nt=null,R=null,$=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,vt=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(lt)[1]),j=vt>=1):lt.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),j=vt>=2);let xt=null,k={},At=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Q=new ze().fromArray(At),it=new ze().fromArray(Et);function wt(I,ut,ft,Mt){let St=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(I,Pt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<ft;Z++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(ut+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Pt}let Ct={};Ct[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(yr),le(!1),se(Xh),tt(i.CULL_FACE),ue(Qi);function tt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Lt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Xt(I,ut){return u[I]!==ut?(i.bindFramebuffer(I,ut),u[I]=ut,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Dt(I,ut){let ft=m,Mt=!1;if(I){ft=f.get(ut),ft===void 0&&(ft=[],f.set(ut,ft));let St=I.textures;if(ft.length!==St.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Z=St.length;Pt<Z;Pt++)ft[Pt]=i.COLOR_ATTACHMENT0+Pt;ft.length=St.length,Mt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ft)}function ee(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let Qt={[Vs]:i.FUNC_ADD,[fd]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};Qt[pd]=i.MIN,Qt[md]=i.MAX;let Yt={[gd]:i.ZERO,[xd]:i.ONE,[vd]:i.SRC_COLOR,[Zh]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[yd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[Kh]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(I,ut,ft,Mt,St,Pt,Z,Rt,L,q){if(I===Qi){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(tt(i.BLEND),g=!0),I!==ud){if(I!==d||q!==P){if((_!==Vs||M!==Vs)&&(i.blendEquation(i.FUNC_ADD),_=Vs,M=Vs),q)switch(I){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ge:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",I);break}else switch(I){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ge:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qh:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",I);break}S=null,b=null,T=null,x=null,w.set(0,0,0),N=0,d=I,P=q}return}St=St||ut,Pt=Pt||ft,Z=Z||Mt,(ut!==_||St!==M)&&(i.blendEquationSeparate(Qt[ut],Qt[St]),_=ut,M=St),(ft!==S||Mt!==b||Pt!==T||Z!==x)&&(i.blendFuncSeparate(Yt[ft],Yt[Mt],Yt[Pt],Yt[Z]),S=ft,b=Mt,T=Pt,x=Z),(Rt.equals(w)===!1||L!==N)&&(i.blendColor(Rt.r,Rt.g,Rt.b,L),w.copy(Rt),N=L),d=I,P=!1}function ne(I,ut){I.side===tn?Lt(i.CULL_FACE):tt(i.CULL_FACE);let ft=I.side===Dn;ut&&(ft=!ft),le(ft),I.blending===Fr&&I.transparent===!1?ue(Qi):ue(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Mt=I.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),re(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function se(I){I!==ld?(tt(i.CULL_FACE),I!==B&&(I===Xh?i.cullFace(i.BACK):I===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),B=I}function Te(I){I!==nt&&(j&&i.lineWidth(I),nt=I)}function re(I,ut,ft){I?(tt(i.POLYGON_OFFSET_FILL),(R!==ut||$!==ft)&&(R=ut,$=ft,a.getReversed()&&(ut=-ut,ft=-ft),i.polygonOffset(ut,ft))):Lt(i.POLYGON_OFFSET_FILL)}function ce(I){I?tt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Ne(I){I===void 0&&(I=i.TEXTURE0+K-1),xt!==I&&(i.activeTexture(I),xt=I)}function Ae(I,ut,ft){ft===void 0&&(xt===null?ft=i.TEXTURE0+K-1:ft=xt);let Mt=k[ft];Mt===void 0&&(Mt={type:void 0,texture:void 0},k[ft]=Mt),(Mt.type!==I||Mt.texture!==ut)&&(xt!==ft&&(i.activeTexture(ft),xt=ft),i.bindTexture(I,ut||Ct[I]),Mt.type=I,Mt.texture=ut)}function X(){let I=k[xt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(I){he("WebGLState:",I)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(I){he("WebGLState:",I)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(I){he("WebGLState:",I)}}function et(){try{i.texSubImage3D(...arguments)}catch(I){he("WebGLState:",I)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(I){he("WebGLState:",I)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(I){he("WebGLState:",I)}}function ht(){try{i.texStorage2D(...arguments)}catch(I){he("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){he("WebGLState:",I)}}function y(){try{i.texImage2D(...arguments)}catch(I){he("WebGLState:",I)}}function G(){try{i.texImage3D(...arguments)}catch(I){he("WebGLState:",I)}}function z(I){return p[I]!==void 0?p[I]:i.getParameter(I)}function H(I,ut){p[I]!==ut&&(i.pixelStorei(I,ut),p[I]=ut)}function _t(I){Q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function bt(I){it.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function rt(I,ut){let ft=c.get(ut);ft===void 0&&(ft=new WeakMap,c.set(ut,ft));let Mt=ft.get(I);Mt===void 0&&(Mt=i.getUniformBlockIndex(ut,I.name),i.uniformBlockBinding(ut,Mt,Mt),ft.set(I,Mt))}function U(I,ut,ft){let St=c.get(ut).get(I);l[St]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ft),l[St]=ft)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},xt=null,k={},u={},l={},f=new WeakMap,m=[],v=null,g=!1,d=null,_=null,S=null,b=null,M=null,T=null,x=null,w=new Ut(0,0,0),N=0,P=!1,D=null,B=null,nt=null,R=null,$=null,Q.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:Lt,bindFramebuffer:Xt,drawBuffers:Dt,useProgram:ee,setBlending:ue,setMaterial:ne,setFlipSided:le,setCullFace:se,setLineWidth:Te,setPolygonOffset:re,setScissorTest:ce,activeTexture:Ne,bindTexture:Ae,unbindTexture:X,compressedTexImage2D:Le,compressedTexImage3D:ve,texImage2D:y,texImage3D:G,pixelStorei:H,getParameter:z,updateUBOMapping:rt,uniformBlockBinding:U,texStorage2D:ht,texStorage3D:E,texSubImage2D:Gt,texSubImage3D:et,compressedTexSubImage2D:V,compressedTexSubImage3D:Y,scissor:_t,viewport:bt,reset:pt}}function nM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,p=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,y){return g?new OffscreenCanvas(E,y):_a("canvas")}function _(E,y,G){let z=1,H=ht(E);if((H.width>G||H.height>G)&&(z=G/Math.max(H.width,H.height)),z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let _t=Math.floor(z*H.width),bt=Math.floor(z*H.height);u===void 0&&(u=d(_t,bt));let rt=y?d(_t,bt):u;return rt.width=_t,rt.height=bt,rt.getContext("2d").drawImage(E,0,0,_t,bt),oe("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+_t+"x"+bt+")."),rt}else return"data"in E&&oe("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),E;return E}function S(E){return E.generateMipmaps}function b(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,y,G,z,H,_t=!1){if(E!==null){if(i[E]!==void 0)return i[E];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let bt;z&&(bt=t.get("EXT_texture_norm16"),bt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=y;if(y===i.RED&&(G===i.FLOAT&&(rt=i.R32F),G===i.HALF_FLOAT&&(rt=i.R16F),G===i.UNSIGNED_BYTE&&(rt=i.R8),G===i.UNSIGNED_SHORT&&bt&&(rt=bt.R16_EXT),G===i.SHORT&&bt&&(rt=bt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.R8UI),G===i.UNSIGNED_SHORT&&(rt=i.R16UI),G===i.UNSIGNED_INT&&(rt=i.R32UI),G===i.BYTE&&(rt=i.R8I),G===i.SHORT&&(rt=i.R16I),G===i.INT&&(rt=i.R32I)),y===i.RG&&(G===i.FLOAT&&(rt=i.RG32F),G===i.HALF_FLOAT&&(rt=i.RG16F),G===i.UNSIGNED_BYTE&&(rt=i.RG8),G===i.UNSIGNED_SHORT&&bt&&(rt=bt.RG16_EXT),G===i.SHORT&&bt&&(rt=bt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.RG8UI),G===i.UNSIGNED_SHORT&&(rt=i.RG16UI),G===i.UNSIGNED_INT&&(rt=i.RG32UI),G===i.BYTE&&(rt=i.RG8I),G===i.SHORT&&(rt=i.RG16I),G===i.INT&&(rt=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),G===i.UNSIGNED_INT&&(rt=i.RGB32UI),G===i.BYTE&&(rt=i.RGB8I),G===i.SHORT&&(rt=i.RGB16I),G===i.INT&&(rt=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),G===i.UNSIGNED_INT&&(rt=i.RGBA32UI),G===i.BYTE&&(rt=i.RGBA8I),G===i.SHORT&&(rt=i.RGBA16I),G===i.INT&&(rt=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_SHORT&&bt&&(rt=bt.RGB16_EXT),G===i.SHORT&&bt&&(rt=bt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),y===i.RGBA){let U=_t?va:Ie.getTransfer(H);G===i.FLOAT&&(rt=i.RGBA32F),G===i.HALF_FLOAT&&(rt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(rt=U===We?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&bt&&(rt=bt.RGBA16_EXT),G===i.SHORT&&bt&&(rt=bt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(E,y){let G;return E?y===null||y===bi||y===Ws?G=i.DEPTH24_STENCIL8:y===di?G=i.DEPTH32F_STENCIL8:y===Br&&(G=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===bi||y===Ws?G=i.DEPTH_COMPONENT24:y===di?G=i.DEPTH_COMPONENT32F:y===Br&&(G=i.DEPTH_COMPONENT16),G}function w(E,y){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==Cn&&E.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function N(E){let y=new WeakRef(E);n.get(E).__ref=y,m.add(y),v.register(E,y,y)}function P(E){let y=n.get(E).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function D(E){nt(E.target)}function B(E){R(E.target)}function nt(E){E.removeEventListener("dispose",D),P(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&p.delete(E)}function R(E){E.removeEventListener("dispose",B),P(E),vt(E)}function $(){for(let E of m){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):nt(y))}m.clear(),p.clear()}function K(E){let y=n.get(E);if(y.__webglInit===void 0)return;let G=E.source,z=f.get(G);if(z){let H=z[y.__cacheKey];H.usedTimes--,H.usedTimes===0&&j(E),Object.keys(z).length===0&&f.delete(G)}n.remove(E)}function j(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let G=E.source,z=f.get(G);delete z[y.__cacheKey],a.memory.textures--}function vt(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&nt(G),E.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let _t=0;_t<y.__webglFramebuffer[H].length;_t++)i.deleteFramebuffer(y.__webglFramebuffer[H][_t]);else i.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)i.deleteFramebuffer(y.__webglFramebuffer[H]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=E.textures;for(let H=0,_t=z.length;H<_t;H++){let bt=n.get(z[H]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(z[H])}n.remove(E)}let lt=0;function xt(){lt=0}function k(){return lt}function At(E){lt=E}function Et(){let E=lt;return E>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),lt+=1,E}function Q(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function it(E,y){let G=n.get(E);if(E.isVideoTexture&&V(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let z=E.image;if(z===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,E,y);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function wt(E,y){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){ne(G,E,y);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function Ct(E,y){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){ne(G,E,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function tt(E,y){let G=n.get(E);if(E.version>0&&G.__version!==E.version){le(G,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let Lt={[li]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},Xt={[Cn]:i.NEAREST,[Id]:i.NEAREST_MIPMAP_NEAREST,[Ja]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Dt={[Ud]:i.NEVER,[uu]:i.ALWAYS,[Fd]:i.LESS,[cu]:i.LEQUAL,[Od]:i.EQUAL,[hu]:i.GEQUAL,[Bd]:i.GREATER,[zd]:i.NOTEQUAL};function ee(E,y){if(y.type===di&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Rn||y.magFilter===Yl||y.magFilter===Ja||y.magFilter===ts||y.minFilter===Rn||y.minFilter===Yl||y.minFilter===Ja||y.minFilter===ts)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Lt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Lt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Lt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Xt[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Xt[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Dt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Cn||y.minFilter!==Ja&&y.minFilter!==ts||y.type===di&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Qt(E,y){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",D),N(y));let z=y.source,H=f.get(z);H===void 0&&(H={},f.set(z,H));let _t=Q(y);if(_t!==E.__cacheKey){H[_t]===void 0&&(H[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),H[_t].usedTimes++;let bt=H[E.__cacheKey];bt!==void 0&&(H[E.__cacheKey].usedTimes--,bt.usedTimes===0&&j(y)),E.__cacheKey=_t,E.__webglTexture=H[_t].texture}return G}function Yt(E,y,G){return Math.floor(Math.floor(E/G)/y)}function ue(E,y,G,z){let _t=E.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,z,y.data);else{_t.sort((I,ut)=>I.start-ut.start);let bt=0;for(let I=1;I<_t.length;I++){let ut=_t[bt],ft=_t[I],Mt=ut.start+ut.count,St=Yt(ft.start,y.width,4),Pt=Yt(ut.start,y.width,4);ft.start<=Mt+1&&St===Pt&&Yt(ft.start+ft.count-1,y.width,4)===St?ut.count=Math.max(ut.count,ft.start+ft.count-ut.start):(++bt,_t[bt]=ft)}_t.length=bt+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),U=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let I=0,ut=_t.length;I<ut;I++){let ft=_t[I],Mt=Math.floor(ft.start/4),St=Math.ceil(ft.count/4),Pt=Mt%y.width,Z=Math.floor(Mt/y.width),Rt=St,L=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Z,Rt,L,G,z,y.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,U),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ne(E,y,G){let z=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(z=i.TEXTURE_3D);let H=Qt(E,y),_t=y.source;e.bindTexture(z,E.__webglTexture,i.TEXTURE0+G);let bt=n.get(_t);if(_t.version!==bt.__version||H===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let L=Ie.getPrimaries(Ie.workingColorSpace),q=y.colorSpace===ns?null:Ie.getPrimaries(y.colorSpace),J=y.colorSpace===ns||L===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let U=_(y.image,!1,s.maxTextureSize);U=Y(y,U);let pt=r.convert(y.format,y.colorSpace),I=r.convert(y.type),ut=T(y.internalFormat,pt,I,y.normalized,y.colorSpace,y.isVideoTexture);ee(z,y);let ft,Mt=y.mipmaps,St=y.isVideoTexture!==!0,Pt=bt.__version===void 0||H===!0,Z=_t.dataReady,Rt=w(y,U);if(y.isDepthTexture)ut=x(y.format===es,y.type),Pt&&(St?e.texStorage2D(i.TEXTURE_2D,1,ut,U.width,U.height):e.texImage2D(i.TEXTURE_2D,0,ut,U.width,U.height,0,pt,I,null));else if(y.isDataTexture)if(Mt.length>0){St&&Pt&&e.texStorage2D(i.TEXTURE_2D,Rt,ut,Mt[0].width,Mt[0].height);for(let L=0,q=Mt.length;L<q;L++)ft=Mt[L],St?Z&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,ft.width,ft.height,pt,I,ft.data):e.texImage2D(i.TEXTURE_2D,L,ut,ft.width,ft.height,0,pt,I,ft.data);y.generateMipmaps=!1}else St?(Pt&&e.texStorage2D(i.TEXTURE_2D,Rt,ut,U.width,U.height),Z&&ue(y,U,pt,I)):e.texImage2D(i.TEXTURE_2D,0,ut,U.width,U.height,0,pt,I,U.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){St&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,ut,Mt[0].width,Mt[0].height,U.depth);for(let L=0,q=Mt.length;L<q;L++)if(ft=Mt[L],y.format!==Ti)if(pt!==null)if(St){if(Z)if(y.layerUpdates.size>0){let J=Su(ft.width,ft.height,y.format,y.type);for(let st of y.layerUpdates){let Tt=ft.data.subarray(st*J/ft.data.BYTES_PER_ELEMENT,(st+1)*J/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,st,ft.width,ft.height,1,pt,Tt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,ft.width,ft.height,U.depth,pt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,L,ut,ft.width,ft.height,U.depth,0,ft.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,ft.width,ft.height,U.depth,pt,I,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,L,ut,ft.width,ft.height,U.depth,0,pt,I,ft.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{St&&Pt&&e.texStorage2D(i.TEXTURE_2D,Rt,ut,Mt[0].width,Mt[0].height);for(let L=0,q=Mt.length;L<q;L++)ft=Mt[L],y.format!==Ti?pt!==null?St?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,L,0,0,ft.width,ft.height,pt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,L,ut,ft.width,ft.height,0,ft.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Z&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,ft.width,ft.height,pt,I,ft.data):e.texImage2D(i.TEXTURE_2D,L,ut,ft.width,ft.height,0,pt,I,ft.data)}else if(y.isDataArrayTexture)if(St){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,ut,U.width,U.height,U.depth),Z)if(y.layerUpdates.size>0){let L=Su(U.width,U.height,y.format,y.type);for(let q of y.layerUpdates){let J=U.data.subarray(q*L/U.data.BYTES_PER_ELEMENT,(q+1)*L/U.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,U.width,U.height,1,pt,I,J)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,pt,I,U.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,U.width,U.height,U.depth,0,pt,I,U.data);else if(y.isData3DTexture)St?(Pt&&e.texStorage3D(i.TEXTURE_3D,Rt,ut,U.width,U.height,U.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,pt,I,U.data)):e.texImage3D(i.TEXTURE_3D,0,ut,U.width,U.height,U.depth,0,pt,I,U.data);else if(y.isFramebufferTexture){if(Pt)if(St)e.texStorage2D(i.TEXTURE_2D,Rt,ut,U.width,U.height);else{let L=U.width,q=U.height;for(let J=0;J<Rt;J++)e.texImage2D(i.TEXTURE_2D,J,ut,L,q,0,pt,I,null),L>>=1,q>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let L=i.canvas;if(L.hasAttribute("layoutsubtree")||L.setAttribute("layoutsubtree","true"),U.parentNode!==L){L.appendChild(U),p.add(y),L.onpaint=q=>{let J=q.changedElements;for(let st of p)J.includes(st.image)&&(st.needsUpdate=!0)},L.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,U);else{let J=i.RGBA,st=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,J,st,Tt,U)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(St&&Pt){let L=ht(Mt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,ut,L.width,L.height)}for(let L=0,q=Mt.length;L<q;L++)ft=Mt[L],St?Z&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,pt,I,ft):e.texImage2D(i.TEXTURE_2D,L,ut,pt,I,ft);y.generateMipmaps=!1}else if(St){if(Pt){let L=ht(U);e.texStorage2D(i.TEXTURE_2D,Rt,ut,L.width,L.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,I,U)}else e.texImage2D(i.TEXTURE_2D,0,ut,pt,I,U);S(y)&&y.mipmapsAutoUpdate===!0&&b(z),bt.__version=_t.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function le(E,y,G){if(y.image.length!==6)return;let z=Qt(E,y),H=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let _t=n.get(H);if(H.version!==_t.__version||z===!0){e.activeTexture(i.TEXTURE0+G);let bt=Ie.getPrimaries(Ie.workingColorSpace),rt=y.colorSpace===ns?null:Ie.getPrimaries(y.colorSpace),U=y.colorSpace===ns||bt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let pt=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let st=0;st<6;st++)!pt&&!I?ut[st]=_(y.image[st],!0,s.maxCubemapSize):ut[st]=I?y.image[st].image:y.image[st],ut[st]=Y(y,ut[st]);let ft=ut[0],Mt=r.convert(y.format,y.colorSpace),St=r.convert(y.type),Pt=T(y.internalFormat,Mt,St,y.normalized,y.colorSpace),Z=y.isVideoTexture!==!0,Rt=_t.__version===void 0||z===!0,L=H.dataReady,q=w(y,ft);ee(i.TEXTURE_CUBE_MAP,y);let J;if(y.isDepthTexture){if(Pt=x(y.format===es,y.type),Rt)if(Z)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,ft.width,ft.height);else for(let st=0;st<6;st++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Pt,ft.width,ft.height,0,Mt,St,null)}else if(pt){Z&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Pt,ft.width,ft.height);for(let st=0;st<6;st++){J=ut[st].mipmaps;for(let Tt=0;Tt<J.length;Tt++){let It=J[Tt];y.format!==Ti?Mt!==null?Z?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,It.width,It.height,Mt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,Pt,It.width,It.height,0,It.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,It.width,It.height,Mt,St,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,Pt,It.width,It.height,0,Mt,St,It.data)}}}else{if(J=y.mipmaps,Z&&Rt){J.length>0&&q++;let st=ht(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,q,Pt,st.width,st.height)}for(let st=0;st<6;st++)if(I){Z?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,ut[st].width,ut[st].height,Mt,St,ut[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Pt,ut[st].width,ut[st].height,0,Mt,St,ut[st].data);for(let Tt=0;Tt<J.length;Tt++){let jt=J[Tt].image[st].image;Z?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,jt.width,jt.height,Mt,St,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,Pt,jt.width,jt.height,0,Mt,St,jt.data)}}else{Z?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Mt,St,ut[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Pt,Mt,St,ut[st]);for(let Tt=0;Tt<J.length;Tt++){let It=J[Tt];Z?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,Mt,St,It.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,Pt,Mt,St,It.image[st])}}}S(y)&&y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),_t.__version=H.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function se(E,y,G,z,H,_t){let bt=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),U=T(G.internalFormat,bt,rt,G.normalized,G.colorSpace),pt=n.get(y),I=n.get(G);if(I.__renderTarget=y,!pt.__hasExternalTextures){let ut=Math.max(1,y.width>>_t),ft=Math.max(1,y.height>>_t);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?e.texImage3D(H,_t,U,ut,ft,y.depth,0,bt,rt,null):e.texImage2D(H,_t,U,ut,ft,0,bt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,H,I.__webglTexture,0,Gt(y)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,H,I.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(E,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let z=y.depthTexture,H=z&&z.isDepthTexture?z.type:null,_t=x(y.stencilBuffer,H),bt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(y),_t,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(y),_t,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_t,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,E)}else{let z=y.textures;for(let H=0;H<z.length;H++){let _t=z[H],bt=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),U=T(_t.internalFormat,bt,rt,_t.normalized,_t.colorSpace);et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(y),U,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(y),U,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,U,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(E,y,G){let z=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(y.depthTexture);H.__renderTarget=y;let _t=z?y.depthTexture.image[0]:y.depthTexture.image;(!H.__webglTexture||_t.width!==y.width||_t.height!==y.height)&&(_t.width=y.width,_t.height=y.height,y.depthTexture.needsUpdate=!0),z?tt(y.depthTexture,0):it(y.depthTexture,0);let bt=H.__webglTexture,rt=Gt(y),U=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,pt=y.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===$i)et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,U,bt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,U,bt,0);else if(y.depthTexture.format===es)et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,U,bt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,U,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(E){let y=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let z=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),z){let H=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,z.removeEventListener("dispose",H)};z.addEventListener("dispose",H),y.__depthDisposeCallback=H}y.__boundDepthTexture=z}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let z=0;z<6;z++)re(y.__webglFramebuffer[z],E,z);else E.texture.mipmaps.length>0?re(y.__webglFramebuffer[0],E,0):re(y.__webglFramebuffer,E,0);else if(G){y.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[z]),y.__webglDepthbuffer[z]===void 0)y.__webglDepthbuffer[z]=i.createRenderbuffer(),Te(y.__webglDepthbuffer[z],E,!1);else{let H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,_t)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Te(y.__webglDepthbuffer,E,!1);else{let H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(E,y,G){let z=n.get(E);y!==void 0&&se(z.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ce(E)}function Ae(E){let y=E.texture,G=n.get(E),z=n.get(y);E.addEventListener("dispose",B),N(E);let H=E.textures,_t=E.isWebGLCubeRenderTarget===!0,bt=H.length>1;if(bt||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=y.version,a.memory.textures++),_t){G.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(y.mipmaps.length>0){G.__webglFramebuffer[rt]=[];for(let U=0;U<y.mipmaps.length;U++)G.__webglFramebuffer[rt][U]=i.createFramebuffer()}else G.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)G.__webglFramebuffer[rt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(bt)for(let rt=0,U=H.length;rt<U;rt++){let pt=n.get(H[rt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&et(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let rt=0;rt<H.length;rt++){let U=H[rt];G.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[rt]);let pt=r.convert(U.format,U.colorSpace),I=r.convert(U.type),ut=T(U.internalFormat,pt,I,U.normalized,U.colorSpace,E.isXRRenderTarget===!0),ft=Gt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,G.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),ee(i.TEXTURE_CUBE_MAP,y);for(let rt=0;rt<6;rt++)if(y.mipmaps.length>0)for(let U=0;U<y.mipmaps.length;U++)se(G.__webglFramebuffer[rt][U],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,U);else se(G.__webglFramebuffer[rt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(y)?b(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let rt=0,U=H.length;rt<U;rt++){let pt=H[rt],I=n.get(pt),ut=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,I.__webglTexture),ee(ut,pt),se(G.__webglFramebuffer,E,pt,i.COLOR_ATTACHMENT0+rt,ut,0),S(pt)&&b(ut)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(rt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,z.__webglTexture),ee(rt,y),y.mipmaps.length>0)for(let U=0;U<y.mipmaps.length;U++)se(G.__webglFramebuffer[U],E,y,i.COLOR_ATTACHMENT0,rt,U);else se(G.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,rt,0);S(y)?b(rt):y.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ce(E)}function X(E){let y=E.textures;for(let G=0,z=y.length;G<z;G++){let H=y[G];if(S(H)&&H.mipmapsAutoUpdate===!0){let _t=M(E),bt=n.get(H).__webglTexture;e.bindTexture(_t,bt),b(_t),e.unbindTexture()}}}let Le=[];function ve(E){if(E.samples>0){if(et(E)===!1){let y=E.textures,G=E.width,z=E.height,H=i.COLOR_BUFFER_BIT,_t=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(E),rt=y.length>1;if(rt)for(let pt=0;pt<y.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let pt=0;pt<y.length;pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let I=n.get(y[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,G,z,0,0,G,z,H,i.NEAREST),l===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+pt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Le.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let pt=0;pt<y.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);let I=n.get(y[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Gt(E){return Math.min(s.maxSamples,E.samples)}function et(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function V(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Y(E,y){let G=E.colorSpace,z=E.format,H=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==xa&&G!==ns&&(Ie.getTransfer(G)===We?(z!==Ti||H!==Zn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",G)),y}function ht(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=xt,this.getTextureUnits=k,this.setTextureUnits=At,this.setTexture2D=it,this.setTexture2DArray=wt,this.setTexture3D=Ct,this.setTextureCube=tt,this.rebindTextures=Ne,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=se,this.useMultisampledRTT=et,this.dispose=$}function iM(i,t){function e(n,s=ns){let r,a=Ie.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===lu)return i.RGB;if(n===Ti)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===to||n===eo)if(a===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===no||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Rc||n===io||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rM=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:sM,fragmentShader:rM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new Fu,d={},_=e.getContextAttributes(),S=null,b=null,M=[],T=[],x=new Ot,w=null,N=null,P=new yn;P.viewport=new ze;let D=new yn;D.viewport=new ze;let B=[P,D],nt=new Vl,R=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let it=M[Q];return it===void 0&&(it=new Ar,M[Q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Q){let it=M[Q];return it===void 0&&(it=new Ar,M[Q]=it),it.getGripSpace()},this.getHand=function(Q){let it=M[Q];return it===void 0&&(it=new Ar,M[Q]=it),it.getHandSpace()};function K(Q){let it=T.indexOf(Q.inputSource);if(it===-1)return;let wt=M[it];wt!==void 0&&(wt.update(Q.inputSource,Q.frame,c||a),wt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function j(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",vt);for(let Q=0;Q<M.length;Q++){let it=T[Q];it!==null&&(T[Q]=null,M[Q].disconnect(it))}R=null,$=null,g.reset();for(let Q in d)delete d[Q];if(t.setRenderTarget(S),f=null,u=null,p=null,s=null,b=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),N!==null){let Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",j),s.addEventListener("inputsourceschange",vt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ct=null,tt=null;_.depth&&(tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?es:$i,Ct=_.stencil?Ws:bi);let Lt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Hn(u.textureWidth,u.textureHeight,{format:Ti,type:Zn,depthTexture:new ji(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Hn(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function vt(Q){for(let it=0;it<Q.removed.length;it++){let wt=Q.removed[it],Ct=T.indexOf(wt);Ct>=0&&(T[Ct]=null,M[Ct].disconnect(wt))}for(let it=0;it<Q.added.length;it++){let wt=Q.added[it],Ct=T.indexOf(wt);if(Ct===-1){for(let Lt=0;Lt<M.length;Lt++)if(Lt>=T.length){T.push(wt),Ct=Lt;break}else if(T[Lt]===null){T[Lt]=wt,Ct=Lt;break}if(Ct===-1)break}let tt=M[Ct];tt&&tt.connect(wt)}}function lt(Q,it){it===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(it.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let it=Q.near,wt=Q.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),nt.near=D.near=P.near=it,nt.far=D.far=P.far=wt,(R!==nt.near||$!==nt.far)&&(s.updateRenderState({depthNear:nt.near,depthFar:nt.far}),R=nt.near,$=nt.far),nt.layers.mask=Q.layers.mask|6,P.layers.mask=nt.layers.mask&-5,D.layers.mask=nt.layers.mask&-3;let Ct=Q.parent,tt=nt.cameras;lt(nt,Ct);for(let Lt=0;Lt<tt.length;Lt++)lt(tt[Lt],Ct);nt.projectionMatrix.copy(P.projectionMatrix),nt.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),xt(Q,nt,Ct)};function xt(Q,it,wt){wt===null?Q.matrix.copy(it.matrixWorld):(Q.matrix.copy(wt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(it.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=br*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(nt)},this.getCameraTexture=function(Q){return d[Q]};let k=null;function At(Q,it){if(h=it.getViewerPose(c||a),m=it,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ct=!1;wt.length!==nt.cameras.length&&(nt.cameras.length=0,Ct=!0);for(let Dt=0;Dt<wt.length;Dt++){let ee=wt[Dt],Qt=null;if(f!==null)Qt=f.getViewport(ee);else{let ue=p.getViewSubImage(u,ee);Qt=ue.viewport,Dt===0&&(t.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),t.setRenderTarget(b))}let Yt=B[Dt];Yt===void 0&&(Yt=new yn,Yt.layers.enable(Dt),Yt.viewport=new ze,B[Dt]=Yt),Yt.matrix.fromArray(ee.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ee.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Dt===0&&(nt.matrix.copy(Yt.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Ct===!0&&nt.cameras.push(Yt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Dt=p.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let ee=wt[Dt].camera;if(ee){let Qt=d[ee];Qt||(Qt=new Ra,d[ee]=Qt);let Yt=p.getCameraImage(ee);Qt.sourceTexture=Yt}}}}for(let wt=0;wt<M.length;wt++){let Ct=T[wt],tt=M[wt];Ct!==null&&tt!==void 0&&tt.update(Ct,it,c||a)}k&&k(Q,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}let Et=new yp;Et.setAnimationLoop(At),this.setAnimationLoop=function(Q){k=Q},this.dispose=function(){}}},aM=new me,Pp=new pe;Pp.set(-1,0,0,0,1,0,0,0,1);function oM(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,_u(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,_,S,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),p(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&f(g,d,b)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,_,S):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Dn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Dn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=t.get(d),S=_.envMap,b=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pp),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,_,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,_){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let _=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lM(i,t,e,n){let s={},r={};function a(_,S){let b=S.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,S){let b=s[_.id];b===void 0&&(m(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(_,M);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let S=i.createBuffer(),b=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],b=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,x=b.length;T<x;T++){let w=b[T];if(Array.isArray(w))for(let N=0,P=w.length;N<P;N++)h(w[N],T,N,M);else h(w,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,b,M){if(u(_,S,b,M)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let P=x[N],D=v(P,!0);p(P,_.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function p(_,S,b){typeof _=="number"||typeof _=="boolean"?S[b]=_:_.isMatrix3?(S[b]=_.elements[0],S[b+1]=_.elements[1],S[b+2]=_.elements[2],S[b+3]=0,S[b+4]=_.elements[3],S[b+5]=_.elements[4],S[b+6]=_.elements[5],S[b+7]=0,S[b+8]=_.elements[6],S[b+9]=_.elements[7],S[b+10]=_.elements[8],S[b+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-b),b):_.toArray(S,b)}function u(_,S,b,M){let T=_.value,x=S+"_"+b;if(Array.isArray(T)){M[x]===void 0&&(M[x]=[]);let w=M[x],N=!1;for(let P=0;P<T.length;P++)f(T[P],w,P)===!0&&(N=!0);return N}return f(T,M,x)}function f(_,S,b){if(S[b]===void 0)return typeof _=="number"||typeof _=="boolean"?S[b]=_:ArrayBuffer.isView(_)?S[b]=_.slice():S[b]=_.clone(),!0;{let M=S[b];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return S[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function m(_){let S=_.uniforms,b=0,M=16;for(let x=0,w=S.length;x<w;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let P=0,D=N.length;P<D;P++){let B=N[P],nt=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(S[x])||Array.isArray(B.value),$=b;for(let j=0,vt=nt.length;j<vt;j++){let lt=nt[j],xt=v(lt,R),k=b%M,At=k%xt.boundary,Et=k+At;b+=At,Et!==0&&M-Et<xt.storage&&(b+=M-Et),j===0&&($=b),b+=xt.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((b-$)/Float32Array.BYTES_PER_ELEMENT),B.__offset=$}}let T=b%M;return T>0&&(b+=M-T),_.__size=b,_.__cache={},this}function v(_,S){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let S=_.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:d}}var cM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function hM(){return Ui===null&&(Ui=new Bs(cM,16,16,bs,wi),Ui.name="DFG_LUT",Ui.minFilter=Rn,Ui.magFilter=Rn,Ui.wrapS=Ii,Ui.wrapT=Ii,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Uc=class{constructor(t={}){let{canvas:e=kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,g=new Set([tc,Ql,jl]),d=new Set([Zn,bi,Br,Ws,Kl,$l]),_=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,T=null,x=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,B=null,nt=null,R=null,$=null;this._outputColorSpace=De;let K=0,j=0,vt=null,lt=-1,xt=null,k=new ze,At=new ze,Et=null,Q=new Ut(0),it=0,wt=e.width,Ct=e.height,tt=1,Lt=null,Xt=null,Dt=new ze(0,0,wt,Ct),ee=new ze(0,0,wt,Ct),Qt=!1,Yt=new Di,ue=new Sl,ne=!1,le=!1,se=new me,Te=new O,re=new ze,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Ae(){return vt===null?tt:1}let X=n;function Le(A,W){return e.getContext(A,W)}let ve,Gt,et,V,Y,ht,E,y,G,z,H,_t,bt,rt,U,pt,I,ut,ft,Mt,St,Pt,Z;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",st,!1),X===null){let W="webgl2";if(X=Le(W,A),X===null)throw Le(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(A){throw e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",st,!1),he("WebGLRenderer: "+A.message),A}function Rt(){ve=new M_(X),ve.init(),St=new iM(X,ve),Gt=new h_(X,ve,t,St),et=new eM(X,ve),Gt.reversedDepthBuffer&&u&&et.buffers.depth.setReversed(!0),nt=X.createFramebuffer(),R=X.createFramebuffer(),$=X.createFramebuffer(),V=new w_(X),Y=new Gy,ht=new nM(X,ve,et,Y,Gt,St,V),E=new y_(P),y=new Ag(X),Pt=new l_(X,y),G=new S_(X,y,V,Pt),z=new A_(X,G,y,Pt,V),ut=new T_(X,Gt,ht),U=new u_(Y),H=new ky(P,E,ve,Gt,Pt,U),_t=new oM(P,Y),bt=new Hy,rt=new Ky(ve),I=new o_(P,E,et,z,m,l),pt=new tM(P,z,Gt),Z=new lM(X,V,Gt,et),ft=new c_(X,ve,V),Mt=new b_(X,ve,V),V.programs=H.programs,P.capabilities=Gt,P.extensions=ve,P.properties=Y,P.renderLists=bt,P.shadowMap=pt,P.state=et,P.info=V}v!==Zn&&(N=new C_(v,e.width,e.height,o,s,r));let L=new Ou(P,X);this.xr=L,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(A){A!==void 0&&(tt=A,this.setSize(wt,Ct,!1))},this.getSize=function(A){return A.set(wt,Ct)},this.setSize=function(A,W,gt=!0){if(L.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Ct=W,e.width=Math.floor(A*tt),e.height=Math.floor(W*tt),gt===!0&&(e.style.width=A+"px",e.style.height=W+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(wt*tt,Ct*tt).floor()},this.setDrawingBufferSize=function(A,W,gt){wt=A,Ct=W,tt=gt,e.width=Math.floor(A*gt),e.height=Math.floor(W*gt),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(v===Zn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,W,gt,at){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,W,gt,at),et.viewport(k.copy(Dt).multiplyScalar(Ae()).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,W,gt,at){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,W,gt,at),et.scissor(At.copy(ee).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(A){et.setScissorTest(Qt=A)},this.setOpaqueSort=function(A){Lt=A},this.setTransparentSort=function(A){Xt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,gt=!0){let at=0;if(A){let ot=!1;if(vt!==null){let zt=vt.texture.format;ot=g.has(zt)}if(ot){let zt=vt.texture.type,Kt=d.has(zt),Bt=I.getClearColor(),Ht=I.getClearAlpha(),Jt=Bt.r,fe=Bt.g,ye=Bt.b;Kt?(_[0]=Jt,_[1]=fe,_[2]=ye,_[3]=Ht,X.clearBufferuiv(X.COLOR,0,_)):(S[0]=Jt,S[1]=fe,S[2]=ye,S[3]=Ht,X.clearBufferiv(X.COLOR,0,S))}else at|=X.COLOR_BUFFER_BIT}W&&(at|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(at|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&X.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",st,!1),I.dispose(),bt.dispose(),rt.dispose(),ht.dispose(),Y.dispose(),E.dispose(),z.dispose(),G.dispose(),Pt.dispose(),Z.dispose(),H.dispose(),L.dispose(),L.removeEventListener("sessionstart",te),L.removeEventListener("sessionend",ge),_e.stop()};function q(A){A.preventDefault(),ya("WebGLRenderer: Context Lost."),D=!0}function J(){ya("WebGLRenderer: Context Restored."),D=!1;let A=V.autoReset,W=pt.enabled,gt=pt.autoUpdate,at=pt.needsUpdate,ot=pt.type;Rt(),V.autoReset=A,pt.enabled=W,pt.autoUpdate=gt,pt.needsUpdate=at,pt.type=ot}function st(A){he("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Tt(A){let W=A.target;W.removeEventListener("dispose",Tt),It(W)}function It(A){jt(A),Y.remove(A)}function jt(A){let W=Y.get(A).programs;W!==void 0&&(W.forEach(function(gt){H.releaseProgram(gt)}),A.isShaderMaterial&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,gt,at,ot,zt){W===null&&(W=ce);let Kt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Bt=mo(A,W,gt,at,ot);et.setMaterial(at,Kt);let Ht=gt.index,Jt=1;if(at.wireframe===!0){if(Ht=G.getWireframeAttribute(gt),Ht===void 0)return;Jt=2}let fe=gt.drawRange,ye=gt.attributes.position,Zt=fe.start*Jt,Me=(fe.start+fe.count)*Jt;zt!==null&&(Zt=Math.max(Zt,zt.start*Jt),Me=Math.min(Me,(zt.start+zt.count)*Jt)),Ht!==null?(Zt=Math.max(Zt,0),Me=Math.min(Me,Ht.count)):ye!=null&&(Zt=Math.max(Zt,0),Me=Math.min(Me,ye.count));let hn=Me-Zt;if(hn<0||hn===1/0)return;Pt.setup(ot,at,Bt,gt,Ht);let Ze,Xe=ft;if(Ht!==null&&(Ze=y.get(Ht),Xe=Mt,Xe.setIndex(Ze)),ot.isMesh)at.wireframe===!0?(et.setLineWidth(at.wireframeLinewidth*Ae()),Xe.setMode(X.LINES)):Xe.setMode(X.TRIANGLES);else if(ot.isLine){let _n=at.linewidth;_n===void 0&&(_n=1),et.setLineWidth(_n*Ae()),ot.isLineSegments?Xe.setMode(X.LINES):ot.isLineLoop?Xe.setMode(X.LINE_LOOP):Xe.setMode(X.LINE_STRIP)}else ot.isPoints?Xe.setMode(X.POINTS):ot.isSprite&&Xe.setMode(X.TRIANGLES);if(ot.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Xe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let _n=ot._multiDrawStarts,$t=ot._multiDrawCounts,pn=ot._multiDrawCount,Ee=Ht?y.get(Ht).bytesPerElement:1,Nn=Y.get(at).currentProgram.getUniforms();for(let un=0;un<pn;un++)Nn.setValue(X,"_gl_DrawID",un),Xe.render(_n[un]/Ee,$t[un])}else if(ot.isInstancedMesh)Xe.renderInstances(Zt,hn,ot.count);else if(gt.isInstancedBufferGeometry){let _n=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,$t=Math.min(gt.instanceCount,_n);Xe.renderInstances(Zt,hn,$t)}else Xe.render(Zt,hn)};function Vt(A,W,gt,at){B!==null&&A.isNodeMaterial&&B.setObject(at,A),ne===!0&&U.setState(A,gt,!1),A.transparent===!0&&A.side===tn&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,ii(A,W,at),A.side=Ln,A.needsUpdate=!0,ii(A,W,at),A.side=tn):ii(A,W,at)}this.compile=function(A,W,gt=null){gt===null&&(gt=A),B!==null&&B.renderStart(A,W,gt),T=rt.get(gt),T.init(W),w.push(T),gt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(W.layers)&&(T.pushLight(ot),ot.castShadow&&T.pushShadow(ot))}),A!==gt&&A.traverseVisible(function(ot){ot.isLight&&ot.layers.test(W.layers)&&(T.pushLight(ot),ot.castShadow&&T.pushShadow(ot))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),le=this.localClippingEnabled,ne=U.init(this.clippingPlanes,le),ne===!0&&U.setGlobalState(this.clippingPlanes,W),B!==null&&pt.render(T.state.shadowsArray,gt,W);let at=new Set;return A.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let zt=ot.material;if(zt)if(Array.isArray(zt))for(let Kt=0;Kt<zt.length;Kt++){let Bt=zt[Kt];Vt(Bt,gt,W,ot),at.add(Bt)}else Vt(zt,gt,W,ot),at.add(zt)}),T=w.pop(),B!==null&&B.renderEnd(),at},this.compileAsync=function(A,W,gt=null){let at=this.compile(A,W,gt);return new Promise(ot=>{function zt(){if(at.forEach(function(Kt){let Ht=Y.get(Kt).currentProgram;(Ht===void 0||Ht.isReady())&&at.delete(Kt)}),at.size===0){ot(A);return}setTimeout(zt,10)}ve.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let kt=null;function Ft(A){kt&&kt(A)}function te(){_e.stop()}function ge(){_e.start()}let _e=new yp;_e.setAnimationLoop(Ft),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(A){kt=A,L.setAnimationLoop(A),A===null?_e.stop():_e.start()},L.addEventListener("sessionstart",te),L.addEventListener("sessionend",ge),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(A,W);let gt=L.enabled===!0&&L.isPresenting===!0,at=N!==null&&(vt===null||gt)&&N.begin(P,vt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(L.cameraAutoUpdate===!0&&L.updateCamera(W),W=L.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,W,vt),T=rt.get(A,w.length),T.init(W),T.state.textureUnits=ht.getTextureUnits(),w.push(T),se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ue.setFromArrayCamera(W):Yt.setFromProjectionMatrix(se,oi,W.reversedDepth),le=this.localClippingEnabled,ne=U.init(this.clippingPlanes,le),M=bt.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,L.enabled===!0&&L.isPresenting===!0){let Kt=P.xr.getDepthSensingMesh();Kt!==null&&xe(Kt,W,-1/0,P.sortObjects)}xe(A,W,0,P.sortObjects),M.finish(),B!==null&&B.updateLights(T.state.lightsArray),P.sortObjects===!0&&M.sort(Lt,Xt),Ne=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,Ne&&I.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),ne===!0&&U.beginShadows();let ot=T.state.shadowsArray;if(pt.render(ot,A,W),ne===!0&&U.endShadows(),(at&&N.hasRenderPass())===!1){let Kt=M.opaque,Bt=M.transmissive;if(T.setupLights(),W.isArrayCamera){let Ht=W.cameras;if(Bt.length>0)for(let Jt=0,fe=Ht.length;Jt<fe;Jt++){let ye=Ht[Jt];Xn(Kt,Bt,A,ye)}Ne&&I.render(A);for(let Jt=0,fe=Ht.length;Jt<fe;Jt++){let ye=Ht[Jt];vn(M,A,ye,ye.viewport)}}else Bt.length>0&&Xn(Kt,Bt,A,W),Ne&&I.render(A),vn(M,A,W)}vt!==null&&j===0&&(ht.updateMultisampleRenderTarget(vt),ht.updateRenderTargetMipmap(vt)),at&&N.end(P),A.isScene===!0&&A.onAfterRender(P,A,W),Pt.resetDefaultState(),lt=-1,xt=null,w.pop(),w.length>0?(T=w[w.length-1],ht.setTextureUnits(T.state.textureUnits),ne===!0&&U.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,B!==null&&B.renderEnd()};function xe(A,W,gt,at){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)gt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Kt=W.isArrayCamera?ue:Yt;if(!A.frustumCulled||A.intersectsFrustum(Kt)){at&&re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);let Bt=z.update(A),Ht=A.material;Ht.visible&&M.push(A,Bt,Ht,gt,re.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Kt=W.isArrayCamera?ue:Yt;if(!A.frustumCulled||A.intersectsFrustum(Kt)){let Bt=z.update(A),Ht=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),re.copy(A.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),re.copy(Bt.boundingSphere.center)),re.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(Ht)){let Jt=Bt.groups;for(let fe=0,ye=Jt.length;fe<ye;fe++){let Zt=Jt[fe],Me=Ht[Zt.materialIndex];Me&&Me.visible&&M.push(A,Bt,Me,gt,re.z,Zt,W)}}else Ht.visible&&M.push(A,Bt,Ht,gt,re.z,null,W)}}}let zt=A.children;for(let Kt=0,Bt=zt.length;Kt<Bt;Kt++)xe(zt[Kt],W,gt,at)}function vn(A,W,gt,at){let{opaque:ot,transmissive:zt,transparent:Kt}=A;T.setupLightsView(gt),ne===!0&&U.setGlobalState(P.clippingPlanes,gt),at&&et.viewport(k.copy(at)),ot.length>0&&mi(ot,W,gt),zt.length>0&&mi(zt,W,gt),Kt.length>0&&mi(Kt,W,gt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Xn(A,W,gt,at){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[at.id]===void 0){let Zt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[at.id]=new Hn(1,1,{generateMipmaps:!0,type:Zt?wi:Zn,minFilter:ts,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let zt=T.state.transmissionRenderTarget[at.id],Kt=at.viewport||k;zt.setSize(Kt.z*P.transmissionResolutionScale,Kt.w*P.transmissionResolutionScale);let Bt=P.getRenderTarget(),Ht=P.getActiveCubeFace(),Jt=P.getActiveMipmapLevel();P.setRenderTarget(zt),P.getClearColor(Q),it=P.getClearAlpha(),it<1&&P.setClearColor(16777215,.5),P.clear(),Ne&&I.render(gt);let fe=P.toneMapping;P.toneMapping=Ni;let ye=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),T.setupLightsView(at),ne===!0&&U.setGlobalState(P.clippingPlanes,at),mi(A,gt,at),ht.updateMultisampleRenderTarget(zt),ht.updateRenderTargetMipmap(zt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Me=0,hn=W.length;Me<hn;Me++){let Ze=W[Me],{object:Xe,geometry:_n,material:$t,group:pn}=Ze;if($t.side===tn&&Xe.layers.test(at.layers)){let Ee=$t.side;$t.side=Dn,$t.needsUpdate=!0,Ce(Xe,gt,at,_n,$t,pn),$t.side=Ee,$t.needsUpdate=!0,Zt=!0}}Zt===!0&&(ht.updateMultisampleRenderTarget(zt),ht.updateRenderTargetMipmap(zt))}P.setRenderTarget(Bt,Ht,Jt),P.setClearColor(Q,it),ye!==void 0&&(at.viewport=ye),P.toneMapping=fe}function mi(A,W,gt){let at=W.isScene===!0?W.overrideMaterial:null;for(let ot=0,zt=A.length;ot<zt;ot++){let Kt=A[ot],{object:Bt,geometry:Ht,group:Jt}=Kt,fe=Kt.material;fe.allowOverride===!0&&at!==null&&(fe=at),Bt.layers.test(gt.layers)&&Ce(Bt,W,gt,Ht,fe,Jt)}}function Ce(A,W,gt,at,ot,zt){B!==null&&ot.isNodeMaterial&&B.setObject(A,ot),A.onBeforeRender(P,W,gt,at,ot,zt),A.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ot.onBeforeRender(P,W,gt,at,A,zt),ot.transparent===!0&&ot.side===tn&&ot.forceSinglePass===!1?(ot.side=Dn,ot.needsUpdate=!0,P.renderBufferDirect(gt,W,at,ot,A,zt),ot.side=Ln,ot.needsUpdate=!0,P.renderBufferDirect(gt,W,at,ot,A,zt),ot.side=tn):P.renderBufferDirect(gt,W,at,ot,A,zt),A.onAfterRender(P,W,gt,at,ot,zt)}function Oi(A){let W=0;for(let gt of A)gt.texture!==null&&W++;return W}function ii(A,W,gt){W.isScene!==!0&&(W=ce);let at=Y.get(A),ot=T.state.lights,zt=T.state.shadowsArray,Kt=ot.state.version,Bt=H.getParameters(A,ot.state,zt,W,gt,T.state.lightProbeGridArray),Ht=H.getProgramCacheKey(Bt),Jt=at.programs;at.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,at.fog=W.fog;let fe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;at.envMap=E.get(A.envMap||at.environment,fe),at.envMapRotation=at.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",Tt),Jt=new Map,at.programs=Jt,at.programVariants=new Map);let ye=Jt.get(Ht);if(ye!==void 0){if(at.currentProgram===ye&&at.lightsStateVersion===Kt)return Zr(A,Bt),ye}else Bt.uniforms=H.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,gt,Bt),A.onBeforeCompile(Bt,P),ye=H.acquireProgram(Bt,Ht),Jt.set(Ht,ye),at.uniforms=Bt.uniforms;let Zt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Zt.clippingPlanes=U.uniform),Zr(A,Bt),at.needsLights=Wc(A),at.lightsStateVersion=Kt,at.needsLights&&(Zt.ambientLightColor.value=ot.state.ambient,Zt.lightProbe.value=ot.state.probe,Zt.sunLights.value=ot.state.sun,Zt.sunLightShadows.value=ot.state.sunShadow,Zt.directionalLights.value=ot.state.directional,Zt.directionalLightShadows.value=ot.state.directionalShadow,Zt.spotLights.value=ot.state.spot,Zt.spotLightShadows.value=ot.state.spotShadow,Zt.rectAreaLights.value=ot.state.rectArea,Zt.ltc_1.value=ot.state.rectAreaLTC1,Zt.ltc_2.value=ot.state.rectAreaLTC2,Zt.pointLights.value=ot.state.point,Zt.pointLightShadows.value=ot.state.pointShadow,Zt.hemisphereLights.value=ot.state.hemi,Zt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Zt.sunShadowCascade.value=ot.state.sunShadowCascade,Zt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Zt.spotLightMatrix.value=ot.state.spotLightMatrix,Zt.spotLightMap.value=ot.state.spotLightMap,Zt.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=Oi(T.state.lightProbeGridArray),at.currentProgram=ye,at.uniformsList=null,ye}function Es(A,W,gt,at,ot){let zt=Y.get(A),Kt=zt.currentProgram.id+","+at+","+ot,Bt=zt.programVariants.get(Kt);return Bt===void 0?(Bt=ii(A,W,gt),zt.programVariants.set(Kt,Bt)):(zt.currentProgram=Bt,zt.uniformsList=null,zt.outputColorSpace=at,zt.toneMapping=ot),Bt}function Yr(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=kr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Zr(A,W){let gt=Y.get(A);gt.outputColorSpace=W.outputColorSpace,gt.batching=W.batching,gt.batchingColor=W.batchingColor,gt.instancing=W.instancing,gt.instancingColor=W.instancingColor,gt.instancingMorph=W.instancingMorph,gt.skinning=W.skinning,gt.morphTargets=W.morphTargets,gt.morphNormals=W.morphNormals,gt.morphColors=W.morphColors,gt.morphTargetsCount=W.morphTargetsCount,gt.numClippingPlanes=W.numClippingPlanes,gt.numIntersection=W.numClipIntersection,gt.vertexAlphas=W.vertexAlphas,gt.vertexTangents=W.vertexTangents,gt.toneMapping=W.toneMapping}function mo(A,W,gt,at,ot){W.isScene!==!0&&(W=ce),ht.resetTextureUnits();let zt=W.fog,Kt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?W.environment:null,Bt=vt===null?P.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ie.workingColorSpace,Ht=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Jt=E.get(at.envMap||Kt,Ht),fe=at.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,ye=!!gt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Zt=!!gt.morphAttributes.position,Me=!!gt.morphAttributes.normal,hn=!!gt.morphAttributes.color,Ze=Ni;at.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ze=P.toneMapping);let Xe=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,_n=Xe!==void 0?Xe.length:0,$t=Y.get(at),pn=T.state.lights;if(ne===!0&&(le===!0||A!==xt)){let Je=A===xt&&at.id===lt;U.setState(at,A,Je)}let Ee=!1,Nn=!1;at.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==pn.state.version||ot.isBatchedMesh&&$t.batching===!1||!ot.isBatchedMesh&&$t.batching===!0||ot.isBatchedMesh&&$t.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&$t.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&$t.instancing===!1||!ot.isInstancedMesh&&$t.instancing===!0||ot.isSkinnedMesh&&$t.skinning===!1||!ot.isSkinnedMesh&&$t.skinning===!0||ot.isInstancedMesh&&$t.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&$t.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&$t.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&$t.instancingMorph===!1&&ot.morphTexture!==null||$t.envMap!==Jt||at.fog===!0&&$t.fog!==zt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==U.numPlanes||$t.numIntersection!==U.numIntersection)||$t.vertexAlphas!==fe||$t.vertexTangents!==ye||$t.morphTargets!==Zt||$t.morphNormals!==Me||$t.morphColors!==hn||$t.morphTargetsCount!==_n||$t.numLightProbeGrids!==Oi(T.state.lightProbeGridArray)?Ee=!0:($t.outputColorSpace!==Bt||$t.toneMapping!==Ze)&&(Nn=!0):(Ee=!0,$t.__version=at.version);let un=$t.currentProgram;(Ee===!0||Nn===!0)&&(un=Nn===!0?Es(at,W,ot,Bt,Ze):ii(at,W,ot),B&&at.isNodeMaterial&&B.onUpdateProgram(at,un,$t));let gi=!1,si=!1,He=!1,Pe=un.getUniforms(),Oe=$t.uniforms;if(et.useProgram(un.program)&&(gi=!0,si=!0,He=!0),at.id!==lt&&(lt=at.id,si=!0),gi||xt!==A){et.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pe.setValue(X,"projectionMatrix",A.projectionMatrix),Pe.setValue(X,"viewMatrix",A.matrixWorldInverse);let Ke=Pe.map.cameraPosition;Ke!==void 0&&Ke.setValue(X,Te.setFromMatrixPosition(A.matrixWorld)),Gt.logarithmicDepthBuffer&&Pe.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Pe.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),xt!==A&&(xt=A,si=!0,He=!0)}if($t.needsLights&&(pn.state.sunShadowMap.length>0&&Pe.setValue(X,"sunShadowMap",pn.state.sunShadowMap,ht),pn.state.directionalShadowMap.length>0&&Pe.setValue(X,"directionalShadowMap",pn.state.directionalShadowMap,ht),pn.state.spotShadowMap.length>0&&Pe.setValue(X,"spotShadowMap",pn.state.spotShadowMap,ht),pn.state.pointShadowMap.length>0&&Pe.setValue(X,"pointShadowMap",pn.state.pointShadowMap,ht)),ot.isSkinnedMesh){Pe.setOptional(X,ot,"bindMatrix"),Pe.setOptional(X,ot,"bindMatrixInverse");let Je=ot.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Pe.setValue(X,"boneTexture",Je.boneTexture,ht))}ot.isBatchedMesh&&(Pe.setOptional(X,ot,"batchingTexture"),Pe.setValue(X,"batchingTexture",ot._matricesTexture,ht),Pe.setOptional(X,ot,"batchingIdTexture"),Pe.setValue(X,"batchingIdTexture",ot._indirectTexture,ht),Pe.setOptional(X,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Pe.setValue(X,"batchingColorTexture",ot._colorsTexture,ht));let kn=gt.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&ut.update(ot,gt,un),(si||$t.receiveShadow!==ot.receiveShadow)&&($t.receiveShadow=ot.receiveShadow,Pe.setValue(X,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&W.environment!==null&&(Oe.envMapIntensity.value=W.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=hM()),si){if(Pe.setValue(X,"toneMappingExposure",P.toneMappingExposure),$t.needsLights&&go(Oe,He),zt&&at.fog===!0&&_t.refreshFogUniforms(Oe,zt),_t.refreshMaterialUniforms(Oe,at,tt,Ct,T.state.transmissionRenderTarget[A.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Je=b,Ke=0;for(let Pn of T.state.lightProbeGridArray)Pn.texture!==null&&(Je.textures[Ke]=Pn.texture,Je.min[Ke]=Pn.boundingBox.min,Je.max[Ke]=Pn.boundingBox.max,Je.resolution[Ke]=Pn.resolution,Ke++);for(let Pn in Je)Je[Pn].length=Ke;Oe.probesSH.value=Je.textures,Oe.probesMin.value=Je.min,Oe.probesMax.value=Je.max,Oe.probesResolution.value=Je.resolution}kr.upload(X,Yr($t),Oe,ht)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(kr.upload(X,Yr($t),Oe,ht),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Pe.setValue(X,"center",ot.center),Pe.setValue(X,"modelViewMatrix",ot.modelViewMatrix),Pe.setValue(X,"normalMatrix",ot.normalMatrix),Pe.setValue(X,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let Je=at.uniformsGroups;for(let Ke=0,Pn=Je.length;Ke<Pn;Ke++){let Ei=Je[Ke];Z.update(Ei,un),Z.bind(Ei,un)}}return un}function go(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Wc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(A,W,gt){let at=Y.get(A);at.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Y.get(A.texture).__webglTexture=W,Y.get(A.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:gt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let gt=Y.get(A);gt.__webglFramebuffer=W,gt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,gt=0){vt=A,K=W,j=gt;let at=null,ot=!1,zt=!1;if(A){let Bt=Y.get(A);if(Bt.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(X.FRAMEBUFFER,Bt.__webglFramebuffer),k.copy(A.viewport),At.copy(A.scissor),Et=A.scissorTest,et.viewport(k),et.scissor(At),et.setScissorTest(Et),lt=-1;return}else if(Bt.__webglFramebuffer===void 0)ht.setupRenderTarget(A);else if(Bt.__hasExternalTextures)ht.rebindTextures(A,Y.get(A.texture).__webglTexture,Y.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let fe=A.depthTexture;if(Bt.__boundDepthTexture!==fe){if(fe!==null&&Y.has(fe)&&(A.width!==fe.image.width||A.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(zt=!0);let Jt=Y.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[W])?at=Jt[W][gt]:at=Jt[W],ot=!0):A.samples>0&&ht.useMultisampledRTT(A)===!1?at=Y.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?at=Jt[gt]:at=Jt,k.copy(A.viewport),At.copy(A.scissor),Et=A.scissorTest}else k.copy(Dt).multiplyScalar(tt).floor(),At.copy(ee).multiplyScalar(tt).floor(),Et=Qt;if(gt!==0&&(at=nt),et.bindFramebuffer(X.FRAMEBUFFER,at)&&et.drawBuffers(A,at),et.viewport(k),et.scissor(At),et.setScissorTest(Et),ot){let Bt=Y.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Bt.__webglTexture,gt)}else if(zt){let Bt=W;for(let Ht=0;Ht<A.textures.length;Ht++){let Jt=Y.get(A.textures[Ht]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,gt,Bt)}}else if(A!==null&&gt!==0){let Bt=Y.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Bt.__webglTexture,gt)}lt=-1};function xo(A){let W=Y.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Gt.textureFormatReadable(A.format),W.__typeReadable=Gt.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,gt,at,ot,zt,Kt,Bt=0){if(!(A&&A.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Kt!==void 0&&(Ht=Ht[Kt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht){et.bindFramebuffer(X.FRAMEBUFFER,Ht);try{let Jt=A.textures[Bt],fe=Jt.format,ye=Jt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Bt);let Zt=xo(Jt);if(Zt.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-at&&gt>=0&&gt<=A.height-ot&&X.readPixels(W,gt,at,ot,St.convert(fe),St.convert(ye),zt)}finally{let Jt=vt!==null?Y.get(vt).__webglFramebuffer:null;et.bindFramebuffer(X.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,W,gt,at,ot,zt,Kt,Bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Kt!==void 0&&(Ht=Ht[Kt],Array.isArray(Ht)&&(Ht=Ht[0])),Ht)if(W>=0&&W<=A.width-at&&gt>=0&&gt<=A.height-ot){et.bindFramebuffer(X.FRAMEBUFFER,Ht);let Jt=A.textures[Bt],fe=Jt.format,ye=Jt.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Bt);let Zt=xo(Jt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Me),X.bufferData(X.PIXEL_PACK_BUFFER,zt.byteLength,X.STREAM_READ),X.readPixels(W,gt,at,ot,St.convert(fe),St.convert(ye),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let hn=vt!==null?Y.get(vt).__webglFramebuffer:null;et.bindFramebuffer(X.FRAMEBUFFER,hn);let Ze=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Vd(X,Ze,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Me),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,zt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Me),X.deleteSync(Ze),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,gt=0){let at=Math.pow(2,-gt),ot=Math.floor(A.image.width*at),zt=Math.floor(A.image.height*at),Kt=W!==null?W.x:0,Bt=W!==null?W.y:0;ht.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,gt,0,0,Kt,Bt,ot,zt),et.unbindTexture()},this.copyTextureToTexture=function(A,W,gt=null,at=null,ot=0,zt=0){let Kt,Bt,Ht,Jt,fe,ye,Zt,Me,hn,Ze=A.isCompressedTexture?A.mipmaps[zt]:A.image;if(gt!==null)Kt=gt.max.x-gt.min.x,Bt=gt.max.y-gt.min.y,Ht=gt.isBox3?gt.max.z-gt.min.z:1,Jt=gt.min.x,fe=gt.min.y,ye=gt.isBox3?gt.min.z:0;else{let Pe=Math.pow(2,-ot);Kt=Math.floor(Ze.width*Pe),Bt=Math.floor(Ze.height*Pe),A.isDataArrayTexture?Ht=Ze.depth:A.isData3DTexture?Ht=Math.floor(Ze.depth*Pe):Ht=1,Jt=0,fe=0,ye=0}at!==null?(Zt=at.x,Me=at.y,hn=at.z):(Zt=0,Me=0,hn=0);let Xe=St.convert(W.format),_n=St.convert(W.type),$t;W.isData3DTexture?(ht.setTexture3D(W,0),$t=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ht.setTexture2DArray(W,0),$t=X.TEXTURE_2D_ARRAY):(ht.setTexture2D(W,0),$t=X.TEXTURE_2D),et.activeTexture(X.TEXTURE0),et.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),et.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),et.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let pn=et.getParameter(X.UNPACK_ROW_LENGTH),Ee=et.getParameter(X.UNPACK_IMAGE_HEIGHT),Nn=et.getParameter(X.UNPACK_SKIP_PIXELS),un=et.getParameter(X.UNPACK_SKIP_ROWS),gi=et.getParameter(X.UNPACK_SKIP_IMAGES);et.pixelStorei(X.UNPACK_ROW_LENGTH,Ze.width),et.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ze.height),et.pixelStorei(X.UNPACK_SKIP_PIXELS,Jt),et.pixelStorei(X.UNPACK_SKIP_ROWS,fe),et.pixelStorei(X.UNPACK_SKIP_IMAGES,ye);let si=A.isDataArrayTexture||A.isData3DTexture,He=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let Pe=Y.get(A),Oe=Y.get(W),kn=Y.get(Pe.__renderTarget),Je=Y.get(Oe.__renderTarget);et.bindFramebuffer(X.READ_FRAMEBUFFER,kn.__webglFramebuffer),et.bindFramebuffer(X.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ke=0;Ke<Ht;Ke++)si&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Y.get(A).__webglTexture,ot,ye+Ke),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Y.get(W).__webglTexture,zt,hn+Ke)),X.blitFramebuffer(Jt,fe,Jt+Kt,fe+Bt,Zt,Me,Zt+Kt,Me+Bt,X.DEPTH_BUFFER_BIT,X.NEAREST);et.bindFramebuffer(X.READ_FRAMEBUFFER,null),et.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ot!==0||A.isRenderTargetTexture||Y.has(A)){let Pe=Y.get(A),Oe=Y.get(W);et.bindFramebuffer(X.READ_FRAMEBUFFER,R),et.bindFramebuffer(X.DRAW_FRAMEBUFFER,$);for(let kn=0;kn<Ht;kn++)si?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pe.__webglTexture,ot,ye+kn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pe.__webglTexture,ot),He?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Oe.__webglTexture,zt,hn+kn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Oe.__webglTexture,zt),ot!==0?X.blitFramebuffer(Jt,fe,Jt+Kt,fe+Bt,Zt,Me,Zt+Kt,Me+Bt,X.COLOR_BUFFER_BIT,X.NEAREST):He?X.copyTexSubImage3D($t,zt,Zt,Me,hn+kn,Jt,fe,Kt,Bt):X.copyTexSubImage2D($t,zt,Zt,Me,Jt,fe,Kt,Bt);et.bindFramebuffer(X.READ_FRAMEBUFFER,null),et.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else He?A.isDataTexture||A.isData3DTexture?X.texSubImage3D($t,zt,Zt,Me,hn,Kt,Bt,Ht,Xe,_n,Ze.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D($t,zt,Zt,Me,hn,Kt,Bt,Ht,Xe,Ze.data):X.texSubImage3D($t,zt,Zt,Me,hn,Kt,Bt,Ht,Xe,_n,Ze):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,zt,Zt,Me,Kt,Bt,Xe,_n,Ze.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,zt,Zt,Me,Ze.width,Ze.height,Xe,Ze.data):X.texSubImage2D(X.TEXTURE_2D,zt,Zt,Me,Kt,Bt,Xe,_n,Ze);et.pixelStorei(X.UNPACK_ROW_LENGTH,pn),et.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ee),et.pixelStorei(X.UNPACK_SKIP_PIXELS,Nn),et.pixelStorei(X.UNPACK_SKIP_ROWS,un),et.pixelStorei(X.UNPACK_SKIP_IMAGES,gi),zt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap($t),et.unbindTexture()},this.initRenderTarget=function(A){Y.get(A).__webglFramebuffer===void 0&&ht.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ht.setTextureCube(A,0):A.isData3DTexture?ht.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ht.setTexture2DArray(A,0):ht.setTexture2D(A,0),et.unbindTexture()},this.resetState=function(){K=0,j=0,vt=null,et.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Ip={type:"change"},zu={type:"start"},Dp={type:"end"},Bc=new xs,Lp=new ti,uM=Math.cos(70*sn.DEG2RAD),wn=new O,Kn=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,zc=class extends Za{constructor(t,e=null){super(t,e),this.state=Ve.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new xn,this._lastTargetPosition=new O,this._quat=new xn().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new O,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new O,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dM.bind(this),this._onPointerDown=fM.bind(this),this._onPointerUp=pM.bind(this),this._onContextMenu=MM.bind(this),this._onMouseWheel=xM.bind(this),this._onKeyDown=vM.bind(this),this._onTouchStart=_M.bind(this),this._onTouchMove=yM.bind(this),this._onMouseDown=mM.bind(this),this._onMouseMove=gM.bind(this),this._interceptControlDown=SM.bind(this),this._interceptControlUp=bM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ip),this.update(),this.state=Ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;wn.copy(e).sub(this.target),wn.applyQuaternion(this._quat),this._spherical.setFromVector3(wn),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Kn:n>Math.PI&&(n-=Kn),s<-Math.PI?s+=Kn:s>Math.PI&&(s-=Kn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(wn.setFromSpherical(this._spherical),wn.applyQuaternion(this._quatInverse),e.copy(this.target).add(wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=wn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Bc.origin.copy(this.object.position),Bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bc.direction))<uM?this.object.lookAt(this.target):(Lp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bc.intersectPlane(Lp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(Ip),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Kn/60*this.autoRotateSpeed*t:Kn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){wn.setFromMatrixColumn(e,0),wn.multiplyScalar(-t),this._panOffset.add(wn)}_panUp(t,e){this.screenSpacePanning===!0?wn.setFromMatrixColumn(e,1):(wn.setFromMatrixColumn(e,0),wn.crossVectors(this.object.up,wn)),wn.multiplyScalar(t),this._panOffset.add(wn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;wn.copy(s).sub(this.target);let r=wn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function fM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function pM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dp),this.state=Ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function mM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ve.DOLLY;break;case Ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ve.ROTATE}break;case Ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(zu)}function gM(i){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function xM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(i.preventDefault(),this.dispatchEvent(zu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Dp))}function vM(i){this.enabled!==!1&&this._handleKeyDown(i)}function _M(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1){this.state=Ve.NONE;break}this._handleTouchStartRotate(i),this.state=Ve.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1){this.state=Ve.NONE;break}this._handleTouchStartPan(i),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ve.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(zu)}function yM(i){switch(this._trackPointer(i),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ve.NONE}}function MM(i){this.enabled!==!1&&i.preventDefault()}function SM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var pi=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;function Np(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Ut("#02b4f5")},uC2:{value:new Ut("#f8fafc")},uC3:{value:new Ut("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Ut("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStand:{value:1},uHouse:{value:0}}}function Up(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function Fp(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function Op(i){return new Re({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function Bp(i,t,e){return new Re({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var ws=i0(kp(),1),Gp={flow:0,crowd:1,chart:2,lyric:3,vj:4},wM=["flow","crowd","chart","lyric","vj"],Vp={cut:0,glitch:1,flash:2,wipe:3,fade:4},TM=[0,280,420,480,700],AM={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},Gc=16,qs='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',EM=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,lo=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function Wp({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:a}){let o=[],l=new Bs(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new ze(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:Gc},()=>new ze(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=Hp(.6,!0,l),p=Hp(5,!1,l),u=PM(Z=>{c.uPopTex.value=Z}),f=IM(Z=>{c.uYouTex.value=Z}),m=!1,v=!1;function g(){m||(m=!0,c.uIcons.value=LM())}function d(Z,Rt,L){let q=L.w/L.h,J=q<1?h:p,st=new Re({uniforms:{...e,...c,uLyTex:J.u.tex,uLyG:J.u.g,uLyN:J.u.n,uLyS:J.u.s,uLyT:J.u.t,uFrame:{value:new ze(0,0,1,1)},uGAsp:{value:q},uAsp:{value:q},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:Rt==="side"||Rt==="wall"?1:0},uDots:{value:Rt==="side"?0:1},uSeed:{value:o.length*1.7}},vertexShader:NM,fragmentShader:UM});Z.material=st,Z.layers.set(2);let Tt={mesh:Z,mat:st,role:Rt,side:L.side||(L.x>.5?"R":"L"),w:L.w,h:L.h,x:L.x,y:L.y,group:L.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return o.push(Tt),st}function _(){let Z=new Map;for(let L of o)L.group&&(Z.has(L.group)||Z.set(L.group,[]),Z.get(L.group).push(L));for(let L of Z.values()){let q=Math.min(...L.map(It=>It.x-It.w/2)),J=Math.max(...L.map(It=>It.x+It.w/2)),st=Math.min(...L.map(It=>It.y-It.h/2)),Tt=Math.max(...L.map(It=>It.y+It.h/2));for(let It of L)It.mat.uniforms.uFrame.value.set((It.x-It.w/2-q)/(J-q),(It.y-It.h/2-st)/(Tt-st),It.w/(J-q),It.h/(Tt-st)),It.mat.uniforms.uGAsp.value=(J-q)/(Tt-st)}for(let L of o)L.mat.uniforms.uMirror.value=!L.group&&L.x>.5?1:0,L.delay=L.role==="side"?0:Math.min(260,Math.abs(L.x)*5);let Rt=o.find(L=>L.role==="side");c.uCrowdAsp.value=k.aspect=Rt?Rt.w/Rt.h:.6,k.updateProjectionMatrix()}let S=null,b=[],M=null,T={},x="",w="";function N(Z){if(!Z||!Z.lines){S=null,b=[],M=null,ht=null;return}M={lines:Z.lines,beat:Z.beat||null,climax:Z.climax!=null?+Z.climax:null,ballad:!!Z.ballad},S=ws.default.plan(M,{dur:Z.dur}),b=ws.default.notes(M,S.dur);let Rt=M.beat?60/M.beat[0]:0;c.uSpan.value=Rt?Math.min(3.2,Math.max(1.6,4*Rt)):2.5,ht=null}function P(Z){Z=Z||{},Z.cues&&(T=Z.cues),Z.youTitle!=null&&(x=Z.youTitle,v=!0),Z.you!=null&&(w=Z.you,v=!0),c.uYouAsp.value=f.asp,$=""}let D="",B=0,nt=4,R="",$="",K=!1,j="",vt=-1e9;function lt(Z){if(Z&&Z.line){let Rt=(Z.idx!=null?Z.idx:"")+"|"+Z.line+"|"+(Z.sub||"");if(Rt!==D){D=Rt,R=Z.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let L=M&&Z.idx!=null&&M.lines[Z.idx];B=L?L.t:0,nt=L?Math.max(.8,ws.default.lineEnd(M,Z.idx,S?S.dur:1e9)-L.t):4;let q=M&&(M.ballad||ws.default.kindOf(L)==="listen"),J=n||q?3:Math.floor(lo((Z.idx||0)*13+5)*3);h.draw(R,Z.sub||"",J),p.draw(R,Z.sub||"",J)}}K=!!(Z&&Z.pop),K&&xt(Z.pop,Z.popLabel||"",1)}function xt(Z,Rt,L){let q=Z+"|"+Rt+"|"+L;q!==$&&($=q,j=Z,u.draw(Z,Rt),c.uPopDim.value=L,L>=1&&(vt=performance.now()))}let k=new yn(60,.6,.5,900);k.layers.set(0),k.layers.enable(3);let At=null,Et=0,Q=0,it=0,wt=-1e9,Ct=0,tt=0,Lt=16.7,Xt="",Dt=0,ee=8,Qt=0,Yt=!1,ue=!1,ne=new O,le=new O,se=new O,Te=new O,re=new O,ce=a&&a.cage?new O(a.cage.x,a.cage.y,a.cage.z):new O(0,5,(a?a.front:-20)-8),Ne=null,Ae=null;function X(){return Ae||(Ae=new Yn(new Wn({map:DM(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Ge})),Ae.layers.set(3),Ae.visible=!!Ne,Ae.scale.set(2.2,2.2,1),Ne&&Ae.position.copy(Te),t.add(Ae),Ae)}function Le(Z){Ne=Z||null,Z&&Te.set(Z.x,Z.y+1.25,Z.z),Ae&&(Ae.visible=!!Z,Z&&Ae.position.copy(Te))}let ve=r.length?Array.from({length:6},(Z,Rt)=>r[Math.floor(lo(Rt*97+11)*r.length)]):[];function Gt(Z,Rt,L){let q=a,J=(q.front+q.back)/2,st=q.back-q.front,Tt=q.width,It=Vt=>EM(Math.min(1,Math.max(0,Vt))),jt=60;if(Z==="cageLow"){let Vt=Qt>.5?1:-1,kt=It(Rt/Math.max(3.5,L));ne.set(ce.x+Vt*(3.2-kt*1.4),ce.y-.6+kt*.4,ce.z+6.5-kt*1.2),le.set(ce.x,ce.y+1.65,ce.z),jt=40-6*kt}else if(Z==="cageOrbit"){let Vt=Qt>.5?1:-1,kt=Vt*(.42+Rt*.09),Ft=7.4;ne.set(ce.x+Math.sin(kt)*Ft,ce.y+1.4+Math.sin(Rt*.25)*.35,ce.z+Math.cos(kt)*Ft),le.set(ce.x,ce.y+1.55,ce.z),jt=38}else if(Z==="bandLow"){let Vt=Qt>.5?1:-1,kt=It(Rt/Math.max(4,L));ne.set(Vt*(8.5-kt*5),q.top+1.35,q.front-.6),le.set(-Vt*3.5,q.top+1.9,ce.z+2.5),jt=44}else if(Z==="crane"){let Vt=It(Rt/3.5);ne.set(Math.sin(Rt*.12)*4,q.top+3+(q.truss+6-q.top-3)*Vt,q.front-1-4*Vt),le.set(0,0,q.front+st*(.35+.15*Vt)),jt=72-8*Vt}else if(Z==="low"){let Vt=Qt>.5?1:-1;ne.set(Vt*(5+Rt*.4),1.25,q.front+1.2),le.set(-Vt*(2+Rt*.6),2.4,q.front+Math.min(28,st*.4)),jt=74}else if(Z==="push"&&ve.length){let Vt=ve[Math.floor(Qt*ve.length)],kt=It(Rt/Math.max(4,L));ne.set(Vt.x*.15,q.top+2.6+kt*.5,q.front+.5+3*kt),le.set(Vt.x,Vt.y+1.2,Vt.z),jt=46-18*kt}else{let Vt=Math.sin(Qt*6.28+Rt*.16);ne.set(0,q.top+2.4,q.front+.6),le.set(Vt*Tt*.32,2.5+st*.04,J),jt=58}if(Z==="you"&&Ne){Gt("pan",Rt,L),re.copy(le);let Vt=It((Rt-.6)/1.1),kt=It((Rt-1.2)/1.8),Ft=ne.distanceTo(Te);return le.lerpVectors(re,Te,Vt),jt=58+(2*Math.atan(3.5/Ft)*180/Math.PI-58)*kt,et=kt,jt}return jt}let et=0;function V(Z,Rt,L){let q=Math.max(0,Rt-Dt);et=0;let J=Gt(Xt,n?4:q,ee);if(n||(ne.x+=Math.sin(Z*.0011)*.05,ne.y+=Math.sin(Z*.0017)*.04+L*.04,le.x+=Math.sin(Z*7e-4)*.15),k.position.copy(ne),k.fov=J,k.updateProjectionMatrix(),k.lookAt(le),Xt==="you"&&Ne&&et>.05){(v||!f.ready())&&(v=!1,f.draw(x,w)),se.copy(Te).project(k);let st=se.z<1&&Math.abs(se.x)<1.2&&Math.abs(se.y)<1.2;c.uYou.value.set((se.x+1)/2,(se.y+1)/2,et,st?1:0)}else c.uYou.value.w=0}let Y=["cageLow","cageOrbit","bandLow"],ht=null,E=null,y=-1;function G(Z,Rt){let L=Z.role==="side"?Z.side==="R"?Rt.R:Rt.L:Rt.looks&&Rt.looks[Z.role]||{m:"flow"};return!ue&&L.m==="chart"&&(Z.role==="side"?L=Z.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:Z.role==="wall"?L={m:"vj",vj:2}:Z.role==="riser"?L={m:"vj",vj:0}:L={m:"flow"}),L}function z(Z){if(!Z)return"";if(!ue&&Z.type==="chart")return Y[Math.floor(lo(Math.round(Z.t0*10)+17)*Y.length)];if(!ue&&Z.cam&&Z.cam!=="you"&&Z.cam!=="crane"){let Rt=lo(Math.round(Z.t0*10)+29);if(Rt<.55)return Y[Math.floor(Rt/.55*Y.length)]}return Z.cam||""}function H(Z,Rt,L){E=Z;let q=z(Z);q&&(Xt!==q||Dt!==Z.t0)&&(Xt=q,Dt=Z.t0,ee=Z.t1-Z.t0,Qt=lo(Math.round(Z.t0*10)+3)),q||(Xt="");let J=Vp[Z.tr]||0;n&&J&&(J=Vp.fade);for(let st of o){let Tt=G(st,Z);if(Tt.m===st.cur.m&&(Tt.vj||0)===(st.cur.vj||0))continue;st.from=st.cur,st.cur=Tt;let It=st.mat.uniforms;It.uModeA.value=Gp[st.from.m],It.uVjA.value=st.from.vj||0,It.uModeB.value=Gp[Tt.m],It.uVjB.value=Tt.vj||0,It.uTrType.value=J,st.trAt=Rt,st.trDur=TM[J],It.uTr.value=st.trDur?0:1}}function _t(Z){ue=!!Z,ue&&g(),ht=null}function bt(Z,Rt,L,q){let J=L&&L.t!=null?L.t:Z/1e3,st,Tt;q?S&&L?(y=ws.default.at(S,J),st=S.segs[y],Tt="b"+y):(st=ws.default.idle(Z/1e3),Tt="i"+st.key,y=-1):(st=ws.default.standby(),Tt="standby"),Tt!==ht&&(ht=Tt,H(st,Z,J));for(let Ft of o){if(!Ft.trDur)continue;let te=(Z-Ft.trAt-Ft.delay)/Ft.trDur;Ft.mat.uniforms.uTr.value=Math.min(1,Math.max(0,te)),te>=1&&(Ft.trDur=0)}Yt=o.some(Ft=>Ft.cur.m==="crowd"||Ft.trDur&&Ft.from.m==="crowd"),Yt?(X(),V(Z,S&&L?J:Z/1e3,L&&L.hit||0)):c.uYou.value.w=0;let It=M&&M.beat;c.uBeatX.value=It?(J-It[1])/(60/It[0]):-1,c.uBeatP.value=It?60/It[0]:.5;let jt=0,Vt=null;if(b.length&&S&&L){let Ft=0,te=b.length;for(;Ft<te;){let ge=Ft+te>>1;b[ge].t+b[ge].len<J-.35?Ft=ge+1:te=ge}for(let ge=Ft;ge<b.length&&jt<Gc;ge++){let _e=b[ge];if(_e.t>J+c.uSpan.value*1.05)break;c.uNotes.value[jt++].set(_e.t-J,AM[_e.kind]||0,_e.len,_e.first?1:0),!Vt&&_e.t>J&&(Vt=_e)}}c.uNoteN.value=jt,!K&&Vt&&T[Vt.kind]&&xt(Vt.kind==="call"&&Vt.label?Vt.label:T[Vt.kind],"NEXT",.55);let kt=K?1:Vt?.85:0;c.uPop.value+=(kt-c.uPop.value)*Math.min(1,Rt*(kt>c.uPop.value?12:5)),!n&&K&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(Z-vt)/300))),h.u.t.value.x=p.u.t.value.x=S&&L?J-B:99,h.u.t.value.y=p.u.t.value.y=nt}let rt=new Di,U=new me,pt=new O,I=s?[160,240,360]:[160,240,360,480,640];function ut(Z,Rt,L,q){if(Lt+=((L||16.7)-Lt)*.08,!Yt)return;U.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),rt.setFromProjectionMatrix(U);let J=0;for(let It of o){if(It.cur.m!=="crowd"&&!(It.trDur&&It.from.m==="crowd"))continue;It.mesh.getWorldPosition(pt),It.mesh.geometry.boundingSphere||It.mesh.geometry.computeBoundingSphere();let jt=It.mesh.geometry.boundingSphere.radius*Math.max(It.mesh.scale.x,It.mesh.scale.y);if(!rt.intersectsSphere({center:pt,radius:jt}))continue;let Vt=Math.max(1,Z.position.distanceTo(pt));J=Math.max(J,It.h/(2*Vt*Math.tan(Z.fov*Math.PI/360))*Rt)}if(J<24)return;let st=I.find(It=>It>=J*1.1)||I[I.length-1];if(st!==Q&&(Q=st,it=q),!At||st!==Et&&q-it>1e3){Et=st;let It=Math.round(Et*c.uCrowdAsp.value);At?At.setSize(It,Et):(At=new Hn(It,Et,{minFilter:Rn,magFilter:Rn,depthBuffer:!0}),c.uCrowd.value=At.texture)}if(tt=Lt<18?s?20:30:Lt<24?s?15:24:Lt<33?12:8,J<140&&(tt=Math.min(tt,15)),q-wt<1e3/tt-2)return;wt=q;let Tt=i.getRenderTarget();i.setRenderTarget(At),i.render(t,k),i.setRenderTarget(Tt),Ct++}function ft(Z){c.uLvl.value=Z}let Mt=()=>c.uLvl.value;function St(){let Z=L=>o.filter(q=>q.role===L),Rt={};for(let L of o)L.role!=="side"&&!(L.role in Rt)&&(Rt[L.role]=L.cur.m+(L.cur.m==="vj"?L.cur.vj:""));return{seg:y,type:E?E.type:"",cam:Xt,chartMode:ue,side:Z("side").map(L=>L.cur.m+(L.cur.m==="vj"?L.cur.vj:"")),roles:Rt,count:o.length,tr:o.map(L=>+L.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Ct,hz:tt,res:At?[At.width,At.height]:null},notes:c.uNoteN.value,pop:j,popLvl:+c.uPop.value.toFixed(2),lyric:R,segs:S?S.segs.length:0,board:S?S.segs.map(L=>[+L.t0.toFixed(2),L.type,L.cam]):null}}function Pt(){At&&At.dispose()}return{add:d,finalize:_,setSong:N,setInfo:P,setLine:lt,setSeat:Le,setLevel:ft,level:Mt,setChartMode:_t,update:bt,render:ut,state:St,dispose:Pt,MODE_NAME:wM}}function co(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var CM=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),RM=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function Hp(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,a=null,o=null,l={tex:{value:e},g:{value:new ze(1,1,0,0)},n:{value:new ze(0,0,0,0)},s:{value:new O(n,s,t?1:0)},t:{value:new ze(99,4,0,0)}};function c(){o||([r,a]=co(n,s),o=new Qe(r),o.anisotropy=4,l.tex.value=o)}function h(u){let f=u.trim().split(/\s+/).filter(Boolean),m=Array.from(f.join("")),v=m.length;if(t){if(f.length>=2&&f.length<=4&&Math.max(...f.map(T=>Array.from(T).length))<=11)return f.map(T=>Array.from(T));let S=v<=7?1:v<=16?2:v<=27?3:4,b=Math.ceil(v/S),M=[];for(let T=0;T<v;T+=b)M.push(m.slice(T,T+b));return M}if(v<=12||f.length<2&&v<=16)return[m];let g=Math.ceil(v/2),d=0,_=1e9;for(let S=0;S<f.length-1;S++)d+=Array.from(f[S]).length,Math.abs(d-v/2)<_&&(_=Math.abs(d-v/2),g=d);return _>v*.25&&(g=Math.ceil(v/2)),[m.slice(0,g),m.slice(g)]}function p(u,f,m){c(),a.clearRect(0,0,n,s);let v=h(u).slice(0,4),g=v.reduce((M,T)=>M+T.length,0),d=Math.max(1,...v.map(M=>M.length)),_,S,b;if(t?(_=Math.min(s*.8/d,n*.9/(v.length*1.16),n*.42),S=_*1.16,b=s*.06):(_=Math.min(s*.66/v.length/1.1,n*.94/d),S=_*1.1,b=Math.max(s*.04,(s*.8-v.length*S)/2+(S-_)/2)),a.textAlign="center",a.textBaseline="middle",a.font=`800 ${Math.round(_*.86)}px ${qs}`,a.fillStyle="#fff",v.forEach((M,T)=>M.forEach((x,w)=>{let N,P;t?(N=n/2+(v.length-1)/2*S-T*S,P=b+(w+.5)*_):(N=(n-M.length*_)/2+(w+.5)*_,P=b+T*S+_/2),a.save(),a.translate(N,P),t&&CM.has(x)&&a.rotate(Math.PI/2),t&&RM.has(x)&&a.translate(_*.3,-_*.3),a.fillText(x,0,_*.04),a.restore()})),f){let M=Math.round(t?n*.06:s*.11);for(;a.font=`700 ${M}px ${qs}`,!(a.measureText(f).width<=n*.92||M<=14);)M-=2;a.fillStyle="rgba(226,232,240,.92)",a.fillText(f,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(_,S,b,v.length),l.n.value.set(v[0]?v[0].length:0,v[1]?v[1].length:0,v[2]?v[2].length:0,v[3]?v[3].length:0),l.t.value.z=m,l.t.value.w=g,o.needsUpdate=!0}return{u:l,draw:p}}function PM(i){let n=null,s=null,r=null;function a(o,l){r||([n,s]=co(1024,256),r=new Qe(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let c=150;for(;s.font=`900 ${c}px ${qs}`,!(s.measureText(o).width<=1024*.94||c<=40);)c-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=c*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(o,1024/2,256*.62),s.fillStyle="#fff",s.fillText(o,1024/2,256*.62),l&&(s.font=`800 46px ${qs}`,s.fillStyle="#ffe08a",s.fillText(l,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}return{tex:r,draw:a}}function IM(i){let n=null,s=null,r=null;function a(o,l){r||([n,s]=co(640,200),r=new Qe(n),r.colorSpace=De,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let c=40;s.beginPath(),s.moveTo(c,8),s.arcTo(632,8,632,192,c),s.arcTo(632,192,8,192,c),s.arcTo(8,192,8,8,c),s.arcTo(8,8,632,8,c),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${qs}`,s.fillText(o||"YOU",640/2,l?200*.38:200/2,640*.9),l&&(s.font=`700 44px ${qs}`,s.fillText(l,640/2,200*.74,640*.9)),r.needsUpdate=!0}return{draw:a,ready:()=>!!r,asp:640/200}}function LM(){let[t,e]=co(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,a,o=78)=>{e.font=`${o}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,a*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${qs}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new Qe(t);return s.colorSpace=De,s}function DM(){let[i,t]=co(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Qe(i);return n.colorSpace=De,n}var NM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,UM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${Gc}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${Gc}; i++) {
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
  }`;function Xp(i,t){let e=new be(1,1);return e.translate(0,.5,0),Array.from({length:t},(n,s)=>{let r=new qt(e,new Re({uniforms:{...i,uS:{value:s}},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        varying vec2 vUv; uniform float uFireT, uTime, uS;
        void main() {
          float life = uFireT - mod(uS, 3.0) * .07;               // \u6BCF\u652F\u932F\u958B\u4E00\u9EDE\u9EDE\u5674
          if (life < 0.0 || life > 2.2) discard;
          float h = smoothstep(0.0, .15, life) * (1.0 - smoothstep(1.0, 1.9, life));
          float y = vUv.y / max(h, .01);
          if (y > 1.0) discard;
          float n = sin(y * 11.0 - uTime * 18.0 + uS * 3.0) * .06 + sin(y * 27.0 - uTime * 29.0 + uS) * .03;
          float x = abs(vUv.x - .5 + n * y);
          float w = mix(.3, .03, pow(y, .8));
          float a = smoothstep(w, w * .25, x) * pow(1.0 - y, .5) * smoothstep(1.9, 1.2, life + y * .3);
          vec3 c = mix(vec3(1.0, .93, .72), vec3(1.0, .42, .08), smoothstep(.05, .55, y));
          c = mix(c, vec3(.75, .12, .02), smoothstep(.6, 1.0, y));
          gl_FragColor = vec4(c, a * .9);
        }`}));return r.renderOrder=3,r})}function qp(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var FM={truss:24,mh:30,up:22,follow:40},OM={truss:.3,mh:.4,up:.24,follow:.32},BM={truss:.55,mh:.6,up:.4},zM=new Ut("#fff3df"),kM=new Ut("#eef2ff");function Yp(i,t,e,{scale:n=1}={}){let s=(d,_,S)=>{let b=new cn(_,S,d,28,1,!0);return b.translate(0,-d/2,0),b},r=Object.fromEntries(Object.entries(FM).map(([d,_])=>[d,_*n])),a={truss:s(r.truss,.1,2.2*n),mh:s(r.mh,.04,.55*n),up:s(r.up,.05,.9*n),follow:s(r.follow,.12,1.3*n)},o=new be(1,1),l=(d,_,S)=>{let b=new Re({uniforms:{...t,uCol:{value:new Ut},uI:{value:.5},uLen:{value:r[d]},uK:{value:OM[d]}},transparent:!0,depthWrite:!1,blending:Ge,side:tn,vertexShader:`
        uniform float uLen;
        varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
        void main() {
          vT = -position.y / uLen;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vD = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
        uniform vec3 uCol; uniform float uI, uK;
        ${pi}
        void main() {
          float f = pow(abs(dot(vN, vV)), 1.8);
          float a = uI * uK * f * pow(1.0 - vT, 1.3) * smoothstep(0.0, .03, vT) * mix(.45, 1.0, fogK(vD));
          gl_FragColor = vec4(uCol, a);
        }`}),M=new qt(a[d],b);if(M.userData={kind:d,i:_,side:_%2?1:-1,ph:_*1.7,col:_%3,...S},i.add(M),d!=="follow"){let T=new qt(o,new Re({uniforms:{uCol:b.uniforms.uCol,uI:{value:0}},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
          varying vec2 vUv; uniform vec3 uCol; uniform float uI;
          void main() {
            float r = length(vUv - .5) * 2.0;
            float core = smoothstep(.42, .28, r), halo = exp(-r * r * 7.0);
            gl_FragColor = vec4(mix(uCol, vec3(1.0), core * .65), (core * .8 + halo * .45) * uI);
          }`}));T.scale.setScalar(BM[d]*Math.sqrt(n)),T.renderOrder=3,i.add(T),M.userData.lens=T}return M},c=[...Array.from({length:e.truss||0},(d,_)=>l("truss",_,{n:e.truss})),...Array.from({length:e.mh||0},(d,_)=>l("mh",_,{n:e.mh})),...Array.from({length:e.up||0},(d,_)=>l("up",_,{n:e.up})),...Array.from({length:e.follow||0},(d,_)=>l("follow",_,{n:e.follow}))];function h(){c.forEach(d=>{d.userData.lens&&d.userData.lens.position.copy(d.position).add(new O(0,d.userData.kind==="truss"?-.3:0,.3))})}function p(d){c.forEach(_=>{let{kind:S,i:b,col:M}=_.userData,T=_.material.uniforms.uCol.value;S==="follow"?T.copy(zM):S==="mh"&&b%3!==1?T.copy(kM):T.set(d[M%d.length])})}let u=new O,f=new xn,m=new O(0,-1,0),v=new O;function g(d,{floorY:_,follow:S,fk:b=0}){c.forEach(M=>{let{kind:T,side:x,ph:w,i:N,n:P}=M.userData;if(T==="truss"){let D=x*(.15+.25*Math.sin(d.t*.31+w))+Math.sin(d.swing*Math.PI*.5+w)*.06,B=.35+.35*(.5+.5*Math.sin(d.t*.23+w*1.3))+d.raise*.2;u.set(Math.sin(D)*Math.sin(B),-Math.cos(B),Math.cos(D)*Math.sin(B)).normalize(),M.scale.set(1,Math.min(1.4,(M.position.y-_)/-u.y/r.truss),1),M.material.uniforms.uI.value=.55+d.hit*.6+d.raise*.5}else if(T==="mh"){let D=(N-(P-1)/2)/((P-1)/2),B=N%2?1:-1,nt=.5+.5*Math.sin(d.t*.45+Math.floor(N/2)*.7),R=B*(.16+.34*nt)+D*.12+Math.sin(d.swing*Math.PI+N)*.04,$=.08+.14*(.5+.5*Math.sin(d.t*.3+w))+d.raise*.45;u.set(Math.sin(R),Math.cos(R)*Math.cos($),Math.sin($)).normalize(),M.scale.set(1,1,1),M.material.uniforms.uI.value=.35+d.hit*1+d.raise*.45+b*.3}else if(T==="up"){let B=(N-(P-1)/2)/((P-1)/2)*(.32+.18*Math.sin(d.t*.4))+Math.sin(d.swing*Math.PI+N*.4)*.1,nt=.12+d.raise*.4+.06*Math.sin(d.t*.5+w);u.set(Math.sin(B),Math.cos(B)*Math.cos(nt),Math.sin(nt)).normalize(),M.scale.set(1,1,1),M.material.uniforms.uI.value=.45+d.hit*.9+d.raise*.4}else{S(M,d,v),u.subVectors(v,M.position);let D=u.length();u.normalize(),M.scale.set(1,D/r.follow,1),M.material.uniforms.uI.value=.7+d.raise*.3}f.setFromUnitVectors(m,u),M.quaternion.copy(f),M.userData.lens&&(M.userData.lens.material.uniforms.uI.value=M.material.uniforms.uI.value*(.3+.7*Math.max(0,u.z)))})}return{beams:c,placeLenses:h,setColors:p,update:g}}var GM=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,VM=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit;
  ${pi}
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
  }`,HM=`
  varying float vT; varying float vD;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,WM=`
  varying float vT; varying float vD;
  uniform vec3 uCol; uniform float uI;
  ${pi}
  void main() {
    float a = uI * pow(1.0 - vT, 1.15) * smoothstep(0.0, 0.02, vT) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(uCol, a);
  }`;function Zp({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:a,trussY:o,zBack:l,venue:c,fxCfg:h={},mobile:p=!1,reduce:u=!1,silhouetteTex:f,glowTex:m}){let v=h||{},g=new nn;i.add(g);let d=null,_=0;if(v.splitScreen&&s){let{sc:Q,pos:it}=s,wt=Q.w/2+.15,Ct=new Mn({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),tt=new ke({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Ge}),Lt=Xt=>{let Dt=new nn,ee=new qt(new Fe(wt,Q.h+.2,.14),Ct);Dt.add(ee);let Qt=new qt(new be(.18,Q.h),tt);return Qt.position.set(-Xt*(wt/2-.09),0,.09),Dt.add(Qt),Dt.position.set(it.x+Xt*(wt/2),it.y,it.z+.12),t.add(Dt),{g:Dt,side:Xt,x0:it.x+Xt*(wt/2),travel:wt+1.4}};d={list:[Lt(-1),Lt(1)],seamMat:tt,doorMat:Ct}}let S={uWater:{value:0}},b=[],M=!1,T=0,x=0;function w(){if(M||!v.water)return;M=!0;let Q=new Re({uniforms:{...e,...S},transparent:!0,depthWrite:!1,blending:Ge,side:tn,vertexShader:GM,fragmentShader:VM}),it=new be(1,1);it.translate(0,.5,0);let wt=p?4:6;for(let Ct=0;Ct<wt;Ct++){let tt=(Ct+.5)/wt-.5,Lt=new qt(it,Q);Lt.position.set(tt*(n.w*.78),n.h,a-.45),Lt.scale.set(2.8,12.5,1),Lt.visible=!1,g.add(Lt),b.push(Lt)}}let N=[],P=!1;function D(){if(P||!v.lasers)return;P=!0;let Q=p?12:20,it=new cn(.035,.18,140,6,1,!0);it.translate(0,-70,0);for(let wt=0;wt<Q;wt++){let Ct=wt/(Q-1)*2-1,tt=new Re({uniforms:{...e,uCol:{value:new Ut("#38c6ff")},uI:{value:0}},transparent:!0,depthWrite:!1,blending:Ge,side:tn,vertexShader:HM,fragmentShader:WM}),Lt=new qt(it,tt);Lt.position.set(Ct*(n.w*.44),o-.2,r.z+1.5),Lt.userData={k:Ct,i:wt,mat:tt},Lt.visible=!1,g.add(Lt),N.push(Lt)}}let B=null,nt=!1,R=!1,$=0,K=null,j=null,vt=v.roam||"";function lt(){if(!(nt||!vt)){if(nt=!0,vt==="balloon"){B=new nn,j=new Mn({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Q=new qt(new ka(4.2,20,14),j);Q.position.y=6.2,B.add(Q),K=new Yn(new Wn({map:m,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Ge,depthWrite:!1})),K.scale.set(14,14,1),K.position.y=6.2,B.add(K);let it=new ke({color:"#cbd5e1"});for(let[tt,Lt]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Xt=new qt(new cn(.03,.03,3.2,4),it);Xt.position.set(tt,2.5,Lt),B.add(Xt)}let wt=new qt(new Fe(2.1,1.1,2.1),new Mn({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));wt.position.y=.55,B.add(wt);let Ct=new Yn(new Wn({map:f,transparent:!0,depthWrite:!1}));Ct.scale.set(1.25,2.1,1),Ct.position.set(0,1.55,0),B.add(Ct),B.visible=!1,i.add(B)}else if(vt==="cart"){B=new nn,j=new Mn({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Q=new qt(new Fe(3.6,1.4,2.6),j);Q.position.y=.7,B.add(Q);let it=new qt(new Fe(3.75,.16,2.75),new ke({color:"#7dd3fc"}));it.position.y=1.42,B.add(it),K=new Yn(new Wn({map:m,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Ge,depthWrite:!1})),K.scale.set(8,8,1),K.position.y=2.4,B.add(K);let wt=new Yn(new Wn({map:f,transparent:!0,depthWrite:!1}));wt.scale.set(1.25,2.1,1),wt.position.set(0,2.45,0),B.add(wt),B.visible=!1,i.add(B)}}}function xt(Q){if(B){if(vt==="balloon"){let it=Q*Math.PI*2,wt=Math.min(48,c.floor.w*.42),Ct=Math.min(54,(l-a)*.42),tt=a+Ct+8;B.position.set(Math.sin(it)*wt,22+Math.sin(it*2)*1.8,tt-Math.cos(it)*Ct)}else if(vt==="cart"){let it=Q*Math.PI*2,wt=41,Ct=Math.min(62,(l-a)*.44),tt=a+Ct+6;B.position.set(Math.sin(it)*wt,.05,tt-Math.cos(it)*Ct),B.rotation.y=it+Math.PI/2}}}function k(Q){return vt?(R=!!Q,R&&(lt(),xt($)),R):!1}let At=new Ut;function Et(Q,it,wt,Ct){if(d){_+=((it?1:0)-_)*Math.min(1,Q*(u?40:1.8));let Xt=_<.5?2*_*_:1-Math.pow(-2*_+2,2)/2;d.list.forEach(Dt=>{Dt.g.position.x=Dt.x0+Dt.side*Dt.travel*Xt,Dt.g.visible=_<.995}),d.seamMat.color.copy(e.uC1.value),d.seamMat.opacity=(1-Xt)*(.45+.45*(1-Ct))}let tt=it||Ct<.98;if(v.water&&(tt||T>.02)){w(),tt&&e.uFireK.value>.1&&(x=Math.max(x,2.4)),x>0&&(x=Math.max(0,x-Q));let Lt=tt&&wt?Math.max(e.uFireK.value,x>0?Math.min(1,x*.8):0,wt.raise>.65?(wt.raise-.55)*1.6:0):0;T+=(Lt-T)*Math.min(1,Q*(Lt>T?7:2.6)),S.uWater.value=T;let Xt=T>.02;for(let Dt=0;Dt<b.length;Dt++)b[Dt].visible=Xt}if(v.lasers&&(tt||P)){tt&&D();let Lt=tt&&wt,Xt=wt&&wt.t||0,Dt=wt&&wt.hit||0,ee=wt&&wt.raise||0,Qt=e.uFireK.value,Yt=Lt?sn.clamp(.16+Dt*.34+ee*.36+Qt*.45,0,.95):0;for(let ue=0;ue<N.length;ue++){let ne=N[ue],{k:le,mat:se}=ne.userData;if(ne.visible=Yt>.04,!ne.visible)continue;let Te=u?0:Math.sin(Xt*.9+le*2.2)*.28,re=-Math.PI*.68-Math.cos(Xt*.55+Math.abs(le)*1.6)*.16;ne.rotation.set(re,le*.55+Te,le*.38),At.copy(ue%2?e.uC2.value:e.uC1.value),se.uniforms.uCol.value.copy(At),se.uniforms.uI.value=Yt}}if(vt&&(R||nt)){let Lt=R&&tt;if(Lt&&lt(),B&&(B.visible=Lt,Lt)){u||($=($+Q/46)%1),xt($);let Xt=e.uC1.value;j&&j.emissive.copy(Xt),K&&K.material.color.copy(Xt)}}}return{update:Et,setRoam:k,triggerWater(){v.water&&(w(),x=2.4)},isRoam:()=>R&&!!vt,roamKind:()=>vt,state:()=>({doors:d?+_.toFixed(2):null,water:v.water?+T.toFixed(2):null,lasers:N.length?N.filter(Q=>Q.visible).length:0,roam:R&&vt?vt:null})}}var XM=`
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
  }`,qM=`
  uniform vec3 uC1; uniform float uFireK;
  varying float vAlpha; varying float vD;
  ${pi}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.82, 0.94, 1.0), 0.55), vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    gl_FragColor = vec4(col, g * vAlpha * fogK(vD));
  }`,YM=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,ZM=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer;
  ${pi}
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
  }`,KM=`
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
  }`,$M=`
  uniform vec3 uC1;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u5230\u53D7\u5149\u89D2\u6642\u9583\u767D\u5149
    vec3 silver = vec3(0.82, 0.90, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.45, 0.88, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.65, vec3(1.0, 1.0, 1.0), 0.35 + vGlint * 0.65);
    gl_FragColor = vec4(col, vAlpha * (0.65 + vGlint * 0.35));
  }`,JM=`
  attribute vec3 aPos;
  attribute float aPhase;
  uniform float uSize;
  varying vec2 vUv; varying float vPhase; varying float vD;
  void main() {
    vUv = uv;
    vPhase = aPhase;
    vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
    vD = -mv.z;
    // \u6C38\u9060\u9762\u5411\u93E1\u982D\uFF08Billboard\uFF09\uFF0C\u6A6B\u5411\u62C9\u5BEC\u505A\u8B8A\u5F62\u93E1\u982D\u70AB\u5149
    mv.xy += position.xy * vec2(uSize * 3.8, uSize * 1.15);
    gl_Position = projectionMatrix * mv;
  }`,jM=`
  varying vec2 vUv; varying float vPhase; varying float vD;
  uniform vec3 uC1; uniform float uTime, uHit, uRaise, uFireK, uHouse;
  ${pi}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    // \u4E2D\u5FC3\u71BE\u767D\u6838\u5FC3\uFF0B\u6C34\u5E73\u51B7\u85CD\uFF0F\u6696\u767D\u5149\u6591\u689D\u7D0B
    float core = exp(-dot(p * vec2(3.6, 1.6), p * vec2(3.6, 1.6)) * 3.2);
    float streak = exp(-abs(p.y) * 11.0) * exp(-p.x * p.x * 2.2);
    float halo = exp(-dot(p * vec2(1.4, 1.1), p * vec2(1.4, 1.1)) * 2.4);
    float pulse = 0.72 + 0.28 * sin(uTime * 5.0 + vPhase);
    float power = (uHit * 0.75 + uRaise * 0.45 + uFireK * 0.85) * pulse * (1.0 - uHouse);
    if (power <= 0.04) discard;
    vec3 tint = mix(mix(uC1, vec3(0.76, 0.92, 1.0), 0.55), vec3(1.0, 0.82, 0.55), uFireK * 0.55);
    vec3 col = mix(tint, vec3(1.0), core * 0.85);
    float a = (core * 0.85 + streak * 0.48 + halo * 0.16) * min(1.0, power * 0.82) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(col, a);
  }`;function Kp({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:a,venue:o,mobile:l=!1,reduce:c=!1,glowTex:h}){let p=l?180:380,u=l?140:280,f=!1,m=null,v=null,g=null,d=[],_=null,S=null,b=null,M=null,T=null,x=null,w=null,N=l?1:2,P=99,D=0,B=-99,nt=new Ut,R=new Ut("#ffffff");function $(){f&&(m.visible=!c&&N>=1,v.setDrawRange(0,N>=2?p:Math.round(p*.55)),d[0].visible=N>=1,d[1].visible=N>=2,_.instanceCount=N>=2?u:Math.round(u*.6))}function K(){if(f)return;f=!0;let xt=new nn;i.add(xt);let k=o.floor.w,At=Math.min(95,Math.abs(a-s)+18),Et=Math.max(16,r+4);v=new ln;let Q=new Float32Array(p*3),it=new Float32Array(p*3),wt=1337,Ct=()=>(wt=wt*16807%2147483647)/2147483647;for(let Gt=0;Gt<p;Gt++)Q[Gt*3]=(Ct()-.5)*k*1.15,Q[Gt*3+1]=Ct()*Et,Q[Gt*3+2]=s-6+Ct()*At,it[Gt*3]=Ct(),it[Gt*3+1]=Ct(),it[Gt*3+2]=Ct();v.setAttribute("position",new In(Q,3)),v.setAttribute("aSeed",new In(it,3)),g={uPR:{value:1},uSpan:{value:[k,Et]}};let tt=new Re({uniforms:{...e,...g},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:XM,fragmentShader:qM});m=new zs(v,tt),m.frustumCulled=!1,xt.add(m);let Lt=Math.min(k*.95,n.w*1.85),Xt=Math.min(36,Math.max(20,At*.42)),Dt=new be(Lt,Xt);for(let Gt=0;Gt<2;Gt++){let et=new Re({uniforms:{...e,uLayer:{value:Gt}},transparent:!0,depthWrite:!1,blending:Ge,side:tn,vertexShader:YM,fragmentShader:ZM}),V=new qt(Dt,et);V.rotation.x=-Math.PI/2,V.position.set(0,n.h+.35+Gt*1.75,s+Xt*.32-4),V.layers.set(2),xt.add(V),d.push(V)}let ee=new be(1,1);_=new fi,_.index=ee.index,_.attributes.position=ee.attributes.position;let Qt=new Float32Array(u*3),Yt=new Float32Array(u*3),ue=new Float32Array(u*4);for(let Gt=0;Gt<u;Gt++){let et=Gt%4-1.5;Qt[Gt*3]=et*(n.w*.24)+(Ct()-.5)*1.4,Qt[Gt*3+1]=n.h+.3,Qt[Gt*3+2]=s-.3,Yt[Gt*3]=et*3.8+(Ct()-.5)*14,Yt[Gt*3+1]=14+Ct()*13,Yt[Gt*3+2]=9+Ct()*24,ue[Gt*4]=Ct()*Math.PI*2,ue[Gt*4+1]=3.2+Ct()*5.5,ue[Gt*4+2]=Ct(),ue[Gt*4+3]=Ct()*.28}_.setAttribute("aOrigin",new fn(Qt,3)),_.setAttribute("aVel",new fn(Yt,3)),_.setAttribute("aMisc",new fn(ue,4)),_.instanceCount=u,S={uAge:{value:99}};let ne=new Re({uniforms:{...e,...S},transparent:!0,depthWrite:!1,side:tn,vertexShader:KM,fragmentShader:$M});b=new qt(_,ne),b.frustumCulled=!1,b.visible=!1,xt.add(b);let le=l?6:8,se=new be(2,2),Te=new fi;Te.index=se.index,Te.attributes.position=se.attributes.position,Te.attributes.uv=se.attributes.uv;let re=new Float32Array(le*3),ce=new Float32Array(le);for(let Gt=0;Gt<le;Gt++){let et=(Gt+.5)/le-.5;re[Gt*3]=et*(n.w*.88),re[Gt*3+1]=r-.45,re[Gt*3+2]=s-1.2,ce[Gt]=Gt*1.15}Te.setAttribute("aPos",new fn(re,3)),Te.setAttribute("aPhase",new fn(ce,1)),Te.instanceCount=le;let Ne=new Re({uniforms:{...e,uSize:{value:Math.max(2,Math.min(3.6,n.w*.075))}},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:JM,fragmentShader:jM});M=new qt(Te,Ne),M.frustumCulled=!1,M.renderOrder=4,xt.add(M),T=new nn,T.visible=!1,T.layers.set(2);let Ae=new qt(new cn(.017,.015,.13,10),new Mn({color:"#151926",roughness:.55,metalness:.35}));Ae.position.y=.065;let X=new qt(new cn(.021,.018,.024,10),new Mn({color:"#94a3b8",roughness:.3,metalness:.8}));X.position.y=.135,x=new ke({color:"#02b4f5",toneMapped:!1});let Le=new qt(new cn(.019,.018,.22,12),x);Le.position.y=.255,w=new ke({map:h,color:"#02b4f5",transparent:!0,opacity:.52,blending:Ge,depthWrite:!1,side:tn});let ve=new qt(new be(.32,.44),w);ve.position.set(0,.255,-.01),T.add(Ae,X,Le,ve),T.traverse(Gt=>{Gt.layers.set(2),Gt.renderOrder=8}),t.add(T),t.parent||i.add(t),$()}function j(){c||(K(),P=0,S.uAge.value=0,b.visible=!0)}function vt(){D=Math.min(1,D+.85)}function lt(xt,k,At,{house:Et,mode:Q,cmp:it,pr:wt}){let Ct=k&&Et<.92;if(!f){if(!Ct&&P>=11)return;K()}g.uPR.value=wt||1,D=Math.max(0,D-xt*3.4),P<11?(P+=xt,S.uAge.value=P,b.visible=P<10.6):b.visible=!1,M.visible=Ct&&!c,N>=1&&(d[0].visible=Ct,d[1].visible=Ct&&N>=2),m.visible=Ct&&!c&&N>=1,Ct&&At&&(At.fire||At.raise>.88&&At.hit>.72)&&(At.t-B>15||P>10.5)&&(B=At.t,j());let tt=Ct&&Q==="seat"&&!it;if(T.visible=tt,tt&&At){let Lt=c?0:Math.sin(At.swing*Math.PI),Xt=At.hit||0,Dt=At.raise||0,ee=D*.11+Dt*.04;T.position.set(.24-Lt*.018,-.34+Math.abs(Lt)*.038+Xt*.016+ee,-.52),T.rotation.set(.18-Lt*.34-D*.45-Dt*.14,-.14,.24-Lt*.18),nt.copy(e.uC1.value),x.color.copy(nt).lerp(R,.22+Xt*.25+D*.3),w.color.copy(nt),w.opacity=.42+Xt*.24+Dt*.16+D*.28}}return{update:lt,launchConfetti:j,pump:vt,setTier(xt){N=Math.max(0,Math.min(2,xt)),$()},state(){return{tier:N,confetti:f?b.visible:!1,blinders:f?M.visible:!1,penlight:f?T.visible:!1,haze:f?d.filter(xt=>xt.visible).length:0}}}}var ku=new be(1,1);function Gu(i,t){let e=new fi;return e.index=ku.index,e.setAttribute("position",ku.getAttribute("position")),e.setAttribute("uv",ku.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new fn(new Float32Array(t*s),s))),e}var $p=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`,Jp=`
  attribute vec2 aMeta;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
`,QM=`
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
`,t1=`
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
`;function jp(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(o=>o.toFixed(3)).join(", ")})`,r=t?`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;return new Re({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit;
      ${$p}
      ${t?Jp:""}
      void main() {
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
      ${pi}
      ${QM}
      ${n?t1:""}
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
      }`})}function Qp(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        w.y += uRaise * (.3 + aSeed.z * .25) + uClap * (.1 + open * .02) + bounce(aSeed.x);`,s=t?" varying float vFar;":"";return new Re({uniforms:i,transparent:!0,depthWrite:!1,blending:Ge,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.3, .36);
      ${pi}
      ${$p}
      ${t?Jp:""}
      void main() {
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
      }`})}function Vr(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],a=e-s[1],o=r*r+a*a;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(o,c*c)))}}return n.y0+(n.k||0)*o}var tm=()=>{};function ho(i,t,e,n=0){if(!e.length)return null;let s=new ui(i,t,e.length);s.raycast=tm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function Vu(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new ui(i,t,s);r.raycast=tm;let a=new Ut,o=0;for(let[l,c]of e){a.set(l);for(let h of c)r.setMatrixAt(o,h),r.setColorAt(o++,a)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function e1(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var n1=[1.15,1.55],ss=1440;function i1({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(v,g,d,_,S,b)=>b;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),a=[],o=t.cage;o&&a.push([o.at[0],o.at[1]+1.5,n(o.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(v=>v.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];a.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(v=>!r.has(v.block)):e,p=h.length,u=Math.PI*2,f=v=>Math.min(ss-1,Math.floor((v+Math.PI)/u*ss)),m=a.map(([v,g,d])=>{let _=new Uint16Array(p),S=new Uint32Array(ss+1),b=new Uint32Array(p);for(let T=0;T<p;T++)S[(_[T]=f(Math.atan2(h[T].x-v,h[T].z-d)))+1]++;for(let T=0;T<ss;T++)S[T+1]+=S[T];let M=S.slice();for(let T=0;T<p;T++)b[M[_[T]]++]=T;return{x:v,y:g,z:d,start:S,order:b}});return(v,g,d,_,S,b,M)=>{let T=Math.cos(d),x=-Math.sin(d),w=Math.sin(d),N=Math.cos(d),P=M-1.2,D=_+.02,B=S+.02,nt=b;for(let R of m){let $=(R.x-v)*T+(R.z-g)*x,K=(R.x-v)*w+(R.z-g)*N,j=Math.atan2(v-R.x,g-R.z),vt=0,lt=0;for(let At of[-D,D])for(let Et of[-B,B]){let Q=Math.atan2(v+T*At+w*Et-R.x,g+x*At+N*Et-R.z)-j;Q>Math.PI?Q-=u:Q<-Math.PI&&(Q+=u),Q<vt&&(vt=Q),Q>lt&&(lt=Q)}let xt=Math.floor((j+vt+Math.PI)/u*ss),k=Math.floor((j+lt+Math.PI)/u*ss);for(let At=xt;At<=k;At++){let Et=(At%ss+ss)%ss;for(let Q=R.start[Et];Q<R.start[Et+1];Q++){let it=h[R.order[Q]],wt=(it.x-v)*T+(it.z-g)*x-$,Ct=(it.x-v)*w+(it.z-g)*N-K,tt=0,Lt=1;if(Math.abs(wt)>1e-9){let Xt=(-D-$)/wt,Dt=(D-$)/wt;tt=Math.max(tt,Math.min(Xt,Dt)),Lt=Math.min(Lt,Math.max(Xt,Dt))}else if(Math.abs($)>D)continue;if(Math.abs(Ct)>1e-9){let Xt=(-B-K)/Ct,Dt=(B-K)/Ct;tt=Math.max(tt,Math.min(Xt,Dt)),Lt=Math.min(Lt,Math.max(Xt,Dt))}else if(Math.abs(K)>B)continue;if(!(tt>Lt))for(let Xt of n1){let Dt=it.y+Xt-R.y,ee=R.y+Dt*tt,Qt=R.y+Dt*Lt;if(!(Math.min(ee,Qt)>M)){for(;Math.max(ee,Qt)>=nt;)if(nt+=.5,nt>P)return null}}}}}return nt}}function s1({venue:i,prod:t,seats:e,zStage:n,big:s}){let a=(et,V)=>et*65536+V,o=new Map,l=new Map,c=0,h=1/0,p=1/0,u=-1/0,f=!1,m=new Set,v=new Set;for(let et=0;et<e.length;et++){let V=e[et],Y=a(Math.floor(V.x/2),Math.floor(V.z/2)),ht=o.get(Y);if(ht||(ht=[],o.set(Y,ht)),ht.push(V),V.kind==="floor"){f=!0,V.z<p&&(p=V.z),V.z>u&&(u=V.z),m.add(Math.round(V.x*10)/10),v.add(Math.round(V.z*10)/10);continue}V.y>c&&(c=V.y),V.y<h&&(h=V.y);let E=`${V.block}|${V.yaw.toFixed(2)}`,y=l.get(E);y||(y=new Map,l.set(E,y));let G=y.get(V.row);if(!G){let H=V.yaw,_t=Math.cos(H),bt=-Math.sin(H);G={rowNum:V.row,y:V.y,yaw:H,ax:_t,az:bt,nx:Math.sin(H),nz:Math.cos(H),ts:[],sx:0,sz:0,n:0},y.set(V.row,G)}let z=V.x*G.ax+V.z*G.az;G.ts.push(z),G.sx+=V.x,G.sz+=V.z,G.n++}function g(et,V,Y,ht,E,y,G){let z=Math.cos(Y),H=-Math.sin(Y),_t=Math.sin(Y),bt=Math.cos(Y),rt=Math.hypot(ht,E)+.35,U=Math.floor((et-rt)/2),pt=Math.floor((et+rt)/2),I=Math.floor((V-rt)/2),ut=Math.floor((V+rt)/2);for(let ft=U;ft<=pt;ft++)for(let Mt=I;Mt<=ut;Mt++){let St=o.get(a(ft,Mt));if(St)for(let Pt=0;Pt<St.length;Pt++){let Z=St[Pt];if(Z.y+2.1<=y||Z.y>=G)continue;let Rt=Z.x-et,L=Z.z-V,q=Rt*z+L*H,J=Rt*_t+L*bt;if(Math.abs(q)<ht+.23&&Math.abs(J)<E+.22)return!1}}return!0}let d=i1({venue:i,prod:t,seats:e,zStage:n});function _(et){let V=et.px+et.ax*(et.t1-et.mid+.23),Y=et.pz+et.az*(et.t1-et.mid+.23),ht=V+et.ax*.6,E=Y+et.az*.6,y=Math.floor((ht-1.6)/2),G=Math.floor((ht+1.6)/2),z=Math.floor((E-1.6)/2),H=Math.floor((E+1.6)/2),_t=.85;for(let bt=y;bt<=G;bt++)for(let rt=z;rt<=H;rt++){let U=o.get(a(bt,rt));if(U)for(let pt=0;pt<U.length;pt++){let I=U[pt];if(Math.abs(I.y-et.y)>.8)continue;let ut=I.x-V,ft=I.z-Y,Mt=ut*et.ax+ft*et.az,St=ut*et.nx+ft*et.nz;if(Mt>.05&&Math.abs(St)<.65){let Pt=Mt-.23;Pt<_t&&(_t=Pt)}}}return{eX:V,eZ:Y,gap:Math.max(0,_t)}}let S=[];for(let et of l.values()){let V=[];for(let Y of et.values()){Y.ts.sort((_t,bt)=>_t-bt);let ht=Y.ts[0],E=Y.ts[Y.ts.length-1],y=Y.sx/Y.n,G=Y.sz/Y.n,z=y*Y.ax+G*Y.az,H=(ht+E)/2;V.push({rowNum:Y.rowNum,y:Y.y,yaw:Y.yaw,ax:Y.ax,az:Y.az,nx:Y.nx,nz:Y.nz,ts:Y.ts,t0:ht,t1:E,tc:z,mid:H,width:E-ht,px:y+Y.ax*(H-z),pz:G+Y.az*(H-z)})}if(V.sort((Y,ht)=>Y.y-ht.y),V.length){let Y=1/0,ht=-1/0;for(let E of V)E.t0<Y&&(Y=E.t0),E.t1>ht&&(ht=E.t1);S.push({rows:V,partT0:Y,partT1:ht,partMid:(Y+ht)/2,partW:ht-Y})}}let b=new on;b.rotation.order="YXZ";let M=(et,V,Y,ht,E,y,G,z,H=0)=>{b.position.set(V,Y,ht),b.rotation.set(H,E,0),b.scale.set(y,G,z),b.updateMatrix(),et.push(b.matrix.clone())},T=[],x=[],w=[],N=[],P=[],D=[],B=[],nt=[],R=[],$=[],K=[],j=[],vt=[],lt=[],xt=[],k=[],At=[],Et=[],Q=[],it=[],wt=[],Ct=[],tt=[],Lt=[],Xt=[],Dt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},ee=Dt.roof||{y0:25,k:0},Qt=(et,V)=>Vr(i,et,V),Yt=!!ee.open,ue=ee.y0?ee.y0-3:c+14,ne=Math.min(ue,c+13),le=c<8?0:c*.65,se=0,Te=Dt.canopy||{depth:28,outerY:ne,innerY:ne},re=2.2,ce=et=>{let V=et.rows[et.rows.length-1];return!S.some(Y=>{let ht=Y.rows[Y.rows.length-1];if(ht.y<=V.y||ht.nx*V.nx+ht.nz*V.nz<.9)return!1;let E=ht.px-V.px,y=ht.pz-V.pz,G=-(E*V.nx+y*V.nz),z=Math.abs(E*V.ax+y*V.az);return G>1&&G<40&&z<et.partW/2})},Ne=[];function Ae(et,V,Y,ht,E,y,G){if(y<.4||!g(et,V,Y,y/2-.02,.12,G,G+.55))return;M(w,et,G+.23,V,Y,y,.46,.03),M(N,et,G+.47,V,Y,y,.05,.05);let z=Math.max(2,Math.round(y/2.2)+1);for(let H=0;H<z;H++){let _t=-y/2+.08+(y-.16)*H/Math.max(1,z-1);M(P,et+ht*_t,G+.235,V+E*_t,Y,.045,.47,.045)}}function X(et,V,Y,ht,E,y,G){return E<.34||!g(et,Y,ht.yaw,E/2,.44,V-y-.1,V+.35)?!1:(M(K,et+ht.nx*.2,V-y*.55,Y+ht.nz*.2,ht.yaw,E,.22,.44),M(K,et-ht.nx*.2,V-y*.12,Y-ht.nz*.2,ht.yaw,E,.22,.44),G&&(M(j,et+ht.nx*.41,V-y*.44,Y+ht.nz*.41,ht.yaw,E-.06,.03,.04),M(j,et+ht.nx*.01,V-y*.01,Y+ht.nz*.01,ht.yaw,E-.06,.03,.04)),!0)}let Le=(et,V,Y)=>({x:et.px+et.ax*(Y-et.mid),z:et.pz+et.az*(Y-et.mid)}),ve=(et,V,Y,ht,E,y)=>{let G=[0];for(let z=.5;z<=y-1.2;z+=.5)G.push(z);for(let z of G)if(g(et,V,Y,ht,E,z+.08,y))return z;return null};for(let et=0;et<S.length;et++){let V=S[et],{rows:Y,partT0:ht,partT1:E,partMid:y,partW:G}=V,z=Y[0],H=Y[Y.length-1],_t=G+.42,bt=ht-.21,rt=E+.21,U=Math.max(1,Math.round(_t/7.5)),pt=_t/U,I=[];for(let L=0;L<U;L++){let q=bt+(L+.5)*pt,J=Le(z,y,q),st=J.x+z.nx*.5,Tt=J.z+z.nz*.5;if(z.y<=6.5&&g(st,Tt,z.yaw,pt/2-.02,.2,.2,z.y-.1))M(T,st,(z.y+.45)/2,Tt,z.yaw,pt,z.y+.45,.28),g(st,Tt,z.yaw,pt/2-.02,.18,z.y+.1,z.y+.55)&&M(x,st,z.y+.29,Tt,z.yaw,pt,.32,.34),Ae(st,Tt,z.yaw,z.ax,z.az,pt,z.y+.45),Ne.push({x:st,z:Tt,nx:z.nx,nz:z.nz,hw:pt/2}),I.push(null);else{let jt=z.y>6.5&&g(st,Tt,z.yaw,pt/2-.02,.14,z.y+.45-2.2,z.y+1)?2.2:z.y>4&&g(st,Tt,z.yaw,pt/2-.02,.14,z.y-1.05,z.y+1)?1.5:.65;g(st,Tt,z.yaw,pt/2-.02,.14,z.y+.45-jt,z.y+1)&&(M(x,st,z.y+.45-jt/2,Tt,z.yaw,pt,jt,.24),Ae(st,Tt,z.yaw,z.ax,z.az,pt,z.y+.45),Ne.push({x:st,z:Tt,nx:z.nx,nz:z.nz,hw:pt/2}));let Vt=null;if(z.y>=4){let kt=J.x+z.nx*.14,Ft=J.z+z.nz*.14,te=z.y-.35;Vt=ve(kt,Ft,z.yaw,pt/2-.05,.24,te),Vt!==null&&(Vt=d(kt,Ft,z.yaw,pt/2,.22,Vt,te)),Vt!==null&&te-Vt>=1.2?M(D,kt,Vt+(te-Vt)/2,Ft,z.yaw,pt,te-Vt,.44):Vt=null}I.push(Vt)}}if(z.y>=4)for(let L=0;L<=U;L++){let q=L>0?I[L-1]:null,J=L<U?I[L]:null,st=q!==null&&J!==null?Math.max(q,J):q!==null?q:J;if(st===null)continue;let Tt=bt+L*pt,It=Le(z,y,Tt),jt=It.x+z.nx*.22,Vt=It.z+z.nz*.22,kt=z.y-.35,Ft=d(jt,Vt,z.yaw,.26,.25,st,kt);Ft!==null&&kt-Ft>=1.2&&g(jt,Vt,z.yaw,.28,.28,Ft+.08,kt)&&M(B,jt,Ft+(kt-Ft)/2,Vt,z.yaw,.52,kt-Ft,.5)}for(let L=0;L<Y.length-1;L++){let q=Y[L],J=Y[L+1],st=-((J.px-q.px)*q.nx+(J.pz-q.pz)*q.nz);if(st<=1.35)continue;let Tt=Le(q,y,y),It=Le(J,y,y),jt=st-.65;if(jt>.3){let Ft=Math.max(1,Math.round((G+.6)/7.5)),te=(G+.6)/Ft,ge=(Tt.x+It.x)/2,_e=(Tt.z+It.z)/2;for(let xe=0;xe<Ft;xe++){let vn=-(G+.6)/2+(xe+.5)*te,Xn=ge+q.ax*vn,mi=_e+q.az*vn;if(g(Xn,mi,q.yaw,te/2-.04,jt/2,q.y-1.55,q.y+.3)&&M(R,Xn,q.y+.02-.8,mi,q.yaw,te,1.6,jt),L<=2){let Ce=-((q.px-z.px)*q.nx+(q.pz-z.pz)*q.nz)+.8;if(Ce>.7){let Oi=Le(z,y,bt+(xe+.5)*te),ii=Oi.x-z.nx*(Ce/2-.35),Es=Oi.z-z.nz*(Ce/2-.35);g(ii,Es,z.yaw,te/2-.08,Ce/2,z.y-1.55,z.y+.4)&&M(R,ii,z.y+.02-.8,Es,z.yaw,te,1.6,Ce)}}}}let Vt=Math.max(1,Math.round((J.width+.42)/7.5)),kt=(J.width+.42)/Vt;for(let Ft=0;Ft<Vt;Ft++){let te=-(J.width+.42)/2+(Ft+.5)*kt,ge=J.px+J.ax*te+J.nx*.5,_e=J.pz+J.az*te+J.nz*.5;g(ge,_e,J.yaw,kt/2-.04,.14,J.y-.65,J.y+.5)&&M(x,ge,J.y+.05,_e,J.yaw,kt,.82,.22),Ae(ge,_e,J.yaw,J.ax,J.az,kt,J.y+.45)}}for(let L of[-1,1]){let q=L<0?ht-.52:E+.52,J=Le(z,y,q),st=z.y<=6.5?0:Math.max(0,z.y-2.6),Tt=Y[Math.floor(Y.length/2)],It=L<0?Tt.t0-2.25:Tt.t1+2.25,jt=Le(Tt,y,It);if(g(jt.x,jt.z,z.yaw,1.65,1.5,Tt.y-1.2,Tt.y+1.4)){for(let Vt=0;Vt<Y.length;Vt++){let kt=Y[Vt],Ft=Le(kt,y,q),te=ve(Ft.x,Ft.z,kt.yaw,.17,.46,kt.y+.2),ge=te!==null?Math.max(st,te):kt.y-1.6,_e=kt.y+.25-ge;_e>.6&&g(Ft.x,Ft.z,kt.yaw,.17,.48,ge+.05,kt.y+.45)&&M(nt,Ft.x,ge+_e/2,Ft.z,kt.yaw,.34,_e,.96)}if(J&&z.y>4&&g(J.x+z.nx*.25,J.z+z.nz*.25,z.yaw,.17,.23,st+.1,z.y+.45)){let Vt=z.y+.45-st;M(nt,J.x+z.nx*.25,st+Vt/2,J.z+z.nz*.25,z.yaw,.3,Vt,.46)}}}let ut=_t+.6,ft=Yt?Math.min(4.5,H.y+1.2):Math.min(6,H.y+2.4),Mt=Le(H,y,y),St=Math.max(1,Math.round(ut/7.5)),Pt=ut/St;for(let L=0;L<St;L++){let q=-ut/2+(L+.5)*Pt,J=Mt.x+H.ax*q-H.nx*.85,st=Mt.z+H.az*q-H.nz*.85;if(g(J,st,H.yaw,Pt/2-.04,.25,H.y+1.4-ft,H.y+1.6)&&M($,J,H.y+1.4-ft/2,st,H.yaw,Pt,ft,.35),!Yt&&H.y<c-2){let Tt=Mt.x+H.ax*q-H.nx*2.1,It=Mt.z+H.az*q-H.nz*2.1;g(Tt,It,H.yaw,Pt/2-.06,1.15,H.y-.8,H.y+.3)&&M(R,Tt,H.y-.35,It,H.yaw,Pt,.8,2.4)}}let Z=[],Rt=[];for(let L=0;L<Y.length;L++){let q=Y[L],J=L>0?Math.max(.28,Math.min(.65,q.y-Y[L-1].y)):.42,st=[];for(let kt=0;kt<q.ts.length-1;kt++){let Ft=q.ts[kt+1]-q.ts[kt],te=(q.ts[kt]+q.ts[kt+1])/2;if(Ft>1.15&&Ft<3.2){let ge=Math.min(.88,Ft-.54),_e=q.px+q.ax*(te-q.mid),xe=q.pz+q.az*(te-q.mid);X(_e,q.y,xe,q,ge,J,L%2===0)}else Ft>=2.4&&Ft<=12&&st.push({ri:L,tMid:te,gap:Ft,y:q.y,r:q})}for(let kt of st){let Ft=null;for(let te of Rt)if(Math.abs(kt.tMid-te.tMid)<1.2&&Math.abs(kt.gap-te.gap)<1.8){Ft=te;break}if(Ft)Ft.rows.push(kt),Ft.tMid=(Ft.tMid*(Ft.rows.length-1)+kt.tMid)/Ft.rows.length;else{let te={tMid:kt.tMid,gap:kt.gap,rows:[kt]};Z.push(te),st._groups=st._groups||[]}kt._group=Ft||Z[Z.length-1]}Rt=st.map(kt=>kt._group);let{eX:Tt,eZ:It,gap:jt}=_(q),Vt=Math.min(.76,jt-.08);if(Vt>=.34){let kt=Tt+q.ax*(jt/2),Ft=It+q.az*(jt/2);X(kt,q.y,Ft,q,Vt,J,L%2===0)}}for(let L of Z){if(L.rows.length<2)continue;let q=L.rows[0],J=L.rows[L.rows.length-1],st=q.r,Tt=J.r,It=st.px+st.ax*(L.tMid-st.mid),jt=st.pz+st.az*(L.tMid-st.mid),Vt=Tt.px+Tt.ax*(L.tMid-Tt.mid),kt=Tt.pz+Tt.az*(L.tMid-Tt.mid);if(L.gap<=5.8){let Ft=Math.min(L.gap-.85,2.8);if(Ft>=1.2){let te=Vt-Tt.nx*.25,ge=kt-Tt.nz*.25;g(te,ge,Tt.yaw,Ft/2+.25,.7,Tt.y-.1,Tt.y+2.5)&&(M(vt,te,Tt.y+1,ge,Tt.yaw,Ft,2,1),M(x,te,Tt.y+2.15,ge,Tt.yaw,Ft+.5,.28,1.15),M(xt,te+Tt.nx*.62,Tt.y+2.15,ge+Tt.nz*.62,Tt.yaw,.52,.15,.06));for(let _e of[-1,1])for(let xe of L.rows){let vn=xe.r.px+xe.r.ax*(L.tMid+_e*(Ft/2+.15)-xe.r.mid),Xn=xe.r.pz+xe.r.az*(L.tMid+_e*(Ft/2+.15)-xe.r.mid);g(vn,Xn,xe.r.yaw,.08,.42,xe.y,xe.y+.95)&&M(P,vn,xe.y+.42,Xn,xe.r.yaw,.04,.84,.04)}}}else{let Ft=Math.min(L.gap-1,8.2),te=(It+Vt)/2,ge=(jt+kt)/2,_e=Math.max(1.8,Math.hypot(Vt-It,kt-jt)+.5),xe=Math.max(2.2,Tt.y-st.y+2);for(;Ft>=3&&d(te,ge,Tt.yaw,Ft/2+.15,_e/2+.125,st.y,st.y+xe+.28)!==st.y;)Ft-=.5;Ft>=3&&g(te,ge,Tt.yaw,Ft/2,_e/2,st.y-.1,st.y+xe+.4)&&(M(D,te,st.y+xe/2,ge,Tt.yaw,Ft,xe,_e),M(x,te,st.y+xe+.14,ge,Tt.yaw,Ft+.3,.28,_e+.25),M(Lt,te+Tt.nx*(_e/2+.02),st.y+xe*.58,ge+Tt.nz*(_e/2+.02),Tt.yaw,Ft*.72,.22,.05))}}if(z.y>5&&z.width>9){let L=H.px-H.nx*1.35,q=H.pz-H.nz*1.35;g(L,q,H.yaw,1.5,.75,H.y-.2,H.y+2.6)&&(M(vt,L,H.y+1.05,q,H.yaw,2.4,2.1,1.1),M(lt,L,H.y+2.22,q,H.yaw,2.9,.32,1.3),M(xt,H.px-H.nx*.66,H.y+2.22,H.pz-H.nz*.66,H.yaw,.52,.14,.06))}if(Yt&&H.y>=le&&ce(V)){let{depth:L,outerY:q,innerY:J}=Te,st=Math.atan2(q-J,L),Tt=Math.hypot(L,q-J),It=(q+J)/2,jt=L/2-re,Vt=L-re;if(_t>15||se%2===0){let te=H.px-H.nx*re,ge=H.pz-H.nz*re;g(te,ge,H.yaw,.7,.8,0,q)&&(M(k,te,q/2,ge,H.yaw,1.15,q,1.35),M(At,H.px+H.nx*jt,It+.35,H.pz+H.nz*jt,H.yaw,.55,.75,Tt,st))}let kt=_t+2.6,Ft=Le(H,y,y);M(Et,Ft.x+H.nx*jt,It,Ft.z+H.nz*jt,H.yaw,kt,1,Tt,st),M(Q,Ft.x+H.nx*Vt,J-.35,Ft.z+H.nz*Vt,H.yaw,kt,.9,.45),se++}}if(!Yt&&isFinite(h)&&h>=3&&h<=7){let et=e1(i),V=t&&t.stage,Y=V&&n?n(V.setback)-.6:1e9,ht=V&&n?n(V.setback+V.d)+.6:-1e9,E=V?V.w/2+.6:0,y=(G,z,H,_t)=>{for(let bt=0;bt<Ne.length;bt++){let rt=Ne[bt];if(rt.nx*H+rt.nz*_t<.7)continue;let U=G-rt.x,pt=z-rt.z,I=Math.abs(U*rt.nx+pt*rt.nz),ut=Math.abs(U*-rt.nz+pt*rt.nx);if(I<1.25&&ut<rt.hw+.3)return!0}return!1};for(let G=0;G<et.length;G++){let z=et[G],H=et[(G+1)%et.length],_t=H[0]-z[0],bt=H[1]-z[1],rt=Math.hypot(_t,bt);if(rt<.5)continue;let U=_t/rt,I=-(bt/rt),ut=U,ft=(z[0]+H[0])/2,Mt=(z[1]+H[1])/2;I*-ft+ut*-Mt<0&&(I=-I,ut=-ut);let St=Math.atan2(I,ut),Pt=Math.max(1,Math.round(rt/5)),Z=rt/Pt;for(let Rt=0;Rt<Pt;Rt++){let L=(Rt+.5)/Pt,q=z[0]+_t*L-I*.32,J=z[1]+bt*L-ut*.32;if(Math.abs(q)<E&&J>Y&&J<ht||y(q,J,I,ut)||!g(q,J,St,Z/2-.04,.24,.1,h+1))continue;let st=h+.45;if(M(T,q,st/2,J,St,Z+.25,st,.28),M(x,q,h+.29,J,St,Z+.25,.32,.34),Ae(q,J,St,Math.cos(St),-Math.sin(St),Z+.2,h+.45),Math.abs(I)>.3&&Math.abs(ut)>.3){let It=q-I*1.4,jt=J-ut*1.4;g(It,jt,St,Z/2,1.1,h-.6,h+.4)&&M(R,It,h-.35,jt,St,Z+1.2,.8,2.4)}}}}if(s>1.2&&c>12&&f){let et=[...m].sort((U,pt)=>U-pt),V=[...v].sort((U,pt)=>U-pt),Y=[],ht=[];for(let U=1;U<et.length;U++)et[U]-et[U-1]>=1.4&&Y.push((et[U]+et[U-1])/2);for(let U=1;U<V.length;U++)V[U]-V[U-1]>=2.2&&ht.push((V[U]+V[U-1])/2);let E=(U,pt)=>U.length?U.reduce((I,ut)=>Math.abs(I-pt)<Math.abs(ut-pt)?I:ut):pt,y=(i.floor&&i.floor.d||160)/2,G=E(Y,-20),z=E(Y,20),H=E(ht,p+(u-p)*.48),_t=Math.min(u+3,y-3.5),bt=[[G,H],[z,H],[G,_t],[z,_t]];for(let[U,pt]of bt)if(g(U,pt,0,.55,.55,-.5,5)){for(let I of[-.36,.36])for(let ut of[-.36,.36])M(it,U+I,7.25,pt+ut,0,.12,14.5,.12);for(let I of[4.5,9,13.8])M(it,U,I,pt,0,.92,.11,.92);for(let I=0;I<6;I++)M(wt,U,11.2+I*.46,pt+.46,0,1,.38,.62,.18+I*.03);M(Ct,U,14.75,pt,0,.18,.18,.18)}let rt=Math.min(u+4.5,y-3.5);g(0,rt,0,4.7,2.7,-.5,4)&&(M(tt,0,1.5,rt,0,9,3,5),M(tt,0,3.15,rt,0,9.6,.24,5.4),M(Lt,0,1.35,rt-1.6,0,5.5,.18,.35))}let Gt=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(Gt&&n){let[et,V]=[Gt.at[0],n(Gt.at[1])],{w:Y,d:ht}=Gt;if(g(et,V,0,Y/2,ht/2,-.5,1.4)){M(tt,et,.08,V,0,Y,.16,ht),M(tt,et,.56,V-ht/2+.45,0,Y*.86,.8,.7);for(let E of[-1,1])M(tt,et+E*Y*.36,.7,V+ht/2-.35,0,Y*.2,1.08,.55);for(let E of[-.28,0,.28])M(tt,et+E*Y,1.12,V-ht/2+.4,0,.72,.34,.05),M(Lt,et+E*Y,1.12,V-ht/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let et=t.stage,V=Array.isArray(t.screens)?t.screens:[],Y=16;for(let bt of V)Math.abs(bt.at[0])-bt.w/2<et.w/2+2&&(Y=Math.max(Y,bt.at[1]+bt.h/2+1));Yt||(Y=Math.min(Y,Qt(0,n(et.setback+et.d))-2.2));let ht=n(et.setback+3),E=n(et.setback+et.d-1.5),y=(ht+E)/2,G=Math.max(2,Math.abs(E-ht));M(Xt,0,Y+.3,E,0,et.w+2,.45,.45);for(let bt of[-1,1]){let rt=bt*(et.w*.38);if(M(Xt,rt,Y+.3,y,0,.42,.42,G),!Yt){let U=Math.max(.5,Qt(rt,E)-(Y+.5));M(Xt,rt,Y+.5+U/2,E,0,.09,U,.09)}}let z=Math.min(et.w*.44,(i.floor&&i.floor.w||54)*.36),H=E-.3,_t=Math.min(Y-.5,14.5*Math.max(1,s*.85));for(let bt of[-1,1]){let rt=bt*z;if(!g(rt,H,0,.85,.85,_t-5.2,_t+1))continue;M(Xt,rt,_t,H,0,1.35,.22,.95);let U=Math.max(.3,Y-_t);M(Xt,rt,_t+U/2,H,0,.1,U,.1);for(let pt=0;pt<8;pt++)M(wt,rt,_t-.45-pt*.42,H+Math.pow(pt,1.4)*.03,0,1.25,.34,.72,.08+pt*.055)}}return{parapets:T,fascia:x,glassPanels:w,rails:N,posts:P,underWalls:D,pilasters:B,sideCaps:nt,concourses:R,rearWalls:$,stairs:K,strips:j,vomTunnels:vt,vomHeaders:lt,vomSigns:xt,cols:k,trusses:At,canopies:Et,canopyLips:Q,darkMetal:it,spkBoxes:wt,beacons:Ct,fohParts:tt,fohGlow:Lt,stageRig:Xt}}var Vc=4;function em({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:a=null}){let o=s1({venue:t,prod:e,seats:n,zStage:s,big:r}),l=new Fe(1,1,1),c=new be(1,1);c.rotateX(Math.PI/2);let h=new Fe(1,1,1),p=h.attributes.position,u=new Float32Array(p.count*3);for(let b=0;b<p.count;b++){let M=p.getY(b)>0?1.12:.42;u[b*3]=u[b*3+1]=u[b*3+2]=M}h.setAttribute("color",new In(u,3));let f=new dn({vertexColors:!0}),m=[Vu(h,f,[["#585d68",o.parapets],["#8c9099",o.fascia],["#2c303a",o.underWalls],["#707580",o.pilasters],["#4a4f5a",o.sideCaps],["#545964",o.concourses],["#42464f",o.rearWalls],["#606570",o.vomHeaders],["#4c515c",o.cols],["#282c34",o.darkMetal],["#181b22",o.spkBoxes],["#242832",o.fohParts],["#565c68",o.stageRig]]),Vu(h,f,[["#7c818c",o.stairs],["#a8adb8",o.rails],["#7e8490",o.posts]],Vc),Vu(l,new ke({}),[["#0b0d12",o.vomTunnels],["#ef4444",o.beacons]]),ho(l,new ke({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),o.glassPanels,Vc),ho(l,new ke({color:"#38bdf8",transparent:!0,opacity:.72}),o.fohGlow)];for(let b of m)b&&i.add(b);let v=new ke({color:"#247a58",toneMapped:!1}),g=ho(l,v,o.vomSigns);g&&i.add(g);let d=new ke({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),_=ho(l,d,o.strips,Vc);_&&i.add(_),a||(a=new nn,i.add(a));let S=[[l,new dn({color:"#5a606c"}),o.trusses],[c,new ke({color:"#22252c",side:Ln}),o.canopies],[l,new dn({color:"#3a3f4a"}),o.canopyLips]];for(let[b,M,T]of S){let x=ho(b,M,T,Vc);x&&a.add(x)}return{ceilingGroup:a,stripsMat:_?d:null,exitMat:g?v:null}}var Wu=1024,Xu=1024,r1={half:84.39/2,r:36.5,lane:1.22},a1={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},o1={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},l1={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},c1={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},uo=27.43,Hu=1.4;function nm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,a=s.d/2,o=s.chamfer||0,l=s.shape||[[-r+o,-a],[r-o,-a],[r,-a+o],[r,a-o],[r-o,a],[-r+o,a],[-r,a-o],[-r,-a+o]],c=new Rr;l.forEach(([S,b],M)=>M?c.lineTo(S,-b):c.moveTo(S,-b));let h=new za(c),p=h.attributes.position,u=h.attributes.uv,f=-r,m=r,v=-a,g=a;for(let S=0;S<p.count;S++)f=Math.min(f,p.getX(S)),m=Math.max(m,p.getX(S)),v=Math.min(v,p.getY(S)),g=Math.max(g,p.getY(S));for(let S=0;S<p.count;S++)u.setXY(S,(p.getX(S)-f)/(m-f),(p.getY(S)-v)/(g-v));let d=new Mn({color:"#c4c8d0",map:h1({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:f,x1:m,y0:v,y1:g}),roughness:.88,metalness:.04}),_=new qt(h,d);return _.rotation.x=-Math.PI/2,_.raycast=()=>{},{mesh:_}}function h1({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:a,y0:o,y1:l}){let c=document.createElement("canvas");c.width=Wu,c.height=Xu;let h=c.getContext("2d"),p=Wu/(a-r),u=Xu/(l-o),f=R=>(R-r)*p,m=R=>(R+l)*u,v=-o,g=(R,$,K,j,vt)=>{h.fillStyle=R,h.fillRect(f($),m(K),(j-$)*p,(vt-K)*u)},d=(R,$,K,j,vt)=>{let lt=Math.max(1,Math.round(vt*p));h.fillStyle=R,h.fillRect(Math.round(f($)-lt/2),m(K),lt,(j-K)*u)},_=(R,$,K,j,vt)=>{let lt=Math.max(1,Math.round(vt*u));h.fillStyle=R,h.fillRect(f(K),Math.round(m($)-lt/2),(j-K)*p,lt)},S=R=>{h.save(),h.setTransform(p,0,0,u,f(0),m(0)),R(),h.restore()},b=(R,$)=>S(()=>{h.beginPath(),s.forEach(([K,j],vt)=>vt?h.lineTo(K,j):h.moveTo(K,j)),h.closePath(),h.lineJoin="round",h.strokeStyle=R,h.lineWidth=$*2,h.stroke()}),M={g:h,x0:r,x1:a,zMin:-l,zMax:v,rect:g,vLine:d,hLine:_,inMetres:S,strokePoly:b},T=i.floor.d/2,x=e&&e.stage,w=x&&n?n(x.setback+x.d):-T,N=x?x.w:24,P=(t||[]).filter(R=>R.kind==="floor"),D=null;if(P.length){D={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let R of P)D.x0=Math.min(D.x0,R.x),D.x1=Math.max(D.x1,R.x),D.z0=Math.min(D.z0,R.z),D.z1=Math.max(D.z1,R.z)}let B=u1(i);if(B==="hall"?p1(M):(B==="track"?m1(M,{...o1,...a1[i.id]}):x1(M,l1[i.id]??T*.78,c1[i.id]),D&&im(M,"#3e414a",D.x0-Hu,w,D.x1+Hu,Math.min(v,D.z1+Hu),!0)),d1(h),D){let R=Math.max(w+1.2,D.z0-.5);g("#262932",-N/2,w,N/2,R),_("#5a606e",R,-N/2,N/2,.12);let{x:$,w:K}=f1(P),j=w+1,vt=Math.min(v,D.z1+3);g("#282b33",$-K/2,j,$+K/2,vt);for(let lt of[-1,1])d("#6e6a56",$+lt*(K/2-.06),j,vt,.1)}let nt=new Qe(c);return nt.colorSpace=De,nt.anisotropy=4,nt}function u1(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function f1(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function qu(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function d1(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(qu(t,1)*Wu),Math.floor(qu(t,2)*Xu),1+(t%3===0),1)}function im({rect:i,vLine:t,hLine:e},n,s,r,a,o,l){let h="rgba(12,14,20,.34)",p="rgba(12,14,20,.55)";i(n,s,r,a,o);let u=Math.ceil((a-s)/2),f=Math.ceil((o-r)/2);for(let m=0;m<u;m++)for(let v=0;v<f;v++){let g=qu(m+1,v+1)-.5,d=s+m*2,_=r+v*2;i(g>0?`rgba(255,255,255,${(g*.07).toFixed(3)})`:`rgba(0,0,0,${(-g*.2).toFixed(3)})`,d,_,Math.min(a,d+2),Math.min(o,_+2))}for(let m=1;m<u;m++)t(m%4?h:p,s+m*2,r,o,.05);for(let m=1;m<f;m++)e(m%4?h:p,r+m*2,s,a,.05);if(l){for(let m of[s,a])t("#2c2f37",m,r,o,.3);e("#2c2f37",o,s,a,.3)}}function p1(i){im(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function m1({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a},{lanes:o,pitch:l,track:c,line:h,outer:p,turf:u}){let{half:f,r:m,lane:v}=r1,g=d=>{i.beginPath(),i.moveTo(-d,-f),i.arc(0,-f,d,Math.PI,Math.PI*2),i.lineTo(d,f),i.arc(0,f,d,0,Math.PI),i.closePath()};r(p,t,n,e,s),a(()=>{g(m+o*v),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let S=0;S<=o;S++)g(m+S*v),i.stroke();g(m-.3),i.clip();let d=26,_=(f+m)*2/d;for(let S=0;S<d;S++)i.fillStyle=u[S%2?0:1],i.fillRect(-m,-f-m+S*_,m*2,_+.1);l&&(i.beginPath(),i.rect(-m,-f-m,m*2,(f+m)*2),g1(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function g1(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function x1({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a,strokePoly:o},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let p=6;for(let u=n,f=0;u<s;u+=p,f++)f%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+p));a(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(uo*u,l-uo*u),i.lineTo(0,l-uo*u*2),i.lineTo(-uo*u,l-uo*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),o("#322f2c",4.7),o(h,4.5)}var Yu=192,Hr=72,v1=.69,rm=6.5,sm="system-ui, -apple-system, sans-serif";function _1(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),a=e.get(r);a?a.push(s):e.set(r,[s])}return function(r,a,o,l,c,h,p){let u=Math.cos(o),f=Math.sin(o),m=Math.hypot(l,c)+.35;for(let v=Math.floor((r-m)/2);v<=Math.floor((r+m)/2);v++)for(let g=Math.floor((a-m)/2);g<=Math.floor((a+m)/2);g++)for(let d of e.get(n(v,g))||[]){if(d.y+2.1<=h||d.y>=p)continue;let _=d.x-r,S=d.z-a;if(Math.abs(_*u-S*f)<l+.23&&Math.abs(_*f+S*u)<c+.22)return!1}return!0}}function y1(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let o=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-o,nx:o,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let a=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,a),r.t1=Math.max(r.t1,a),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((o,l)=>o.y-l.y),r=1/0,a=-1/0;for(let o of s){r=Math.min(r,o.t0),a=Math.max(a,o.t1),o.width=o.t1-o.t0,o.mid=(o.t0+o.t1)/2;let l=o.sx/o.n,c=o.sz/o.n,h=o.mid-(l*o.ax+c*o.az);o.px=l+o.ax*h,o.pz=c+o.az*h}return{n:e,t0:r,t1:a,r0:s[0],rb:s[s.length-1]}})}function M1({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,a=Math.max(1,Math.round(r/7.5)),o=r/a;for(let l=0;l<a;l++){let c=t-.21+(l+.5)*o-i.mid;if(Math.abs(c)>=(o+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,p=i.pz+i.az*c+i.nz*.5,u=o/2-.02;if(!(i.y<=rm&&s(h,p,i.yaw,u,.2,.2,i.y-.1))&&!s(h,p,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function S1({seats:i,behind:t,big:e,openRoof:n}){let s=y1(i),r=_1(i),a=Math.sqrt(e),o=new Map;for(let l of s){let{n:c,r0:h}=l,{block:p,y:u,yaw:f,width:m}=h;if(t.has(p)||c<4||!(m>=2.2)||!(u>=.45))continue;let v=`${p}|${h.level}`,g=o.get(v);if(g&&g.width>=m)continue;let d=u<=rm,_=u+(d?.29:.12),S=Math.min(Math.max(1.15,m*.16),2.2*a),b=Math.min(d?.3:.62,.44*a);if(!M1(l,S,r))continue;let M=v1;for(let{rb:w,t0:N,t1:P}of s){let D=w.nx*h.nx+w.nz*h.nz;if(D<.96)continue;let B=(N+P)/2-w.mid,nt=w.px+w.ax*B-w.nx*.675-h.px,R=w.pz+w.az*B-w.nz*.675-h.pz,$=(nt*w.nx+R*w.nz)/D+Math.sqrt(Math.max(0,1-D*D))/D*S/2;if($+.02<=M||$>1.2||Math.abs(nt*w.ax+R*w.az)>(P-N+1.02+S)/2)continue;let K=w.y+1.4,j=n?Math.min(4.5,w.y+1.2):Math.min(6,w.y+2.4);if(K<=_-b/2||K-j>=_+b/2)continue;let vt=P-N+1.02,lt=Math.max(1,Math.round(vt/7.5)),xt=vt/lt;for(let k=0;k<lt;k++){let At=(k+.5)*xt-vt/2;if(Math.abs(At+nt*w.ax+R*w.az)>=(xt+S)/2)continue;let Et=h.px+nt+w.ax*At-w.nx*.175,Q=h.pz+R+w.az*At-w.nz*.175;if(r(Et,Q,w.yaw,xt/2-.04,.25,K-j,K+.2)){M=$+.02;break}}}let T=h.px+h.nx*M,x=h.pz+h.nz*M;r(T,x,f,S/2,.02,_-b/2,_+b/2)&&o.set(v,{block:p,yaw:f,width:m,x:T,y:_,z:x,w:S,h:b})}return[...o.values()]}function b1(i,t,e,n){let s=document.createElement("canvas");s.width=e*Yu,s.height=n*Hr;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:o,w:l,h:c},h)=>{let p=Hr*l/c;r.setTransform(Yu/p,0,0,1,h%e*Yu,Math.floor(h/e)*Hr),r.fillStyle="#171b24",r.fillRect(0,0,p,Hr),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,p-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,p-5,Hr-5);let u=String(t&&t[o]||o),f=p-24,m=46;r.font=`700 ${m}px ${sm}`;let v=r.measureText(u).width;v>f&&(m=Math.floor(m*f/v),r.font=`700 ${m}px ${sm}`),r.fillStyle="#eef2f8",r.fillText(u,p/2,Hr/2+3)});let a=new Qe(s);return a.colorSpace=De,a.anisotropy=4,a}function am({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let a=S1({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),o=a.length;if(!o)return{mesh:null};let l=Math.ceil(Math.sqrt(o)),c=Math.ceil(o/l),h=new Float32Array(o*3),p=new Float32Array(o),u=new Float32Array(o*2),f=new Float32Array(o*2);a.forEach((_,S)=>{h.set([_.x,_.y,_.z],S*3),p[S]=_.yaw,u.set([_.w,_.h],S*2),f.set([S%l,Math.floor(S/l)],S*2)});let m=new be(1,1),v=new fi;v.index=m.index,v.setAttribute("position",m.getAttribute("position")),v.setAttribute("uv",m.getAttribute("uv")),v.setAttribute("aPos",new fn(h,3)),v.setAttribute("aYaw",new fn(p,1)),v.setAttribute("aSize",new fn(u,2)),v.setAttribute("aCell",new fn(f,2)),v.instanceCount=o;let g=new Re({uniforms:{uMap:{value:b1(a,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Ln,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),d=new qt(v,g);return d.layers.set(4),d.raycast=()=>{},d.frustumCulled=!1,i.add(d),{mesh:d}}var Zu=()=>{},lm=4,Wr=.25,w1=new O(0,1,0),T1=new O(0,0,1);function cm({scene:i,venue:t,roofY:e=(o,l)=>Vr(t,o,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:a}){let o=t.shell||{},l=o.roof||{};if(l.open)return i.add(A1(n,s)),{lightsMat:null};let c=o.walls.x,h=o.walls.z,p=o.plan||{shape:"rect"},u=o.structure||{type:"none"},f=o.finish||{},m={wx:c,wz:h,roof:l,plan:p,struct:u,finish:f,big:n,center:p.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},v=E1(m,a());v.raycast=Zu,i.add(v);let g=[],d=[];u.type==="trusses"?(m.profile==="flat"?U1:N1)(m,g,d):u.type==="trigrid"?F1(m,g,d):u.type==="crossed"?O1(m,g,d):u.type==="rings"?k1(m,g,d):(Xr(m,d,12,p.r*.35),Xr(m,d,18,p.r*.68));let _=d.length?new ke({color:"#fff4e0",transparent:!0,opacity:.92}):null,S=[R1(m),om(D1(),new dn({color:u.color||"#626873"}),g),om(new cn(.5,.5,1,12),_,d)];for(let b of S)b&&(b.raycast=Zu,b.layers.set(lm),r.add(b));return{lightsMat:_}}function A1(i,t){let e=[],n=210*i;for(let a=0;a<(t?180:320);a++){let o=Math.sin(a*12.9898)*43758.5453,l=Math.sin(a*78.233)*43758.5453,c=(o-Math.floor(o))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new ln;s.setAttribute("position",new Ue(e,3));let r=new zs(s,new Er({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=Zu,r.layers.set(lm),r}function E1({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[a,o],profile:l,depth:c,yAt:h},p){let u=e.shape==="circle",f=e.r,m;u?m=Math.max(h(a,o),h(a+f,o),h(a,o+f))+1.5:(m=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),p.repeat.set(u?Math.max(12,Math.round(2*Math.PI*f/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let v=new qt(u?new cn(f,f,m,64,1,!0):new Fe(i*2,m,t*2),new Mn({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:p,roughness:.9,metalness:.05,side:Dn}));return v.position.set(u?a:0,m/2-.05,u?o:0),v}var C1={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function R1({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:a,profile:o,depth:l,yAt:c}){if(o==="cap"){let v=C1[s.roof]||"#646874",g=n.type==="rings",d=new dn({color:v,vertexColors:!0,side:g?tn:Ln}),_=P1(a,e.r+.5,c,g?(S,b,M)=>z1({plan:e,center:a,yAt:c},S,b,M):null);if(s.roof==="membrane"){let{pitch:S,offset:b}=hm(e,n),M=_.attributes.position,T=[];for(let x=0;x<M.count;x++){let w=M.getX(x)-a[0],N=M.getZ(x)-a[1];T.push((w+N)*Math.SQRT1_2/S-b,(N-w)*Math.SQRT1_2/S-b)}_.setAttribute("uv",new Ue(T,2)),d.map=I1()}return new qt(_,d)}let h=o==="flat",p=h?2:28,u=new be(i*2,t*2,p,p);if(u.rotateX(Math.PI/2),h){let v=new qt(u,new dn({color:"#42464e",side:Ln}));return v.position.y=r.y0+(n.side==="above"?l:0)+.15,v}let f=u.attributes.position;for(let v=0;v<f.count;v++)f.setY(v,c(f.getX(v),f.getZ(v))+Wr);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new qt(u,new dn({color:"#42464e",side:Ln}));let m=L1();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new qt(u,new dn({color:"#c4b4a0",map:m,side:Ln}))}function P1([i,t],e,n,s){let o=[],l=[],c=[],h=(f,m,v)=>{o.push(f,n(f,m)+Wr,m);let g=1.05-.33*(v/10);l.push(g,g,g)};h(i,t,0);for(let f=1;f<=10;f++)for(let m=0;m<48;m++){let v=m/48*Math.PI*2,g=e*f/10;h(i+Math.cos(v)*g,t+Math.sin(v)*g,f)}let p=(f,m)=>f?1+(f-1)*48+m%48:0;for(let f=0;f<10;f++)for(let m=0;m<48;m++){let v=p(f,m),g=p(f+1,m),d=p(f+1,m+1),_=p(f,m+1);c.push(v,g,d),f&&c.push(v,d,_)}s&&s(o,l,c);let u=new ln;return u.setAttribute("position",new Ue(o,3)),u.setAttribute("color",new Ue(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function I1(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=Math.min(a,127-a)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-o,4)-.17*Math.pow(1-l,4),h=Math.abs(a-128/2)<1||Math.abs(r-128/2)<1?.95:1,p=Math.round(255*c*h),u=(r*128+a)*4;n.data[u]=p,n.data[u+1]=p,n.data[u+2]=Math.round(p*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new Qe(t);return s.wrapS=s.wrapT=li,s.colorSpace=De,s.anisotropy=4,s}function L1(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let a=Math.sin((r+1)*12.9898)*43758.5453,o=a-Math.floor(a);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*o)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new Qe(i);return s.wrapS=s.wrapT=li,s.colorSpace=De,s.anisotropy=4,s}function D1(){let i=new Fe(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function om(i,t,e){if(!e.length)return null;let n=new ui(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function $n(i,t,e,n,s){let r=new O(...t),a=new O(...e),o=a.clone().sub(r),l=o.length();l<1e-4||(o.divideScalar(l),o.z<0&&o.negate(),i.push(new me().compose(r.add(a).multiplyScalar(.5),new xn().setFromUnitVectors(T1,o),new O(n,s,l))))}function Ku(i,t,e,n,s,r){let o=new O((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new me().compose(new O(e,t(e,n)+s,n),new xn().setFromUnitVectors(w1,o),new O(r,.08,r)))}function Xr({center:[i,t],yAt:e,big:n},s,r,a){for(let o=0;o<r;o++){let l=(o+.5)/r*Math.PI*2;Ku(s,e,i+Math.cos(l)*a,t+Math.sin(l)*a,-.15,.9*n)}}function N1({wx:i,wz:t,struct:e,big:n,yAt:s},r,a){let o=e.count||22,l=8,c=i-.6;for(let h=0;h<o;h++){let p=-t+3+(t*2-6)*h/(o-1),u=(f,m)=>{let v=-c+c*2*f/l;return[v,s(v,p)+m,p]};for(let f=0;f<=l&&($n(r,u(f,-.25),u(f,.9),.2,.2),f!==l);f++)$n(r,u(f,-.25),u(f+1,-.25),.34,.16),$n(r,u(f,.9),u(f+1,.9),.3,.16);if(h%3===1)for(let f=-2;f<=2;f++)Ku(a,s,f/2*i*.74,p,-.32,.9*n)}}function U1({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:a},o,l){let c=n.count||16,h=8,p=i-.5,u=.24,f=e.y0+u/2,m=e.y0+s;for(let v=0;v<c;v++){let g=-t+6+(t*2-12)*v/(c-1),d=(_,S)=>[-p+p*2*_/h,S,g];for(let _=0;_<=h&&($n(o,d(_,f),d(_,m),.14,.14),_!==h);_++){$n(o,d(_,f),d(_+1,f),u,u),$n(o,d(_,m),d(_+1,m),u,u);let S=_%2===0;$n(o,d(_,S?f:m),d(_+1,S?m:f),.16,.16)}if(v%2===0)for(let _=0;_<6;_++)Ku(l,a,i*(-.85+.34*_),g,-.04,1.1*r)}}function F1({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let l=t.rings||5,c=t.segments||24,h=i.r-.4,p=.2,u=(f,m)=>{let v=m/c*Math.PI*2,g=h*f/l,d=e+Math.cos(v)*g,_=n+Math.sin(v)*g;return[d,s(d,_)-.35,_]};for(let f=1;f<=l;f++)for(let m=0;m<c;m++){if($n(a,u(f,m),u(f,m+1),p,p),$n(a,u(f-1,m),u(f,m),p,p),f===1)continue;let v=(f+m)%2;$n(a,u(f-1,m+v),u(f,m+1-v),p*.8,p*.8)}Xr({center:[e,n],yAt:s,big:r},o,8,h*1.5/l),Xr({center:[e,n],yAt:s,big:r},o,24,h*(l-1.5)/l)}function hm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function O1({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let{n:l,pitch:c}=hm(i,t),h=i.r-.4,p=t.thick,u=Math.SQRT1_2;for(let f=0;f<l;f++){let m=(f-(l-1)/2)*c,v=Math.sqrt(h*h-m*m),g=[-v];for(let d=0;d<l;d++){let _=(d-(l-1)/2)*c;Math.abs(_)<v-.5&&g.push(_)}g.push(v);for(let d of[1,-1]){let _=S=>{let b=e+(d>0?m-S:S-m)*u,M=n+(m+S)*u;return[b,s(b,M)+Wr-p/2,M]};for(let S=1;S<g.length;S++)$n(a,_(g[S-1]),_(g[S]),p,p)}}Xr({center:[e,n],yAt:(f,m)=>s(f,m)-p,big:r},o,36,i.r*.94)}var B1=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],um=.21,fo=48;function z1({plan:i,center:[t,e],yAt:n},s,r,a){let o=u=>n(t+u,e),l=(u,f,m,v,g,d)=>{let _=s.length/3;for(let S=0;S<fo;S++){let b=S/fo*Math.PI*2,M=Math.cos(b),T=Math.sin(b);s.push(t+M*u,f,e+T*u,t+M*m,v,e+T*m),r.push(g,g,g,d,d,d)}for(let S=0;S<fo;S++){let b=_+S*2,M=b+1,T=(S+1)%fo,x=_+T*2,w=x+1;a.push(b,M,w,b,w,x)}};for(let[u,f]of B1){let m=u*i.r,v=f*i.r,g=o(v)-.45,d=g+(o(m)-o(v))*.45;l(m,d,v,g,2.9*.82,2.9),l(m,o(m)+Wr,m,d,2.9*.3,2.9*.55),l(v,g,v,o(v)+Wr,2.9*.6,2.9*.35)}let h=um*i.r,p=o(h)-.45;l(.02,p+1.1,h*.5,p+.8,2.9*.75,2.9*.85),l(h*.5,p+.8,h,p,2.9*.85,2.9),l(h,p,h,o(h)+Wr,2.9*.6,2.9*.35)}function k1({plan:i,center:[t,e],yAt:n,big:s},r,a){let o=fo,l=(h,p,u)=>{let f=p/o*Math.PI*2,m=t+Math.cos(f)*h*i.r,v=e+Math.sin(f)*h*i.r;return[m,n(m,v)+u,v]};for(let[h,p]of[[um,.24],[.36,.405],[.525,.565]])for(let u=0;u<o;u++)$n(r,l(u%2?h:p,u,-.3),l(u%2?p:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let p=0;p<o;p++){let u=(h+p)%2;$n(r,l(c[h],p,-.45),l(c[h],p+1,-.45),.4,.4),$n(r,l(c[h-1],p+u,-.45),l(c[h],p+1-u,-.45),.36,.36)}Xr({center:[t,e],yAt:(h,p)=>n(h,p)-.6,big:s},a,36,i.r*.712)}var fm=.45,G1=.3,V1=6,H1=new Ut("#15171c"),W1=new Ut("#101824"),X1=new Ut("#263850");function q1(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,a]=s.c||e;for(let o of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/V1)):1,c=s.w/s.r;for(let h=0;h<l;h++){let p=o*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??G1,single:l===1,yaw:p+Math.PI,x:r+Math.sin(p)*s.r,y:s.y0+s.h/2,z:a+Math.cos(p)*s.r})}}}return n}function Y1(i){return new me().compose(new O(i.x,i.y,i.z),new xn().setFromEuler(new ci(0,i.yaw,0)),new O(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,fm))}function dm({venue:i,ceilingGroup:t}){let e=q1(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],a=(u,f,m)=>{u.applyMatrix4(f);let v=u.attributes.position,g=n.length/3;for(let d=0;d<v.count;d++){let _=m(v.getY(d));n.push(v.getX(d),v.getY(d),v.getZ(d)),s.push(_.r,_.g,_.b)}for(let d of u.index.array)r.push(g+d)},o=new O,l=new Ut;for(let u of e){a(new Fe(1,1,1),Y1(u),()=>H1),o.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(fm/2+.03);let f=new me().makeRotationY(u.yaw).setPosition(u.x+o.x,u.y,u.z+o.z);a(new be(u.w,u.h),f,m=>l.lerpColors(W1,X1,(m-u.y)/u.h+.5))}let c=new ln;c.setAttribute("position",new Ue(n,3)),c.setAttribute("color",new Ue(s,3)),c.setIndex(r);let h=new ke({vertexColors:!0}),p=new qt(c,h);return p.raycast=()=>{},p.layers.set(4),t.add(p),{boardsMat:h}}function Z1(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function pm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,a=new Map;for(let o of t){if(o.kind==="floor")continue;let l=r.get(o.block);l?(l[0]+=o.x,l[1]+=o.z,l[2]++):r.set(o.block,[o.x,o.z,1])}for(let[o,[l,c,h]]of r){let p=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;a.set(o,e.rules.find(u=>!u.a||p>=u.a[0]&&p<=u.a[1]))}return o=>{if(o.kind==="floor")return null;let l=a.get(o.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(Z1(`${o.block}|${Math.floor(o.row/c)}|${Math.floor(o.num/h)}`)*l.colors.length)]}}var K1=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],$1={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},mm=new Ut("#f59e0b"),Ts=60,Hc=28,J1=new O(46,52,78),j1=new O(0,4,-6),Q1=()=>{},po=new on;function As(i,t,e,n=1,s=1,r=1,a=0,o=0){return po.position.set(i,t,e),po.rotation.set(o,a,0),po.scale.set(n,s,r),po.updateMatrix(),po.matrix.clone()}function qr(i,t,e,n){if(!n.length)return;let s=new ui(t,e,n.length);n.forEach((r,a)=>s.setMatrixAt(a,r)),s.raycast=Q1,i.add(s)}function pT(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:a,area:o,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:p=!0,canvas:u=null,context:f=null,initialSeat:m=null,initialEye:v=1.55,initialStand:g=!0,initialCompare:d=null,onPick:_,onZoom:S}={}){let b=e.venues&&e.venues[t.id]||{},M=new Set(b.behind||[]),T=o?o.z0:-t.floor.d/2,x=T>-t.floor.d/2+.5,w=C=>T+C,N=((e.venues||{})[t.id]||{}).partition,P=N!=null?w(N):null,D=o?o.z1:t.floor.d/2,B=D-T,nt=P!=null||x,R=Math.max(1,t.shell.walls.x/57),$=!nt||R>1,K=$?J1.clone().multiplyScalar(R>1?R*1.1:1):new O(t.shell.walls.x*.9,B*.42,D-B*.05),j=$?j1.clone().multiplyScalar(R):new O(0,0,T+B*.45),vt=a||e.screens||[],lt=(C,F=0)=>new O(C[0],C[1]+F,w(C[2])),xt={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&f&&(xt.canvas=u,xt.context=f);let k=new Uc(xt);k.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let At=Math.min(devicePixelRatio||1,h?1.5:2);k.setPixelRatio(At),k.outputColorSpace=De,k.toneMapping=$a,k.toneMappingExposure=1.12,k.domElement.setAttribute("aria-hidden","true"),k.domElement.tabIndex=-1,i.prepend(k.domElement);let Et=new ba,Q=t.shell.roof.open?"#090f1d":"#15161a";Et.background=new Ut(Q),Et.fog=new Sa(Q,90*R,220*R);let it=new yn(50,1,.1,500*R);it.position.copy(K),it.lookAt(j);let wt=new Va("#fff3e2","#a89f92",1.6);Et.add(wt);let Ct=new Lr("#fff6ea",1.4);Ct.position.set(-30,60,40),Et.add(Ct);let tt=new Lr("#7cc8ff",1.2);tt.position.set(0,20,-40),Et.add(tt);let Lt=t.floor,{mesh:Xt}=nm({venue:t,seats:n,prod:e,zStage:w});Et.add(Xt);let Dt=t.shell.plan||{},[ee,Qt]=Dt.center||[0,0],Yt=Math.max(t.shell.walls.x,(Dt.r||0)+Math.abs(ee))+4,ue=Math.max(t.shell.walls.z,(Dt.r||0)+Math.abs(Qt))+4,ne=new qt(new be(Yt*2,ue*2),new dn({color:"#1a1c22"}));ne.rotation.x=-Math.PI/2,ne.position.y=-.02,Et.add(ne);let le=t.shell.walls.x,se=t.shell.walls.z,Te=t.shell.roof,re=(C,F)=>Vr(t,C,F),ce=new nn;Et.add(ce);let Ne=cm({scene:Et,venue:t,roofY:re,big:R,mobile:h,ceilingGroup:ce,wallPanelTexture:cS}),{boardsMat:Ae}=dm({venue:t,ceilingGroup:ce});{let C=new dn({color:"#121829"}),F=new dn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),dt=t.shell.dropWalls;if(dt)for(let ct of dt.z){if(P!=null&&ct>=P-.5||x&&ct<=T+.5)continue;let mt=re(0,ct),yt=new qt(new Fe(le*2,mt-dt.y,.4),F);yt.position.set(0,(mt+dt.y)/2,ct),Et.add(yt)}if(x){let ct=Te.open||!!Lt.shape,mt=ct?Math.min(28,re(0,T)):re(0,T),yt=new qt(new be(ct?Math.min(le*2,e.stage.w):le*2,mt),new dn({color:"#05070c"}));yt.position.set(0,mt/2,T),Et.add(yt)}if(P!=null){let ct=re(0,P),mt=new qt(new be(le*2,ct),C);mt.rotation.y=Math.PI,mt.position.set(0,ct/2,P),Et.add(mt)}}let X=new on;{let C=new Map;for(let mt of n){if(mt.kind==="floor")continue;let yt=`${mt.block}|${mt.row}|${mt.yaw.toFixed(2)}`;C.has(yt)||C.set(yt,[]),C.get(yt).push(mt)}let F=new Fe(1,1,1);{let mt=F.attributes.position,yt=new Float32Array(mt.count*3);for(let Nt=0;Nt<mt.count;Nt++){let ae=mt.getY(Nt)>0?mt.getZ(Nt)>0?1.15:.6:.25;yt[Nt*3]=yt[Nt*3+1]=yt[Nt*3+2]=ae}F.setAttribute("color",new Ue(yt,3))}let dt=new ui(F,new dn({color:"#6b6e76",vertexColors:!0}),C.size),ct=0;for(let mt of C.values()){let yt=mt[0].yaw,Nt=Math.cos(yt),ae=-Math.sin(yt),de=1/0,Be=-1/0,$e=0,ie=0;for(let Ds of mt){let Qs=Ds.x*Nt+Ds.z*ae;de=Math.min(de,Qs),Be=Math.max(Be,Qs),$e+=Ds.x,ie+=Ds.z}let Ye=$e/mt.length,rn=ie/mt.length,hs=Ye*Nt+rn*ae,Po=(de+Be)/2,Io=.95,js=2.2,Lo=mt[0].y;X.position.set(Ye+Nt*(Po-hs)-Math.sin(yt)*.1,Lo-js/2,rn+ae*(Po-hs)-Math.cos(yt)*.1),X.rotation.set(0,yt,0),X.scale.set(Be-de+.7,js,Io),X.updateMatrix(),dt.setMatrixAt(ct++,X.matrix)}Et.add(dt)}let{stripsMat:Le,exitMat:ve}=em({scene:Et,venue:t,prod:e,seats:n,zStage:w,big:R,ceilingGroup:ce}),Gt=rS(),et=new dn({color:"#ffffff",vertexColors:!0}),V=[],Y=new Array(n.length),ht=new Array(n.length),E=new Map,y=ht,G="level",z=pm(t,n),H=null;{let C=new Map,F=(ct,mt)=>{let yt=ct+(mt?"|b":""),Nt=C.get(yt);return Nt||(Nt=new Ut($1[ct]||"#556"),mt&&Nt.multiplyScalar(.45),C.set(yt,Nt)),Nt},dt=Array.from({length:9},()=>[]);for(let ct=0;ct<n.length;ct++){let mt=n[ct];dt[mt.kind==="floor"?0:1+(Math.floor((Math.atan2(mt.x,mt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(ct)}for(let ct of dt){let mt=ct.length;if(!mt)continue;let yt=new ui(Gt,et,mt),Nt=yt.instanceMatrix.array,ae=new Uint32Array(mt);for(let de=0;de<mt;de++){let Be=ct[de],$e=n[Be],ie=de*16,Ye=Math.cos($e.yaw),rn=Math.sin($e.yaw);Nt[ie]=Ye,Nt[ie+1]=0,Nt[ie+2]=-rn,Nt[ie+3]=0,Nt[ie+4]=0,Nt[ie+5]=1,Nt[ie+6]=0,Nt[ie+7]=0,Nt[ie+8]=rn,Nt[ie+9]=0,Nt[ie+10]=Ye,Nt[ie+11]=0,Nt[ie+12]=$e.x,Nt[ie+13]=$e.y,Nt[ie+14]=$e.z,Nt[ie+15]=1;let hs=F($e.kind==="floor"?"1F":$e.level,M.has($e.block));yt.setColorAt(de,hs),ae[de]=Be,Y[Be]={mesh:yt,localIdx:de},E.set($e,Be),ht[Be]=hs}yt.instanceMatrix.needsUpdate=!0,yt.instanceColor&&(yt.instanceColor.needsUpdate=!0),yt.computeBoundingBox(),yt.computeBoundingSphere(),yt.frustumCulled=!0,yt.layers.set(4),yt.userData.globalIndices=ae,Et.add(yt),V.push(yt)}}let _t=new nn;_t.visible=!1,Et.add(_t);let bt=!1;function rt(){if(bt)return;bt=!0;let C=new Map;for(let F=0;F<n.length;F++){let dt=n[F],ct=C.get(dt.block);ct||(ct={n:0,x:0,y:0,z:0,floor:dt.kind==="floor"},C.set(dt.block,ct)),ct.n++,ct.x+=dt.x,dt.y>ct.y&&(ct.y=dt.y),ct.z+=dt.z}C.size&&_t.add(tS(C,t.names))}let U=e.stage,pt=new nn;Et.add(pt);let I=lS();I.repeat.set(Math.max(4,Math.round(U.w/4)),Math.max(2,Math.round(U.d/4)));let ut=new Mn({color:"#232a3e",map:I,roughness:.34,metalness:.45}),ft=new qt(new Fe(U.w,U.h,U.d),ut);ft.position.set(0,U.h/2,w(U.setback+U.d/2)),pt.add(ft);{let C=new Mn({color:"#10141f",roughness:.65,metalness:.25}),F=new Fe(.95,.36,.55),dt=w(U.setback+U.d-.7),ct=U.w>45?8:6,mt=[];for(let de=0;de<ct;de++)mt.push(As(((de+.5)/ct-.5)*(U.w*.72),U.h+.18,dt,1,1,1,0,.28));qr(pt,F,C,mt);let yt=w(U.setback+Math.min(U.d-2.4,U.riser?(U.riser.z||0)+U.riser.d+2.2:U.d*.55)),Nt=Math.min(U.w*.36,14),ae=[["guitar",-Nt],["drums",-Nt*.34],["bass",Nt*.34],["keys",Nt]];for(let[de,Be]of ae){let $e=new Yn(new Wn({map:hS(de),transparent:!0,depthWrite:!1,opacity:.88}));$e.scale.set(de==="drums"?2.1:1.4,1.95,1),$e.position.set(Be,U.h+.98,yt),pt.add($e)}}let Mt=Np(),St=am({scene:Et,venue:t,seats:n,behind:M,big:R,U:Mt});Mt.uFog.value=.011,Mt.uCen.value=[0,7];let Pt=Op(Mt),Z=new qt(new Fe(U.w,.12,.05),Pt);Z.position.set(0,U.h-.08,w(U.setback+U.d)+.03),pt.add(Z);let Rt={front:w(U.setback+U.d),top:U.h,truss:16,back:D,width:t.floor.w,cage:lt(e.cage.at)},L=Wp({renderer:k,scene:Et,U:Mt,reduce:c,mobile:h,seats:n,stage:Rt}),q=U.riser;if(q){let C=U.setback+(q.z||0),F=new qt(new Fe(q.w,q.h,q.d),ut);F.position.set(0,U.h+q.h/2,w(C+q.d/2)),pt.add(F);let dt=new qt(new be(q.w,q.h));L.add(dt,"riser",{w:q.w,h:q.h,x:0,y:U.h+q.h/2}),dt.position.set(0,U.h+q.h/2,w(C+q.d)+.03),pt.add(dt);for(let ct of q.boxes||[]){let mt=C+(ct.z==null?(q.d-ct.d)/2:ct.z)+ct.d/2,yt=U.h+q.h,Nt=new qt(new Fe(ct.w,ct.h,ct.d),ut);Nt.position.set(ct.x,yt+ct.h/2,w(mt)),pt.add(Nt);let ae=new qt(new be(ct.w,ct.h));L.add(ae,"box",{w:ct.w,h:ct.h,x:ct.x,y:yt+ct.h/2}),ae.position.set(ct.x,yt+ct.h/2,w(mt+ct.d/2)+.03),pt.add(ae)}}for(let[C,F,dt,ct]of U.hang||[]){let mt=new qt(new Fe(dt,ct,1.2),new dn({color:"#07090f"}));mt.position.set(C,F+ct/2,w(U.setback+1)),pt.add(mt)}let J=e.cage,st=lt(J.at),Tt=new nn;Tt.position.copy(st),pt.add(Tt);let It=new Mn({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),jt=new Xa("#5fd4ff",16,95*R,1.35);jt.position.set(st.x,st.y+3.2,st.z+5),Et.add(jt);let Vt=Math.min(34,Math.max(18,B*.42)),kt={uVidCol:{value:new Ut("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},Ft=new Re({uniforms:{...Mt,...kt},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),te=new qt(new be(U.w*1.45,Vt),Ft);te.rotation.x=-Math.PI/2,te.position.set(0,.025,w(U.setback+U.d)+Vt/2-1),Et.add(te);{let C=2*(J.w+J.d),F=J.bars,dt=new cn(J.bar,J.bar,J.h,6),ct=[];if(J.shape==="round")for(let mt=0;mt<F;mt++){let yt=mt/F*Math.PI*2;ct.push(As(Math.cos(yt)*J.w/2,J.h/2,Math.sin(yt)*J.d/2))}else for(let mt=0;mt<F;mt++){let yt=mt/F*C,Nt,ae;yt<J.w?(Nt=-J.w/2+yt,ae=-J.d/2):(yt-=J.w)<J.d?(Nt=J.w/2,ae=-J.d/2+yt):(yt-=J.d)<J.w?(Nt=J.w/2-yt,ae=J.d/2):(yt-=J.w,Nt=-J.w/2,ae=J.d/2-yt),ct.push(As(Nt,J.h/2,ae))}if(qr(Tt,dt,It,ct),J.shape==="round")for(let mt of[.04,J.h]){let yt=new qt(new cn(J.w/2,J.w/2,.08,32,1,!0),It);yt.position.y=mt,Tt.add(yt)}else{let mt=[];for(let yt of[.04,J.h])for(let[Nt,ae,de,Be]of[[J.w,.08,0,-J.d/2],[J.w,.08,0,J.d/2],[.08,J.d,-J.w/2,0],[.08,J.d,J.w/2,0]])mt.push(As(de,yt,Be,Nt,.08,ae));qr(Tt,new Fe(1,1,1),It,mt)}if(J.roof==="flat"){let mt=new qt(J.shape==="round"?new cn(J.w/2,J.w/2,.01,32).toNonIndexed():new be(J.w,J.d),new ke({color:"#101522",transparent:!0,opacity:.6,side:tn}));mt.rotation.x=-Math.PI/2,mt.position.y=J.h,Tt.add(mt)}var ge=sS(),_e=iS(),xe=new Yn(new Wn({map:ge,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Ge,depthWrite:!1,toneMapped:!1}));xe.scale.set(2.8,3.2,1),xe.position.set(0,1.25,-.05),Tt.add(xe);var vn=new Yn(new Wn({map:_e,transparent:!0,depthWrite:!1}));vn.scale.set(1.25,2.1,1),vn.position.set(0,1.05,0),Tt.add(vn);var Xn=new Re({uniforms:{uCol:{value:new Ut("#7cc8ff")},uI:{value:.22}},transparent:!0,depthWrite:!1,blending:Ge,side:tn,vertexShader:`
        varying float vT; varying vec3 vN; varying vec3 vV;
        void main() {
          vT = clamp((6.0 - position.y) / 12.0, 0.0, 1.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying float vT; varying vec3 vN; varying vec3 vV;
        uniform vec3 uCol; uniform float uI;
        void main() {
          float f = pow(abs(dot(vN, vV)), 1.9);
          float v = pow(1.0 - vT, 1.55) * smoothstep(0.0, 0.08, vT);
          gl_FragColor = vec4(uCol, uI * f * v);
        }`}),mi=new qt(new Pa(J.w*.75,12,24,1,!0),Xn);mi.position.set(0,6,0),Tt.add(mi)}let Ce=null,Oi=[],ii=aS(),Es=new Ut("#3a404c"),Yr=new Ut("#9aa4b8"),Zr=new Ut("#768096"),mo=new Gs({matcap:ii,color:Es}),go=new Gs({matcap:ii,color:Yr}),Wc=new ke({color:"#28324a"}),xo=ge,A=[],W=[],gt=[];for(let C of vt){let F=lt(C.at),dt=(C.yaw||0)*Math.PI/180,ct=Math.sin(dt),mt=Math.cos(dt);A.push(As(F.x-ct*.25,F.y,F.z-mt*.25,C.w+.5,C.h+.5,.42,dt));let yt=new qt(new be(C.w,C.h),C.feed==="penlight"?new ke({map:eS(C.w/C.h,l),toneMapped:!1}):void 0);C.feed!=="penlight"&&L.add(yt,C.role||(C.feed==="cam"?"side":C.w/C.h<.3?"strip":"wall"),{w:C.w,h:C.h,x:F.x,y:F.y}),yt.position.copy(F),yt.rotation.y=dt,Et.add(yt),C.feed==="penlight"&&!Ce&&(Ce={sc:C,mesh:yt,pos:F,art:yt.material});let Nt=F.y+C.h/2+.38;W.push(As(F.x-ct*.22,Nt,F.z-mt*.22,C.w+.6,.32,.52,dt));let ae=Math.max(.55,C.w*.34);for(let de of[-1,1]){let Be=F.x+mt*(de*ae)-ct*.24,$e=F.z-ct*(de*ae)-mt*.24;if(Te.open){let ie=F.y+C.h/2;if(ie>.4){let Ye=F.x+mt*(de*ae)-ct*.56,rn=F.z-ct*(de*ae)-mt*.56;W.push(As(Ye,ie/2,rn,.36,ie,.36,dt))}}else{let Ye=re(Be,$e)-Nt;Ye>.4&&gt.push(As(Be,Nt+Ye/2,$e,1,Ye,1))}}if(C.w>=3&&C.h>=2.5){let de=new ke({map:xo,color:"#3898e8",transparent:!0,opacity:.06,blending:Ge,depthWrite:!1,side:tn,toneMapped:!1}),Be=new qt(new be(C.w*1.48,C.h*1.42),de);Be.position.set(F.x-ct*.52,F.y,F.z-mt*.52),Be.rotation.y=dt,Be.layers.set(2),Et.add(Be),Oi.push({mat:de,isMain:C.feed==="penlight"})}}qr(Et,new Fe(1,1,1),mo,A),qr(Et,new Fe(1,1,1),go,W),qr(Et,new cn(.04,.04,1,5),Wc,gt);let at=new nn;at.visible=!1,Et.add(at);let ot=w(U.setback+U.d),zt=U.w+4,Kt=oS(zt),Bt=new Gs({matcap:ii,color:Zr,alphaMap:Kt,alphaTest:.45,side:tn}),Ht=Math.max(16,...vt.filter(C=>Math.abs(C.at[0])-C.w/2<U.w/2+2).map(C=>C.at[1]+C.h/2+1));Rt.truss=Ht;let Jt=new qt(new Fe(zt,.65,.65),Bt);Jt.position.set(0,Ht+.3,w(U.setback+3)),pt.add(Jt);let fe=h?10:14,ye=new qt(new be(1,1),Bp(Mt,fe,[U.w-2,U.h*.8]));ye.scale.set(U.w-2,U.h*.8,1),ye.position.set(0,U.h/2,ot+.04),at.add(ye);let Zt=Ce?Ce.sc.w:20,Me=Ce?Ce.pos.y+Ce.sc.h/2:12.6,hn=Ce?Ce.pos.z:w(1);Ce&&(Mt.uCen.value=[Ce.pos.x,Ce.pos.y]);let Ze=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]],Xe=(C,F,dt,ct,mt)=>n.some(yt=>yt.kind!=="floor"&&yt.y<mt&&yt.x>C-.4&&yt.x<F+.4&&yt.z>dt-.4&&yt.z<ct+.4);for(let C of U.panels===!1?[]:[-1,1]){let F=Zt/2+.8;for(let[dt,ct,mt]of Ze){let yt=C*(F+dt/2),Nt=hn-.4-mt;if(Xe(yt-dt/2,yt+dt/2,Nt-.2,Nt+.2,Me+ct))break;let ae=Te.open?Me+ct:Math.min(Me+ct,re(yt,Nt)-1),de=new qt(new be(1,1));L.add(de,"panel",{w:dt,h:ae-U.h,x:yt,y:(U.h+ae)/2,group:"panels"}),de.scale.set(dt,ae-U.h,1),de.position.set(yt,(U.h+ae)/2,Nt),at.add(de),F+=dt+.4}}L.finalize();let _n=Xp(Mt,6),$t=[[-(U.w/2-1.5),1],[U.w/2-1.5,1],[-(U.w/2-6),1],[U.w/2-6,1],[-(Zt/2+1),0],[Zt/2+1,0]];_n.forEach((C,F)=>{let[dt,ct]=$t[F];C.position.set(dt,U.h+(!ct&&q&&Math.abs(dt)<q.w/2+.5?q.h:0),ct?ot-1:w(U.setback+1)),C.scale.set(ct?2.2:1.8,ct?10:8,1),C.visible=!1,at.add(C)});let pn=Yp(at,Mt,h?{truss:6,mh:8,up:6,follow:2}:{truss:12,mh:14,up:10,follow:2},{scale:1.6});pn.beams.forEach(C=>{let{kind:F,i:dt,n:ct}=C.userData,mt=(dt-(ct-1)/2)/Math.max(1,(ct-1)/2);if(F==="truss")C.position.set(mt*(U.w/2),Ht,w(U.setback+3));else if(F==="mh")C.position.set(mt*(U.w/2-2),U.h+.3,w(U.setback+U.d*.35));else if(F==="up")C.position.set(mt*(U.w/2-1),U.h+.1,ot-.3);else{let yt=Math.min(D-6,se-4),Nt=(dt?1:-1)*Math.min(30,le-8);C.position.set(Nt,Math.min(20,re(Nt,yt)-2),yt)}}),pn.placeLenses();let Ee=Zp({scene:Et,stage:pt,U:Mt,st:U,mainScreen:Ce,cagePos:st,front:ot,trussY:Ht,zBack:D,venue:t,fxCfg:b.fx,mobile:h,reduce:c,silhouetteTex:_e,glowTex:ge}),Nn=Kp({scene:Et,camera:it,U:Mt,st:U,front:ot,trussY:Ht,zBack:D,venue:t,mobile:h,reduce:c,glowTex:ge}),un=-99,gi=99,si=0,He=1,Pe=1,Oe=!1,kn=null,Je=-1,Ke=0,Pn=h?1:2,Ei=null,Xc=!1;function $u(C){let F=Up(Mt,C&&C.length?C:["#02b4f5","#f8fafc"]);Pt.uniforms.uMono.value=new Set(F.map(dt=>dt.toLowerCase())).size<2?1:0,pn.setColors(F)}$u(["#02b4f5","#f8fafc"]);function gm(C){let F=c?0:C*2,dt=F-Math.floor(F);return{t:C,swing:F,amp:.42,hit:c?0:Math.exp(-dt*3.2),raise:.35,colIdx:Math.floor(F/2),bright:1,clap:0,clapPulse:0,jump:0}}let xm=new Ut("#fff3e2"),vm=new Ut("#7f93d8"),_m=new Ut("#a89f92"),ym=new Ut("#1d202b"),Mm=new Ut(Te.open?"#090f1d":"#15161a"),Sm=new Ut("#020308"),bm=new Ut("#c8b078"),wm=new Ut("#f5c86b"),Tm=new Ut("#247a58"),Am=new Ut("#34e09e"),Em=new Ut("#ff6b2b"),Ju=new Ut("#101c32"),Bi=new Ut,Tn={active:!1,c1:new Ut("#02b4f5"),c2:new Ut("#5fd4ff"),luma:.6};function Cm(C,F,dt){if(!C){Tn.active=!1,kt.uVidMix.value=0;return}Tn.active=!0,Tn.c1.setRGB(C[0],C[1],C[2]),F?Tn.c2.setRGB(F[0],F[1],F[2]):Tn.c2.copy(Tn.c1),Tn.luma=sn.clamp(dt??.6,0,1),kt.uVidCol.value.copy(Tn.c1),kt.uVidMix.value=1,kt.uVidLuma.value=Tn.luma}function Rm(C,F){He+=(Pe-He)*Math.min(1,F*(c?60:2.5)),wt.intensity=.18+2.1*He,wt.color.copy(vm).lerp(xm,He),wt.groundColor.copy(ym).lerp(_m,He),Ne&&Ne.lightsMat&&(Ne.lightsMat.opacity=.05+.87*He),Ae&&Ae.color.setScalar(.1+.9*He),Le&&(Le.color.copy(wm).lerp(bm,He),Le.opacity=.72-.47*He),ve&&ve.color.copy(Am).lerp(Tm,He),Mt.uHouse.value=He,Ct.intensity=1.4*He,Et.background.copy(Sm).lerp(Mm,He),Et.fog.color.copy(Et.background);let dt=.32+.68*He;if(mo.color.copy(Es).multiplyScalar(dt),go.color.copy(Yr).multiplyScalar(dt),Bt.color.copy(Zr).multiplyScalar(dt),Ce){let ie=Je<0?1:Math.min(1,(C-Je)/900),Ye=Oe&&!c&&ie<1?ie<.35?Math.floor(ie*26)%2?.85:.12:.35+.65*(ie-.35)/.65:.22+.78*(1-He),rn=Oe&&ie>=1?Math.max(Ye,1-He*.78):Ye;Ce.art.color.setScalar(rn),L.setLevel(rn)}if(os>=0&&jc(F),$c.visible=!(mn==="over"&&G!=="level"&&!Oe),at.visible=$r.visible=Oe||He<.98,!at.visible){tt.color.set("#7cc8ff"),tt.intensity=.45,jt.color.set("#5fd4ff"),jt.intensity=14,It.emissive.copy(Ju),It.emissiveIntensity=.24,Xn.uniforms.uCol.value.set("#7cc8ff"),Xn.uniforms.uI.value=.22,xe.material.color.set("#5fd4ff"),xe.material.opacity=.45,vn.position.set(0,1.05,0),vn.scale.set(1.25,2.1,1);let ie=.055*(.4+.6*L.level());for(let Ye of Oi)Ye.mat.color.set("#3898e8"),Ye.mat.opacity=ie;Ee.update(F,Oe,null,He),Nn.update(F,!1,null,{house:He,mode:mn,cmp:je,pr:At}),Ei=null,Ke=0,Xc&&mn==="seat"&&qe&&!An&&!qn&&(Xc=!1,Ls()),mn!=="ado"&&(vn.visible=!0,xe.visible=!0),L.update(C,F,null,!1);return}let ct=C/1e3,mt=kn&&kn(ct)||gm(ct);Ei=mt,Fp(Mt,mt),L.update(C,F,mt,Oe),mt.fire?(un=mt.t,gi=.02,Ke=Math.max(Ke,.95)):un>mt.t+.5?(un=-99,gi=99):gi<3&&(gi+=F),Ke=Math.max(0,Ke-F*1.9),si=mt.t;let yt=qp(Mt,gi);if(_n.forEach(ie=>{ie.visible=yt}),Ee.update(F,Oe,mt,He),Nn.update(F,Oe,mt,{house:He,mode:mn,cmp:je,pr:At}),mn!=="ado"){let ie=!Ee.isRoam();vn.visible=ie,xe.visible=ie}let Nt=Mt.uFireK.value,ae=mt.hit||0,de=mt.raise||0,Be=Tn.active?.45+Tn.luma*.95:1;Bi.copy(Mt.uC1.value),Tn.active&&Bi.lerp(Tn.c1,.85),Bi.lerp(Em,Nt*.78),tt.color.copy(Bi),tt.intensity=(.95+ae*.95+de*.55+Nt*1.4)*Be,jt.color.copy(Bi),jt.intensity=(18+ae*18+de*10+Nt*28)*Be,It.emissive.copy(Ju).lerp(Bi,.55+ae*.35+Nt*.4),It.emissiveIntensity=(.42+ae*.45+de*.22+Nt*.75)*Be,Xn.uniforms.uCol.value.copy(Tn.active?Tn.c2:Bi),Xn.uniforms.uI.value=(.26+ae*.22+de*.14+Nt*.28)*Be,xe.material.color.copy(Bi),xe.material.opacity=(.5+ae*.32+de*.18+Nt*.3)*Math.min(1.25,Be);let $e=L.level();for(let ie of Oi)ie.mat.color.copy(ie.isMain&&Tn.active?Tn.c1:Bi),ie.mat.opacity=((ie.isMain?.24:.28)*$e+ae*.14+de*.07+Nt*.12)*Be;if(!c){let ie=Math.sin(mt.swing*Math.PI*.5)*(.06+de*.05),Ye=ae*.055+(mt.jump||0)*Math.abs(Math.sin(mt.swing*Math.PI))*.14;vn.position.set(ie,1.05+Ye,0),vn.scale.set(1.25*(1+ae*.025),2.1*(1+ae*.03),1),xe.position.set(ie,1.25+Ye,-.05)}pn.update(mt,{floorY:0,fk:Nt,follow:(ie,Ye,rn)=>rn.set(st.x+Math.sin(Ye.t*.21+ie.userData.ph)*2,st.y+1.6,st.z+Math.sin(Ye.t*.17+ie.userData.ph)*.8)})}let qc=1280,vo=new ke({color:0,transparent:!1,opacity:0,blending:Qi,fog:!1}),Kr="art",Un=null,rs=null,Yc=0,Ys=null,ju=new me,Qu=new me,tf=new me,Pm=new me,ef=new O;function Im(){Un||(Un=document.createElement("div"),Un.className="venue-css3d",Un.setAttribute("aria-hidden","true"),Object.assign(Un.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Un,k.domElement))}function Lm(C,F={}){if(!Ce)return;let{sc:dt,mesh:ct}=Ce;if(rs&&(rs.remove(),rs=null),Kr=C,C==="video"&&F.el){Im();let mt=F.el;Yc=Math.round(qc*dt.h/dt.w),Object.assign(mt.style,{position:"absolute",left:"0",top:"0",width:qc+"px",height:Yc+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Un.appendChild(mt),rs=mt,ct.material=vo,Un.hidden=!1}else Un&&(Un.hidden=!0),C==="lyrics"?(Ys||(Ys=nS(dt.w/dt.h)),Ys.draw(F),ct.material=Ys.material):ct.material=Ce.art}function Dm(){let{sc:C,mesh:F}=Ce,dt=i.clientWidth,ct=i.clientHeight;F.updateMatrixWorld(),it.updateMatrixWorld(),ef.setFromMatrixPosition(it.matrixWorld).applyMatrix4(Pm.copy(F.matrixWorld).invert());let mt=ef.z>.05;if(F.material=mt?vo:Ce.art,!mt||!dt||!ct){rs.style.visibility="hidden";return}ju.set(C.w/qc,0,0,-C.w/2,0,-C.h/Yc,0,C.h/2,0,0,1,0,0,0,0,1),tf.set(dt/2,0,0,dt/2,0,-ct/2,0,ct/2,0,0,1,0,0,0,0,1),Qu.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse).multiply(F.matrixWorld).multiply(ju).premultiply(tf);let yt=Qu.elements;yt[2]=0,yt[6]=0,yt[10]=1,yt[14]=0,rs.style.transform="matrix3d("+yt.map(Nt=>+Nt.toPrecision(9)).join(",")+")",rs.style.visibility="visible"}function Nm(C){Kr==="lyrics"&&Ys&&Ys.draw(C)}let as=[];for(let C=0;C<n.length;C++)M.has(n[C].block)||as.push(C);let Zc=h?6e3:as.length,Kc=Math.min(Zc,as.length),xi=Gu({aBase:3,aSeed:4,aMeta:2},Kc),Zs=Gu({aSeed:4},Kc);Zs.setAttribute("aBase",xi.attributes.aBase),Zs.setAttribute("aMeta",xi.attributes.aMeta);let $c=new qt(xi,jp(Mt,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),$r=new qt(Zs,Qp(Mt,{billboard:!0,near:[1.2,3.5]}));$c.frustumCulled=$r.frustumCulled=!1,$r.renderOrder=2,$r.visible=!1,Et.add($c,$r);let Jr=C=>{let F=Math.imul(C^2654435769,2246822507);return F^=F>>>13,F=Math.imul(F,3266489909),F^=F>>>16,(F>>>0)/4294967296};as.sort((C,F)=>Jr(C*7+5)-Jr(F*7+5));let Jc=0,os=-1,Um=7e3;function jc(C=0){let F=Jc;if(os>=0&&!c&&!Oe){os+=Math.max(0,C)*1e3;let dt=Math.min(1,os/Um);F=Math.round(Jc*(1-Math.pow(1-dt,2))),dt>=1&&(os=-1)}else os=-1;xi.instanceCount=Zs.instanceCount=F}function _o(C,F){let dt=xi.attributes.aBase.array,ct=xi.attributes.aSeed.array,mt=xi.attributes.aMeta.array,yt=Zs.attributes.aSeed.array,Nt=as.length-(C?1:0)>Zc,ae=(Zc-600)/as.length,de=C?C.x:0,Be=C?C.z:0,$e=0;for(let ie=0;ie<as.length&&!($e>=Kc);ie++){let Ye=as[ie],rn=n[Ye];if(rn===C||rn===F)continue;if(Nt){let vf=!1;if(C){let _f=rn.x-de,yf=rn.z-Be;vf=_f*_f+yf*yf<196}if(!vf&&Jr(Ye)>=ae)continue}let hs=r?r[Ye]:1.65,Po=hs/1.65,Io=Jr(Ye*3+1),js=Jr(Ye*3+2),Lo=rn.row+rn.num,Ds=$e*2,Qs=$e*3,us=$e*4;dt[Qs]=rn.x,dt[Qs+1]=rn.y,dt[Qs+2]=rn.z,mt[Ds]=rn.yaw,mt[Ds+1]=hs,ct[us]=Io,ct[us+1]=Lo,ct[us+2]=js,ct[us+3]=Po,yt[us]=Io,yt[us+1]=Lo,yt[us+2]=js,yt[us+3]=.7+js*.2,$e++}Jc=$e,jc(0),xi.attributes.aBase.needsUpdate=!0,xi.attributes.aSeed.needsUpdate=!0,xi.attributes.aMeta.needsUpdate=!0,Zs.attributes.aSeed.needsUpdate=!0}p&&(os=0);let vi=new nn,nf=new qt(new cn(.25,.25,30,12,1,!0),new ke({color:"#f59e0b",transparent:!0,opacity:.35,blending:Ge,depthWrite:!1,toneMapped:!1}));nf.position.y=15,vi.add(nf);let sf=new qt(new cn(.9,.9,.06,24),new ke({color:"#f59e0b",toneMapped:!1}));sf.position.y=.05,vi.add(sf),vi.visible=!1,Et.add(vi);let je=null,Ci=new yn(50,1,.1,500),Cs=vi.clone(!0);Cs.traverse(C=>{C.material&&(C.material=C.material.clone(),C.material.color.set("#5fd4ff"))}),Cs.traverse(C=>C.layers.set(1)),it.layers.enable(1),it.layers.enable(2),Ci.layers.enable(2),it.layers.enable(4),Ci.layers.enable(4),Et.add(Cs);let jr=()=>i.clientHeight>i.clientWidth*1.05,Fn=new zc(it,k.domElement);Fn.target.copy(j),Fn.enableDamping=!0,Fn.dampingFactor=.08,Fn.minDistance=12,Fn.maxDistance=170*R,Fn.maxPolarAngle=Math.PI/2-.04,Fn.update();let mn="over",qe=null,Rs=-1,Ks=1.55,Ps=0,ls=0,Jn=Ts,yo=0,An=null,zi=new O(...s.cage),Qc=st.clone().add(new O(0,1.5,0)),rf=80,th=()=>mn==="ado"?Qc.clone():new O(qe.x,qe.y+Ks,qe.z),cs=()=>mn==="seat"||mn==="ado",Is=()=>mn==="ado"?rf:Ts,Mo=()=>cs()?+(Is()/Jn).toFixed(2):1,ki=null,Fm=()=>{let C=(je&&!jr()?i.clientWidth/2:i.clientWidth)*ki.mm;return sn.clamp(sn.radToDeg(2*Math.atan(C/2/ki.dist)),3,Is())},eh=()=>{ki&&(ki=null,So=null)},So=null;function ri(){ki&&cs()&&(Jn=Fm());let C=it.aspect||1,F=cs()?Jn:62;it.fov=Math.min(80,sn.radToDeg(2*Math.atan(Math.tan(sn.degToRad(F)/2)/C))),it.updateProjectionMatrix();let dt=Mo();S&&dt!==So&&(So=dt,S(dt,!!ki))}function Om(){return new O(Math.sin(Ps)*Math.cos(ls),Math.sin(ls),Math.cos(Ps)*Math.cos(ls))}function bo(C){let F=C.clone().sub(it.position);Ps=Math.atan2(F.x,F.z),ls=Math.atan2(F.y,Math.hypot(F.x,F.z))}let Bm=C=>Math.atan2(Math.sin(C),Math.cos(C));function wo(){let C=Bm(Ps-yo),F=sn.degToRad(150);Ps=yo+sn.clamp(C,-F,F),ls=sn.clamp(ls,-sn.degToRad(60),sn.degToRad(60))}function Ls(C=0,F=0,dt=0){let ct=th();C&&(ct.y+=C),it.position.copy(ct);let mt=Ps+F,yt=ls+dt;it.lookAt(ct.x+Math.sin(mt)*Math.cos(yt),ct.y+Math.sin(yt),ct.z+Math.cos(mt)*Math.cos(yt))}function nh(C,F,dt){let ct=it.position.clone(),mt=it.position.clone().add(it.getWorldDirection(new O).multiplyScalar(20));if(c){it.position.copy(C),it.lookAt(F),dt();return}let yt=ct.clone().lerp(C,.5),Nt=new O(yt.x*.5,Math.max(ct.y,C.y)+Math.min(30,ct.distanceTo(C)*.35),yt.z*.5);An={t0:performance.now(),dur:1200,fromPos:ct,toPos:C,fromLook:mt,toLook:F,ctrl:Nt,done:dt}}function zm(C){let F=Math.min(1,(C-An.t0)/An.dur),dt=F<.5?4*F*F*F:1-Math.pow(-2*F+2,3)/2,ct=An.fromPos.clone().lerp(An.ctrl,dt),mt=An.ctrl.clone().lerp(An.toPos,dt);if(it.position.copy(ct.lerp(mt,dt)),it.lookAt(An.fromLook.clone().lerp(An.toLook,dt)),F>=1){let yt=An.done;An=null,yt()}}function To(C){vn.visible=C,xe.visible=C,mi.visible=C}function km(C={}){qn=null,mn="ado",Qr(!1),Fn.enabled=!1,_t.visible=!1,ce&&(ce.visible=!0),St&&St.mesh&&(St.mesh.visible=!0),vi.visible=!!qe,To(!1),yo=0,Jn=rf;let F=qe?new O(qe.x,qe.y+1,qe.z):new O(0,6,D),dt=()=>{it.position.copy(Qc),bo(F),wo(),Ls(),ri()};C.fly?nh(Qc,F,dt):dt()}let qn=null;function Gm(C,F,dt){let ct=C.map(Nt=>new O(Nt.at[0],Nt.at[1]+F,Nt.at[2])),mt=[0];for(let Nt=1;Nt<ct.length;Nt++)mt.push(mt[Nt-1]+ct[Nt].distanceTo(ct[Nt-1]));let yt=mt[mt.length-1];mn="walk",Qr(!1),An=null,Fn.enabled=!1,_t.visible=!1,ce&&(ce.visible=!0),St&&St.mesh&&(St.mesh.visible=!0),vi.visible=!0,To(!0),Jn=Ts,ri(),qn={P:ct,cum:mt,L:yt,t0:performance.now(),speed:Math.max(3,yt/14),done:dt,look:null},of(qn.t0)}function af(C){let{P:F,cum:dt}=qn,ct=1;for(;ct<F.length-1&&dt[ct]<C;)ct++;let mt=dt[ct]>dt[ct-1]?(C-dt[ct-1])/(dt[ct]-dt[ct-1]):1;return F[ct-1].clone().lerp(F[ct],sn.clamp(mt,0,1))}function of(C){let F=qn,dt;if(c){let ae=Math.min(F.P.length-1,Math.floor((C-F.t0)/1200));dt=F.cum[ae]}else dt=Math.min(F.L,(C-F.t0)/1e3*F.speed);let ct=af(dt),mt=af(Math.min(F.L,dt+5)).setY(ct.y),yt=sn.clamp(1-(F.L-dt)/6,0,1),Nt=mt.distanceTo(ct)<.3?zi.clone():mt.lerp(zi,yt*yt);F.look=F.look?F.look.lerp(Nt,c?1:.12):Nt,it.position.copy(ct),it.lookAt(F.look),dt>=F.L&&(!c||C-F.t0>=1200*F.P.length)&&lf()}function lf(){let C=qn&&qn.done;qn=null,Ao({fly:!1}),C&&C()}function Ao(C={}){qn=null,To(!0),mn="seat",Qr(!1),Fn.enabled=!1,_t.visible=!1,ce&&(ce.visible=!0),St&&St.mesh&&(St.mesh.visible=!0),vi.visible=!1,yo=qe.yaw;let F=th(),dt=()=>{it.position.copy(F),bo(zi),wo(),Ls(),ri()};Jn=Ts,C.fly?nh(F,zi,dt):dt()}function Vm(C={}){qn=null,To(!0),mn="over",Qr(!0),rt(),_t.visible=!0,ce&&(ce.visible=!1),St&&St.mesh&&(St.mesh.visible=!1),vi.visible=!!qe,ri();let F=K.clone(),dt=j.clone();if(qe){let mt=new O(qe.x,qe.y,qe.z),yt=new O(qe.x-zi.x,0,qe.z-zi.z).normalize();F=mt.clone().add(yt.multiplyScalar(22)).add(new O(0,24,0)),dt=mt.clone().lerp(zi,.45)}let ct=()=>{it.position.copy(F),Fn.target.copy(dt),Fn.enabled=!0,Fn.update()};C.fly?(Fn.enabled=!1,nh(F,dt,ct)):ct()}let cf=new Ut("#ffffff");function hf(C){if(Rs>=0&&Y[Rs]){let F=Y[Rs];F.mesh.setColorAt(F.localIdx,y[Rs]||ht[Rs]),F.mesh.instanceColor.needsUpdate=!0}if(Rs=C,C>=0&&Y[C]){let F=Y[C];F.mesh.setColorAt(F.localIdx,G==="level"?mm:cf),F.mesh.instanceColor.needsUpdate=!0}}function Qr(C){G==="level"&&uf(C||!z?ht:H=H||Hm())}function Hm(){let C=new Map;return n.map((F,dt)=>{let ct=z(F);if(!ct)return ht[dt];let mt=M.has(F.block),yt=mt?ct+"|b":ct;return C.has(yt)||C.set(yt,new Ut(ct).multiplyScalar(mt?.45:1)),C.get(yt)})}function uf(C){if(C!==y){y=C;for(let F=0;F<n.length;F++){let{mesh:dt,localIdx:ct}=Y[F];dt.setColorAt(ct,F===Rs?G==="level"?mm:cf:C[F])}for(let F of V)F.instanceColor.needsUpdate=!0}}function Wm(C,F){G=F?C||"custom":"level",F?uf(F.map((dt,ct)=>dt?new Ut(dt):ht[ct])):Qr(mn==="over")}let Ri=k.domElement,Gi=new Map,Vi=null,Eo=0,ff=Ts;Ri.addEventListener("pointerdown",C=>{if(qn){lf();return}if(Gi.set(C.pointerId,{x:C.clientX,y:C.clientY}),Vi={x:C.clientX,y:C.clientY,t:performance.now(),moved:!1},Gi.size===2){let[F,dt]=[...Gi.values()];Eo=Math.hypot(F.x-dt.x,F.y-dt.y),ff=Jn}cs()&&Ri.setPointerCapture(C.pointerId)}),Ri.addEventListener("pointermove",C=>{let F=Gi.get(C.pointerId);if(!F)return;let dt=C.clientX-F.x,ct=C.clientY-F.y;if(F.x=C.clientX,F.y=C.clientY,Vi&&Math.hypot(C.clientX-Vi.x,C.clientY-Vi.y)>6&&(Vi.moved=!0),!cs()||An)return;if(Gi.size===2){let[yt,Nt]=[...Gi.values()],ae=Math.hypot(yt.x-Nt.x,yt.y-Nt.y);Eo>0&&(eh(),Jn=sn.clamp(ff*Eo/ae,Hc,Is()),ri());return}let mt=sn.degToRad(it.fov)/(je&&jr()?Ri.clientHeight/2:Ri.clientHeight);Ps+=dt*mt,ls+=ct*mt,wo(),Ls()});let df=C=>{Gi.delete(C.pointerId),Gi.size<2&&(Eo=0),Vi&&!Vi.moved&&performance.now()-Vi.t<500&&C.type==="pointerup"&&Xm(C),Gi.size||(Vi=null)};Ri.addEventListener("pointerup",df),Ri.addEventListener("pointercancel",df),Ri.addEventListener("wheel",C=>{cs()&&(C.preventDefault(),eh(),Jn=sn.clamp(Jn*Math.exp(C.deltaY*.0015),Hc,Is()),ri())},{passive:!1});let ih=new Ya,pf=new Ot;ih.layers.enable(4);function Xm(C){let F=Ri.getBoundingClientRect(),dt=(C.clientX-F.left)/F.width,ct=(C.clientY-F.top)/F.height;if(je)if(jr()){if(ct>.5)return;ct*=2}else{if(dt>.5)return;dt*=2}pf.set(dt*2-1,-ct*2+1),ih.setFromCamera(pf,it);let mt=ih.intersectObjects(V,!1)[0],yt=mt&&mt.instanceId!=null?mt.object.userData.globalIndices[mt.instanceId]:-1;yt>=0&&_&&_(n[yt])}function qm(){let C=i.clientWidth,F=i.clientHeight;return jr()?{a:[0,F/2,C,F/2],b:[0,0,C,F/2]}:{a:[0,0,C/2,F],b:[C/2,0,C/2,F]}}function Ym(){let{a:C,b:F}=qm();k.setScissorTest(!0),it.aspect=C[2]/C[3],ri(),k.setViewport(...C),k.setScissor(...C),k.render(Et,it),Ci.aspect=F[2]/F[3],Ci.fov=sn.radToDeg(2*Math.atan(Math.tan(sn.degToRad(Ts)/2)/Ci.aspect)),Ci.updateProjectionMatrix(),k.setViewport(...F),k.setScissor(...F),k.render(Et,Ci),k.setScissorTest(!1),k.setViewport(0,0,i.clientWidth,i.clientHeight)}function Co(){je&&(Ci.position.set(je.seat.x,je.seat.y+Ks,je.seat.z),Ci.lookAt(zi))}function ta(){let C=i.clientWidth,F=i.clientHeight;!C||!F||(k.setSize(C,F,!1),it.aspect=C/F,ri())}let mf=new ResizeObserver(ta);mf.observe(i),ta();let gf=!1,sh=!1,rh=!0,$s=0,ah=0,oh=0,Js=performance.now(),xf=new IntersectionObserver(C=>{rh=C[0].isIntersecting,rh&&!$s&&Ro()});xf.observe(i);function Ro(){if($s=0,!gf||sh||!rh||document.hidden)return;let C=performance.now();if(Rm(C,Math.min(.1,(C-Js)/1e3)),An)zm(C);else if(qn)of(C);else if(mn==="over")Fn.update();else if(mn==="seat"&&qe&&Oe&&!c&&Ei){let F=C/1e3,dt=Ei.hit||0,ct=Ei.raise||0,mt=Math.sin(F*1.15)*.0022+Math.sin(F*2.7)*9e-4,yt=Math.sin(F*1.75)*.014+dt*.012+(Ei.jump||0)*Math.abs(Math.sin(Ei.swing*Math.PI))*.045,Nt=Ke>.01?Ke*Ke:0,ae=mt+(Nt?Math.sin(F*48)*.009*Nt:0),de=Math.cos(F*.92)*.0016+dt*.0018*(.5+ct*.5)+(Nt?Math.cos(F*54)*.008*Nt:0);Ls(yt,ae,de),Xc=!0}if(L.render(it,i.clientHeight*At,C-Js,C),je){let F=Kr==="video"&&Ce;F&&(Ce.mesh.material=Ce.art),Un&&(Un.style.visibility="hidden"),Ym(),F&&(Ce.mesh.material=vo)}else Un&&(Un.style.visibility=""),rs&&Dm(),k.render(Et,it);if(oh+=C-Js,Js=C,++ah===60){let F=oh/ah;F>22&&At>1?(At=Math.max(1,At-.25),k.setPixelRatio(At),ta()):F>24&&Pn>1?(Pn=1,Nn.setTier(Pn)):F>30&&Pn>0&&(Pn=0,Nn.setTier(Pn)),ah=0,oh=0}$s=requestAnimationFrame(Ro)}if(document.addEventListener("visibilitychange",()=>{!document.hidden&&!$s&&(Js=performance.now(),Ro())}),d&&(je={seat:d},Cs.visible=!0,Cs.position.set(d.x,d.y,d.z)),m){qe=m,Ks=v,Mt.uStand.value=g?1:0;let C=E.has(m)?E.get(m):n.indexOf(m);hf(C),_o(m,je&&je.seat),L.setSeat(m),vi.position.set(m.x,m.y,m.z),je&&Co(),Ao({fly:!1})}else Ks=v,Mt.uStand.value=g?1:0,_o(null,je&&je.seat),je&&Co(),rt(),_t.visible=!0,ce&&(ce.visible=!1),St&&St.mesh&&(St.mesh.visible=!1);function Zm(){return k.getContext().isContextLost()||k.info.programs.every(C=>C.isReady())}k.compile(Et,it);let Km=performance.now();return{ready:new Promise((C,F)=>{(function dt(){if(sh){C(!1);return}if(!Zm()&&performance.now()-Km<15e3){setTimeout(dt,10);return}try{gf=!0,Js=performance.now(),$s||Ro(),C(!0)}catch(ct){F(ct)}})()}),setSeat(C,F,dt={}){qe=C,Ks=F,Mt.uStand.value=dt.stand??F>1.3?1:0,hf(E.has(C)?E.get(C):n.indexOf(C)),_o(C,je&&je.seat),L.setSeat(C),vi.position.set(C.x,C.y,C.z),Ao({fly:!!dt.fly})},setEye(C,F=C>1.3){if(Ks=C,Co(),Mt.uStand.value=F?1:0,mn==="seat"&&qe&&!An){let dt=Om();it.position.copy(th()),bo(it.position.clone().add(dt)),Ls()}},setMode(C,F={}){C==="seat"&&qe?Ao(F):C==="over"?Vm(F):C==="ado"&&km(F)},getState(){return{mode:mn,flying:!!An||!!qn,crowd:xi.instanceCount,compare:je&&`${je.seat.block}-${je.seat.row}-${je.seat.num}`,split:je?jr()?"v":"h":null,cam2:je?Ci.position.toArray().map(C=>+C.toFixed(2)):null,seat:qe&&`${qe.block}-${qe.row}-${qe.num}`,camera:it.position.toArray().map(C=>+C.toFixed(2)),fov:+it.fov.toFixed(1),pixelRatio:At,show:Oe,house:+He.toFixed(2),fire:Mt.uFireK.value>0,screen:Kr,heat:G,venueFx:Ee.state(),immersion:Nn.state(),perf:{tier:Pn,pixelRatio:At},videoColor:Tn.active,led:L.state(),sides:L.state().side.map(()=>+L.level().toFixed(2)),dir:it.getWorldDirection(new O).toArray().map(C=>+C.toFixed(2))}},setShow(C,F){C&&!Oe&&(Je=performance.now(),os=-1,jc(0)),Oe=!!C,Pe=C?0:1,F!==void 0&&(kn=F)},setCompare(C){je=C?{seat:C}:null,Cs.visible=!!C,C&&(Cs.position.set(C.x,C.y,C.z),Co()),_o(qe,C),C||ta()},snapshot(C=1200){let F=Kr==="video"&&Ce;F&&(Ce.mesh.material=Ce.art),je&&(it.aspect=i.clientWidth/i.clientHeight,ri()),k.render(Et,it);let dt=k.domElement,ct=Math.min(1,C/dt.width),mt=document.createElement("canvas");mt.width=Math.round(dt.width*ct),mt.height=Math.round(dt.height*ct);let yt=mt.getContext("2d");return yt.fillStyle="#020308",yt.fillRect(0,0,mt.width,mt.height),yt.drawImage(dt,0,0,mt.width,mt.height),F&&(Ce.mesh.material=vo),mt},zoom(C){return eh(),cs()?(Jn=sn.clamp(Is()/Math.max(1,C),Hc,Is()),ri(),Mo()):1},zoomMax:()=>+(Ts/Hc).toFixed(2),lifeSize(C){return ki=C&&C.mm>0&&C.dist>0?{mm:C.mm,dist:C.dist}:null,!ki&&cs()&&(Jn=Is()),So=null,ri(),Mo()},isLife:()=>!!ki,getZoom:Mo,walk(C,F,dt){qe&&C&&C.length>1&&Gm(C,F,dt)},look(C){mn!=="seat"||!qe||An||(bo(C==="screen"&&s.screen?new O(...s.screen):zi),wo(),Jn=Ts,Ls(),ri())},setPen:$u,setVideoColor:Cm,setHeat:Wm,setRoam:C=>Ee.setRoam(C),setLedChart:C=>L.setChartMode(C),setScreen:Lm,setScreenText:Nm,setSideText:C=>L.setLine(C),setSideSong:C=>L.setSong(C),setSideInfo:C=>L.setInfo(C),fire(){un=si>0?si:performance.now()/1e3,gi=.02,Ke=1,Ee.triggerWater(),Nn.launchConfetti()},pump:()=>Nn.pump(),confetti:()=>Nn.launchConfetti(),resize:ta,dispose(){sh=!0,cancelAnimationFrame($s),mf.disconnect(),xf.disconnect(),Fn.dispose(),k.dispose(),L.dispose(),Ri.remove(),Un&&Un.remove()}}}function Ai(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function tS(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),a=Math.ceil(n/r),[o,l]=Ai(r*s,a*s),c=s/2,h=s*(56/128),p=s*(104/128),u=new Float32Array(n*3),f=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let S=0;S<n;S++){let[b,M]=e[S],T=S%r,x=Math.floor(S/r),w=T*s+c,N=x*s+c,P=t&&t[b]||b;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(w,N,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let D=Math.round(s*(P.length>1?50:64)/128);l.font=`700 ${D}px system-ui, sans-serif`;let B=l.measureText(P).width;B>p&&(D=Math.floor(D*p/B),l.font=`700 ${D}px system-ui, sans-serif`),l.fillText(P,w,N+s*(4/128)),u[S*3]=M.x/M.n,u[S*3+1]=M.y+(M.floor?3:5),u[S*3+2]=M.z/M.n,f[S*3]=T,f[S*3+1]=x,f[S*3+2]=M.floor?2.6:4}let m=new Qe(o),v=new be(1,1),g=new fi;g.index=v.index,g.setAttribute("position",v.getAttribute("position")),g.setAttribute("uv",v.getAttribute("uv")),g.setAttribute("aPos",new fn(u,3)),g.setAttribute("aCell",new fn(f,3)),g.instanceCount=n;let d=new Re({uniforms:{uMap:{value:m},uGrid:{value:[r,a]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),_=new qt(g,d);return _.frustumCulled=!1,_.renderOrder=10,_}function eS(i,t=null){let n=Math.round(1024/i),[s,r]=Ai(1024,n),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#04060c"),a.addColorStop(1,"#0b1830"),r.fillStyle=a,r.fillRect(0,0,1024,n);let o=32,l=K1.map(m=>{let[v,g]=Ai(o,o),d=g.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);return d.addColorStop(0,m),d.addColorStop(1,"transparent"),g.fillStyle=d,g.fillRect(0,0,o,o),v}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let m=0;m<200;m++){let v=h()*1024,g=n*(.45+h()*.6),d=4+h()*h()*26,_=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(_,v-d,g-d,d*2,d*2)}r.globalAlpha=1;let p=r.createLinearGradient(0,n*.3,0,n*.5);p.addColorStop(0,"transparent"),p.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),p.addColorStop(1,"transparent"),r.fillStyle=p,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let m=n*.06,v=n*.12;for(let[g,d,_,S]of[[m,m,1,1],[1024-m,m,-1,1],[m,n-m,1,-1],[1024-m,n-m,-1,-1]])r.beginPath(),r.moveTo(g,d+S*v),r.lineTo(g,d),r.lineTo(g+_*v,d),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let f=new Qe(s);return f.colorSpace=De,f.anisotropy=4,f}function nS(i){let e=Math.round(1024/i),[n,s]=Ai(1024,e),r=new Qe(n);r.colorSpace=De,r.anisotropy=4;let a=new ke({map:r,toneMapped:!1,fog:!1});function o({line:l="",cue:c="",pen:h=[]}={}){let p=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),p.slice(0,4).forEach((f,m,v)=>{let g=1024*(m+.5)/v.length,d=s.createRadialGradient(g,e*1.05,0,g,e*1.05,e*.9);d.addColorStop(0,f),d.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=d,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=p[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:a,draw:o}}function iS(){let[i,t]=Ai(256,432);uS(t,128,20,400,"#020308");let e=new Qe(i);return e.colorSpace=De,e}function sS(){let[i,t]=Ai(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Qe(i);return n.colorSpace=De,n}function rS(){let i=[],t=[],e=(a,o,l,c,h,p)=>{i.push(...a,...o,...l,...a,...l,...c);for(let u of[h,h,p,h,p,p])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new ln;return r.setAttribute("position",new Ue(i,3)),r.setAttribute("color",new Ue(t,3)),r.computeVertexNormals(),r}function aS(){let[t,e]=Ai(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let a=0;a<128;a+=2){let o=Math.sin(a*12.9898)*43758.5453;e.fillStyle=o-Math.floor(o)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,a,128,1)}let r=new Qe(t);return r.colorSpace=De,r}function oS(i){let[t,e]=Ai(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new Qe(t);return n.wrapS=li,n.wrapT=li,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function lS(){let[i,t]=Ai(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new Qe(i);return e.wrapS=e.wrapT=li,e.colorSpace=De,e.anisotropy=4,e}function cS(){let[i,t]=Ai(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new Qe(i);return e.wrapS=e.wrapT=li,e.colorSpace=De,e}function hS(i){let[t,e]=Ai(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new Qe(t);return s.colorSpace=De,s}function uS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{pT as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
