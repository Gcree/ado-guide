var x0=Object.create;var Of=Object.defineProperty;var v0=Object.getOwnPropertyDescriptor;var _0=Object.getOwnPropertyNames;var y0=Object.getPrototypeOf,M0=Object.prototype.hasOwnProperty;var S0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var b0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of _0(t))!M0.call(i,s)&&s!==e&&Of(i,s,{get:()=>t[s],enumerable:!(n=v0(t,s))||n.enumerable});return i};var w0=(i,t,e)=>(e=i!=null?x0(y0(i)):{},b0(t||!i||!i.__esModule?Of(e,"default",{value:i,enumerable:!0}):e,i));var nm=S0((em,Qc)=>{(function(i,t){typeof Qc=="object"&&Qc.exports?Qc.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:em,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},a=function(M){return{m:"vj",vj:M}},o={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:a(4),box:e},intro:{wall:a(1),strip:e,panel:a(4),riser:a(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:a(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:a(4),panel:a(1),riser:r,box:e},chart:{wall:s,strip:a(4),panel:a(2),riser:s,box:a(3)},climax:{wall:n,strip:a(3),panel:a(3),riser:a(3),box:a(3)},gap:{wall:a(0),strip:a(4),panel:a(2),riser:a(4),box:e},outro:{wall:n,strip:e,panel:a(1),riser:a(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(M,T){return(M%T+T)%T},h=function(M){var T=Math.imul((M|0)^2654435769,2246822507);return T^=T>>>13,T=Math.imul(T,3266489909),(T^T>>>16)>>>0};function d(M){if(!M)return"";if(M.listen)return"listen";var T=M.acts&&M.acts.length?M.acts[0]:"";return T==="clap"&&M.call&&String(M.call).indexOf("\u53CD\u62CD")>=0?"offbeat":T}function u(M,T,x){var w=M.lines[T],D=M.lines[T+1];return w.dur!=null?w.t+w.dur:D?Math.min(D.t,w.t+10):Math.min(x,w.t+6)}function f(M){return M.beat?{P:60/M.beat[0],b0:+M.beat[1]||0,bars:!!M.beat[2]}:null}function m(M){return function(T){if(!M)return T;var x=Math.round((T-M.b0)/M.P),w=M.b0+x*M.P;if(M.bars){var D=Math.round((T-M.b0)/(4*M.P))*4,R=M.b0+D*M.P;Math.abs(R-T)<=.75*M.P&&(w=R)}return Math.max(0,w)}}function v(M,T){var x=f(M),w=[];return T=T||1e9,M.lines.forEach(function(D,R){var L=d(D);if(i[L]){var V=u(M,R,T),Z=w.length;if(x&&(L==="clap"||L==="offbeat"||L==="jump"||L==="wave"))for(var P=Math.ceil((D.t-x.b0)/x.P-.3),$=Math.floor((V-.05-x.b0)/x.P),H=P;H<=$&&w.length-Z<64;H++)L==="offbeat"&&c(H,2)!==1||L==="wave"&&c(H,2)!==0||w.push({t:x.b0+H*x.P,kind:L,len:0,label:"",line:R,first:w.length===Z});w.length===Z&&w.push({t:D.t,kind:L,len:Math.max(0,Math.min(V-D.t,6)),label:L==="call"?String(D.call||""):"",line:R,first:!0})}}),w.sort(function(D,R){return D.t-R.t})}function p(M,T){T=T||{};var x=M.lines||[],w=x.length,D=f(M),R=m(D),L=w?u(M,w-1,1/0):0,V=T.dur>0?T.dur:w?L+6:60,Z=function(k){return D?k*D.P:k*.5},P=D?Math.min(3,Math.max(1.5,Z(4))):2,$=D?Math.max(3,Z(8)):3.5,H=D?Math.max(6,Z(16)):8,j=[];x.forEach(function(k,K){var xt=d(k),E=u(M,K,V);i[xt]?j.push({t0:Math.max(0,k.t-P),t1:E+.3,type:"chart",pri:3,line:K}):j.push({t0:k.t,t1:E,type:xt==="sing"?"sing":xt==="listen"||M.ballad?"calm":"lyric",pri:xt==="sing"?2:1,line:K})}),M.climax!=null&&M.climax<V&&j.push({t0:M.climax,t1:Math.min(V,M.climax+Math.max(4,Z(8))),type:"climax",pri:4,line:-1});var vt=[0,V];j.forEach(function(k){vt.push(Math.min(V,Math.max(0,k.t0)),Math.min(V,Math.max(0,k.t1)))}),vt.sort(function(k,K){return k-K});for(var st=w?x[0].t:V,dt=[],F=0;F<vt.length-1;F++){var bt=vt[F],wt=vt[F+1];if(!(wt-bt<.001)){var it=(bt+wt)/2,pt=null;j.forEach(function(k){it>=k.t0&&it<k.t1&&(!pt||k.pri>pt.pri||k.pri===pt.pri&&k.t0>pt.t0)&&(pt=k)});var gt=pt?pt.type:it<st?"intro":it>=L?"outro":"gap";dt.push({t0:bt,t1:wt,type:gt,line:pt?pt.line:-1,starts:pt&&pt.type!=="chart"&&pt.type!=="climax"&&Math.abs(bt-x[pt.line].t)<.001?[bt]:[]})}}var Ot=Math.max(2.5,Z(4)),G=[];dt.forEach(function(k){var K=G[G.length-1];if(K&&K.type===k.type){K.t1=k.t1,K.starts=K.starts.concat(k.starts);return}G.push({t0:k.t0,t1:k.t1,type:k.type,line:k.line,starts:k.starts.slice()})});var Ct=function(k){return k.type==="chart"||k.type==="climax"};for(F=1;F<G.length-1;F++)!Ct(G[F])&&G[F-1].type==="chart"&&G[F+1].type==="chart"&&G[F].t1-G[F].t0<Ot&&(G[F-1].t1=G[F+1].t1,G.splice(F,2),F--);var kt=function(k){return k&&(k.type==="lyric"||k.type==="calm"||k.type==="sing")};for(F=0;F<G.length;F++){var Rt=G[F];Rt.type!=="gap"||Rt.t1-Rt.t0>=$||(kt(G[F-1])?(G[F-1].t1=Rt.t1,G.splice(F,1),F--):kt(G[F+1])&&(G[F+1].t0=Rt.t0,G.splice(F,1),F--))}for(F=1;F<G.length;F++)G[F].type===G[F-1].type&&G[F].type!=="climax"&&(G[F-1].t1=G[F].t1,G[F-1].starts=G[F-1].starts.concat(G[F].starts),G.splice(F,1),F--);for(var Xt=0,Kt=!0;Kt&&Xt<200;Xt++){for(Kt=!1,F=0;F<G.length;F++){var zt=G[F];if(!(Ct(zt)||zt.t1-zt.t0>=$||G.length===1)){var ie=G[F-1],fe=G[F+1];ie&&!Ct(ie)?(ie.t1=zt.t1,ie.starts=ie.starts.concat(zt.starts)):fe&&!Ct(fe)?(fe.t0=zt.t0,fe.starts=zt.starts.concat(fe.starts)):ie?ie.t1=zt.t1:fe.t0=zt.t0,G.splice(F,1),Kt=!0;break}}for(F=1;F<G.length;F++)G[F].type===G[F-1].type&&G[F].type!=="climax"&&(G[F-1].t1=G[F].t1,G[F-1].starts=G[F-1].starts.concat(G[F].starts),G.splice(F,1),F--,Kt=!0)}for(F=1;F<G.length;F++){var ge=R(G[F].t0);ge>G[F-1].t0+.2&&ge<G[F].t1-.2?(G[F-1].t1=ge,G[F].t0=ge):G[F].t0=G[F-1].t1}var ce=[];G.forEach(function(k){if(Ct(k)||k.t1-k.t0<=H){ce.push(_e(k,k.t0,k.t1,0));return}for(var K=k.starts.map(R).filter(function(B){return B>k.t0+$-.001&&B<k.t1-$+.001}),xt=k.t0,E=0;k.t1-xt>H;){var _=K.filter(function(B){return B>=xt+$-.001&&B<=xt+H+.001}),z=_.length?_[_.length-1]:R(xt+H);if(z<=xt+.5||k.t1-z<$*.75)break;ce.push(_e(k,xt,z,E++)),xt=z}ce.push(_e(k,xt,k.t1,E))});function _e(k,K,xt,E){return{t0:K,t1:xt,type:k.type,line:k.line,part:E}}var ne=0,Pe="",Re=["pan","push","low"],Ae=[t.tunnel,t.lasers,t.eq,t.kaleido];ce.forEach(function(k,K){var xt,E,_="",z=(ne>>1)%2,B;if(k.type==="chart")xt=E={m:"chart"};else if(k.type==="climax"){var W=j.some(function(nt){return nt.type==="chart"&&nt.t0<k.t1&&nt.t1>k.t0});xt={m:"crowd"},E=W?{m:"chart"}:{m:"vj",vj:t.burst},_="crane"}else if(k.type==="sing")B={m:"crowd"},_=k.part%2?"pan":"crane",xt=z?B:{m:"lyric"},E=z?{m:"lyric"}:B,ne++;else if(k.type==="lyric"||k.type==="calm")B=ne%2?{m:"vj",vj:k.type==="calm"?t.kaleido:Ae[(ne>>1)%4]}:{m:"crowd"},xt=z?B:{m:"lyric"},E=z?{m:"lyric"}:B,ne++;else if(k.type==="outro")xt={m:"crowd"},E={m:"vj",vj:t.eq},_="crane",k.part%2&&(xt={m:"vj",vj:t.kaleido},E={m:"crowd"},_="pan");else{var yt=k.type==="intro"?k.part%2?t.tunnel:t.kaleido:k.part%2?t.lasers:t.eq;xt=k.part%2?{m:"crowd"}:{m:"vj",vj:yt},E=k.part%2?{m:"vj",vj:yt}:{m:"crowd"}}(xt.m==="crowd"||E.m==="crowd")&&!_&&(_=Re[h(K*31+ne)%3],_===Pe&&(_=Re[(Re.indexOf(_)+1)%3])),_&&(Pe=_);var At=ce[K-1];k.tr=At?k.type==="climax"?"flash":k.type==="chart"?"glitch":At.type==="chart"||At.type==="climax"?"wipe":k.type==="calm"||M.ballad?"fade":ne%4===3?"wipe":"cut":"cut",k.L=xt,k.R=E,k.cam=_,k.looks=o[k.type==="lyric"&&(ne>>1)%2?"lyric2":k.type]||o.idle});var q=[],xe=Math.min(20,V*.15),ye=function(k){var K={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[k.type]||0,xt=(k.t0+k.t1)/2/V;return K+(xt>.3&&xt<.75?1:0)+Math.min(1,(k.t1-k.t0)/H)*.5},Bt=ce.map(function(k,K){return{s:k,idx:K}}).filter(function(k){var K=k.s;return K.type!=="climax"&&(K.L.m==="crowd"||K.R.m==="crowd")&&K.t1-K.t0>=Math.min($,4)&&K.t0>=xe}).sort(function(k,K){return ye(K.s)-ye(k.s)||k.s.t0-K.s.t0});if(Bt[0]&&q.push(Bt[0].idx),V>150){var et=Bt.filter(function(k){return Math.abs(k.s.t0-Bt[0].s.t0)>=60})[0];et&&q.push(et.idx)}return q.forEach(function(k){ce[k].cam="you"}),{dur:V,segs:ce,you:q.sort(function(k,K){return k-K})}}function g(M,T){var x=M.segs,w=0,D=x.length-1;if(!x.length)return-1;if(T<x[0].t0)return 0;for(;w<D;){var R=w+D+1>>1;x[R].t0<=T?w=R:D=R-1}return w}var S=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function b(M){var T=Math.floor(M/8),x=S[c(T,S.length)];return{key:T,t0:T*8,t1:T*8+8,type:"idle",L:x.L,R:x.R,cam:x.cam,tr:x.tr,line:-1,looks:o.idle}}function y(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:a(1),R:a(1),cam:"",tr:"fade",line:-1,looks:o.standby}}return{POP:i,VJ:t,LOOK:o,ROLES:l,lineEnd:u,kindOf:d,notes:v,plan:p,at:g,idle:b,standby:y}})});var Ds={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,su=1,Td=2;var fo=1,Ad=2,qr=3,Bn=0,zn=1,Ze=2,hs=0,Yr=1,Ge=2,ru=3,au=4,Ed=5;var tr=100,Cd=101,Rd=102,Pd=103,Id=104,Ld=200,Dd=201,Nd=202,Ud=203,ou=204,lu=205,Fd=206,Od=207,Bd=208,zd=209,kd=210,Gd=211,Vd=212,Hd=213,Wd=214,Sl=0,bl=1,wl=2,Pr=3,Tl=4,Al=5,El=6,Cl=7,ic=0,Xd=1,qd=2,Xi=0,cu=1,hu=2,uu=3,po=4,fu=5,du=6,pu=7;var mu=300,er=301,Zr=302,sc=303,rc=304,pi=1e3,Vi=1001,Rl=1002,Un=1003,Yd=1004;var mo=1005;var Fn=1006,ac=1007;var us=1008;var jn=1009,gu=1010,xu=1011,Kr=1012,oc=1013,Ni=1014,_i=1015,Ui=1016,lc=1017,cc=1018,nr=1020,vu=35902,_u=35899,yu=1021,Mu=1022,Fi=1023,os=1026,fs=1027,hc=1028,uc=1029,Us=1030,fc=1031;var dc=1033,go=33776,xo=33777,vo=33778,_o=33779,pc=35840,mc=35841,gc=35842,xc=35843,vc=36196,_c=37492,yc=37496,Mc=37488,Sc=37489,yo=37490,bc=37491,wc=37808,Tc=37809,Ac=37810,Ec=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Nc=37818,Uc=37819,Fc=37820,Oc=37821,Bc=36492,zc=36494,kc=36495,Gc=36283,Vc=36284,Mo=36285,Hc=36286;var Na=2300,Pl=2301,yl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402;var Zd=3200;var $r=0,Kd=1,ds="",Le="srgb",Ua="srgb-linear",Fa="linear",We="srgb";var Ml=7680;var $d=519,Jd=512,jd=513,Qd=514,Su=515,tp=516,ep=517,bu=518,wu=519,Tu=35044;var Au="300 es",di=2e3,Ir=2001;function T0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function A0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){let i=Oa("canvas");return i.style.display="block",i}var Bf={},Lr=null;function Ba(...i){let t="THREE."+i.shift();Lr?Lr("log",t,...i):console.log(t,...i)}function ip(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=ip(i);let t="THREE."+i.shift();if(Lr)Lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=ip(i);let t="THREE."+i.shift();if(Lr)Lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ra(...i){let t=i.join(" ");t in Bf||(Bf[t]=!0,ue(...i))}function sp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rp={[Sl]:Sl,[wl]:El,[Tl]:Tl,[Pr]:Al,[bl]:bl,[El]:wl,[Cl]:Cl,[Al]:Pr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,Pa=Math.PI/180,Dr=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Eu(i,t){return(i%t+t)%t}function E0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function C0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ia(i,t,e){return(1-e)*i+e*t}function R0(i,t,e,n){return Ia(i,t,1-Math.exp(-e*n))}function P0(i,t=1){return t-Math.abs(Eu(i,t*2)-t)}function I0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function L0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function D0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function N0(i,t){return i+Math.random()*(t-i)}function U0(i){return i*(.5-Math.random())}function F0(i){i!==void 0&&(zf=i);let t=zf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function O0(i){return i*Pa}function B0(i){return i*Dr}function z0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function k0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function G0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(i,t){if(t.constructor===Float32Array)return i;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pu(i,t){if(t.constructor===Float32Array)return i;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var hn={DEG2RAD:Pa,RAD2DEG:Dr,generateUUID:ps,clamp:Se,euclideanModulo:Eu,mapLinear:E0,inverseLerp:C0,lerp:Ia,damp:R0,pingpong:P0,smoothstep:I0,smootherstep:L0,randInt:D0,randFloat:N0,randFloatSpread:U0,seededRandom:F0,degToRad:O0,radToDeg:B0,isPowerOfTwo:z0,ceilPowerOfTwo:k0,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:G0,normalize:Pu,denormalize:Ru},Fu=class Fu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fu.prototype.isVector2=!0;var Ht=Fu,fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*v;p<0&&(u=-u,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),b=Math.sin(S);g=Math.sin(g*S)/b,o=Math.sin(o*S)/b,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ou=class Ou{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ou.prototype.isVector3=!0;var U=Ou,Mh=new U,kf=new fn,Bu=class Bu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],S=s[1],b=s[4],y=s[7],M=s[2],T=s[5],x=s[8];return r[0]=a*v+o*S+l*M,r[3]=a*p+o*b+l*T,r[6]=a*g+o*y+l*x,r[1]=c*v+h*S+d*M,r[4]=c*p+h*b+d*T,r[7]=c*g+h*y+d*x,r[2]=u*v+f*S+m*M,r[5]=u*p+f*b+m*T,r[8]=u*g+f*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return Ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return Ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bu.prototype.isMatrix3=!0;var ve=Bu,Sh=new ve,Gf=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let i={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===We&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===We&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ua]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:We,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var Ie=V0();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hr,Il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=Oa("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var W0=0,wh=new U,On=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Fn,a=us,o=Fi,l=jn,c=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=ps(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pi:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pi:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=mu;On.DEFAULT_ANISOTROPY=1;var zu=class zu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,M=(g+1)/2,T=(h+u)/4,x=(d+v)/4,w=(m+p)/4;return b>y&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=x/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=w/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-m)*(p-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(d-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zu.prototype.isVector4=!0;var ze=zu,Ll=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nc=class nc{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,v,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),a=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,q0)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),ws.crossVectors(n,ri),ws.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),ws.crossVectors(n,ri)),ws.normalize(),qo.crossVectors(ri,ws),s[0]=ws.x,s[4]=qo.x,s[8]=ri.x,s[1]=ws.y,s[5]=qo.y,s[9]=ri.y,s[2]=ws.z,s[6]=qo.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],S=n[3],b=n[7],y=n[11],M=n[15],T=s[0],x=s[4],w=s[8],D=s[12],R=s[1],L=s[5],V=s[9],Z=s[13],P=s[2],$=s[6],H=s[10],j=s[14],vt=s[3],st=s[7],dt=s[11],F=s[15];return r[0]=a*T+o*R+l*P+c*vt,r[4]=a*x+o*L+l*$+c*st,r[8]=a*w+o*V+l*H+c*dt,r[12]=a*D+o*Z+l*j+c*F,r[1]=h*T+d*R+u*P+f*vt,r[5]=h*x+d*L+u*$+f*st,r[9]=h*w+d*V+u*H+f*dt,r[13]=h*D+d*Z+u*j+f*F,r[2]=m*T+v*R+p*P+g*vt,r[6]=m*x+v*L+p*$+g*st,r[10]=m*w+v*V+p*H+g*dt,r[14]=m*D+v*Z+p*j+g*F,r[3]=S*T+b*R+y*P+M*vt,r[7]=S*x+b*L+y*$+M*st,r[11]=S*w+b*V+y*H+M*dt,r[15]=S*D+b*Z+y*j+M*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],p=t[11],g=t[15],S=l*f-c*u,b=o*f-c*d,y=o*u-l*d,M=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return e*(v*S-p*b+g*y)-n*(m*S-p*M+g*T)+s*(m*b-v*M+g*x)-r*(m*y-v*T+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],p=t[14],g=t[15],S=e*o-n*a,b=e*l-s*a,y=e*c-r*a,M=n*l-s*o,T=n*c-r*o,x=s*c-r*l,w=h*v-d*m,D=h*p-u*m,R=h*g-f*m,L=d*p-u*v,V=d*g-f*v,Z=u*g-f*p,P=S*Z-b*V+y*L+M*R-T*D+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/P;return t[0]=(o*Z-l*V+c*L)*$,t[1]=(s*V-n*Z-r*L)*$,t[2]=(v*x-p*T+g*M)*$,t[3]=(u*T-d*x-f*M)*$,t[4]=(l*R-a*Z-c*D)*$,t[5]=(e*Z-s*R+r*D)*$,t[6]=(p*y-m*x-g*b)*$,t[7]=(h*x-u*y+f*b)*$,t[8]=(a*V-o*R+c*w)*$,t[9]=(n*R-e*V-r*w)*$,t[10]=(m*T-v*y+g*S)*$,t[11]=(d*y-h*T-f*S)*$,t[12]=(o*D-a*L-l*w)*$,t[13]=(e*L-n*D+s*w)*$,t[14]=(v*b-m*M-p*S)*$,t[15]=(h*M-d*b+u*S)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,v=a*h,p=a*d,g=o*d,S=l*c,b=l*h,y=l*d,M=n.x,T=n.y,x=n.z;return s[0]=(1-(v+g))*M,s[1]=(f+y)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(u+g))*T,s[6]=(p+S)*T,s[7]=0,s[8]=(m+b)*x,s[9]=(p-S)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),l=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pi.copy(this);let c=1/a,h=1/o,d=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===di)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ir)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===di)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ir)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};nc.prototype.isMatrix4=!0;var me=nc,ur=new U,Pi=new me,X0=new U(0,0,0),q0=new U(1,1,1),ws=new U,qo=new U,ri=new U,Hf=new me,Wf=new fn,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,Xf=new U,fr=new fn,ts=new me,Yo=new U,_a=new U,Z0=new U,K0=new fn,qf=new U(1,0,0),Yf=new U(0,1,0),Zf=new U(0,0,1),Kf={type:"added"},$0={type:"removed"},dr={type:"childadded",child:null},Th={type:"childremoved",child:null},rn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new mi,n=new fn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ve}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(qf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(Zf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(Zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(_a,Yo,this.up):ts.lookAt(Yo,_a,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(ts),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),dr.child=t,this.dispatchEvent(dr),dr.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($0),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,K0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new U(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function Ah(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=Eu(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ah(a,r,t+1/3),this.g=Ah(a,r,t),this.b=Ah(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Ie.workingToColorSpace(Wn.copy(this),t),Math.round(Se(Wn.r*255,0,255))*65536+Math.round(Se(Wn.g*255,0,255))*256+Math.round(Se(Wn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=Le){Ie.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,s=Wn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(Zo);let n=Ia(Ts.h,Zo.h,e),s=Ia(Ts.s,Zo.s,e),r=Ia(Ts.l,Zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Gt;Gt.NAMES=ap;var ka=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ga=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new U,es=new U,Eh=new U,ns=new U,pr=new U,mr=new U,$f=new U,Ch=new U,Rh=new U,Ph=new U,Ih=new ze,Lh=new ze,Dh=new ze,rs=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),es.subVectors(n,e),Eh.subVectors(t,e);let a=Ii.dot(Ii),o=Ii.dot(es),l=Ii.dot(Eh),c=es.dot(es),h=es.dot(Eh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ih.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ih.fromBufferAttribute(t,e),Lh.fromBufferAttribute(t,n),Dh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ih,r.x),a.addScaledVector(Lh,r.y),a.addScaledVector(Dh,r.z),a}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),es.subVectors(t,e),Ii.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ii.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,n),mr.subVectors(r,n),Ch.subVectors(t,n);let l=pr.dot(Ch),c=mr.dot(Ch);if(l<=0&&c<=0)return e.copy(n);Rh.subVectors(t,s);let h=pr.dot(Rh),d=mr.dot(Rh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(pr,a);Ph.subVectors(t,r);let f=pr.dot(Ph),m=mr.dot(Ph);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(mr,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return $f.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector($f,o);let g=1/(p+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(pr,a).addScaledVector(mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ya),$o.subVectors(this.max,ya),gr.subVectors(t.a,ya),xr.subVectors(t.b,ya),vr.subVectors(t.c,ya),As.subVectors(xr,gr),Es.subVectors(vr,xr),qs.subVectors(gr,vr);let e=[0,-As.z,As.y,0,-Es.z,Es.y,0,-qs.z,qs.y,As.z,0,-As.x,Es.z,0,-Es.x,qs.z,0,-qs.x,-As.y,As.x,0,-Es.y,Es.x,0,-qs.y,qs.x,0];return!Nh(e,gr,xr,vr,$o)||(e=[1,0,0,0,1,0,0,0,1],!Nh(e,gr,xr,vr,$o))?!1:(Jo.crossVectors(As,Es),e=[Jo.x,Jo.y,Jo.z],Nh(e,gr,xr,vr,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new U,new U,new U,new U,new U,new U,new U,new U],Li=new U,Ko=new Hi,gr=new U,xr=new U,vr=new U,As=new U,Es=new U,qs=new U,ya=new U,$o=new U,Jo=new U,Ys=new U;function Nh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mn=new U,jo=new Ht,j0=0,Nn=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pu(t,this.array)}};var Va=class extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ha=class extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Q0=new Hi,Ma=new U,Uh=new U,ls=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Q0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Uh)),this.expandByPoint(Ma.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tg=0,fi=new me,Fh=new rn,_r=new U,ai=new Hi,Sa=new Hi,Dn=new U,dn=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?Ha:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(ai.min,Sa.min),ai.expandByPoint(Dn),Dn.addVectors(ai.max,Sa.max),ai.expandByPoint(Dn)):(ai.expandByPoint(Sa.min),ai.expandByPoint(Sa.max))}ai.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dn.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(t,c),Dn.add(_r)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new U,l[D]=new U;let h=new U,d=new U,u=new U,f=new Ht,m=new Ht,v=new Ht,p=new U,g=new U;function S(D,R,L){c[D]=c[R]=c[L]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),d.sub(h),u.sub(h),m.sub(f),v.sub(f);let V=1/(m.x*v.y-v.x*m.y);isFinite(V)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(V),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(V),o[D].add(p),o[R].add(p),o[L].add(p),l[D].add(g),l[R].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,R=b.length;D<R;++D){let L=b[D],V=L.start,Z=L.count;for(let P=V,$=V+Z;P<$;P+=3)S(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new U,M=new U,T=new U,x=new U;function w(D){T.fromBufferAttribute(s,D),x.copy(T);let R=o[D];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),M.crossVectors(x,R);let V=M.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,V)}for(let D=0,R=n.count;D<R;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Nn(u,h,d)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Zn=new U,Wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Wc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pu(t,this.data.array)}},Oh=new U,eg=new U,ng=new ve,oi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oh.subVectors(n,e).cross(eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ng.getNormalMatrix(t),s=this.coplanarPoint(Oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ig=0,gi=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Yr,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},li=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yr,ba=new U,Mr=new U,Sr=new U,br=new Ht,wa=new Ht,op=new me,Qo=new U,Ta=new U,tl=new U,jf=new Ht,Bh=new Ht,Qf=new Ht,xi=class extends rn{constructor(t=new li){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nl(e,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new Wa(n,3,0,!1)),yr.setAttribute("uv",new Wa(n,2,3,!1))}this.geometry=yr,this.material=t,this.center=new Ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-Sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;el(Qo.set(-.5,-.5,0),Sr,a,Mr,s,r),el(Ta.set(.5,-.5,0),Sr,a,Mr,s,r),el(tl.set(.5,.5,0),Sr,a,Mr,s,r),jf.set(0,0),Bh.set(1,0),Qf.set(1,1);let o=t.ray.intersectTriangle(Qo,Ta,tl,!1,ba);if(o===null&&(el(Ta.set(-.5,.5,0),Sr,a,Mr,s,r),Bh.set(0,1),o=t.ray.intersectTriangle(Qo,tl,Ta,!1,ba),o===null))return;let l=t.ray.origin.distanceTo(ba);l<t.near||l>t.far||e.push({distance:l,point:ba.clone(),uv:rs.getInterpolation(ba,Qo,Ta,tl,jf,Bh,Qf,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function el(i,t,e,n,s,r){br.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wa.x=r*br.x-s*br.y,wa.y=s*br.x+r*br.y):wa.copy(br),i.copy(t),i.x+=wa.x,i.y+=wa.y,i.applyMatrix4(op)}var ss=new U,zh=new U,nl=new U,il=new U,Rs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zh.copy(t).add(e).multiplyScalar(.5),nl.copy(e).sub(t).normalize(),il.copy(this.origin).sub(zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nl),o=il.dot(this.direction),l=-il.dot(nl),c=il.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zh).addScaledVector(nl,u),f}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=n.x-a.x,S=n.y-a.y,b=n.z-a.z,y=Math.abs(l),M=Math.abs(c),T=Math.abs(h),x,w,D,R,L,V,Z,P,$,H,j,vt;if(y>=M&&y>=T?(D=l,V=d,$=m,vt=g,l>=0?(x=c,w=h,R=u,L=f,Z=v,P=p,H=S,j=b):(x=h,w=c,R=f,L=u,Z=p,P=v,H=b,j=S)):M>=T?(D=c,V=u,$=v,vt=S,c>=0?(x=h,w=l,R=f,L=d,Z=p,P=m,H=b,j=g):(x=l,w=h,R=d,L=f,Z=m,P=p,H=g,j=b)):(D=h,V=f,$=p,vt=b,h>=0?(x=l,w=c,R=d,L=u,Z=m,P=v,H=g,j=S):(x=c,w=l,R=u,L=d,Z=v,P=m,H=S,j=g)),D===0)return null;let st=x/D,dt=w/D,F=1/D,bt=R-st*V,wt=L-dt*V,it=Z-st*$,pt=P-dt*$,gt=H-st*vt,Ot=j-dt*vt,G=gt*pt-Ot*it,Ct=bt*Ot-wt*gt,kt=it*wt-pt*bt;if(s){if(G<0||Ct<0||kt<0)return null}else if((G<0||Ct<0||kt<0)&&(G>0||Ct>0||kt>0))return null;let Rt=G+Ct+kt;if(Rt===0)return null;let Xt=F*(G*V+Ct*$+kt*vt);return(Rt>0?Xt<0:Xt>0)?null:this.at(Xt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},td=new me,Zs=new Rs,sl=new ls,ed=new U,rl=new U,al=new U,ol=new U,kh=new U,ll=new U,nd=new U,cl=new U,te=class extends rn{constructor(t=new dn,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ll.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(kh.fromBufferAttribute(d,t),a?ll.addScaledVector(kh,h):ll.addScaledVector(kh.sub(e),h))}e.add(ll)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(sl.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(sl,ed)===null||Zs.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(td),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,M=b;y<M;y+=3){let T=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=hl(this,g,t,n,c,h,d,T,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let S=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=hl(this,a,t,n,c,h,d,S,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=S,M=b;y<M;y+=3){let T=y,x=y+1,w=y+2;s=hl(this,g,t,n,c,h,d,T,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let S=p,b=p+1,y=p+2;s=hl(this,a,t,n,c,h,d,S,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function sg(i,t,e,n,s,r,a,o){let l;if(t.side===zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bn,o),l===null)return null;cl.copy(o),cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cl);return c<e.near||c>e.far?null:{distance:c,point:cl.clone(),object:i}}function hl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,rl),i.getVertexPosition(l,al),i.getVertexPosition(c,ol);let h=sg(i,t,e,n,rl,al,ol,nd);if(h){let d=new U;rs.getBarycoord(nd,rl,al,ol,d),s&&(h.uv=rs.getInterpolatedAttribute(s,o,l,c,d,new Ht)),r&&(h.uv1=rs.getInterpolatedAttribute(r,o,l,c,d,new Ht)),a&&(h.normal=rs.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};rs.getNormal(rl,al,ol,u.normal),h.face=u,h.barycoord=d}return h}var $s=class extends On{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Un,h=Un,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class extends Nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new me,id=new me,ul=[],sd=new Hi,rg=new me,Aa=new te,Ea=new ls,Sn=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ke(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),sd.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Ea.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),id.multiplyMatrices(n,wr),Aa.matrixWorld=id,Aa.raycast(t,ul);for(let a=0,o=ul.length;a<o;a++){let l=ul[a];l.instanceId=r,l.object=this,e.push(l)}ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ke(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(s*this.count),s,this.count,hc,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new ls,ag=new Ht(.5,.5),fl=new U,Wi=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],S=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,g-m,M-S).normalize(),s[1].setComponents(c+a,f+h,g+m,M+S).normalize(),s[2].setComponents(c+o,f+d,g+v,M+b).normalize(),s[3].setComponents(c-o,f-d,g-v,M-b).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,g-p,M-y).normalize();else if(s[4].setComponents(c-l,f-u,g-p,M-y).normalize(),e===di)s[5].setComponents(c+l,f+u,g+p,M+y).normalize();else if(e===Ir)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=ag.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fl.x=s.normal.x>0?t.max.x:t.min.x,fl.y=s.normal.y>0?t.max.y:t.min.y,fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new me,Ul=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Or=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ad=new me,Kh=new Rs,dl=new ls,pl=new U,Js=class extends rn{constructor(t=new dn,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;ad.copy(s).invert(),Kh.copy(t.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,v=f;m<v;m++){let p=c.getX(m);pl.fromBufferAttribute(d,p),od(pl,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,v=f;m<v;m++)pl.fromBufferAttribute(d,m),od(pl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function od(i,t,e,n,s,r,a){let o=Kh.distanceSqToPoint(i);if(o<e){let l=new U;Kh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xa=class extends On{constructor(t=[],e=er,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qe=class extends On{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends On{constructor(t,e,n=Ni,s,r,a,o=Un,l=Un,c,h=os,d=1){if(h!==os&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends cs{constructor(t,e=Ni,n=er,s,r,a=Un,o=Un,l,c=os){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oe=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function m(v,p,g,S,b,y,M,T,x,w,D){let R=y/x,L=M/w,V=y/2,Z=M/2,P=T/2,$=x+1,H=w+1,j=0,vt=0,st=new U;for(let dt=0;dt<H;dt++){let F=dt*L-Z;for(let bt=0;bt<$;bt++){let wt=bt*R-V;st[v]=wt*S,st[p]=F*b,st[g]=P,c.push(st.x,st.y,st.z),st[v]=0,st[p]=0,st[g]=T>0?1:-1,h.push(st.x,st.y,st.z),d.push(bt/x),d.push(1-dt/w),j+=1}}for(let dt=0;dt<w;dt++)for(let F=0;F<x;F++){let bt=u+F+$*dt,wt=u+F+$*(dt+1),it=u+(F+1)+$*(dt+1),pt=u+(F+1)+$*dt;l.push(bt,wt,pt),l.push(wt,it,pt),vt+=6}o.addGroup(f,vt,D),f+=vt,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pn=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,v=[],p=n/2,g=0;S(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function S(){let y=new U,M=new U,T=0,x=(e-t)/n;for(let w=0;w<=r;w++){let D=[],R=w/r,L=R*(e-t)+t;for(let V=0;V<=s;V++){let Z=V/s,P=Z*l+o,$=Math.sin(P),H=Math.cos(P);M.x=L*$,M.y=-R*n+p,M.z=L*H,d.push(M.x,M.y,M.z),y.set($,x,H).normalize(),u.push(y.x,y.y,y.z),f.push(Z,1-R),D.push(m++)}v.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let R=v[D][w],L=v[D+1][w],V=v[D+1][w+1],Z=v[D][w+1];(t>0||D!==0)&&(h.push(R,L,Z),T+=3),(e>0||D!==r-1)&&(h.push(L,V,Z),T+=3)}c.addGroup(g,T,0),g+=T}function b(y){let M=m,T=new Ht,x=new U,w=0,D=y===!0?t:e,R=y===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let V=0;V<=s;V++){let P=V/s*l+o,$=Math.cos(P),H=Math.sin(P);x.x=D*H,x.y=p*R,x.z=D*$,d.push(x.x,x.y,x.z),u.push(0,R,0),T.x=$*.5+.5,T.y=H*.5*R+.5,f.push(T.x,T.y),m++}for(let V=0;V<s;V++){let Z=M+V,P=L+V;y===!0?h.push(P,P+1,Z):h.push(P+1,P,Z),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class i extends pn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ht:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new me;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends ci{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Br{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ld=new U,cd=new U,Gh=new Iu,Vh=new Iu,Hh=new Iu,Ol=class extends ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(cd.subVectors(s[0],s[1]).add(s[0]),c=cd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Gh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,p),Vh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,p),Hh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Vh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Hh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Gh.calc(l),Vh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function og(i,t){let e=1-i;return e*e*t}function lg(i,t){return 2*(1-i)*i*t}function cg(i,t){return i*i*t}function La(i,t,e,n){return og(i,t)+lg(i,e)+cg(i,n)}function hg(i,t){let e=1-i;return e*e*e*t}function ug(i,t){let e=1-i;return 3*e*e*i*t}function fg(i,t){return 3*(1-i)*i*i*t}function dg(i,t){return i*i*i*t}function Da(i,t,e,n,s){return hg(i,t)+ug(i,e)+fg(i,n)+dg(i,s)}var Ka=class extends ci{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(t,s.x,r.x,a.x,o.x),Da(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends ci{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(t,s.x,r.x,a.x,o.x),Da(t,s.y,r.y,a.y,o.y),Da(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$a=class extends ci{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends ci{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends ci{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(La(t,s.x,r.x,a.x),La(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends ci{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(La(t,s.x,r.x,a.x),La(t,s.y,r.y,a.y),La(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(hd(o,l.x,c.x,h.x,d.x),hd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},ud=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Ol,CubicBezierCurve:Ka,CubicBezierCurve3:Bl,EllipseCurve:Br,LineCurve:$a,LineCurve3:zl,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:kl,SplineCurve:ja}),Gl=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ud[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ud[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qa=class extends Gl{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $a(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ja(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ka(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Br(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zr=class extends Qa{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qa().fromJSON(s))}return this}};function pg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_g(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return to(r,a,e,o,l,c,0),a}function lp(i,t,e,n,s){let r;if(s===Pg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=fd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=fd(a/n|0,i[a],i[a+1],r);return r&&kr(r,r.next)&&(no(r),r=r.next),r}function js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||un(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function to(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gg(i,n,s,r):mg(i)){t.push(l.i,i.i,c.i),no(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xg(js(i),t),to(i,t,e,n,s,r,2)):a===2&&vg(i,t,e,n,s,r):to(js(i),t,e,n,s,r,1);break}}}function mg(i){let t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ca(s,o,r,l,a,c,m.x,m.y)&&un(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(un(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),v=Math.max(o,l,c),p=Math.max(h,d,u),g=$h(f,m,t,e,n),S=$h(v,p,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=S;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ca(o,h,l,d,c,u,b.x,b.y)&&un(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ca(o,h,l,d,c,u,y.x,y.y)&&un(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ca(o,h,l,d,c,u,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ca(o,h,l,d,c,u,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!kr(n,s)&&hp(n,e,e.next,s)&&eo(n,s)&&eo(s,n)&&(t.push(n.i,e.i,s.i),no(e),no(e.next),e=i=s),e=e.next}while(e!==i);return js(e)}function vg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Eg(a,o)){let l=up(a,o);a=js(a,a.next),l=js(l,l.next),to(a,t,e,n,s,r,0),to(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _g(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ag(c))}s.sort(yg);for(let r=0;r<s.length;r++)e=Mg(s[r],e);return e}function yg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mg(i,t){let e=Sg(i,t);if(!e)return t;let n=up(e,i);return js(n,n.next),js(e,e.next)}function Sg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(kr(i,e))return e;do{if(kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);eo(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&bg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function bg(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function wg(i,t,e,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tg(s)}function Tg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function $h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ag(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ca(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&cp(i,t,e,n,s,r,a,o)}function Eg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cg(i,t)&&(eo(i,t)&&eo(t,i)&&Rg(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||kr(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function kr(i,t){return i.x===t.x&&i.y===t.y}function hp(i,t,e,n){let s=gl(un(i,t,e)),r=gl(un(i,t,n)),a=gl(un(e,n,i)),o=gl(un(e,n,t));return!!(s!==r&&a!==o||s===0&&ml(i,e,t)||r===0&&ml(i,n,t)||a===0&&ml(e,i,n)||o===0&&ml(e,t,n))}function ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gl(i){return i>0?1:i<0?-1:0}function Cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function eo(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function Rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function up(i,t){let e=Jh(i.i,i.x,i.y),n=Jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fd(i,t,e,n){let s=Jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jh=class{static triangulate(t,e,n=2){return pg(t,e,n)}},Rr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];dd(t),pd(n,t);let a=t.length;e.forEach(dd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,pd(n,e[l]);let o=jh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Me=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let S=g*u-a;for(let b=0;b<c;b++){let y=b*d-r;m.push(y,-S,0),v.push(0,0,1),p.push(b/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let b=S+c*g,y=S+c*(g+1),M=S+1+c*(g+1),T=S+1+c*g;f.push(b,y,T),f.push(y,M,T)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var io=class i extends dn{constructor(t=new zr([new Ht(0,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;Rr.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let S=m[p];Rr.isClockWise(S)===!0&&(m[p]=S.reverse())}let v=Rr.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let S=m[p];f=f.concat(S)}for(let p=0,g=f.length;p<g;p++){let S=f[p];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let p=0,g=v.length;p<g;p++){let S=v[p],b=S[0]+d,y=S[1]+d,M=S[2]+d;n.push(b,y,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ig(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ig(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var so=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let S=[],b=g/n,y=a+b*o,M=t*Math.cos(y),T=Math.sqrt(t*t-M*M),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let D=w/e,R=s+D*r;d.x=-T*Math.cos(R),d.y=M,d.z=T*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(D+x,1-b),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let b=h[g][S+1],y=h[g][S],M=h[g+1][S],T=h[g+1][S+1];(g!==0||a>0)&&f.push(b,y,T),(g!==n-1||l<Math.PI)&&f.push(y,M,T)}this.setIndex(f),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(md(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var fp={clone:ir,merge:Xn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vl=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xn=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hl=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Qs=class extends gi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Gt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,o=2*e-n;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,l=2*n-e;break;case Zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,S=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,b=(-1-f)*p+(1.5+f)*v+.5*m,y=f*p-f*v;for(let M=0;M!==o;++M)r[M]=g*a[h+M]+S*a[c+M]+b*a[l+M]+y*a[d+M];return r}},ql=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Yl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends Ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=f*u+m*2,S=d[g],b=d[g+1],y=t*u+m*2,M=h[y],T=h[y+1],x=Fg(n,e,S,M,s);r[m]=dp(x,v,b,T,p)}return r}};function dp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ug(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=dp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ug(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xl(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xl(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xl(this.settings)&&(xd(this.settings.inTangents,t),xd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){de("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&A0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let v=e[d+m];if(v!==e[u+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Pl;var Is=class extends hi{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Na;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="color";var $l=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="number";var Jl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends hi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Na;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new Ql,tc=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ao=class extends Gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new me,vd=new U,_d=new U,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vl=new U,_l=new fn,Gi=new U,lo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,_l,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vl,_l,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new U,yd=new Ht,Md=new Ht,An=class extends lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,yd,Md),e.subVectors(Md,yd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qh=class extends oo{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},co=class extends lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends oo{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vi=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ar=-90,Er=1,Wr=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Ar,Er,t,e);s.layers=this.layers,this.add(s);let r=new An(Ar,Er,t,e);r.layers=this.layers,this.add(r);let a=new An(Ar,Er,t,e);a.layers=this.layers,this.add(a);let o=new An(Ar,Er,t,e);o.layers=this.layers,this.add(o);let l=new An(Ar,Er,t,e);l.layers=this.layers,this.add(l);let c=new An(Ar,Er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ec=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Du="\\[\\]\\.:\\/",Og=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",Bg="[^"+Du.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Nu),kg=/(WCOD+)?/.source.replace("WCOD",Bg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),Hg=new RegExp("^"+zg+kg+Gg+Vg+"$"),Wg=["material","materials","bones","map"],eu=class{constructor(t,e,n){let s=n||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(t){let e=Hg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=eu;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OS=new Float32Array(1);var Sd=new me,ho=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(t,e=!0,n=[]){return nu(t,this,n,e),n.sort(bd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nu(t[s],this,n,e);return n.sort(bd),n}};function bd(i,t){return i.distance-t.distance}function nu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nu(r[a],t,e,!0)}}var Xr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ku=class ku{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ku.prototype.isMatrix2=!0;var iu=ku;var uo=class extends Di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uu(i,t,e,n){let s=Xg(n);switch(e){case yu:return i*t;case hc:return i*t/s.components*s.byteLength;case uc:return i*t/s.components*s.byteLength;case Us:return i*t*2/s.components*s.byteLength;case fc:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case dc:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case vc:case _c:case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yc:case yo:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case zc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mo:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(i){switch(i){case jn:case gu:return{byteLength:1,components:1};case Kr:case xu:case Ui:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Ni:case oc:case _i:return{byteLength:4,components:1};case vu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yg(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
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
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Xx=`uniform sampler2D dfgLUT;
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
}`,qx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iv=`#if defined( USE_POINTS_UV )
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
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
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
#endif`,xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zv=`uniform sampler2D t2D;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,e_=`#define DISTANCE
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
}`,n_=`#define DISTANCE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#define LAMBERT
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,d_=`#define NORMAL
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
}`,p_=`#define NORMAL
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
}`,m_=`#define PHONG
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
}`,g_=`#define PHONG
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
}`,x_=`#define STANDARD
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
}`,v_=`#define STANDARD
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
}`,__=`#define TOON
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
}`,y_=`#define TOON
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
}`,M_=`uniform float size;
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Zg,alphahash_pars_fragment:Kg,alphamap_fragment:$g,alphamap_pars_fragment:Jg,alphatest_fragment:jg,alphatest_pars_fragment:Qg,aomap_fragment:tx,aomap_pars_fragment:ex,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ax,iridescence_fragment:ox,bumpmap_pars_fragment:lx,clipping_planes_fragment:cx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:fx,color_fragment:dx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:xx,defaultnormal_vertex:vx,displacementmap_pars_vertex:_x,displacementmap_vertex:yx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:bx,colorspace_pars_fragment:wx,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Ex,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:zx,envmap_vertex:Rx,fog_vertex:Px,fog_pars_vertex:Ix,fog_fragment:Lx,fog_pars_fragment:Dx,gradientmap_pars_fragment:Nx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ox,lights_pars_begin:Bx,lights_toon_fragment:kx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:Zx,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Qx,map_fragment:tv,map_pars_fragment:ev,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:av,morphcolor_vertex:ov,morphnormal_vertex:lv,morphtarget_pars_vertex:cv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:dv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:xv,clearcoat_normal_fragment_maps:vv,clearcoat_pars_fragment:_v,iridescence_pars_fragment:yv,opaque_fragment:Mv,packing:Sv,premultiplied_alpha_fragment:bv,project_vertex:wv,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Pv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Dv,skinning_pars_vertex:Nv,skinning_vertex:Uv,skinnormal_vertex:Fv,specularmap_fragment:Ov,specularmap_pars_fragment:Bv,tonemapping_fragment:zv,tonemapping_pars_fragment:kv,transmission_fragment:Gv,transmission_pars_fragment:Vv,uv_pars_fragment:Hv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:Yv,background_frag:Zv,backgroundCube_vert:Kv,backgroundCube_frag:$v,cube_vert:Jv,cube_frag:jv,depth_vert:Qv,depth_frag:t_,distance_vert:e_,distance_frag:n_,equirect_vert:i_,equirect_frag:s_,linedashed_vert:r_,linedashed_frag:a_,meshbasic_vert:o_,meshbasic_frag:l_,meshlambert_vert:c_,meshlambert_frag:h_,meshmatcap_vert:u_,meshmatcap_frag:f_,meshnormal_vert:d_,meshnormal_frag:p_,meshphong_vert:m_,meshphong_frag:g_,meshphysical_vert:x_,meshphysical_frag:v_,meshtoon_vert:__,meshtoon_frag:y_,points_vert:M_,points_frag:S_,shadow_vert:b_,shadow_frag:w_,sprite_vert:T_,sprite_frag:A_},Zt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Yi={basic:{uniforms:Xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Xn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Xn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Xn([Zt.points,Zt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Xn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Xn([Zt.common,Zt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Xn([Zt.sprite,Zt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Xn([Zt.common,Zt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Xn([Zt.lights,Zt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Yi.physical={uniforms:Xn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Xc={r:0,b:0,g:0},E_=new me,Op=new ve;Op.set(-1,0,0,0,1,0,0,0,1);function C_(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let y=S.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(S){let b=!1,y=f(S);y===null?p(a,o):y&&y.isColor&&(p(y,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,b){let y=f(b);y&&y.isCubeTexture?(c===void 0&&(c=new te(new Oe(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:ir(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Op),c.material.toneMapped=Ie.getTransfer(y.colorSpace)!==We,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new te(new Me(2,2),new Ce({name:"BackgroundMaterial",uniforms:ir(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(y.colorSpace)!==We,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,b){S.getRGB(Xc,Lu(i)),e.buffers.color.setClear(Xc.r,Xc.g,Xc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:m,addToRenderList:v,dispose:g}}function R_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,V,Z,P,$){let H=!1,j=d(L,P,Z,V);r!==j&&(r=j,c(r.object)),H=f(L,P,Z,$),H&&m(L,P,Z,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(L,V,Z,P),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,V,Z,P){let $=P.wireframe===!0,H=n[V.id];H===void 0&&(H={},n[V.id]=H);let j=L.isInstancedMesh===!0?L.id:0,vt=H[j];vt===void 0&&(vt={},H[j]=vt);let st=vt[Z.id];st===void 0&&(st={},vt[Z.id]=st);let dt=st[$];return dt===void 0&&(dt=u(l()),st[$]=dt),dt}function u(L){let V=[],Z=[],P=[];for(let $=0;$<e;$++)V[$]=0,Z[$]=0,P[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,V,Z,P){let $=r.attributes,H=V.attributes,j=0,vt=Z.getAttributes();for(let st in vt)if(vt[st].location>=0){let F=$[st],bt=H[st];if(bt===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(bt=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(bt=L.instanceColor)),F===void 0||F.attribute!==bt||bt&&F.data!==bt.data)return!0;j++}return r.attributesNum!==j||r.index!==P}function m(L,V,Z,P){let $={},H=V.attributes,j=0,vt=Z.getAttributes();for(let st in vt)if(vt[st].location>=0){let F=H[st];F===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));let bt={};bt.attribute=F,F&&F.data&&(bt.data=F.data),$[st]=bt,j++}r.attributes=$,r.attributesNum=j,r.index=P}function v(){let L=r.newAttributes;for(let V=0,Z=L.length;V<Z;V++)L[V]=0}function p(L){g(L,0)}function g(L,V){let Z=r.newAttributes,P=r.enabledAttributes,$=r.attributeDivisors;Z[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),$[L]!==V&&(i.vertexAttribDivisor(L,V),$[L]=V)}function S(){let L=r.newAttributes,V=r.enabledAttributes;for(let Z=0,P=V.length;Z<P;Z++)V[Z]!==L[Z]&&(i.disableVertexAttribArray(Z),V[Z]=0)}function b(L,V,Z,P,$,H,j){j===!0?i.vertexAttribIPointer(L,V,Z,$,H):i.vertexAttribPointer(L,V,Z,P,$,H)}function y(L,V,Z,P){v();let $=P.attributes,H=Z.getAttributes(),j=V.defaultAttributeValues;for(let vt in H){let st=H[vt];if(st.location>=0){let dt=$[vt];if(dt===void 0&&(vt==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),vt==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),dt!==void 0){let F=dt.normalized,bt=dt.itemSize,wt=t.get(dt);if(wt===void 0)continue;let it=wt.buffer,pt=wt.type,gt=wt.bytesPerElement,Ot=pt===i.INT||pt===i.UNSIGNED_INT||dt.gpuType===oc;if(dt.isInterleavedBufferAttribute){let G=dt.data,Ct=G.isInterleavedBuffer===!0?G.stride:G.itemSize,kt=dt.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let Rt=0;Rt<st.locationSize;Rt++)g(st.location+Rt,G.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Rt=0;Rt<st.locationSize;Rt++)p(st.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Rt=0;Rt<st.locationSize;Rt++)b(st.location+Rt,bt/st.locationSize,pt,F,Ct*gt,(kt+bt/st.locationSize*Rt)*gt,Ot)}else{if(dt.isInstancedBufferAttribute){for(let G=0;G<st.locationSize;G++)g(st.location+G,dt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let G=0;G<st.locationSize;G++)p(st.location+G);i.bindBuffer(i.ARRAY_BUFFER,it);for(let G=0;G<st.locationSize;G++)b(st.location+G,bt/st.locationSize,pt,F,bt*gt,bt/st.locationSize*G*gt,Ot)}}else if(j!==void 0){let F=j[vt];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(st.location,F);break;case 3:i.vertexAttrib3fv(st.location,F);break;case 4:i.vertexAttrib4fv(st.location,F);break;default:i.vertexAttrib1fv(st.location,F)}}}}S()}function M(){D();for(let L in n){let V=n[L];for(let Z in V){let P=V[Z];for(let $ in P){let H=P[$];for(let j in H)h(H[j].object),delete H[j];delete P[$]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let V=n[L.id];for(let Z in V){let P=V[Z];for(let $ in P){let H=P[$];for(let j in H)h(H[j].object),delete H[j];delete P[$]}}delete n[L.id]}function x(L){for(let V in n){let Z=n[V];for(let P in Z){let $=Z[P];if($[L.id]===void 0)continue;let H=$[L.id];for(let j in H)h(H[j].object),delete H[j];delete $[L.id]}}}function w(L){for(let V in n){let Z=n[V],P=L.isInstancedMesh===!0?L.id:0,$=Z[P];if($!==void 0){for(let H in $){let j=$[H];for(let vt in j)h(j[vt].object),delete j[vt];delete $[H]}delete Z[P],Object.keys(Z).length===0&&delete n[V]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function P_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Fi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==jn&&x!==_i&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:T}}function L_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new oi,o=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,b=S*4,y=g.clippingState||null;l.value=y,y=h(m,u,b,f);for(let M=0;M!==b;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=f+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=f;b!==v;++b,y+=4)a.copy(d[b]).applyMatrix4(S,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var wo=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:hs});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=Fn),new Wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},mp=256,D_=3,N_=20,Bp=256,zp=16,U_=3,F_=new U,O_=new Gt,Yc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new te(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=F_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(O_));let p=new Wr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mp,Cu(t))}_fromTexture(t,e){t.mapping===er||t.mapping===Zr?this._setSize(t.image.length===0?mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gp(t,!1,!1),n=Math.log2(t)-D_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===er||t.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B_(),this._integrationMaterial=z_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-U_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function gp(i,t,e){return new wo(i,{minFilter:us,generateMipmaps:t,type:Ui,colorSpace:Ua,depthBuffer:e})}function To(i,t,e){return new Ce({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:zn,blending:hs,depthTest:!1,depthWrite:!1})}function B_(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function z_(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function k_(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N_}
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
	`)}function xp(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===sc||f===rc)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new wo(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===sc||f===rc,v=f===er||f===Zr;if(m||v){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Yc(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return m&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Yc(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===sc?u.mapping=er:f===rc&&(u.mapping=Zr),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ra("WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function d(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let S=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?Ha:Va,y=new b(Math.ceil(S/3)*6,1),M=y.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,D=0;w<S;w+=3){let R=x[w+0],L=x[w+1],V=x[w+2];M[D++]=R,M[D++]=L,M[D++]=L,M[D++]=V,M[D++]=V,M[D++]=R}}else{g=p.version;for(let x=0,w=0;x<S;x+=3){let D=x+0,R=x+1,L=x+2;M[w++]=D,M[w++]=R,M[w++]=R,M[w++]=L,M[w++]=L,M[w++]=D}}y.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,y)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function W_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:de("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q_(i,t,e){let n=new WeakMap,s=new ze;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*M*4*d),x=new za(T,y,M,d);x.type=_i,x.needsUpdate=!0;let w=b*4;for(let R=0;R<d;R++){let L=p[R],V=g[R],Z=S[R],P=y*M*4*R;for(let $=0;$<L.count;$++){let H=$*w;f===!0&&(s.fromBufferAttribute(L,$),T[P+H+0]=s.x,T[P+H+1]=s.y,T[P+H+2]=s.z,T[P+H+3]=0),m===!0&&(s.fromBufferAttribute(V,$),T[P+H+4]=s.x,T[P+H+5]=s.y,T[P+H+6]=s.z,T[P+H+7]=0),v===!0&&(s.fromBufferAttribute(Z,$),T[P+H+8]=s.x,T[P+H+9]=s.y,T[P+H+10]=s.z,T[P+H+11]=Z.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Ht(y,M)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Y_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Z_={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function K_(i,t,e,n,s,r){let a=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dn;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,d),f=new co(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,S=null,b=[],y=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),l!==null&&l.setSize(M,T);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(M,T)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let T=a.width,x=a.height;b.length>0&&o===null&&(o=new Kn(T,x,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(T,x,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(D=>D.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new cs(T,x),r===!0&&(c.format=fs,c.type=nr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let D=0;D<b.length;D++){let R=b[D];R.setSize&&R.setSize(T,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,T){if(p||M.toneMapping===Xi&&b.length===0)return!1;if(S=T,T!==null){let x=T.width,w=T.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(M,T){M.toneMapping=g,p=!0;let x=a,w=o;for(let D=0;D<b.length;D++){let R=b[D];R.enabled!==!1&&(R.render(M,w,x,T),R.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,d.defines={},Ie.getTransfer(m)===We&&(d.defines.SRGB_TRANSFER="");let D=Z_[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(S),M.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var kp=new On,Gp=new cs(1,1),Vp=new qa(1),Hp=new za,Wp=new Dl,Xp=new Xa,_p=[],yp=[],Mp=new Float32Array(16),Sp=new Float32Array(9),bp=new Float32Array(4);function jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kc(i,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),Rn(e,n)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;Sp.set(n),i.uniformMatrix3fv(this.addr,!1,Sp),Rn(e,n)}}function ny(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),Rn(e,n)}}function iy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function $c(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(Gp):r=kp,e.setTexture2D(t||r,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wp,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(Vp):r=Xp,e.setTextureCube(t||r,s)}function py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hp,s)}function my(i){switch(i){case 5126:return $_;case 35664:return J_;case 35665:return j_;case 35666:return Q_;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(i,t){i.uniform1fv(this.addr,t)}function xy(i,t){let e=jr(t,this.size,2);i.uniform2fv(this.addr,e)}function vy(i,t){let e=jr(t,this.size,3);i.uniform3fv(this.addr,e)}function _y(i,t){let e=jr(t,this.size,4);i.uniform4fv(this.addr,e)}function yy(i,t){let e=jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function My(i,t){let e=jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sy(i,t){let e=jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function by(i,t){i.uniform1iv(this.addr,t)}function wy(i,t){i.uniform2iv(this.addr,t)}function Ty(i,t){i.uniform3iv(this.addr,t)}function Ay(i,t){i.uniform4iv(this.addr,t)}function Ey(i,t){i.uniform1uiv(this.addr,t)}function Cy(i,t){i.uniform2uiv(this.addr,t)}function Ry(i,t){i.uniform3uiv(this.addr,t)}function Py(i,t){i.uniform4uiv(this.addr,t)}function Iy(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$c(Gp):a=kp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ly(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wp,r[a])}function Dy(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$c(Vp):a=Xp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ny(i,t,e){let n=this.cache,s=t.length,r=Kc(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hp,r[a])}function Uy(i){switch(i){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return _y;case 35674:return yy;case 35675:return My;case 35676:return Sy;case 5124:case 35670:return by;case 35667:case 35671:return wy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Cy;case 36295:return Ry;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}var Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=my(e.type)}},Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function wp(i,t){i.seq.push(t),i.map[t.id]=t}function Fy(i,t,e){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wp(e,c===void 0?new Hu(o,i,t):new Wu(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Xu(o),wp(e,d)),e=d}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Oy=37297,By=0;function zy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ap=new ve;function ky(i){Ie._getMatrix(Ap,Ie.workingColorSpace,i);let t=`mat3( ${Ap.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ep(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zy(i.getShaderSource(t),o)}else return r}function Gy(i,t){let e=ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vy={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[po]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function Hy(i,t){let e=Vy[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new U;function Wy(){Ie.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function qy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bo(i){return i!==""}function Cp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(i){return i.replace(Zy,Ky)}function Ky(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qu(e)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(i){return i.replace($y,Jy)}function Jy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jy={[fo]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Qy(i){return jy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[Zr]:"ENVMAP_MODE_REFRACTION"};function eM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nM={[ic]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};function iM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nM[i.combine]||"ENVMAP_BLENDING_NONE"}function sM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eM(e),d=iM(e),u=Xy(e),f=qy(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(bo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(v=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?be.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Gy("linearToOutputTexel",e.outputColorSpace),Wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),a=qu(a),a=Cp(a,e),a=Rp(a,e),o=qu(o),o=Cp(o,e),o=Rp(o,e),a=Pp(a),o=Pp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+v+a,b=g+p+o,y=Tp(s,s.VERTEX_SHADER,S),M=Tp(s,s.FRAGMENT_SHADER,b);s.attachShader(m,y),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(y)||"",Z=s.getShaderInfoLog(M)||"",P=L.trim(),$=V.trim(),H=Z.trim(),j=!0,vt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,M);else{let st=Ep(s,y,"vertex"),dt=Ep(s,M,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+st+`
`+dt)}else P!==""?ue("WebGLProgram: Program Info Log:",P):($===""||H==="")&&(vt=!1);vt&&(R.diagnostics={runnable:j,programLog:P,vertexShader:{log:$,prefix:v},fragmentShader:{log:H,prefix:p}})}s.deleteShader(y),s.deleteShader(M),x=new Jr(s,m),w=Yy(s,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Oy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=By++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=M,this}var rM=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zu(t),e.set(t,n)),n}},Zu=class{constructor(t){this.id=rM++,this.code=t,this.usedTimes=0}};function aM(i){return i===Us||i===yo||i===Mo}function oM(i,t,e,n,s,r){let a=new Ur,o=new Yu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,D,R,L,V){let Z=R.fog,P=L.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=t.get(x.envMap||$,H),vt=u[x.type],st=n.precision;x.precision!==null&&(st=n.getMaxPrecision(x.precision),st!==x.precision&&ue("WebGLProgram.getParameters:",x.precision,"not supported, using",st,"instead."));let dt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,F=dt!==void 0?dt.length:0,bt=0;P.morphAttributes.position!==void 0&&(bt=1),P.morphAttributes.normal!==void 0&&(bt=2),P.morphAttributes.color!==void 0&&(bt=3);let wt,it,pt,gt;if(vt){let J=Yi[vt];wt=J.vertexShader,it=J.fragmentShader}else{wt=x.vertexShader,it=x.fragmentShader;let J=o.getVertexShaderStage(x),tt=o.getFragmentShaderStage(x);o.update(x,J,tt),pt=J.id,gt=tt.id}let Ot=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,kt=L.isBatchedMesh===!0,Rt=!!x.map,Xt=!!x.matcap,Kt=!!j,zt=Kt&&j.isPMREMTexture===!0,ie=!!x.aoMap,fe=!!x.lightMap,ge=!!x.bumpMap&&x.wireframe===!1,ce=!!x.normalMap,_e=!!x.displacementMap,ne=!!x.emissiveMap,Pe=!!x.metalnessMap,Re=!!x.roughnessMap,Ae=x.anisotropy>0,q=x.clearcoat>0,xe=x.diffuseRoughness>0,ye=x.dispersion>0,Bt=x.retroreflectivity>0,et=x.iridescence>0,k=x.sheen>0,K=x.transmission>0,xt=Ae&&!!x.anisotropyMap,E=q&&!!x.clearcoatMap,_=q&&!!x.clearcoatNormalMap,z=q&&!!x.clearcoatRoughnessMap,B=xe&&!!x.diffuseRoughnessMap,W=et&&!!x.iridescenceMap,yt=et&&!!x.iridescenceThicknessMap,At=k&&!!x.sheenColorMap,nt=k&&!!x.sheenRoughnessMap,Q=!!x.specularMap,_t=!!x.specularColorMap,I=!!x.specularIntensityMap,X=K&&!!x.transmissionMap,ct=K&&!!x.thicknessMap,Lt=!!x.gradientMap,Et=!!x.alphaMap,It=x.alphaTest>0,Dt=!!x.alphaHash,oe=!!x.extensions,lt=Xi;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Mt=zt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,O={shaderID:vt,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:it,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:st,batching:kt,batchingColor:kt&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Rt,matcap:Xt,envMap:Kt,envMapMode:Kt&&j.mapping,envMapPMREM:zt,envMapMaxLod:zt?Mt.length-1:null,envMapSize:zt?Mt[0].width:null,aoMap:ie,lightMap:fe,bumpMap:ge,normalMap:ce,displacementMap:_e,emissiveMap:ne,normalMapObjectSpace:ce&&x.normalMapType===Kd,normalMapTangentSpace:ce&&x.normalMapType===$r,packedNormalMap:ce&&x.normalMapType===$r&&aM(x.normalMap.format),metalnessMap:Pe,roughnessMap:Re,anisotropy:Ae,anisotropyMap:xt,clearcoat:q,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:xe,diffuseRoughnessMap:B,dispersion:ye,retroreflection:Bt,iridescence:et,iridescenceMap:W,iridescenceThicknessMap:yt,sheen:k,sheenColorMap:At,sheenRoughnessMap:nt,specularMap:Q,specularColorMap:_t,specularIntensityMap:I,transmission:K,transmissionMap:X,thicknessMap:ct,gradientMap:Lt,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:Et,alphaTest:It,alphaHash:Dt,combine:x.combine,mapUv:Rt&&f(x.map.channel),aoMapUv:ie&&f(x.aoMap.channel),lightMapUv:fe&&f(x.lightMap.channel),bumpMapUv:ge&&f(x.bumpMap.channel),normalMapUv:ce&&f(x.normalMap.channel),displacementMapUv:_e&&f(x.displacementMap.channel),emissiveMapUv:ne&&f(x.emissiveMap.channel),metalnessMapUv:Pe&&f(x.metalnessMap.channel),roughnessMapUv:Re&&f(x.roughnessMap.channel),anisotropyMapUv:xt&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:_t&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:X&&f(x.transmissionMap.channel),thicknessMapUv:ct&&f(x.thicknessMap.channel),alphaMapUv:Et&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ce||Ae),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Rt||Et),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:G,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Rt&&x.map.isVideoTexture===!0&&Ie.getTransfer(x.map.colorSpace)===We,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(x.emissiveMap.colorSpace)===We,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ze,flipSided:x.side===zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return O.vertexUv1s=l.has(1),O.vertexUv2s=l.has(2),O.vertexUv3s=l.has(3),l.clear(),O}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(w,x),g(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let w=u[x.type],D;if(w){let R=Yi[w];D=fp.clone(R.uniforms)}else D=x.uniforms;return D}function b(x,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new sM(i,w,x,s),c.push(D),h.set(w,D)),D}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:S,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:T}}function lM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,p,g){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=m,S.materialVariant=a(u),S.groupOrder=v,S.renderOrder=u.renderOrder,S.z=p,S.group=g),t++,S}function l(u,f,m,v,p,g,S){S.reversedDepth===!0&&(p=-p);let b=o(u,f,m,v,p,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,f,m,v,p,g){let S=o(u,f,m,v,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||cM),n.length>1&&n.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function hM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Dp,i.set(n,[a])):s>=r.length?(a=new Dp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function uM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function fM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dM=0;function pM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mM(i){let t=new uM,e=fM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new me,a=new me;function o(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,S=0,b=0,y=0,M=0,T=0,x=0,w=0,D=0,R=0;c.sort(pM);for(let V=0,Z=c.length;V<Z;V++){let P=c[V],$=P.color,H=P.intensity,j=P.distance,vt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Us?vt=P.shadow.map.texture:vt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=$.r*H,d+=$.g*H,u+=$.b*H;else if(P.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(P.sh.coefficients[st],H);R++}else if(P.isSunLight){let st=t.get(P);if(st.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let dt=P.shadow,F=e.get(P);F.shadowIntensity=dt.intensity,F.shadowBias=dt.bias,F.shadowNormalBias=dt.normalBias,F.shadowRadius=dt.radius,F.shadowMapSize.copy(dt.mapSize).multiply(dt.getFrameExtents()),n.sunShadow[m]=F,n.sunShadowMap[m]=vt;let bt=dt.getViewportCount();for(let wt=0;wt<bt;wt++)n.sunShadowMatrix[v+wt]=dt.getMatrix(wt),n.sunShadowCascade[v+wt]=dt._cascadeData[wt];v+=bt,m++}n.sun[f]=st,f++}else if(P.isDirectionalLight){let st=t.get(P);if(st.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let dt=P.shadow,F=e.get(P);F.shadowIntensity=dt.intensity,F.shadowBias=dt.bias,F.shadowNormalBias=dt.normalBias,F.shadowRadius=dt.radius,F.shadowMapSize=dt.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=vt,n.directionalShadowMatrix[p]=P.shadow.matrix,M++}n.directional[p]=st,p++}else if(P.isSpotLight){let st=t.get(P);st.position.setFromMatrixPosition(P.matrixWorld),st.color.copy($).multiplyScalar(H),st.distance=j,st.coneCos=Math.cos(P.angle),st.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),st.decay=P.decay,n.spot[S]=st;let dt=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,dt.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[S]=dt.matrix,P.castShadow){let F=e.get(P);F.shadowIntensity=dt.intensity,F.shadowBias=dt.bias,F.shadowNormalBias=dt.normalBias,F.shadowRadius=dt.radius,F.shadowMapSize=dt.mapSize,n.spotShadow[S]=F,n.spotShadowMap[S]=vt,x++}S++}else if(P.isRectAreaLight){let st=t.get(P);st.color.copy($).multiplyScalar(H),st.halfWidth.set(P.width*.5,0,0),st.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=st,b++}else if(P.isPointLight){let st=t.get(P);if(st.color.copy(P.color).multiplyScalar(P.intensity),st.distance=P.distance,st.decay=P.decay,P.castShadow){let dt=P.shadow,F=e.get(P);F.shadowIntensity=dt.intensity,F.shadowBias=dt.bias,F.shadowNormalBias=dt.normalBias,F.shadowRadius=dt.radius,F.shadowMapSize=dt.mapSize,F.shadowCameraNear=dt.camera.near,F.shadowCameraFar=dt.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=vt,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=st,g++}else if(P.isHemisphereLight){let st=t.get(P);st.skyColor.copy(P.color).multiplyScalar(H),st.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[y]=st,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==S||L.rectAreaLength!==b||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==M||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=R,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=S,L.rectAreaLength=b,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=M,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=R,n.version=dM++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let y=c[S];if(y.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(y.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Np(i){let t=new mM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Np(i),t.set(s,[o])):r>=a.length?(o=new Np(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`,_M=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],yM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Up=new me,So=new U,Vu=new U;function MM(i,t,e){let n=new Wi,s=new Ht,r=new Ht,a=new ze,o=new Hl,l=new Wl,c={},h=e.maxTextureSize,d={[Bn]:zn,[zn]:Bn,[Ze]:Ze},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:xM,fragmentShader:vM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let g=this.type;this.render=function(T,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Ad&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(hs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Z=g!==this.type;Z&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach($=>$.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,$=T.length;P<$;P++){let H=T[P],j=H.shadow;if(j===void 0){ue("WebGLShadowMap:",H,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let vt=j.getFrameExtents();s.multiply(vt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,j.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=st,j.map===null||Z===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===qr){if(H.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Kn(s.x,s.y,{format:Us,type:Ui,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),j.map.texture.name=H.name+".shadowMap",j.map.depthTexture=new cs(s.x,s.y,_i),j.map.depthTexture.name=H.name+".shadowMapDepth",j.map.depthTexture.format=os,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Un,j.map.depthTexture.magFilter=Un}else H.isPointLight?(j.map=new wo(s.x),j.map.depthTexture=new qa(s.x,Ni)):(j.map=new Kn(s.x,s.y),j.map.depthTexture=new cs(s.x,s.y,Ni)),j.map.depthTexture.name=H.name+".shadowMap",j.map.depthTexture.format=os,this.type===fo?(j.map.depthTexture.compareFunction=st?bu:Su,j.map.depthTexture.minFilter=Fn,j.map.depthTexture.magFilter=Fn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Un,j.map.depthTexture.magFilter=Un);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let dt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();H.isPointLight!==!0&&j.updateMatrices(H,w);let F=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:w.layers;for(let bt=0;bt<dt;bt++){let wt=j.getCamera(bt);if(H.isPointLight){let it=j.camera,pt=j.matrix,gt=H.distance||it.far;gt!==it.far&&(it.far=gt,it.updateProjectionMatrix()),So.setFromMatrixPosition(H.matrixWorld),it.position.copy(So),Vu.copy(it.position),Vu.add(_M[bt]),it.up.copy(yM[bt]),it.lookAt(Vu),it.updateMatrixWorld(),pt.makeTranslation(-So.x,-So.y,-So.z),Up.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Up,it.coordinateSystem,it.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(j.map),i.clear());let it=j.getViewport(bt);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),V.viewport(a)}n=j.getFrustum(bt),y(x,w,wt,H,F,this.type)}j.isPointLightShadow!==!0&&this.type===qr&&S(j,w),j.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(D,R,L)};function S(T,x){let w=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Kn(s.x,s.y,{format:Us,type:Ui}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,w,f,v,null)}function b(T,x,w,D){let R=null,L=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=R.uuid,Z=x.uuid,P=c[V];P===void 0&&(P={},c[V]=P);let $=P[Z];$===void 0&&($=R.clone(),P[Z]=$,x.addEventListener("dispose",M)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,D===qr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=w}return R}function y(T,x,w,D,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===qr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let P=t.update(T),$=T.material;if(Array.isArray($)){let H=P.groups;for(let j=0,vt=H.length;j<vt;j++){let st=H[j],dt=$[st.materialIndex];if(dt&&dt.visible){let F=b(T,dt,D,L);T.onBeforeShadow(i,T,x,w,P,F,st),i.renderBufferDirect(w,null,P,F,T,st),T.onAfterShadow(i,T,x,w,P,F,st)}}}else if($.visible){let H=b(T,$,D,L);T.onBeforeShadow(i,T,x,w,P,H,null),i.renderBufferDirect(w,null,P,H,T,null),T.onAfterShadow(i,T,x,w,P,H,null)}}let Z=T.children;for(let P=0,$=Z.length;P<$;P++)y(Z[P],x,w,D,R,L)}function M(T){T.target.removeEventListener("dispose",M);for(let w in c){let D=c[w],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function SM(i,t){function e(){let I=!1,X=new ze,ct=null,Lt=new ze(0,0,0,0);return{setMask:function(Et){ct!==Et&&!I&&(i.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){I=Et},setClear:function(Et,It,Dt,oe,lt){lt===!0&&(Et*=oe,It*=oe,Dt*=oe),X.set(Et,It,Dt,oe),Lt.equals(X)===!1&&(i.clearColor(Et,It,Dt,oe),Lt.copy(X))},reset:function(){I=!1,ct=null,Lt.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,ct=null,Lt=null,Et=null;return{setReversed:function(It){if(X!==It){let Dt=t.get("EXT_clip_control");It?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),X=It;let oe=Et;Et=null,this.setClear(oe)}},getReversed:function(){return X},setTest:function(It){It?G(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(It){ct!==It&&!I&&(i.depthMask(It),ct=It)},setFunc:function(It){if(X&&(It=rp[It]),Lt!==It){switch(It){case Sl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=It}},setLocked:function(It){I=It},setClear:function(It){Et!==It&&(Et=It,X&&(It=1-It),i.clearDepth(It))},reset:function(){I=!1,ct=null,Lt=null,Et=null,X=!1}}}function s(){let I=!1,X=null,ct=null,Lt=null,Et=null,It=null,Dt=null,oe=null,lt=null;return{setTest:function(Mt){I||(Mt?G(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Mt){X!==Mt&&!I&&(i.stencilMask(Mt),X=Mt)},setFunc:function(Mt,O,J){(ct!==Mt||Lt!==O||Et!==J)&&(i.stencilFunc(Mt,O,J),ct=Mt,Lt=O,Et=J)},setOp:function(Mt,O,J){(It!==Mt||Dt!==O||oe!==J)&&(i.stencilOp(Mt,O,J),It=Mt,Dt=O,oe=J)},setLocked:function(Mt){I=Mt},setClear:function(Mt){lt!==Mt&&(i.clearStencil(Mt),lt=Mt)},reset:function(){I=!1,X=null,ct=null,Lt=null,Et=null,It=null,Dt=null,oe=null,lt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],v=null,p=!1,g=null,S=null,b=null,y=null,M=null,T=null,x=null,w=new Gt(0,0,0),D=0,R=!1,L=null,V=null,Z=null,P=null,$=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,vt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(st)[1]),j=vt>=1):st.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),j=vt>=2);let dt=null,F={},bt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),it=new ze().fromArray(bt),pt=new ze().fromArray(wt);function gt(I,X,ct,Lt){let Et=new Uint8Array(4),It=i.createTexture();i.bindTexture(I,It),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<ct;Dt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(X+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return It}let Ot={};Ot[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(i.DEPTH_TEST),a.setFunc(Pr),ge(!1),ce(su),G(i.CULL_FACE),ie(hs);function G(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ct(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function kt(I,X){return u[I]!==X?(i.bindFramebuffer(I,X),u[I]=X,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=X),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Rt(I,X){let ct=m,Lt=!1;if(I){ct=f.get(X),ct===void 0&&(ct=[],f.set(X,ct));let Et=I.textures;if(ct.length!==Et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Dt=Et.length;It<Dt;It++)ct[It]=i.COLOR_ATTACHMENT0+It;ct.length=Et.length,Lt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(ct)}function Xt(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let Kt={[tr]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};Kt[Pd]=i.MIN,Kt[Id]=i.MAX;let zt={[Ld]:i.ZERO,[Dd]:i.ONE,[Nd]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Bd]:i.DST_COLOR,[Fd]:i.DST_ALPHA,[Ud]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Od]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(I,X,ct,Lt,Et,It,Dt,oe,lt,Mt){if(I===hs){p===!0&&(Ct(i.BLEND),p=!1);return}if(p===!1&&(G(i.BLEND),p=!0),I!==Ed){if(I!==g||Mt!==R){if((S!==tr||M!==tr)&&(i.blendEquation(i.FUNC_ADD),S=tr,M=tr),Mt)switch(I){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ge:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",I);break}else switch(I){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ge:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",I);break}b=null,y=null,T=null,x=null,w.set(0,0,0),D=0,g=I,R=Mt}return}Et=Et||X,It=It||ct,Dt=Dt||Lt,(X!==S||Et!==M)&&(i.blendEquationSeparate(Kt[X],Kt[Et]),S=X,M=Et),(ct!==b||Lt!==y||It!==T||Dt!==x)&&(i.blendFuncSeparate(zt[ct],zt[Lt],zt[It],zt[Dt]),b=ct,y=Lt,T=It,x=Dt),(oe.equals(w)===!1||lt!==D)&&(i.blendColor(oe.r,oe.g,oe.b,lt),w.copy(oe),D=lt),g=I,R=!1}function fe(I,X){I.side===Ze?Ct(i.CULL_FACE):G(i.CULL_FACE);let ct=I.side===zn;X&&(ct=!ct),ge(ct),I.blending===Yr&&I.transparent===!1?ie(hs):ie(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Lt=I.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ne(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function ce(I){I!==wd?(G(i.CULL_FACE),I!==V&&(I===su?i.cullFace(i.BACK):I===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),V=I}function _e(I){I!==Z&&(j&&i.lineWidth(I),Z=I)}function ne(I,X,ct){I?(G(i.POLYGON_OFFSET_FILL),(P!==X||$!==ct)&&(P=X,$=ct,a.getReversed()&&(X=-X,ct=-ct),i.polygonOffset(X,ct))):Ct(i.POLYGON_OFFSET_FILL)}function Pe(I){I?G(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function Re(I){I===void 0&&(I=i.TEXTURE0+H-1),dt!==I&&(i.activeTexture(I),dt=I)}function Ae(I,X,ct){ct===void 0&&(dt===null?ct=i.TEXTURE0+H-1:ct=dt);let Lt=F[ct];Lt===void 0&&(Lt={type:void 0,texture:void 0},F[ct]=Lt),(Lt.type!==I||Lt.texture!==X)&&(dt!==ct&&(i.activeTexture(ct),dt=ct),i.bindTexture(I,X||Ot[I]),Lt.type=I,Lt.texture=X)}function q(){let I=F[dt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function Bt(){try{i.texSubImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function et(){try{i.texSubImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function xt(){try{i.texStorage2D(...arguments)}catch(I){de("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){de("WebGLState:",I)}}function _(){try{i.texImage2D(...arguments)}catch(I){de("WebGLState:",I)}}function z(){try{i.texImage3D(...arguments)}catch(I){de("WebGLState:",I)}}function B(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function W(I,X){d[I]!==X&&(i.pixelStorei(I,X),d[I]=X)}function yt(I){it.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),it.copy(I))}function At(I){pt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pt.copy(I))}function nt(I,X){let ct=c.get(X);ct===void 0&&(ct=new WeakMap,c.set(X,ct));let Lt=ct.get(I);Lt===void 0&&(Lt=i.getUniformBlockIndex(X,I.name),i.uniformBlockBinding(X,Lt,Lt),ct.set(I,Lt))}function Q(I,X,ct){let Et=c.get(X).get(I);l[Et]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ct),l[Et]=ct)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},dt=null,F={},u={},l={},f=new WeakMap,m=[],v=null,p=!1,g=null,S=null,b=null,y=null,M=null,T=null,x=null,w=new Gt(0,0,0),D=0,R=!1,L=null,V=null,Z=null,P=null,$=null,it.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:G,disable:Ct,bindFramebuffer:kt,drawBuffers:Rt,useProgram:Xt,setBlending:ie,setMaterial:fe,setFlipSided:ge,setCullFace:ce,setLineWidth:_e,setPolygonOffset:ne,setScissorTest:Pe,activeTexture:Re,bindTexture:Ae,unbindTexture:q,compressedTexImage2D:xe,compressedTexImage3D:ye,texImage2D:_,texImage3D:z,pixelStorei:W,getParameter:B,updateUBOMapping:nt,uniformBlockBinding:Q,texStorage2D:xt,texStorage3D:E,texSubImage2D:Bt,texSubImage3D:et,compressedTexSubImage2D:k,compressedTexSubImage3D:K,scissor:yt,viewport:At,reset:_t}}function bM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return p?new OffscreenCanvas(E,_):Oa("canvas")}function S(E,_,z){let B=1,W=xt(E);if((W.width>z||W.height>z)&&(B=z/Math.max(W.width,W.height)),B<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let yt=Math.floor(B*W.width),At=Math.floor(B*W.height);u===void 0&&(u=g(yt,At));let nt=_?g(yt,At):u;return nt.width=yt,nt.height=At,nt.getContext("2d").drawImage(E,0,0,yt,At),ue("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+yt+"x"+At+")."),nt}else return"data"in E&&ue("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),E;return E}function b(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,_,z,B,W,yt=!1){if(E!==null){if(i[E]!==void 0)return i[E];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let At;B&&(At=t.get("EXT_texture_norm16"),At||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=_;if(_===i.RED&&(z===i.FLOAT&&(nt=i.R32F),z===i.HALF_FLOAT&&(nt=i.R16F),z===i.UNSIGNED_BYTE&&(nt=i.R8),z===i.UNSIGNED_SHORT&&At&&(nt=At.R16_EXT),z===i.SHORT&&At&&(nt=At.R16_SNORM_EXT)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.R8UI),z===i.UNSIGNED_SHORT&&(nt=i.R16UI),z===i.UNSIGNED_INT&&(nt=i.R32UI),z===i.BYTE&&(nt=i.R8I),z===i.SHORT&&(nt=i.R16I),z===i.INT&&(nt=i.R32I)),_===i.RG&&(z===i.FLOAT&&(nt=i.RG32F),z===i.HALF_FLOAT&&(nt=i.RG16F),z===i.UNSIGNED_BYTE&&(nt=i.RG8),z===i.UNSIGNED_SHORT&&At&&(nt=At.RG16_EXT),z===i.SHORT&&At&&(nt=At.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),z===i.UNSIGNED_INT&&(nt=i.RG32UI),z===i.BYTE&&(nt=i.RG8I),z===i.SHORT&&(nt=i.RG16I),z===i.INT&&(nt=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),z===i.UNSIGNED_INT&&(nt=i.RGB32UI),z===i.BYTE&&(nt=i.RGB8I),z===i.SHORT&&(nt=i.RGB16I),z===i.INT&&(nt=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),z===i.BYTE&&(nt=i.RGBA8I),z===i.SHORT&&(nt=i.RGBA16I),z===i.INT&&(nt=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_SHORT&&At&&(nt=At.RGB16_EXT),z===i.SHORT&&At&&(nt=At.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),_===i.RGBA){let Q=yt?Fa:Ie.getTransfer(W);z===i.FLOAT&&(nt=i.RGBA32F),z===i.HALF_FLOAT&&(nt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(nt=Q===We?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&At&&(nt=At.RGBA16_EXT),z===i.SHORT&&At&&(nt=At.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(E,_){let z;return E?_===null||_===Ni||_===nr?z=i.DEPTH24_STENCIL8:_===_i?z=i.DEPTH32F_STENCIL8:_===Kr&&(z=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ni||_===nr?z=i.DEPTH_COMPONENT24:_===_i?z=i.DEPTH_COMPONENT32F:_===Kr&&(z=i.DEPTH_COMPONENT16),z}function w(E,_){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==Un&&E.minFilter!==Fn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function D(E){let _=new WeakRef(E);n.get(E).__ref=_,m.add(_),v.register(E,_,_)}function R(E){let _=n.get(E).__ref;_!==void 0&&(m.delete(_),v.unregister(_))}function L(E){Z(E.target)}function V(E){P(E.target)}function Z(E){E.removeEventListener("dispose",L),R(E),H(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function P(E){E.removeEventListener("dispose",V),R(E),vt(E)}function $(){for(let E of m){let _=E.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):Z(_))}m.clear(),d.clear()}function H(E){let _=n.get(E);if(_.__webglInit===void 0)return;let z=E.source,B=f.get(z);if(B){let W=B[_.__cacheKey];W.usedTimes--,W.usedTimes===0&&j(E),Object.keys(B).length===0&&f.delete(z)}n.remove(E)}function j(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let z=E.source,B=f.get(z);delete B[_.__cacheKey],a.memory.textures--}function vt(E){let _=n.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&Z(z),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let yt=0;yt<_.__webglFramebuffer[W].length;yt++)i.deleteFramebuffer(_.__webglFramebuffer[W][yt]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=E.textures;for(let W=0,yt=B.length;W<yt;W++){let At=n.get(B[W]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(B[W])}n.remove(E)}let st=0;function dt(){st=0}function F(){return st}function bt(E){st=E}function wt(){let E=st;return E>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,E}function it(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function pt(E,_){let z=n.get(E);if(E.isVideoTexture&&k(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let B=E.image;if(B===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(z,E,_);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function gt(E,_){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){fe(z,E,_);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function Ot(E,_){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){fe(z,E,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function G(E,_){let z=n.get(E);if(E.version>0&&z.__version!==E.version){ge(z,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let Ct={[pi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},kt={[Un]:i.NEAREST,[Yd]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},Rt={[Jd]:i.NEVER,[wu]:i.ALWAYS,[jd]:i.LESS,[Su]:i.LEQUAL,[Qd]:i.EQUAL,[bu]:i.GEQUAL,[tp]:i.GREATER,[ep]:i.NOTEQUAL};function Xt(E,_){if(_.type===_i&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Fn||_.magFilter===ac||_.magFilter===mo||_.magFilter===us||_.minFilter===Fn||_.minFilter===ac||_.minFilter===mo||_.minFilter===us)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ct[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ct[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ct[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,kt[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,kt[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Un||_.minFilter!==mo&&_.minFilter!==us||_.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Kt(E,_){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",L),D(_));let B=_.source,W=f.get(B);W===void 0&&(W={},f.set(B,W));let yt=it(_);if(yt!==E.__cacheKey){W[yt]===void 0&&(W[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),W[yt].usedTimes++;let At=W[E.__cacheKey];At!==void 0&&(W[E.__cacheKey].usedTimes--,At.usedTimes===0&&j(_)),E.__cacheKey=yt,E.__webglTexture=W[yt].texture}return z}function zt(E,_,z){return Math.floor(Math.floor(E/z)/_)}function ie(E,_,z,B){let yt=E.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,B,_.data);else{yt.sort((I,X)=>I.start-X.start);let At=0;for(let I=1;I<yt.length;I++){let X=yt[At],ct=yt[I],Lt=X.start+X.count,Et=zt(ct.start,_.width,4),It=zt(X.start,_.width,4);ct.start<=Lt+1&&Et===It&&zt(ct.start+ct.count-1,_.width,4)===Et?X.count=Math.max(X.count,ct.start+ct.count-X.start):(++At,yt[At]=ct)}yt.length=At+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let I=0,X=yt.length;I<X;I++){let ct=yt[I],Lt=Math.floor(ct.start/4),Et=Math.ceil(ct.count/4),It=Lt%_.width,Dt=Math.floor(Lt/_.width),oe=Et,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,It,Dt,oe,lt,z,B,_.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function fe(E,_,z){let B=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(B=i.TEXTURE_3D);let W=Kt(E,_),yt=_.source;e.bindTexture(B,E.__webglTexture,i.TEXTURE0+z);let At=n.get(yt);if(yt.version!==At.__version||W===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let lt=Ie.getPrimaries(Ie.workingColorSpace),Mt=_.colorSpace===ds?null:Ie.getPrimaries(_.colorSpace),O=_.colorSpace===ds||lt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Q=S(_.image,!1,s.maxTextureSize);Q=K(_,Q);let _t=r.convert(_.format,_.colorSpace),I=r.convert(_.type),X=T(_.internalFormat,_t,I,_.normalized,_.colorSpace,_.isVideoTexture);Xt(B,_);let ct,Lt=_.mipmaps,Et=_.isVideoTexture!==!0,It=At.__version===void 0||W===!0,Dt=yt.dataReady,oe=w(_,Q);if(_.isDepthTexture)X=x(_.format===fs,_.type),It&&(Et?e.texStorage2D(i.TEXTURE_2D,1,X,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,X,Q.width,Q.height,0,_t,I,null));else if(_.isDataTexture)if(Lt.length>0){Et&&It&&e.texStorage2D(i.TEXTURE_2D,oe,X,Lt[0].width,Lt[0].height);for(let lt=0,Mt=Lt.length;lt<Mt;lt++)ct=Lt[lt],Et?Dt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ct.width,ct.height,_t,I,ct.data):e.texImage2D(i.TEXTURE_2D,lt,X,ct.width,ct.height,0,_t,I,ct.data);_.generateMipmaps=!1}else Et?(It&&e.texStorage2D(i.TEXTURE_2D,oe,X,Q.width,Q.height),Dt&&ie(_,Q,_t,I)):e.texImage2D(i.TEXTURE_2D,0,X,Q.width,Q.height,0,_t,I,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Et&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,X,Lt[0].width,Lt[0].height,Q.depth);for(let lt=0,Mt=Lt.length;lt<Mt;lt++)if(ct=Lt[lt],_.format!==Fi)if(_t!==null)if(Et){if(Dt)if(_.layerUpdates.size>0){let O=Uu(ct.width,ct.height,_.format,_.type);for(let J of _.layerUpdates){let tt=ct.data.subarray(J*O/ct.data.BYTES_PER_ELEMENT,(J+1)*O/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,J,ct.width,ct.height,1,_t,tt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,ct.width,ct.height,Q.depth,_t,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,X,ct.width,ct.height,Q.depth,0,ct.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,ct.width,ct.height,Q.depth,_t,I,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,X,ct.width,ct.height,Q.depth,0,_t,I,ct.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Et&&It&&e.texStorage2D(i.TEXTURE_2D,oe,X,Lt[0].width,Lt[0].height);for(let lt=0,Mt=Lt.length;lt<Mt;lt++)ct=Lt[lt],_.format!==Fi?_t!==null?Et?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,ct.width,ct.height,_t,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,X,ct.width,ct.height,0,ct.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Dt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ct.width,ct.height,_t,I,ct.data):e.texImage2D(i.TEXTURE_2D,lt,X,ct.width,ct.height,0,_t,I,ct.data)}else if(_.isDataArrayTexture)if(Et){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,X,Q.width,Q.height,Q.depth),Dt)if(_.layerUpdates.size>0){let lt=Uu(Q.width,Q.height,_.format,_.type);for(let Mt of _.layerUpdates){let O=Q.data.subarray(Mt*lt/Q.data.BYTES_PER_ELEMENT,(Mt+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,Q.width,Q.height,1,_t,I,O)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,I,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,Q.width,Q.height,Q.depth,0,_t,I,Q.data);else if(_.isData3DTexture)Et?(It&&e.texStorage3D(i.TEXTURE_3D,oe,X,Q.width,Q.height,Q.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,I,Q.data)):e.texImage3D(i.TEXTURE_3D,0,X,Q.width,Q.height,Q.depth,0,_t,I,Q.data);else if(_.isFramebufferTexture){if(It)if(Et)e.texStorage2D(i.TEXTURE_2D,oe,X,Q.width,Q.height);else{let lt=Q.width,Mt=Q.height;for(let O=0;O<oe;O++)e.texImage2D(i.TEXTURE_2D,O,X,lt,Mt,0,_t,I,null),lt>>=1,Mt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Q.parentNode!==lt){lt.appendChild(Q),d.add(_),lt.onpaint=Mt=>{let O=Mt.changedElements;for(let J of d)O.includes(J.image)&&(J.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let O=i.RGBA,J=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,O,J,tt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Et&&It){let lt=xt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,oe,X,lt.width,lt.height)}for(let lt=0,Mt=Lt.length;lt<Mt;lt++)ct=Lt[lt],Et?Dt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,_t,I,ct):e.texImage2D(i.TEXTURE_2D,lt,X,_t,I,ct);_.generateMipmaps=!1}else if(Et){if(It){let lt=xt(Q);e.texStorage2D(i.TEXTURE_2D,oe,X,lt.width,lt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,I,Q)}else e.texImage2D(i.TEXTURE_2D,0,X,_t,I,Q);b(_)&&_.mipmapsAutoUpdate===!0&&y(B),At.__version=yt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ge(E,_,z){if(_.image.length!==6)return;let B=Kt(E,_),W=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let yt=n.get(W);if(W.version!==yt.__version||B===!0){e.activeTexture(i.TEXTURE0+z);let At=Ie.getPrimaries(Ie.workingColorSpace),nt=_.colorSpace===ds?null:Ie.getPrimaries(_.colorSpace),Q=_.colorSpace===ds||At===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=_.isCompressedTexture||_.image[0].isCompressedTexture,I=_.image[0]&&_.image[0].isDataTexture,X=[];for(let J=0;J<6;J++)!_t&&!I?X[J]=S(_.image[J],!0,s.maxCubemapSize):X[J]=I?_.image[J].image:_.image[J],X[J]=K(_,X[J]);let ct=X[0],Lt=r.convert(_.format,_.colorSpace),Et=r.convert(_.type),It=T(_.internalFormat,Lt,Et,_.normalized,_.colorSpace),Dt=_.isVideoTexture!==!0,oe=yt.__version===void 0||B===!0,lt=W.dataReady,Mt=w(_,ct);Xt(i.TEXTURE_CUBE_MAP,_);let O;if(_.isDepthTexture){if(It=x(_.format===fs,_.type),oe)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,ct.width,ct.height);else for(let J=0;J<6;J++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,It,ct.width,ct.height,0,Lt,Et,null)}else if(_t){Dt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,It,ct.width,ct.height);for(let J=0;J<6;J++){O=X[J].mipmaps;for(let tt=0;tt<O.length;tt++){let Nt=O[tt];_.format!==Fi?Lt!==null?Dt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt,0,0,Nt.width,Nt.height,Lt,Nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt,It,Nt.width,Nt.height,0,Nt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt,0,0,Nt.width,Nt.height,Lt,Et,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt,It,Nt.width,Nt.height,0,Lt,Et,Nt.data)}}}else{if(O=_.mipmaps,Dt&&oe){O.length>0&&Mt++;let J=xt(X[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,It,J.width,J.height)}for(let J=0;J<6;J++)if(I){Dt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,X[J].width,X[J].height,Lt,Et,X[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,It,X[J].width,X[J].height,0,Lt,Et,X[J].data);for(let tt=0;tt<O.length;tt++){let Ut=O[tt].image[J].image;Dt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt+1,0,0,Ut.width,Ut.height,Lt,Et,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt+1,It,Ut.width,Ut.height,0,Lt,Et,Ut.data)}}else{Dt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Lt,Et,X[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,It,Lt,Et,X[J]);for(let tt=0;tt<O.length;tt++){let Nt=O[tt];Dt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt+1,0,0,Lt,Et,Nt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt+1,It,Lt,Et,Nt.image[J])}}}b(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),yt.__version=W.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ce(E,_,z,B,W,yt){let At=r.convert(z.format,z.colorSpace),nt=r.convert(z.type),Q=T(z.internalFormat,At,nt,z.normalized,z.colorSpace),_t=n.get(_),I=n.get(z);if(I.__renderTarget=_,!_t.__hasExternalTextures){let X=Math.max(1,_.width>>yt),ct=Math.max(1,_.height>>yt);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,yt,Q,X,ct,_.depth,0,At,nt,null):e.texImage2D(W,yt,Q,X,ct,0,At,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,W,I.__webglTexture,0,Bt(_)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,W,I.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(E,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let B=_.depthTexture,W=B&&B.isDepthTexture?B.type:null,yt=x(_.stencilBuffer,W),At=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(_),yt,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(_),yt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,yt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,E)}else{let B=_.textures;for(let W=0;W<B.length;W++){let yt=B[W],At=r.convert(yt.format,yt.colorSpace),nt=r.convert(yt.type),Q=T(yt.internalFormat,At,nt,yt.normalized,yt.colorSpace);et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(_),Q,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(_),Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(E,_,z){let B=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(_.depthTexture);W.__renderTarget=_;let yt=B?_.depthTexture.image[0]:_.depthTexture.image;(!W.__webglTexture||yt.width!==_.width||yt.height!==_.height)&&(yt.width=_.width,yt.height=_.height,_.depthTexture.needsUpdate=!0),B?G(_.depthTexture,0):pt(_.depthTexture,0);let At=W.__webglTexture,nt=Bt(_),Q=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,_t=_.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===os)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,Q,At,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,Q,At,0);else if(_.depthTexture.format===fs)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,Q,At,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,Q,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(E){let _=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let B=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),B){let W=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,B.removeEventListener("dispose",W)};B.addEventListener("dispose",W),_.__depthDisposeCallback=W}_.__boundDepthTexture=B}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let B=0;B<6;B++)ne(_.__webglFramebuffer[B],E,B);else E.texture.mipmaps.length>0?ne(_.__webglFramebuffer[0],E,0):ne(_.__webglFramebuffer,E,0);else if(z){_.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[B]),_.__webglDepthbuffer[B]===void 0)_.__webglDepthbuffer[B]=i.createRenderbuffer(),_e(_.__webglDepthbuffer[B],E,!1);else{let W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=_.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,yt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),_e(_.__webglDepthbuffer,E,!1);else{let W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(E,_,z){let B=n.get(E);_!==void 0&&ce(B.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Pe(E)}function Ae(E){let _=E.texture,z=n.get(E),B=n.get(_);E.addEventListener("dispose",V),D(E);let W=E.textures,yt=E.isWebGLCubeRenderTarget===!0,At=W.length>1;if(At||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=_.version,a.memory.textures++),yt){z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(_.mipmaps.length>0){z.__webglFramebuffer[nt]=[];for(let Q=0;Q<_.mipmaps.length;Q++)z.__webglFramebuffer[nt][Q]=i.createFramebuffer()}else z.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let nt=0;nt<_.mipmaps.length;nt++)z.__webglFramebuffer[nt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(At)for(let nt=0,Q=W.length;nt<Q;nt++){let _t=n.get(W[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&et(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let nt=0;nt<W.length;nt++){let Q=W[nt];z.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[nt]);let _t=r.convert(Q.format,Q.colorSpace),I=r.convert(Q.type),X=T(Q.internalFormat,_t,I,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),ct=Bt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,X,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,z.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,_);for(let nt=0;nt<6;nt++)if(_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)ce(z.__webglFramebuffer[nt][Q],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Q);else ce(z.__webglFramebuffer[nt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(At){for(let nt=0,Q=W.length;nt<Q;nt++){let _t=W[nt],I=n.get(_t),X=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(X=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,I.__webglTexture),Xt(X,_t),ce(z.__webglFramebuffer,E,_t,i.COLOR_ATTACHMENT0+nt,X,0),b(_t)&&y(X)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(nt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,B.__webglTexture),Xt(nt,_),_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)ce(z.__webglFramebuffer[Q],E,_,i.COLOR_ATTACHMENT0,nt,Q);else ce(z.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,nt,0);b(_)?y(nt):_.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Pe(E)}function q(E){let _=E.textures;for(let z=0,B=_.length;z<B;z++){let W=_[z];if(b(W)&&W.mipmapsAutoUpdate===!0){let yt=M(E),At=n.get(W).__webglTexture;e.bindTexture(yt,At),y(yt),e.unbindTexture()}}}let xe=[];function ye(E){if(E.samples>0){if(et(E)===!1){let _=E.textures,z=E.width,B=E.height,W=i.COLOR_BUFFER_BIT,yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),nt=_.length>1;if(nt)for(let _t=0;_t<_.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let _t=0;_t<_.length;_t++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[_t]);let I=n.get(_[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,z,B,0,0,z,B,W,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+_t),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&xe.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<_.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,At.__webglColorRenderbuffer[_t]);let I=n.get(_[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Bt(E){return Math.min(s.maxSamples,E.samples)}function et(E){let _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function k(E){let _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function K(E,_){let z=E.colorSpace,B=E.format,W=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Ua&&z!==ds&&(Ie.getTransfer(z)===We?(B!==Fi||W!==jn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",z)),_}function xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=dt,this.getTextureUnits=F,this.setTextureUnits=bt,this.setTexture2D=pt,this.setTexture2DArray=gt,this.setTexture3D=Ot,this.setTextureCube=G,this.rebindTextures=Re,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=et,this.dispose=$}function wM(i,t){function e(n,s=ds){let r,a=Ie.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===Fi)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===go||n===xo||n===vo||n===_o)if(a===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===_c||n===yc||n===Mc||n===Sc||n===yo||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===_c)return a===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===zc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return a===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Vc||n===Mo||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:TM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new Ku,g={},S=e.getContextAttributes(),b=null,y=null,M=[],T=[],x=new Ht,w=null,D=null,R=new An;R.viewport=new ze;let L=new An;L.viewport=new ze;let V=[R,L],Z=new ec,P=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let pt=M[it];return pt===void 0&&(pt=new Fr,M[it]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(it){let pt=M[it];return pt===void 0&&(pt=new Fr,M[it]=pt),pt.getGripSpace()},this.getHand=function(it){let pt=M[it];return pt===void 0&&(pt=new Fr,M[it]=pt),pt.getHandSpace()};function H(it){let pt=T.indexOf(it.inputSource);if(pt===-1)return;let gt=M[pt];gt!==void 0&&(gt.update(it.inputSource,it.frame,c||a),gt.dispatchEvent({type:it.type,data:it.inputSource}))}function j(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",vt);for(let it=0;it<M.length;it++){let pt=T[it];pt!==null&&(T[it]=null,M[it].disconnect(pt))}P=null,$=null,p.reset();for(let it in g)delete g[it];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,y=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),D!==null){let it=D.camera;it.fov=D.fov,it.zoom=D.zoom,it.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",j),s.addEventListener("inputsourceschange",vt),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ot=null,G=null;S.depth&&(G=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=S.stencil?fs:os,Ot=S.stencil?nr:Ni);let Ct={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Kn(u.textureWidth,u.textureHeight,{format:Fi,type:jn,depthTexture:new cs(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Kn(f.framebufferWidth,f.framebufferHeight,{format:Fi,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function vt(it){for(let pt=0;pt<it.removed.length;pt++){let gt=it.removed[pt],Ot=T.indexOf(gt);Ot>=0&&(T[Ot]=null,M[Ot].disconnect(gt))}for(let pt=0;pt<it.added.length;pt++){let gt=it.added[pt],Ot=T.indexOf(gt);if(Ot===-1){for(let Ct=0;Ct<M.length;Ct++)if(Ct>=T.length){T.push(gt),Ot=Ct;break}else if(T[Ct]===null){T[Ct]=gt,Ot=Ct;break}if(Ot===-1)break}let G=M[Ot];G&&G.connect(gt)}}function st(it,pt){pt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(pt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let pt=it.near,gt=it.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(gt=p.depthFar)),Z.near=L.near=R.near=pt,Z.far=L.far=R.far=gt,(P!==Z.near||$!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),P=Z.near,$=Z.far),Z.layers.mask=it.layers.mask|6,R.layers.mask=Z.layers.mask&-5,L.layers.mask=Z.layers.mask&-3;let Ot=it.parent,G=Z.cameras;st(Z,Ot);for(let Ct=0;Ct<G.length;Ct++)st(G[Ct],Ot);Z.projectionMatrix.copy(R.projectionMatrix),Z.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&it.isPerspectiveCamera&&(D={camera:it,fov:it.fov,zoom:it.zoom}),dt(it,Z,Ot)};function dt(it,pt,gt){gt===null?it.matrix.copy(pt.matrixWorld):(it.matrix.copy(gt.matrixWorld),it.matrix.invert(),it.matrix.multiply(pt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(pt.projectionMatrix),it.projectionMatrixInverse.copy(pt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Dr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Z)},this.getCameraTexture=function(it){return g[it]};let F=null;function bt(it,pt){if(h=pt.getViewerPose(c||a),m=pt,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ot=!1;gt.length!==Z.cameras.length&&(Z.cameras.length=0,Ot=!0);for(let Rt=0;Rt<gt.length;Rt++){let Xt=gt[Rt],Kt=null;if(f!==null)Kt=f.getViewport(Xt);else{let ie=d.getViewSubImage(u,Xt);Kt=ie.viewport,Rt===0&&(t.setRenderTargetTextures(y,ie.colorTexture,ie.depthStencilTexture),t.setRenderTarget(y))}let zt=V[Rt];zt===void 0&&(zt=new An,zt.layers.enable(Rt),zt.viewport=new ze,V[Rt]=zt),zt.matrix.fromArray(Xt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Xt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Rt===0&&(Z.matrix.copy(zt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ot===!0&&Z.cameras.push(zt)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Rt=d.getDepthInformation(gt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(G&&G.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<gt.length;Rt++){let Xt=gt[Rt].camera;if(Xt){let Kt=g[Xt];Kt||(Kt=new Ya,g[Xt]=Kt);let zt=d.getCameraImage(Xt);Kt.sourceTexture=zt}}}}for(let gt=0;gt<M.length;gt++){let Ot=T[gt],G=M[gt];Ot!==null&&G!==void 0&&G.update(Ot,pt,c||a)}F&&F(it,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),m=null}let wt=new Fp;wt.setAnimationLoop(bt),this.setAnimationLoop=function(it){F=it},this.dispose=function(){}}},EM=new me,qp=new ve;qp.set(-1,0,0,0,1,0,0,0,1);function CM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Lu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,y=S.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function RM(i,t,e,n){let s={},r={};function a(S,b){let y=b.program;n.uniformBlockBinding(S,y,s[S.id])}function o(S,b){let y=s[S.id];y===void 0&&(m(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",p));let M=b.program;n.updateUBOMapping(S,M);let T=t.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let b=i.createBuffer(),y=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],y=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,x=y.length;T<x;T++){let w=y[T];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)h(w[D],T,D,M);else h(w,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,b,y,M){if(u(S,b,y,M)===!0){let T=S.__offset,x=S.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let R=x[D],L=v(R,!0);d(R,S.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function d(S,b,y){typeof S=="number"||typeof S=="boolean"?b[y]=S:S.isMatrix3?(b[y]=S.elements[0],b[y+1]=S.elements[1],b[y+2]=S.elements[2],b[y+3]=0,b[y+4]=S.elements[3],b[y+5]=S.elements[4],b[y+6]=S.elements[5],b[y+7]=0,b[y+8]=S.elements[6],b[y+9]=S.elements[7],b[y+10]=S.elements[8],b[y+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-y),y):S.toArray(b,y)}function u(S,b,y,M){let T=S.value,x=b+"_"+y;if(Array.isArray(T)){M[x]===void 0&&(M[x]=[]);let w=M[x],D=!1;for(let R=0;R<T.length;R++)f(T[R],w,R)===!0&&(D=!0);return D}return f(T,M,x)}function f(S,b,y){if(b[y]===void 0)return typeof S=="number"||typeof S=="boolean"?b[y]=S:ArrayBuffer.isView(S)?b[y]=S.slice():b[y]=S.clone(),!0;{let M=b[y];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return b[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function m(S){let b=S.uniforms,y=0,M=16;for(let x=0,w=b.length;x<w;x++){let D=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,L=D.length;R<L;R++){let V=D[R],Z=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(b[x])||Array.isArray(V.value),$=y;for(let j=0,vt=Z.length;j<vt;j++){let st=Z[j],dt=v(st,P),F=y%M,bt=F%dt.boundary,wt=F+bt;y+=bt,wt!==0&&M-wt<dt.storage&&(y+=M-wt),j===0&&($=y),y+=dt.storage}let H=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new H((y-$)/Float32Array.BYTES_PER_ELEMENT),V.__offset=$}}let T=y%M;return T>0&&(y+=M-T),S.__size=y,S.__cache={},this}function v(S,b){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(S){let b=S.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var PM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function IM(){return qi===null&&(qi=new $s(PM,16,16,Us,Ui),qi.name="DFG_LUT",qi.minFilter=Fn,qi.magFilter=Fn,qi.wrapS=Vi,qi.wrapT=Vi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Zc=class{constructor(t={}){let{canvas:e=np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=jn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,p=new Set([dc,fc,uc]),g=new Set([jn,Ni,Kr,nr,lc,cc]),S=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,T=null,x=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,V=null,Z=null,P=null,$=null;this._outputColorSpace=Le;let H=0,j=0,vt=null,st=-1,dt=null,F=new ze,bt=new ze,wt=null,it=new Gt(0),pt=0,gt=e.width,Ot=e.height,G=1,Ct=null,kt=null,Rt=new ze(0,0,gt,Ot),Xt=new ze(0,0,gt,Ot),Kt=!1,zt=new Wi,ie=new Ul,fe=!1,ge=!1,ce=new me,_e=new U,ne=new ze,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ae(){return vt===null?G:1}let q=n;function xe(A,Y){return e.getContext(A,Y)}let ye,Bt,et,k,K,xt,E,_,z,B,W,yt,At,nt,Q,_t,I,X,ct,Lt,Et,It,Dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",J,!1),q===null){let Y="webgl2";if(q=xe(Y,A),q===null)throw xe(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(A){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",J,!1),de("WebGLRenderer: "+A.message),A}function oe(){ye=new V_(q),ye.init(),Et=new wM(q,ye),Bt=new I_(q,ye,t,Et),et=new SM(q,ye),Bt.reversedDepthBuffer&&u&&et.buffers.depth.setReversed(!0),Z=q.createFramebuffer(),P=q.createFramebuffer(),$=q.createFramebuffer(),k=new X_(q),K=new lM,xt=new bM(q,ye,et,K,Bt,Et,k),E=new G_(R),_=new Yg(q),It=new R_(q,_),z=new H_(q,_,k,It),B=new Y_(q,z,_,It,k),X=new q_(q,Bt,xt),Q=new L_(K),W=new oM(R,E,ye,Bt,It,Q),yt=new CM(R,K),At=new hM,nt=new gM(ye),I=new C_(R,E,et,B,m,l),_t=new MM(R,B,Bt),Dt=new RM(q,k,Bt,et),ct=new P_(q,ye,k),Lt=new W_(q,ye,k),k.programs=W.programs,R.capabilities=Bt,R.extensions=ye,R.properties=K,R.renderLists=At,R.shadowMap=_t,R.state=et,R.info=k}v!==jn&&(D=new K_(v,e.width,e.height,o,s,r));let lt=new $u(R,q);this.xr=lt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=ye.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ye.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(gt,Ot,!1))},this.getSize=function(A){return A.set(gt,Ot)},this.setSize=function(A,Y,mt=!0){if(lt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=A,Ot=Y,e.width=Math.floor(A*G),e.height=Math.floor(Y*G),mt===!0&&(e.style.width=A+"px",e.style.height=Y+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(gt*G,Ot*G).floor()},this.setDrawingBufferSize=function(A,Y,mt){gt=A,Ot=Y,G=mt,e.width=Math.floor(A*mt),e.height=Math.floor(Y*mt),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(v===jn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,Y,mt,ot){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,Y,mt,ot),et.viewport(F.copy(Rt).multiplyScalar(Ae()).round())},this.getScissor=function(A){return A.copy(Xt)},this.setScissor=function(A,Y,mt,ot){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,Y,mt,ot),et.scissor(bt.copy(Xt).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(A){et.setScissorTest(Kt=A)},this.setOpaqueSort=function(A){Ct=A},this.setTransparentSort=function(A){kt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,mt=!0){let ot=0;if(A){let ht=!1;if(vt!==null){let Wt=vt.texture.format;ht=p.has(Wt)}if(ht){let Wt=vt.texture.type,jt=g.has(Wt),Vt=I.getClearColor(),Yt=I.getClearAlpha(),Jt=Vt.r,he=Vt.g,we=Vt.b;jt?(S[0]=Jt,S[1]=he,S[2]=we,S[3]=Yt,q.clearBufferuiv(q.COLOR,0,S)):(b[0]=Jt,b[1]=he,b[2]=we,b[3]=Yt,q.clearBufferiv(q.COLOR,0,b))}else ot|=q.COLOR_BUFFER_BIT}Y&&(ot|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ot|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&q.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",J,!1),I.dispose(),At.dispose(),nt.dispose(),xt.dispose(),K.dispose(),E.dispose(),B.dispose(),z.dispose(),It.dispose(),Dt.dispose(),W.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",$t),lt.removeEventListener("sessionend",qt),se.stop()};function Mt(A){A.preventDefault(),Ba("WebGLRenderer: Context Lost."),L=!0}function O(){Ba("WebGLRenderer: Context Restored."),L=!1;let A=k.autoReset,Y=_t.enabled,mt=_t.autoUpdate,ot=_t.needsUpdate,ht=_t.type;oe(),k.autoReset=A,_t.enabled=Y,_t.autoUpdate=mt,_t.needsUpdate=ot,_t.type=ht}function J(A){de("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let Y=A.target;Y.removeEventListener("dispose",tt),Nt(Y)}function Nt(A){Ut(A),K.remove(A)}function Ut(A){let Y=K.get(A).programs;Y!==void 0&&(Y.forEach(function(mt){W.releaseProgram(mt)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,mt,ot,ht,Wt){Y===null&&(Y=Pe);let jt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Vt=Ue(A,Y,mt,ot,ht);et.setMaterial(ot,jt);let Yt=mt.index,Jt=1;if(ot.wireframe===!0){if(Yt=z.getWireframeAttribute(mt),Yt===void 0)return;Jt=2}let he=mt.drawRange,we=mt.attributes.position,ee=he.start*Jt,Te=(he.start+he.count)*Jt;Wt!==null&&(ee=Math.max(ee,Wt.start*Jt),Te=Math.min(Te,(Wt.start+Wt.count)*Jt)),Yt!==null?(ee=Math.max(ee,0),Te=Math.min(Te,Yt.count)):we!=null&&(ee=Math.max(ee,0),Te=Math.min(Te,we.count));let $e=Te-ee;if($e<0||$e===1/0)return;It.setup(ht,ot,Vt,mt,Yt);let qe,Ye=ct;if(Yt!==null&&(qe=_.get(Yt),Ye=Lt,Ye.setIndex(qe)),ht.isMesh)ot.wireframe===!0?(et.setLineWidth(ot.wireframeLinewidth*Ae()),Ye.setMode(q.LINES)):Ye.setMode(q.TRIANGLES);else if(ht.isLine){let yn=ot.linewidth;yn===void 0&&(yn=1),et.setLineWidth(yn*Ae()),ht.isLineSegments?Ye.setMode(q.LINES):ht.isLineLoop?Ye.setMode(q.LINE_LOOP):Ye.setMode(q.LINE_STRIP)}else ht.isPoints?Ye.setMode(q.POINTS):ht.isSprite&&Ye.setMode(q.TRIANGLES);if(ht.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let yn=ht._multiDrawStarts,Qt=ht._multiDrawCounts,wn=ht._multiDrawCount,De=Yt?_.get(Yt).bytesPerElement:1,Ki=K.get(ot).currentProgram.getUniforms();for(let In=0;In<wn;In++)Ki.setValue(q,"_gl_DrawID",In),Ye.render(yn[In]/De,Qt[In])}else if(ht.isInstancedMesh)Ye.renderInstances(ee,$e,ht.count);else if(mt.isInstancedBufferGeometry){let yn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Qt=Math.min(mt.instanceCount,yn);Ye.renderInstances(ee,$e,Qt)}else Ye.render(ee,$e)};function Ft(A,Y,mt,ot){V!==null&&A.isNodeMaterial&&V.setObject(ot,A),fe===!0&&Q.setState(A,mt,!1),A.transparent===!0&&A.side===Ze&&A.forceSinglePass===!1?(A.side=zn,A.needsUpdate=!0,_n(A,Y,ot),A.side=Bn,A.needsUpdate=!0,_n(A,Y,ot),A.side=Ze):_n(A,Y,ot)}this.compile=function(A,Y,mt=null){mt===null&&(mt=A),V!==null&&V.renderStart(A,Y,mt),T=nt.get(mt),T.init(Y),w.push(T),mt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Y.layers)&&(T.pushLight(ht),ht.castShadow&&T.pushShadow(ht))}),A!==mt&&A.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Y.layers)&&(T.pushLight(ht),ht.castShadow&&T.pushShadow(ht))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),ge=this.localClippingEnabled,fe=Q.init(this.clippingPlanes,ge),fe===!0&&Q.setGlobalState(this.clippingPlanes,Y),V!==null&&_t.render(T.state.shadowsArray,mt,Y);let ot=new Set;return A.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Wt=ht.material;if(Wt)if(Array.isArray(Wt))for(let jt=0;jt<Wt.length;jt++){let Vt=Wt[jt];Ft(Vt,mt,Y,ht),ot.add(Vt)}else Ft(Wt,mt,Y,ht),ot.add(Wt)}),T=w.pop(),V!==null&&V.renderEnd(),ot},this.compileAsync=function(A,Y,mt=null){let ot=this.compile(A,Y,mt);return new Promise(ht=>{function Wt(){if(ot.forEach(function(jt){let Yt=K.get(jt).currentProgram;(Yt===void 0||Yt.isReady())&&ot.delete(jt)}),ot.size===0){ht(A);return}setTimeout(Wt,10)}ye.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let Tt=null;function St(A){Tt&&Tt(A)}function $t(){se.stop()}function qt(){se.start()}let se=new Fp;se.setAnimationLoop(St),typeof self<"u"&&se.setContext(self),this.setAnimationLoop=function(A){Tt=A,lt.setAnimationLoop(A),A===null?se.stop():se.start()},lt.addEventListener("sessionstart",$t),lt.addEventListener("sessionend",qt),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(A,Y);let mt=lt.enabled===!0&&lt.isPresenting===!0,ot=D!==null&&(vt===null||mt)&&D.begin(R,vt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(Y),Y=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,Y,vt),T=nt.get(A,w.length),T.init(Y),T.state.textureUnits=xt.getTextureUnits(),w.push(T),ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ie.setFromArrayCamera(Y):zt.setFromProjectionMatrix(ce,di,Y.reversedDepth),ge=this.localClippingEnabled,fe=Q.init(this.clippingPlanes,ge),M=At.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let jt=R.xr.getDepthSensingMesh();jt!==null&&re(jt,Y,-1/0,R.sortObjects)}re(A,Y,0,R.sortObjects),M.finish(),V!==null&&V.updateLights(T.state.lightsArray),R.sortObjects===!0&&M.sort(Ct,kt),Re=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Re&&I.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Q.beginShadows();let ht=T.state.shadowsArray;if(_t.render(ht,A,Y),fe===!0&&Q.endShadows(),(ot&&D.hasRenderPass())===!1){let jt=M.opaque,Vt=M.transmissive;if(T.setupLights(),Y.isArrayCamera){let Yt=Y.cameras;if(Vt.length>0)for(let Jt=0,he=Yt.length;Jt<he;Jt++){let we=Yt[Jt];mn(jt,Vt,A,we)}Re&&I.render(A);for(let Jt=0,he=Yt.length;Jt<he;Jt++){let we=Yt[Jt];an(M,A,we,we.viewport)}}else Vt.length>0&&mn(jt,Vt,A,Y),Re&&I.render(A),an(M,A,Y)}vt!==null&&j===0&&(xt.updateMultisampleRenderTarget(vt),xt.updateRenderTargetMipmap(vt)),ot&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,Y),It.resetDefaultState(),st=-1,dt=null,w.pop(),w.length>0?(T=w[w.length-1],xt.setTextureUnits(T.state.textureUnits),fe===!0&&Q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,V!==null&&V.renderEnd()};function re(A,Y,mt,ot){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)mt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let jt=Y.isArrayCamera?ie:zt;if(!A.frustumCulled||A.intersectsFrustum(jt)){ot&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let Vt=B.update(A),Yt=A.material;Yt.visible&&M.push(A,Vt,Yt,mt,ne.z,null,Y)}}else if(A.isMesh||A.isLine||A.isPoints){let jt=Y.isArrayCamera?ie:zt;if(!A.frustumCulled||A.intersectsFrustum(jt)){let Vt=B.update(A),Yt=A.material;if(ot&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ne.copy(A.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),ne.copy(Vt.boundingSphere.center)),ne.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Yt)){let Jt=Vt.groups;for(let he=0,we=Jt.length;he<we;he++){let ee=Jt[he],Te=Yt[ee.materialIndex];Te&&Te.visible&&M.push(A,Vt,Te,mt,ne.z,ee,Y)}}else Yt.visible&&M.push(A,Vt,Yt,mt,ne.z,null,Y)}}}let Wt=A.children;for(let jt=0,Vt=Wt.length;jt<Vt;jt++)re(Wt[jt],Y,mt,ot)}function an(A,Y,mt,ot){let{opaque:ht,transmissive:Wt,transparent:jt}=A;T.setupLightsView(mt),fe===!0&&Q.setGlobalState(R.clippingPlanes,mt),ot&&et.viewport(F.copy(ot)),ht.length>0&&bn(ht,Y,mt),Wt.length>0&&bn(Wt,Y,mt),jt.length>0&&bn(jt,Y,mt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function mn(A,Y,mt,ot){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ot.id]===void 0){let ee=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ot.id]=new Kn(1,1,{generateMipmaps:!0,type:ee?Ui:jn,minFilter:us,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Wt=T.state.transmissionRenderTarget[ot.id],jt=ot.viewport||F;Wt.setSize(jt.z*R.transmissionResolutionScale,jt.w*R.transmissionResolutionScale);let Vt=R.getRenderTarget(),Yt=R.getActiveCubeFace(),Jt=R.getActiveMipmapLevel();R.setRenderTarget(Wt),R.getClearColor(it),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),Re&&I.render(mt);let he=R.toneMapping;R.toneMapping=Xi;let we=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),T.setupLightsView(ot),fe===!0&&Q.setGlobalState(R.clippingPlanes,ot),bn(A,mt,ot),xt.updateMultisampleRenderTarget(Wt),xt.updateRenderTargetMipmap(Wt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Te=0,$e=Y.length;Te<$e;Te++){let qe=Y[Te],{object:Ye,geometry:yn,material:Qt,group:wn}=qe;if(Qt.side===Ze&&Ye.layers.test(ot.layers)){let De=Qt.side;Qt.side=zn,Qt.needsUpdate=!0,$n(Ye,mt,ot,yn,Qt,wn),Qt.side=De,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(xt.updateMultisampleRenderTarget(Wt),xt.updateRenderTargetMipmap(Wt))}R.setRenderTarget(Vt,Yt,Jt),R.setClearColor(it,pt),we!==void 0&&(ot.viewport=we),R.toneMapping=he}function bn(A,Y,mt){let ot=Y.isScene===!0?Y.overrideMaterial:null;for(let ht=0,Wt=A.length;ht<Wt;ht++){let jt=A[ht],{object:Vt,geometry:Yt,group:Jt}=jt,he=jt.material;he.allowOverride===!0&&ot!==null&&(he=ot),Vt.layers.test(mt.layers)&&$n(Vt,Y,mt,Yt,he,Jt)}}function $n(A,Y,mt,ot,ht,Wt){V!==null&&ht.isNodeMaterial&&V.setObject(A,ht),A.onBeforeRender(R,Y,mt,ot,ht,Wt),A.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ht.onBeforeRender(R,Y,mt,ot,A,Wt),ht.transparent===!0&&ht.side===Ze&&ht.forceSinglePass===!1?(ht.side=zn,ht.needsUpdate=!0,R.renderBufferDirect(mt,Y,ot,ht,A,Wt),ht.side=Bn,ht.needsUpdate=!0,R.renderBufferDirect(mt,Y,ot,ht,A,Wt),ht.side=Ze):R.renderBufferDirect(mt,Y,ot,ht,A,Wt),A.onAfterRender(R,Y,mt,ot,ht,Wt)}function Zi(A){let Y=0;for(let mt of A)mt.texture!==null&&Y++;return Y}function _n(A,Y,mt){Y.isScene!==!0&&(Y=Pe);let ot=K.get(A),ht=T.state.lights,Wt=T.state.shadowsArray,jt=ht.state.version,Vt=W.getParameters(A,ht.state,Wt,Y,mt,T.state.lightProbeGridArray),Yt=W.getProgramCacheKey(Vt),Jt=ot.programs;ot.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,ot.fog=Y.fog;let he=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ot.envMap=E.get(A.envMap||ot.environment,he),ot.envMapRotation=ot.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",tt),Jt=new Map,ot.programs=Jt,ot.programVariants=new Map);let we=Jt.get(Yt);if(we!==void 0){if(ot.currentProgram===we&&ot.lightsStateVersion===jt)return rr(A,Vt),we}else Vt.uniforms=W.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,mt,Vt),A.onBeforeCompile(Vt,R),we=W.acquireProgram(Vt,Yt),Jt.set(Yt,we),ot.uniforms=Vt.uniforms;let ee=ot.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=Q.uniform),rr(A,Vt),ot.needsLights=ar(A),ot.lightsStateVersion=jt,ot.needsLights&&(ee.ambientLightColor.value=ht.state.ambient,ee.lightProbe.value=ht.state.probe,ee.sunLights.value=ht.state.sun,ee.sunLightShadows.value=ht.state.sunShadow,ee.directionalLights.value=ht.state.directional,ee.directionalLightShadows.value=ht.state.directionalShadow,ee.spotLights.value=ht.state.spot,ee.spotLightShadows.value=ht.state.spotShadow,ee.rectAreaLights.value=ht.state.rectArea,ee.ltc_1.value=ht.state.rectAreaLTC1,ee.ltc_2.value=ht.state.rectAreaLTC2,ee.pointLights.value=ht.state.point,ee.pointLightShadows.value=ht.state.pointShadow,ee.hemisphereLights.value=ht.state.hemi,ee.sunShadowMatrix.value=ht.state.sunShadowMatrix,ee.sunShadowCascade.value=ht.state.sunShadowCascade,ee.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,ee.spotLightMatrix.value=ht.state.spotLightMatrix,ee.spotLightMap.value=ht.state.spotLightMap,ee.pointShadowMatrix.value=ht.state.pointShadowMatrix),ot.numLightProbeGrids=Zi(T.state.lightProbeGridArray),ot.currentProgram=we,ot.uniformsList=null,we}function kn(A,Y,mt,ot,ht){let Wt=K.get(A),jt=Wt.currentProgram.id+","+ot+","+ht,Vt=Wt.programVariants.get(jt);return Vt===void 0?(Vt=_n(A,Y,mt),Wt.programVariants.set(jt,Vt)):(Wt.currentProgram=Vt,Wt.uniformsList=null,Wt.outputColorSpace=ot,Wt.toneMapping=ht),Vt}function gs(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=Jr.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function rr(A,Y){let mt=K.get(A);mt.outputColorSpace=Y.outputColorSpace,mt.batching=Y.batching,mt.batchingColor=Y.batchingColor,mt.instancing=Y.instancing,mt.instancingColor=Y.instancingColor,mt.instancingMorph=Y.instancingMorph,mt.skinning=Y.skinning,mt.morphTargets=Y.morphTargets,mt.morphNormals=Y.morphNormals,mt.morphColors=Y.morphColors,mt.morphTargetsCount=Y.morphTargetsCount,mt.numClippingPlanes=Y.numClippingPlanes,mt.numIntersection=Y.numClipIntersection,mt.vertexAlphas=Y.vertexAlphas,mt.vertexTangents=Y.vertexTangents,mt.toneMapping=Y.toneMapping}function Ue(A,Y,mt,ot,ht){Y.isScene!==!0&&(Y=Pe),xt.resetTextureUnits();let Wt=Y.fog,jt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?Y.environment:null,Vt=vt===null?R.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ie.workingColorSpace,Yt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Jt=E.get(ot.envMap||jt,Yt),he=ot.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,we=!!mt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ee=!!mt.morphAttributes.position,Te=!!mt.morphAttributes.normal,$e=!!mt.morphAttributes.color,qe=Xi;ot.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(qe=R.toneMapping);let Ye=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,yn=Ye!==void 0?Ye.length:0,Qt=K.get(ot),wn=T.state.lights;if(fe===!0&&(ge===!0||A!==dt)){let Ke=A===dt&&ot.id===st;Q.setState(ot,A,Ke)}let De=!1,Ki=!1;ot.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==wn.state.version||ht.isBatchedMesh&&Qt.batching===!1||!ht.isBatchedMesh&&Qt.batching===!0||ht.isBatchedMesh&&Qt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&Qt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&Qt.instancing===!1||!ht.isInstancedMesh&&Qt.instancing===!0||ht.isSkinnedMesh&&Qt.skinning===!1||!ht.isSkinnedMesh&&Qt.skinning===!0||ht.isInstancedMesh&&Qt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Qt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Qt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Qt.instancingMorph===!1&&ht.morphTexture!==null||Qt.envMap!==Jt||ot.fog===!0&&Qt.fog!==Wt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Q.numPlanes||Qt.numIntersection!==Q.numIntersection)||Qt.vertexAlphas!==he||Qt.vertexTangents!==we||Qt.morphTargets!==ee||Qt.morphNormals!==Te||Qt.morphColors!==$e||Qt.morphTargetsCount!==yn||Qt.numLightProbeGrids!==Zi(T.state.lightProbeGridArray)?De=!0:(Qt.outputColorSpace!==Vt||Qt.toneMapping!==qe)&&(Ki=!0):(De=!0,Qt.__version=ot.version);let In=Qt.currentProgram;(De===!0||Ki===!0)&&(In=Ki===!0?kn(ot,Y,ht,Vt,qe):_n(ot,Y,ht),V&&ot.isNodeMaterial&&V.onUpdateProgram(ot,In,Qt));let Bi=!1,zi=!1,Mi=!1,Ee=In.getUniforms(),on=Qt.uniforms;if(et.useProgram(In.program)&&(Bi=!0,zi=!0,Mi=!0),ot.id!==st&&(st=ot.id,zi=!0),Bi||dt!==A){et.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ee.setValue(q,"projectionMatrix",A.projectionMatrix),Ee.setValue(q,"viewMatrix",A.matrixWorldInverse);let nn=Ee.map.cameraPosition;nn!==void 0&&nn.setValue(q,_e.setFromMatrixPosition(A.matrixWorld)),Bt.logarithmicDepthBuffer&&Ee.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ee.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),dt!==A&&(dt=A,zi=!0,Mi=!0)}if(Qt.needsLights&&(wn.state.sunShadowMap.length>0&&Ee.setValue(q,"sunShadowMap",wn.state.sunShadowMap,xt),wn.state.directionalShadowMap.length>0&&Ee.setValue(q,"directionalShadowMap",wn.state.directionalShadowMap,xt),wn.state.spotShadowMap.length>0&&Ee.setValue(q,"spotShadowMap",wn.state.spotShadowMap,xt),wn.state.pointShadowMap.length>0&&Ee.setValue(q,"pointShadowMap",wn.state.pointShadowMap,xt)),ht.isSkinnedMesh){Ee.setOptional(q,ht,"bindMatrix"),Ee.setOptional(q,ht,"bindMatrixInverse");let Ke=ht.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ee.setValue(q,"boneTexture",Ke.boneTexture,xt))}ht.isBatchedMesh&&(Ee.setOptional(q,ht,"batchingTexture"),Ee.setValue(q,"batchingTexture",ht._matricesTexture,xt),Ee.setOptional(q,ht,"batchingIdTexture"),Ee.setValue(q,"batchingIdTexture",ht._indirectTexture,xt),Ee.setOptional(q,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Ee.setValue(q,"batchingColorTexture",ht._colorsTexture,xt));let vn=mt.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&X.update(ht,mt,In),(zi||Qt.receiveShadow!==ht.receiveShadow)&&(Qt.receiveShadow=ht.receiveShadow,Ee.setValue(q,"receiveShadow",ht.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&Y.environment!==null&&(on.envMapIntensity.value=Y.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=IM()),zi){if(Ee.setValue(q,"toneMappingExposure",R.toneMappingExposure),Qt.needsLights&&sa(on,Mi),Wt&&ot.fog===!0&&yt.refreshFogUniforms(on,Wt),yt.refreshMaterialUniforms(on,ot,G,Ot,T.state.transmissionRenderTarget[A.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Ke=y,nn=0;for(let ei of T.state.lightProbeGridArray)ei.texture!==null&&(Ke.textures[nn]=ei.texture,Ke.min[nn]=ei.boundingBox.min,Ke.max[nn]=ei.boundingBox.max,Ke.resolution[nn]=ei.resolution,nn++);for(let ei in Ke)Ke[ei].length=nn;on.probesSH.value=Ke.textures,on.probesMin.value=Ke.min,on.probesMax.value=Ke.max,on.probesResolution.value=Ke.resolution}Jr.upload(q,gs(Qt),on,xt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Jr.upload(q,gs(Qt),on,xt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ee.setValue(q,"center",ht.center),Ee.setValue(q,"modelViewMatrix",ht.modelViewMatrix),Ee.setValue(q,"normalMatrix",ht.normalMatrix),Ee.setValue(q,"modelMatrix",ht.matrixWorld),ot.uniformsGroups!==void 0){let Ke=ot.uniformsGroups;for(let nn=0,ei=Ke.length;nn<ei;nn++){let tn=Ke[nn];Dt.update(tn,In),Dt.bind(tn,In)}}return In}function sa(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function ar(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(A,Y,mt){let ot=K.get(A);ot.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),K.get(A.texture).__webglTexture=Y,K.get(A.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:mt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){let mt=K.get(A);mt.__webglFramebuffer=Y,mt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,mt=0){vt=A,H=Y,j=mt;let ot=null,ht=!1,Wt=!1;if(A){let Vt=K.get(A);if(Vt.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(q.FRAMEBUFFER,Vt.__webglFramebuffer),F.copy(A.viewport),bt.copy(A.scissor),wt=A.scissorTest,et.viewport(F),et.scissor(bt),et.setScissorTest(wt),st=-1;return}else if(Vt.__webglFramebuffer===void 0)xt.setupRenderTarget(A);else if(Vt.__hasExternalTextures)xt.rebindTextures(A,K.get(A.texture).__webglTexture,K.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let he=A.depthTexture;if(Vt.__boundDepthTexture!==he){if(he!==null&&K.has(he)&&(A.width!==he.image.width||A.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(A)}}let Yt=A.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Wt=!0);let Jt=K.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[Y])?ot=Jt[Y][mt]:ot=Jt[Y],ht=!0):A.samples>0&&xt.useMultisampledRTT(A)===!1?ot=K.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?ot=Jt[mt]:ot=Jt,F.copy(A.viewport),bt.copy(A.scissor),wt=A.scissorTest}else F.copy(Rt).multiplyScalar(G).floor(),bt.copy(Xt).multiplyScalar(G).floor(),wt=Kt;if(mt!==0&&(ot=Z),et.bindFramebuffer(q.FRAMEBUFFER,ot)&&et.drawBuffers(A,ot),et.viewport(F),et.scissor(bt),et.setScissorTest(wt),ht){let Vt=K.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Vt.__webglTexture,mt)}else if(Wt){let Vt=Y;for(let Yt=0;Yt<A.textures.length;Yt++){let Jt=K.get(A.textures[Yt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Yt,Jt.__webglTexture,mt,Vt)}}else if(A!==null&&mt!==0){let Vt=K.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Vt.__webglTexture,mt)}st=-1};function ra(A){let Y=K.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=Bt.textureFormatReadable(A.format),Y.__typeReadable=Bt.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,mt,ot,ht,Wt,jt,Vt=0){if(!(A&&A.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=K.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){et.bindFramebuffer(q.FRAMEBUFFER,Yt);try{let Jt=A.textures[Vt],he=Jt.format,we=Jt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Vt);let ee=ra(Jt);if(ee.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-ot&&mt>=0&&mt<=A.height-ht&&q.readPixels(Y,mt,ot,ht,Et.convert(he),Et.convert(we),Wt)}finally{let Jt=vt!==null?K.get(vt).__webglFramebuffer:null;et.bindFramebuffer(q.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(A,Y,mt,ot,ht,Wt,jt,Vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=K.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(Y>=0&&Y<=A.width-ot&&mt>=0&&mt<=A.height-ht){et.bindFramebuffer(q.FRAMEBUFFER,Yt);let Jt=A.textures[Vt],he=Jt.format,we=Jt.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Vt);let ee=ra(Jt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Te),q.bufferData(q.PIXEL_PACK_BUFFER,Wt.byteLength,q.STREAM_READ),q.readPixels(Y,mt,ot,ht,Et.convert(he),Et.convert(we),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let $e=vt!==null?K.get(vt).__webglFramebuffer:null;et.bindFramebuffer(q.FRAMEBUFFER,$e);let qe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await sp(q,qe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Te),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Wt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Te),q.deleteSync(qe),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,mt=0){let ot=Math.pow(2,-mt),ht=Math.floor(A.image.width*ot),Wt=Math.floor(A.image.height*ot),jt=Y!==null?Y.x:0,Vt=Y!==null?Y.y:0;xt.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,mt,0,0,jt,Vt,ht,Wt),et.unbindTexture()},this.copyTextureToTexture=function(A,Y,mt=null,ot=null,ht=0,Wt=0){let jt,Vt,Yt,Jt,he,we,ee,Te,$e,qe=A.isCompressedTexture?A.mipmaps[Wt]:A.image;if(mt!==null)jt=mt.max.x-mt.min.x,Vt=mt.max.y-mt.min.y,Yt=mt.isBox3?mt.max.z-mt.min.z:1,Jt=mt.min.x,he=mt.min.y,we=mt.isBox3?mt.min.z:0;else{let Ee=Math.pow(2,-ht);jt=Math.floor(qe.width*Ee),Vt=Math.floor(qe.height*Ee),A.isDataArrayTexture?Yt=qe.depth:A.isData3DTexture?Yt=Math.floor(qe.depth*Ee):Yt=1,Jt=0,he=0,we=0}ot!==null?(ee=ot.x,Te=ot.y,$e=ot.z):(ee=0,Te=0,$e=0);let Ye=Et.convert(Y.format),yn=Et.convert(Y.type),Qt;Y.isData3DTexture?(xt.setTexture3D(Y,0),Qt=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(xt.setTexture2DArray(Y,0),Qt=q.TEXTURE_2D_ARRAY):(xt.setTexture2D(Y,0),Qt=q.TEXTURE_2D),et.activeTexture(q.TEXTURE0),et.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),et.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),et.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let wn=et.getParameter(q.UNPACK_ROW_LENGTH),De=et.getParameter(q.UNPACK_IMAGE_HEIGHT),Ki=et.getParameter(q.UNPACK_SKIP_PIXELS),In=et.getParameter(q.UNPACK_SKIP_ROWS),Bi=et.getParameter(q.UNPACK_SKIP_IMAGES);et.pixelStorei(q.UNPACK_ROW_LENGTH,qe.width),et.pixelStorei(q.UNPACK_IMAGE_HEIGHT,qe.height),et.pixelStorei(q.UNPACK_SKIP_PIXELS,Jt),et.pixelStorei(q.UNPACK_SKIP_ROWS,he),et.pixelStorei(q.UNPACK_SKIP_IMAGES,we);let zi=A.isDataArrayTexture||A.isData3DTexture,Mi=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let Ee=K.get(A),on=K.get(Y),vn=K.get(Ee.__renderTarget),Ke=K.get(on.__renderTarget);et.bindFramebuffer(q.READ_FRAMEBUFFER,vn.__webglFramebuffer),et.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let nn=0;nn<Yt;nn++)zi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,K.get(A).__webglTexture,ht,we+nn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,K.get(Y).__webglTexture,Wt,$e+nn)),q.blitFramebuffer(Jt,he,Jt+jt,he+Vt,ee,Te,ee+jt,Te+Vt,q.DEPTH_BUFFER_BIT,q.NEAREST);et.bindFramebuffer(q.READ_FRAMEBUFFER,null),et.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ht!==0||A.isRenderTargetTexture||K.has(A)){let Ee=K.get(A),on=K.get(Y);et.bindFramebuffer(q.READ_FRAMEBUFFER,P),et.bindFramebuffer(q.DRAW_FRAMEBUFFER,$);for(let vn=0;vn<Yt;vn++)zi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ee.__webglTexture,ht,we+vn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ee.__webglTexture,ht),Mi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,on.__webglTexture,Wt,$e+vn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,on.__webglTexture,Wt),ht!==0?q.blitFramebuffer(Jt,he,Jt+jt,he+Vt,ee,Te,ee+jt,Te+Vt,q.COLOR_BUFFER_BIT,q.NEAREST):Mi?q.copyTexSubImage3D(Qt,Wt,ee,Te,$e+vn,Jt,he,jt,Vt):q.copyTexSubImage2D(Qt,Wt,ee,Te,Jt,he,jt,Vt);et.bindFramebuffer(q.READ_FRAMEBUFFER,null),et.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Mi?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Qt,Wt,ee,Te,$e,jt,Vt,Yt,Ye,yn,qe.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Qt,Wt,ee,Te,$e,jt,Vt,Yt,Ye,qe.data):q.texSubImage3D(Qt,Wt,ee,Te,$e,jt,Vt,Yt,Ye,yn,qe):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Wt,ee,Te,jt,Vt,Ye,yn,qe.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Wt,ee,Te,qe.width,qe.height,Ye,qe.data):q.texSubImage2D(q.TEXTURE_2D,Wt,ee,Te,jt,Vt,Ye,yn,qe);et.pixelStorei(q.UNPACK_ROW_LENGTH,wn),et.pixelStorei(q.UNPACK_IMAGE_HEIGHT,De),et.pixelStorei(q.UNPACK_SKIP_PIXELS,Ki),et.pixelStorei(q.UNPACK_SKIP_ROWS,In),et.pixelStorei(q.UNPACK_SKIP_IMAGES,Bi),Wt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Qt),et.unbindTexture()},this.initRenderTarget=function(A){K.get(A).__webglFramebuffer===void 0&&xt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?xt.setTextureCube(A,0):A.isData3DTexture?xt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?xt.setTexture2DArray(A,0):xt.setTexture2D(A,0),et.unbindTexture()},this.resetState=function(){H=0,j=0,vt=null,et.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Yp={type:"change"},ju={type:"start"},Kp={type:"end"},Jc=new Rs,Zp=new oi,LM=Math.cos(70*hn.DEG2RAD),Pn=new U,Qn=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ju=1e-6,jc=class extends uo{constructor(t,e=null){super(t,e),this.state=Ve.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ds.ROTATE,MIDDLE:Ds.DOLLY,RIGHT:Ds.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new fn,this._lastTargetPosition=new U,this._quat=new fn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xr,this._sphericalDelta=new Xr,this._scale=1,this._panOffset=new U,this._rotateStart=new Ht,this._rotateEnd=new Ht,this._rotateDelta=new Ht,this._panStart=new Ht,this._panEnd=new Ht,this._panDelta=new Ht,this._dollyStart=new Ht,this._dollyEnd=new Ht,this._dollyDelta=new Ht,this._dollyDirection=new U,this._mouse=new Ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NM.bind(this),this._onPointerDown=DM.bind(this),this._onPointerUp=UM.bind(this),this._onContextMenu=VM.bind(this),this._onMouseWheel=BM.bind(this),this._onKeyDown=zM.bind(this),this._onTouchStart=kM.bind(this),this._onTouchMove=GM.bind(this),this._onMouseDown=FM.bind(this),this._onMouseMove=OM.bind(this),this._interceptControlDown=HM.bind(this),this._interceptControlUp=WM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yp),this.update(),this.state=Ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Pn.copy(e).sub(this.target),Pn.applyQuaternion(this._quat),this._spherical.setFromVector3(Pn),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qn:n>Math.PI&&(n-=Qn),s<-Math.PI?s+=Qn:s>Math.PI&&(s-=Qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pn.setFromSpherical(this._spherical),Pn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Pn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Jc.origin.copy(this.object.position),Jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jc.direction))<LM?this.object.lookAt(this.target):(Zp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jc.intersectPlane(Zp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ju||this._lastTargetPosition.distanceToSquared(this.target)>Ju?(this.dispatchEvent(Yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qn/60*this.autoRotateSpeed*t:Qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pn.setFromMatrixColumn(e,0),Pn.multiplyScalar(-t),this._panOffset.add(Pn)}_panUp(t,e){this.screenSpacePanning===!0?Pn.setFromMatrixColumn(e,1):(Pn.setFromMatrixColumn(e,0),Pn.crossVectors(this.object.up,Pn)),Pn.multiplyScalar(t),this._panOffset.add(Pn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pn.copy(s).sub(this.target);let r=Pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function DM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function UM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kp),this.state=Ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function FM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ve.DOLLY;break;case Ds.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ve.ROTATE}break;case Ds.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(ju)}function OM(i){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function BM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(i.preventDefault(),this.dispatchEvent(ju),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kp))}function zM(i){this.enabled!==!1&&this._handleKeyDown(i)}function kM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1){this.state=Ve.NONE;break}this._handleTouchStartRotate(i),this.state=Ve.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1){this.state=Ve.NONE;break}this._handleTouchStartPan(i),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ve.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(ju)}function GM(i){switch(this._trackPointer(i),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ve.NONE}}function VM(i){this.enabled!==!1&&i.preventDefault()}function HM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var yi=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;function $p(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Gt("#02b4f5")},uC2:{value:new Gt("#f8fafc")},uC3:{value:new Gt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Gt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function Jp(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function jp(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function Qp(i){return new Ce({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function tm(i,t,e){return new Ce({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Fs=w0(nm(),1),im={flow:0,crowd:1,chart:2,lyric:3,vj:4},XM=["flow","crowd","chart","lyric","vj"],sm={cut:0,glitch:1,flash:2,wipe:3,fade:4},qM=[0,280,420,480,700],YM={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},th=16,sr='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',ZM=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Ao=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function am({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:a}){let o=[],l=new $s(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new ze(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:th},()=>new ze(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=rm(.6,!0,l),d=rm(5,!1,l),u=JM(O=>{c.uPopTex.value=O}),f=jM(O=>{c.uYouTex.value=O}),m=!1,v=!1;function p(){m||(m=!0,c.uIcons.value=QM())}function g(O,J,tt){let Nt=tt.w/tt.h,Ut=Nt<1?h:d,Ft=new Ce({uniforms:{...e,...c,uLyTex:Ut.u.tex,uLyG:Ut.u.g,uLyN:Ut.u.n,uLyS:Ut.u.s,uLyT:Ut.u.t,uFrame:{value:new ze(0,0,1,1)},uGAsp:{value:Nt},uAsp:{value:Nt},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:J==="side"||J==="wall"?1:0},uDots:{value:J==="side"?0:1},uSeed:{value:o.length*1.7}},vertexShader:e1,fragmentShader:n1});O.material=Ft,O.layers.set(2);let Tt={mesh:O,mat:Ft,role:J,typo:Ut,side:tt.side||(tt.x>.5?"R":"L"),w:tt.w,h:tt.h,x:tt.x,y:tt.y,group:tt.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return o.push(Tt),Ft}function S(){let O=new Map;for(let tt of o)tt.group&&(O.has(tt.group)||O.set(tt.group,[]),O.get(tt.group).push(tt));for(let tt of O.values()){let Nt=Math.min(...tt.map(St=>St.x-St.w/2)),Ut=Math.max(...tt.map(St=>St.x+St.w/2)),Ft=Math.min(...tt.map(St=>St.y-St.h/2)),Tt=Math.max(...tt.map(St=>St.y+St.h/2));for(let St of tt)St.mat.uniforms.uFrame.value.set((St.x-St.w/2-Nt)/(Ut-Nt),(St.y-St.h/2-Ft)/(Tt-Ft),St.w/(Ut-Nt),St.h/(Tt-Ft)),St.mat.uniforms.uGAsp.value=(Ut-Nt)/(Tt-Ft)}for(let tt of o)tt.mat.uniforms.uMirror.value=!tt.group&&tt.x>.5?1:0,tt.delay=tt.role==="side"?0:Math.min(260,Math.abs(tt.x)*5);let J=o.find(tt=>tt.role==="side");c.uCrowdAsp.value=pt.aspect=J?J.w/J.h:.6,pt.updateProjectionMatrix()}let b=null,y=[],M=null,T={},x="",w="";function D(O){if(!O||!O.lines){b=null,y=[],M=null,B=null;return}M={lines:O.lines,beat:O.beat||null,climax:O.climax!=null?+O.climax:null,ballad:!!O.ballad},b=Fs.default.plan(M,{dur:O.dur}),y=Fs.default.notes(M,b.dur);let J=M.beat?60/M.beat[0]:0;c.uSpan.value=J?Math.min(3.2,Math.max(1.6,4*J)):2.5,B=null}function R(O){O=O||{},O.cues&&(T=O.cues),O.youTitle!=null&&(x=O.youTitle,v=!0),O.you!=null&&(w=O.you,v=!0),c.uYouAsp.value=f.asp,vt=""}let L="",V=0,Z=4,P="",$=null,H=!1,j=!1,vt="",st=!1,dt="",F=-1e9;function bt(){if(!$||!H&&!j)return;let O=!1,J=!1;for(let tt=0;tt<o.length;tt++){let Nt=o[tt];(Nt.cur.m==="lyric"||Nt.trDur&&Nt.from.m==="lyric")&&(Nt.typo===h?O=!0:J=!0)}H&&O&&(h.draw($.text,$.sub,$.style),H=!1),j&&J&&(d.draw($.text,$.sub,$.style),j=!1)}function wt(O){if(O&&O.line){let J=(O.idx!=null?O.idx:"")+"|"+O.line+"|"+(O.sub||"");if(J!==L){L=J,P=O.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let tt=M&&O.idx!=null&&M.lines[O.idx];V=tt?tt.t:0,Z=tt?Math.max(.8,Fs.default.lineEnd(M,O.idx,b?b.dur:1e9)-tt.t):4;let Nt=M&&(M.ballad||Fs.default.kindOf(tt)==="listen"),Ut=n||Nt?3:Math.floor(Ao((O.idx||0)*13+5)*3);$={text:P,sub:O.sub||"",style:Ut},H=!0,j=!0,bt()}}st=!!(O&&O.pop),st&&it(O.pop,O.popLabel||"",1)}function it(O,J,tt){let Nt=O+"|"+J+"|"+tt;Nt!==vt&&(vt=Nt,dt=O,u.draw(O,J),c.uPopDim.value=tt,tt>=1&&(F=performance.now()))}let pt=new An(60,.6,.5,900);pt.layers.set(0),pt.layers.enable(3);let gt=null,Ot=0,G=0,Ct=0,kt=-1e9,Rt=0,Xt=0,Kt=16.7,zt="",ie=0,fe=8,ge=0,ce=!1,_e=!1,ne=new U,Pe=new U,Re=new U,Ae=new U,q=new U,xe=a&&a.cage?new U(a.cage.x,a.cage.y,a.cage.z):new U(0,5,(a?a.front:-20)-8),ye=null,Bt=null;function et(){return Bt||(Bt=new xi(new li({map:t1(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:Ge})),Bt.layers.set(3),Bt.visible=!!ye,Bt.scale.set(2.2,2.2,1),ye&&Bt.position.copy(Ae),t.add(Bt),Bt)}function k(O){ye=O||null,O&&Ae.set(O.x,O.y+1.25,O.z),Bt&&(Bt.visible=!!O,O&&Bt.position.copy(Ae))}let K=r.length?Array.from({length:6},(O,J)=>r[Math.floor(Ao(J*97+11)*r.length)]):[];function xt(O,J,tt){let Nt=a,Ut=(Nt.front+Nt.back)/2,Ft=Nt.back-Nt.front,Tt=Nt.width,St=qt=>ZM(Math.min(1,Math.max(0,qt))),$t=60;if(O==="cageLow"){let qt=ge>.5?1:-1,se=St(J/Math.max(3.5,tt));ne.set(xe.x+qt*(3.2-se*1.4),xe.y-.6+se*.4,xe.z+6.5-se*1.2),Pe.set(xe.x,xe.y+1.65,xe.z),$t=40-6*se}else if(O==="cageOrbit"){let qt=ge>.5?1:-1,se=qt*(.42+J*.09),re=7.4;ne.set(xe.x+Math.sin(se)*re,xe.y+1.4+Math.sin(J*.25)*.35,xe.z+Math.cos(se)*re),Pe.set(xe.x,xe.y+1.55,xe.z),$t=38}else if(O==="bandLow"){let qt=ge>.5?1:-1,se=St(J/Math.max(4,tt));ne.set(qt*(8.5-se*5),Nt.top+1.35,Nt.front-.6),Pe.set(-qt*3.5,Nt.top+1.9,xe.z+2.5),$t=44}else if(O==="crane"){let qt=St(J/3.5);ne.set(Math.sin(J*.12)*4,Nt.top+3+(Nt.truss+6-Nt.top-3)*qt,Nt.front-1-4*qt),Pe.set(0,0,Nt.front+Ft*(.35+.15*qt)),$t=72-8*qt}else if(O==="low"){let qt=ge>.5?1:-1;ne.set(qt*(5+J*.4),1.25,Nt.front+1.2),Pe.set(-qt*(2+J*.6),2.4,Nt.front+Math.min(28,Ft*.4)),$t=74}else if(O==="push"&&K.length){let qt=K[Math.floor(ge*K.length)],se=St(J/Math.max(4,tt));ne.set(qt.x*.15,Nt.top+2.6+se*.5,Nt.front+.5+3*se),Pe.set(qt.x,qt.y+1.2,qt.z),$t=46-18*se}else{let qt=Math.sin(ge*6.28+J*.16);ne.set(0,Nt.top+2.4,Nt.front+.6),Pe.set(qt*Tt*.32,2.5+Ft*.04,Ut),$t=58}if(O==="you"&&ye){xt("pan",J,tt),q.copy(Pe);let qt=St((J-.6)/1.1),se=St((J-1.2)/1.8),re=ne.distanceTo(Ae);return Pe.lerpVectors(q,Ae,qt),$t=58+(2*Math.atan(3.5/re)*180/Math.PI-58)*se,E=se,$t}return $t}let E=0;function _(O,J,tt){let Nt=Math.max(0,J-ie);E=0;let Ut=xt(zt,n?4:Nt,fe);if(n||(ne.x+=Math.sin(O*.0011)*.05,ne.y+=Math.sin(O*.0017)*.04+tt*.04,Pe.x+=Math.sin(O*7e-4)*.15),pt.position.copy(ne),pt.fov=Ut,pt.updateProjectionMatrix(),pt.lookAt(Pe),zt==="you"&&ye&&E>.05){(v||!f.ready())&&(v=!1,f.draw(x,w)),Re.copy(Ae).project(pt);let Ft=Re.z<1&&Math.abs(Re.x)<1.2&&Math.abs(Re.y)<1.2;c.uYou.value.set((Re.x+1)/2,(Re.y+1)/2,E,Ft?1:0)}else c.uYou.value.w=0}let z=["cageLow","cageOrbit","bandLow"],B=null,W=null,yt=-1;function At(O,J){let tt=O.role==="side"?O.side==="R"?J.R:J.L:J.looks&&J.looks[O.role]||{m:"flow"};return!_e&&tt.m==="chart"&&(O.role==="side"?tt=O.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:O.role==="wall"?tt={m:"vj",vj:2}:O.role==="riser"?tt={m:"vj",vj:0}:tt={m:"flow"}),tt}function nt(O){if(!O)return"";if(!_e&&O.type==="chart")return z[Math.floor(Ao(Math.round(O.t0*10)+17)*z.length)];if(!_e&&O.cam&&O.cam!=="you"&&O.cam!=="crane"){let J=Ao(Math.round(O.t0*10)+29);if(J<.55)return z[Math.floor(J/.55*z.length)]}return O.cam||""}function Q(O,J,tt){W=O;let Nt=nt(O);Nt&&(zt!==Nt||ie!==O.t0)&&(zt=Nt,ie=O.t0,fe=O.t1-O.t0,ge=Ao(Math.round(O.t0*10)+3)),Nt||(zt="");let Ut=sm[O.tr]||0;n&&Ut&&(Ut=sm.fade);for(let Ft of o){let Tt=At(Ft,O);if(Tt.m===Ft.cur.m&&(Tt.vj||0)===(Ft.cur.vj||0))continue;Ft.from=Ft.cur,Ft.cur=Tt;let St=Ft.mat.uniforms;St.uModeA.value=im[Ft.from.m],St.uVjA.value=Ft.from.vj||0,St.uModeB.value=im[Tt.m],St.uVjB.value=Tt.vj||0,St.uTrType.value=Ut,Ft.trAt=J,Ft.trDur=qM[Ut],St.uTr.value=Ft.trDur?0:1}}function _t(O){_e=!!O,_e&&p(),B=null}function I(O,J,tt,Nt){let Ut=tt&&tt.t!=null?tt.t:O/1e3,Ft,Tt;Nt?b&&tt?(yt=Fs.default.at(b,Ut),Ft=b.segs[yt],Tt="b"+yt):(Ft=Fs.default.idle(O/1e3),Tt="i"+Ft.key,yt=-1):(Ft=Fs.default.standby(),Tt="standby"),Tt!==B&&(B=Tt,Q(Ft,O,Ut));for(let re of o){if(!re.trDur)continue;let an=(O-re.trAt-re.delay)/re.trDur;re.mat.uniforms.uTr.value=Math.min(1,Math.max(0,an)),an>=1&&(re.trDur=0)}ce=o.some(re=>re.cur.m==="crowd"||re.trDur&&re.from.m==="crowd"),ce?(et(),_(O,b&&tt?Ut:O/1e3,tt&&tt.hit||0)):c.uYou.value.w=0;let St=M&&M.beat;c.uBeatX.value=St?(Ut-St[1])/(60/St[0]):-1,c.uBeatP.value=St?60/St[0]:.5;let $t=0,qt=null;if(y.length&&b&&tt){let re=0,an=y.length;for(;re<an;){let mn=re+an>>1;y[mn].t+y[mn].len<Ut-.35?re=mn+1:an=mn}for(let mn=re;mn<y.length&&$t<th;mn++){let bn=y[mn];if(bn.t>Ut+c.uSpan.value*1.05)break;c.uNotes.value[$t++].set(bn.t-Ut,YM[bn.kind]||0,bn.len,bn.first?1:0),!qt&&bn.t>Ut&&(qt=bn)}}c.uNoteN.value=$t,!st&&qt&&T[qt.kind]&&it(qt.kind==="call"&&qt.label?qt.label:T[qt.kind],"NEXT",.55);let se=st?1:qt?.85:0;c.uPop.value+=(se-c.uPop.value)*Math.min(1,J*(se>c.uPop.value?12:5)),!n&&st&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(O-F)/300))),bt(),h.u.t.value.x=d.u.t.value.x=b&&tt?Ut-V:99,h.u.t.value.y=d.u.t.value.y=Z}let X=new Wi,ct=new me,Lt=new U,Et=s?[160,240,360]:[160,240,360,480,640];function It(O,J,tt,Nt){if(Kt+=((tt||16.7)-Kt)*.08,!ce)return;ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(ct);let Ut=0;for(let St of o){if(St.cur.m!=="crowd"&&!(St.trDur&&St.from.m==="crowd"))continue;St.mesh.getWorldPosition(Lt),St.mesh.geometry.boundingSphere||St.mesh.geometry.computeBoundingSphere();let $t=St.mesh.geometry.boundingSphere.radius*Math.max(St.mesh.scale.x,St.mesh.scale.y);if(!X.intersectsSphere({center:Lt,radius:$t}))continue;let qt=Math.max(1,O.position.distanceTo(Lt));Ut=Math.max(Ut,St.h/(2*qt*Math.tan(O.fov*Math.PI/360))*J)}if(Ut<24)return;let Ft=Et.find(St=>St>=Ut*1.1)||Et[Et.length-1];if(Ft!==G&&(G=Ft,Ct=Nt),!gt||Ft!==Ot&&Nt-Ct>1e3){Ot=Ft;let St=Math.round(Ot*c.uCrowdAsp.value);gt?gt.setSize(St,Ot):(gt=new Kn(St,Ot,{minFilter:Fn,magFilter:Fn,depthBuffer:!0}),c.uCrowd.value=gt.texture)}if(Xt=Kt<18?s?20:30:Kt<24?s?15:24:Kt<33?12:8,Ut<140&&(Xt=Math.min(Xt,15)),Nt-kt<1e3/Xt-2)return;kt=Nt;let Tt=i.getRenderTarget();i.setRenderTarget(gt),i.render(t,pt),i.setRenderTarget(Tt),Rt++}function Dt(O){c.uLvl.value=O}let oe=()=>c.uLvl.value;function lt(){let O=tt=>o.filter(Nt=>Nt.role===tt),J={};for(let tt of o)tt.role!=="side"&&!(tt.role in J)&&(J[tt.role]=tt.cur.m+(tt.cur.m==="vj"?tt.cur.vj:""));return{seg:yt,type:W?W.type:"",cam:zt,chartMode:_e,side:O("side").map(tt=>tt.cur.m+(tt.cur.m==="vj"?tt.cur.vj:"")),roles:J,count:o.length,tr:o.map(tt=>+tt.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:Rt,hz:Xt,res:gt?[gt.width,gt.height]:null},notes:c.uNoteN.value,pop:dt,popLvl:+c.uPop.value.toFixed(2),lyric:P,segs:b?b.segs.length:0,board:b?b.segs.map(tt=>[+tt.t0.toFixed(2),tt.type,tt.cam]):null}}function Mt(){gt&&(gt.dispose(),gt=null),h.dispose(),d.dispose(),u.dispose(),f.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),Bt&&(Bt.material.map&&Bt.material.map.dispose(),Bt.material.dispose(),t.remove(Bt),Bt=null);for(let O of o)O.mat.dispose()}return{add:g,finalize:S,setSong:D,setInfo:R,setLine:wt,setSeat:k,setLevel:Dt,level:oe,setChartMode:_t,update:I,render:It,state:lt,dispose:Mt,MODE_NAME:XM}}function Eo(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var KM=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),$M=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function rm(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,a=null,o=null,l={tex:{value:e},g:{value:new ze(1,1,0,0)},n:{value:new ze(0,0,0,0)},s:{value:new U(n,s,t?1:0)},t:{value:new ze(99,4,0,0)}};function c(){o||([r,a]=Eo(n,s),o=new Qe(r),o.anisotropy=4,l.tex.value=o)}function h(f){let m=f.trim().split(/\s+/).filter(Boolean),v=Array.from(m.join("")),p=v.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(x=>Array.from(x).length))<=11)return m.map(x=>Array.from(x));let y=p<=7?1:p<=16?2:p<=27?3:4,M=Math.ceil(p/y),T=[];for(let x=0;x<p;x+=M)T.push(v.slice(x,x+M));return T}if(p<=12||m.length<2&&p<=16)return[v];let g=Math.ceil(p/2),S=0,b=1e9;for(let y=0;y<m.length-1;y++)S+=Array.from(m[y]).length,Math.abs(S-p/2)<b&&(b=Math.abs(S-p/2),g=S);return b>p*.25&&(g=Math.ceil(p/2)),[v.slice(0,g),v.slice(g)]}function d(f,m,v){c(),a.clearRect(0,0,n,s);let p=h(f).slice(0,4),g=p.reduce((T,x)=>T+x.length,0),S=Math.max(1,...p.map(T=>T.length)),b,y,M;if(t?(b=Math.min(s*.8/S,n*.9/(p.length*1.16),n*.42),y=b*1.16,M=s*.06):(b=Math.min(s*.66/p.length/1.1,n*.94/S),y=b*1.1,M=Math.max(s*.04,(s*.8-p.length*y)/2+(y-b)/2)),a.textAlign="center",a.textBaseline="middle",a.font=`800 ${Math.round(b*.86)}px ${sr}`,a.fillStyle="#fff",p.forEach((T,x)=>T.forEach((w,D)=>{let R,L;t?(R=n/2+(p.length-1)/2*y-x*y,L=M+(D+.5)*b):(R=(n-T.length*b)/2+(D+.5)*b,L=M+x*y+b/2),a.save(),a.translate(R,L),t&&KM.has(w)&&a.rotate(Math.PI/2),t&&$M.has(w)&&a.translate(b*.3,-b*.3),a.fillText(w,0,b*.04),a.restore()})),m){let T=Math.round(t?n*.06:s*.11);for(;a.font=`700 ${T}px ${sr}`,!(a.measureText(m).width<=n*.92||T<=14);)T-=2;a.fillStyle="rgba(226,232,240,.92)",a.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(b,y,M,p.length),l.n.value.set(p[0]?p[0].length:0,p[1]?p[1].length:0,p[2]?p[2].length:0,p[3]?p[3].length:0),l.t.value.z=v,l.t.value.w=g,o.needsUpdate=!0}function u(){o&&(o.dispose(),o=null)}return{u:l,draw:d,dispose:u}}function JM(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=Eo(1024,256),r=new Qe(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let h=150;for(;s.font=`900 ${h}px ${sr}`,!(s.measureText(l).width<=1024*.94||h<=40);)h-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=h*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${sr}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{tex:r,draw:a,dispose:o}}function jM(i){let n=null,s=null,r=null;function a(l,c){r||([n,s]=Eo(640,200),r=new Qe(n),r.colorSpace=Le,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let h=40;s.beginPath(),s.moveTo(h,8),s.arcTo(632,8,632,192,h),s.arcTo(632,192,8,192,h),s.arcTo(8,192,8,8,h),s.arcTo(8,8,632,8,h),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${sr}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${sr}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function o(){r&&(r.dispose(),r=null)}return{draw:a,ready:()=>!!r,asp:640/200,dispose:o}}function QM(){let[t,e]=Eo(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,a,o=78)=>{e.font=`${o}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,a*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${sr}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new Qe(t);return s.colorSpace=Le,s}function t1(){let[i,t]=Eo(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Qe(i);return n.colorSpace=Le,n}var e1=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,n1=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${th}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${th}; i++) {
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
  }`;var i1=()=>{};function om(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Me(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=u;s.setAttribute("aSeed",new ke(r,1));let a=new Ce({uniforms:{...i},transparent:!0,depthWrite:!1,blending:Ge,side:Ze,vertexShader:`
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
      }`}),o=new Sn(s,a,Math.max(1,n));o.count=n;let l=new me,c=new U,h=new fn,d=new U;for(let u=0;u<n;u++){let f=e[u];l.compose(c.set(f.x,f.y,f.z),h,d.set(f.sx,f.sy,1)),o.setMatrixAt(u,l)}return o.instanceMatrix.needsUpdate=!0,o.renderOrder=3,o.frustumCulled=!1,o.raycast=i1,o}function lm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var s1={truss:24,mh:30,up:22,follow:40},r1={truss:.3,mh:.4,up:.24,follow:.32},a1={truss:[.1,2.2],mh:[.04,.55],up:[.05,.9],follow:[.12,1.3]},o1={truss:.55,mh:.6,up:.4},l1=new Gt("#fff3df"),c1=new Gt("#eef2ff"),cm=()=>{};function hm(i,t,e,{scale:n=1}={}){let s=Object.fromEntries(Object.entries(s1).map(([F,bt])=>[F,bt*n])),r=[],a=[];for(let F of["truss","mh","up","follow"]){let bt=e[F]||0;for(let wt=0;wt<bt;wt++){let it=r.length,pt=F!=="follow"?a.length:-1;pt>=0&&a.push(it),r.push({position:new U,userData:{kind:F,i:wt,n:bt,side:wt%2?1:-1,ph:wt*1.7,col:wt%3,idx:it,lensIdx:pt}})}}let o=r.length,l=a.length,c=new pn(1,1,1,28,1,!0);c.translate(0,-.5,0);let h=new Float32Array(o*4),d=new Float32Array(o*3),u=new Float32Array(o*2);for(let F=0;F<o;F++){let{kind:bt}=r[F].userData,[wt,it]=a1[bt];h[F*4]=wt,h[F*4+1]=it*n,h[F*4+2]=s[bt],h[F*4+3]=r1[bt],u[F*2]=s[bt],u[F*2+1]=.5}let f=new ke(d,3),m=new ke(u,2);c.setAttribute("aGeom",new ke(h,4)),c.setAttribute("aCol",f),c.setAttribute("aDyn",m);let v=new Ce({uniforms:{...t},transparent:!0,depthWrite:!1,blending:Ge,side:Ze,vertexShader:`
      attribute vec4 aGeom;
      attribute vec3 aCol;
      attribute vec2 aDyn;
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
      varying vec3 vCol; varying float vI; varying float vK;
      void main() {
        float t = -position.y;
        float curLen = aDyn.x;
        float r = mix(aGeom.x, aGeom.y, t);
        vec3 p = vec3(position.x * r, position.y * curLen, position.z * r);
        vec3 ln = normalize(vec3(normal.x, (aGeom.y - aGeom.x) / max(curLen, 0.01), normal.z));
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
        vT = t;
        vN = normalize(normalMatrix * (mat3(instanceMatrix) * ln));
        vV = normalize(-mv.xyz);
        vD = -mv.z;
        vCol = aCol;
        vI = aDyn.y;
        vK = aGeom.w;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vT; varying vec3 vN; varying vec3 vV; varying float vD;
      varying vec3 vCol; varying float vI; varying float vK;
      ${yi}
      void main() {
        float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.8);
        float a = vI * vK * f * pow(1.0 - vT, 1.3) * smoothstep(0.0, .03, vT) * mix(.45, 1.0, fogK(vD));
        gl_FragColor = vec4(vCol, a);
      }`}),p=new Sn(c,v,Math.max(1,o));p.count=o,p.frustumCulled=!1,p.raycast=cm,o>0&&i.add(p);let g=new Me(1,1),S=new Float32Array(Math.max(1,l)*3),b=new Float32Array(Math.max(1,l)),y=new ke(S,3),M=new ke(b,1);g.setAttribute("aCol",y),g.setAttribute("aI",M);let T=new Ce({transparent:!0,depthWrite:!1,blending:Ge,vertexShader:`
      attribute vec3 aCol;
      attribute float aI;
      varying vec2 vUv; varying vec3 vCol; varying float vI;
      void main() {
        vUv = uv; vCol = aCol; vI = aI;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vCol; varying float vI;
      void main() {
        float r = length(vUv - .5) * 2.0;
        float core = smoothstep(.42, .28, r), halo = exp(-r * r * 7.0);
        gl_FragColor = vec4(mix(vCol, vec3(1.0), core * .65), (core * .8 + halo * .45) * vI);
      }`}),x=new Sn(g,T,Math.max(1,l));x.count=l,x.renderOrder=3,x.frustumCulled=!1,x.raycast=cm,l>0&&i.add(x);let w=new U,D=new U,R=new me,L=new fn,V=new U(1,1,1),Z=new Gt;function P(){let F=Math.sqrt(n);for(let bt=0;bt<l;bt++){let wt=r[a[bt]],{kind:it}=wt.userData,pt=o1[it]*F;w.copy(wt.position).add(D.set(0,it==="truss"?-.3:0,.3)),R.compose(w,L,D.set(pt,pt,pt)),x.setMatrixAt(bt,R)}l>0&&(x.instanceMatrix.needsUpdate=!0)}function $(F){for(let bt=0;bt<o;bt++){let{kind:wt,i:it,col:pt,lensIdx:gt}=r[bt].userData;wt==="follow"?Z.copy(l1):wt==="mh"&&it%3!==1?Z.copy(c1):Z.set(F[pt%F.length]),d[bt*3]=Z.r,d[bt*3+1]=Z.g,d[bt*3+2]=Z.b,gt>=0&&(S[gt*3]=Z.r,S[gt*3+1]=Z.g,S[gt*3+2]=Z.b)}f.needsUpdate=!0,l>0&&(y.needsUpdate=!0)}let H=new U,j=new fn,vt=new U(0,-1,0),st=new U;function dt(F,{floorY:bt,follow:wt,fk:it=0}){for(let pt=0;pt<o;pt++){let gt=r[pt],{kind:Ot,side:G,ph:Ct,i:kt,n:Rt,lensIdx:Xt}=gt.userData,Kt=s[Ot],zt=.5;if(Ot==="truss"){let ie=G*(.15+.25*Math.sin(F.t*.31+Ct))+Math.sin(F.swing*Math.PI*.5+Ct)*.06,fe=.35+.35*(.5+.5*Math.sin(F.t*.23+Ct*1.3))+F.raise*.2;H.set(Math.sin(ie)*Math.sin(fe),-Math.cos(fe),Math.cos(ie)*Math.sin(fe)).normalize(),Kt=Math.min(1.4,(gt.position.y-bt)/-H.y/s.truss)*s.truss,zt=.55+F.hit*.6+F.raise*.5}else if(Ot==="mh"){let ie=(kt-(Rt-1)/2)/((Rt-1)/2),fe=kt%2?1:-1,ge=.5+.5*Math.sin(F.t*.45+Math.floor(kt/2)*.7),ce=fe*(.16+.34*ge)+ie*.12+Math.sin(F.swing*Math.PI+kt)*.04,_e=.08+.14*(.5+.5*Math.sin(F.t*.3+Ct))+F.raise*.45;H.set(Math.sin(ce),Math.cos(ce)*Math.cos(_e),Math.sin(_e)).normalize(),zt=.35+F.hit*1+F.raise*.45+it*.3}else if(Ot==="up"){let fe=(kt-(Rt-1)/2)/((Rt-1)/2)*(.32+.18*Math.sin(F.t*.4))+Math.sin(F.swing*Math.PI+kt*.4)*.1,ge=.12+F.raise*.4+.06*Math.sin(F.t*.5+Ct);H.set(Math.sin(fe),Math.cos(fe)*Math.cos(ge),Math.sin(ge)).normalize(),zt=.45+F.hit*.9+F.raise*.4}else wt(gt,F,st),H.subVectors(st,gt.position),Kt=H.length(),H.normalize(),zt=.7+F.raise*.3;j.setFromUnitVectors(vt,H),R.compose(gt.position,j,V),p.setMatrixAt(pt,R),u[pt*2]=Kt,u[pt*2+1]=zt,Xt>=0&&(b[Xt]=zt*(.3+.7*Math.max(0,H.z)))}p.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,l>0&&(M.needsUpdate=!0)}return{beams:r,beamMesh:p,lensMesh:x,placeLenses:P,setColors:$,update:dt}}var um=()=>{},h1=`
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
  }`,u1=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit;
  ${yi}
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
  }`,f1=`
  attribute float aAlt;
  varying float vT; varying float vD; varying float vAlt;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,d1=`
  varying float vT; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2; uniform float uI;
  ${yi}
  void main() {
    vec3 col = mix(uC1, uC2, vAlt);
    float a = uI * pow(1.0 - vT, 1.15) * smoothstep(0.0, 0.02, vT) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(col, a);
  }`;function p1({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),a=Math.max(0,r-s),o=1/0,l=0,c=!1;for(let y=0;y<t.length;y++){let M=t[y];if(M.kind!=="floor")continue;c=!0,M.z<o&&(o=M.z);let T=Math.max(-a,Math.min(a,M.z)),x=Math.hypot(M.x,M.z-T);x>l&&(l=x)}c||(l=s*.84,o=e+5);let h=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),d=Math.min(o-2.2,(e+o)/2),u=Math.max(0,-a-d),f=Math.sqrt(Math.max(1,h*h-u*u)),m=Math.asin(Math.min(.95,u/h)),v=[],p=(y,M,T,x,w,D)=>{for(let R=0;R<D;R++){let L=x+(w-x)*(R/D);v.push([y+Math.cos(L)*T,M+Math.sin(L)*T])}};for(let y=0;y<24;y++)v.push([-f+2*f*y/24,d]);m>.01&&p(0,-a,h,-m,0,10);for(let y=0;y<24;y++)v.push([h,-a+2*a*y/24]);p(0,a,h,0,Math.PI,48);for(let y=0;y<24;y++)v.push([-h,a-2*a*y/24]);m>.01&&p(0,-a,h,Math.PI,Math.PI+m,10);let g=[0];for(let y=0;y<v.length;y++){let M=v[y],T=v[(y+1)%v.length];g.push(g[y]+Math.hypot(T[0]-M[0],T[1]-M[1]))}let S=g[v.length]||1;function b(y){let M=(y%1+1)%1*S,T=0,x=v.length;for(;x-T>1;){let V=T+x>>1;g[V]<=M?T=V:x=V}let w=v[T],D=v[(T+1)%v.length],R=g[T+1]-g[T]||1,L=(M-g[T])/R;return{x:w[0]+(D[0]-w[0])*L,z:w[1]+(D[1]-w[1])*L,yaw:Math.atan2(D[0]-w[0],D[1]-w[1])}}return{rx:h,zFront:d,total:S,at:b}}function fm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:a,trussY:o,zBack:l,venue:c,seats:h=[],fxCfg:d={},mobile:u=!1,reduce:f=!1,silhouetteTex:m,glowTex:v}){let p=d||{},g=new cn;i.add(g);let S=new rn,b=null,y=0;if(p.splitScreen&&s){let{sc:G,pos:Ct}=s,kt=G.w/2+.15,Rt=new En({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),Xt=new Xe({color:"#5fd4ff",transparent:!0,opacity:.8,blending:Ge}),Kt=zt=>{let ie=new cn,fe=new te(new Oe(kt,G.h+.2,.14),Rt);ie.add(fe);let ge=new te(new Me(.18,G.h),Xt);return ge.position.set(-zt*(kt/2-.09),0,.09),ie.add(ge),ie.position.set(Ct.x+zt*(kt/2),Ct.y,Ct.z+.12),t.add(ie),{g:ie,side:zt,x0:Ct.x+zt*(kt/2),travel:kt+1.4}};b={list:[Kt(-1),Kt(1)],seamMat:Xt,doorMat:Rt}}let M={uWater:{value:0}},T=null,x=!1,w=0,D=0;function R(){if(x||!p.water)return;x=!0;let G=new Ce({uniforms:{...e,...M},transparent:!0,depthWrite:!1,blending:Ge,side:Ze,vertexShader:h1,fragmentShader:u1}),Ct=new Me(1,1);Ct.translate(0,.5,0);let kt=u?4:6;T=new Sn(Ct,G,kt);for(let Rt=0;Rt<kt;Rt++){let Xt=(Rt+.5)/kt-.5;S.position.set(Xt*(n.w*.78),n.h,a-.45),S.rotation.set(0,0,0),S.scale.set(2.8,12.5,1),S.updateMatrix(),T.setMatrixAt(Rt,S.matrix)}T.instanceMatrix.needsUpdate=!0,T.visible=!1,T.frustumCulled=!1,T.raycast=um,g.add(T)}let L={uI:{value:0}},V=null,Z=[],P=!1;function $(){if(P||!p.lasers)return;P=!0;let G=u?12:20,Ct=new pn(.035,.18,140,6,1,!0);Ct.translate(0,-70,0);let kt=new Float32Array(G);for(let Xt=0;Xt<G;Xt++){let Kt=Xt/(G-1)*2-1;kt[Xt]=Xt%2?1:0,Z.push({k:Kt,x:Kt*(n.w*.44),y:o-.2,z:r.z+1.5})}Ct.setAttribute("aAlt",new ke(kt,1));let Rt=new Ce({uniforms:{...e,...L},transparent:!0,depthWrite:!1,blending:Ge,side:Ze,vertexShader:f1,fragmentShader:d1});V=new Sn(Ct,Rt,G),V.visible=!1,V.frustumCulled=!1,V.raycast=um,g.add(V)}let H=null,j=!1,vt=!1,st=0,dt=null,F=null,bt=null,wt=p.roam||"";function it(){if(!(j||!wt)){if(j=!0,wt==="balloon"){H=new cn,F=new En({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let G=new te(new so(4.2,20,14),F);G.position.y=6.2,H.add(G),dt=new xi(new li({map:v,color:"#5fd4ff",transparent:!0,opacity:.5,blending:Ge,depthWrite:!1})),dt.scale.set(14,14,1),dt.position.y=6.2,H.add(dt);let Ct=new Xe({color:"#cbd5e1"});for(let[Xt,Kt]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let zt=new te(new pn(.03,.03,3.2,4),Ct);zt.position.set(Xt,2.5,Kt),H.add(zt)}let kt=new te(new Oe(2.1,1.1,2.1),new En({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));kt.position.y=.55,H.add(kt);let Rt=new xi(new li({map:m,transparent:!0,depthWrite:!1}));Rt.scale.set(1.25,2.1,1),Rt.position.set(0,1.55,0),H.add(Rt),H.visible=!1,i.add(H)}else if(wt==="cart"){bt=p1({venue:c,seats:h,front:a,zBack:l}),H=new cn,F=new En({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let G=new te(new Oe(2.2,1.4,3.4),F);G.position.y=.7,H.add(G);let Ct=new te(new Oe(2.35,.16,3.55),new Xe({color:"#7dd3fc"}));Ct.position.y=1.42,H.add(Ct),dt=new xi(new li({map:v,color:"#5fd4ff",transparent:!0,opacity:.45,blending:Ge,depthWrite:!1})),dt.scale.set(8,8,1),dt.position.y=2.4,H.add(dt);let kt=new xi(new li({map:m,transparent:!0,depthWrite:!1}));kt.scale.set(1.25,2.1,1),kt.position.set(0,2.45,0),H.add(kt),H.visible=!1,i.add(H)}}}function pt(G){if(H){if(wt==="balloon"){let Ct=G*Math.PI*2,kt=Math.min(48,c.floor.w*.42),Rt=Math.min(54,(l-a)*.42),Xt=a+Rt+8;H.position.set(Math.sin(Ct)*kt,22+Math.sin(Ct*2)*1.8,Xt-Math.cos(Ct)*Rt)}else if(wt==="cart"&&bt){let Ct=bt.at(G);H.position.set(Ct.x,.05,Ct.z),H.rotation.y=Ct.yaw}}}function gt(G){return wt?(vt=!!G,vt&&(it(),pt(st)),vt):!1}function Ot(G,Ct,kt,Rt){if(b){y+=((Ct?1:0)-y)*Math.min(1,G*(f?40:1.8));let zt=y<.5?2*y*y:1-Math.pow(-2*y+2,2)/2;b.list.forEach(ie=>{ie.g.position.x=ie.x0+ie.side*ie.travel*zt,ie.g.visible=y<.995}),b.seamMat.color.copy(e.uC1.value),b.seamMat.opacity=(1-zt)*(.45+.45*(1-Rt))}let Xt=Ct||Rt<.98;if(p.water&&(Xt||w>.02)){R(),Xt&&e.uFireK.value>.1&&(D=Math.max(D,2.4)),D>0&&(D=Math.max(0,D-G));let Kt=Xt&&kt?Math.max(e.uFireK.value,D>0?Math.min(1,D*.8):0,kt.raise>.65?(kt.raise-.55)*1.6:0):0;w+=(Kt-w)*Math.min(1,G*(Kt>w?7:2.6)),M.uWater.value=w,T&&(T.visible=w>.02)}if(p.lasers&&(Xt||P)){Xt&&$();let Kt=Xt&&kt,zt=kt&&kt.t||0,ie=kt&&kt.hit||0,fe=kt&&kt.raise||0,ge=e.uFireK.value,ce=Kt?hn.clamp(.16+ie*.34+fe*.36+ge*.45,0,.95):0;if(V&&(V.visible=ce>.04,L.uI.value=ce,V.visible)){S.scale.set(1,1,1);for(let _e=0;_e<Z.length;_e++){let ne=Z[_e],Pe=f?0:Math.sin(zt*.9+ne.k*2.2)*.28,Re=-Math.PI*.68-Math.cos(zt*.55+Math.abs(ne.k)*1.6)*.16;S.position.set(ne.x,ne.y,ne.z),S.rotation.set(Re,ne.k*.55+Pe,ne.k*.38),S.updateMatrix(),V.setMatrixAt(_e,S.matrix)}V.instanceMatrix.needsUpdate=!0}}if(wt&&(vt||j)){let Kt=vt&&Xt;if(Kt&&it(),H&&(H.visible=Kt,Kt)){f||(st=(st+G/46)%1),pt(st);let zt=e.uC1.value;F&&F.emissive.copy(zt),dt&&dt.material.color.copy(zt)}}}return{update:Ot,setRoam:gt,triggerWater(){p.water&&(R(),D=2.4)},isRoam:()=>vt&&!!wt,roamKind:()=>wt,state:()=>({doors:b?+y.toFixed(2):null,water:p.water?+w.toFixed(2):null,lasers:V&&V.visible?Z.length:0,roam:vt&&wt?wt:null})}}var m1=`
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
  }`,g1=`
  uniform vec3 uC1; uniform float uFireK;
  varying float vAlpha; varying float vD;
  ${yi}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.82, 0.94, 1.0), 0.55), vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    gl_FragColor = vec4(col, g * vAlpha * fogK(vD));
  }`,x1=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,v1=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer;
  ${yi}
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
  }`,_1=`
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
  }`,y1=`
  uniform vec3 uC1;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u5230\u53D7\u5149\u89D2\u6642\u9583\u767D\u5149
    vec3 silver = vec3(0.82, 0.90, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.45, 0.88, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.65, vec3(1.0, 1.0, 1.0), 0.35 + vGlint * 0.65);
    gl_FragColor = vec4(col, vAlpha * (0.65 + vGlint * 0.35));
  }`,M1=`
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
  }`,S1=`
  varying vec2 vUv; varying float vPhase; varying float vD;
  uniform vec3 uC1; uniform float uTime, uHit, uRaise, uFireK, uHouse;
  ${yi}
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
  }`;function dm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:a,venue:o,mobile:l=!1,reduce:c=!1,glowTex:h}){let d=l?180:380,u=l?140:280,f=!1,m=null,v=null,p=null,g=[],S=null,b=null,y=null,M=null,T=null,x=null,w=null,D=l?1:2,R=99,L=0,V=-99,Z=new Gt,P=new Gt("#ffffff");function $(){f&&(m.visible=!c&&D>=1,v.setDrawRange(0,D>=2?d:Math.round(d*.55)),g[0].visible=D>=1,g[1].visible=D>=2,S.instanceCount=D>=2?u:Math.round(u*.6))}function H(){if(f)return;f=!0;let dt=new cn;i.add(dt);let F=o.floor.w,bt=Math.min(95,Math.abs(a-s)+18),wt=Math.max(16,r+4);v=new dn;let it=new Float32Array(d*3),pt=new Float32Array(d*3),gt=1337,Ot=()=>(gt=gt*16807%2147483647)/2147483647;for(let Bt=0;Bt<d;Bt++)it[Bt*3]=(Ot()-.5)*F*1.15,it[Bt*3+1]=Ot()*wt,it[Bt*3+2]=s-6+Ot()*bt,pt[Bt*3]=Ot(),pt[Bt*3+1]=Ot(),pt[Bt*3+2]=Ot();v.setAttribute("position",new Nn(it,3)),v.setAttribute("aSeed",new Nn(pt,3)),p={uPR:{value:1},uSpan:{value:[F,wt]}};let G=new Ce({uniforms:{...e,...p},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:m1,fragmentShader:g1});m=new Js(v,G),m.frustumCulled=!1,m.layers.set(2),dt.add(m);let Ct=Math.min(F*.95,n.w*1.85),kt=Math.min(36,Math.max(20,bt*.42)),Rt=new Me(Ct,kt);for(let Bt=0;Bt<2;Bt++){let et=new Ce({uniforms:{...e,uLayer:{value:Bt}},transparent:!0,depthWrite:!1,blending:Ge,side:Ze,vertexShader:x1,fragmentShader:v1}),k=new te(Rt,et);k.rotation.x=-Math.PI/2,k.position.set(0,n.h+.35+Bt*1.75,s+kt*.32-4),k.layers.set(2),dt.add(k),g.push(k)}let Xt=new Me(1,1);S=new vi,S.index=Xt.index,S.attributes.position=Xt.attributes.position;let Kt=new Float32Array(u*3),zt=new Float32Array(u*3),ie=new Float32Array(u*4);for(let Bt=0;Bt<u;Bt++){let et=Bt%4-1.5;Kt[Bt*3]=et*(n.w*.24)+(Ot()-.5)*1.4,Kt[Bt*3+1]=n.h+.3,Kt[Bt*3+2]=s-.3,zt[Bt*3]=et*3.8+(Ot()-.5)*14,zt[Bt*3+1]=14+Ot()*13,zt[Bt*3+2]=9+Ot()*24,ie[Bt*4]=Ot()*Math.PI*2,ie[Bt*4+1]=3.2+Ot()*5.5,ie[Bt*4+2]=Ot(),ie[Bt*4+3]=Ot()*.28}S.setAttribute("aOrigin",new ke(Kt,3)),S.setAttribute("aVel",new ke(zt,3)),S.setAttribute("aMisc",new ke(ie,4)),S.instanceCount=u,b={uAge:{value:99}};let fe=new Ce({uniforms:{...e,...b},transparent:!0,depthWrite:!1,side:Ze,vertexShader:_1,fragmentShader:y1});y=new te(S,fe),y.frustumCulled=!1,y.visible=!1,dt.add(y);let ge=l?6:8,ce=new Me(2,2),_e=new vi;_e.index=ce.index,_e.attributes.position=ce.attributes.position,_e.attributes.uv=ce.attributes.uv;let ne=new Float32Array(ge*3),Pe=new Float32Array(ge);for(let Bt=0;Bt<ge;Bt++){let et=(Bt+.5)/ge-.5;ne[Bt*3]=et*(n.w*.88),ne[Bt*3+1]=r-.45,ne[Bt*3+2]=s-1.2,Pe[Bt]=Bt*1.15}_e.setAttribute("aPos",new ke(ne,3)),_e.setAttribute("aPhase",new ke(Pe,1)),_e.instanceCount=ge;let Re=new Ce({uniforms:{...e,uSize:{value:Math.max(2,Math.min(3.6,n.w*.075))}},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:M1,fragmentShader:S1});M=new te(_e,Re),M.frustumCulled=!1,M.renderOrder=4,M.layers.set(2),dt.add(M),T=new cn,T.visible=!1,T.layers.set(2);let Ae=new te(new pn(.017,.015,.13,10),new En({color:"#151926",roughness:.55,metalness:.35}));Ae.position.y=.065;let q=new te(new pn(.021,.018,.024,10),new En({color:"#94a3b8",roughness:.3,metalness:.8}));q.position.y=.135,x=new Xe({color:"#02b4f5",toneMapped:!1});let xe=new te(new pn(.019,.018,.22,12),x);xe.position.y=.255,w=new Xe({map:h,color:"#02b4f5",transparent:!0,opacity:.52,blending:Ge,depthWrite:!1,side:Ze});let ye=new te(new Me(.32,.44),w);ye.position.set(0,.255,-.01),T.add(Ae,q,xe,ye),T.traverse(Bt=>{Bt.layers.set(2),Bt.renderOrder=8}),t.add(T),t.parent||i.add(t),$()}function j(){c||(H(),R=0,b.uAge.value=0,y.visible=!0)}function vt(){L=Math.min(1,L+.85)}function st(dt,F,bt,{house:wt,mode:it,cmp:pt,pr:gt}){let Ot=F&&wt<.92;if(!f){if(!Ot&&R>=11)return;H()}p.uPR.value=gt||1,L=Math.max(0,L-dt*3.4),R<11?(R+=dt,b.uAge.value=R,y.visible=R<10.6):y.visible=!1,M.visible=Ot&&!c,D>=1&&(g[0].visible=Ot,g[1].visible=Ot&&D>=2),m.visible=Ot&&!c&&D>=1,Ot&&bt&&(bt.fire||bt.raise>.88&&bt.hit>.72)&&(bt.t-V>15||R>10.5)&&(V=bt.t,j());let G=Ot&&it==="seat"&&!pt;if(T.visible=G,G&&bt){let Ct=c?0:Math.sin(bt.swing*Math.PI),kt=bt.hit||0,Rt=bt.raise||0,Xt=L*.11+Rt*.04;T.position.set(.24-Ct*.018,-.34+Math.abs(Ct)*.038+kt*.016+Xt,-.52),T.rotation.set(.18-Ct*.34-L*.45-Rt*.14,-.14,.24-Ct*.18),Z.copy(e.uC1.value),x.color.copy(Z).lerp(P,.22+kt*.25+L*.3),w.color.copy(Z),w.opacity=.42+kt*.24+Rt*.16+L*.28}}return{update:st,launchConfetti:j,pump:vt,setTier(dt){D=Math.max(0,Math.min(2,dt)),$()},state(){return{tier:D,confetti:f?y.visible:!1,blinders:f?M.visible:!1,penlight:f?T.visible:!1,haze:f?g.filter(dt=>dt.visible).length:0}}}}var Qu=new Me(1,1);function tf(i,t){let e=new vi;return e.index=Qu.index,e.setAttribute("position",Qu.getAttribute("position")),e.setAttribute("uv",Qu.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new ke(new Float32Array(t*s),s))),e}var pm=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`,mm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,b1=`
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
`,w1=`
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
`;function gm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=a=>`vec3(${a.map(o=>o.toFixed(3)).join(", ")})`,r=t?`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;return new Ce({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit;
      ${pm}
      ${t?mm:""}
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
      ${yi}
      ${b1}
      ${n?w1:""}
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
      }`})}function xm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        w.y += uRaise * (.3 + aSeed.z * .25) + uClap * (.1 + open * .02) + bounce(aSeed.x);`,s=t?" varying float vFar;":"";return new Ce({uniforms:i,transparent:!0,depthWrite:!1,blending:Ge,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.3, .36);
      ${yi}
      ${pm}
      ${t?mm:""}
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
      }`})}function Qr(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],a=e-s[1],o=r*r+a*a;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(o,c*c)))}}return n.y0+(n.k||0)*o}var vm=()=>{};function Co(i,t,e,n=0){if(!e.length)return null;let s=new Sn(i,t,e.length);s.raycast=vm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function ef(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new Sn(i,t,s);r.raycast=vm;let a=new Gt,o=0;for(let[l,c]of e){a.set(l);for(let h of c)r.setMatrixAt(o,h),r.setColorAt(o++,a)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function T1(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var A1=[1.15,1.55],ms=1440;function E1({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(v,p,g,S,b,y)=>y;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),a=[],o=t.cage;o&&a.push([o.at[0],o.at[1]+1.5,n(o.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(v=>v.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];a.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(v=>!r.has(v.block)):e,d=h.length,u=Math.PI*2,f=v=>Math.min(ms-1,Math.floor((v+Math.PI)/u*ms)),m=a.map(([v,p,g])=>{let S=new Uint16Array(d),b=new Uint32Array(ms+1),y=new Uint32Array(d);for(let T=0;T<d;T++)b[(S[T]=f(Math.atan2(h[T].x-v,h[T].z-g)))+1]++;for(let T=0;T<ms;T++)b[T+1]+=b[T];let M=b.slice();for(let T=0;T<d;T++)y[M[S[T]]++]=T;return{x:v,y:p,z:g,start:b,order:y}});return(v,p,g,S,b,y,M)=>{let T=Math.cos(g),x=-Math.sin(g),w=Math.sin(g),D=Math.cos(g),R=M-1.2,L=S+.02,V=b+.02,Z=y;for(let P of m){let $=(P.x-v)*T+(P.z-p)*x,H=(P.x-v)*w+(P.z-p)*D,j=Math.atan2(v-P.x,p-P.z),vt=0,st=0;for(let bt of[-L,L])for(let wt of[-V,V]){let it=Math.atan2(v+T*bt+w*wt-P.x,p+x*bt+D*wt-P.z)-j;it>Math.PI?it-=u:it<-Math.PI&&(it+=u),it<vt&&(vt=it),it>st&&(st=it)}let dt=Math.floor((j+vt+Math.PI)/u*ms),F=Math.floor((j+st+Math.PI)/u*ms);for(let bt=dt;bt<=F;bt++){let wt=(bt%ms+ms)%ms;for(let it=P.start[wt];it<P.start[wt+1];it++){let pt=h[P.order[it]],gt=(pt.x-v)*T+(pt.z-p)*x-$,Ot=(pt.x-v)*w+(pt.z-p)*D-H,G=0,Ct=1;if(Math.abs(gt)>1e-9){let kt=(-L-$)/gt,Rt=(L-$)/gt;G=Math.max(G,Math.min(kt,Rt)),Ct=Math.min(Ct,Math.max(kt,Rt))}else if(Math.abs($)>L)continue;if(Math.abs(Ot)>1e-9){let kt=(-V-H)/Ot,Rt=(V-H)/Ot;G=Math.max(G,Math.min(kt,Rt)),Ct=Math.min(Ct,Math.max(kt,Rt))}else if(Math.abs(H)>V)continue;if(!(G>Ct))for(let kt of A1){let Rt=pt.y+kt-P.y,Xt=P.y+Rt*G,Kt=P.y+Rt*Ct;if(!(Math.min(Xt,Kt)>M)){for(;Math.max(Xt,Kt)>=Z;)if(Z+=.5,Z>R)return null}}}}}return Z}}function C1({venue:i,prod:t,seats:e,zStage:n,big:s}){let a=(et,k)=>et*65536+k,o=new Map,l=new Map,c=0,h=1/0,d=1/0,u=-1/0,f=!1,m=new Set,v=new Set;for(let et=0;et<e.length;et++){let k=e[et],K=a(Math.floor(k.x/2),Math.floor(k.z/2)),xt=o.get(K);if(xt||(xt=[],o.set(K,xt)),xt.push(k),k.kind==="floor"){f=!0,k.z<d&&(d=k.z),k.z>u&&(u=k.z),m.add(Math.round(k.x*10)/10),v.add(Math.round(k.z*10)/10);continue}k.y>c&&(c=k.y),k.y<h&&(h=k.y);let E=`${k.block}|${k.yaw.toFixed(2)}`,_=l.get(E);_||(_=new Map,l.set(E,_));let z=_.get(k.row);if(!z){let W=k.yaw,yt=Math.cos(W),At=-Math.sin(W);z={rowNum:k.row,y:k.y,yaw:W,ax:yt,az:At,nx:Math.sin(W),nz:Math.cos(W),ts:[],sx:0,sz:0,n:0},_.set(k.row,z)}let B=k.x*z.ax+k.z*z.az;z.ts.push(B),z.sx+=k.x,z.sz+=k.z,z.n++}function p(et,k,K,xt,E,_,z){let B=Math.cos(K),W=-Math.sin(K),yt=Math.sin(K),At=Math.cos(K),nt=Math.hypot(xt,E)+.35,Q=Math.floor((et-nt)/2),_t=Math.floor((et+nt)/2),I=Math.floor((k-nt)/2),X=Math.floor((k+nt)/2);for(let ct=Q;ct<=_t;ct++)for(let Lt=I;Lt<=X;Lt++){let Et=o.get(a(ct,Lt));if(Et)for(let It=0;It<Et.length;It++){let Dt=Et[It];if(Dt.y+2.1<=_||Dt.y>=z)continue;let oe=Dt.x-et,lt=Dt.z-k,Mt=oe*B+lt*W,O=oe*yt+lt*At;if(Math.abs(Mt)<xt+.23&&Math.abs(O)<E+.22)return!1}}return!0}let g=E1({venue:i,prod:t,seats:e,zStage:n});function S(et){let k=et.px+et.ax*(et.t1-et.mid+.23),K=et.pz+et.az*(et.t1-et.mid+.23),xt=k+et.ax*.6,E=K+et.az*.6,_=Math.floor((xt-1.6)/2),z=Math.floor((xt+1.6)/2),B=Math.floor((E-1.6)/2),W=Math.floor((E+1.6)/2),yt=.85;for(let At=_;At<=z;At++)for(let nt=B;nt<=W;nt++){let Q=o.get(a(At,nt));if(Q)for(let _t=0;_t<Q.length;_t++){let I=Q[_t];if(Math.abs(I.y-et.y)>.8)continue;let X=I.x-k,ct=I.z-K,Lt=X*et.ax+ct*et.az,Et=X*et.nx+ct*et.nz;if(Lt>.05&&Math.abs(Et)<.65){let It=Lt-.23;It<yt&&(yt=It)}}}return{eX:k,eZ:K,gap:Math.max(0,yt)}}let b=[];for(let et of l.values()){let k=[];for(let K of et.values()){K.ts.sort((yt,At)=>yt-At);let xt=K.ts[0],E=K.ts[K.ts.length-1],_=K.sx/K.n,z=K.sz/K.n,B=_*K.ax+z*K.az,W=(xt+E)/2;k.push({rowNum:K.rowNum,y:K.y,yaw:K.yaw,ax:K.ax,az:K.az,nx:K.nx,nz:K.nz,ts:K.ts,t0:xt,t1:E,tc:B,mid:W,width:E-xt,px:_+K.ax*(W-B),pz:z+K.az*(W-B)})}if(k.sort((K,xt)=>K.y-xt.y),k.length){let K=1/0,xt=-1/0;for(let E of k)E.t0<K&&(K=E.t0),E.t1>xt&&(xt=E.t1);b.push({rows:k,partT0:K,partT1:xt,partMid:(K+xt)/2,partW:xt-K})}}let y=new rn;y.rotation.order="YXZ";let M=(et,k,K,xt,E,_,z,B,W=0)=>{y.position.set(k,K,xt),y.rotation.set(W,E,0),y.scale.set(_,z,B),y.updateMatrix(),et.push(y.matrix.clone())},T=[],x=[],w=[],D=[],R=[],L=[],V=[],Z=[],P=[],$=[],H=[],j=[],vt=[],st=[],dt=[],F=[],bt=[],wt=[],it=[],pt=[],gt=[],Ot=[],G=[],Ct=[],kt=[],Rt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Xt=Rt.roof||{y0:25,k:0},Kt=(et,k)=>Qr(i,et,k),zt=!!Xt.open,ie=Xt.y0?Xt.y0-3:c+14,fe=Math.min(ie,c+13),ge=c<8?0:c*.65,ce=0,_e=Rt.canopy||{depth:28,outerY:fe,innerY:fe},ne=2.2,Pe=et=>{let k=et.rows[et.rows.length-1];return!b.some(K=>{let xt=K.rows[K.rows.length-1];if(xt.y<=k.y||xt.nx*k.nx+xt.nz*k.nz<.9)return!1;let E=xt.px-k.px,_=xt.pz-k.pz,z=-(E*k.nx+_*k.nz),B=Math.abs(E*k.ax+_*k.az);return z>1&&z<40&&B<et.partW/2})},Re=[];function Ae(et,k,K,xt,E,_,z){if(_<.4||!p(et,k,K,_/2-.02,.12,z,z+.55))return;M(w,et,z+.23,k,K,_,.46,.03),M(D,et,z+.47,k,K,_,.05,.05);let B=Math.max(2,Math.round(_/2.2)+1);for(let W=0;W<B;W++){let yt=-_/2+.08+(_-.16)*W/Math.max(1,B-1);M(R,et+xt*yt,z+.235,k+E*yt,K,.045,.47,.045)}}function q(et,k,K,xt,E,_,z){return E<.34||!p(et,K,xt.yaw,E/2,.44,k-_-.1,k+.35)?!1:(M(H,et+xt.nx*.2,k-_*.55,K+xt.nz*.2,xt.yaw,E,.22,.44),M(H,et-xt.nx*.2,k-_*.12,K-xt.nz*.2,xt.yaw,E,.22,.44),z&&(M(j,et+xt.nx*.41,k-_*.44,K+xt.nz*.41,xt.yaw,E-.06,.03,.04),M(j,et+xt.nx*.01,k-_*.01,K+xt.nz*.01,xt.yaw,E-.06,.03,.04)),!0)}let xe=(et,k,K)=>({x:et.px+et.ax*(K-et.mid),z:et.pz+et.az*(K-et.mid)}),ye=(et,k,K,xt,E,_)=>{let z=[0];for(let B=.5;B<=_-1.2;B+=.5)z.push(B);for(let B of z)if(p(et,k,K,xt,E,B+.08,_))return B;return null};for(let et=0;et<b.length;et++){let k=b[et],{rows:K,partT0:xt,partT1:E,partMid:_,partW:z}=k,B=K[0],W=K[K.length-1],yt=z+.42,At=xt-.21,nt=E+.21,Q=Math.max(1,Math.round(yt/7.5)),_t=yt/Q,I=[];for(let lt=0;lt<Q;lt++){let Mt=At+(lt+.5)*_t,O=xe(B,_,Mt),J=O.x+B.nx*.5,tt=O.z+B.nz*.5;if(B.y<=6.5&&p(J,tt,B.yaw,_t/2-.02,.2,.2,B.y-.1))M(T,J,(B.y+.45)/2,tt,B.yaw,_t,B.y+.45,.28),p(J,tt,B.yaw,_t/2-.02,.18,B.y+.1,B.y+.55)&&M(x,J,B.y+.29,tt,B.yaw,_t,.32,.34),Ae(J,tt,B.yaw,B.ax,B.az,_t,B.y+.45),Re.push({x:J,z:tt,nx:B.nx,nz:B.nz,hw:_t/2}),I.push(null);else{let Ut=B.y>6.5&&p(J,tt,B.yaw,_t/2-.02,.14,B.y+.45-2.2,B.y+1)?2.2:B.y>4&&p(J,tt,B.yaw,_t/2-.02,.14,B.y-1.05,B.y+1)?1.5:.65;p(J,tt,B.yaw,_t/2-.02,.14,B.y+.45-Ut,B.y+1)&&(M(x,J,B.y+.45-Ut/2,tt,B.yaw,_t,Ut,.24),Ae(J,tt,B.yaw,B.ax,B.az,_t,B.y+.45),Re.push({x:J,z:tt,nx:B.nx,nz:B.nz,hw:_t/2}));let Ft=null;if(B.y>=4){let Tt=O.x+B.nx*.14,St=O.z+B.nz*.14,$t=B.y-.35;Ft=ye(Tt,St,B.yaw,_t/2-.05,.24,$t),Ft!==null&&(Ft=g(Tt,St,B.yaw,_t/2,.22,Ft,$t)),Ft!==null&&$t-Ft>=1.2?M(L,Tt,Ft+($t-Ft)/2,St,B.yaw,_t,$t-Ft,.44):Ft=null}I.push(Ft)}}if(B.y>=4)for(let lt=0;lt<=Q;lt++){let Mt=lt>0?I[lt-1]:null,O=lt<Q?I[lt]:null,J=Mt!==null&&O!==null?Math.max(Mt,O):Mt!==null?Mt:O;if(J===null)continue;let tt=At+lt*_t,Nt=xe(B,_,tt),Ut=Nt.x+B.nx*.22,Ft=Nt.z+B.nz*.22,Tt=B.y-.35,St=g(Ut,Ft,B.yaw,.26,.25,J,Tt);St!==null&&Tt-St>=1.2&&p(Ut,Ft,B.yaw,.28,.28,St+.08,Tt)&&M(V,Ut,St+(Tt-St)/2,Ft,B.yaw,.52,Tt-St,.5)}for(let lt=0;lt<K.length-1;lt++){let Mt=K[lt],O=K[lt+1],J=-((O.px-Mt.px)*Mt.nx+(O.pz-Mt.pz)*Mt.nz);if(J<=1.35)continue;let tt=xe(Mt,_,_),Nt=xe(O,_,_),Ut=J-.65;if(Ut>.3){let St=Math.max(1,Math.round((z+.6)/7.5)),$t=(z+.6)/St,qt=(tt.x+Nt.x)/2,se=(tt.z+Nt.z)/2;for(let re=0;re<St;re++){let an=-(z+.6)/2+(re+.5)*$t,mn=qt+Mt.ax*an,bn=se+Mt.az*an;if(p(mn,bn,Mt.yaw,$t/2-.04,Ut/2,Mt.y-1.55,Mt.y+.3)&&M(P,mn,Mt.y+.02-.8,bn,Mt.yaw,$t,1.6,Ut),lt<=2){let $n=-((Mt.px-B.px)*Mt.nx+(Mt.pz-B.pz)*Mt.nz)+.8;if($n>.7){let Zi=xe(B,_,At+(re+.5)*$t),_n=Zi.x-B.nx*($n/2-.35),kn=Zi.z-B.nz*($n/2-.35);p(_n,kn,B.yaw,$t/2-.08,$n/2,B.y-1.55,B.y+.4)&&M(P,_n,B.y+.02-.8,kn,B.yaw,$t,1.6,$n)}}}}let Ft=Math.max(1,Math.round((O.width+.42)/7.5)),Tt=(O.width+.42)/Ft;for(let St=0;St<Ft;St++){let $t=-(O.width+.42)/2+(St+.5)*Tt,qt=O.px+O.ax*$t+O.nx*.5,se=O.pz+O.az*$t+O.nz*.5;p(qt,se,O.yaw,Tt/2-.04,.14,O.y-.65,O.y+.5)&&M(x,qt,O.y+.05,se,O.yaw,Tt,.82,.22),Ae(qt,se,O.yaw,O.ax,O.az,Tt,O.y+.45)}}for(let lt of[-1,1]){let Mt=lt<0?xt-.52:E+.52,O=xe(B,_,Mt),J=B.y<=6.5?0:Math.max(0,B.y-2.6),tt=K[Math.floor(K.length/2)],Nt=lt<0?tt.t0-2.25:tt.t1+2.25,Ut=xe(tt,_,Nt);if(p(Ut.x,Ut.z,B.yaw,1.65,1.5,tt.y-1.2,tt.y+1.4)){for(let Ft=0;Ft<K.length;Ft++){let Tt=K[Ft],St=xe(Tt,_,Mt),$t=ye(St.x,St.z,Tt.yaw,.17,.46,Tt.y+.2),qt=$t!==null?Math.max(J,$t):Tt.y-1.6,se=Tt.y+.25-qt;se>.6&&p(St.x,St.z,Tt.yaw,.17,.48,qt+.05,Tt.y+.45)&&M(Z,St.x,qt+se/2,St.z,Tt.yaw,.34,se,.96)}if(O&&B.y>4&&p(O.x+B.nx*.25,O.z+B.nz*.25,B.yaw,.17,.23,J+.1,B.y+.45)){let Ft=B.y+.45-J;M(Z,O.x+B.nx*.25,J+Ft/2,O.z+B.nz*.25,B.yaw,.3,Ft,.46)}}}let X=yt+.6,ct=zt?Math.min(4.5,W.y+1.2):Math.min(6,W.y+2.4),Lt=xe(W,_,_),Et=Math.max(1,Math.round(X/7.5)),It=X/Et;for(let lt=0;lt<Et;lt++){let Mt=-X/2+(lt+.5)*It,O=Lt.x+W.ax*Mt-W.nx*.85,J=Lt.z+W.az*Mt-W.nz*.85;if(p(O,J,W.yaw,It/2-.04,.25,W.y+1.4-ct,W.y+1.6)&&M($,O,W.y+1.4-ct/2,J,W.yaw,It,ct,.35),!zt&&W.y<c-2){let tt=Lt.x+W.ax*Mt-W.nx*2.1,Nt=Lt.z+W.az*Mt-W.nz*2.1;p(tt,Nt,W.yaw,It/2-.06,1.15,W.y-.8,W.y+.3)&&M(P,tt,W.y-.35,Nt,W.yaw,It,.8,2.4)}}let Dt=[],oe=[];for(let lt=0;lt<K.length;lt++){let Mt=K[lt],O=lt>0?Math.max(.28,Math.min(.65,Mt.y-K[lt-1].y)):.42,J=[];for(let Tt=0;Tt<Mt.ts.length-1;Tt++){let St=Mt.ts[Tt+1]-Mt.ts[Tt],$t=(Mt.ts[Tt]+Mt.ts[Tt+1])/2;if(St>1.15&&St<3.2){let qt=Math.min(.88,St-.54),se=Mt.px+Mt.ax*($t-Mt.mid),re=Mt.pz+Mt.az*($t-Mt.mid);q(se,Mt.y,re,Mt,qt,O,lt%2===0)}else St>=2.4&&St<=12&&J.push({ri:lt,tMid:$t,gap:St,y:Mt.y,r:Mt})}for(let Tt of J){let St=null;for(let $t of oe)if(Math.abs(Tt.tMid-$t.tMid)<1.2&&Math.abs(Tt.gap-$t.gap)<1.8){St=$t;break}if(St)St.rows.push(Tt),St.tMid=(St.tMid*(St.rows.length-1)+Tt.tMid)/St.rows.length;else{let $t={tMid:Tt.tMid,gap:Tt.gap,rows:[Tt]};Dt.push($t),J._groups=J._groups||[]}Tt._group=St||Dt[Dt.length-1]}oe=J.map(Tt=>Tt._group);let{eX:tt,eZ:Nt,gap:Ut}=S(Mt),Ft=Math.min(.76,Ut-.08);if(Ft>=.34){let Tt=tt+Mt.ax*(Ut/2),St=Nt+Mt.az*(Ut/2);q(Tt,Mt.y,St,Mt,Ft,O,lt%2===0)}}for(let lt of Dt){if(lt.rows.length<2)continue;let Mt=lt.rows[0],O=lt.rows[lt.rows.length-1],J=Mt.r,tt=O.r,Nt=J.px+J.ax*(lt.tMid-J.mid),Ut=J.pz+J.az*(lt.tMid-J.mid),Ft=tt.px+tt.ax*(lt.tMid-tt.mid),Tt=tt.pz+tt.az*(lt.tMid-tt.mid);if(lt.gap<=5.8){let St=Math.min(lt.gap-.85,2.8);if(St>=1.2){let $t=Ft-tt.nx*.25,qt=Tt-tt.nz*.25;p($t,qt,tt.yaw,St/2+.25,.7,tt.y-.1,tt.y+2.5)&&(M(vt,$t,tt.y+1,qt,tt.yaw,St,2,1),M(x,$t,tt.y+2.15,qt,tt.yaw,St+.5,.28,1.15),M(dt,$t+tt.nx*.62,tt.y+2.15,qt+tt.nz*.62,tt.yaw,.52,.15,.06));for(let se of[-1,1])for(let re of lt.rows){let an=re.r.px+re.r.ax*(lt.tMid+se*(St/2+.15)-re.r.mid),mn=re.r.pz+re.r.az*(lt.tMid+se*(St/2+.15)-re.r.mid);p(an,mn,re.r.yaw,.08,.42,re.y,re.y+.95)&&M(R,an,re.y+.42,mn,re.r.yaw,.04,.84,.04)}}}else{let St=Math.min(lt.gap-1,8.2),$t=(Nt+Ft)/2,qt=(Ut+Tt)/2,se=Math.max(1.8,Math.hypot(Ft-Nt,Tt-Ut)+.5),re=Math.max(2.2,tt.y-J.y+2);for(;St>=3&&g($t,qt,tt.yaw,St/2+.15,se/2+.125,J.y,J.y+re+.28)!==J.y;)St-=.5;St>=3&&p($t,qt,tt.yaw,St/2,se/2,J.y-.1,J.y+re+.4)&&(M(L,$t,J.y+re/2,qt,tt.yaw,St,re,se),M(x,$t,J.y+re+.14,qt,tt.yaw,St+.3,.28,se+.25),M(Ct,$t+tt.nx*(se/2+.02),J.y+re*.58,qt+tt.nz*(se/2+.02),tt.yaw,St*.72,.22,.05))}}if(B.y>5&&B.width>9){let lt=W.px-W.nx*1.35,Mt=W.pz-W.nz*1.35;p(lt,Mt,W.yaw,1.5,.75,W.y-.2,W.y+2.6)&&(M(vt,lt,W.y+1.05,Mt,W.yaw,2.4,2.1,1.1),M(st,lt,W.y+2.22,Mt,W.yaw,2.9,.32,1.3),M(dt,W.px-W.nx*.66,W.y+2.22,W.pz-W.nz*.66,W.yaw,.52,.14,.06))}if(zt&&W.y>=ge&&Pe(k)){let lt=xe(W,_,_),[Mt,O]=Rt.plan&&Rt.plan.center||[0,0],J=_e.openDeg||0,tt=Math.abs(Math.atan2(lt.x-Mt,-(lt.z-O)))*180/Math.PI;if(J>0&&tt<J)continue;let{depth:Nt,outerY:Ut,innerY:Ft}=_e,Tt=Math.atan2(Ut-Ft,Nt),St=Math.hypot(Nt,Ut-Ft),$t=(Ut+Ft)/2,qt=Nt/2-ne,se=Nt-ne;if(yt>15||ce%2===0){let an=W.px-W.nx*ne,mn=W.pz-W.nz*ne;p(an,mn,W.yaw,.7,.8,0,Ut)&&(M(F,an,Ut/2,mn,W.yaw,1.15,Ut,1.35),M(bt,W.px+W.nx*qt,$t+.35,W.pz+W.nz*qt,W.yaw,.55,.75,St,Tt))}let re=yt+2.6;M(wt,lt.x+W.nx*qt,$t,lt.z+W.nz*qt,W.yaw,re,1,St,Tt),M(it,lt.x+W.nx*se,Ft-.35,lt.z+W.nz*se,W.yaw,re,.9,.45),ce++}}if(!zt&&isFinite(h)&&h>=3&&h<=7){let et=T1(i),k=t&&t.stage,K=k&&n?n(k.setback)-.6:1e9,xt=k&&n?n(k.setback+k.d)+.6:-1e9,E=k?k.w/2+.6:0,_=(z,B,W,yt)=>{for(let At=0;At<Re.length;At++){let nt=Re[At];if(nt.nx*W+nt.nz*yt<.7)continue;let Q=z-nt.x,_t=B-nt.z,I=Math.abs(Q*nt.nx+_t*nt.nz),X=Math.abs(Q*-nt.nz+_t*nt.nx);if(I<1.25&&X<nt.hw+.3)return!0}return!1};for(let z=0;z<et.length;z++){let B=et[z],W=et[(z+1)%et.length],yt=W[0]-B[0],At=W[1]-B[1],nt=Math.hypot(yt,At);if(nt<.5)continue;let Q=yt/nt,I=-(At/nt),X=Q,ct=(B[0]+W[0])/2,Lt=(B[1]+W[1])/2;I*-ct+X*-Lt<0&&(I=-I,X=-X);let Et=Math.atan2(I,X),It=Math.max(1,Math.round(nt/5)),Dt=nt/It;for(let oe=0;oe<It;oe++){let lt=(oe+.5)/It,Mt=B[0]+yt*lt-I*.32,O=B[1]+At*lt-X*.32;if(Math.abs(Mt)<E&&O>K&&O<xt||_(Mt,O,I,X)||!p(Mt,O,Et,Dt/2-.04,.24,.1,h+1))continue;let J=h+.45;if(M(T,Mt,J/2,O,Et,Dt+.25,J,.28),M(x,Mt,h+.29,O,Et,Dt+.25,.32,.34),Ae(Mt,O,Et,Math.cos(Et),-Math.sin(Et),Dt+.2,h+.45),Math.abs(I)>.3&&Math.abs(X)>.3){let Nt=Mt-I*1.4,Ut=O-X*1.4;p(Nt,Ut,Et,Dt/2,1.1,h-.6,h+.4)&&M(P,Nt,h-.35,Ut,Et,Dt+1.2,.8,2.4)}}}}if(s>1.2&&c>12&&f){let et=[...m].sort((Q,_t)=>Q-_t),k=[...v].sort((Q,_t)=>Q-_t),K=[],xt=[];for(let Q=1;Q<et.length;Q++)et[Q]-et[Q-1]>=1.4&&K.push((et[Q]+et[Q-1])/2);for(let Q=1;Q<k.length;Q++)k[Q]-k[Q-1]>=2.2&&xt.push((k[Q]+k[Q-1])/2);let E=(Q,_t)=>Q.length?Q.reduce((I,X)=>Math.abs(I-_t)<Math.abs(X-_t)?I:X):_t,_=(i.floor&&i.floor.d||160)/2,z=E(K,-20),B=E(K,20),W=E(xt,d+(u-d)*.48),yt=Math.min(u+3,_-3.5),At=[[z,W],[B,W],[z,yt],[B,yt]];for(let[Q,_t]of At)if(p(Q,_t,0,.55,.55,-.5,5)){for(let I of[-.36,.36])for(let X of[-.36,.36])M(pt,Q+I,7.25,_t+X,0,.12,14.5,.12);for(let I of[4.5,9,13.8])M(pt,Q,I,_t,0,.92,.11,.92);for(let I=0;I<6;I++)M(gt,Q,11.2+I*.46,_t+.46,0,1,.38,.62,.18+I*.03);M(Ot,Q,14.75,_t,0,.18,.18,.18)}let nt=Math.min(u+4.5,_-3.5);p(0,nt,0,4.7,2.7,-.5,4)&&(M(G,0,1.5,nt,0,9,3,5),M(G,0,3.15,nt,0,9.6,.24,5.4),M(Ct,0,1.35,nt-1.6,0,5.5,.18,.35))}let Bt=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(Bt&&n){let[et,k]=[Bt.at[0],n(Bt.at[1])],{w:K,d:xt}=Bt;if(p(et,k,0,K/2,xt/2,-.5,1.4)){M(G,et,.08,k,0,K,.16,xt),M(G,et,.56,k-xt/2+.45,0,K*.86,.8,.7);for(let E of[-1,1])M(G,et+E*K*.36,.7,k+xt/2-.35,0,K*.2,1.08,.55);for(let E of[-.28,0,.28])M(G,et+E*K,1.12,k-xt/2+.4,0,.72,.34,.05),M(Ct,et+E*K,1.12,k-xt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let et=t.stage,k=Array.isArray(t.screens)?t.screens:[],K=16;for(let At of k)Math.abs(At.at[0])-At.w/2<et.w/2+2&&(K=Math.max(K,At.at[1]+At.h/2+1));zt||(K=Math.min(K,Kt(0,n(et.setback+et.d))-2.2));let xt=n(et.setback+3),E=n(et.setback+et.d-1.5),_=(xt+E)/2,z=Math.max(2,Math.abs(E-xt));M(kt,0,K+.3,E,0,et.w+2,.45,.45);for(let At of[-1,1]){let nt=At*(et.w*.38);if(M(kt,nt,K+.3,_,0,.42,.42,z),!zt){let Q=Math.max(.5,Kt(nt,E)-(K+.5));M(kt,nt,K+.5+Q/2,E,0,.09,Q,.09)}}let B=Math.min(et.w*.44,(i.floor&&i.floor.w||54)*.36),W=E-.3,yt=Math.min(K-.5,14.5*Math.max(1,s*.85));for(let At of[-1,1]){let nt=At*B;if(!p(nt,W,0,.85,.85,yt-5.2,yt+1))continue;M(kt,nt,yt,W,0,1.35,.22,.95);let Q=Math.max(.3,K-yt);M(kt,nt,yt+Q/2,W,0,.1,Q,.1);for(let _t=0;_t<8;_t++)M(gt,nt,yt-.45-_t*.42,W+Math.pow(_t,1.4)*.03,0,1.25,.34,.72,.08+_t*.055)}}return{parapets:T,fascia:x,glassPanels:w,rails:D,posts:R,underWalls:L,pilasters:V,sideCaps:Z,concourses:P,rearWalls:$,stairs:H,strips:j,vomTunnels:vt,vomHeaders:st,vomSigns:dt,cols:F,trusses:bt,canopies:wt,canopyLips:it,darkMetal:pt,spkBoxes:gt,beacons:Ot,fohParts:G,fohGlow:Ct,stageRig:kt}}var eh=4;function _m({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:a=null}){let o=C1({venue:t,prod:e,seats:n,zStage:s,big:r}),l=new Oe(1,1,1),c=new Me(1,1,2,2);c.rotateX(Math.PI/2);{let y=c.attributes.position,M=new Float32Array(y.count*3);for(let T=0;T<y.count;T++){let x=y.getZ(T)+.5,w=Math.abs(y.getX(T))>.25?.9:1,D=(.68+.42*x)*w;M[T*3]=M[T*3+1]=M[T*3+2]=D}c.setAttribute("color",new Nn(M,3))}let h=new Oe(1,1,1),d=h.attributes.position,u=new Float32Array(d.count*3);for(let y=0;y<d.count;y++){let M=d.getY(y)>0?1.12:.42;u[y*3]=u[y*3+1]=u[y*3+2]=M}h.setAttribute("color",new Nn(u,3));let f=new xn({vertexColors:!0}),m=[ef(h,f,[["#585d68",o.parapets],["#8c9099",o.fascia],["#2c303a",o.underWalls],["#707580",o.pilasters],["#4a4f5a",o.sideCaps],["#545964",o.concourses],["#42464f",o.rearWalls],["#606570",o.vomHeaders],["#4c515c",o.cols],["#282c34",o.darkMetal],["#181b22",o.spkBoxes],["#242832",o.fohParts],["#565c68",o.stageRig]]),ef(h,f,[["#7c818c",o.stairs],["#a8adb8",o.rails],["#7e8490",o.posts]],eh),ef(l,new Xe({}),[["#0b0d12",o.vomTunnels],["#ef4444",o.beacons]]),Co(l,new Xe({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),o.glassPanels,eh),Co(l,new Xe({color:"#38bdf8",transparent:!0,opacity:.72}),o.fohGlow)];for(let y of m)y&&i.add(y);let v=new Xe({color:"#247a58",toneMapped:!1}),p=Co(l,v,o.vomSigns);p&&i.add(p);let g=new Xe({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),S=Co(l,g,o.strips,eh);S&&i.add(S),a||(a=new cn,i.add(a));let b=[[l,new xn({color:"#5a606c"}),o.trusses],[c,new xn({color:"#505766",vertexColors:!0,side:Bn}),o.canopies],[l,new xn({color:"#3a3f4a"}),o.canopyLips]];for(let[y,M,T]of b){let x=Co(y,M,T,eh);x&&a.add(x)}return{ceilingGroup:a,stripsMat:S?g:null,exitMat:p?v:null}}var sf=1024,rf=1024,R1={half:84.39/2,r:36.5,lane:1.22},P1={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},I1={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},L1={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},D1={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Ro=27.43,nf=1.4;function ym({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,a=s.d/2,o=s.chamfer||0,l=s.shape||[[-r+o,-a],[r-o,-a],[r,-a+o],[r,a-o],[r-o,a],[-r+o,a],[-r,a-o],[-r,-a+o]],c=new zr;l.forEach(([b,y],M)=>M?c.lineTo(b,-y):c.moveTo(b,-y));let h=new io(c),d=h.attributes.position,u=h.attributes.uv,f=-r,m=r,v=-a,p=a;for(let b=0;b<d.count;b++)f=Math.min(f,d.getX(b)),m=Math.max(m,d.getX(b)),v=Math.min(v,d.getY(b)),p=Math.max(p,d.getY(b));for(let b=0;b<d.count;b++)u.setXY(b,(d.getX(b)-f)/(m-f),(d.getY(b)-v)/(p-v));let g=new En({color:"#c4c8d0",map:N1({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:f,x1:m,y0:v,y1:p}),roughness:.88,metalness:.04}),S=new te(h,g);return S.rotation.x=-Math.PI/2,S.raycast=()=>{},{mesh:S}}function N1({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:a,y0:o,y1:l}){let c=document.createElement("canvas");c.width=sf,c.height=rf;let h=c.getContext("2d"),d=sf/(a-r),u=rf/(l-o),f=P=>(P-r)*d,m=P=>(P+l)*u,v=-o,p=(P,$,H,j,vt)=>{h.fillStyle=P,h.fillRect(f($),m(H),(j-$)*d,(vt-H)*u)},g=(P,$,H,j,vt)=>{let st=Math.max(1,Math.round(vt*d));h.fillStyle=P,h.fillRect(Math.round(f($)-st/2),m(H),st,(j-H)*u)},S=(P,$,H,j,vt)=>{let st=Math.max(1,Math.round(vt*u));h.fillStyle=P,h.fillRect(f(H),Math.round(m($)-st/2),(j-H)*d,st)},b=P=>{h.save(),h.setTransform(d,0,0,u,f(0),m(0)),P(),h.restore()},y=(P,$)=>b(()=>{h.beginPath(),s.forEach(([H,j],vt)=>vt?h.lineTo(H,j):h.moveTo(H,j)),h.closePath(),h.lineJoin="round",h.strokeStyle=P,h.lineWidth=$*2,h.stroke()}),M={g:h,x0:r,x1:a,zMin:-l,zMax:v,rect:p,vLine:g,hLine:S,inMetres:b,strokePoly:y},T=i.floor.d/2,x=e&&e.stage,w=x&&n?n(x.setback+x.d):-T,D=x?x.w:24,R=(t||[]).filter(P=>P.kind==="floor"),L=null;if(R.length){L={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let P of R)L.x0=Math.min(L.x0,P.x),L.x1=Math.max(L.x1,P.x),L.z0=Math.min(L.z0,P.z),L.z1=Math.max(L.z1,P.z)}let V=U1(i);if(V==="hall"?B1(M):(V==="track"?z1(M,{...I1,...P1[i.id]}):G1(M,L1[i.id]??T*.78,D1[i.id]),L&&Mm(M,"#3e414a",L.x0-nf,w,L.x1+nf,Math.min(v,L.z1+nf),!0)),O1(h),L){let P=Math.max(w+1.2,L.z0-.5);p("#262932",-D/2,w,D/2,P),S("#5a606e",P,-D/2,D/2,.12);let{x:$,w:H}=F1(R),j=w+1,vt=Math.min(v,L.z1+3);p("#282b33",$-H/2,j,$+H/2,vt);for(let st of[-1,1])g("#6e6a56",$+st*(H/2-.06),j,vt,.1)}let Z=new Qe(c);return Z.colorSpace=Le,Z.anisotropy=4,Z}function U1(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function F1(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function af(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function O1(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(af(t,1)*sf),Math.floor(af(t,2)*rf),1+(t%3===0),1)}function Mm({rect:i,vLine:t,hLine:e},n,s,r,a,o,l){let h="rgba(12,14,20,.34)",d="rgba(12,14,20,.55)";i(n,s,r,a,o);let u=Math.ceil((a-s)/2),f=Math.ceil((o-r)/2);for(let m=0;m<u;m++)for(let v=0;v<f;v++){let p=af(m+1,v+1)-.5,g=s+m*2,S=r+v*2;i(p>0?`rgba(255,255,255,${(p*.07).toFixed(3)})`:`rgba(0,0,0,${(-p*.2).toFixed(3)})`,g,S,Math.min(a,g+2),Math.min(o,S+2))}for(let m=1;m<u;m++)t(m%4?h:d,s+m*2,r,o,.05);for(let m=1;m<f;m++)e(m%4?h:d,r+m*2,s,a,.05);if(l){for(let m of[s,a])t("#2c2f37",m,r,o,.3);e("#2c2f37",o,s,a,.3)}}function B1(i){Mm(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function z1({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a},{lanes:o,pitch:l,track:c,line:h,outer:d,turf:u}){let{half:f,r:m,lane:v}=R1,p=g=>{i.beginPath(),i.moveTo(-g,-f),i.arc(0,-f,g,Math.PI,Math.PI*2),i.lineTo(g,f),i.arc(0,f,g,0,Math.PI),i.closePath()};r(d,t,n,e,s),a(()=>{p(m+o*v),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let b=0;b<=o;b++)p(m+b*v),i.stroke();p(m-.3),i.clip();let g=26,S=(f+m)*2/g;for(let b=0;b<g;b++)i.fillStyle=u[b%2?0:1],i.fillRect(-m,-f-m+b*S,m*2,S+.1);l&&(i.beginPath(),i.rect(-m,-f-m,m*2,(f+m)*2),k1(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function k1(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function G1({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:a,strokePoly:o},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let d=6;for(let u=n,f=0;u<s;u+=d,f++)f%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+d));a(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Ro*u,l-Ro*u),i.lineTo(0,l-Ro*u*2),i.lineTo(-Ro*u,l-Ro*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),o("#322f2c",4.7),o(h,4.5)}var of=192,ta=72,V1=.69,bm=6.5,Sm="system-ui, -apple-system, sans-serif";function H1(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),a=e.get(r);a?a.push(s):e.set(r,[s])}return function(r,a,o,l,c,h,d){let u=Math.cos(o),f=Math.sin(o),m=Math.hypot(l,c)+.35;for(let v=Math.floor((r-m)/2);v<=Math.floor((r+m)/2);v++)for(let p=Math.floor((a-m)/2);p<=Math.floor((a+m)/2);p++)for(let g of e.get(n(v,p))||[]){if(g.y+2.1<=h||g.y>=d)continue;let S=g.x-r,b=g.z-a;if(Math.abs(S*u-b*f)<l+.23&&Math.abs(S*f+b*u)<c+.22)return!1}return!0}}function W1(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let o=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-o,nx:o,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let a=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,a),r.t1=Math.max(r.t1,a),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((o,l)=>o.y-l.y),r=1/0,a=-1/0;for(let o of s){r=Math.min(r,o.t0),a=Math.max(a,o.t1),o.width=o.t1-o.t0,o.mid=(o.t0+o.t1)/2;let l=o.sx/o.n,c=o.sz/o.n,h=o.mid-(l*o.ax+c*o.az);o.px=l+o.ax*h,o.pz=c+o.az*h}return{n:e,t0:r,t1:a,r0:s[0],rb:s[s.length-1]}})}function X1({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,a=Math.max(1,Math.round(r/7.5)),o=r/a;for(let l=0;l<a;l++){let c=t-.21+(l+.5)*o-i.mid;if(Math.abs(c)>=(o+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,d=i.pz+i.az*c+i.nz*.5,u=o/2-.02;if(!(i.y<=bm&&s(h,d,i.yaw,u,.2,.2,i.y-.1))&&!s(h,d,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function q1({seats:i,behind:t,big:e,openRoof:n}){let s=W1(i),r=H1(i),a=Math.sqrt(e),o=new Map;for(let l of s){let{n:c,r0:h}=l,{block:d,y:u,yaw:f,width:m}=h;if(t.has(d)||c<4||!(m>=2.2)||!(u>=.45))continue;let v=`${d}|${h.level}`,p=o.get(v);if(p&&p.width>=m)continue;let g=u<=bm,S=u+(g?.29:.12),b=Math.min(Math.max(1.15,m*.16),2.2*a),y=Math.min(g?.3:.62,.44*a);if(!X1(l,b,r))continue;let M=V1;for(let{rb:w,t0:D,t1:R}of s){let L=w.nx*h.nx+w.nz*h.nz;if(L<.96)continue;let V=(D+R)/2-w.mid,Z=w.px+w.ax*V-w.nx*.675-h.px,P=w.pz+w.az*V-w.nz*.675-h.pz,$=(Z*w.nx+P*w.nz)/L+Math.sqrt(Math.max(0,1-L*L))/L*b/2;if($+.02<=M||$>1.2||Math.abs(Z*w.ax+P*w.az)>(R-D+1.02+b)/2)continue;let H=w.y+1.4,j=n?Math.min(4.5,w.y+1.2):Math.min(6,w.y+2.4);if(H<=S-y/2||H-j>=S+y/2)continue;let vt=R-D+1.02,st=Math.max(1,Math.round(vt/7.5)),dt=vt/st;for(let F=0;F<st;F++){let bt=(F+.5)*dt-vt/2;if(Math.abs(bt+Z*w.ax+P*w.az)>=(dt+b)/2)continue;let wt=h.px+Z+w.ax*bt-w.nx*.175,it=h.pz+P+w.az*bt-w.nz*.175;if(r(wt,it,w.yaw,dt/2-.04,.25,H-j,H+.2)){M=$+.02;break}}}let T=h.px+h.nx*M,x=h.pz+h.nz*M;r(T,x,f,b/2,.02,S-y/2,S+y/2)&&o.set(v,{block:d,yaw:f,width:m,x:T,y:S,z:x,w:b,h:y})}return[...o.values()]}function Y1(i,t,e,n){let s=document.createElement("canvas");s.width=e*of,s.height=n*ta;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:o,w:l,h:c},h)=>{let d=ta*l/c;r.setTransform(of/d,0,0,1,h%e*of,Math.floor(h/e)*ta),r.fillStyle="#171b24",r.fillRect(0,0,d,ta),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,d-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,d-5,ta-5);let u=String(t&&t[o]||o),f=d-24,m=46;r.font=`700 ${m}px ${Sm}`;let v=r.measureText(u).width;v>f&&(m=Math.floor(m*f/v),r.font=`700 ${m}px ${Sm}`),r.fillStyle="#eef2f8",r.fillText(u,d/2,ta/2+3)});let a=new Qe(s);return a.colorSpace=Le,a.anisotropy=4,a}function wm({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let a=q1({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),o=a.length;if(!o)return{mesh:null};let l=Math.ceil(Math.sqrt(o)),c=Math.ceil(o/l),h=new Float32Array(o*3),d=new Float32Array(o),u=new Float32Array(o*2),f=new Float32Array(o*2);a.forEach((S,b)=>{h.set([S.x,S.y,S.z],b*3),d[b]=S.yaw,u.set([S.w,S.h],b*2),f.set([b%l,Math.floor(b/l)],b*2)});let m=new Me(1,1),v=new vi;v.index=m.index,v.setAttribute("position",m.getAttribute("position")),v.setAttribute("uv",m.getAttribute("uv")),v.setAttribute("aPos",new ke(h,3)),v.setAttribute("aYaw",new ke(d,1)),v.setAttribute("aSize",new ke(u,2)),v.setAttribute("aCell",new ke(f,2)),v.instanceCount=o;let p=new Ce({uniforms:{uMap:{value:Y1(a,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Bn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new te(v,p);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var lf=()=>{},Am=4,ea=.25,Z1=new U(0,1,0),K1=new U(0,0,1);function Em({scene:i,venue:t,roofY:e=(o,l)=>Qr(t,o,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:a}){let o=t.shell||{},l=o.roof||{};if(l.open)return i.add($1(n,s)),{lightsMat:null};let c=o.walls.x,h=o.walls.z,d=o.plan||{shape:"rect"},u=o.structure||{type:"none"},f=o.finish||{},m={wx:c,wz:h,roof:l,plan:d,struct:u,finish:f,big:n,center:d.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},v=J1(m,a());v.raycast=lf,i.add(v);let p=[],g=[];u.type==="trusses"?(m.profile==="flat"?rS:sS)(m,p,g):u.type==="trigrid"?aS(m,p,g):u.type==="crossed"?oS(m,p,g):u.type==="rings"?hS(m,p,g):(na(m,g,12,d.r*.35),na(m,g,18,d.r*.68));let S=g.length?new Xe({color:"#fff4e0",transparent:!0,opacity:.92}):null,b=[Q1(m),Tm(iS(),new xn({color:u.color||"#626873"}),p),Tm(new pn(.5,.5,1,12),S,g)];for(let y of b)y&&(y.raycast=lf,y.layers.set(Am),r.add(y));return{lightsMat:S}}function $1(i,t){let e=[],n=210*i;for(let a=0;a<(t?180:320);a++){let o=Math.sin(a*12.9898)*43758.5453,l=Math.sin(a*78.233)*43758.5453,c=(o-Math.floor(o))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new dn;s.setAttribute("position",new Ne(e,3));let r=new Js(s,new Or({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=lf,r.layers.set(Am),r}function J1({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[a,o],profile:l,depth:c,yAt:h},d){let u=e.shape==="circle",f=e.r,m;u?m=Math.max(h(a,o),h(a+f,o),h(a,o+f))+1.5:(m=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),d.repeat.set(u?Math.max(12,Math.round(2*Math.PI*f/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let v=new te(u?new pn(f,f,m,64,1,!0):new Oe(i*2,m,t*2),new En({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:d,roughness:.9,metalness:.05,side:zn}));return v.position.set(u?a:0,m/2-.05,u?o:0),v}var j1={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function Q1({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:a,profile:o,depth:l,yAt:c}){if(o==="cap"){let v=j1[s.roof]||"#646874",p=n.type==="rings",g=new xn({color:v,vertexColors:!0,side:p?Ze:Bn}),S=tS(a,e.r+.5,c,p?(b,y,M)=>cS({plan:e,center:a,yAt:c},b,y,M):null);if(s.roof==="membrane"){let{pitch:b,offset:y}=Cm(e,n),M=S.attributes.position,T=[];for(let x=0;x<M.count;x++){let w=M.getX(x)-a[0],D=M.getZ(x)-a[1];T.push((w+D)*Math.SQRT1_2/b-y,(D-w)*Math.SQRT1_2/b-y)}S.setAttribute("uv",new Ne(T,2)),g.map=eS()}return new te(S,g)}let h=o==="flat",d=h?2:28,u=new Me(i*2,t*2,d,d);if(u.rotateX(Math.PI/2),h){let v=new te(u,new xn({color:"#42464e",side:Bn}));return v.position.y=r.y0+(n.side==="above"?l:0)+.15,v}let f=u.attributes.position;for(let v=0;v<f.count;v++)f.setY(v,c(f.getX(v),f.getZ(v))+ea);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new te(u,new xn({color:"#42464e",side:Bn}));let m=nS();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new te(u,new xn({color:"#c4b4a0",map:m,side:Bn}))}function tS([i,t],e,n,s){let o=[],l=[],c=[],h=(f,m,v)=>{o.push(f,n(f,m)+ea,m);let p=1.05-.33*(v/10);l.push(p,p,p)};h(i,t,0);for(let f=1;f<=10;f++)for(let m=0;m<48;m++){let v=m/48*Math.PI*2,p=e*f/10;h(i+Math.cos(v)*p,t+Math.sin(v)*p,f)}let d=(f,m)=>f?1+(f-1)*48+m%48:0;for(let f=0;f<10;f++)for(let m=0;m<48;m++){let v=d(f,m),p=d(f+1,m),g=d(f+1,m+1),S=d(f,m+1);c.push(v,p,g),f&&c.push(v,g,S)}s&&s(o,l,c);let u=new dn;return u.setAttribute("position",new Ne(o,3)),u.setAttribute("color",new Ne(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function eS(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=Math.min(a,127-a)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-o,4)-.17*Math.pow(1-l,4),h=Math.abs(a-128/2)<1||Math.abs(r-128/2)<1?.95:1,d=Math.round(255*c*h),u=(r*128+a)*4;n.data[u]=d,n.data[u+1]=d,n.data[u+2]=Math.round(d*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new Qe(t);return s.wrapS=s.wrapT=pi,s.colorSpace=Le,s.anisotropy=4,s}function nS(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let a=Math.sin((r+1)*12.9898)*43758.5453,o=a-Math.floor(a);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*o)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new Qe(i);return s.wrapS=s.wrapT=pi,s.colorSpace=Le,s.anisotropy=4,s}function iS(){let i=new Oe(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Tm(i,t,e){if(!e.length)return null;let n=new Sn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function ti(i,t,e,n,s){let r=new U(...t),a=new U(...e),o=a.clone().sub(r),l=o.length();l<1e-4||(o.divideScalar(l),o.z<0&&o.negate(),i.push(new me().compose(r.add(a).multiplyScalar(.5),new fn().setFromUnitVectors(K1,o),new U(n,s,l))))}function cf(i,t,e,n,s,r){let o=new U((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new me().compose(new U(e,t(e,n)+s,n),new fn().setFromUnitVectors(Z1,o),new U(r,.08,r)))}function na({center:[i,t],yAt:e,big:n},s,r,a){for(let o=0;o<r;o++){let l=(o+.5)/r*Math.PI*2;cf(s,e,i+Math.cos(l)*a,t+Math.sin(l)*a,-.15,.9*n)}}function sS({wx:i,wz:t,struct:e,big:n,yAt:s},r,a){let o=e.count||22,l=8,c=i-.6;for(let h=0;h<o;h++){let d=-t+3+(t*2-6)*h/(o-1),u=(f,m)=>{let v=-c+c*2*f/l;return[v,s(v,d)+m,d]};for(let f=0;f<=l&&(ti(r,u(f,-.25),u(f,.9),.2,.2),f!==l);f++)ti(r,u(f,-.25),u(f+1,-.25),.34,.16),ti(r,u(f,.9),u(f+1,.9),.3,.16);if(h%3===1)for(let f=-2;f<=2;f++)cf(a,s,f/2*i*.74,d,-.32,.9*n)}}function rS({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:a},o,l){let c=n.count||16,h=8,d=i-.5,u=.24,f=e.y0+u/2,m=e.y0+s;for(let v=0;v<c;v++){let p=-t+6+(t*2-12)*v/(c-1),g=(S,b)=>[-d+d*2*S/h,b,p];for(let S=0;S<=h&&(ti(o,g(S,f),g(S,m),.14,.14),S!==h);S++){ti(o,g(S,f),g(S+1,f),u,u),ti(o,g(S,m),g(S+1,m),u,u);let b=S%2===0;ti(o,g(S,b?f:m),g(S+1,b?m:f),.16,.16)}if(v%2===0)for(let S=0;S<6;S++)cf(l,a,i*(-.85+.34*S),p,-.04,1.1*r)}}function aS({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let l=t.rings||5,c=t.segments||24,h=i.r-.4,d=.2,u=(f,m)=>{let v=m/c*Math.PI*2,p=h*f/l,g=e+Math.cos(v)*p,S=n+Math.sin(v)*p;return[g,s(g,S)-.35,S]};for(let f=1;f<=l;f++)for(let m=0;m<c;m++){if(ti(a,u(f,m),u(f,m+1),d,d),ti(a,u(f-1,m),u(f,m),d,d),f===1)continue;let v=(f+m)%2;ti(a,u(f-1,m+v),u(f,m+1-v),d*.8,d*.8)}na({center:[e,n],yAt:s,big:r},o,8,h*1.5/l),na({center:[e,n],yAt:s,big:r},o,24,h*(l-1.5)/l)}function Cm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function oS({plan:i,struct:t,center:[e,n],yAt:s,big:r},a,o){let{n:l,pitch:c}=Cm(i,t),h=i.r-.4,d=t.thick,u=Math.SQRT1_2;for(let f=0;f<l;f++){let m=(f-(l-1)/2)*c,v=Math.sqrt(h*h-m*m),p=[-v];for(let g=0;g<l;g++){let S=(g-(l-1)/2)*c;Math.abs(S)<v-.5&&p.push(S)}p.push(v);for(let g of[1,-1]){let S=b=>{let y=e+(g>0?m-b:b-m)*u,M=n+(m+b)*u;return[y,s(y,M)+ea-d/2,M]};for(let b=1;b<p.length;b++)ti(a,S(p[b-1]),S(p[b]),d,d)}}na({center:[e,n],yAt:(f,m)=>s(f,m)-d,big:r},o,36,i.r*.94)}var lS=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Rm=.21,Po=48;function cS({plan:i,center:[t,e],yAt:n},s,r,a){let o=u=>n(t+u,e),l=(u,f,m,v,p,g)=>{let S=s.length/3;for(let b=0;b<Po;b++){let y=b/Po*Math.PI*2,M=Math.cos(y),T=Math.sin(y);s.push(t+M*u,f,e+T*u,t+M*m,v,e+T*m),r.push(p,p,p,g,g,g)}for(let b=0;b<Po;b++){let y=S+b*2,M=y+1,T=(b+1)%Po,x=S+T*2,w=x+1;a.push(y,M,w,y,w,x)}};for(let[u,f]of lS){let m=u*i.r,v=f*i.r,p=o(v)-.45,g=p+(o(m)-o(v))*.45;l(m,g,v,p,2.9*.82,2.9),l(m,o(m)+ea,m,g,2.9*.3,2.9*.55),l(v,p,v,o(v)+ea,2.9*.6,2.9*.35)}let h=Rm*i.r,d=o(h)-.45;l(.02,d+1.1,h*.5,d+.8,2.9*.75,2.9*.85),l(h*.5,d+.8,h,d,2.9*.85,2.9),l(h,d,h,o(h)+ea,2.9*.6,2.9*.35)}function hS({plan:i,center:[t,e],yAt:n,big:s},r,a){let o=Po,l=(h,d,u)=>{let f=d/o*Math.PI*2,m=t+Math.cos(f)*h*i.r,v=e+Math.sin(f)*h*i.r;return[m,n(m,v)+u,v]};for(let[h,d]of[[Rm,.24],[.36,.405],[.525,.565]])for(let u=0;u<o;u++)ti(r,l(u%2?h:d,u,-.3),l(u%2?d:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let d=0;d<o;d++){let u=(h+d)%2;ti(r,l(c[h],d,-.45),l(c[h],d+1,-.45),.4,.4),ti(r,l(c[h-1],d+u,-.45),l(c[h],d+1-u,-.45),.36,.36)}na({center:[t,e],yAt:(h,d)=>n(h,d)-.6,big:s},a,36,i.r*.712)}var Pm=.45,uS=.3,fS=6,dS=new Gt("#15171c"),pS=new Gt("#101824"),mS=new Gt("#263850");function gS(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,a]=s.c||e;for(let o of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/fS)):1,c=s.w/s.r;for(let h=0;h<l;h++){let d=o*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??uS,single:l===1,yaw:d+Math.PI,x:r+Math.sin(d)*s.r,y:s.y0+s.h/2,z:a+Math.cos(d)*s.r})}}}return n}function xS(i){return new me().compose(new U(i.x,i.y,i.z),new fn().setFromEuler(new mi(0,i.yaw,0)),new U(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Pm))}function Im({venue:i,ceilingGroup:t}){let e=gS(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],a=(u,f,m)=>{u.applyMatrix4(f);let v=u.attributes.position,p=n.length/3;for(let g=0;g<v.count;g++){let S=m(v.getY(g));n.push(v.getX(g),v.getY(g),v.getZ(g)),s.push(S.r,S.g,S.b)}for(let g of u.index.array)r.push(p+g)},o=new U,l=new Gt;for(let u of e){a(new Oe(1,1,1),xS(u),()=>dS),o.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(Pm/2+.03);let f=new me().makeRotationY(u.yaw).setPosition(u.x+o.x,u.y,u.z+o.z);a(new Me(u.w,u.h),f,m=>l.lerpColors(pS,mS,(m-u.y)/u.h+.5))}let c=new dn;c.setAttribute("position",new Ne(n,3)),c.setAttribute("color",new Ne(s,3)),c.setIndex(r);let h=new Xe({vertexColors:!0}),d=new te(c,h);return d.raycast=()=>{},d.layers.set(4),t.add(d),{boardsMat:h}}function vS(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Lm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,a=new Map;for(let o of t){if(o.kind==="floor")continue;let l=r.get(o.block);l?(l[0]+=o.x,l[1]+=o.z,l[2]++):r.set(o.block,[o.x,o.z,1])}for(let[o,[l,c,h]]of r){let d=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;a.set(o,e.rules.find(u=>(!u.prefix||o.startsWith(u.prefix))&&(!u.a||d>=u.a[0]&&d<=u.a[1])))}return o=>{if(o.kind==="floor")return null;let l=a.get(o.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(vS(`${o.block}|${Math.floor(o.row/c)}|${Math.floor(o.num/h)}`)*l.colors.length)]}}var _S=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],yS={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Dm=new Gt("#f59e0b"),Os=60,nh=28,MS=new U(46,52,78),SS=new U(0,4,-6),Nm=()=>{},Io=new rn;function Bs(i,t,e,n=1,s=1,r=1,a=0,o=0){return Io.position.set(i,t,e),Io.rotation.set(o,a,0),Io.scale.set(n,s,r),Io.updateMatrix(),Io.matrix.clone()}function ia(i,t,e,n){if(!n.length)return;let s=new Sn(t,e,n.length);n.forEach((r,a)=>s.setMatrixAt(a,r)),s.raycast=Nm,i.add(s)}function OT(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:a,area:o,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:d=!0,canvas:u=null,context:f=null,initialSeat:m=null,initialEye:v=1.55,initialStand:p=!0,initialCompare:g=null,onPick:S,onZoom:b,onContextLost:y=null,onContextRestored:M=null}={}){let T=e.venues&&e.venues[t.id]||{},x=new Set(T.behind||[]),w=o?o.z0:-t.floor.d/2,D=w>-t.floor.d/2+.5,R=C=>w+C,L=((e.venues||{})[t.id]||{}).partition,V=L!=null?R(L):null,Z=o?o.z1:t.floor.d/2,P=Z-w,$=V!=null||D,H=Math.max(1,t.shell.walls.x/57),j=!$||H>1,vt=j?MS.clone().multiplyScalar(H>1?H*1.1:1):new U(t.shell.walls.x*.9,P*.42,Z-P*.05),st=j?SS.clone().multiplyScalar(H):new U(0,0,w+P*.45),dt=a||e.screens||[],F=(C,N=0)=>new U(C[0],C[1]+N,R(C[2])),bt={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&f&&(bt.canvas=u,bt.context=f);let wt=new Zc(bt);wt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let it=Math.min(devicePixelRatio||1,h?1.5:2),pt=it;wt.setPixelRatio(pt),wt.outputColorSpace=Le,wt.toneMapping=po,wt.toneMappingExposure=1.12,wt.domElement.setAttribute("aria-hidden","true"),wt.domElement.tabIndex=-1,i.prepend(wt.domElement);let gt=new Ga,Ot=t.shell.roof.open?"#090f1d":"#15161a";gt.background=new Gt(Ot),gt.fog=new ka(Ot,90*H,220*H);let G=new An(50,1,m?.2:1.5,500*H);G.position.copy(vt),G.lookAt(st);let Ct=new ao("#fff3e2","#a89f92",1.6);gt.add(Ct);let kt=new Hr("#fff6ea",1.4);kt.position.set(-30,60,40),gt.add(kt);let Rt=new Hr("#7cc8ff",1.2);Rt.position.set(0,20,-40),gt.add(Rt);let Xt=t.floor,{mesh:Kt}=ym({venue:t,seats:n,prod:e,zStage:R});gt.add(Kt);let zt=t.shell.plan||{},[ie,fe]=zt.center||[0,0],ge=Math.max(t.shell.walls.x,(zt.r||0)+Math.abs(ie))+4,ce=Math.max(t.shell.walls.z,(zt.r||0)+Math.abs(fe))+4,_e=new te(new Me(ge*2,ce*2),new xn({color:"#1a1c22"}));_e.rotation.x=-Math.PI/2,_e.position.y=-.02,gt.add(_e);let ne=t.shell.walls.x,Pe=t.shell.walls.z,Re=t.shell.roof,Ae=(C,N)=>Qr(t,C,N),q=new cn;gt.add(q);let xe=Em({scene:gt,venue:t,roofY:Ae,big:H,mobile:h,ceilingGroup:q,wallPanelTexture:LS}),{boardsMat:ye}=Im({venue:t,ceilingGroup:q});{let C=new xn({color:"#121829"}),N=new xn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),rt=t.shell.dropWalls;if(rt)for(let at of rt.z){if(V!=null&&at>=V-.5||D&&at<=w+.5)continue;let ut=Ae(0,at),ft=new te(new Oe(ne*2,ut-rt.y,.4),N);ft.position.set(0,(ut+rt.y)/2,at),gt.add(ft)}if(D){let at=Re.open||!!Xt.shape,ut=at?Math.min(28,Ae(0,w)):Ae(0,w),ft=new te(new Me(at?Math.min(ne*2,e.stage.w):ne*2,ut),new xn({color:"#05070c"}));ft.position.set(0,ut/2,w),gt.add(ft)}if(V!=null){let at=Ae(0,V),ut=new te(new Me(ne*2,at),C);ut.rotation.y=Math.PI,ut.position.set(0,at/2,V),gt.add(ut)}}let Bt=new rn;{let C=new Map;for(let ut of n){if(ut.kind==="floor")continue;let ft=`${ut.block}|${ut.row}|${ut.yaw.toFixed(2)}`;C.has(ft)||C.set(ft,[]),C.get(ft).push(ut)}let N=new Oe(1,1,1);{let ut=N.attributes.position,ft=new Float32Array(ut.count*3);for(let Pt=0;Pt<ut.count;Pt++){let le=ut.getY(Pt)>0?ut.getZ(Pt)>0?1.15:.6:.25;ft[Pt*3]=ft[Pt*3+1]=ft[Pt*3+2]=le}N.setAttribute("color",new Ne(ft,3))}let rt=new Sn(N,new xn({color:"#6b6e76",vertexColors:!0}),C.size),at=0;for(let ut of C.values()){let ft=ut[0].yaw,Pt=Math.cos(ft),le=-Math.sin(ft),pe=1/0,Fe=-1/0,ln=0,ae=0;for(let Xs of ut){let va=Xs.x*Pt+Xs.z*le;pe=Math.min(pe,va),Fe=Math.max(Fe,va),ln+=Xs.x,ae+=Xs.z}let je=ln/ut.length,Be=ae/ut.length,en=je*Pt+Be*le,Yn=(pe+Fe)/2,Qi=.95,Ri=2.2,xa=ut[0].y;Bt.position.set(je+Pt*(Yn-en)-Math.sin(ft)*.1,xa-Ri/2,Be+le*(Yn-en)-Math.cos(ft)*.1),Bt.rotation.set(0,ft,0),Bt.scale.set(Fe-pe+.7,Ri,Qi),Bt.updateMatrix(),rt.setMatrixAt(at++,Bt.matrix)}gt.add(rt)}let{stripsMat:et,exitMat:k}=_m({scene:gt,venue:t,prod:e,seats:n,zStage:R,big:H,ceilingGroup:q}),K=CS(),xt=new xn({color:"#ffffff",vertexColors:!0}),E=[],_=new Array(n.length),z=new Array(n.length),B=new Map,W=z,yt="level",At=Lm(t,n),nt=null;{let C=new Map,N=(at,ut)=>{let ft=at+(ut?"|b":""),Pt=C.get(ft);return Pt||(Pt=new Gt(yS[at]||"#556"),ut&&Pt.multiplyScalar(.45),C.set(ft,Pt)),Pt},rt=Array.from({length:9},()=>[]);for(let at=0;at<n.length;at++){let ut=n[at];rt[ut.kind==="floor"?0:1+(Math.floor((Math.atan2(ut.x,ut.z)+Math.PI)/(Math.PI*2)*8)&7)].push(at)}for(let at of rt){let ut=at.length;if(!ut)continue;let ft=new Sn(K,xt,ut),Pt=ft.instanceMatrix.array,le=new Uint32Array(ut);for(let pe=0;pe<ut;pe++){let Fe=at[pe],ln=n[Fe],ae=pe*16,je=Math.cos(ln.yaw),Be=Math.sin(ln.yaw);Pt[ae]=je,Pt[ae+1]=0,Pt[ae+2]=-Be,Pt[ae+3]=0,Pt[ae+4]=0,Pt[ae+5]=1,Pt[ae+6]=0,Pt[ae+7]=0,Pt[ae+8]=Be,Pt[ae+9]=0,Pt[ae+10]=je,Pt[ae+11]=0,Pt[ae+12]=ln.x,Pt[ae+13]=ln.y,Pt[ae+14]=ln.z,Pt[ae+15]=1;let en=N(ln.kind==="floor"?"1F":ln.level,x.has(ln.block));ft.setColorAt(pe,en),le[pe]=Fe,_[Fe]={mesh:ft,localIdx:pe},B.set(ln,Fe),z[Fe]=en}ft.instanceMatrix.needsUpdate=!0,ft.instanceColor&&(ft.instanceColor.needsUpdate=!0),ft.computeBoundingBox(),ft.computeBoundingSphere(),ft.frustumCulled=!0,ft.layers.set(4),ft.userData.globalIndices=le,gt.add(ft),E.push(ft)}}let Q=new cn;Q.visible=!1,gt.add(Q);let _t=!1;function I(){if(_t)return;_t=!0;let C=new Map;for(let N=0;N<n.length;N++){let rt=n[N],at=C.get(rt.block);at||(at={n:0,x:0,y:0,z:0,floor:rt.kind==="floor"},C.set(rt.block,at)),at.n++,at.x+=rt.x,rt.y>at.y&&(at.y=rt.y),at.z+=rt.z}C.size&&Q.add(bS(C,t.names))}let X=e.stage,ct=new cn;gt.add(ct);let Lt=IS();Lt.repeat.set(Math.max(4,Math.round(X.w/4)),Math.max(2,Math.round(X.d/4)));let Et=new En({color:"#232a3e",map:Lt,roughness:.34,metalness:.45}),It=new te(new Oe(X.w,X.h,X.d),Et);It.position.set(0,X.h/2,R(X.setback+X.d/2)),ct.add(It);let Dt=$p(),oe=new Me(1,1),lt={value:new Gt("#5fd4ff")};function Mt(C,N=1,rt=.65){let at=new Ce({uniforms:{...Dt,uMap:{value:C},uRimCol:lt,uOp:{value:N},uRim:{value:rt},uStep:{value:[1/(C.image?C.image.width:160),1/(C.image?C.image.height:180)]}},transparent:!0,depthWrite:!1,side:Ze,vertexShader:`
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
        }`}),ut=new te(oe,at);return ut.raycast=Nm,ut.frustumCulled=!1,ut}{let C=new En({color:"#10141f",roughness:.65,metalness:.25}),N=new Oe(.95,.36,.55),rt=R(X.setback+X.d-.7),at=X.w>45?8:6,ut=[];for(let pe=0;pe<at;pe++)ut.push(Bs(((pe+.5)/at-.5)*(X.w*.72),X.h+.18,rt,1,1,1,0,.28));ia(ct,N,C,ut);let ft=R(X.setback+Math.min(X.d-2.4,X.riser?(X.riser.z||0)+X.riser.d+2.2:X.d*.55)),Pt=Math.min(X.w*.36,14),le=[["guitar",-Pt],["drums",-Pt*.34],["bass",Pt*.34],["keys",Pt]];for(let[pe,Fe]of le){let ln=Mt(DS(pe),.9,.55);ln.scale.set(pe==="drums"?2.1:1.4,1.95,1),ln.position.set(Fe,X.h+.98,ft),ct.add(ln)}}let O=wm({scene:gt,venue:t,seats:n,behind:x,big:H,U:Dt});Dt.uFog.value=.011,Dt.uCen.value=[0,7];let J=Qp(Dt),tt=new te(new Oe(X.w,.12,.05),J);tt.position.set(0,X.h-.08,R(X.setback+X.d)+.03),ct.add(tt);let Nt={front:R(X.setback+X.d),top:X.h,truss:16,back:Z,width:t.floor.w,cage:F(e.cage.at)},Ut=am({renderer:wt,scene:gt,U:Dt,reduce:c,mobile:h,seats:n,stage:Nt}),Ft=X.riser;if(Ft){let C=X.setback+(Ft.z||0),N=new te(new Oe(Ft.w,Ft.h,Ft.d),Et);N.position.set(0,X.h+Ft.h/2,R(C+Ft.d/2)),ct.add(N);let rt=new te(new Me(Ft.w,Ft.h));Ut.add(rt,"riser",{w:Ft.w,h:Ft.h,x:0,y:X.h+Ft.h/2}),rt.position.set(0,X.h+Ft.h/2,R(C+Ft.d)+.03),ct.add(rt);for(let at of Ft.boxes||[]){let ut=C+(at.z==null?(Ft.d-at.d)/2:at.z)+at.d/2,ft=X.h+Ft.h,Pt=new te(new Oe(at.w,at.h,at.d),Et);Pt.position.set(at.x,ft+at.h/2,R(ut)),ct.add(Pt);let le=new te(new Me(at.w,at.h));Ut.add(le,"box",{w:at.w,h:at.h,x:at.x,y:ft+at.h/2}),le.position.set(at.x,ft+at.h/2,R(ut+at.d/2)+.03),ct.add(le)}}for(let[C,N,rt,at]of X.hang||[]){let ut=new te(new Oe(rt,at,1.2),new xn({color:"#07090f"}));ut.position.set(C,N+at/2,R(X.setback+1)),ct.add(ut)}let Tt=e.cage,St=F(Tt.at),$t=new cn;$t.position.copy(St),ct.add($t);let qt=new En({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),se=new Vr("#5fd4ff",16,95*H,1.35);se.position.set(St.x,St.y+3.2,St.z+5),gt.add(se);let re=Math.min(34,Math.max(18,P*.42)),an={uVidCol:{value:new Gt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},mn=new Ce({uniforms:{...Dt,...an},transparent:!0,depthWrite:!1,blending:Ge,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),bn=new te(new Me(X.w*1.45,re),mn);bn.rotation.x=-Math.PI/2,bn.position.set(0,.025,R(X.setback+X.d)+re/2-1),gt.add(bn);{let C=2*(Tt.w+Tt.d),N=Tt.bars,rt=new pn(Tt.bar,Tt.bar,Tt.h,6),at=[];if(Tt.shape==="round")for(let ut=0;ut<N;ut++){let ft=ut/N*Math.PI*2;at.push(Bs(Math.cos(ft)*Tt.w/2,Tt.h/2,Math.sin(ft)*Tt.d/2))}else for(let ut=0;ut<N;ut++){let ft=ut/N*C,Pt,le;ft<Tt.w?(Pt=-Tt.w/2+ft,le=-Tt.d/2):(ft-=Tt.w)<Tt.d?(Pt=Tt.w/2,le=-Tt.d/2+ft):(ft-=Tt.d)<Tt.w?(Pt=Tt.w/2-ft,le=Tt.d/2):(ft-=Tt.w,Pt=-Tt.w/2,le=Tt.d/2-ft),at.push(Bs(Pt,Tt.h/2,le))}if(ia($t,rt,qt,at),Tt.shape==="round")for(let ut of[.04,Tt.h]){let ft=new te(new pn(Tt.w/2,Tt.w/2,.08,32,1,!0),qt);ft.position.y=ut,$t.add(ft)}else{let ut=[];for(let ft of[.04,Tt.h])for(let[Pt,le,pe,Fe]of[[Tt.w,.08,0,-Tt.d/2],[Tt.w,.08,0,Tt.d/2],[.08,Tt.d,-Tt.w/2,0],[.08,Tt.d,Tt.w/2,0]])ut.push(Bs(pe,ft,Fe,Pt,.08,le));ia($t,new Oe(1,1,1),qt,ut)}if(Tt.roof==="flat"){let ut=new te(Tt.shape==="round"?new pn(Tt.w/2,Tt.w/2,.01,32).toNonIndexed():new Me(Tt.w,Tt.d),new Xe({color:"#101522",transparent:!0,opacity:.6,side:Ze}));ut.rotation.x=-Math.PI/2,ut.position.y=Tt.h,$t.add(ut)}var $n=ES(),Zi=AS(),_n=new xi(new li({map:$n,color:"#5fd4ff",transparent:!0,opacity:.55,blending:Ge,depthWrite:!1,toneMapped:!1}));_n.scale.set(2.8,3.2,1),_n.position.set(0,1.25,-.05),$t.add(_n);var kn=Mt(Zi,1,.85);kn.scale.set(1.25,2.1,1),kn.position.set(0,1.05,0),kn.renderOrder=1,$t.add(kn);var gs=new Ce({uniforms:{uCol:{value:new Gt("#7cc8ff")},uI:{value:.22}},transparent:!0,depthWrite:!1,blending:Ge,side:Ze,vertexShader:`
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
        }`}),rr=new te(new Za(Tt.w*.75,12,24,1,!0),gs);rr.position.set(0,6,0),$t.add(rr)}let Ue=null,sa=[],ar=RS(),ra=new Gt("#3a404c"),A=new Gt("#9aa4b8"),Y=new Gt("#768096"),mt=new Qs({matcap:ar,color:ra}),ot=new Qs({matcap:ar,color:A}),ht=new Xe({color:"#28324a"}),Wt=$n,jt=[],Vt=[],Yt=[];for(let C of dt){let N=F(C.at),rt=(C.yaw||0)*Math.PI/180,at=Math.sin(rt),ut=Math.cos(rt);jt.push(Bs(N.x-at*.25,N.y,N.z-ut*.25,C.w+.5,C.h+.5,.42,rt));let ft=new te(new Me(C.w,C.h),C.feed==="penlight"?new Xe({map:wS(C.w/C.h,l),toneMapped:!1}):void 0);C.feed!=="penlight"&&Ut.add(ft,C.role||(C.feed==="cam"?"side":C.w/C.h<.3?"strip":"wall"),{w:C.w,h:C.h,x:N.x,y:N.y}),ft.position.copy(N),ft.rotation.y=rt,gt.add(ft),C.feed==="penlight"&&!Ue&&(Ue={sc:C,mesh:ft,pos:N,art:ft.material});let Pt=N.y+C.h/2+.38;Vt.push(Bs(N.x-at*.22,Pt,N.z-ut*.22,C.w+.6,.32,.52,rt));let le=Math.max(.55,C.w*.34);for(let pe of[-1,1]){let Fe=N.x+ut*(pe*le)-at*.24,ln=N.z-at*(pe*le)-ut*.24;if(Re.open){let ae=N.y+C.h/2;if(ae>.4){let je=N.x+ut*(pe*le)-at*.56,Be=N.z-at*(pe*le)-ut*.56;Vt.push(Bs(je,ae/2,Be,.36,ae,.36,rt))}}else{let je=Ae(Fe,ln)-Pt;je>.4&&Yt.push(Bs(Fe,Pt+je/2,ln,1,je,1))}}if(C.w>=3&&C.h>=2.5){let pe=new Xe({map:Wt,color:"#3898e8",transparent:!0,opacity:.06,blending:Ge,depthWrite:!1,side:Ze,toneMapped:!1}),Fe=new te(new Me(C.w*1.48,C.h*1.42),pe);Fe.position.set(N.x-at*.52,N.y,N.z-ut*.52),Fe.rotation.y=rt,Fe.layers.set(2),gt.add(Fe),sa.push({mat:pe,isMain:C.feed==="penlight"})}}ia(gt,new Oe(1,1,1),mt,jt),ia(gt,new Oe(1,1,1),ot,Vt),ia(gt,new pn(.04,.04,1,5),ht,Yt);let Jt=new cn;Jt.visible=!1,gt.add(Jt);let he=R(X.setback+X.d),we=X.w+4,ee=PS(we),Te=new Qs({matcap:ar,color:Y,alphaMap:ee,alphaTest:.45,side:Ze}),$e=Math.max(16,...dt.filter(C=>Math.abs(C.at[0])-C.w/2<X.w/2+2).map(C=>C.at[1]+C.h/2+1));Nt.truss=$e;let qe=new te(new Oe(we,.65,.65),Te);qe.position.set(0,$e+.3,R(X.setback+3)),ct.add(qe);let Ye=h?10:14,yn=new te(new Me(1,1),tm(Dt,Ye,[X.w-2,X.h*.8]));yn.scale.set(X.w-2,X.h*.8,1),yn.position.set(0,X.h/2,he+.04),Jt.add(yn);let Qt=Ue?Ue.sc.w:20,wn=Ue?Ue.pos.y+Ue.sc.h/2:12.6,De=Ue?Ue.pos.z:R(1);Ue&&(Dt.uCen.value=[Ue.pos.x,Ue.pos.y]);let Ki=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]],In=(C,N,rt,at,ut)=>n.some(ft=>ft.kind!=="floor"&&ft.y<ut&&ft.x>C-.4&&ft.x<N+.4&&ft.z>rt-.4&&ft.z<at+.4);for(let C of X.panels===!1?[]:[-1,1]){let N=Qt/2+.8;for(let[rt,at,ut]of Ki){let ft=C*(N+rt/2),Pt=De-.4-ut;if(In(ft-rt/2,ft+rt/2,Pt-.2,Pt+.2,wn+at))break;let le=Re.open?wn+at:Math.min(wn+at,Ae(ft,Pt)-1),pe=new te(new Me(1,1));Ut.add(pe,"panel",{w:rt,h:le-X.h,x:ft,y:(X.h+le)/2,group:"panels"}),pe.scale.set(rt,le-X.h,1),pe.position.set(ft,(X.h+le)/2,Pt),Jt.add(pe),N+=rt+.4}}Ut.finalize();let Bi=new Vr("#5fd4ff",0,145*H,1.4);Bi.position.set(0,Math.min(20,$e+2),he+Math.min(18,P*.2)),gt.add(Bi);let zi=[[-(X.w/2-1.5),1],[X.w/2-1.5,1],[-(X.w/2-6),1],[X.w/2-6,1],[-(Qt/2+1),0],[Qt/2+1,0]],Mi=om(Dt,zi.map(([C,N])=>({x:C,y:X.h+(!N&&Ft&&Math.abs(C)<Ft.w/2+.5?Ft.h:0),z:N?he-1:R(X.setback+1),sx:N?2.2:1.8,sy:N?10:8})));Mi.visible=!1,Jt.add(Mi);let Ee=hm(Jt,Dt,h?{truss:6,mh:8,up:6,follow:2}:{truss:12,mh:14,up:10,follow:2},{scale:1.6});Ee.beams.forEach(C=>{let{kind:N,i:rt,n:at}=C.userData,ut=(rt-(at-1)/2)/Math.max(1,(at-1)/2);if(N==="truss")C.position.set(ut*(X.w/2),$e,R(X.setback+3));else if(N==="mh")C.position.set(ut*(X.w/2-2),X.h+.3,R(X.setback+X.d*.35));else if(N==="up")C.position.set(ut*(X.w/2-1),X.h+.1,he-.3);else{let ft=Math.min(Z-6,Pe-4),Pt=(rt?1:-1)*Math.min(30,ne-8);C.position.set(Pt,Math.min(20,Ae(Pt,ft)-2),ft)}}),Ee.placeLenses();let on=fm({scene:gt,stage:ct,U:Dt,st:X,mainScreen:Ue,cagePos:St,front:he,trussY:$e,zBack:Z,venue:t,seats:n,fxCfg:T.fx,mobile:h,reduce:c,silhouetteTex:Zi,glowTex:$n}),vn=dm({scene:gt,camera:G,U:Dt,st:X,front:he,trussY:$e,zBack:Z,venue:t,mobile:h,reduce:c,glowTex:$n}),Ke=-99,nn=99,ei=0,tn=1,hf=1,ni=!1,ih=null,sh=-1,rh=h?1:2,$i=0,Si=rh,zs=null,aa=!1;function uf(C){let N=Jp(Dt,C&&C.length?C:["#02b4f5","#f8fafc"]);J.uniforms.uMono.value=new Set(N.map(rt=>rt.toLowerCase())).size<2?1:0,Ee.setColors(N)}uf(["#02b4f5","#f8fafc"]);function Um(C){let N=c?0:C*2,rt=N-Math.floor(N);return{t:C,swing:N,amp:.42,hit:c?0:Math.exp(-rt*3.2),raise:.35,colIdx:Math.floor(N/2),bright:1,clap:0,clapPulse:0,jump:0}}let Fm=new Gt("#fff3e2"),Om=new Gt("#7f93d8"),Bm=new Gt("#a89f92"),zm=new Gt("#1d202b"),km=new Gt(Re.open?"#090f1d":"#15161a"),Gm=new Gt("#020308"),Vm=new Gt("#c8b078"),Hm=new Gt("#f5c86b"),Wm=new Gt("#247a58"),Xm=new Gt("#34e09e"),qm=new Gt("#ff6b2b"),ff=new Gt("#101c32"),ii=new Gt,Ln={active:!1,c1:new Gt("#02b4f5"),c2:new Gt("#5fd4ff"),luma:.6};function Ym(C,N,rt){if(!C){Ln.active=!1,an.uVidMix.value=0;return}Ln.active=!0,Ln.c1.setRGB(C[0],C[1],C[2]),N?Ln.c2.setRGB(N[0],N[1],N[2]):Ln.c2.copy(Ln.c1),Ln.luma=hn.clamp(rt??.6,0,1),an.uVidCol.value.copy(Ln.c1),an.uVidMix.value=1,an.uVidLuma.value=Ln.luma}function Zm(C,N){tn+=(hf-tn)*Math.min(1,N*(c?60:2.5)),Ct.intensity=.18+2.1*tn,Ct.color.copy(Om).lerp(Fm,tn),Ct.groundColor.copy(zm).lerp(Bm,tn),xe&&xe.lightsMat&&(xe.lightsMat.opacity=.05+.87*tn),ye&&ye.color.setScalar(.1+.9*tn),et&&(et.color.copy(Hm).lerp(Vm,tn),et.opacity=.72-.47*tn),k&&k.color.copy(Xm).lerp(Wm,tn),Dt.uHouse.value=tn,kt.intensity=1.4*tn,gt.background.copy(Gm).lerp(km,tn),gt.fog.color.copy(gt.background);let rt=.32+.68*tn;if(mt.color.copy(ra).multiplyScalar(rt),ot.color.copy(A).multiplyScalar(rt),Te.color.copy(Y).multiplyScalar(rt),Ue){let ae=sh<0?1:Math.min(1,(C-sh)/900),je=ni&&!c&&ae<1?ae<.35?Math.floor(ae*26)%2?.85:.12:.35+.65*(ae-.35)/.65:.22+.78*(1-tn),Be=ni&&ae>=1?Math.max(je,1-tn*.78):je;Ue.art.color.setScalar(Be),Ut.setLevel(Be)}if(_s>=0&&uh(N),ch.visible=!(gn==="over"&&yt!=="level"&&!ni),Jt.visible=ha.visible=ni||tn<.98,!Jt.visible){Rt.color.set("#7cc8ff"),Rt.intensity=.45,se.color.set("#5fd4ff"),se.intensity=14,Bi.intensity=0,lt.value.set("#5fd4ff"),qt.emissive.copy(ff),qt.emissiveIntensity=.24,gs.uniforms.uCol.value.set("#7cc8ff"),gs.uniforms.uI.value=.22,_n.material.color.set("#5fd4ff"),_n.material.opacity=.45,kn.position.set(0,1.05,0),kn.scale.set(1.25,2.1,1);let ae=.055*(.4+.6*Ut.level());for(let je of sa)je.mat.color.set("#3898e8"),je.mat.opacity=ae;on.update(N,ni,null,tn),vn.update(N,!1,null,{house:tn,mode:gn,cmp:Je,pr:pt}),zs=null,$i=0,aa&&gn==="seat"&&He&&!Tn&&!qn&&(aa=!1,Ss()),gn!=="ado"&&(kn.visible=!0,_n.visible=!0),Ut.update(C,N,null,!1);return}let at=C/1e3,ut=ih&&ih(at)||Um(at);if(zs=ut,jp(Dt,ut),Ut.update(C,N,ut,ni),ut.fire?(Ke=ut.t,nn=.02,$i=Math.max($i,.95)):Ke>ut.t+.5?(Ke=-99,nn=99):nn<3&&(nn+=N),$i=Math.max(0,$i-N*1.9),ei=ut.t,Mi.visible=lm(Dt,nn),on.update(N,ni,ut,tn),vn.update(N,ni,ut,{house:tn,mode:gn,cmp:Je,pr:pt}),gn!=="ado"){let ae=!on.isRoam();kn.visible=ae,_n.visible=ae}let ft=Dt.uFireK.value,Pt=ut.hit||0,le=ut.raise||0,pe=Ln.active?.45+Ln.luma*.95:1;ii.copy(Dt.uC1.value),Ln.active&&ii.lerp(Ln.c1,.85),ii.lerp(qm,ft*.78),lt.value.copy(ii);let Fe=1-tn;Ct.groundColor.lerp(ii,Fe*(.24+Pt*.14+ft*.32)),Ct.color.lerp(ii,Fe*(.16+Pt*.1+ft*.22)),Ct.intensity+=Fe*(Pt*.08+le*.05+ft*.14)*pe,Rt.color.copy(ii),Rt.intensity=(.95+Pt*.95+le*.55+ft*1.4)*pe,se.color.copy(ii),se.intensity=(18+Pt*18+le*10+ft*28)*pe,Bi.color.copy(ii),Bi.intensity=Fe*(11+Pt*12+le*7+ft*22)*pe,qt.emissive.copy(ff).lerp(ii,.55+Pt*.35+ft*.4),qt.emissiveIntensity=(.42+Pt*.45+le*.22+ft*.75)*pe,gs.uniforms.uCol.value.copy(Ln.active?Ln.c2:ii),gs.uniforms.uI.value=(.26+Pt*.22+le*.14+ft*.28)*pe,_n.material.color.copy(ii),_n.material.opacity=(.5+Pt*.32+le*.18+ft*.3)*Math.min(1.25,pe);let ln=Ut.level();for(let ae of sa)ae.mat.color.copy(ae.isMain&&Ln.active?Ln.c1:ii),ae.mat.opacity=((ae.isMain?.24:.28)*ln+Pt*.14+le*.07+ft*.12)*pe;if(!c){let ae=Math.sin(ut.swing*Math.PI*.5)*(.06+le*.05),je=Pt*.055+(ut.jump||0)*Math.abs(Math.sin(ut.swing*Math.PI))*.14;kn.position.set(ae,1.05+je,0),kn.scale.set(1.25*(1+Pt*.025),2.1*(1+Pt*.03),1),_n.position.set(ae,1.25+je,-.05)}Ee.update(ut,{floorY:0,fk:ft,follow:(ae,je,Be)=>Be.set(St.x+Math.sin(je.t*.21+ae.userData.ph)*2,St.y+1.6,St.z+Math.sin(je.t*.17+ae.userData.ph)*.8)})}let ah=1280,oa=new Xe({color:0,transparent:!1,opacity:0,blending:hs,fog:!1}),la="art",Gn=null,xs=null,oh=0,vs=null,df=new me,pf=new me,mf=new me,Km=new me,gf=new U;function $m(){Gn||(Gn=document.createElement("div"),Gn.className="venue-css3d",Gn.setAttribute("aria-hidden","true"),Object.assign(Gn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Gn,wt.domElement))}function Jm(C,N={}){if(!Ue)return;let{sc:rt,mesh:at}=Ue;if(xs&&(xs.remove(),xs=null),la=C,C==="video"&&N.el){$m();let ut=N.el;oh=Math.round(ah*rt.h/rt.w),Object.assign(ut.style,{position:"absolute",left:"0",top:"0",width:ah+"px",height:oh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Gn.appendChild(ut),xs=ut,at.material=oa,Gn.hidden=!1}else Gn&&(Gn.hidden=!0),C==="lyrics"?(vs||(vs=TS(rt.w/rt.h)),vs.draw(N),at.material=vs.material):at.material=Ue.art}function jm(){let{sc:C,mesh:N}=Ue,rt=i.clientWidth,at=i.clientHeight;N.updateMatrixWorld(),G.updateMatrixWorld(),gf.setFromMatrixPosition(G.matrixWorld).applyMatrix4(Km.copy(N.matrixWorld).invert());let ut=gf.z>.05;if(N.material=ut?oa:Ue.art,!ut||!rt||!at){xs.style.visibility="hidden";return}df.set(C.w/ah,0,0,-C.w/2,0,-C.h/oh,0,C.h/2,0,0,1,0,0,0,0,1),mf.set(rt/2,0,0,rt/2,0,-at/2,0,at/2,0,0,1,0,0,0,0,1),pf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse).multiply(N.matrixWorld).multiply(df).premultiply(mf);let ft=pf.elements;ft[2]=0,ft[6]=0,ft[10]=1,ft[14]=0,xs.style.transform="matrix3d("+ft.map(Pt=>+Pt.toPrecision(9)).join(",")+")",xs.style.visibility="visible"}function Qm(C){la==="lyrics"&&vs&&vs.draw(C)}let bi=[];for(let C=0;C<n.length;C++)x.has(n[C].block)||bi.push(C);let lh=h?6e3:3e4,xf=h?14:22,vf=xf*xf,t0=h?16:36,ca=Math.min(lh,bi.length),wi=tf({aBase:3,aSeed:4,aMeta:2},ca),or=tf({aSeed:4},ca);or.setAttribute("aBase",wi.attributes.aBase),or.setAttribute("aMeta",wi.attributes.aMeta);let ch=new te(wi,gm(Dt,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),ha=new te(or,xm(Dt,{billboard:!0,near:[1.2,3.5]}));ch.frustumCulled=ha.frustumCulled=!1,ha.renderOrder=2,ha.visible=!1,gt.add(ch,ha);let lr=C=>{let N=Math.imul(C^2654435769,2246822507);return N^=N>>>13,N=Math.imul(N,3266489909),N^=N>>>16,(N>>>0)/4294967296};bi.sort((C,N)=>lr(C*7+5)-lr(N*7+5));let hh=0,_s=-1,_f=!1,ua=null,e0=7e3;function uh(C=0){let N=hh;if(_s>=0&&!c&&!ni){_s+=Math.max(0,C)*1e3;let rt=Math.min(1,_s/e0);N=Math.round(hh*(1-Math.pow(1-rt,2))),rt>=1&&(_s=-1)}else _s=-1;wi.instanceCount=or.instanceCount=N}function n0(C,N){let rt=Dt.uSkipA.value,at=Dt.uSkipB.value;C?(rt[0]=C.x,rt[1]=C.y,rt[2]=C.z):rt[0]=rt[1]=rt[2]=1e9,N?(at[0]=N.x,at[1]=N.y,at[2]=N.z):at[0]=at[1]=at[2]=1e9}function Lo(C,N){n0(C,N);let rt=bi.length>lh;if(_f){if(!rt||!C&&!ua)return;if(C&&ua){let Be=C.x-ua[0],en=C.z-ua[1];if(Be*Be+en*en<t0)return}}_f=!0,ua=C?[C.x,C.z]:null;let at=wi.attributes.aBase.array,ut=wi.attributes.aSeed.array,ft=wi.attributes.aMeta.array,Pt=or.attributes.aSeed.array,pe=Math.max(.05,(lh-(h?600:2800))/Math.max(1,bi.length)),Fe=C?C.x:0,ln=C?C.z:0,ae=0,je=(Be,en)=>{let Yn=r?r[Be]:1.65,Qi=Yn/1.65,Ri=lr(Be*3+1),xa=lr(Be*3+2),Xs=en.row+en.num,va=ae*2,yh=ae*3,bs=ae*4;at[yh]=en.x,at[yh+1]=en.y,at[yh+2]=en.z,ft[va]=en.yaw,ft[va+1]=Yn,ut[bs]=Ri,ut[bs+1]=Xs,ut[bs+2]=xa,ut[bs+3]=Qi,Pt[bs]=Ri,Pt[bs+1]=Xs,Pt[bs+2]=xa,Pt[bs+3]=.7+xa*.2,ae++};if(rt&&C){for(let Be=0;Be<bi.length&&ae<ca;Be++){let en=bi[Be],Yn=n[en],Qi=Yn.x-Fe,Ri=Yn.z-ln;Qi*Qi+Ri*Ri<vf&&je(en,Yn)}for(let Be=0;Be<bi.length&&ae<ca;Be++){let en=bi[Be],Yn=n[en],Qi=Yn.x-Fe,Ri=Yn.z-ln;Qi*Qi+Ri*Ri<vf||lr(en)<pe&&je(en,Yn)}}else for(let Be=0;Be<bi.length&&ae<ca;Be++){let en=bi[Be],Yn=n[en];rt&&lr(en)>=pe||je(en,Yn)}hh=ae,uh(0),wi.attributes.aBase.needsUpdate=!0,wi.attributes.aSeed.needsUpdate=!0,wi.attributes.aMeta.needsUpdate=!0,or.attributes.aSeed.needsUpdate=!0}d&&(_s=0);let Ti=new cn,yf=new te(new pn(.25,.25,30,12,1,!0),new Xe({color:"#f59e0b",transparent:!0,opacity:.35,blending:Ge,depthWrite:!1,toneMapped:!1}));yf.position.y=15,Ti.add(yf);let Mf=new te(new pn(.9,.9,.06,24),new Xe({color:"#f59e0b",toneMapped:!1}));Mf.position.y=.05,Ti.add(Mf),Ti.visible=!1,gt.add(Ti);let Je=null,ki=new An(50,1,.2,500*H),ks=Ti.clone(!0);ks.traverse(C=>{C.material&&(C.material=C.material.clone(),C.material.color.set("#5fd4ff"))}),ks.traverse(C=>C.layers.set(1)),G.layers.enable(1),G.layers.enable(2),ki.layers.enable(2),G.layers.enable(4),ki.layers.enable(4),gt.add(ks);let fa=()=>i.clientHeight>i.clientWidth*1.05,Vn=new jc(G,wt.domElement);Vn.target.copy(st),Vn.enableDamping=!0,Vn.dampingFactor=.08,Vn.minDistance=12,Vn.maxDistance=170*H,Vn.maxPolarAngle=Math.PI/2-.04,Vn.update();let gn="over",He=null,Gs=-1,cr=1.55,Vs=0,ys=0,si=Os,Do=0,Tn=null,Ji=new U(...s.cage),fh=St.clone().add(new U(0,1.5,0)),Sf=80,dh=()=>gn==="ado"?fh.clone():new U(He.x,He.y+cr,He.z),Ms=()=>gn==="seat"||gn==="ado",Hs=()=>gn==="ado"?Sf:Os,No=()=>Ms()?+(Hs()/si).toFixed(2):1,ji=null,i0=()=>{let C=(Je&&!fa()?i.clientWidth/2:i.clientWidth)*ji.mm;return hn.clamp(hn.radToDeg(2*Math.atan(C/2/ji.dist)),3,Hs())},ph=()=>{ji&&(ji=null,Uo=null)},Uo=null;function ui(){ji&&Ms()&&(si=i0());let C=G.aspect||1,N=Ms()?si:62;G.near=gn==="over"?1.5:.2,G.fov=Math.min(80,hn.radToDeg(2*Math.atan(Math.tan(hn.degToRad(N)/2)/C))),G.updateProjectionMatrix();let rt=No();b&&rt!==Uo&&(Uo=rt,b(rt,!!ji))}function s0(){return new U(Math.sin(Vs)*Math.cos(ys),Math.sin(ys),Math.cos(Vs)*Math.cos(ys))}function Fo(C){let N=C.clone().sub(G.position);Vs=Math.atan2(N.x,N.z),ys=Math.atan2(N.y,Math.hypot(N.x,N.z))}let r0=C=>Math.atan2(Math.sin(C),Math.cos(C));function Oo(){let C=r0(Vs-Do),N=hn.degToRad(150);Vs=Do+hn.clamp(C,-N,N),ys=hn.clamp(ys,-hn.degToRad(60),hn.degToRad(60))}function Ss(C=0,N=0,rt=0){let at=dh();C&&(at.y+=C),G.position.copy(at);let ut=Vs+N,ft=ys+rt;G.lookAt(at.x+Math.sin(ut)*Math.cos(ft),at.y+Math.sin(ft),at.z+Math.cos(ut)*Math.cos(ft))}function mh(C,N,rt){let at=G.position.clone(),ut=G.position.clone().add(G.getWorldDirection(new U).multiplyScalar(20));if(c){G.position.copy(C),G.lookAt(N),rt();return}let ft=at.clone().lerp(C,.5),Pt=new U(ft.x*.5,Math.max(at.y,C.y)+Math.min(30,at.distanceTo(C)*.35),ft.z*.5);Tn={t0:performance.now(),dur:1200,fromPos:at,toPos:C,fromLook:ut,toLook:N,ctrl:Pt,done:rt}}function a0(C){let N=Math.min(1,(C-Tn.t0)/Tn.dur),rt=N<.5?4*N*N*N:1-Math.pow(-2*N+2,3)/2,at=Tn.fromPos.clone().lerp(Tn.ctrl,rt),ut=Tn.ctrl.clone().lerp(Tn.toPos,rt);if(G.position.copy(at.lerp(ut,rt)),G.lookAt(Tn.fromLook.clone().lerp(Tn.toLook,rt)),N>=1){let ft=Tn.done;Tn=null,ft()}}function Bo(C){kn.visible=C,_n.visible=C,rr.visible=C}function o0(C={}){qn=null,gn="ado",da(!1),Vn.enabled=!1,Q.visible=!1,q&&(q.visible=!0),O&&O.mesh&&(O.mesh.visible=!0),Ti.visible=!!He,Bo(!1),Do=0,si=Sf;let N=He?new U(He.x,He.y+1,He.z):new U(0,6,Z),rt=()=>{G.position.copy(fh),Fo(N),Oo(),Ss(),ui()};C.fly?mh(fh,N,rt):rt()}let qn=null;function l0(C,N,rt){let at=C.map(Pt=>new U(Pt.at[0],Pt.at[1]+N,Pt.at[2])),ut=[0];for(let Pt=1;Pt<at.length;Pt++)ut.push(ut[Pt-1]+at[Pt].distanceTo(at[Pt-1]));let ft=ut[ut.length-1];gn="walk",da(!1),Tn=null,Vn.enabled=!1,Q.visible=!1,q&&(q.visible=!0),O&&O.mesh&&(O.mesh.visible=!0),Ti.visible=!0,Bo(!0),si=Os,ui(),qn={P:at,cum:ut,L:ft,t0:performance.now(),speed:Math.max(3,ft/14),done:rt,look:null},wf(qn.t0)}function bf(C){let{P:N,cum:rt}=qn,at=1;for(;at<N.length-1&&rt[at]<C;)at++;let ut=rt[at]>rt[at-1]?(C-rt[at-1])/(rt[at]-rt[at-1]):1;return N[at-1].clone().lerp(N[at],hn.clamp(ut,0,1))}function wf(C){let N=qn,rt;if(c){let le=Math.min(N.P.length-1,Math.floor((C-N.t0)/1200));rt=N.cum[le]}else rt=Math.min(N.L,(C-N.t0)/1e3*N.speed);let at=bf(rt),ut=bf(Math.min(N.L,rt+5)).setY(at.y),ft=hn.clamp(1-(N.L-rt)/6,0,1),Pt=ut.distanceTo(at)<.3?Ji.clone():ut.lerp(Ji,ft*ft);N.look=N.look?N.look.lerp(Pt,c?1:.12):Pt,G.position.copy(at),G.lookAt(N.look),rt>=N.L&&(!c||C-N.t0>=1200*N.P.length)&&Tf()}function Tf(){let C=qn&&qn.done;qn=null,zo({fly:!1}),C&&C()}function zo(C={}){qn=null,Bo(!0),gn="seat",da(!1),Vn.enabled=!1,Q.visible=!1,q&&(q.visible=!0),O&&O.mesh&&(O.mesh.visible=!0),Ti.visible=!1,Do=He.yaw;let N=dh(),rt=()=>{G.position.copy(N),Fo(Ji),Oo(),Ss(),ui()};si=Os,C.fly?mh(N,Ji,rt):rt()}function c0(C={}){qn=null,Bo(!0),gn="over",da(!0),I(),Q.visible=!0,q&&(q.visible=!1),O&&O.mesh&&(O.mesh.visible=!1),Ti.visible=!!He,ui();let N=vt.clone(),rt=st.clone();if(He){let ut=new U(He.x,He.y,He.z),ft=new U(He.x-Ji.x,0,He.z-Ji.z).normalize();N=ut.clone().add(ft.multiplyScalar(22)).add(new U(0,24,0)),rt=ut.clone().lerp(Ji,.45)}let at=()=>{G.position.copy(N),Vn.target.copy(rt),Vn.enabled=!0,Vn.update()};C.fly?(Vn.enabled=!1,mh(N,rt,at)):at()}let Af=new Gt("#ffffff");function Ef(C){if(Gs>=0&&_[Gs]){let N=_[Gs];N.mesh.setColorAt(N.localIdx,W[Gs]||z[Gs]),N.mesh.instanceColor.needsUpdate=!0}if(Gs=C,C>=0&&_[C]){let N=_[C];N.mesh.setColorAt(N.localIdx,yt==="level"?Dm:Af),N.mesh.instanceColor.needsUpdate=!0}}function da(C){yt==="level"&&Cf(C||!At?z:nt=nt||h0())}function h0(){let C=new Map;return n.map((N,rt)=>{let at=At(N);if(!at)return z[rt];let ut=x.has(N.block),ft=ut?at+"|b":at;return C.has(ft)||C.set(ft,new Gt(at).multiplyScalar(ut?.45:1)),C.get(ft)})}function Cf(C){if(C!==W){W=C;for(let N=0;N<n.length;N++){let{mesh:rt,localIdx:at}=_[N];rt.setColorAt(at,N===Gs?yt==="level"?Dm:Af:C[N])}for(let N of E)N.instanceColor.needsUpdate=!0}}function u0(C,N){yt=N?C||"custom":"level",N?Cf(N.map((rt,at)=>rt?new Gt(rt):z[at])):da(gn==="over")}let Jn=wt.domElement,Ai=new Map,Ei=null,ko=0,Rf=Os,pa=!1;Jn.addEventListener("pointerdown",C=>{if(qn){Tf();return}if(Ai.set(C.pointerId,{x:C.clientX,y:C.clientY}),Ai.size===1&&!pa)Ei={x:C.clientX,y:C.clientY,t:performance.now(),moved:!1};else if(Ai.size>=2){pa=!0,Ei&&(Ei.moved=!0);let[N,rt]=[...Ai.values()];ko=Math.hypot(N.x-rt.x,N.y-rt.y),Rf=si}Ms()&&Jn.setPointerCapture(C.pointerId)}),Jn.addEventListener("pointermove",C=>{let N=Ai.get(C.pointerId);if(!N)return;let rt=C.clientX-N.x,at=C.clientY-N.y;if(N.x=C.clientX,N.y=C.clientY,Ei&&Math.hypot(C.clientX-Ei.x,C.clientY-Ei.y)>6&&(Ei.moved=!0),!Ms()||Tn)return;if(Ai.size===2){pa=!0;let[ft,Pt]=[...Ai.values()],le=Math.hypot(ft.x-Pt.x,ft.y-Pt.y);ko>0&&le>0&&(ph(),si=hn.clamp(Rf*ko/le,nh,Hs()),ui());return}let ut=hn.degToRad(G.fov)/(Je&&fa()?Jn.clientHeight/2:Jn.clientHeight);Vs+=rt*ut,ys+=at*ut,Oo(),Ss()});let Pf=C=>{Ai.delete(C.pointerId),Ai.size<2&&(ko=0),!pa&&Ai.size===0&&Ei&&!Ei.moved&&performance.now()-Ei.t<500&&C.type==="pointerup"&&f0(C),Ai.size||(Ei=null,pa=!1)};Jn.addEventListener("pointerup",Pf),Jn.addEventListener("pointercancel",Pf),Jn.addEventListener("wheel",C=>{Ms()&&(C.preventDefault(),ph(),si=hn.clamp(si*Math.exp(C.deltaY*.0015),nh,Hs()),ui())},{passive:!1});let gh=new ho,If=new Ht;gh.layers.enable(4);function f0(C){let N=Jn.getBoundingClientRect(),rt=(C.clientX-N.left)/N.width,at=(C.clientY-N.top)/N.height;if(Je)if(fa()){if(at>.5)return;at*=2}else{if(rt>.5)return;rt*=2}If.set(rt*2-1,-at*2+1),gh.setFromCamera(If,G);let ut=gh.intersectObjects(E,!1)[0],ft=ut&&ut.instanceId!=null?ut.object.userData.globalIndices[ut.instanceId]:-1;ft>=0&&S&&S(n[ft])}function d0(){let C=i.clientWidth,N=i.clientHeight;return fa()?{a:[0,N/2,C,N/2],b:[0,0,C,N/2]}:{a:[0,0,C/2,N],b:[C/2,0,C/2,N]}}function p0(){let{a:C,b:N}=d0();wt.setScissorTest(!0),G.aspect=C[2]/C[3],ui(),wt.setViewport(...C),wt.setScissor(...C),wt.render(gt,G),ki.aspect=N[2]/N[3],ki.fov=Math.min(80,hn.radToDeg(2*Math.atan(Math.tan(hn.degToRad(Os)/2)/ki.aspect))),ki.updateProjectionMatrix(),wt.setViewport(...N),wt.setScissor(...N),wt.render(gt,ki),wt.setScissorTest(!1),wt.setViewport(0,0,i.clientWidth,i.clientHeight)}function Go(){Je&&(ki.position.set(Je.seat.x,Je.seat.y+cr,Je.seat.z),ki.lookAt(Ji))}function Ws(){let C=i.clientWidth,N=i.clientHeight;!C||!N||(wt.setSize(C,N,!1),G.aspect=C/N,ui())}let Lf=new ResizeObserver(Ws);Lf.observe(i),Ws();let xh=!1,Vo=!1,Ho=!1,Wo=!0,Ci=0,vh=0,_h=0,Xo=0,ma=performance.now(),Df=new IntersectionObserver(C=>{Wo=C[0].isIntersecting,Wo&&!Ci&&ga()});Df.observe(i);function ga(){if(Ci=0,!xh||Vo||Ho||!Wo||document.hidden)return;let C=performance.now(),N=C-ma;if(ma=C,Zm(C,Math.min(.1,Math.max(0,N)/1e3)),Tn)a0(C);else if(qn)wf(C);else if(gn==="over")Vn.update();else if(gn==="seat"&&He&&ni&&!c&&zs){let rt=C/1e3,at=zs.hit||0,ut=zs.raise||0,ft=Math.sin(rt*1.15)*.0022+Math.sin(rt*2.7)*9e-4,Pt=Math.sin(rt*1.75)*.014+at*.012+(zs.jump||0)*Math.abs(Math.sin(zs.swing*Math.PI))*.045,le=$i>.01?$i*$i:0,pe=ft+(le?Math.sin(rt*48)*.009*le:0),Fe=Math.cos(rt*.92)*.0016+at*.0018*(.5+ut*.5)+(le?Math.cos(rt*54)*.008*le:0);Ss(Pt,pe,Fe),aa=!0}else aa&&gn==="seat"&&He&&!Tn&&!qn&&(aa=!1,Ss());if(Ut.render(G,i.clientHeight*pt,Math.min(100,Math.max(0,N)),C),Je){let rt=la==="video"&&Ue;rt&&(Ue.mesh.material=Ue.art),Gn&&(Gn.style.visibility="hidden"),p0(),rt&&(Ue.mesh.material=oa)}else Gn&&(Gn.style.visibility=""),xs&&jm(),wt.render(gt,G);if(N>0&&N<=250&&(_h+=Math.min(100,N),++vh===60)){let rt=_h/vh;rt>22?(Xo=0,pt>1?(pt=Math.max(1,pt-.25),wt.setPixelRatio(pt),Ws()):rt>24&&Si>1?(Si=1,vn.setTier(Si)):rt>30&&Si>0&&(Si=0,vn.setTier(Si))):rt<18&&(Si<rh||pt<it)?++Xo>=3&&(Xo=0,Si<rh?(Si++,vn.setTier(Si)):pt<it&&(pt=Math.min(it,pt+.25),wt.setPixelRatio(pt),Ws())):Xo=0,vh=0,_h=0}Ci=requestAnimationFrame(ga)}let Nf=()=>{!document.hidden&&!Ho&&!Ci&&(ma=performance.now(),ga())};document.addEventListener("visibilitychange",Nf);let Uf=C=>{C.preventDefault(),Ho=!0,Ci&&(cancelAnimationFrame(Ci),Ci=0),y&&y(C)},Ff=C=>{Ho=!1,ma=performance.now(),Ws(),M&&M(C),xh&&!Vo&&Wo&&!document.hidden&&!Ci&&ga()};if(Jn.addEventListener("webglcontextlost",Uf,!1),Jn.addEventListener("webglcontextrestored",Ff,!1),g&&(Je={seat:g},ks.visible=!0,ks.position.set(g.x,g.y,g.z)),m){He=m,cr=v,Dt.uStand.value=p?1:0;let C=B.has(m)?B.get(m):n.indexOf(m);Ef(C),Lo(m,Je&&Je.seat),Ut.setSeat(m),Ti.position.set(m.x,m.y,m.z),Je&&Go(),zo({fly:!1})}else cr=v,Dt.uStand.value=p?1:0,Lo(null,Je&&Je.seat),Je&&Go(),I(),Q.visible=!0,q&&(q.visible=!1),O&&O.mesh&&(O.mesh.visible=!1);function m0(){return wt.getContext().isContextLost()||wt.info.programs.every(C=>C.isReady())}wt.compile(gt,G);let g0=performance.now();return{ready:new Promise((C,N)=>{(function rt(){if(Vo){C(!1);return}if(!m0()&&performance.now()-g0<15e3){setTimeout(rt,10);return}try{xh=!0,ma=performance.now(),Ci||ga(),C(!0)}catch(at){N(at)}})()}),setSeat(C,N,rt={}){He=C,cr=N,Dt.uStand.value=rt.stand??N>1.3?1:0,Ef(B.has(C)?B.get(C):n.indexOf(C)),Lo(C,Je&&Je.seat),Ut.setSeat(C),Ti.position.set(C.x,C.y,C.z),zo({fly:!!rt.fly})},setEye(C,N=C>1.3){if(cr=C,Go(),Dt.uStand.value=N?1:0,gn==="seat"&&He&&!Tn){let rt=s0();G.position.copy(dh()),Fo(G.position.clone().add(rt)),Ss()}},setMode(C,N={}){C==="seat"&&He?zo(N):C==="over"?c0(N):C==="ado"&&o0(N)},getState(){return{mode:gn,flying:!!Tn||!!qn,crowd:wi.instanceCount,compare:Je&&`${Je.seat.block}-${Je.seat.row}-${Je.seat.num}`,split:Je?fa()?"v":"h":null,cam2:Je?ki.position.toArray().map(C=>+C.toFixed(2)):null,seat:He&&`${He.block}-${He.row}-${He.num}`,camera:G.position.toArray().map(C=>+C.toFixed(2)),fov:+G.fov.toFixed(1),pixelRatio:pt,show:ni,house:+tn.toFixed(2),fire:Dt.uFireK.value>0,screen:la,heat:yt,venueFx:on.state(),immersion:vn.state(),perf:{tier:Si,pixelRatio:pt},videoColor:Ln.active,led:Ut.state(),sides:Ut.state().side.map(()=>+Ut.level().toFixed(2)),dir:G.getWorldDirection(new U).toArray().map(C=>+C.toFixed(2))}},setShow(C,N){C&&!ni&&(sh=performance.now(),_s=-1,uh(0)),ni=!!C,hf=C?0:1,N!==void 0&&(ih=N)},setCompare(C){Je=C?{seat:C}:null,ks.visible=!!C,C&&(ks.position.set(C.x,C.y,C.z),Go()),Lo(He,C),C||Ws()},snapshot(C=1200){let N=la==="video"&&Ue;N&&(Ue.mesh.material=Ue.art),Je&&(G.aspect=i.clientWidth/i.clientHeight,ui()),wt.render(gt,G);let rt=wt.domElement,at=Math.min(1,C/rt.width),ut=document.createElement("canvas");ut.width=Math.round(rt.width*at),ut.height=Math.round(rt.height*at);let ft=ut.getContext("2d");return ft.fillStyle="#020308",ft.fillRect(0,0,ut.width,ut.height),ft.drawImage(rt,0,0,ut.width,ut.height),N&&(Ue.mesh.material=oa),ut},zoom(C){return ph(),Ms()?(si=hn.clamp(Hs()/Math.max(1,C),nh,Hs()),ui(),No()):1},zoomMax:()=>+(Os/nh).toFixed(2),lifeSize(C){return ji=C&&C.mm>0&&C.dist>0?{mm:C.mm,dist:C.dist}:null,!ji&&Ms()&&(si=Hs()),Uo=null,ui(),No()},isLife:()=>!!ji,getZoom:No,walk(C,N,rt){He&&C&&C.length>1&&l0(C,N,rt)},look(C){gn!=="seat"||!He||Tn||(Fo(C==="screen"&&s.screen?new U(...s.screen):Ji),Oo(),si=Os,Ss(),ui())},setPen:uf,setVideoColor:Ym,setHeat:u0,setRoam:C=>on.setRoam(C),setLedChart:C=>Ut.setChartMode(C),setScreen:Jm,setScreenText:Qm,setSideText:C=>Ut.setLine(C),setSideSong:C=>Ut.setSong(C),setSideInfo:C=>Ut.setInfo(C),fire(){Ke=ei>0?ei:performance.now()/1e3,nn=.02,$i=1,on.triggerWater(),vn.launchConfetti()},pump:()=>vn.pump(),confetti:()=>vn.launchConfetti(),resize:Ws,dispose(){Vo=!0,cancelAnimationFrame(Ci),Ci=0,document.removeEventListener("visibilitychange",Nf),Jn.removeEventListener("webglcontextlost",Uf),Jn.removeEventListener("webglcontextrestored",Ff),Lf.disconnect(),Df.disconnect(),Vn.dispose(),Ut.dispose();let C=new Set,N=new Set,rt=new Set,at=ft=>{ft&&ft instanceof On&&!rt.has(ft)&&(rt.add(ft),ft.dispose())},ut=ft=>{if(!(!ft||N.has(ft))){N.add(ft);for(let Pt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])at(ft[Pt]);if(ft.uniforms)for(let Pt of Object.values(ft.uniforms))Pt&&Pt.value&&at(Pt.value);ft.dispose()}};gt.traverse(ft=>{ft.geometry&&!C.has(ft.geometry)&&(C.add(ft.geometry),ft.geometry.dispose()),Array.isArray(ft.material)?ft.material.forEach(ut):ut(ft.material)}),ut(oa),Ue&&ut(Ue.art),vs&&ut(vs.material),at(ar),at(ee),at(Lt),at($n),at(Zi),wt.dispose(),Jn.remove(),Gn&&Gn.remove()}}}function Oi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function bS(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),a=Math.ceil(n/r),[o,l]=Oi(r*s,a*s),c=s/2,h=s*(56/128),d=s*(104/128),u=new Float32Array(n*3),f=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let b=0;b<n;b++){let[y,M]=e[b],T=b%r,x=Math.floor(b/r),w=T*s+c,D=x*s+c,R=t&&t[y]||y;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(w,D,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let L=Math.round(s*(R.length>1?50:64)/128);l.font=`700 ${L}px system-ui, sans-serif`;let V=l.measureText(R).width;V>d&&(L=Math.floor(L*d/V),l.font=`700 ${L}px system-ui, sans-serif`),l.fillText(R,w,D+s*(4/128)),u[b*3]=M.x/M.n,u[b*3+1]=M.y+(M.floor?3:5),u[b*3+2]=M.z/M.n,f[b*3]=T,f[b*3+1]=x,f[b*3+2]=M.floor?2.6:4}let m=new Qe(o),v=new Me(1,1),p=new vi;p.index=v.index,p.setAttribute("position",v.getAttribute("position")),p.setAttribute("uv",v.getAttribute("uv")),p.setAttribute("aPos",new ke(u,3)),p.setAttribute("aCell",new ke(f,3)),p.instanceCount=n;let g=new Ce({uniforms:{uMap:{value:m},uGrid:{value:[r,a]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),S=new te(p,g);return S.frustumCulled=!1,S.renderOrder=10,S}function wS(i,t=null){let n=Math.round(1024/i),[s,r]=Oi(1024,n),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#04060c"),a.addColorStop(1,"#0b1830"),r.fillStyle=a,r.fillRect(0,0,1024,n);let o=32,l=_S.map(m=>{let[v,p]=Oi(o,o),g=p.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);return g.addColorStop(0,m),g.addColorStop(1,"transparent"),p.fillStyle=g,p.fillRect(0,0,o,o),v}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let m=0;m<200;m++){let v=h()*1024,p=n*(.45+h()*.6),g=4+h()*h()*26,S=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(S,v-g,p-g,g*2,g*2)}r.globalAlpha=1;let d=r.createLinearGradient(0,n*.3,0,n*.5);d.addColorStop(0,"transparent"),d.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),d.addColorStop(1,"transparent"),r.fillStyle=d,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let m=n*.06,v=n*.12;for(let[p,g,S,b]of[[m,m,1,1],[1024-m,m,-1,1],[m,n-m,1,-1],[1024-m,n-m,-1,-1]])r.beginPath(),r.moveTo(p,g+b*v),r.lineTo(p,g),r.lineTo(p+S*v,g),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let f=new Qe(s);return f.colorSpace=Le,f.anisotropy=4,f}function TS(i){let e=Math.round(1024/i),[n,s]=Oi(1024,e),r=new Qe(n);r.colorSpace=Le,r.anisotropy=4;let a=new Xe({map:r,toneMapped:!1,fog:!1});function o({line:l="",cue:c="",pen:h=[]}={}){let d=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),d.slice(0,4).forEach((f,m,v)=>{let p=1024*(m+.5)/v.length,g=s.createRadialGradient(p,e*1.05,0,p,e*1.05,e*.9);g.addColorStop(0,f),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=d[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:a,draw:o}}function AS(){let[i,t]=Oi(256,432);NS(t,128,20,400,"#020308");let e=new Qe(i);return e.colorSpace=Le,e}function ES(){let[i,t]=Oi(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Qe(i);return n.colorSpace=Le,n}function CS(){let i=[],t=[],e=(a,o,l,c,h,d)=>{i.push(...a,...o,...l,...a,...l,...c);for(let u of[h,h,d,h,d,d])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new dn;return r.setAttribute("position",new Ne(i,3)),r.setAttribute("color",new Ne(t,3)),r.computeVertexNormals(),r}function RS(){let[t,e]=Oi(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let a=0;a<128;a+=2){let o=Math.sin(a*12.9898)*43758.5453;e.fillStyle=o-Math.floor(o)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,a,128,1)}let r=new Qe(t);return r.colorSpace=Le,r}function PS(i){let[t,e]=Oi(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new Qe(t);return n.wrapS=pi,n.wrapT=pi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function IS(){let[i,t]=Oi(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new Qe(i);return e.wrapS=e.wrapT=pi,e.colorSpace=Le,e.anisotropy=4,e}function LS(){let[i,t]=Oi(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new Qe(i);return e.wrapS=e.wrapT=pi,e.colorSpace=Le,e}function DS(i){let[t,e]=Oi(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new Qe(t);return s.colorSpace=Le,s}function NS(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{OT as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
