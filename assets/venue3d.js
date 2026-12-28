var C0=Object.create;var Hf=Object.defineProperty;var R0=Object.getOwnPropertyDescriptor;var P0=Object.getOwnPropertyNames;var I0=Object.getPrototypeOf,L0=Object.prototype.hasOwnProperty;var D0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var N0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of P0(t))!L0.call(i,s)&&s!==e&&Hf(i,s,{get:()=>t[s],enumerable:!(n=R0(t,s))||n.enumerable});return i};var U0=(i,t,e)=>(e=i!=null?C0(I0(i)):{},N0(t||!i||!i.__esModule?Hf(e,"default",{value:i,enumerable:!0}):e,i));var lm=D0((am,nh)=>{(function(i,t){typeof nh=="object"&&nh.exports?nh.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:am,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(y){return{m:"vj",vj:y}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(y,w){return(y%w+w)%w},h=function(y){var w=Math.imul((y|0)^2654435769,2246822507);return w^=w>>>13,w=Math.imul(w,3266489909),(w^w>>>16)>>>0};function f(y){if(!y)return"";if(y.listen)return"listen";var w=y.acts&&y.acts.length?y.acts[0]:"";return w==="clap"&&y.call&&String(y.call).indexOf("\u53CD\u62CD")>=0?"offbeat":w}function u(y,w,x){var A=y.lines[w],N=y.lines[w+1];return A.dur!=null?A.t+A.dur:N?Math.min(N.t,A.t+10):Math.min(x,A.t+6)}function d(y){return y.beat?{P:60/y.beat[0],b0:+y.beat[1]||0,bars:!!y.beat[2]}:null}function m(y){return function(w){if(!y)return w;var x=Math.round((w-y.b0)/y.P),A=y.b0+x*y.P;if(y.bars){var N=Math.round((w-y.b0)/(4*y.P))*4,R=y.b0+N*y.P;Math.abs(R-w)<=.75*y.P&&(A=R)}return Math.max(0,A)}}function _(y,w){var x=d(y),A=[];return w=w||1e9,y.lines.forEach(function(N,R){var D=f(N);if(i[D]){var V=u(y,R,w),$=A.length;if(x&&(D==="clap"||D==="offbeat"||D==="jump"||D==="wave"))for(var I=Math.ceil((N.t-x.b0)/x.P-.3),j=Math.floor((V-.05-x.b0)/x.P),W=I;W<=j&&A.length-$<64;W++)D==="offbeat"&&c(W,2)!==1||D==="wave"&&c(W,2)!==0||A.push({t:x.b0+W*x.P,kind:D,len:0,label:"",line:R,first:A.length===$});A.length===$&&A.push({t:N.t,kind:D,len:Math.max(0,Math.min(V-N.t,6)),label:D==="call"?String(N.call||""):"",line:R,first:!0})}}),A.sort(function(N,R){return N.t-R.t})}function p(y,w){w=w||{};var x=y.lines||[],A=x.length,N=d(y),R=m(N),D=A?u(y,A-1,1/0):0,V=w.dur>0?w.dur:A?D+6:60,$=function(Mt){return N?Mt*N.P:Mt*.5},I=N?Math.min(3,Math.max(1.5,$(4))):2,j=N?Math.max(3,$(8)):3.5,W=N?Math.max(6,$(16)):8,tt=[];x.forEach(function(Mt,Ot){var it=f(Mt),T=u(y,Ot,V);i[it]?tt.push({t0:Math.max(0,Mt.t-I),t1:T+.3,type:"chart",pri:3,line:Ot}):tt.push({t0:Mt.t,t1:T,type:it==="sing"?"sing":it==="listen"||y.ballad?"calm":"lyric",pri:it==="sing"?2:1,line:Ot})}),y.climax!=null&&y.climax<V&&tt.push({t0:y.climax,t1:Math.min(V,y.climax+Math.max(4,$(8))),type:"climax",pri:4,line:-1});var vt=[0,V];tt.forEach(function(Mt){vt.push(Math.min(V,Math.max(0,Mt.t0)),Math.min(V,Math.max(0,Mt.t1)))}),vt.sort(function(Mt,Ot){return Mt-Ot});for(var U=A?x[0].t:V,z=[],P=0;P<vt.length-1;P++){var nt=vt[P],gt=vt[P+1];if(!(gt-nt<.001)){var X=(nt+gt)/2,et=null;tt.forEach(function(Mt){X>=Mt.t0&&X<Mt.t1&&(!et||Mt.pri>et.pri||Mt.pri===et.pri&&Mt.t0>et.t0)&&(et=Mt)});var ot=et?et.type:X<U?"intro":X>=D?"outro":"gap";z.push({t0:nt,t1:gt,type:ot,line:et?et.line:-1,starts:et&&et.type!=="chart"&&et.type!=="climax"&&Math.abs(nt-x[et.line].t)<.001?[nt]:[]})}}var Dt=Math.max(2.5,$(4)),q=[];z.forEach(function(Mt){var Ot=q[q.length-1];if(Ot&&Ot.type===Mt.type){Ot.t1=Mt.t1,Ot.starts=Ot.starts.concat(Mt.starts);return}q.push({t0:Mt.t0,t1:Mt.t1,type:Mt.type,line:Mt.line,starts:Mt.starts.slice()})});var At=function(Mt){return Mt.type==="chart"||Mt.type==="climax"};for(P=1;P<q.length-1;P++)!At(q[P])&&q[P-1].type==="chart"&&q[P+1].type==="chart"&&q[P].t1-q[P].t0<Dt&&(q[P-1].t1=q[P+1].t1,q.splice(P,2),P--);var Ft=function(Mt){return Mt&&(Mt.type==="lyric"||Mt.type==="calm"||Mt.type==="sing")};for(P=0;P<q.length;P++){var wt=q[P];wt.type!=="gap"||wt.t1-wt.t0>=j||(Ft(q[P-1])?(q[P-1].t1=wt.t1,q.splice(P,1),P--):Ft(q[P+1])&&(q[P+1].t0=wt.t0,q.splice(P,1),P--))}for(P=1;P<q.length;P++)q[P].type===q[P-1].type&&q[P].type!=="climax"&&(q[P-1].t1=q[P].t1,q[P-1].starts=q[P-1].starts.concat(q[P].starts),q.splice(P,1),P--);for(var Ht=0,kt=!0;kt&&Ht<200;Ht++){for(kt=!1,P=0;P<q.length;P++){var Pt=q[P];if(!(At(Pt)||Pt.t1-Pt.t0>=j||q.length===1)){var Qt=q[P-1],ie=q[P+1];Qt&&!At(Qt)?(Qt.t1=Pt.t1,Qt.starts=Qt.starts.concat(Pt.starts)):ie&&!At(ie)?(ie.t0=Pt.t0,ie.starts=Pt.starts.concat(ie.starts)):Qt?Qt.t1=Pt.t1:ie.t0=Pt.t0,q.splice(P,1),kt=!0;break}}for(P=1;P<q.length;P++)q[P].type===q[P-1].type&&q[P].type!=="climax"&&(q[P-1].t1=q[P].t1,q[P-1].starts=q[P-1].starts.concat(q[P].starts),q.splice(P,1),P--,kt=!0)}for(P=1;P<q.length;P++){var Kt=R(q[P].t0);Kt>q[P-1].t0+.2&&Kt<q[P].t1-.2?(q[P-1].t1=Kt,q[P].t0=Kt):q[P].t0=q[P-1].t1}var $t=[];q.forEach(function(Mt){if(At(Mt)||Mt.t1-Mt.t0<=W){$t.push(pe(Mt,Mt.t0,Mt.t1,0));return}for(var Ot=Mt.starts.map(R).filter(function(st){return st>Mt.t0+j-.001&&st<Mt.t1-j+.001}),it=Mt.t0,T=0;Mt.t1-it>W;){var v=Ot.filter(function(st){return st>=it+j-.001&&st<=it+W+.001}),F=v.length?v[v.length-1]:R(it+W);if(F<=it+.5||Mt.t1-F<j*.75)break;$t.push(pe(Mt,it,F,T++)),it=F}$t.push(pe(Mt,it,Mt.t1,T))});function pe(Mt,Ot,it,T){return{t0:Ot,t1:it,type:Mt.type,line:Mt.line,part:T}}var ee=0,fe="",ye=["pan","push","low"],ge=[t.tunnel,t.lasers,t.eq,t.kaleido];$t.forEach(function(Mt,Ot){var it,T,v="",F=(ee>>1)%2,st;if(Mt.type==="chart")it=T={m:"chart"};else if(Mt.type==="climax"){var K=tt.some(function(k){return k.type==="chart"&&k.t0<Mt.t1&&k.t1>Mt.t0});it={m:"crowd"},T=K?{m:"chart"}:{m:"vj",vj:t.burst},v="crane"}else if(Mt.type==="sing")st={m:"crowd"},v=Mt.part%2?"pan":"crane",it=F?st:{m:"lyric"},T=F?{m:"lyric"}:st,ee++;else if(Mt.type==="lyric"||Mt.type==="calm")st=ee%2?{m:"vj",vj:Mt.type==="calm"?t.kaleido:ge[(ee>>1)%4]}:{m:"crowd"},it=F?st:{m:"lyric"},T=F?{m:"lyric"}:st,ee++;else if(Mt.type==="outro")it={m:"crowd"},T={m:"vj",vj:t.eq},v="crane",Mt.part%2&&(it={m:"vj",vj:t.kaleido},T={m:"crowd"},v="pan");else{var pt=Mt.type==="intro"?Mt.part%2?t.tunnel:t.kaleido:Mt.part%2?t.lasers:t.eq;it=Mt.part%2?{m:"crowd"}:{m:"vj",vj:pt},T=Mt.part%2?{m:"vj",vj:pt}:{m:"crowd"}}(it.m==="crowd"||T.m==="crowd")&&!v&&(v=ye[h(Ot*31+ee)%3],v===fe&&(v=ye[(ye.indexOf(v)+1)%3])),v&&(fe=v);var Y=$t[Ot-1];Mt.tr=Y?Mt.type==="climax"?"flash":Mt.type==="chart"?"glitch":Y.type==="chart"||Y.type==="climax"?"wipe":Mt.type==="calm"||y.ballad?"fade":ee%4===3?"wipe":"cut":"cut",Mt.L=it,Mt.R=T,Mt.cam=v,Mt.looks=a[Mt.type==="lyric"&&(ee>>1)%2?"lyric2":Mt.type]||a.idle});var G=[],me=Math.min(20,V*.15),Me=function(Mt){var Ot={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[Mt.type]||0,it=(Mt.t0+Mt.t1)/2/V;return Ot+(it>.3&&it<.75?1:0)+Math.min(1,(Mt.t1-Mt.t0)/W)*.5},Nt=$t.map(function(Mt,Ot){return{s:Mt,idx:Ot}}).filter(function(Mt){var Ot=Mt.s;return Ot.type!=="climax"&&(Ot.L.m==="crowd"||Ot.R.m==="crowd")&&Ot.t1-Ot.t0>=Math.min(j,4)&&Ot.t0>=me}).sort(function(Mt,Ot){return Me(Ot.s)-Me(Mt.s)||Mt.s.t0-Ot.s.t0});if(Nt[0]&&G.push(Nt[0].idx),V>150){var Bt=Nt.filter(function(Mt){return Math.abs(Mt.s.t0-Nt[0].s.t0)>=60})[0];Bt&&G.push(Bt.idx)}return G.forEach(function(Mt){$t[Mt].cam="you"}),{dur:V,segs:$t,you:G.sort(function(Mt,Ot){return Mt-Ot})}}function g(y,w){var x=y.segs,A=0,N=x.length-1;if(!x.length)return-1;if(w<x[0].t0)return 0;for(;A<N;){var R=A+N+1>>1;x[R].t0<=w?A=R:N=R-1}return A}var S=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function b(y){var w=Math.floor(y/8),x=S[c(w,S.length)];return{key:w,t0:w*8,t1:w*8+8,type:"idle",L:x.L,R:x.R,cam:x.cam,tr:x.tr,line:-1,looks:a.idle}}function M(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:u,kindOf:f,notes:_,plan:p,at:g,idle:b,standby:M}})});var Us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pd=0,cu=1,Id=2;var ma=1,Ld=2,qr=3,Gn=0,Vn=1,Ge=2,fs=0,Zr=1,qe=2,hu=3,uu=4,Dd=5;var nr=100,Nd=101,Ud=102,Fd=103,Od=104,Bd=200,zd=201,kd=202,Gd=203,fu=204,du=205,Vd=206,Hd=207,Wd=208,Xd=209,Yd=210,qd=211,Zd=212,Kd=213,$d=214,Tl=0,Al=1,El=2,Ir=3,Cl=4,Rl=5,Pl=6,Il=7,oc=0,Jd=1,jd=2,qi=0,pu=1,mu=2,gu=3,ga=4,xu=5,vu=6,_u=7;var yu=300,ir=301,Kr=302,ac=303,lc=304,gi=1e3,Wi=1001,Ll=1002,On=1003,Qd=1004;var xa=1005;var Bn=1006,cc=1007;var ds=1008;var ti=1009,Mu=1010,Su=1011,$r=1012,hc=1013,Fi=1014,Mi=1015,Oi=1016,uc=1017,fc=1018,sr=1020,bu=35902,wu=35899,Tu=1021,Au=1022,Bi=1023,cs=1026,ps=1027,dc=1028,pc=1029,Os=1030,mc=1031;var gc=1033,va=33776,_a=33777,ya=33778,Ma=33779,xc=35840,vc=35841,_c=35842,yc=35843,Mc=36196,Sc=37492,bc=37496,wc=37488,Tc=37489,Sa=37490,Ac=37491,Ec=37808,Cc=37809,Rc=37810,Pc=37811,Ic=37812,Lc=37813,Dc=37814,Nc=37815,Uc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,kc=37821,Gc=36492,Vc=36494,Hc=36495,Wc=36283,Xc=36284,ba=36285,Yc=36286;var Oo=2300,Dl=2301,bl=2302,$h=2303,Jh=2400,jh=2401,Qh=2402;var tp=3200;var Jr=0,ep=1,ms="",Ve="srgb",Bo="srgb-linear",zo="linear",$e="srgb";var wl=7680;var np=519,ip=512,sp=513,rp=514,Eu=515,op=516,ap=517,Cu=518,Ru=519,Pu=35044;var Iu="300 es",mi=2e3,Lr=2001;function F0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lp(){let i=ko("canvas");return i.style.display="block",i}var Wf={},Dr=null;function Go(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function cp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=cp(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=cp(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Lo(...i){let t=i.join(" ");t in Wf||(Wf[t]=!0,_e(...i))}function hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var up={[Tl]:Tl,[El]:Pl,[Cl]:Cl,[Ir]:Rl,[Al]:Al,[Pl]:El,[Il]:Il,[Rl]:Ir},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,Do=Math.PI/180,Nr=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function Lu(i,t){return(i%t+t)%t}function B0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function z0(i,t,e){return i!==t?(e-i)/(t-i):0}function No(i,t,e){return(1-e)*i+e*t}function k0(i,t,e,n){return No(i,t,1-Math.exp(-e*n))}function G0(i,t=1){return t-Math.abs(Lu(i,t*2)-t)}function V0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function H0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function W0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function X0(i,t){return i+Math.random()*(t-i)}function Y0(i){return i*(.5-Math.random())}function q0(i){i!==void 0&&(Xf=i);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Z0(i){return i*Do}function K0(i){return i*Nr}function $0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function J0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function j0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Uu(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gn={DEG2RAD:Do,RAD2DEG:Nr,generateUUID:gs,clamp:Ce,euclideanModulo:Lu,mapLinear:B0,inverseLerp:z0,lerp:No,damp:k0,pingpong:G0,smoothstep:V0,smootherstep:H0,randInt:W0,randFloat:X0,randFloatSpread:Y0,seededRandom:q0,degToRad:Z0,radToDeg:K0,isPowerOfTwo:$0,ceilPowerOfTwo:J0,floorPowerOfTwo:Du,setQuaternionFromProperEuler:j0,normalize:Uu,denormalize:Nu},Gu=class Gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var Yt=Gu,vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*_;p<0&&(u=-u,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let S=Math.acos(p),b=Math.sin(S);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b,l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+_*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+_*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ah.copy(this).projectOnVector(t),this.sub(Ah)}reflect(t){return this.sub(Ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var B=Vu,Ah=new B,Yf=new vn,Hu=class Hu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],_=s[0],p=s[3],g=s[6],S=s[1],b=s[4],M=s[7],y=s[2],w=s[5],x=s[8];return r[0]=o*_+a*S+l*y,r[3]=o*p+a*b+l*w,r[6]=o*g+a*M+l*x,r[1]=c*_+h*S+f*y,r[4]=c*p+h*b+f*w,r[7]=c*g+h*M+f*x,r[2]=u*_+d*S+m*y,r[5]=u*p+d*b+m*w,r[8]=u*g+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return Lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return Lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hu.prototype.isMatrix3=!0;var Ae=Hu,Eh=new Ae,qf=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q0(){let i={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$e&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bo]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:qf,fromXYZ:Zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:$e,toXYZ:qf,fromXYZ:Zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var Oe=Q0();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=ko("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tg=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ch(s[o].image)):r.push(Ch(s[o]))}else r=Ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var eg=0,Rh=new B,kn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=Bn,o=ds,a=Bi,l=ti,c=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=gs(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=yu;kn.DEFAULT_ANISOTROPY=1;var Wu=class Wu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,y=(g+1)/2,w=(h+u)/4,x=(f+_)/4,A=(m+p)/4;return b>M&&b>y?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=x/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=A/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=x/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(f-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wu.prototype.isVector4=!0;var Xe=Wu,Ul=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vo=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rc=class rc{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,_,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u+_*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ng,t,ig)}lookAt(t,e,n){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),As.crossVectors(n,ai),As.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),As.crossVectors(n,ai)),As.normalize(),Ka.crossVectors(ai,As),s[0]=As.x,s[4]=Ka.x,s[8]=ai.x,s[1]=As.y,s[5]=Ka.y,s[9]=ai.y,s[2]=As.z,s[6]=Ka.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],S=n[3],b=n[7],M=n[11],y=n[15],w=s[0],x=s[4],A=s[8],N=s[12],R=s[1],D=s[5],V=s[9],$=s[13],I=s[2],j=s[6],W=s[10],tt=s[14],vt=s[3],U=s[7],z=s[11],P=s[15];return r[0]=o*w+a*R+l*I+c*vt,r[4]=o*x+a*D+l*j+c*U,r[8]=o*A+a*V+l*W+c*z,r[12]=o*N+a*$+l*tt+c*P,r[1]=h*w+f*R+u*I+d*vt,r[5]=h*x+f*D+u*j+d*U,r[9]=h*A+f*V+u*W+d*z,r[13]=h*N+f*$+u*tt+d*P,r[2]=m*w+_*R+p*I+g*vt,r[6]=m*x+_*D+p*j+g*U,r[10]=m*A+_*V+p*W+g*z,r[14]=m*N+_*$+p*tt+g*P,r[3]=S*w+b*R+M*I+y*vt,r[7]=S*x+b*D+M*j+y*U,r[11]=S*A+b*V+M*W+y*z,r[15]=S*N+b*$+M*tt+y*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],S=l*d-c*u,b=a*d-c*f,M=a*u-l*f,y=o*d-c*h,w=o*u-l*h,x=o*f-a*h;return e*(_*S-p*b+g*M)-n*(m*S-p*y+g*w)+s*(m*b-_*y+g*x)-r*(m*M-_*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],S=e*a-n*o,b=e*l-s*o,M=e*c-r*o,y=n*l-s*a,w=n*c-r*a,x=s*c-r*l,A=h*_-f*m,N=h*p-u*m,R=h*g-d*m,D=f*p-u*_,V=f*g-d*_,$=u*g-d*p,I=S*$-b*V+M*D+y*R-w*N+x*A;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/I;return t[0]=(a*$-l*V+c*D)*j,t[1]=(s*V-n*$-r*D)*j,t[2]=(_*x-p*w+g*y)*j,t[3]=(u*w-f*x-d*y)*j,t[4]=(l*R-o*$-c*N)*j,t[5]=(e*$-s*R+r*N)*j,t[6]=(p*M-m*x-g*b)*j,t[7]=(h*x-u*M+d*b)*j,t[8]=(o*V-a*R+c*A)*j,t[9]=(n*R-e*V-r*A)*j,t[10]=(m*w-_*M+g*S)*j,t[11]=(f*M-h*w-d*S)*j,t[12]=(a*N-o*D-l*A)*j,t[13]=(e*D-n*N+s*A)*j,t[14]=(_*b-m*y-p*S)*j,t[15]=(h*y-f*b+u*S)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,_=o*h,p=o*f,g=a*f,S=l*c,b=l*h,M=l*f,y=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*y,s[1]=(d+M)*y,s[2]=(m-b)*y,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+g))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(m+b)*x,s[9]=(p-S)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,h=1/a,f=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,e.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===mi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Lr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===mi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Lr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rc.prototype.isMatrix4=!0;var we=rc,fr=new B,Li=new we,ng=new B(0,0,0),ig=new B(1,1,1),As=new B,Ka=new B,ai=new B,Kf=new we,$f=new vn,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sg=0,Jf=new B,dr=new vn,ns=new we,$a=new B,So=new B,rg=new B,og=new vn,jf=new B(1,0,0),Qf=new B(0,1,0),td=new B(0,0,1),ed={type:"added"},ag={type:"removed"},pr={type:"childadded",child:null},Ph={type:"childremoved",child:null},rn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new xi,n=new vn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Ae}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(jf,t)}rotateY(t){return this.rotateOnAxis(Qf,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jf,t)}translateY(t){return this.translateOnAxis(Qf,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(So,$a,this.up):ns.lookAt($a,So,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(ns),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),pr.child=t,this.dispatchEvent(pr),pr.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ag),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new B(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=Lu(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ih(o,r,t+1/3),this.g=Ih(o,r,t),this.b=Ih(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Oe.workingToColorSpace(Yn.copy(this),t),Math.round(Ce(Yn.r*255,0,255))*65536+Math.round(Ce(Yn.g*255,0,255))*256+Math.round(Ce(Yn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=Ve){Oe.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(Ja);let n=No(Es.h,Ja.h,e),s=No(Es.s,Ja.s,e),r=No(Es.l,Ja.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Vt;Vt.NAMES=fp;var Ho=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wo=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new B,is=new B,Lh=new B,ss=new B,mr=new B,gr=new B,nd=new B,Dh=new B,Nh=new B,Uh=new B,Fh=new Xe,Oh=new Xe,Bh=new Xe,as=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Di.subVectors(t,e),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Di.subVectors(s,e),is.subVectors(n,e),Lh.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(is),l=Di.dot(Lh),c=is.dot(is),h=is.dot(Lh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,n),Bh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Oh,r.y),o.addScaledVector(Bh,r.z),o}static isFrontFacing(t,e,n,s){return Di.subVectors(n,e),is.subVectors(t,e),Di.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Di.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,n),gr.subVectors(r,n),Dh.subVectors(t,n);let l=mr.dot(Dh),c=gr.dot(Dh);if(l<=0&&c<=0)return e.copy(n);Nh.subVectors(t,s);let h=mr.dot(Nh),f=gr.dot(Nh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(mr,o);Uh.subVectors(t,r);let d=mr.dot(Uh),m=gr.dot(Uh);if(m>=0&&d<=m)return e.copy(r);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(gr,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return nd.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(nd,a);let g=1/(p+_+u);return o=_*g,a=u*g,e.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),Qa.subVectors(this.max,bo),xr.subVectors(t.a,bo),vr.subVectors(t.b,bo),_r.subVectors(t.c,bo),Cs.subVectors(vr,xr),Rs.subVectors(_r,vr),Zs.subVectors(xr,_r);let e=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-Zs.z,Zs.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,Zs.z,0,-Zs.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-Zs.y,Zs.x,0];return!zh(e,xr,vr,_r,Qa)||(e=[1,0,0,0,1,0,0,0,1],!zh(e,xr,vr,_r,Qa))?!1:(tl.crossVectors(Cs,Rs),e=[tl.x,tl.y,tl.z],zh(e,xr,vr,_r,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new B,new B,new B,new B,new B,new B,new B,new B],Ni=new B,ja=new Xi,xr=new B,vr=new B,_r=new B,Cs=new B,Rs=new B,Zs=new B,bo=new B,Qa=new B,tl=new B,Ks=new B;function zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wn=new B,el=new Yt,cg=0,Tn=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uu(t,this.array)}};var Xo=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yo=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Be=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hg=new Xi,wo=new B,kh=new B,hs=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(kh)),this.expandByPoint(wo.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ug=0,pi=new we,Gh=new rn,yr=new B,li=new Xi,To=new Xi,Fn=new B,dn=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F0(t)?Yo:Xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(li.min,To.min),li.expandByPoint(Fn),Fn.addVectors(li.max,To.max),li.expandByPoint(Fn)):(li.expandByPoint(To.min),li.expandByPoint(To.max))}li.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fn.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(t,c),Fn.add(yr)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new B,l[N]=new B;let h=new B,f=new B,u=new B,d=new Yt,m=new Yt,_=new Yt,p=new B,g=new B;function S(N,R,D){c[N]=c[R]=c[D]=1,h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,N),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let V=1/(m.x*_.y-_.x*m.y);isFinite(V)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(V),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(V),a[N].add(p),a[R].add(p),a[D].add(p),l[N].add(g),l[R].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,R=b.length;N<R;++N){let D=b[N],V=D.start,$=D.count;for(let I=V,j=V+$;I<j;I+=3)S(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new B,y=new B,w=new B,x=new B;function A(N){w.fromBufferAttribute(s,N),x.copy(w);let R=a[N];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),y.crossVectors(x,R);let V=y.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,V)}for(let N=0,R=n.count;N<R;++N)c[N]&&A(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Tn(u,h,f)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=id(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function id(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $n=new B,qo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uu(t,this.data.array)}},Vh=new B,fg=new B,dg=new Ae,ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vh.subVectors(n,e).cross(fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dg.getNormalMatrix(t),s=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pg=0,vi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Zr,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hi=class extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mr,Ao=new B,Sr=new B,br=new B,wr=new Yt,Eo=new Yt,dp=new we,nl=new B,Co=new B,il=new B,sd=new Yt,Hh=new Yt,rd=new Yt,_i=class extends rn{constructor(t=new hi){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ol(e,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new qo(n,3,0,!1)),Mr.setAttribute("uv",new qo(n,2,3,!1))}this.geometry=Mr,this.material=t,this.center=new Yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),dp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;sl(nl.set(-.5,-.5,0),br,o,Sr,s,r),sl(Co.set(.5,-.5,0),br,o,Sr,s,r),sl(il.set(.5,.5,0),br,o,Sr,s,r),sd.set(0,0),Hh.set(1,0),rd.set(1,1);let a=t.ray.intersectTriangle(nl,Co,il,!1,Ao);if(a===null&&(sl(Co.set(-.5,.5,0),br,o,Sr,s,r),Hh.set(0,1),a=t.ray.intersectTriangle(nl,il,Co,!1,Ao),a===null))return;let l=t.ray.origin.distanceTo(Ao);l<t.near||l>t.far||e.push({distance:l,point:Ao.clone(),uv:as.getInterpolation(Ao,nl,Co,il,sd,Hh,rd,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function sl(i,t,e,n,s,r){wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Eo.x=r*wr.x-s*wr.y,Eo.y=s*wr.x+r*wr.y):Eo.copy(wr),i.copy(t),i.x+=Eo.x,i.y+=Eo.y,i.applyMatrix4(dp)}var os=new B,Wh=new B,rl=new B,ol=new B,Is=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),ol.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rl),a=ol.dot(this.direction),l=-ol.dot(rl),c=ol.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wh).addScaledVector(rl,u),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=n.x-o.x,S=n.y-o.y,b=n.z-o.z,M=Math.abs(l),y=Math.abs(c),w=Math.abs(h),x,A,N,R,D,V,$,I,j,W,tt,vt;if(M>=y&&M>=w?(N=l,V=f,j=m,vt=g,l>=0?(x=c,A=h,R=u,D=d,$=_,I=p,W=S,tt=b):(x=h,A=c,R=d,D=u,$=p,I=_,W=b,tt=S)):y>=w?(N=c,V=u,j=_,vt=S,c>=0?(x=h,A=l,R=d,D=f,$=p,I=m,W=b,tt=g):(x=l,A=h,R=f,D=d,$=m,I=p,W=g,tt=b)):(N=h,V=d,j=p,vt=b,h>=0?(x=l,A=c,R=f,D=u,$=m,I=_,W=g,tt=S):(x=c,A=l,R=u,D=f,$=_,I=m,W=S,tt=g)),N===0)return null;let U=x/N,z=A/N,P=1/N,nt=R-U*V,gt=D-z*V,X=$-U*j,et=I-z*j,ot=W-U*vt,Dt=tt-z*vt,q=ot*et-Dt*X,At=nt*Dt-gt*ot,Ft=X*gt-et*nt;if(s){if(q<0||At<0||Ft<0)return null}else if((q<0||At<0||Ft<0)&&(q>0||At>0||Ft>0))return null;let wt=q+At+Ft;if(wt===0)return null;let Ht=P*(q*V+At*j+Ft*vt);return(wt>0?Ht<0:Ht>0)?null:this.at(Ht/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new we,$s=new Is,al=new hs,ad=new B,ll=new B,cl=new B,hl=new B,Xh=new B,ul=new B,ld=new B,fl=new B,se=class extends rn{constructor(t=new dn,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Xh.fromBufferAttribute(f,t),o?ul.addScaledVector(Xh,h):ul.addScaledVector(Xh.sub(e),h))}e.add(ul)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!(al.containsPoint($s.origin)===!1&&($s.intersectSphere(al,ad)===null||$s.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),$s.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],S=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,y=b;M<y;M+=3){let w=a.getX(M),x=a.getX(M+1),A=a.getX(M+2);s=dl(this,g,t,n,c,h,f,w,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let S=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);s=dl(this,o,t,n,c,h,f,S,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=o[p.materialIndex],S=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,y=b;M<y;M+=3){let w=M,x=M+1,A=M+2;s=dl(this,g,t,n,c,h,f,w,x,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let S=p,b=p+1,M=p+2;s=dl(this,o,t,n,c,h,f,S,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function mg(i,t,e,n,s,r,o,a){let l;if(t.side===Vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Gn,a),l===null)return null;fl.copy(a),fl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fl);return c<e.near||c>e.far?null:{distance:c,point:fl.clone(),object:i}}function dl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ll),i.getVertexPosition(l,cl),i.getVertexPosition(c,hl);let h=mg(i,t,e,n,ll,cl,hl,ld);if(h){let f=new B;as.getBarycoord(ld,ll,cl,hl,f),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,f,new Yt)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,f,new Yt)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};as.getNormal(ll,cl,hl,u.normal),h.face=u,h.barycoord=f}return h}var js=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=On,h=On,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new we,cd=new we,pl=[],hd=new Xi,gg=new we,Ro=new se,Po=new hs,_n=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ye(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),hd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Po.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),cd.multiplyMatrices(n,Tr),Ro.matrixWorld=cd,Ro.raycast(t,pl);for(let o=0,a=pl.length;o<a;o++){let l=pl[o];l.instanceId=r,l.object=this,e.push(l)}pl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ye(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,dc,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new hs,xg=new Yt(.5,.5),ml=new B,Yi=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],S=r[12],b=r[13],M=r[14],y=r[15];if(s[0].setComponents(c-o,d-h,g-m,y-S).normalize(),s[1].setComponents(c+o,d+h,g+m,y+S).normalize(),s[2].setComponents(c+a,d+f,g+_,y+b).normalize(),s[3].setComponents(c-a,d-f,g-_,y-b).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,g-p,y-M).normalize();else if(s[4].setComponents(c-l,d-u,g-p,y-M).normalize(),e===mi)s[5].setComponents(c+l,d+u,g+p,y+M).normalize();else if(e===Lr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=xg.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ml.x=s.normal.x>0?t.max.x:t.min.x,ml.y=s.normal.y>0?t.max.y:t.min.y,ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new we,Bl=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Br=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fd=new we,tu=new Is,gl=new hs,xl=new B,Qs=class extends rn{constructor(t=new dn,e=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;fd.copy(s).invert(),tu.copy(t.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,_=d;m<_;m++){let p=c.getX(m);xl.fromBufferAttribute(f,p),dd(xl,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,_=d;m<_;m++)xl.fromBufferAttribute(f,m),dd(xl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dd(i,t,e,n,s,r,o){let a=tu.distanceSqToPoint(i);if(a<e){let l=new B;tu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends kn{constructor(t=[],e=ir,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},on=class extends kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends kn{constructor(t,e,n=Fi,s,r,o,a=On,l=On,c,h=cs,f=1){if(h!==cs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ko=class extends us{constructor(t,e=Fi,n=ir,s,r,o=On,a=On,l,c=cs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$o=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(f,2));function m(_,p,g,S,b,M,y,w,x,A,N){let R=M/x,D=y/A,V=M/2,$=y/2,I=w/2,j=x+1,W=A+1,tt=0,vt=0,U=new B;for(let z=0;z<W;z++){let P=z*D-$;for(let nt=0;nt<j;nt++){let gt=nt*R-V;U[_]=gt*S,U[p]=P*b,U[g]=I,c.push(U.x,U.y,U.z),U[_]=0,U[p]=0,U[g]=w>0?1:-1,h.push(U.x,U.y,U.z),f.push(nt/x),f.push(1-z/A),tt+=1}}for(let z=0;z<A;z++)for(let P=0;P<x;P++){let nt=u+P+j*z,gt=u+P+j*(z+1),X=u+(P+1)+j*(z+1),et=u+(P+1)+j*z;l.push(nt,gt,et),l.push(gt,X,et),vt+=6}a.addGroup(d,vt,N),d+=vt,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cn=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,_=[],p=n/2,g=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(d,2));function S(){let M=new B,y=new B,w=0,x=(e-t)/n;for(let A=0;A<=r;A++){let N=[],R=A/r,D=R*(e-t)+t;for(let V=0;V<=s;V++){let $=V/s,I=$*l+a,j=Math.sin(I),W=Math.cos(I);y.x=D*j,y.y=-R*n+p,y.z=D*W,f.push(y.x,y.y,y.z),M.set(j,x,W).normalize(),u.push(M.x,M.y,M.z),d.push($,1-R),N.push(m++)}_.push(N)}for(let A=0;A<s;A++)for(let N=0;N<r;N++){let R=_[N][A],D=_[N+1][A],V=_[N+1][A+1],$=_[N][A+1];(t>0||N!==0)&&(h.push(R,D,$),w+=3),(e>0||N!==r-1)&&(h.push(D,V,$),w+=3)}c.addGroup(g,w,0),g+=w}function b(M){let y=m,w=new Yt,x=new B,A=0,N=M===!0?t:e,R=M===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),m++;let D=m;for(let V=0;V<=s;V++){let I=V/s*l+a,j=Math.cos(I),W=Math.sin(I);x.x=N*W,x.y=p*R,x.z=N*j,f.push(x.x,x.y,x.z),u.push(0,R,0),w.x=j*.5+.5,w.y=W*.5*R+.5,d.push(w.x,w.y),m++}for(let V=0;V<s;V++){let $=y+V,I=D+V;M===!0?h.push(I,I+1,$):h.push(I+1,I,$),A+=3}c.addGroup(g,A,M===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jo=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Yt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new we;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zr=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var pd=new B,md=new B,Yh=new Fu,qh=new Fu,Zh=new Fu,kl=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(md.subVectors(s[0],s[1]).add(s[0]),c=md);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Yh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,p),qh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,p),Zh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),qh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Zh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Yh.calc(l),qh.calc(l),Zh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function vg(i,t){let e=1-i;return e*e*t}function _g(i,t){return 2*(1-i)*i*t}function yg(i,t){return i*i*t}function Uo(i,t,e,n){return vg(i,t)+_g(i,e)+yg(i,n)}function Mg(i,t){let e=1-i;return e*e*e*t}function Sg(i,t){let e=1-i;return 3*e*e*i*t}function bg(i,t){return 3*(1-i)*i*i*t}function wg(i,t){return i*i*i*t}function Fo(i,t,e,n,s){return Mg(i,t)+Sg(i,e)+bg(i,n)+wg(i,s)}var jo=class extends ui{constructor(t=new Yt,e=new Yt,n=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends ui{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y),Fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends ui{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends ui{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends ui{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends ui{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y),Uo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(gd(a,l.x,c.x,h.x,f.x),gd(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},xd=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:kl,CubicBezierCurve:jo,CubicBezierCurve3:Gl,EllipseCurve:zr,LineCurve:Qo,LineCurve3:Vl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Hl,SplineCurve:ea}),Wl=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},na=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new Yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qo(this.currentPoint.clone(),new Yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ta(this.currentPoint.clone(),new Yt(t,e),new Yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new jo(this.currentPoint.clone(),new Yt(t,e),new Yt(n,s),new Yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new zr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kr=class extends na{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}};function Tg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Pg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ia(r,o,e,a,l,c,0),o}function pp(i,t,e,n,s){let r;if(s===Gg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vd(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(ra(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||xn(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ia(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ug(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Eg(i,n,s,r):Ag(i)){t.push(l.i,i.i,c.i),ra(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Cg(tr(i),t),ia(i,t,e,n,s,r,2)):o===2&&Rg(i,t,e,n,s,r):ia(tr(i),t,e,n,s,r,1);break}}}function Ag(i){let t=i.prev,e=i,n=i.next;if(xn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Io(s,a,r,l,o,c,m.x,m.y)&&xn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Eg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),_=Math.max(a,l,c),p=Math.max(h,f,u),g=eu(d,m,t,e,n),S=eu(_,p,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=g&&M&&M.z<=S;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Io(a,h,l,f,c,u,b.x,b.y)&&xn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Io(a,h,l,f,c,u,M.x,M.y)&&xn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&Io(a,h,l,f,c,u,b.x,b.y)&&xn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Io(a,h,l,f,c,u,M.x,M.y)&&xn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&gp(n,e,e.next,s)&&sa(n,s)&&sa(s,n)&&(t.push(n.i,e.i,s.i),ra(e),ra(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function Rg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bg(o,a)){let l=xp(o,a);o=tr(o,o.next),l=tr(l,l.next),ia(o,t,e,n,s,r,0),ia(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=pp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Og(c))}s.sort(Ig);for(let r=0;r<s.length;r++)e=Lg(s[r],e);return e}function Ig(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lg(i,t){let e=Dg(i,t);if(!e)return t;let n=xp(e,i);return tr(n,n.next),tr(e,e.next)}function Dg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&mp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);sa(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ng(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ng(i,t){return xn(i.prev,i,t.prev)<0&&xn(t.next,i,i.next)<0}function Ug(i,t,e,n){let s=i;do s.z===0&&(s.z=eu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function eu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Og(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&mp(i,t,e,n,s,r,o,a)}function Bg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zg(i,t)&&(sa(i,t)&&sa(t,i)&&kg(i,t)&&(xn(i.prev,i,t.prev)||xn(i,t.prev,t))||Gr(i,t)&&xn(i.prev,i,i.next)>0&&xn(t.prev,t,t.next)>0)}function xn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function gp(i,t,e,n){let s=_l(xn(i,t,e)),r=_l(xn(i,t,n)),o=_l(xn(e,n,i)),a=_l(xn(e,n,t));return!!(s!==r&&o!==a||s===0&&vl(i,e,t)||r===0&&vl(i,n,t)||o===0&&vl(e,i,n)||a===0&&vl(e,t,n))}function vl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _l(i){return i>0?1:i<0?-1:0}function zg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sa(i,t){return xn(i.prev,i,i.next)<0?xn(i,t,i.next)>=0&&xn(i,i.prev,t)>=0:xn(i,t,i.prev)<0||xn(i,i.next,t)<0}function kg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xp(i,t){let e=nu(i.i,i.x,i.y),n=nu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vd(i,t,e,n){let s=nu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var iu=class{static triangulate(t,e,n=2){return Tg(t,e,n)}},Pr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_d(t),yd(n,t);let o=t.length;e.forEach(_d);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,yd(n,e[l]);let a=iu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _d(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ee=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let S=g*u-o;for(let b=0;b<c;b++){let M=b*f-r;m.push(M,-S,0),_.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let b=S+c*g,M=S+c*(g+1),y=S+1+c*(g+1),w=S+1+c*g;d.push(b,M,w),d.push(M,y,w)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var oa=class i extends dn{constructor(t=new kr([new Yt(0,.5),new Yt(-.5,-.5),new Yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Pr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let S=m[p];Pr.isClockWise(S)===!0&&(m[p]=S.reverse())}let _=Pr.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let S=m[p];d=d.concat(S)}for(let p=0,g=d.length;p<g;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,g=_.length;p<g;p++){let S=_[p],b=S[0]+f,M=S[1]+f,y=S[2]+f;n.push(b,M,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Vg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Vg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var aa=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new B,u=new B,d=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let S=[],b=g/n,M=o+b*a,y=t*Math.cos(M),w=Math.sqrt(t*t-y*y),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let N=A/e,R=s+N*r;f.x=-w*Math.cos(R),f.y=y,f.z=w*Math.sin(R),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(N+x,1-b),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let b=h[g][S+1],M=h[g][S],y=h[g+1][S],w=h[g+1][S+1];(g!==0||o>0)&&d.push(b,M,w),(g!==n-1||l<Math.PI)&&d.push(M,y,w)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Md(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var vp={clone:rr,merge:qn},Wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xl=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hn=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},er=class extends vi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Vt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jr,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jh:r=t,a=2*e-n;break;case Qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:o=t,l=2*n-e;break;case Qh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,S=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-d)*p+(1.5+d)*_+.5*m,M=d*p-d*_;for(let y=0;y!==a;++y)r[y]=g*o[h+y]+S*o[c+y]+b*o[l+y]+M*o[f+y];return r}},Kl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},$l=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=d*u+m*2,S=f[g],b=f[g+1],M=t*u+m*2,y=h[M],w=h[M+1],x=qg(n,e,S,y,s);r[m]=_p(x,_,b,w,p)}return r}};function _p(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=_p(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yl(t.settings)&&(n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yl(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yl(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&O0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Dl;var Ds=class extends fi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Oo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="color";var Ql=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="number";var tc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},la=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends fi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Oo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ca=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kh=new we,wd=new B,Td=new B,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(wd),Td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ml=new B,Sl=new vn,Hi=new B,ua=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ml,Sl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ml,Sl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new B,Ad=new Yt,Ed=new Yt,Rn=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Ed),e.subVectors(Ed,Ad)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var su=class extends ha{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Hr=class extends Vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fa=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ru=class extends ha{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yi=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Er=-90,Cr=1,Xr=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Er,Cr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Er,Cr,t,e);r.layers=this.layers,this.add(r);let o=new Rn(Er,Cr,t,e);o.layers=this.layers,this.add(o);let a=new Rn(Er,Cr,t,e);a.layers=this.layers,this.add(a);let l=new Rn(Er,Cr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Er,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},sc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",Zg=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",Kg="[^"+Bu.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",zu),Jg=/(WCOD+)?/.source.replace("WCOD",Kg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),tx=new RegExp("^"+$g+Jg+jg+Qg+"$"),ex=["material","materials","bones","map"],ou=class{constructor(t,e,n){let s=n||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(t){let e=tx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=ou;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);var Cd=new we,da=class{constructor(t,e,n=0,s=1/0){this.ray=new Is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(t,e=!0,n=[]){return au(t,this,n,e),n.sort(Rd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)au(t[s],this,n,e);return n.sort(Rd),n}};function Rd(i,t){return i.distance-t.distance}function au(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)au(r[o],t,e,!0)}}var Yr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xu=class Xu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xu.prototype.isMatrix2=!0;var lu=Xu;var pa=class extends Ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ku(i,t,e,n){let s=nx(n);switch(e){case Tu:return i*t;case dc:return i*t/s.components*s.byteLength;case pc:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case Au:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case gc:return i*t*4/s.components*s.byteLength;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case yc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case _c:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case Sc:case wc:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:case Sa:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(i){switch(i){case ti:case Mu:return{byteLength:1,components:1};case $r:case Su:case Oi:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case Fi:case hc:case Mi:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ev=`PhysicalMaterial material;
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
#endif`,nv=`uniform sampler2D dfgLUT;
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
}`,iv=`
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ov=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pv=`#if defined( USE_POINTS_UV )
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
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vv=`#if defined( USE_MORPHCOLORS )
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
#endif`,_v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yv=`#ifdef USE_MORPHTARGETS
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
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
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
#endif`,Cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hv=`float getShadowMask() {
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
}`,Wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,b_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,E_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,P_=`#define TOON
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
}`,I_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,U_=`uniform vec3 color;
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
}`,F_=`uniform float rotation;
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
}`,O_=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:rx,alphahash_pars_fragment:ox,alphamap_fragment:ax,alphamap_pars_fragment:lx,alphatest_fragment:cx,alphatest_pars_fragment:hx,aomap_fragment:ux,aomap_pars_fragment:fx,batching_pars_vertex:dx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:xx,iridescence_fragment:vx,bumpmap_pars_fragment:_x,clipping_planes_fragment:yx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:bx,color_fragment:wx,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Ex,common:Cx,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Px,displacementmap_vertex:Ix,emissivemap_fragment:Lx,emissivemap_pars_fragment:Dx,colorspace_fragment:Nx,colorspace_pars_fragment:Ux,envmap_fragment:Fx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Bx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:$x,envmap_vertex:kx,fog_vertex:Gx,fog_pars_vertex:Vx,fog_fragment:Hx,fog_pars_fragment:Wx,gradientmap_pars_fragment:Xx,lightmap_pars_fragment:Yx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Zx,lights_pars_begin:Kx,lights_toon_fragment:Jx,lights_toon_pars_fragment:jx,lights_phong_fragment:Qx,lights_phong_pars_fragment:tv,lights_physical_fragment:ev,lights_physical_pars_fragment:nv,lights_fragment_begin:iv,lights_fragment_maps:sv,lights_fragment_end:rv,lightprobes_pars_fragment:ov,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:lv,logdepthbuf_pars_vertex:cv,logdepthbuf_vertex:hv,map_fragment:uv,map_pars_fragment:fv,map_particle_fragment:dv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:gv,morphinstance_vertex:xv,morphcolor_vertex:vv,morphnormal_vertex:_v,morphtarget_pars_vertex:yv,morphtarget_vertex:Mv,normal_fragment_begin:Sv,normal_fragment_maps:bv,normal_pars_fragment:wv,normal_pars_vertex:Tv,normal_vertex:Av,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:Cv,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Pv,iridescence_pars_fragment:Iv,opaque_fragment:Lv,packing:Dv,premultiplied_alpha_fragment:Nv,project_vertex:Uv,dithering_fragment:Fv,dithering_pars_fragment:Ov,roughnessmap_fragment:Bv,roughnessmap_pars_fragment:zv,shadowmap_pars_fragment:kv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Hv,skinbase_vertex:Wv,skinning_pars_vertex:Xv,skinning_vertex:Yv,skinnormal_vertex:qv,specularmap_fragment:Zv,specularmap_pars_fragment:Kv,tonemapping_fragment:$v,tonemapping_pars_fragment:Jv,transmission_fragment:jv,transmission_pars_fragment:Qv,uv_pars_fragment:t_,uv_pars_vertex:e_,uv_vertex:n_,worldpos_vertex:i_,background_vert:s_,background_frag:r_,backgroundCube_vert:o_,backgroundCube_frag:a_,cube_vert:l_,cube_frag:c_,depth_vert:h_,depth_frag:u_,distance_vert:f_,distance_frag:d_,equirect_vert:p_,equirect_frag:m_,linedashed_vert:g_,linedashed_frag:x_,meshbasic_vert:v_,meshbasic_frag:__,meshlambert_vert:y_,meshlambert_frag:M_,meshmatcap_vert:S_,meshmatcap_frag:b_,meshnormal_vert:w_,meshnormal_frag:T_,meshphong_vert:A_,meshphong_frag:E_,meshphysical_vert:C_,meshphysical_frag:R_,meshtoon_vert:P_,meshtoon_frag:I_,points_vert:L_,points_frag:D_,shadow_vert:N_,shadow_frag:U_,sprite_vert:F_,sprite_frag:O_},ne={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:qn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:qn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:qn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:qn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:qn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:qn([ne.points,ne.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:qn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:qn([ne.common,ne.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:qn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:qn([ne.sprite,ne.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:qn([ne.common,ne.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:qn([ne.lights,ne.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Zc={r:0,b:0,g:0},B_=new we,Hp=new Ae;Hp.set(-1,0,0,0,1,0,0,0,1);function z_(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let M=S.backgroundBlurriness>0;b=t.get(b,M)}return b}function m(S){let b=!1,M=d(S);M===null?p(o,a):M&&M.isColor&&(p(M,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,b){let M=d(b);M&&M.isCubeTexture?(c===void 0&&(c=new se(new Fe(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:rr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hp),c.material.toneMapped=Oe.getTransfer(M.colorSpace)!==$e,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new se(new Ee(2,2),new Re({name:"BackgroundMaterial",uniforms:rr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(M.colorSpace)!==$e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,b){S.getRGB(Zc,Ou(i)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:m,addToRenderList:_,dispose:g}}function k_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,V,$,I,j){let W=!1,tt=f(D,I,$,V);r!==tt&&(r=tt,c(r.object)),W=d(D,I,$,j),W&&m(D,I,$,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(D,V,$,I),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,V,$,I){let j=I.wireframe===!0,W=n[V.id];W===void 0&&(W={},n[V.id]=W);let tt=D.isInstancedMesh===!0?D.id:0,vt=W[tt];vt===void 0&&(vt={},W[tt]=vt);let U=vt[$.id];U===void 0&&(U={},vt[$.id]=U);let z=U[j];return z===void 0&&(z=u(l()),U[j]=z),z}function u(D){let V=[],$=[],I=[];for(let j=0;j<e;j++)V[j]=0,$[j]=0,I[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:$,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,V,$,I){let j=r.attributes,W=V.attributes,tt=0,vt=$.getAttributes();for(let U in vt)if(vt[U].location>=0){let P=j[U],nt=W[U];if(nt===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),P===void 0||P.attribute!==nt||nt&&P.data!==nt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==I}function m(D,V,$,I){let j={},W=V.attributes,tt=0,vt=$.getAttributes();for(let U in vt)if(vt[U].location>=0){let P=W[U];P===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(P=D.instanceColor));let nt={};nt.attribute=P,P&&P.data&&(nt.data=P.data),j[U]=nt,tt++}r.attributes=j,r.attributesNum=tt,r.index=I}function _(){let D=r.newAttributes;for(let V=0,$=D.length;V<$;V++)D[V]=0}function p(D){g(D,0)}function g(D,V){let $=r.newAttributes,I=r.enabledAttributes,j=r.attributeDivisors;$[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),j[D]!==V&&(i.vertexAttribDivisor(D,V),j[D]=V)}function S(){let D=r.newAttributes,V=r.enabledAttributes;for(let $=0,I=V.length;$<I;$++)V[$]!==D[$]&&(i.disableVertexAttribArray($),V[$]=0)}function b(D,V,$,I,j,W,tt){tt===!0?i.vertexAttribIPointer(D,V,$,j,W):i.vertexAttribPointer(D,V,$,I,j,W)}function M(D,V,$,I){_();let j=I.attributes,W=$.getAttributes(),tt=V.defaultAttributeValues;for(let vt in W){let U=W[vt];if(U.location>=0){let z=j[vt];if(z===void 0&&(vt==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),vt==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),z!==void 0){let P=z.normalized,nt=z.itemSize,gt=t.get(z);if(gt===void 0)continue;let X=gt.buffer,et=gt.type,ot=gt.bytesPerElement,Dt=et===i.INT||et===i.UNSIGNED_INT||z.gpuType===hc;if(z.isInterleavedBufferAttribute){let q=z.data,At=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Ft=z.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let wt=0;wt<U.locationSize;wt++)g(U.location+wt,q.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let wt=0;wt<U.locationSize;wt++)p(U.location+wt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let wt=0;wt<U.locationSize;wt++)b(U.location+wt,nt/U.locationSize,et,P,At*ot,(Ft+nt/U.locationSize*wt)*ot,Dt)}else{if(z.isInstancedBufferAttribute){for(let q=0;q<U.locationSize;q++)g(U.location+q,z.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let q=0;q<U.locationSize;q++)p(U.location+q);i.bindBuffer(i.ARRAY_BUFFER,X);for(let q=0;q<U.locationSize;q++)b(U.location+q,nt/U.locationSize,et,P,nt*ot,nt/U.locationSize*q*ot,Dt)}}else if(tt!==void 0){let P=tt[vt];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(U.location,P);break;case 3:i.vertexAttrib3fv(U.location,P);break;case 4:i.vertexAttrib4fv(U.location,P);break;default:i.vertexAttrib1fv(U.location,P)}}}}S()}function y(){N();for(let D in n){let V=n[D];for(let $ in V){let I=V[$];for(let j in I){let W=I[j];for(let tt in W)h(W[tt].object),delete W[tt];delete I[j]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let V=n[D.id];for(let $ in V){let I=V[$];for(let j in I){let W=I[j];for(let tt in W)h(W[tt].object),delete W[tt];delete I[j]}}delete n[D.id]}function x(D){for(let V in n){let $=n[V];for(let I in $){let j=$[I];if(j[D.id]===void 0)continue;let W=j[D.id];for(let tt in W)h(W[tt].object),delete W[tt];delete j[D.id]}}}function A(D){for(let V in n){let $=n[V],I=D.isInstancedMesh===!0?D.id:0,j=$[I];if(j!==void 0){for(let W in j){let tt=j[W];for(let vt in tt)h(tt[vt].object),delete tt[vt];delete j[W]}delete $[I],Object.keys($).length===0&&delete n[V]}}}function N(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function G_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function V_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ti&&x!==Mi&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(_e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:y,samples:w}}function H_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,b=S*4,M=g.clippingState||null;l.value=M,M=h(m,u,b,d);for(let y=0;y!==b;++y)M[y]=e[y];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=d+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,M=d;b!==_;++b,M+=4)o.copy(f[b]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Aa=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:fs});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=Bn),new Xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Mp=256,W_=3,X_=20,Wp=256,Xp=16,Y_=3,q_=new B,Z_=new Vt,$c=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new se(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=q_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Z_));let p=new Xr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mp,Du(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===Kr?this._setSize(t.image.length===0?Mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sp(t,!1,!1),n=Math.log2(t)-W_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=$_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Wp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Sp(i,t,e){return new Aa(i,{minFilter:ds,generateMipmaps:t,type:Oi,colorSpace:Bo,depthBuffer:e})}function Ea(i,t,e){return new Re({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:Vn,blending:fs,depthTest:!1,depthWrite:!1})}function K_(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wp}u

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
	`)}function $_(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xp}},`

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
	`)}function J_(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X_}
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
	`)}function bp(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ac||d===lc)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Aa(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ac||d===lc,_=d===ir||d===Kr;if(m||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new $c(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return m&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new $c(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===ac?u.mapping=ir:d===lc&&(u.mapping=Kr),u}function l(u){let d=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Q_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lo("WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let S=_!==null?_.array.length:p.array.length/3-1,b=p.count>=65535?Yo:Xo,M=new b(Math.ceil(S/3)*6,1),y=M.array;if(_!==null){let x=_.array;g=_.version;for(let A=0,N=0;A<S;A+=3){let R=x[A+0],D=x[A+1],V=x[A+2];y[N++]=R,y[N++]=D,y[N++]=D,y[N++]=V,y[N++]=V,y[N++]=R}}else{g=p.version;for(let x=0,A=0;x<S;x+=3){let N=x+0,R=x+1,D=x+2;y[A++]=N,y[A++]=R,y[A++]=R,y[A++]=D,y[A++]=D,y[A++]=N}}M.version=g;let w=r.get(m);w&&t.remove(w),r.set(m,M)}function u(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ey(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ny(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,t,e){let n=new WeakMap,s=new Xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let N=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*y*4*f),x=new Vo(w,M,y,f);x.type=Mi,x.needsUpdate=!0;let A=b*4;for(let R=0;R<f;R++){let D=p[R],V=g[R],$=S[R],I=M*y*4*R;for(let j=0;j<D.count;j++){let W=j*A;d===!0&&(s.fromBufferAttribute(D,j),w[I+W+0]=s.x,w[I+W+1]=s.y,w[I+W+2]=s.z,w[I+W+3]=0),m===!0&&(s.fromBufferAttribute(V,j),w[I+W+4]=s.x,w[I+W+5]=s.y,w[I+W+6]=s.z,w[I+W+7]=0),_===!0&&(s.fromBufferAttribute($,j),w[I+W+8]=s.x,w[I+W+9]=s.y,w[I+W+10]=s.z,w[I+W+11]=$.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Yt(M,y)},n.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ry={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function oy(i,t,e,n,s,r){let o=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let f=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,f),d=new fa(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,S=null,b=[],M=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let x=0;x<b.length;x++){let A=b[x];A.setSize&&A.setSize(y,w)}},this.setEffects=function(y){b=y,M=b.length>0&&b[0].isRenderPass===!0;let w=o.width,x=o.height;b.length>0&&a===null&&(a=new Jn(w,x,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(w,x,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(N=>N.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new us(w,x),r===!0&&(c.format=ps,c.type=sr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let N=0;N<b.length;N++){let R=b[N];R.setSize&&R.setSize(w,x),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,w){if(p||y.toneMapping===qi&&b.length===0)return!1;if(S=w,w!==null){let x=w.width,A=w.height;(o.width!==x||o.height!==A)&&this.setSize(x,A)}return M===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(y,w){y.toneMapping=g,p=!0;let x=o,A=a;for(let N=0;N<b.length;N++){let R=b[N];R.enabled!==!1&&(R.render(y,A,x,w),R.needsSwap!==!1&&(x=A,A=A===a?l:a))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,f.defines={},Oe.getTransfer(m)===$e&&(f.defines.SRGB_TRANSFER="");let N=ry[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(S),y.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Yp=new kn,qp=new us(1,1),Zp=new Ko(1),Kp=new Vo,$p=new Fl,Jp=new Zo,Tp=[],Ap=[],Ep=new Float32Array(16),Cp=new Float32Array(9),Rp=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),Ln(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),Ln(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),Ln(e,t)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),Ln(e,n)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Cp.set(n),i.uniformMatrix3fv(this.addr,!1,Cp),Ln(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Ep.set(n),i.uniformMatrix4fv(this.addr,!1,Ep),Ln(e,n)}}function py(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),Ln(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),Ln(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),Ln(e,t)}}function vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),Ln(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),Ln(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),Ln(e,t)}}function Qc(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(qp):r=Yp,e.setTexture2D(t||r,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$p,s)}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(Zp):r=Jp,e.setTextureCube(t||r,s)}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kp,s)}function Ay(i){switch(i){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return vy;case 36294:return _y;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ey(i,t){i.uniform1fv(this.addr,t)}function Cy(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ry(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function Py(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function Iy(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ly(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dy(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ny(i,t){i.uniform1iv(this.addr,t)}function Uy(i,t){i.uniform2iv(this.addr,t)}function Fy(i,t){i.uniform3iv(this.addr,t)}function Oy(i,t){i.uniform4iv(this.addr,t)}function By(i,t){i.uniform1uiv(this.addr,t)}function zy(i,t){i.uniform2uiv(this.addr,t)}function ky(i,t){i.uniform3uiv(this.addr,t)}function Gy(i,t){i.uniform4uiv(this.addr,t)}function Vy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Qc(qp):o=Yp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$p,r[o])}function Wy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Qc(Zp):o=Jp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Xy(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kp,r[o])}function Yy(i){switch(i){case 5126:return Ey;case 35664:return Cy;case 35665:return Ry;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return zy;case 36295:return ky;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ay(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yy(e.type)}},$u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Pp(i,t){i.seq.push(t),i.map[t.id]=t}function qy(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pp(e,c===void 0?new Zu(a,i,t):new Ku(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new $u(a),Pp(e,f)),e=f}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);qy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ip(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zy=37297,Ky=0;function $y(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Lp=new Ae;function Jy(i){Oe._getMatrix(Lp,Oe.workingColorSpace,i);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$y(i.getShaderSource(t),a)}else return r}function jy(i,t){let e=Jy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qy={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[ga]:"ACESFilmic",[vu]:"AgX",[_u]:"Neutral",[xu]:"Custom"};function t1(i,t){let e=Qy[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new B;function e1(){Oe.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function i1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ta(i){return i!==""}function Np(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(i){return i.replace(r1,o1)}function o1(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ju(e)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(a1,l1)}function l1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var c1={[ma]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function h1(i){return c1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[Kr]:"ENVMAP_MODE_REFRACTION"};function f1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function p1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d1[i.combine]||"ENVMAP_BLENDING_NONE"}function m1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=h1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f1(e),f=p1(e),u=n1(e),d=i1(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ta).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(_=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Pe.tonemapping_pars_fragment:"",e.toneMapping!==qi?t1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,jy("linearToOutputTexel",e.outputColorSpace),e1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Ju(o),o=Np(o,e),o=Up(o,e),a=Ju(a),a=Np(a,e),a=Up(a,e),o=Fp(o),a=Fp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+_+o,b=g+p+a,M=Ip(s,s.VERTEX_SHADER,S),y=Ip(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(M)||"",$=s.getShaderInfoLog(y)||"",I=D.trim(),j=V.trim(),W=$.trim(),tt=!0,vt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,y);else{let U=Dp(s,M,"vertex"),z=Dp(s,y,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+U+`
`+z)}else I!==""?_e("WebGLProgram: Program Info Log:",I):(j===""||W==="")&&(vt=!1);vt&&(R.diagnostics={runnable:tt,programLog:I,vertexShader:{log:j,prefix:_},fragmentShader:{log:W,prefix:p}})}s.deleteShader(M),s.deleteShader(y),x=new jr(s,m),A=s1(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,Zy)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ky++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=y,this}var g1=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qu(t),e.set(t,n)),n}},Qu=class{constructor(t){this.id=g1++,this.code=t,this.usedTimes=0}};function x1(i){return i===Os||i===Sa||i===ba}function v1(i,t,e,n,s,r){let o=new Fr,a=new ju,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,A,N,R,D,V){let $=R.fog,I=D.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,tt=t.get(x.envMap||j,W),vt=u[x.type],U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&_e("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,P=z!==void 0?z.length:0,nt=0;I.morphAttributes.position!==void 0&&(nt=1),I.morphAttributes.normal!==void 0&&(nt=2),I.morphAttributes.color!==void 0&&(nt=3);let gt,X,et,ot;if(vt){let yt=Ki[vt];gt=yt.vertexShader,X=yt.fragmentShader}else{gt=x.vertexShader,X=x.fragmentShader;let yt=a.getVertexShaderStage(x),J=a.getFragmentShaderStage(x);a.update(x,yt,J),et=yt.id,ot=J.id}let Dt=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,wt=!!x.map,Ht=!!x.matcap,kt=!!tt,Pt=kt&&tt.isPMREMTexture===!0,Qt=!!x.aoMap,ie=!!x.lightMap,Kt=!!x.bumpMap&&x.wireframe===!1,$t=!!x.normalMap,pe=!!x.displacementMap,ee=!!x.emissiveMap,fe=!!x.metalnessMap,ye=!!x.roughnessMap,ge=x.anisotropy>0,G=x.clearcoat>0,me=x.diffuseRoughness>0,Me=x.dispersion>0,Nt=x.retroreflectivity>0,Bt=x.iridescence>0,Mt=x.sheen>0,Ot=x.transmission>0,it=ge&&!!x.anisotropyMap,T=G&&!!x.clearcoatMap,v=G&&!!x.clearcoatNormalMap,F=G&&!!x.clearcoatRoughnessMap,st=me&&!!x.diffuseRoughnessMap,K=Bt&&!!x.iridescenceMap,pt=Bt&&!!x.iridescenceThicknessMap,Y=Mt&&!!x.sheenColorMap,k=Mt&&!!x.sheenRoughnessMap,at=!!x.specularMap,St=!!x.specularColorMap,L=!!x.specularIntensityMap,H=Ot&&!!x.transmissionMap,rt=Ot&&!!x.thicknessMap,bt=!!x.gradientMap,Ct=!!x.alphaMap,Ut=x.alphaTest>0,Tt=!!x.alphaHash,Jt=!!x.extensions,Et=qi;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Et=i.toneMapping);let Zt=Pt?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,Q={shaderID:vt,shaderType:x.type,shaderName:x.name,vertexShader:gt,fragmentShader:X,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:Ht,envMap:kt,envMapMode:kt&&tt.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Zt.length-1:null,envMapSize:Pt?Zt[0].width:null,aoMap:Qt,lightMap:ie,bumpMap:Kt,normalMap:$t,displacementMap:pe,emissiveMap:ee,normalMapObjectSpace:$t&&x.normalMapType===ep,normalMapTangentSpace:$t&&x.normalMapType===Jr,packedNormalMap:$t&&x.normalMapType===Jr&&x1(x.normalMap.format),metalnessMap:fe,roughnessMap:ye,anisotropy:ge,anisotropyMap:it,clearcoat:G,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:me,diffuseRoughnessMap:st,dispersion:Me,retroreflection:Nt,iridescence:Bt,iridescenceMap:K,iridescenceThicknessMap:pt,sheen:Mt,sheenColorMap:Y,sheenRoughnessMap:k,specularMap:at,specularColorMap:St,specularIntensityMap:L,transmission:Ot,transmissionMap:H,thicknessMap:rt,gradientMap:bt,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Ut,alphaHash:Tt,combine:x.combine,mapUv:wt&&d(x.map.channel),aoMapUv:Qt&&d(x.aoMap.channel),lightMapUv:ie&&d(x.lightMap.channel),bumpMapUv:Kt&&d(x.bumpMap.channel),normalMapUv:$t&&d(x.normalMap.channel),displacementMapUv:pe&&d(x.displacementMap.channel),emissiveMapUv:ee&&d(x.emissiveMap.channel),metalnessMapUv:fe&&d(x.metalnessMap.channel),roughnessMapUv:ye&&d(x.roughnessMap.channel),anisotropyMapUv:it&&d(x.anisotropyMap.channel),clearcoatMapUv:T&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:k&&d(x.sheenRoughnessMap.channel),specularMapUv:at&&d(x.specularMap.channel),specularColorMapUv:St&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:H&&d(x.transmissionMap.channel),thicknessMapUv:rt&&d(x.thicknessMap.channel),alphaMapUv:Ct&&d(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&($t||ge),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(wt||Ct),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&$t===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:nt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:V.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&Oe.getTransfer(x.map.colorSpace)===$e,decodeVideoTextureEmissive:ee&&x.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(x.emissiveMap.colorSpace)===$e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ge,flipSided:x.side===Vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Q.vertexUv1s=l.has(1),Q.vertexUv2s=l.has(2),Q.vertexUv3s=l.has(3),l.clear(),Q}function _(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)A.push(N),A.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(p(A,x),g(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function p(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function S(x){let A=u[x.type],N;if(A){let R=Ki[A];N=vp.clone(R.uniforms)}else N=x.uniforms;return N}function b(x,A){let N=h.get(A);return N!==void 0?++N.usedTimes:(N=new m1(i,A,x,s),c.push(N),h.set(A,N)),N}function M(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:y,programs:c,dispose:w}}function _1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,_,p,g){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},i[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=m,S.materialVariant=o(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=p,S.group=g),t++,S}function l(u,d,m,_,p,g,S){S.reversedDepth===!0&&(p=-p);let b=a(u,d,m,_,p,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,d,m,_,p,g){let S=a(u,d,m,_,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||y1),n.length>1&&n.sort(d||Bp),s.length>1&&s.sort(d||Bp)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function M1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zp,i.set(n,[o])):s>=r.length?(o=new zp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Vt};break;case"SpotLight":e={position:new B,direction:new B,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function b1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w1=0;function T1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A1(i){let t=new S1,e=b1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new we,o=new we;function a(c){let h=0,f=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,S=0,b=0,M=0,y=0,w=0,x=0,A=0,N=0,R=0;c.sort(T1);for(let V=0,$=c.length;V<$;V++){let I=c[V],j=I.color,W=I.intensity,tt=I.distance,vt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Os?vt=I.shadow.map.texture:vt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=j.r*W,f+=j.g*W,u+=j.b*W;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],W);R++}else if(I.isSunLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,P=e.get(I);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=P,n.sunShadowMap[m]=vt;let nt=z.getViewportCount();for(let gt=0;gt<nt;gt++)n.sunShadowMatrix[_+gt]=z.getMatrix(gt),n.sunShadowCascade[_+gt]=z._cascadeData[gt];_+=nt,m++}n.sun[d]=U,d++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,P=e.get(I);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=vt,n.directionalShadowMatrix[p]=I.shadow.matrix,y++}n.directional[p]=U,p++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(j).multiplyScalar(W),U.distance=tt,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[S]=U;let z=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,z.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[S]=z.matrix,I.castShadow){let P=e.get(I);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,n.spotShadow[S]=P,n.spotShadowMap[S]=vt,x++}S++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(j).multiplyScalar(W),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=U,b++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let z=I.shadow,P=e.get(I);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,P.shadowCameraNear=z.camera.near,P.shadowCameraFar=z.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=vt,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=U,g++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(W),U.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[M]=U,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==b||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==y||D.numPointShadows!==w||D.numSpotShadows!==x||D.numSpotMaps!==A||D.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-N,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=R,D.sunLength=d,D.directionalLength=p,D.pointLength=g,D.spotLength=S,D.rectAreaLength=b,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=y,D.numPointShadows=w,D.numSpotShadows=x,D.numSpotMaps=A,D.numLightProbes=R,n.version=w1++)}function l(c,h){let f=0,u=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let M=c[S];if(M.isSunLight){let y=n.sun[f];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function kp(i){let t=new A1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function E1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kp(i),t.set(s,[a])):r>=o.length?(a=new kp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`,P1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],I1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Gp=new we,wa=new B,qu=new B;function L1(i,t,e){let n=new Yi,s=new Yt,r=new Yt,o=new Xe,a=new Yl,l=new ql,c={},h=e.maxTextureSize,f={[Gn]:Vn,[Vn]:Gn,[Ge]:Ge},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:C1,fragmentShader:R1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let g=this.type;this.render=function(w,x,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ld&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(fs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let $=g!==this.type;$&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(j=>j.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,j=w.length;I<j;I++){let W=w[I],tt=W.shadow;if(tt===void 0){_e("WebGLShadowMap:",W,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let vt=tt.getFrameExtents();s.multiply(vt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,tt.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=U,tt.map===null||$===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===qr){if(W.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new Jn(s.x,s.y,{format:Os,type:Oi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),tt.map.texture.name=W.name+".shadowMap",tt.map.depthTexture=new us(s.x,s.y,Mi),tt.map.depthTexture.name=W.name+".shadowMapDepth",tt.map.depthTexture.format=cs,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=On,tt.map.depthTexture.magFilter=On}else W.isPointLight?(tt.map=new Aa(s.x),tt.map.depthTexture=new Ko(s.x,Fi)):(tt.map=new Jn(s.x,s.y),tt.map.depthTexture=new us(s.x,s.y,Fi)),tt.map.depthTexture.name=W.name+".shadowMap",tt.map.depthTexture.format=cs,this.type===ma?(tt.map.depthTexture.compareFunction=U?Cu:Eu,tt.map.depthTexture.minFilter=Bn,tt.map.depthTexture.magFilter=Bn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=On,tt.map.depthTexture.magFilter=On);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let z=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();W.isPointLight!==!0&&tt.updateMatrices(W,A);let P=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:A.layers;for(let nt=0;nt<z;nt++){let gt=tt.getCamera(nt);if(W.isPointLight){let X=tt.camera,et=tt.matrix,ot=W.distance||X.far;ot!==X.far&&(X.far=ot,X.updateProjectionMatrix()),wa.setFromMatrixPosition(W.matrixWorld),X.position.copy(wa),qu.copy(X.position),qu.add(P1[nt]),X.up.copy(I1[nt]),X.lookAt(qu),X.updateMatrixWorld(),et.makeTranslation(-wa.x,-wa.y,-wa.z),Gp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Gp,X.coordinateSystem,X.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(tt.map),i.clear());let X=tt.getViewport(nt);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),V.viewport(o)}n=tt.getFrustum(nt),M(x,A,gt,W,P,this.type)}tt.isPointLightShadow!==!0&&this.type===qr&&S(tt,A),tt.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(N,R,D)};function S(w,x){let A=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Jn(s.x,s.y,{format:Os,type:Oi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,A,u,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,A,d,_,null)}function b(w,x,A,N){let R=null,D=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=A.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=R.uuid,$=x.uuid,I=c[V];I===void 0&&(I={},c[V]=I);let j=I[$];j===void 0&&(j=R.clone(),I[$]=j,x.addEventListener("dispose",y)),R=j}if(R.visible=x.visible,R.wireframe=x.wireframe,N===qr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=A}return R}function M(w,x,A,N,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===qr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let I=t.update(w),j=w.material;if(Array.isArray(j)){let W=I.groups;for(let tt=0,vt=W.length;tt<vt;tt++){let U=W[tt],z=j[U.materialIndex];if(z&&z.visible){let P=b(w,z,N,D);w.onBeforeShadow(i,w,x,A,I,P,U),i.renderBufferDirect(A,null,I,P,w,U),w.onAfterShadow(i,w,x,A,I,P,U)}}}else if(j.visible){let W=b(w,j,N,D);w.onBeforeShadow(i,w,x,A,I,W,null),i.renderBufferDirect(A,null,I,W,w,null),w.onAfterShadow(i,w,x,A,I,W,null)}}let $=w.children;for(let I=0,j=$.length;I<j;I++)M($[I],x,A,N,R,D)}function y(w){w.target.removeEventListener("dispose",y);for(let A in c){let N=c[A],R=w.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function D1(i,t){function e(){let L=!1,H=new Xe,rt=null,bt=new Xe(0,0,0,0);return{setMask:function(Ct){rt!==Ct&&!L&&(i.colorMask(Ct,Ct,Ct,Ct),rt=Ct)},setLocked:function(Ct){L=Ct},setClear:function(Ct,Ut,Tt,Jt,Et){Et===!0&&(Ct*=Jt,Ut*=Jt,Tt*=Jt),H.set(Ct,Ut,Tt,Jt),bt.equals(H)===!1&&(i.clearColor(Ct,Ut,Tt,Jt),bt.copy(H))},reset:function(){L=!1,rt=null,bt.set(-1,0,0,0)}}}function n(){let L=!1,H=!1,rt=null,bt=null,Ct=null;return{setReversed:function(Ut){if(H!==Ut){let Tt=t.get("EXT_clip_control");Ut?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),H=Ut;let Jt=Ct;Ct=null,this.setClear(Jt)}},getReversed:function(){return H},setTest:function(Ut){Ut?q(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Ut){rt!==Ut&&!L&&(i.depthMask(Ut),rt=Ut)},setFunc:function(Ut){if(H&&(Ut=up[Ut]),bt!==Ut){switch(Ut){case Tl:i.depthFunc(i.NEVER);break;case Al:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Ut}},setLocked:function(Ut){L=Ut},setClear:function(Ut){Ct!==Ut&&(Ct=Ut,H&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){L=!1,rt=null,bt=null,Ct=null,H=!1}}}function s(){let L=!1,H=null,rt=null,bt=null,Ct=null,Ut=null,Tt=null,Jt=null,Et=null;return{setTest:function(Zt){L||(Zt?q(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Zt){H!==Zt&&!L&&(i.stencilMask(Zt),H=Zt)},setFunc:function(Zt,Q,yt){(rt!==Zt||bt!==Q||Ct!==yt)&&(i.stencilFunc(Zt,Q,yt),rt=Zt,bt=Q,Ct=yt)},setOp:function(Zt,Q,yt){(Ut!==Zt||Tt!==Q||Jt!==yt)&&(i.stencilOp(Zt,Q,yt),Ut=Zt,Tt=Q,Jt=yt)},setLocked:function(Zt){L=Zt},setClear:function(Zt){Et!==Zt&&(i.clearStencil(Zt),Et=Zt)},reset:function(){L=!1,H=null,rt=null,bt=null,Ct=null,Ut=null,Tt=null,Jt=null,Et=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],_=null,p=!1,g=null,S=null,b=null,M=null,y=null,w=null,x=null,A=new Vt(0,0,0),N=0,R=!1,D=null,V=null,$=null,I=null,j=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,vt=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(U)[1]),tt=vt>=1):U.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),tt=vt>=2);let z=null,P={},nt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),X=new Xe().fromArray(nt),et=new Xe().fromArray(gt);function ot(L,H,rt,bt){let Ct=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(L,Ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<rt;Tt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(H+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Ut}let Dt={};Dt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Ir),Kt(!1),$t(cu),q(i.CULL_FACE),Qt(fs);function q(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ft(L,H){return u[L]!==H?(i.bindFramebuffer(L,H),u[L]=H,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=H),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=H),!0):!1}function wt(L,H){let rt=m,bt=!1;if(L){rt=d.get(H),rt===void 0&&(rt=[],d.set(H,rt));let Ct=L.textures;if(rt.length!==Ct.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,Tt=Ct.length;Ut<Tt;Ut++)rt[Ut]=i.COLOR_ATTACHMENT0+Ut;rt.length=Ct.length,bt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(rt)}function Ht(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let kt={[nr]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};kt[Fd]=i.MIN,kt[Od]=i.MAX;let Pt={[Bd]:i.ZERO,[zd]:i.ONE,[kd]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[du]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[$d]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(L,H,rt,bt,Ct,Ut,Tt,Jt,Et,Zt){if(L===fs){p===!0&&(At(i.BLEND),p=!1);return}if(p===!1&&(q(i.BLEND),p=!0),L!==Dd){if(L!==g||Zt!==R){if((S!==nr||y!==nr)&&(i.blendEquation(i.FUNC_ADD),S=nr,y=nr),Zt)switch(L){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qe:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",L);break}else switch(L){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qe:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",L);break}b=null,M=null,w=null,x=null,A.set(0,0,0),N=0,g=L,R=Zt}return}Ct=Ct||H,Ut=Ut||rt,Tt=Tt||bt,(H!==S||Ct!==y)&&(i.blendEquationSeparate(kt[H],kt[Ct]),S=H,y=Ct),(rt!==b||bt!==M||Ut!==w||Tt!==x)&&(i.blendFuncSeparate(Pt[rt],Pt[bt],Pt[Ut],Pt[Tt]),b=rt,M=bt,w=Ut,x=Tt),(Jt.equals(A)===!1||Et!==N)&&(i.blendColor(Jt.r,Jt.g,Jt.b,Et),A.copy(Jt),N=Et),g=L,R=!1}function ie(L,H){L.side===Ge?At(i.CULL_FACE):q(i.CULL_FACE);let rt=L.side===Vn;H&&(rt=!rt),Kt(rt),L.blending===Zr&&L.transparent===!1?Qt(fs):Qt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let bt=L.stencilWrite;a.setTest(bt),bt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function $t(L){L!==Pd?(q(i.CULL_FACE),L!==V&&(L===cu?i.cullFace(i.BACK):L===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),V=L}function pe(L){L!==$&&(tt&&i.lineWidth(L),$=L)}function ee(L,H,rt){L?(q(i.POLYGON_OFFSET_FILL),(I!==H||j!==rt)&&(I=H,j=rt,o.getReversed()&&(H=-H,rt=-rt),i.polygonOffset(H,rt))):At(i.POLYGON_OFFSET_FILL)}function fe(L){L?q(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function ye(L){L===void 0&&(L=i.TEXTURE0+W-1),z!==L&&(i.activeTexture(L),z=L)}function ge(L,H,rt){rt===void 0&&(z===null?rt=i.TEXTURE0+W-1:rt=z);let bt=P[rt];bt===void 0&&(bt={type:void 0,texture:void 0},P[rt]=bt),(bt.type!==L||bt.texture!==H)&&(z!==rt&&(i.activeTexture(rt),z=rt),i.bindTexture(L,H||Dt[L]),bt.type=L,bt.texture=H)}function G(){let L=P[z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function Nt(){try{i.texSubImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function it(){try{i.texStorage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function v(){try{i.texImage2D(...arguments)}catch(L){Se("WebGLState:",L)}}function F(){try{i.texImage3D(...arguments)}catch(L){Se("WebGLState:",L)}}function st(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function K(L,H){f[L]!==H&&(i.pixelStorei(L,H),f[L]=H)}function pt(L){X.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function Y(L){et.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),et.copy(L))}function k(L,H){let rt=c.get(H);rt===void 0&&(rt=new WeakMap,c.set(H,rt));let bt=rt.get(L);bt===void 0&&(bt=i.getUniformBlockIndex(H,L.name),i.uniformBlockBinding(H,bt,bt),rt.set(L,bt))}function at(L,H,rt){let Ct=c.get(H).get(L);l[Ct]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,rt),l[Ct]=rt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,P={},u={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,S=null,b=null,M=null,y=null,w=null,x=null,A=new Vt(0,0,0),N=0,R=!1,D=null,V=null,$=null,I=null,j=null,X.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:At,bindFramebuffer:Ft,drawBuffers:wt,useProgram:Ht,setBlending:Qt,setMaterial:ie,setFlipSided:Kt,setCullFace:$t,setLineWidth:pe,setPolygonOffset:ee,setScissorTest:fe,activeTexture:ye,bindTexture:ge,unbindTexture:G,compressedTexImage2D:me,compressedTexImage3D:Me,texImage2D:v,texImage3D:F,pixelStorei:K,getParameter:st,updateUBOMapping:k,uniformBlockBinding:at,texStorage2D:it,texStorage3D:T,texSubImage2D:Nt,texSubImage3D:Bt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ot,scissor:pt,viewport:Y,reset:St}}function N1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,_=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):ko("canvas")}function S(T,v,F){let st=1,K=it(T);if((K.width>F||K.height>F)&&(st=F/Math.max(K.width,K.height)),st<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pt=Math.floor(st*K.width),Y=Math.floor(st*K.height);u===void 0&&(u=g(pt,Y));let k=v?g(pt,Y):u;return k.width=pt,k.height=Y,k.getContext("2d").drawImage(T,0,0,pt,Y),_e("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+pt+"x"+Y+")."),k}else return"data"in T&&_e("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function b(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,F,st,K,pt=!1){if(T!==null){if(i[T]!==void 0)return i[T];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y;st&&(Y=t.get("EXT_texture_norm16"),Y||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=v;if(v===i.RED&&(F===i.FLOAT&&(k=i.R32F),F===i.HALF_FLOAT&&(k=i.R16F),F===i.UNSIGNED_BYTE&&(k=i.R8),F===i.UNSIGNED_SHORT&&Y&&(k=Y.R16_EXT),F===i.SHORT&&Y&&(k=Y.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.R8UI),F===i.UNSIGNED_SHORT&&(k=i.R16UI),F===i.UNSIGNED_INT&&(k=i.R32UI),F===i.BYTE&&(k=i.R8I),F===i.SHORT&&(k=i.R16I),F===i.INT&&(k=i.R32I)),v===i.RG&&(F===i.FLOAT&&(k=i.RG32F),F===i.HALF_FLOAT&&(k=i.RG16F),F===i.UNSIGNED_BYTE&&(k=i.RG8),F===i.UNSIGNED_SHORT&&Y&&(k=Y.RG16_EXT),F===i.SHORT&&Y&&(k=Y.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RG8UI),F===i.UNSIGNED_SHORT&&(k=i.RG16UI),F===i.UNSIGNED_INT&&(k=i.RG32UI),F===i.BYTE&&(k=i.RG8I),F===i.SHORT&&(k=i.RG16I),F===i.INT&&(k=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RGB8UI),F===i.UNSIGNED_SHORT&&(k=i.RGB16UI),F===i.UNSIGNED_INT&&(k=i.RGB32UI),F===i.BYTE&&(k=i.RGB8I),F===i.SHORT&&(k=i.RGB16I),F===i.INT&&(k=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),F===i.UNSIGNED_INT&&(k=i.RGBA32UI),F===i.BYTE&&(k=i.RGBA8I),F===i.SHORT&&(k=i.RGBA16I),F===i.INT&&(k=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&Y&&(k=Y.RGB16_EXT),F===i.SHORT&&Y&&(k=Y.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),v===i.RGBA){let at=pt?zo:Oe.getTransfer(K);F===i.FLOAT&&(k=i.RGBA32F),F===i.HALF_FLOAT&&(k=i.RGBA16F),F===i.UNSIGNED_BYTE&&(k=at===$e?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&Y&&(k=Y.RGBA16_EXT),F===i.SHORT&&Y&&(k=Y.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function x(T,v){let F;return T?v===null||v===Fi||v===sr?F=i.DEPTH24_STENCIL8:v===Mi?F=i.DEPTH32F_STENCIL8:v===$r&&(F=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fi||v===sr?F=i.DEPTH_COMPONENT24:v===Mi?F=i.DEPTH_COMPONENT32F:v===$r&&(F=i.DEPTH_COMPONENT16),F}function A(T,v){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==On&&T.minFilter!==Bn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function N(T){let v=new WeakRef(T);n.get(T).__ref=v,m.add(v),_.register(T,v,v)}function R(T){let v=n.get(T).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function D(T){$(T.target)}function V(T){I(T.target)}function $(T){T.removeEventListener("dispose",D),R(T),W(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function I(T){T.removeEventListener("dispose",V),R(T),vt(T)}function j(){for(let T of m){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):$(v))}m.clear(),f.clear()}function W(T){let v=n.get(T);if(v.__webglInit===void 0)return;let F=T.source,st=d.get(F);if(st){let K=st[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&tt(T),Object.keys(st).length===0&&d.delete(F)}n.remove(T)}function tt(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let F=T.source,st=d.get(F);delete st[v.__cacheKey],o.memory.textures--}function vt(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&$(F),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let pt=0;pt<v.__webglFramebuffer[K].length;pt++)i.deleteFramebuffer(v.__webglFramebuffer[K][pt]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let st=T.textures;for(let K=0,pt=st.length;K<pt;K++){let Y=n.get(st[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(st[K])}n.remove(T)}let U=0;function z(){U=0}function P(){return U}function nt(T){U=T}function gt(){let T=U;return T>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,T}function X(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function et(T,v){let F=n.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let st=T.image;if(st===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(F,T,v);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function ot(T,v){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){ie(F,T,v);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function Dt(T,v){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){ie(F,T,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function q(T,v){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Kt(F,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let At={[gi]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},Ft={[On]:i.NEAREST,[Qd]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[cc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},wt={[ip]:i.NEVER,[Ru]:i.ALWAYS,[sp]:i.LESS,[Eu]:i.LEQUAL,[rp]:i.EQUAL,[Cu]:i.GEQUAL,[op]:i.GREATER,[ap]:i.NOTEQUAL};function Ht(T,v){if(v.type===Mi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Bn||v.magFilter===cc||v.magFilter===xa||v.magFilter===ds||v.minFilter===Bn||v.minFilter===cc||v.minFilter===xa||v.minFilter===ds)&&_e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,At[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,At[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,At[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ft[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ft[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===On||v.minFilter!==xa&&v.minFilter!==ds||v.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function kt(T,v){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",D),N(v));let st=v.source,K=d.get(st);K===void 0&&(K={},d.set(st,K));let pt=X(v);if(pt!==T.__cacheKey){K[pt]===void 0&&(K[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[pt].usedTimes++;let Y=K[T.__cacheKey];Y!==void 0&&(K[T.__cacheKey].usedTimes--,Y.usedTimes===0&&tt(v)),T.__cacheKey=pt,T.__webglTexture=K[pt].texture}return F}function Pt(T,v,F){return Math.floor(Math.floor(T/F)/v)}function Qt(T,v,F,st){let pt=T.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,st,v.data);else{pt.sort((L,H)=>L.start-H.start);let Y=0;for(let L=1;L<pt.length;L++){let H=pt[Y],rt=pt[L],bt=H.start+H.count,Ct=Pt(rt.start,v.width,4),Ut=Pt(H.start,v.width,4);rt.start<=bt+1&&Ct===Ut&&Pt(rt.start+rt.count-1,v.width,4)===Ct?H.count=Math.max(H.count,rt.start+rt.count-H.start):(++Y,pt[Y]=rt)}pt.length=Y+1;let k=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let L=0,H=pt.length;L<H;L++){let rt=pt[L],bt=Math.floor(rt.start/4),Ct=Math.ceil(rt.count/4),Ut=bt%v.width,Tt=Math.floor(bt/v.width),Jt=Ct,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Tt,Jt,Et,F,st,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,k),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function ie(T,v,F){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);let K=kt(T,v),pt=v.source;e.bindTexture(st,T.__webglTexture,i.TEXTURE0+F);let Y=n.get(pt);if(pt.version!==Y.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Et=Oe.getPrimaries(Oe.workingColorSpace),Zt=v.colorSpace===ms?null:Oe.getPrimaries(v.colorSpace),Q=v.colorSpace===ms||Et===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let at=S(v.image,!1,s.maxTextureSize);at=Ot(v,at);let St=r.convert(v.format,v.colorSpace),L=r.convert(v.type),H=w(v.internalFormat,St,L,v.normalized,v.colorSpace,v.isVideoTexture);Ht(st,v);let rt,bt=v.mipmaps,Ct=v.isVideoTexture!==!0,Ut=Y.__version===void 0||K===!0,Tt=pt.dataReady,Jt=A(v,at);if(v.isDepthTexture)H=x(v.format===ps,v.type),Ut&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,H,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,H,at.width,at.height,0,St,L,null));else if(v.isDataTexture)if(bt.length>0){Ct&&Ut&&e.texStorage2D(i.TEXTURE_2D,Jt,H,bt[0].width,bt[0].height);for(let Et=0,Zt=bt.length;Et<Zt;Et++)rt=bt[Et],Ct?Tt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,rt.width,rt.height,St,L,rt.data):e.texImage2D(i.TEXTURE_2D,Et,H,rt.width,rt.height,0,St,L,rt.data);v.generateMipmaps=!1}else Ct?(Ut&&e.texStorage2D(i.TEXTURE_2D,Jt,H,at.width,at.height),Tt&&Qt(v,at,St,L)):e.texImage2D(i.TEXTURE_2D,0,H,at.width,at.height,0,St,L,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ct&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,H,bt[0].width,bt[0].height,at.depth);for(let Et=0,Zt=bt.length;Et<Zt;Et++)if(rt=bt[Et],v.format!==Bi)if(St!==null)if(Ct){if(Tt)if(v.layerUpdates.size>0){let Q=ku(rt.width,rt.height,v.format,v.type);for(let yt of v.layerUpdates){let J=rt.data.subarray(yt*Q/rt.data.BYTES_PER_ELEMENT,(yt+1)*Q/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,yt,rt.width,rt.height,1,St,J)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,rt.width,rt.height,at.depth,St,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,H,rt.width,rt.height,at.depth,0,rt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,rt.width,rt.height,at.depth,St,L,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,H,rt.width,rt.height,at.depth,0,St,L,rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ct&&Ut&&e.texStorage2D(i.TEXTURE_2D,Jt,H,bt[0].width,bt[0].height);for(let Et=0,Zt=bt.length;Et<Zt;Et++)rt=bt[Et],v.format!==Bi?St!==null?Ct?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,rt.width,rt.height,St,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,H,rt.width,rt.height,0,rt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Tt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,rt.width,rt.height,St,L,rt.data):e.texImage2D(i.TEXTURE_2D,Et,H,rt.width,rt.height,0,St,L,rt.data)}else if(v.isDataArrayTexture)if(Ct){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,H,at.width,at.height,at.depth),Tt)if(v.layerUpdates.size>0){let Et=ku(at.width,at.height,v.format,v.type);for(let Zt of v.layerUpdates){let Q=at.data.subarray(Zt*Et/at.data.BYTES_PER_ELEMENT,(Zt+1)*Et/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,at.width,at.height,1,St,L,Q)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,L,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,at.width,at.height,at.depth,0,St,L,at.data);else if(v.isData3DTexture)Ct?(Ut&&e.texStorage3D(i.TEXTURE_3D,Jt,H,at.width,at.height,at.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,L,at.data)):e.texImage3D(i.TEXTURE_3D,0,H,at.width,at.height,at.depth,0,St,L,at.data);else if(v.isFramebufferTexture){if(Ut)if(Ct)e.texStorage2D(i.TEXTURE_2D,Jt,H,at.width,at.height);else{let Et=at.width,Zt=at.height;for(let Q=0;Q<Jt;Q++)e.texImage2D(i.TEXTURE_2D,Q,H,Et,Zt,0,St,L,null),Et>>=1,Zt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),at.parentNode!==Et){Et.appendChild(at),f.add(v),Et.onpaint=Zt=>{let Q=Zt.changedElements;for(let yt of f)Q.includes(yt.image)&&(yt.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let Q=i.RGBA,yt=i.RGBA,J=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Q,yt,J,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Ct&&Ut){let Et=it(bt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,H,Et.width,Et.height)}for(let Et=0,Zt=bt.length;Et<Zt;Et++)rt=bt[Et],Ct?Tt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,St,L,rt):e.texImage2D(i.TEXTURE_2D,Et,H,St,L,rt);v.generateMipmaps=!1}else if(Ct){if(Ut){let Et=it(at);e.texStorage2D(i.TEXTURE_2D,Jt,H,Et.width,Et.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,L,at)}else e.texImage2D(i.TEXTURE_2D,0,H,St,L,at);b(v)&&v.mipmapsAutoUpdate===!0&&M(st),Y.__version=pt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Kt(T,v,F){if(v.image.length!==6)return;let st=kt(T,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let pt=n.get(K);if(K.version!==pt.__version||st===!0){e.activeTexture(i.TEXTURE0+F);let Y=Oe.getPrimaries(Oe.workingColorSpace),k=v.colorSpace===ms?null:Oe.getPrimaries(v.colorSpace),at=v.colorSpace===ms||Y===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,H=[];for(let yt=0;yt<6;yt++)!St&&!L?H[yt]=S(v.image[yt],!0,s.maxCubemapSize):H[yt]=L?v.image[yt].image:v.image[yt],H[yt]=Ot(v,H[yt]);let rt=H[0],bt=r.convert(v.format,v.colorSpace),Ct=r.convert(v.type),Ut=w(v.internalFormat,bt,Ct,v.normalized,v.colorSpace),Tt=v.isVideoTexture!==!0,Jt=pt.__version===void 0||st===!0,Et=K.dataReady,Zt=A(v,rt);Ht(i.TEXTURE_CUBE_MAP,v);let Q;if(v.isDepthTexture){if(Ut=x(v.format===ps,v.type),Jt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,rt.width,rt.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ut,rt.width,rt.height,0,bt,Ct,null)}else if(St){Tt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Ut,rt.width,rt.height);for(let yt=0;yt<6;yt++){Q=H[yt].mipmaps;for(let J=0;J<Q.length;J++){let ut=Q[J];v.format!==Bi?bt!==null?Tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J,0,0,ut.width,ut.height,bt,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J,Ut,ut.width,ut.height,0,ut.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J,0,0,ut.width,ut.height,bt,Ct,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J,Ut,ut.width,ut.height,0,bt,Ct,ut.data)}}}else{if(Q=v.mipmaps,Tt&&Jt){Q.length>0&&Zt++;let yt=it(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Ut,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(L){Tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,H[yt].width,H[yt].height,bt,Ct,H[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ut,H[yt].width,H[yt].height,0,bt,Ct,H[yt].data);for(let J=0;J<Q.length;J++){let Rt=Q[J].image[yt].image;Tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J+1,0,0,Rt.width,Rt.height,bt,Ct,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J+1,Ut,Rt.width,Rt.height,0,bt,Ct,Rt.data)}}else{Tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,bt,Ct,H[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ut,bt,Ct,H[yt]);for(let J=0;J<Q.length;J++){let ut=Q[J];Tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J+1,0,0,bt,Ct,ut.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,J+1,Ut,bt,Ct,ut.image[yt])}}}b(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pt.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function $t(T,v,F,st,K,pt){let Y=r.convert(F.format,F.colorSpace),k=r.convert(F.type),at=w(F.internalFormat,Y,k,F.normalized,F.colorSpace),St=n.get(v),L=n.get(F);if(L.__renderTarget=v,!St.__hasExternalTextures){let H=Math.max(1,v.width>>pt),rt=Math.max(1,v.height>>pt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,pt,at,H,rt,v.depth,0,Y,k,null):e.texImage2D(K,pt,at,H,rt,0,Y,k,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Bt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,K,L.__webglTexture,0,Nt(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,K,L.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(T,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let st=v.depthTexture,K=st&&st.isDepthTexture?st.type:null,pt=x(v.stencilBuffer,K),Y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(v),pt,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(v),pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,T)}else{let st=v.textures;for(let K=0;K<st.length;K++){let pt=st[K],Y=r.convert(pt.format,pt.colorSpace),k=r.convert(pt.type),at=w(pt.internalFormat,Y,k,pt.normalized,pt.colorSpace);Bt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(v),at,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(T,v,F){let st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(v.depthTexture);K.__renderTarget=v;let pt=st?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||pt.width!==v.width||pt.height!==v.height)&&(pt.width=v.width,pt.height=v.height,v.depthTexture.needsUpdate=!0),st?q(v.depthTexture,0):et(v.depthTexture,0);let Y=K.__webglTexture,k=Nt(v),at=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,St=v.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===cs)Bt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Y,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Y,0);else if(v.depthTexture.format===ps)Bt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Y,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Y,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(T){let v=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let st=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",K)};st.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=st}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let st=0;st<6;st++)ee(v.__webglFramebuffer[st],T,st);else T.texture.mipmaps.length>0?ee(v.__webglFramebuffer[0],T,0):ee(v.__webglFramebuffer,T,0);else if(F){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),pe(v.__webglDepthbuffer[st],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),pe(v.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(T,v,F){let st=n.get(T);v!==void 0&&$t(st.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&fe(T)}function ge(T){let v=T.texture,F=n.get(T),st=n.get(v);T.addEventListener("dispose",V),N(T);let K=T.textures,pt=T.isWebGLCubeRenderTarget===!0,Y=K.length>1;if(Y||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,o.memory.textures++),pt){F.__webglFramebuffer=[];for(let k=0;k<6;k++)if(v.mipmaps.length>0){F.__webglFramebuffer[k]=[];for(let at=0;at<v.mipmaps.length;at++)F.__webglFramebuffer[k][at]=i.createFramebuffer()}else F.__webglFramebuffer[k]=i.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let k=0;k<v.mipmaps.length;k++)F.__webglFramebuffer[k]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Y)for(let k=0,at=K.length;k<at;k++){let St=n.get(K[k]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Bt(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let k=0;k<K.length;k++){let at=K[k];F.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[k]);let St=r.convert(at.format,at.colorSpace),L=r.convert(at.type),H=w(at.internalFormat,St,L,at.normalized,at.colorSpace,T.isXRRenderTarget===!0),rt=Nt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,H,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,F.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,v);for(let k=0;k<6;k++)if(v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)$t(F.__webglFramebuffer[k][at],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,at);else $t(F.__webglFramebuffer[k],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);b(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Y){for(let k=0,at=K.length;k<at;k++){let St=K[k],L=n.get(St),H=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(H=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,L.__webglTexture),Ht(H,St),$t(F.__webglFramebuffer,T,St,i.COLOR_ATTACHMENT0+k,H,0),b(St)&&M(H)}e.unbindTexture()}else{let k=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(k=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,st.__webglTexture),Ht(k,v),v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)$t(F.__webglFramebuffer[at],T,v,i.COLOR_ATTACHMENT0,k,at);else $t(F.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,k,0);b(v)?M(k):v.mipmaps.length>0&&i.texParameteri(k,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&fe(T)}function G(T){let v=T.textures;for(let F=0,st=v.length;F<st;F++){let K=v[F];if(b(K)&&K.mipmapsAutoUpdate===!0){let pt=y(T),Y=n.get(K).__webglTexture;e.bindTexture(pt,Y),M(pt),e.unbindTexture()}}}let me=[];function Me(T){if(T.samples>0){if(Bt(T)===!1){let v=T.textures,F=T.width,st=T.height,K=i.COLOR_BUFFER_BIT,pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(T),k=v.length>1;if(k)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let St=0;St<v.length;St++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[St]);let L=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,F,st,0,0,F,st,K,i.NEAREST),l===!0&&(me.length=0,me.push(i.COLOR_ATTACHMENT0+St),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&me.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Y.__webglColorRenderbuffer[St]);let L=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Nt(T){return Math.min(s.maxSamples,T.samples)}function Bt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Ot(T,v){let F=T.colorSpace,st=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Bo&&F!==ms&&(Oe.getTransfer(F)===$e?(st!==Bi||K!==ti)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",F)),v}function it(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=z,this.getTextureUnits=P,this.setTextureUnits=nt,this.setTexture2D=et,this.setTexture2DArray=ot,this.setTexture3D=Dt,this.setTextureCube=q,this.rebindTextures=ye,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=Bt,this.dispose=j}function U1(i,t){function e(n,s=ms){let r,o=Oe.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Au)return i.RGB;if(n===Bi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===va||n===_a||n===ya||n===Ma)if(o===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===vc||n===_c||n===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Sa||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Sc)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wc)return r.COMPRESSED_R11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Vc||n===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===ba||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:F1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new tf,g={},S=e.getContextAttributes(),b=null,M=null,y=[],w=[],x=new Yt,A=null,N=null,R=new Rn;R.viewport=new Xe;let D=new Rn;D.viewport=new Xe;let V=[R,D],$=new sc,I=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=y[X];return et===void 0&&(et=new Or,y[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=y[X];return et===void 0&&(et=new Or,y[X]=et),et.getGripSpace()},this.getHand=function(X){let et=y[X];return et===void 0&&(et=new Or,y[X]=et),et.getHandSpace()};function W(X){let et=w.indexOf(X.inputSource);if(et===-1)return;let ot=y[et];ot!==void 0&&(ot.update(X.inputSource,X.frame,c||o),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function tt(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",vt);for(let X=0;X<y.length;X++){let et=w[X];et!==null&&(w[X]=null,y[X].disconnect(et))}I=null,j=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,M=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),N!==null){let X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",vt),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Dt=null,q=null;S.depth&&(q=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=S.stencil?ps:cs,Dt=S.stencil?sr:Fi);let At={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(At),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Jn(u.textureWidth,u.textureHeight,{format:Bi,type:ti,depthTexture:new us(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Jn(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function vt(X){for(let et=0;et<X.removed.length;et++){let ot=X.removed[et],Dt=w.indexOf(ot);Dt>=0&&(w[Dt]=null,y[Dt].disconnect(ot))}for(let et=0;et<X.added.length;et++){let ot=X.added[et],Dt=w.indexOf(ot);if(Dt===-1){for(let At=0;At<y.length;At++)if(At>=w.length){w.push(ot),Dt=At;break}else if(w[At]===null){w[At]=ot,Dt=At;break}if(Dt===-1)break}let q=y[Dt];q&&q.connect(ot)}}function U(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,ot=X.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(ot=p.depthFar)),$.near=D.near=R.near=et,$.far=D.far=R.far=ot,(I!==$.near||j!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),I=$.near,j=$.far),$.layers.mask=X.layers.mask|6,R.layers.mask=$.layers.mask&-5,D.layers.mask=$.layers.mask&-3;let Dt=X.parent,q=$.cameras;U($,Dt);for(let At=0;At<q.length;At++)U(q[At],Dt);$.projectionMatrix.copy(R.projectionMatrix),$.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),z(X,$,Dt)};function z(X,et,ot){ot===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(X){return g[X]};let P=null;function nt(X,et){if(h=et.getViewerPose(c||o),m=et,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Dt=!1;ot.length!==$.cameras.length&&($.cameras.length=0,Dt=!0);for(let wt=0;wt<ot.length;wt++){let Ht=ot[wt],kt=null;if(d!==null)kt=d.getViewport(Ht);else{let Qt=f.getViewSubImage(u,Ht);kt=Qt.viewport,wt===0&&(t.setRenderTargetTextures(M,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(M))}let Pt=V[wt];Pt===void 0&&(Pt=new Rn,Pt.layers.enable(wt),Pt.viewport=new Xe,V[wt]=Pt),Pt.matrix.fromArray(Ht.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ht.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(kt.x,kt.y,kt.width,kt.height),wt===0&&($.matrix.copy(Pt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Dt===!0&&$.cameras.push(Pt)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let wt=f.getDepthInformation(ot[0]);wt&&wt.isValid&&wt.texture&&p.init(wt,s.renderState)}if(q&&q.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let wt=0;wt<ot.length;wt++){let Ht=ot[wt].camera;if(Ht){let kt=g[Ht];kt||(kt=new $o,g[Ht]=kt);let Pt=f.getCameraImage(Ht);kt.sourceTexture=Pt}}}}for(let ot=0;ot<y.length;ot++){let Dt=w[ot],q=y[ot];Dt!==null&&q!==void 0&&q.update(Dt,et,c||o)}P&&P(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let gt=new Vp;gt.setAnimationLoop(nt),this.setAnimationLoop=function(X){P=X},this.dispose=function(){}}},B1=new we,jp=new Ae;jp.set(-1,0,0,0,1,0,0,0,1);function z1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ou(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,S,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,M=S.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k1(i,t,e,n){let s={},r={};function o(S,b){let M=b.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,b){let M=s[S.id];M===void 0&&(m(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let y=b.program;n.updateUBOMapping(S,y);let w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let b=i.createBuffer(),M=S.__size,y=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],M=S.uniforms,y=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,x=M.length;w<x;w++){let A=M[w];if(Array.isArray(A))for(let N=0,R=A.length;N<R;N++)h(A[N],w,N,y);else h(A,w,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,b,M,y){if(u(S,b,M,y)===!0){let w=S.__offset,x=S.value;if(Array.isArray(x)){let A=0;for(let N=0;N<x.length;N++){let R=x[N],D=_(R,!0);f(R,S.__data,A),A+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function f(S,b,M){typeof S=="number"||typeof S=="boolean"?b[M]=S:S.isMatrix3?(b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-M),M):S.toArray(b,M)}function u(S,b,M,y){let w=S.value,x=b+"_"+M;if(Array.isArray(w)){y[x]===void 0&&(y[x]=[]);let A=y[x],N=!1;for(let R=0;R<w.length;R++)d(w[R],A,R)===!0&&(N=!0);return N}return d(w,y,x)}function d(S,b,M){if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:ArrayBuffer.isView(S)?b[M]=S.slice():b[M]=S.clone(),!0;{let y=b[M];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return b[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(y.equals(S)===!1)return y.copy(S),!0}}return!1}function m(S){let b=S.uniforms,M=0,y=16;for(let x=0,A=b.length;x<A;x++){let N=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,D=N.length;R<D;R++){let V=N[R],$=Array.isArray(V.value)?V.value:[V.value],I=Array.isArray(b[x])||Array.isArray(V.value),j=M;for(let tt=0,vt=$.length;tt<vt;tt++){let U=$[tt],z=_(U,I),P=M%y,nt=P%z.boundary,gt=P+nt;M+=nt,gt!==0&&y-gt<z.storage&&(M+=y-gt),tt===0&&(j=M),M+=z.storage}let W=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new W((M-j)/Float32Array.BYTES_PER_ELEMENT),V.__offset=j}}let w=M%y;return w>0&&(M+=y-w),S.__size=M,S.__cache={},this}function _(S,b){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let b=S.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var G1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function V1(){return Zi===null&&(Zi=new js(G1,16,16,Os,Oi),Zi.name="DFG_LUT",Zi.minFilter=Bn,Zi.magFilter=Bn,Zi.wrapS=Wi,Zi.wrapT=Wi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Jc=class{constructor(t={}){let{canvas:e=lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ti}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=d,p=new Set([gc,mc,pc]),g=new Set([ti,Fi,$r,sr,uc,fc]),S=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},y=null,w=null,x=[],A=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,V=null,$=null,I=null,j=null;this._outputColorSpace=Ve;let W=0,tt=0,vt=null,U=-1,z=null,P=new Xe,nt=new Xe,gt=null,X=new Vt(0),et=0,ot=e.width,Dt=e.height,q=1,At=null,Ft=null,wt=new Xe(0,0,ot,Dt),Ht=new Xe(0,0,ot,Dt),kt=!1,Pt=new Yi,Qt=new Bl,ie=!1,Kt=!1,$t=new we,pe=new B,ee=new Xe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ge(){return vt===null?q:1}let G=n;function me(E,Z){return e.getContext(E,Z)}let Me,Nt,Bt,Mt,Ot,it,T,v,F,st,K,pt,Y,k,at,St,L,H,rt,bt,Ct,Ut,Tt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Q,!1),e.addEventListener("webglcontextcreationerror",yt,!1),G===null){let Z="webgl2";if(G=me(Z,E),G===null)throw me(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(E){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Se("WebGLRenderer: "+E.message),E}function Jt(){Me=new Q_(G),Me.init(),Ct=new U1(G,Me),Nt=new V_(G,Me,t,Ct),Bt=new D1(G,Me),Nt.reversedDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),$=G.createFramebuffer(),I=G.createFramebuffer(),j=G.createFramebuffer(),Mt=new ny(G),Ot=new _1,it=new N1(G,Me,Bt,Ot,Nt,Ct,Mt),T=new j_(R),v=new sx(G),Ut=new k_(G,v),F=new ty(G,v,Mt,Ut),st=new sy(G,F,v,Ut,Mt),H=new iy(G,Nt,it),at=new H_(Ot),K=new v1(R,T,Me,Nt,Ut,at),pt=new z1(R,Ot),Y=new M1,k=new E1(Me),L=new z_(R,T,Bt,st,m,l),St=new L1(R,st,Nt),Tt=new k1(G,Mt,Nt,Bt),rt=new G_(G,Me,Mt),bt=new ey(G,Me,Mt),Mt.programs=K.programs,R.capabilities=Nt,R.extensions=Me,R.properties=Ot,R.renderLists=Y,R.shadowMap=St,R.state=Bt,R.info=Mt}_!==ti&&(N=new oy(_,e.width,e.height,a,s,r));let Et=new ef(R,G);this.xr=Et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=Me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(ot,Dt,!1))},this.getSize=function(E){return E.set(ot,Dt)},this.setSize=function(E,Z,_t=!0){if(Et.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=E,Dt=Z,e.width=Math.floor(E*q),e.height=Math.floor(Z*q),_t===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(ot*q,Dt*q).floor()},this.setDrawingBufferSize=function(E,Z,_t){ot=E,Dt=Z,q=_t,e.width=Math.floor(E*_t),e.height=Math.floor(Z*_t),this.setViewport(0,0,E,Z)},this.setEffects=function(E){if(_===ti){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Z=0;Z<E.length;Z++)if(E[Z].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,Z,_t,ht){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,Z,_t,ht),Bt.viewport(P.copy(wt).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,Z,_t,ht){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,Z,_t,ht),Bt.scissor(nt.copy(Ht).multiplyScalar(ge()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(E){Bt.setScissorTest(kt=E)},this.setOpaqueSort=function(E){At=E},this.setTransparentSort=function(E){Ft=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,_t=!0){let ht=0;if(E){let mt=!1;if(vt!==null){let qt=vt.texture.format;mt=p.has(qt)}if(mt){let qt=vt.texture.type,ae=g.has(qt),Xt=L.getClearColor(),te=L.getClearAlpha(),oe=Xt.r,ve=Xt.g,Le=Xt.b;ae?(S[0]=oe,S[1]=ve,S[2]=Le,S[3]=te,G.clearBufferuiv(G.COLOR,0,S)):(b[0]=oe,b[1]=ve,b[2]=Le,b[3]=te,G.clearBufferiv(G.COLOR,0,b))}else ht|=G.COLOR_BUFFER_BIT}Z&&(ht|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(ht|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&G.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),V=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Q,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),L.dispose(),Y.dispose(),k.dispose(),it.dispose(),Ot.dispose(),T.dispose(),st.dispose(),F.dispose(),Ut.dispose(),Tt.dispose(),K.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",he),Et.removeEventListener("sessionend",jt),Wt.stop()};function Zt(E){E.preventDefault(),Go("WebGLRenderer: Context Lost."),D=!0}function Q(){Go("WebGLRenderer: Context Restored."),D=!1;let E=Mt.autoReset,Z=St.enabled,_t=St.autoUpdate,ht=St.needsUpdate,mt=St.type;Jt(),Mt.autoReset=E,St.enabled=Z,St.autoUpdate=_t,St.needsUpdate=ht,St.type=mt}function yt(E){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function J(E){let Z=E.target;Z.removeEventListener("dispose",J),ut(Z)}function ut(E){Rt(E),Ot.remove(E)}function Rt(E){let Z=Ot.get(E).programs;Z!==void 0&&(Z.forEach(function(_t){K.releaseProgram(_t)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,_t,ht,mt,qt){Z===null&&(Z=fe);let ae=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Xt=ze(E,Z,_t,ht,mt);Bt.setMaterial(ht,ae);let te=_t.index,oe=1;if(ht.wireframe===!0){if(te=F.getWireframeAttribute(_t),te===void 0)return;oe=2}let ve=_t.drawRange,Le=_t.attributes.position,ce=ve.start*oe,De=(ve.start+ve.count)*oe;qt!==null&&(ce=Math.max(ce,qt.start*oe),De=Math.min(De,(qt.start+qt.count)*oe)),te!==null?(ce=Math.max(ce,0),De=Math.min(De,te.count)):Le!=null&&(ce=Math.max(ce,0),De=Math.min(De,Le.count));let tn=De-ce;if(tn<0||tn===1/0)return;Ut.setup(mt,ht,Xt,_t,te);let je,Qe=rt;if(te!==null&&(je=v.get(te),Qe=bt,Qe.setIndex(je)),mt.isMesh)ht.wireframe===!0?(Bt.setLineWidth(ht.wireframeLinewidth*ge()),Qe.setMode(G.LINES)):Qe.setMode(G.TRIANGLES);else if(mt.isLine){let bn=ht.linewidth;bn===void 0&&(bn=1),Bt.setLineWidth(bn*ge()),mt.isLineSegments?Qe.setMode(G.LINES):mt.isLineLoop?Qe.setMode(G.LINE_LOOP):Qe.setMode(G.LINE_STRIP)}else mt.isPoints?Qe.setMode(G.POINTS):mt.isSprite&&Qe.setMode(G.TRIANGLES);if(mt.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Qe.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let bn=mt._multiDrawStarts,le=mt._multiDrawCounts,En=mt._multiDrawCount,He=te?v.get(te).bytesPerElement:1,Ji=Ot.get(ht).currentProgram.getUniforms();for(let Nn=0;Nn<En;Nn++)Ji.setValue(G,"_gl_DrawID",Nn),Qe.render(bn[Nn]/He,le[Nn])}else if(mt.isInstancedMesh)Qe.renderInstances(ce,tn,mt.count);else if(_t.isInstancedBufferGeometry){let bn=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,le=Math.min(_t.instanceCount,bn);Qe.renderInstances(ce,tn,le)}else Qe.render(ce,tn)};function It(E,Z,_t,ht){V!==null&&E.isNodeMaterial&&V.setObject(ht,E),ie===!0&&at.setState(E,_t,!1),E.transparent===!0&&E.side===Ge&&E.forceSinglePass===!1?(E.side=Vn,E.needsUpdate=!0,Je(E,Z,ht),E.side=Gn,E.needsUpdate=!0,Je(E,Z,ht),E.side=Ge):Je(E,Z,ht)}this.compile=function(E,Z,_t=null){_t===null&&(_t=E),V!==null&&V.renderStart(E,Z,_t),w=k.get(_t),w.init(Z),A.push(w),_t.traverseVisible(function(mt){mt.isLight&&mt.layers.test(Z.layers)&&(w.pushLight(mt),mt.castShadow&&w.pushShadow(mt))}),E!==_t&&E.traverseVisible(function(mt){mt.isLight&&mt.layers.test(Z.layers)&&(w.pushLight(mt),mt.castShadow&&w.pushShadow(mt))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Kt=this.localClippingEnabled,ie=at.init(this.clippingPlanes,Kt),ie===!0&&at.setGlobalState(this.clippingPlanes,Z),V!==null&&St.render(w.state.shadowsArray,_t,Z);let ht=new Set;return E.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let qt=mt.material;if(qt)if(Array.isArray(qt))for(let ae=0;ae<qt.length;ae++){let Xt=qt[ae];It(Xt,_t,Z,mt),ht.add(Xt)}else It(qt,_t,Z,mt),ht.add(qt)}),w=A.pop(),V!==null&&V.renderEnd(),ht},this.compileAsync=function(E,Z,_t=null){let ht=this.compile(E,Z,_t);return new Promise(mt=>{function qt(){if(ht.forEach(function(ae){let te=Ot.get(ae).currentProgram;(te===void 0||te.isReady())&&ht.delete(ae)}),ht.size===0){mt(E);return}setTimeout(qt,10)}Me.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let xt=null;function Gt(E){xt&&xt(E)}function he(){Wt.stop()}function jt(){Wt.start()}let Wt=new Vp;Wt.setAnimationLoop(Gt),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(E){xt=E,Et.setAnimationLoop(E),E===null?Wt.stop():Wt.start()},Et.addEventListener("sessionstart",he),Et.addEventListener("sessionend",jt),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;V!==null&&V.renderStart(E,Z);let _t=Et.enabled===!0&&Et.isPresenting===!0,ht=N!==null&&(vt===null||_t)&&N.begin(R,vt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Z),Z=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,Z,vt),w=k.get(E,A.length),w.init(Z),w.state.textureUnits=it.getTextureUnits(),A.push(w),$t.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Qt.setFromArrayCamera(Z):Pt.setFromProjectionMatrix($t,mi,Z.reversedDepth),Kt=this.localClippingEnabled,ie=at.init(this.clippingPlanes,Kt),y=Y.get(E,x.length),y.init(),x.push(y),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let ae=R.xr.getDepthSensingMesh();ae!==null&&zt(ae,Z,-1/0,R.sortObjects)}zt(E,Z,0,R.sortObjects),y.finish(),V!==null&&V.updateLights(w.state.lightsArray),R.sortObjects===!0&&y.sort(At,Ft),ye=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ye&&L.addToRenderList(y,E),this.info.autoReset===!0&&this.info.reset(),ie===!0&&at.beginShadows();let mt=w.state.shadowsArray;if(St.render(mt,E,Z),ie===!0&&at.endShadows(),(ht&&N.hasRenderPass())===!1){let ae=y.opaque,Xt=y.transmissive;if(w.setupLights(),Z.isArrayCamera){let te=Z.cameras;if(Xt.length>0)for(let oe=0,ve=te.length;oe<ve;oe++){let Le=te[oe];be(ae,Xt,E,Le)}ye&&L.render(E);for(let oe=0,ve=te.length;oe<ve;oe++){let Le=te[oe];de(y,E,Le,Le.viewport)}}else Xt.length>0&&be(ae,Xt,E,Z),ye&&L.render(E),de(y,E,Z)}vt!==null&&tt===0&&(it.updateMultisampleRenderTarget(vt),it.updateRenderTargetMipmap(vt)),ht&&N.end(R),E.isScene===!0&&E.onAfterRender(R,E,Z),Ut.resetDefaultState(),U=-1,z=null,A.pop(),A.length>0?(w=A[A.length-1],it.setTextureUnits(w.state.textureUnits),ie===!0&&at.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,V!==null&&V.renderEnd()};function zt(E,Z,_t,ht){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)_t=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let ae=Z.isArrayCamera?Qt:Pt;if(!E.frustumCulled||E.intersectsFrustum(ae)){ht&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4($t);let Xt=st.update(E),te=E.material;te.visible&&y.push(E,Xt,te,_t,ee.z,null,Z)}}else if(E.isMesh||E.isLine||E.isPoints){let ae=Z.isArrayCamera?Qt:Pt;if(!E.frustumCulled||E.intersectsFrustum(ae)){let Xt=st.update(E),te=E.material;if(ht&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),ee.copy(Xt.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4($t)),Array.isArray(te)){let oe=Xt.groups;for(let ve=0,Le=oe.length;ve<Le;ve++){let ce=oe[ve],De=te[ce.materialIndex];De&&De.visible&&y.push(E,Xt,De,_t,ee.z,ce,Z)}}else te.visible&&y.push(E,Xt,te,_t,ee.z,null,Z)}}}let qt=E.children;for(let ae=0,Xt=qt.length;ae<Xt;ae++)zt(qt[ae],Z,_t,ht)}function de(E,Z,_t,ht){let{opaque:mt,transmissive:qt,transparent:ae}=E;w.setupLightsView(_t),ie===!0&&at.setGlobalState(R.clippingPlanes,_t),ht&&Bt.viewport(P.copy(ht)),mt.length>0&&xe(mt,Z,_t),qt.length>0&&xe(qt,Z,_t),ae.length>0&&xe(ae,Z,_t),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function be(E,Z,_t,ht){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ht.id]===void 0){let ce=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ht.id]=new Jn(1,1,{generateMipmaps:!0,type:ce?Oi:ti,minFilter:ds,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let qt=w.state.transmissionRenderTarget[ht.id],ae=ht.viewport||P;qt.setSize(ae.z*R.transmissionResolutionScale,ae.w*R.transmissionResolutionScale);let Xt=R.getRenderTarget(),te=R.getActiveCubeFace(),oe=R.getActiveMipmapLevel();R.setRenderTarget(qt),R.getClearColor(X),et=R.getClearAlpha(),et<1&&R.setClearColor(16777215,.5),R.clear(),ye&&L.render(_t);let ve=R.toneMapping;R.toneMapping=qi;let Le=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),w.setupLightsView(ht),ie===!0&&at.setGlobalState(R.clippingPlanes,ht),xe(E,_t,ht),it.updateMultisampleRenderTarget(qt),it.updateRenderTargetMipmap(qt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let De=0,tn=Z.length;De<tn;De++){let je=Z[De],{object:Qe,geometry:bn,material:le,group:En}=je;if(le.side===Ge&&Qe.layers.test(ht.layers)){let He=le.side;le.side=Vn,le.needsUpdate=!0,Ie(Qe,_t,ht,bn,le,En),le.side=He,le.needsUpdate=!0,ce=!0}}ce===!0&&(it.updateMultisampleRenderTarget(qt),it.updateRenderTargetMipmap(qt))}R.setRenderTarget(Xt,te,oe),R.setClearColor(X,et),Le!==void 0&&(ht.viewport=Le),R.toneMapping=ve}function xe(E,Z,_t){let ht=Z.isScene===!0?Z.overrideMaterial:null;for(let mt=0,qt=E.length;mt<qt;mt++){let ae=E[mt],{object:Xt,geometry:te,group:oe}=ae,ve=ae.material;ve.allowOverride===!0&&ht!==null&&(ve=ht),Xt.layers.test(_t.layers)&&Ie(Xt,Z,_t,te,ve,oe)}}function Ie(E,Z,_t,ht,mt,qt){V!==null&&mt.isNodeMaterial&&V.setObject(E,mt),E.onBeforeRender(R,Z,_t,ht,mt,qt),E.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),mt.onBeforeRender(R,Z,_t,ht,E,qt),mt.transparent===!0&&mt.side===Ge&&mt.forceSinglePass===!1?(mt.side=Vn,mt.needsUpdate=!0,R.renderBufferDirect(_t,Z,ht,mt,E,qt),mt.side=Gn,mt.needsUpdate=!0,R.renderBufferDirect(_t,Z,ht,mt,E,qt),mt.side=Ge):R.renderBufferDirect(_t,Z,ht,mt,E,qt),E.onAfterRender(R,Z,_t,ht,mt,qt)}function zn(E){let Z=0;for(let _t of E)_t.texture!==null&&Z++;return Z}function Je(E,Z,_t){Z.isScene!==!0&&(Z=fe);let ht=Ot.get(E),mt=w.state.lights,qt=w.state.shadowsArray,ae=mt.state.version,Xt=K.getParameters(E,mt.state,qt,Z,_t,w.state.lightProbeGridArray),te=K.getProgramCacheKey(Xt),oe=ht.programs;ht.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,ht.fog=Z.fog;let ve=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ht.envMap=T.get(E.envMap||ht.environment,ve),ht.envMapRotation=ht.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,oe===void 0&&(E.addEventListener("dispose",J),oe=new Map,ht.programs=oe,ht.programVariants=new Map);let Le=oe.get(te);if(Le!==void 0){if(ht.currentProgram===Le&&ht.lightsStateVersion===ae)return $i(E,Xt),Le}else Xt.uniforms=K.getUniforms(E),V!==null&&E.isNodeMaterial&&V.build(E,_t,Xt),E.onBeforeCompile(Xt,R),Le=K.acquireProgram(Xt,te),oe.set(te,Le),ht.uniforms=Xt.uniforms;let ce=ht.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ce.clippingPlanes=at.uniform),$i(E,Xt),ht.needsLights=ar(E),ht.lightsStateVersion=ae,ht.needsLights&&(ce.ambientLightColor.value=mt.state.ambient,ce.lightProbe.value=mt.state.probe,ce.sunLights.value=mt.state.sun,ce.sunLightShadows.value=mt.state.sunShadow,ce.directionalLights.value=mt.state.directional,ce.directionalLightShadows.value=mt.state.directionalShadow,ce.spotLights.value=mt.state.spot,ce.spotLightShadows.value=mt.state.spotShadow,ce.rectAreaLights.value=mt.state.rectArea,ce.ltc_1.value=mt.state.rectAreaLTC1,ce.ltc_2.value=mt.state.rectAreaLTC2,ce.pointLights.value=mt.state.point,ce.pointLightShadows.value=mt.state.pointShadow,ce.hemisphereLights.value=mt.state.hemi,ce.sunShadowMatrix.value=mt.state.sunShadowMatrix,ce.sunShadowCascade.value=mt.state.sunShadowCascade,ce.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,ce.spotLightMatrix.value=mt.state.spotLightMatrix,ce.spotLightMap.value=mt.state.spotLightMap,ce.pointShadowMatrix.value=mt.state.pointShadowMatrix),ht.numLightProbeGrids=zn(w.state.lightProbeGridArray),ht.currentProgram=Le,ht.uniformsList=null,Le}function An(E,Z,_t,ht,mt){let qt=Ot.get(E),ae=qt.currentProgram.id+","+ht+","+mt,Xt=qt.programVariants.get(ae);return Xt===void 0?(Xt=Je(E,Z,_t),qt.programVariants.set(ae,Xt)):(qt.currentProgram=Xt,qt.uniformsList=null,qt.outputColorSpace=ht,qt.toneMapping=mt),Xt}function jn(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=jr.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function $i(E,Z){let _t=Ot.get(E);_t.outputColorSpace=Z.outputColorSpace,_t.batching=Z.batching,_t.batchingColor=Z.batchingColor,_t.instancing=Z.instancing,_t.instancingColor=Z.instancingColor,_t.instancingMorph=Z.instancingMorph,_t.skinning=Z.skinning,_t.morphTargets=Z.morphTargets,_t.morphNormals=Z.morphNormals,_t.morphColors=Z.morphColors,_t.morphTargetsCount=Z.morphTargetsCount,_t.numClippingPlanes=Z.numClippingPlanes,_t.numIntersection=Z.numClipIntersection,_t.vertexAlphas=Z.vertexAlphas,_t.vertexTangents=Z.vertexTangents,_t.toneMapping=Z.toneMapping}function ze(E,Z,_t,ht,mt){Z.isScene!==!0&&(Z=fe),it.resetTextureUnits();let qt=Z.fog,ae=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?Z.environment:null,Xt=vt===null?R.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Oe.workingColorSpace,te=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,oe=T.get(ht.envMap||ae,te),ve=ht.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Le=!!_t.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ce=!!_t.morphAttributes.position,De=!!_t.morphAttributes.normal,tn=!!_t.morphAttributes.color,je=qi;ht.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(je=R.toneMapping);let Qe=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,bn=Qe!==void 0?Qe.length:0,le=Ot.get(ht),En=w.state.lights;if(ie===!0&&(Kt===!0||E!==z)){let en=E===z&&ht.id===U;at.setState(ht,E,en)}let He=!1,Ji=!1;ht.version===le.__version?le.needsLights&&le.lightsStateVersion!==En.state.version||mt.isBatchedMesh&&le.batching===!1||!mt.isBatchedMesh&&le.batching===!0||mt.isBatchedMesh&&le.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&le.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&le.instancing===!1||!mt.isInstancedMesh&&le.instancing===!0||mt.isSkinnedMesh&&le.skinning===!1||!mt.isSkinnedMesh&&le.skinning===!0||mt.isInstancedMesh&&le.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&le.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&le.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&le.instancingMorph===!1&&mt.morphTexture!==null||le.envMap!==oe||ht.fog===!0&&le.fog!==qt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==at.numPlanes||le.numIntersection!==at.numIntersection)||le.vertexAlphas!==ve||le.vertexTangents!==Le||le.morphTargets!==ce||le.morphNormals!==De||le.morphColors!==tn||le.morphTargetsCount!==bn||le.numLightProbeGrids!==zn(w.state.lightProbeGridArray)?He=!0:(le.outputColorSpace!==Xt||le.toneMapping!==je)&&(Ji=!0):(He=!0,le.__version=ht.version);let Nn=le.currentProgram;(He===!0||Ji===!0)&&(Nn=Ji===!0?An(ht,Z,mt,Xt,je):Je(ht,Z,mt),V&&ht.isNodeMaterial&&V.onUpdateProgram(ht,Nn,le));let ki=!1,Gi=!1,bi=!1,Ne=Nn.getUniforms(),pn=le.uniforms;if(Bt.useProgram(Nn.program)&&(ki=!0,Gi=!0,bi=!0),ht.id!==U&&(U=ht.id,Gi=!0),ki||z!==E){Bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ne.setValue(G,"projectionMatrix",E.projectionMatrix),Ne.setValue(G,"viewMatrix",E.matrixWorldInverse);let un=Ne.map.cameraPosition;un!==void 0&&un.setValue(G,pe.setFromMatrixPosition(E.matrixWorld)),Nt.logarithmicDepthBuffer&&Ne.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ne.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Gi=!0,bi=!0)}if(le.needsLights&&(En.state.sunShadowMap.length>0&&Ne.setValue(G,"sunShadowMap",En.state.sunShadowMap,it),En.state.directionalShadowMap.length>0&&Ne.setValue(G,"directionalShadowMap",En.state.directionalShadowMap,it),En.state.spotShadowMap.length>0&&Ne.setValue(G,"spotShadowMap",En.state.spotShadowMap,it),En.state.pointShadowMap.length>0&&Ne.setValue(G,"pointShadowMap",En.state.pointShadowMap,it)),mt.isSkinnedMesh){Ne.setOptional(G,mt,"bindMatrix"),Ne.setOptional(G,mt,"bindMatrixInverse");let en=mt.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ne.setValue(G,"boneTexture",en.boneTexture,it))}mt.isBatchedMesh&&(Ne.setOptional(G,mt,"batchingTexture"),Ne.setValue(G,"batchingTexture",mt._matricesTexture,it),Ne.setOptional(G,mt,"batchingIdTexture"),Ne.setValue(G,"batchingIdTexture",mt._indirectTexture,it),Ne.setOptional(G,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Ne.setValue(G,"batchingColorTexture",mt._colorsTexture,it));let Sn=_t.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&H.update(mt,_t,Nn),(Gi||le.receiveShadow!==mt.receiveShadow)&&(le.receiveShadow=mt.receiveShadow,Ne.setValue(G,"receiveShadow",mt.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&Z.environment!==null&&(pn.envMapIntensity.value=Z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=V1()),Gi){if(Ne.setValue(G,"toneMappingExposure",R.toneMappingExposure),le.needsLights&&vs(pn,bi),qt&&ht.fog===!0&&pt.refreshFogUniforms(pn,qt),pt.refreshMaterialUniforms(pn,ht,q,Dt,w.state.transmissionRenderTarget[E.id]),le.needsLights&&le.numLightProbeGrids>0){let en=M,un=0;for(let ii of w.state.lightProbeGridArray)ii.texture!==null&&(en.textures[un]=ii.texture,en.min[un]=ii.boundingBox.min,en.max[un]=ii.boundingBox.max,en.resolution[un]=ii.resolution,un++);for(let ii in en)en[ii].length=un;pn.probesSH.value=en.textures,pn.probesMin.value=en.min,pn.probesMax.value=en.max,pn.probesResolution.value=en.resolution}jr.upload(G,jn(le),pn,it)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(jr.upload(G,jn(le),pn,it),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ne.setValue(G,"center",mt.center),Ne.setValue(G,"modelViewMatrix",mt.modelViewMatrix),Ne.setValue(G,"normalMatrix",mt.normalMatrix),Ne.setValue(G,"modelMatrix",mt.matrixWorld),ht.uniformsGroups!==void 0){let en=ht.uniformsGroups;for(let un=0,ii=en.length;un<ii;un++){let an=en[un];Tt.update(an,Nn),Tt.bind(an,Nn)}}return Nn}function vs(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.sunLights.needsUpdate=Z,E.sunLightShadows.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function ar(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(E,Z,_t){let ht=Ot.get(E);ht.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Ot.get(E.texture).__webglTexture=Z,Ot.get(E.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:_t,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Z){let _t=Ot.get(E);_t.__webglFramebuffer=Z,_t.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,_t=0){vt=E,W=Z,tt=_t;let ht=null,mt=!1,qt=!1;if(E){let Xt=Ot.get(E);if(Xt.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(G.FRAMEBUFFER,Xt.__webglFramebuffer),P.copy(E.viewport),nt.copy(E.scissor),gt=E.scissorTest,Bt.viewport(P),Bt.scissor(nt),Bt.setScissorTest(gt),U=-1;return}else if(Xt.__webglFramebuffer===void 0)it.setupRenderTarget(E);else if(Xt.__hasExternalTextures)it.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ve=E.depthTexture;if(Xt.__boundDepthTexture!==ve){if(ve!==null&&Ot.has(ve)&&(E.width!==ve.image.width||E.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(E)}}let te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(qt=!0);let oe=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(oe[Z])?ht=oe[Z][_t]:ht=oe[Z],mt=!0):E.samples>0&&it.useMultisampledRTT(E)===!1?ht=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(oe)?ht=oe[_t]:ht=oe,P.copy(E.viewport),nt.copy(E.scissor),gt=E.scissorTest}else P.copy(wt).multiplyScalar(q).floor(),nt.copy(Ht).multiplyScalar(q).floor(),gt=kt;if(_t!==0&&(ht=$),Bt.bindFramebuffer(G.FRAMEBUFFER,ht)&&Bt.drawBuffers(E,ht),Bt.viewport(P),Bt.scissor(nt),Bt.setScissorTest(gt),mt){let Xt=Ot.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Xt.__webglTexture,_t)}else if(qt){let Xt=Z;for(let te=0;te<E.textures.length;te++){let oe=Ot.get(E.textures[te]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+te,oe.__webglTexture,_t,Xt)}}else if(E!==null&&_t!==0){let Xt=Ot.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xt.__webglTexture,_t)}U=-1};function ao(E){let Z=Ot.get(E);return(Z.__readFormat!==E.format||Z.__readType!==E.type)&&(Z.__readFormat=E.format,Z.__readType=E.type,Z.__formatReadable=Nt.textureFormatReadable(E.format),Z.__typeReadable=Nt.textureTypeReadable(E.type)),Z}this.readRenderTargetPixels=function(E,Z,_t,ht,mt,qt,ae,Xt=0){if(!(E&&E.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ae!==void 0&&(te=te[ae],Array.isArray(te)&&(te=te[0])),te){Bt.bindFramebuffer(G.FRAMEBUFFER,te);try{let oe=E.textures[Xt],ve=oe.format,Le=oe.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Xt);let ce=ao(oe);if(ce.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-ht&&_t>=0&&_t<=E.height-mt&&G.readPixels(Z,_t,ht,mt,Ct.convert(ve),Ct.convert(Le),qt)}finally{let oe=vt!==null?Ot.get(vt).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(E,Z,_t,ht,mt,qt,ae,Xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ae!==void 0&&(te=te[ae],Array.isArray(te)&&(te=te[0])),te)if(Z>=0&&Z<=E.width-ht&&_t>=0&&_t<=E.height-mt){Bt.bindFramebuffer(G.FRAMEBUFFER,te);let oe=E.textures[Xt],ve=oe.format,Le=oe.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Xt);let ce=ao(oe);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,De),G.bufferData(G.PIXEL_PACK_BUFFER,qt.byteLength,G.STREAM_READ),G.readPixels(Z,_t,ht,mt,Ct.convert(ve),Ct.convert(Le),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let tn=vt!==null?Ot.get(vt).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,tn);let je=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await hp(G,je,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,De),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,qt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(De),G.deleteSync(je),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Z=null,_t=0){let ht=Math.pow(2,-_t),mt=Math.floor(E.image.width*ht),qt=Math.floor(E.image.height*ht),ae=Z!==null?Z.x:0,Xt=Z!==null?Z.y:0;it.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,_t,0,0,ae,Xt,mt,qt),Bt.unbindTexture()},this.copyTextureToTexture=function(E,Z,_t=null,ht=null,mt=0,qt=0){let ae,Xt,te,oe,ve,Le,ce,De,tn,je=E.isCompressedTexture?E.mipmaps[qt]:E.image;if(_t!==null)ae=_t.max.x-_t.min.x,Xt=_t.max.y-_t.min.y,te=_t.isBox3?_t.max.z-_t.min.z:1,oe=_t.min.x,ve=_t.min.y,Le=_t.isBox3?_t.min.z:0;else{let Ne=Math.pow(2,-mt);ae=Math.floor(je.width*Ne),Xt=Math.floor(je.height*Ne),E.isDataArrayTexture?te=je.depth:E.isData3DTexture?te=Math.floor(je.depth*Ne):te=1,oe=0,ve=0,Le=0}ht!==null?(ce=ht.x,De=ht.y,tn=ht.z):(ce=0,De=0,tn=0);let Qe=Ct.convert(Z.format),bn=Ct.convert(Z.type),le;Z.isData3DTexture?(it.setTexture3D(Z,0),le=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(it.setTexture2DArray(Z,0),le=G.TEXTURE_2D_ARRAY):(it.setTexture2D(Z,0),le=G.TEXTURE_2D),Bt.activeTexture(G.TEXTURE0),Bt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),Bt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Bt.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);let En=Bt.getParameter(G.UNPACK_ROW_LENGTH),He=Bt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ji=Bt.getParameter(G.UNPACK_SKIP_PIXELS),Nn=Bt.getParameter(G.UNPACK_SKIP_ROWS),ki=Bt.getParameter(G.UNPACK_SKIP_IMAGES);Bt.pixelStorei(G.UNPACK_ROW_LENGTH,je.width),Bt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,je.height),Bt.pixelStorei(G.UNPACK_SKIP_PIXELS,oe),Bt.pixelStorei(G.UNPACK_SKIP_ROWS,ve),Bt.pixelStorei(G.UNPACK_SKIP_IMAGES,Le);let Gi=E.isDataArrayTexture||E.isData3DTexture,bi=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let Ne=Ot.get(E),pn=Ot.get(Z),Sn=Ot.get(Ne.__renderTarget),en=Ot.get(pn.__renderTarget);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let un=0;un<te;un++)Gi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,mt,Le+un),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.get(Z).__webglTexture,qt,tn+un)),G.blitFramebuffer(oe,ve,oe+ae,ve+Xt,ce,De,ce+ae,De+Xt,G.DEPTH_BUFFER_BIT,G.NEAREST);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(mt!==0||E.isRenderTargetTexture||Ot.has(E)){let Ne=Ot.get(E),pn=Ot.get(Z);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,I),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,j);for(let Sn=0;Sn<te;Sn++)Gi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ne.__webglTexture,mt,Le+Sn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ne.__webglTexture,mt),bi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,qt,tn+Sn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,qt),mt!==0?G.blitFramebuffer(oe,ve,oe+ae,ve+Xt,ce,De,ce+ae,De+Xt,G.COLOR_BUFFER_BIT,G.NEAREST):bi?G.copyTexSubImage3D(le,qt,ce,De,tn+Sn,oe,ve,ae,Xt):G.copyTexSubImage2D(le,qt,ce,De,oe,ve,ae,Xt);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else bi?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(le,qt,ce,De,tn,ae,Xt,te,Qe,bn,je.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(le,qt,ce,De,tn,ae,Xt,te,Qe,je.data):G.texSubImage3D(le,qt,ce,De,tn,ae,Xt,te,Qe,bn,je):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,qt,ce,De,ae,Xt,Qe,bn,je.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,qt,ce,De,je.width,je.height,Qe,je.data):G.texSubImage2D(G.TEXTURE_2D,qt,ce,De,ae,Xt,Qe,bn,je);Bt.pixelStorei(G.UNPACK_ROW_LENGTH,En),Bt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He),Bt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ji),Bt.pixelStorei(G.UNPACK_SKIP_ROWS,Nn),Bt.pixelStorei(G.UNPACK_SKIP_IMAGES,ki),qt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&G.generateMipmap(le),Bt.unbindTexture()},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&it.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?it.setTextureCube(E,0):E.isData3DTexture?it.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?it.setTexture2DArray(E,0):it.setTexture2D(E,0),Bt.unbindTexture()},this.resetState=function(){W=0,tt=0,vt=null,Bt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Qp={type:"change"},sf={type:"start"},em={type:"end"},th=new Is,tm=new ci,H1=Math.cos(70*gn.DEG2RAD),Dn=new B,ei=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nf=1e-6,eh=class extends pa{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:Fs.ROTATE,TWO:Fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new vn,this._lastTargetPosition=new B,this._quat=new vn().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new B,this._rotateStart=new Yt,this._rotateEnd=new Yt,this._rotateDelta=new Yt,this._panStart=new Yt,this._panEnd=new Yt,this._panDelta=new Yt,this._dollyStart=new Yt,this._dollyEnd=new Yt,this._dollyDelta=new Yt,this._dollyDirection=new B,this._mouse=new Yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X1.bind(this),this._onPointerDown=W1.bind(this),this._onPointerUp=Y1.bind(this),this._onContextMenu=Q1.bind(this),this._onMouseWheel=K1.bind(this),this._onKeyDown=$1.bind(this),this._onTouchStart=J1.bind(this),this._onTouchMove=j1.bind(this),this._onMouseDown=q1.bind(this),this._onMouseMove=Z1.bind(this),this._interceptControlDown=tM.bind(this),this._interceptControlUp=eM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qp),this.update(),this.state=Ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Dn.copy(e).sub(this.target),Dn.applyQuaternion(this._quat),this._spherical.setFromVector3(Dn),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ei:n>Math.PI&&(n-=ei),s<-Math.PI?s+=ei:s>Math.PI&&(s-=ei),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Dn.setFromSpherical(this._spherical),Dn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Dn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(th.origin.copy(this.object.position),th.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(th.direction))<H1?this.object.lookAt(this.target):(tm.setFromNormalAndCoplanarPoint(this.object.up,this.target),th.intersectPlane(tm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nf||this._lastTargetPosition.distanceToSquared(this.target)>nf?(this.dispatchEvent(Qp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ei/60*this.autoRotateSpeed*t:ei/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Dn.setFromMatrixColumn(e,0),Dn.multiplyScalar(-t),this._panOffset.add(Dn)}_panUp(t,e){this.screenSpacePanning===!0?Dn.setFromMatrixColumn(e,1):(Dn.setFromMatrixColumn(e,0),Dn.crossVectors(this.object.up,Dn)),Dn.multiplyScalar(t),this._panOffset.add(Dn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Dn.copy(s).sub(this.target);let r=Dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function W1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function X1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Y1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(em),this.state=Ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case Us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case Us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(sf)}function Z1(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function K1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(sf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(em))}function $1(i){this.enabled!==!1&&this._handleKeyDown(i)}function J1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fs.ROTATE:if(this.enableRotate===!1){this.state=Ze.NONE;break}this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case Fs.PAN:if(this.enablePan===!1){this.state=Ze.NONE;break}this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case Fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(sf)}function j1(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function Q1(i){this.enabled!==!1&&i.preventDefault()}function tM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Si=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;function nm(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Vt("#02b4f5")},uC2:{value:new Vt("#f8fafc")},uC3:{value:new Vt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Vt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function im(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function sm(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function rm(i){return new Re({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function om(i,t,e){return new Re({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:qe,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Bs=U0(lm(),1),cm={flow:0,crowd:1,chart:2,lyric:3,vj:4},nM=["flow","crowd","chart","lyric","vj"],hm={cut:0,glitch:1,flash:2,wipe:3,fade:4},iM=[0,280,420,480,700],sM={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},ih=16,or='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',rM=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Ca=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function fm({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new js(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new Xe(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:ih},()=>new Xe(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=um(.6,!0,l),f=um(5,!1,l),u=lM(Q=>{c.uPopTex.value=Q}),d=cM(Q=>{c.uYouTex.value=Q}),m=!1,_=!1;function p(){m||(m=!0,c.uIcons.value=hM())}function g(Q,yt,J){let ut=J.w/J.h,Rt=ut<1?h:f,It=new Re({uniforms:{...e,...c,uLyTex:Rt.u.tex,uLyG:Rt.u.g,uLyN:Rt.u.n,uLyS:Rt.u.s,uLyT:Rt.u.t,uFrame:{value:new Xe(0,0,1,1)},uGAsp:{value:ut},uAsp:{value:ut},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:yt==="side"||yt==="wall"?1:0},uDots:{value:yt==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:fM,fragmentShader:dM});Q.material=It,Q.layers.set(2);let xt={mesh:Q,mat:It,role:yt,typo:Rt,side:J.side||(J.x>.5?"R":"L"),w:J.w,h:J.h,x:J.x,y:J.y,group:J.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(xt),It}function S(){let Q=new Map;for(let J of a)J.group&&(Q.has(J.group)||Q.set(J.group,[]),Q.get(J.group).push(J));for(let J of Q.values()){let ut=Math.min(...J.map(Gt=>Gt.x-Gt.w/2)),Rt=Math.max(...J.map(Gt=>Gt.x+Gt.w/2)),It=Math.min(...J.map(Gt=>Gt.y-Gt.h/2)),xt=Math.max(...J.map(Gt=>Gt.y+Gt.h/2));for(let Gt of J)Gt.mat.uniforms.uFrame.value.set((Gt.x-Gt.w/2-ut)/(Rt-ut),(Gt.y-Gt.h/2-It)/(xt-It),Gt.w/(Rt-ut),Gt.h/(xt-It)),Gt.mat.uniforms.uGAsp.value=(Rt-ut)/(xt-It)}for(let J of a)J.mat.uniforms.uMirror.value=!J.group&&J.x>.5?1:0,J.delay=J.role==="side"?0:Math.min(260,Math.abs(J.x)*5);let yt=a.find(J=>J.role==="side");c.uCrowdAsp.value=et.aspect=yt?yt.w/yt.h:.6,et.updateProjectionMatrix()}let b=null,M=[],y=null,w={},x="",A="";function N(Q){if(!Q||!Q.lines){b=null,M=[],y=null,st=null;return}y={lines:Q.lines,beat:Q.beat||null,climax:Q.climax!=null?+Q.climax:null,ballad:!!Q.ballad},b=Bs.default.plan(y,{dur:Q.dur}),M=Bs.default.notes(y,b.dur);let yt=y.beat?60/y.beat[0]:0;c.uSpan.value=yt?Math.min(3.2,Math.max(1.6,4*yt)):2.5,st=null}function R(Q){Q=Q||{},Q.cues&&(w=Q.cues),Q.youTitle!=null&&(x=Q.youTitle,_=!0),Q.you!=null&&(A=Q.you,_=!0),c.uYouAsp.value=d.asp,vt=""}let D="",V=0,$=4,I="",j=null,W=!1,tt=!1,vt="",U=!1,z="",P=-1e9;function nt(){if(!j||!W&&!tt)return;let Q=!1,yt=!1;for(let J=0;J<a.length;J++){let ut=a[J];(ut.cur.m==="lyric"||ut.trDur&&ut.from.m==="lyric")&&(ut.typo===h?Q=!0:yt=!0)}W&&Q&&(h.draw(j.text,j.sub,j.style),W=!1),tt&&yt&&(f.draw(j.text,j.sub,j.style),tt=!1)}function gt(Q){if(Q&&Q.line){let yt=(Q.idx!=null?Q.idx:"")+"|"+Q.line+"|"+(Q.sub||"");if(yt!==D){D=yt,I=Q.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let J=y&&Q.idx!=null&&y.lines[Q.idx];V=J?J.t:0,$=J?Math.max(.8,Bs.default.lineEnd(y,Q.idx,b?b.dur:1e9)-J.t):4;let ut=y&&(y.ballad||Bs.default.kindOf(J)==="listen"),Rt=n||ut?3:Math.floor(Ca((Q.idx||0)*13+5)*3);j={text:I,sub:Q.sub||"",style:Rt},W=!0,tt=!0,nt()}}U=!!(Q&&Q.pop),U&&X(Q.pop,Q.popLabel||"",1)}function X(Q,yt,J){let ut=Q+"|"+yt+"|"+J;ut!==vt&&(vt=ut,z=Q,u.draw(Q,yt),c.uPopDim.value=J,J>=1&&(P=performance.now()))}let et=new Rn(60,.6,.5,900);et.layers.set(0),et.layers.enable(3);let ot=null,Dt=0,q=0,At=0,Ft=-1e9,wt=0,Ht=0,kt=16.7,Pt="",Qt=0,ie=8,Kt=0,$t=!1,pe=!1,ee=new B,fe=new B,ye=new B,ge=new B,G=new B,me=o&&o.cage?new B(o.cage.x,o.cage.y,o.cage.z):new B(0,5,(o?o.front:-20)-8),Me=null,Nt=null;function Bt(){return Nt||(Nt=new _i(new hi({map:uM(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:qe})),Nt.layers.set(3),Nt.visible=!!Me,Nt.scale.set(2.2,2.2,1),Me&&Nt.position.copy(ge),t.add(Nt),Nt)}function Mt(Q){Me=Q||null,Q&&ge.set(Q.x,Q.y+1.25,Q.z),Nt&&(Nt.visible=!!Q,Q&&Nt.position.copy(ge))}let Ot=r.length?Array.from({length:6},(Q,yt)=>r[Math.floor(Ca(yt*97+11)*r.length)]):[];function it(Q,yt,J){let ut=o,Rt=(ut.front+ut.back)/2,It=ut.back-ut.front,xt=ut.width,Gt=jt=>rM(Math.min(1,Math.max(0,jt))),he=60;if(Q==="cageLow"){let jt=Kt>.5?1:-1,Wt=Gt(yt/Math.max(3.5,J));ee.set(me.x+jt*(3.2-Wt*1.4),me.y-.6+Wt*.4,me.z+6.5-Wt*1.2),fe.set(me.x,me.y+1.65,me.z),he=40-6*Wt}else if(Q==="cageOrbit"){let jt=Kt>.5?1:-1,Wt=jt*(.42+yt*.09),zt=7.4;ee.set(me.x+Math.sin(Wt)*zt,me.y+1.4+Math.sin(yt*.25)*.35,me.z+Math.cos(Wt)*zt),fe.set(me.x,me.y+1.55,me.z),he=38}else if(Q==="bandLow"){let jt=Kt>.5?1:-1,Wt=Gt(yt/Math.max(4,J));ee.set(jt*(8.5-Wt*5),ut.top+1.35,ut.front-.6),fe.set(-jt*3.5,ut.top+1.9,me.z+2.5),he=44}else if(Q==="crane"){let jt=Gt(yt/3.5);ee.set(Math.sin(yt*.12)*4,ut.top+3+(ut.truss+6-ut.top-3)*jt,ut.front-1-4*jt),fe.set(0,0,ut.front+It*(.35+.15*jt)),he=72-8*jt}else if(Q==="low"){let jt=Kt>.5?1:-1;ee.set(jt*(5+yt*.4),1.25,ut.front+1.2),fe.set(-jt*(2+yt*.6),2.4,ut.front+Math.min(28,It*.4)),he=74}else if(Q==="push"&&Ot.length){let jt=Ot[Math.floor(Kt*Ot.length)],Wt=Gt(yt/Math.max(4,J));ee.set(jt.x*.15,ut.top+2.6+Wt*.5,ut.front+.5+3*Wt),fe.set(jt.x,jt.y+1.2,jt.z),he=46-18*Wt}else{let jt=Math.sin(Kt*6.28+yt*.16);ee.set(0,ut.top+2.4,ut.front+.6),fe.set(jt*xt*.32,2.5+It*.04,Rt),he=58}if(Q==="you"&&Me){it("pan",yt,J),G.copy(fe);let jt=Gt((yt-.6)/1.1),Wt=Gt((yt-1.2)/1.8),zt=ee.distanceTo(ge);return fe.lerpVectors(G,ge,jt),he=58+(2*Math.atan(3.5/zt)*180/Math.PI-58)*Wt,T=Wt,he}return he}let T=0;function v(Q,yt,J){let ut=Math.max(0,yt-Qt);T=0;let Rt=it(Pt,n?4:ut,ie);if(n||(ee.x+=Math.sin(Q*.0011)*.05,ee.y+=Math.sin(Q*.0017)*.04+J*.04,fe.x+=Math.sin(Q*7e-4)*.15),et.position.copy(ee),et.fov=Rt,et.updateProjectionMatrix(),et.lookAt(fe),Pt==="you"&&Me&&T>.05){(_||!d.ready())&&(_=!1,d.draw(x,A)),ye.copy(ge).project(et);let It=ye.z<1&&Math.abs(ye.x)<1.2&&Math.abs(ye.y)<1.2;c.uYou.value.set((ye.x+1)/2,(ye.y+1)/2,T,It?1:0)}else c.uYou.value.w=0}let F=["cageLow","cageOrbit","bandLow"],st=null,K=null,pt=-1;function Y(Q,yt){let J=Q.role==="side"?Q.side==="R"?yt.R:yt.L:yt.looks&&yt.looks[Q.role]||{m:"flow"};return!pe&&J.m==="chart"&&(Q.role==="side"?J=Q.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:Q.role==="wall"?J={m:"vj",vj:2}:Q.role==="riser"?J={m:"vj",vj:0}:J={m:"flow"}),J}function k(Q){if(!Q)return"";if(!pe&&Q.type==="chart")return F[Math.floor(Ca(Math.round(Q.t0*10)+17)*F.length)];if(!pe&&Q.cam&&Q.cam!=="you"&&Q.cam!=="crane"){let yt=Ca(Math.round(Q.t0*10)+29);if(yt<.55)return F[Math.floor(yt/.55*F.length)]}return Q.cam||""}function at(Q,yt,J){K=Q;let ut=k(Q);ut&&(Pt!==ut||Qt!==Q.t0)&&(Pt=ut,Qt=Q.t0,ie=Q.t1-Q.t0,Kt=Ca(Math.round(Q.t0*10)+3)),ut||(Pt="");let Rt=hm[Q.tr]||0;n&&Rt&&(Rt=hm.fade);for(let It of a){let xt=Y(It,Q);if(xt.m===It.cur.m&&(xt.vj||0)===(It.cur.vj||0))continue;It.from=It.cur,It.cur=xt;let Gt=It.mat.uniforms;Gt.uModeA.value=cm[It.from.m],Gt.uVjA.value=It.from.vj||0,Gt.uModeB.value=cm[xt.m],Gt.uVjB.value=xt.vj||0,Gt.uTrType.value=Rt,It.trAt=yt,It.trDur=iM[Rt],Gt.uTr.value=It.trDur?0:1}}function St(Q){pe=!!Q,pe&&p(),st=null}function L(Q,yt,J,ut){let Rt=J&&J.t!=null?J.t:Q/1e3,It,xt;ut?b&&J?(pt=Bs.default.at(b,Rt),It=b.segs[pt],xt="b"+pt):(It=Bs.default.idle(Q/1e3),xt="i"+It.key,pt=-1):(It=Bs.default.standby(),xt="standby"),xt!==st&&(st=xt,at(It,Q,Rt));for(let zt of a){if(!zt.trDur)continue;let de=(Q-zt.trAt-zt.delay)/zt.trDur;zt.mat.uniforms.uTr.value=Math.min(1,Math.max(0,de)),de>=1&&(zt.trDur=0)}$t=a.some(zt=>zt.cur.m==="crowd"||zt.trDur&&zt.from.m==="crowd"),$t?(Bt(),v(Q,b&&J?Rt:Q/1e3,J&&J.hit||0)):c.uYou.value.w=0;let Gt=y&&y.beat;c.uBeatX.value=Gt?(Rt-Gt[1])/(60/Gt[0]):-1,c.uBeatP.value=Gt?60/Gt[0]:.5;let he=0,jt=null;if(M.length&&b&&J){let zt=0,de=M.length;for(;zt<de;){let be=zt+de>>1;M[be].t+M[be].len<Rt-.35?zt=be+1:de=be}for(let be=zt;be<M.length&&he<ih;be++){let xe=M[be];if(xe.t>Rt+c.uSpan.value*1.05)break;c.uNotes.value[he++].set(xe.t-Rt,sM[xe.kind]||0,xe.len,xe.first?1:0),!jt&&xe.t>Rt&&(jt=xe)}}c.uNoteN.value=he,!U&&jt&&w[jt.kind]&&X(jt.kind==="call"&&jt.label?jt.label:w[jt.kind],"NEXT",.55);let Wt=U?1:jt?.85:0;c.uPop.value+=(Wt-c.uPop.value)*Math.min(1,yt*(Wt>c.uPop.value?12:5)),!n&&U&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(Q-P)/300))),nt(),h.u.t.value.x=f.u.t.value.x=b&&J?Rt-V:99,h.u.t.value.y=f.u.t.value.y=$}let H=new Yi,rt=new we,bt=new B,Ct=s?[160,240,360]:[160,240,360,480,640];function Ut(Q,yt,J,ut){if(kt+=((J||16.7)-kt)*.08,!$t)return;rt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),H.setFromProjectionMatrix(rt);let Rt=0;for(let Gt of a){if(Gt.cur.m!=="crowd"&&!(Gt.trDur&&Gt.from.m==="crowd"))continue;Gt.mesh.getWorldPosition(bt),Gt.mesh.geometry.boundingSphere||Gt.mesh.geometry.computeBoundingSphere();let he=Gt.mesh.geometry.boundingSphere.radius*Math.max(Gt.mesh.scale.x,Gt.mesh.scale.y);if(!H.intersectsSphere({center:bt,radius:he}))continue;let jt=Math.max(1,Q.position.distanceTo(bt));Rt=Math.max(Rt,Gt.h/(2*jt*Math.tan(Q.fov*Math.PI/360))*yt)}if(Rt<24)return;let It=Ct.find(Gt=>Gt>=Rt*1.1)||Ct[Ct.length-1];if(It!==q&&(q=It,At=ut),!ot||It!==Dt&&ut-At>1e3){Dt=It;let Gt=Math.round(Dt*c.uCrowdAsp.value);ot?ot.setSize(Gt,Dt):(ot=new Jn(Gt,Dt,{minFilter:Bn,magFilter:Bn,depthBuffer:!0}),c.uCrowd.value=ot.texture)}if(Ht=kt<18?s?20:30:kt<24?s?15:24:kt<33?12:8,Rt<140&&(Ht=Math.min(Ht,15)),ut-Ft<1e3/Ht-2)return;Ft=ut;let xt=i.getRenderTarget();i.setRenderTarget(ot),i.render(t,et),i.setRenderTarget(xt),wt++}function Tt(Q){c.uLvl.value=Q}let Jt=()=>c.uLvl.value;function Et(){let Q=J=>a.filter(ut=>ut.role===J),yt={};for(let J of a)J.role!=="side"&&!(J.role in yt)&&(yt[J.role]=J.cur.m+(J.cur.m==="vj"?J.cur.vj:""));return{seg:pt,type:K?K.type:"",cam:Pt,chartMode:pe,side:Q("side").map(J=>J.cur.m+(J.cur.m==="vj"?J.cur.vj:"")),roles:yt,count:a.length,tr:a.map(J=>+J.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:wt,hz:Ht,res:ot?[ot.width,ot.height]:null},notes:c.uNoteN.value,pop:z,popLvl:+c.uPop.value.toFixed(2),lyric:I,segs:b?b.segs.length:0,board:b?b.segs.map(J=>[+J.t0.toFixed(2),J.type,J.cam]):null}}function Zt(){ot&&(ot.dispose(),ot=null),h.dispose(),f.dispose(),u.dispose(),d.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),Nt&&(Nt.material.map&&Nt.material.map.dispose(),Nt.material.dispose(),t.remove(Nt),Nt=null);for(let Q of a)Q.mat.dispose()}return{add:g,finalize:S,setSong:N,setInfo:R,setLine:gt,setSeat:Mt,setLevel:Tt,level:Jt,setChartMode:St,update:L,render:Ut,state:Et,dispose:Zt,MODE_NAME:nM}}function Ra(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var oM=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),aM=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function um(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new Xe(1,1,0,0)},n:{value:new Xe(0,0,0,0)},s:{value:new B(n,s,t?1:0)},t:{value:new Xe(99,4,0,0)}};function c(){a||([r,o]=Ra(n,s),a=new on(r),a.anisotropy=4,l.tex.value=a)}function h(d){let m=d.trim().split(/\s+/).filter(Boolean),_=Array.from(m.join("")),p=_.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(x=>Array.from(x).length))<=11)return m.map(x=>Array.from(x));let M=p<=7?1:p<=16?2:p<=27?3:4,y=Math.ceil(p/M),w=[];for(let x=0;x<p;x+=y)w.push(_.slice(x,x+y));return w}if(p<=12||m.length<2&&p<=16)return[_];let g=Math.ceil(p/2),S=0,b=1e9;for(let M=0;M<m.length-1;M++)S+=Array.from(m[M]).length,Math.abs(S-p/2)<b&&(b=Math.abs(S-p/2),g=S);return b>p*.25&&(g=Math.ceil(p/2)),[_.slice(0,g),_.slice(g)]}function f(d,m,_){c(),o.clearRect(0,0,n,s);let p=h(d).slice(0,4),g=p.reduce((w,x)=>w+x.length,0),S=Math.max(1,...p.map(w=>w.length)),b,M,y;if(t?(b=Math.min(s*.8/S,n*.9/(p.length*1.16),n*.42),M=b*1.16,y=s*.06):(b=Math.min(s*.66/p.length/1.1,n*.94/S),M=b*1.1,y=Math.max(s*.04,(s*.8-p.length*M)/2+(M-b)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(b*.86)}px ${or}`,o.fillStyle="#fff",p.forEach((w,x)=>w.forEach((A,N)=>{let R,D;t?(R=n/2+(p.length-1)/2*M-x*M,D=y+(N+.5)*b):(R=(n-w.length*b)/2+(N+.5)*b,D=y+x*M+b/2),o.save(),o.translate(R,D),t&&oM.has(A)&&o.rotate(Math.PI/2),t&&aM.has(A)&&o.translate(b*.3,-b*.3),o.fillText(A,0,b*.04),o.restore()})),m){let w=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${w}px ${or}`,!(o.measureText(m).width<=n*.92||w<=14);)w-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(b,M,y,p.length),l.n.value.set(p[0]?p[0].length:0,p[1]?p[1].length:0,p[2]?p[2].length:0,p[3]?p[3].length:0),l.t.value.z=_,l.t.value.w=g,a.needsUpdate=!0}function u(){a&&(a.dispose(),a=null)}return{u:l,draw:f,dispose:u}}function lM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ra(1024,256),r=new on(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let h=150;for(;s.font=`900 ${h}px ${or}`,!(s.measureText(l).width<=1024*.94||h<=40);)h-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=h*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${or}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function cM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ra(640,200),r=new on(n),r.colorSpace=Ve,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let h=40;s.beginPath(),s.moveTo(h,8),s.arcTo(632,8,632,192,h),s.arcTo(632,192,8,192,h),s.arcTo(8,192,8,8,h),s.arcTo(8,8,632,8,h),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${or}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${or}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function hM(){let[t,e]=Ra(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${or}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new on(t);return s.colorSpace=Ve,s}function uM(){let[i,t]=Ra(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new on(i);return n.colorSpace=Ve,n}var fM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,dM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${ih}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${ih}; i++) {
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
  }`;var pM=()=>{};function dm(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Ee(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=u;s.setAttribute("aSeed",new Ye(r,1));let o=new Re({uniforms:{...i},transparent:!0,depthWrite:!1,blending:qe,side:Ge,vertexShader:`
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
      }`}),a=new _n(s,o,Math.max(1,n));a.count=n;let l=new we,c=new B,h=new vn,f=new B;for(let u=0;u<n;u++){let d=e[u];l.compose(c.set(d.x,d.y,d.z),h,f.set(d.sx,d.sy,1)),a.setMatrixAt(u,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=pM,a}function pm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var mM={truss:24,mh:30,up:22,follow:40},gM={truss:.3,mh:.4,up:.24,follow:.32},xM={truss:[.1,2.2],mh:[.04,.55],up:[.05,.9],follow:[.12,1.3]},vM={truss:.55,mh:.6,up:.4},_M=new Vt("#fff3df"),yM=new Vt("#eef2ff"),mm=()=>{};function gm(i,t,e,{scale:n=1}={}){let s=Object.fromEntries(Object.entries(mM).map(([P,nt])=>[P,nt*n])),r=[],o=[];for(let P of["truss","mh","up","follow"]){let nt=e[P]||0;for(let gt=0;gt<nt;gt++){let X=r.length,et=P!=="follow"?o.length:-1;et>=0&&o.push(X),r.push({position:new B,userData:{kind:P,i:gt,n:nt,side:gt%2?1:-1,ph:gt*1.7,col:gt%3,idx:X,lensIdx:et}})}}let a=r.length,l=o.length,c=new cn(1,1,1,28,1,!0);c.translate(0,-.5,0);let h=new Float32Array(a*4),f=new Float32Array(a*3),u=new Float32Array(a*2);for(let P=0;P<a;P++){let{kind:nt}=r[P].userData,[gt,X]=xM[nt];h[P*4]=gt,h[P*4+1]=X*n,h[P*4+2]=s[nt],h[P*4+3]=gM[nt],u[P*2]=s[nt],u[P*2+1]=.5}let d=new Ye(f,3),m=new Ye(u,2);c.setAttribute("aGeom",new Ye(h,4)),c.setAttribute("aCol",d),c.setAttribute("aDyn",m);let _=new Re({uniforms:{...t},transparent:!0,depthWrite:!1,blending:qe,side:Ge,vertexShader:`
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
      ${Si}
      void main() {
        float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.8);
        float a = vI * vK * f * pow(1.0 - vT, 1.3) * smoothstep(0.0, .03, vT) * mix(.45, 1.0, fogK(vD));
        gl_FragColor = vec4(vCol, a);
      }`}),p=new _n(c,_,Math.max(1,a));p.count=a,p.frustumCulled=!1,p.raycast=mm,a>0&&i.add(p);let g=new Ee(1,1),S=new Float32Array(Math.max(1,l)*3),b=new Float32Array(Math.max(1,l)),M=new Ye(S,3),y=new Ye(b,1);g.setAttribute("aCol",M),g.setAttribute("aI",y);let w=new Re({transparent:!0,depthWrite:!1,blending:qe,vertexShader:`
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
      }`}),x=new _n(g,w,Math.max(1,l));x.count=l,x.renderOrder=3,x.frustumCulled=!1,x.raycast=mm,l>0&&i.add(x);let A=new B,N=new B,R=new we,D=new vn,V=new B(1,1,1),$=new Vt;function I(){let P=Math.sqrt(n);for(let nt=0;nt<l;nt++){let gt=r[o[nt]],{kind:X}=gt.userData,et=vM[X]*P;A.copy(gt.position).add(N.set(0,X==="truss"?-.3:0,.3)),R.compose(A,D,N.set(et,et,et)),x.setMatrixAt(nt,R)}l>0&&(x.instanceMatrix.needsUpdate=!0)}function j(P){for(let nt=0;nt<a;nt++){let{kind:gt,i:X,col:et,lensIdx:ot}=r[nt].userData;gt==="follow"?$.copy(_M):gt==="mh"&&X%3!==1?$.copy(yM):$.set(P[et%P.length]),f[nt*3]=$.r,f[nt*3+1]=$.g,f[nt*3+2]=$.b,ot>=0&&(S[ot*3]=$.r,S[ot*3+1]=$.g,S[ot*3+2]=$.b)}d.needsUpdate=!0,l>0&&(M.needsUpdate=!0)}let W=new B,tt=new vn,vt=new B(0,-1,0),U=new B;function z(P,{floorY:nt,follow:gt,fk:X=0}){for(let et=0;et<a;et++){let ot=r[et],{kind:Dt,side:q,ph:At,i:Ft,n:wt,lensIdx:Ht}=ot.userData,kt=s[Dt],Pt=.5;if(Dt==="truss"){let Qt=q*(.15+.25*Math.sin(P.t*.31+At))+Math.sin(P.swing*Math.PI*.5+At)*.06,ie=.35+.35*(.5+.5*Math.sin(P.t*.23+At*1.3))+P.raise*.2;W.set(Math.sin(Qt)*Math.sin(ie),-Math.cos(ie),Math.cos(Qt)*Math.sin(ie)).normalize(),kt=Math.min(1.4,(ot.position.y-nt)/-W.y/s.truss)*s.truss,Pt=.55+P.hit*.6+P.raise*.5}else if(Dt==="mh"){let Qt=(Ft-(wt-1)/2)/((wt-1)/2),ie=Ft%2?1:-1,Kt=.5+.5*Math.sin(P.t*.45+Math.floor(Ft/2)*.7),$t=ie*(.16+.34*Kt)+Qt*.12+Math.sin(P.swing*Math.PI+Ft)*.04,pe=.08+.14*(.5+.5*Math.sin(P.t*.3+At))+P.raise*.45;W.set(Math.sin($t),Math.cos($t)*Math.cos(pe),Math.sin(pe)).normalize(),Pt=.35+P.hit*1+P.raise*.45+X*.3}else if(Dt==="up"){let ie=(Ft-(wt-1)/2)/((wt-1)/2)*(.32+.18*Math.sin(P.t*.4))+Math.sin(P.swing*Math.PI+Ft*.4)*.1,Kt=.12+P.raise*.4+.06*Math.sin(P.t*.5+At);W.set(Math.sin(ie),Math.cos(ie)*Math.cos(Kt),Math.sin(Kt)).normalize(),Pt=.45+P.hit*.9+P.raise*.4}else gt(ot,P,U),W.subVectors(U,ot.position),kt=W.length(),W.normalize(),Pt=.7+P.raise*.3;tt.setFromUnitVectors(vt,W),R.compose(ot.position,tt,V),p.setMatrixAt(et,R),u[et*2]=kt,u[et*2+1]=Pt,Ht>=0&&(b[Ht]=Pt*(.3+.7*Math.max(0,W.z)))}p.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,l>0&&(y.needsUpdate=!0)}return{beams:r,beamMesh:p,lensMesh:x,placeLenses:I,setColors:j,update:z}}var xm=()=>{},MM=`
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
  }`,SM=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit;
  ${Si}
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
  }`,bM=`
  attribute float aAlt;
  varying float vT; varying float vD; varying float vAlt;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,wM=`
  varying float vT; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2; uniform float uI;
  ${Si}
  void main() {
    vec3 col = mix(uC1, uC2, vAlt);
    float a = uI * pow(1.0 - vT, 1.15) * smoothstep(0.0, 0.02, vT) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(col, a);
  }`;function TM({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let M=0;M<t.length;M++){let y=t[M];if(y.kind!=="floor")continue;c=!0,y.z<a&&(a=y.z);let w=Math.max(-o,Math.min(o,y.z)),x=Math.hypot(y.x,y.z-w);x>l&&(l=x)}c||(l=s*.84,a=e+5);let h=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),f=Math.min(a-2.2,(e+a)/2),u=Math.max(0,-o-f),d=Math.sqrt(Math.max(1,h*h-u*u)),m=Math.asin(Math.min(.95,u/h)),_=[],p=(M,y,w,x,A,N)=>{for(let R=0;R<N;R++){let D=x+(A-x)*(R/N);_.push([M+Math.cos(D)*w,y+Math.sin(D)*w])}};for(let M=0;M<24;M++)_.push([-d+2*d*M/24,f]);m>.01&&p(0,-o,h,-m,0,10);for(let M=0;M<24;M++)_.push([h,-o+2*o*M/24]);p(0,o,h,0,Math.PI,48);for(let M=0;M<24;M++)_.push([-h,o-2*o*M/24]);m>.01&&p(0,-o,h,Math.PI,Math.PI+m,10);let g=[0];for(let M=0;M<_.length;M++){let y=_[M],w=_[(M+1)%_.length];g.push(g[M]+Math.hypot(w[0]-y[0],w[1]-y[1]))}let S=g[_.length]||1;function b(M){let y=(M%1+1)%1*S,w=0,x=_.length;for(;x-w>1;){let V=w+x>>1;g[V]<=y?w=V:x=V}let A=_[w],N=_[(w+1)%_.length],R=g[w+1]-g[w]||1,D=(y-g[w])/R;return{x:A[0]+(N[0]-A[0])*D,z:A[1]+(N[1]-A[1])*D,yaw:Math.atan2(N[0]-A[0],N[1]-A[1])}}return{rx:h,zFront:f,total:S,at:b}}function AM({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function vm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:h=[],fxCfg:f={},mobile:u=!1,reduce:d=!1,silhouetteTex:m,glowTex:_}){let p=f||{},g=new mn;i.add(g);let S=new rn,b=null,M=0;if(p.splitScreen&&s){let{sc:At,pos:Ft}=s,wt=At.w/2+.15,Ht=new Pn({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),kt=new ke({color:"#5fd4ff",transparent:!0,opacity:.8,blending:qe}),Pt=Qt=>{let ie=new mn,Kt=new se(new Fe(wt,At.h+.2,.14),Ht);ie.add(Kt);let $t=new se(new Ee(.18,At.h),kt);return $t.position.set(-Qt*(wt/2-.09),0,.09),ie.add($t),ie.position.set(Ft.x+Qt*(wt/2),Ft.y,Ft.z+.12),t.add(ie),{g:ie,side:Qt,x0:Ft.x+Qt*(wt/2),travel:wt+1.4}};b={list:[Pt(-1),Pt(1)],seamMat:kt,doorMat:Ht}}let y={uWater:{value:0}},w=null,x=!1,A=0,N=0;function R(){if(x||!p.water)return;x=!0;let At=new Re({uniforms:{...e,...y},transparent:!0,depthWrite:!1,blending:qe,side:Ge,vertexShader:MM,fragmentShader:SM}),Ft=new Ee(1,1);Ft.translate(0,.5,0);let wt=u?4:6;w=new _n(Ft,At,wt);for(let Ht=0;Ht<wt;Ht++){let kt=(Ht+.5)/wt-.5;S.position.set(kt*(n.w*.78),n.h,o-.45),S.rotation.set(0,0,0),S.scale.set(2.8,12.5,1),S.updateMatrix(),w.setMatrixAt(Ht,S.matrix)}w.instanceMatrix.needsUpdate=!0,w.visible=!1,w.frustumCulled=!1,w.raycast=xm,g.add(w)}let D={uI:{value:0}},V=null,$=[],I=!1;function j(){if(I||!p.lasers)return;I=!0;let At=u?12:20,Ft=new cn(.035,.18,140,6,1,!0);Ft.translate(0,-70,0);let wt=new Float32Array(At);for(let kt=0;kt<At;kt++){let Pt=kt/(At-1)*2-1;wt[kt]=kt%2?1:0,$.push({k:Pt,x:Pt*(n.w*.44),y:a-.2,z:r.z+1.5})}Ft.setAttribute("aAlt",new Ye(wt,1));let Ht=new Re({uniforms:{...e,...D},transparent:!0,depthWrite:!1,blending:qe,side:Ge,vertexShader:bM,fragmentShader:wM});V=new _n(Ft,Ht,At),V.visible=!1,V.frustumCulled=!1,V.raycast=xm,g.add(V)}let W=null,tt=!1,vt=!1,U=0,z=null,P=null,nt=null,gt=null,X=p.roam||"";function et(){if(!(tt||!X)){if(tt=!0,X==="balloon"){W=new mn,P=new Pn({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let At=new se(new aa(4.2,20,14),P);At.position.y=6.2,W.add(At),z=new _i(new hi({map:_,color:"#5fd4ff",transparent:!0,opacity:.5,blending:qe,depthWrite:!1})),z.scale.set(14,14,1),z.position.y=6.2,W.add(z);let Ft=new ke({color:"#cbd5e1"});for(let[kt,Pt]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let Qt=new se(new cn(.03,.03,3.2,4),Ft);Qt.position.set(kt,2.5,Pt),W.add(Qt)}let wt=new se(new Fe(2.1,1.1,2.1),new Pn({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));wt.position.y=.55,W.add(wt);let Ht=new _i(new hi({map:m,transparent:!0,depthWrite:!1}));Ht.scale.set(1.25,2.1,1),Ht.position.set(0,1.55,0),W.add(Ht),W.visible=!1,i.add(W)}else if(X==="cart"){nt=TM({venue:c,seats:h,front:o,zBack:l}),W=new mn,P=new Pn({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let At=new se(new Fe(2.2,1.4,3.4),P);At.position.y=.7,W.add(At);let Ft=new se(new Fe(2.35,.16,3.55),new ke({color:"#7dd3fc"}));Ft.position.y=1.42,W.add(Ft),z=new _i(new hi({map:_,color:"#5fd4ff",transparent:!0,opacity:.45,blending:qe,depthWrite:!1})),z.scale.set(8,8,1),z.position.y=2.4,W.add(z);let wt=new _i(new hi({map:m,transparent:!0,depthWrite:!1}));wt.scale.set(1.25,2.1,1),wt.position.set(0,2.45,0),W.add(wt),W.visible=!1,i.add(W)}}}function ot(At){if(W){if(X==="balloon"){gt=gt||AM({venue:c,front:o,zBack:l});let Ft=gt.at(At);W.position.set(Ft.x,Ft.y,Ft.z)}else if(X==="cart"&&nt){let Ft=nt.at(At);W.position.set(Ft.x,.05,Ft.z),W.rotation.y=Ft.yaw}}}function Dt(At){return X?(vt=!!At,vt&&(et(),ot(U)),vt):!1}function q(At,Ft,wt,Ht){if(b){M+=((Ft?1:0)-M)*Math.min(1,At*(d?40:1.8));let Qt=M<.5?2*M*M:1-Math.pow(-2*M+2,2)/2;b.list.forEach(ie=>{ie.g.position.x=ie.x0+ie.side*ie.travel*Qt,ie.g.visible=M<.995}),b.seamMat.color.copy(e.uC1.value),b.seamMat.opacity=(1-Qt)*(.45+.45*(1-Ht))}let kt=Ft||Ht<.98;if(p.water&&(kt||A>.02)){R(),kt&&e.uFireK.value>.1&&(N=Math.max(N,2.4)),N>0&&(N=Math.max(0,N-At));let Pt=kt&&wt?Math.max(e.uFireK.value,N>0?Math.min(1,N*.8):0,wt.raise>.65?(wt.raise-.55)*1.6:0):0;A+=(Pt-A)*Math.min(1,At*(Pt>A?7:2.6)),y.uWater.value=A,w&&(w.visible=A>.02)}if(p.lasers&&(kt||I)){kt&&j();let Pt=kt&&wt,Qt=wt&&wt.t||0,ie=wt&&wt.hit||0,Kt=wt&&wt.raise||0,$t=e.uFireK.value,pe=Pt?gn.clamp(.16+ie*.34+Kt*.36+$t*.45,0,.95):0;if(V&&(V.visible=pe>.04,D.uI.value=pe,V.visible)){S.scale.set(1,1,1);for(let ee=0;ee<$.length;ee++){let fe=$[ee],ye=d?0:Math.sin(Qt*.9+fe.k*2.2)*.28,ge=-Math.PI*.68-Math.cos(Qt*.55+Math.abs(fe.k)*1.6)*.16;S.position.set(fe.x,fe.y,fe.z),S.rotation.set(ge,fe.k*.55+ye,fe.k*.38),S.updateMatrix(),V.setMatrixAt(ee,S.matrix)}V.instanceMatrix.needsUpdate=!0}}if(X&&(vt||tt)){let Pt=vt&&kt;if(Pt&&et(),W&&(W.visible=Pt,Pt)){d||(U=(U+At/46)%1),ot(U);let Qt=e.uC1.value;P&&P.emissive.copy(Qt),z&&z.material.color.copy(Qt)}}}return{update:q,setRoam:Dt,triggerWater(){p.water&&(R(),N=2.4)},isRoam:()=>vt&&!!X,roamKind:()=>X,state:()=>({doors:b?+M.toFixed(2):null,water:p.water?+A.toFixed(2):null,lasers:V&&V.visible?$.length:0,roam:vt&&X?X:null})}}var EM=`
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
  }`,CM=`
  uniform vec3 uC1; uniform float uFireK;
  varying float vAlpha; varying float vD;
  ${Si}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.82, 0.94, 1.0), 0.55), vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    gl_FragColor = vec4(col, g * vAlpha * fogK(vD));
  }`,RM=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,PM=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer;
  ${Si}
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
  }`,IM=`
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
  }`,LM=`
  uniform vec3 uC1;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u5230\u53D7\u5149\u89D2\u6642\u9583\u767D\u5149
    vec3 silver = vec3(0.82, 0.90, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.45, 0.88, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.65, vec3(1.0, 1.0, 1.0), 0.35 + vGlint * 0.65);
    gl_FragColor = vec4(col, vAlpha * (0.65 + vGlint * 0.35));
  }`,DM=`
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
  }`,NM=`
  varying vec2 vUv; varying float vPhase; varying float vD;
  uniform vec3 uC1; uniform float uTime, uHit, uRaise, uFireK, uHouse;
  ${Si}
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
  }`;function _m({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,mobile:l=!1,reduce:c=!1,glowTex:h}){let f=l?180:380,u=l?140:280,d=!1,m=null,_=null,p=null,g=[],S=null,b=null,M=null,y=null,w=null,x=null,A=null,N=l?1:2,R=99,D=0,V=-99,$=new Vt,I=new Vt("#ffffff");function j(){d&&(m.visible=!c&&N>=1,_.setDrawRange(0,N>=2?f:Math.round(f*.55)),g[0].visible=N>=1,g[1].visible=N>=2,S.instanceCount=N>=2?u:Math.round(u*.6))}function W(){if(d)return;d=!0;let z=new mn;i.add(z);let P=a.floor.w,nt=Math.min(95,Math.abs(o-s)+18),gt=Math.max(16,r+4);_=new dn;let X=new Float32Array(f*3),et=new Float32Array(f*3),ot=1337,Dt=()=>(ot=ot*16807%2147483647)/2147483647;for(let Nt=0;Nt<f;Nt++)X[Nt*3]=(Dt()-.5)*P*1.15,X[Nt*3+1]=Dt()*gt,X[Nt*3+2]=s-6+Dt()*nt,et[Nt*3]=Dt(),et[Nt*3+1]=Dt(),et[Nt*3+2]=Dt();_.setAttribute("position",new Tn(X,3)),_.setAttribute("aSeed",new Tn(et,3)),p={uPR:{value:1},uSpan:{value:[P,gt]}};let q=new Re({uniforms:{...e,...p},transparent:!0,depthWrite:!1,blending:qe,vertexShader:EM,fragmentShader:CM});m=new Qs(_,q),m.frustumCulled=!1,m.layers.set(2),z.add(m);let At=Math.min(P*.95,n.w*1.85),Ft=Math.min(36,Math.max(20,nt*.42)),wt=new Ee(At,Ft);for(let Nt=0;Nt<2;Nt++){let Bt=new Re({uniforms:{...e,uLayer:{value:Nt}},transparent:!0,depthWrite:!1,blending:qe,side:Ge,vertexShader:RM,fragmentShader:PM}),Mt=new se(wt,Bt);Mt.rotation.x=-Math.PI/2,Mt.position.set(0,n.h+.35+Nt*1.75,s+Ft*.32-4),Mt.layers.set(2),z.add(Mt),g.push(Mt)}let Ht=new Ee(1,1);S=new yi,S.index=Ht.index,S.attributes.position=Ht.attributes.position;let kt=new Float32Array(u*3),Pt=new Float32Array(u*3),Qt=new Float32Array(u*4);for(let Nt=0;Nt<u;Nt++){let Bt=Nt%4-1.5;kt[Nt*3]=Bt*(n.w*.24)+(Dt()-.5)*1.4,kt[Nt*3+1]=n.h+.3,kt[Nt*3+2]=s-.3,Pt[Nt*3]=Bt*3.8+(Dt()-.5)*14,Pt[Nt*3+1]=14+Dt()*13,Pt[Nt*3+2]=9+Dt()*24,Qt[Nt*4]=Dt()*Math.PI*2,Qt[Nt*4+1]=3.2+Dt()*5.5,Qt[Nt*4+2]=Dt(),Qt[Nt*4+3]=Dt()*.28}S.setAttribute("aOrigin",new Ye(kt,3)),S.setAttribute("aVel",new Ye(Pt,3)),S.setAttribute("aMisc",new Ye(Qt,4)),S.instanceCount=u,b={uAge:{value:99}};let ie=new Re({uniforms:{...e,...b},transparent:!0,depthWrite:!1,side:Ge,vertexShader:IM,fragmentShader:LM});M=new se(S,ie),M.frustumCulled=!1,M.visible=!1,z.add(M);let Kt=l?6:8,$t=new Ee(2,2),pe=new yi;pe.index=$t.index,pe.attributes.position=$t.attributes.position,pe.attributes.uv=$t.attributes.uv;let ee=new Float32Array(Kt*3),fe=new Float32Array(Kt);for(let Nt=0;Nt<Kt;Nt++){let Bt=(Nt+.5)/Kt-.5;ee[Nt*3]=Bt*(n.w*.88),ee[Nt*3+1]=r-.45,ee[Nt*3+2]=s-1.2,fe[Nt]=Nt*1.15}pe.setAttribute("aPos",new Ye(ee,3)),pe.setAttribute("aPhase",new Ye(fe,1)),pe.instanceCount=Kt;let ye=new Re({uniforms:{...e,uSize:{value:Math.max(2,Math.min(3.6,n.w*.075))}},transparent:!0,depthWrite:!1,blending:qe,vertexShader:DM,fragmentShader:NM});y=new se(pe,ye),y.frustumCulled=!1,y.renderOrder=4,y.layers.set(2),z.add(y),w=new mn,w.visible=!1,w.layers.set(2);let ge=new se(new cn(.017,.015,.13,10),new Pn({color:"#151926",roughness:.55,metalness:.35}));ge.position.y=.065;let G=new se(new cn(.021,.018,.024,10),new Pn({color:"#94a3b8",roughness:.3,metalness:.8}));G.position.y=.135,x=new ke({color:"#02b4f5",toneMapped:!1});let me=new se(new cn(.019,.018,.22,12),x);me.position.y=.255,A=new ke({map:h,color:"#02b4f5",transparent:!0,opacity:.52,blending:qe,depthWrite:!1,side:Ge});let Me=new se(new Ee(.32,.44),A);Me.position.set(0,.255,-.01),w.add(ge,G,me,Me),w.traverse(Nt=>{Nt.layers.set(2),Nt.renderOrder=8}),t.add(w),t.parent||i.add(t),j()}function tt(){c||(W(),R=0,b.uAge.value=0,M.visible=!0)}function vt(){D=Math.min(1,D+.85)}function U(z,P,nt,{house:gt,mode:X,cmp:et,pr:ot}){let Dt=P&&gt<.92;if(!d){if(!Dt&&R>=11)return;W()}p.uPR.value=ot||1,D=Math.max(0,D-z*3.4),R<11?(R+=z,b.uAge.value=R,M.visible=R<10.6):M.visible=!1,y.visible=Dt&&!c,N>=1&&(g[0].visible=Dt,g[1].visible=Dt&&N>=2),m.visible=Dt&&!c&&N>=1,Dt&&nt&&(nt.fire||nt.raise>.88&&nt.hit>.72)&&(nt.t-V>15||R>10.5)&&(V=nt.t,tt());let q=Dt&&X==="seat"&&!et;if(w.visible=q,q&&nt){let At=c?0:Math.sin(nt.swing*Math.PI),Ft=nt.hit||0,wt=nt.raise||0,Ht=D*.11+wt*.04;w.position.set(.24-At*.018,-.34+Math.abs(At)*.038+Ft*.016+Ht,-.52),w.rotation.set(.18-At*.34-D*.45-wt*.14,-.14,.24-At*.18),$.copy(e.uC1.value),x.color.copy($).lerp(I,.22+Ft*.25+D*.3),A.color.copy($),A.opacity=.42+Ft*.24+wt*.16+D*.28}}return{update:U,launchConfetti:tt,pump:vt,setTier(z){N=Math.max(0,Math.min(2,z)),j()},state(){return{tier:N,confetti:d?M.visible:!1,blinders:d?y.visible:!1,penlight:d?w.visible:!1,haze:d?g.filter(z=>z.visible).length:0}}}}var rf=new Ee(1,1);function of(i,t){let e=new yi;return e.index=rf.index,e.setAttribute("position",rf.getAttribute("position")),e.setAttribute("uv",rf.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Ye(new Float32Array(t*s),s))),e}var ym=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`,Mm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,UM=`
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
`,FM=`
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
`;function Sm(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(a=>a.toFixed(3)).join(", ")})`,r=t?`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;return new Re({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit;
      ${ym}
      ${t?Mm:""}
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
      ${Si}
      ${UM}
      ${n?FM:""}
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
      }`})}function bm(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        w.y += uRaise * (.3 + aSeed.z * .25) + uClap * (.1 + open * .02) + bounce(aSeed.x);`,s=t?" varying float vFar;":"";return new Re({uniforms:i,transparent:!0,depthWrite:!1,blending:qe,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.3, .36);
      ${Si}
      ${ym}
      ${t?Mm:""}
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
      }`})}function to(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var no=[0,23.5],sh=3,af=()=>{};function OM(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let f=-c,u=l;f*(no[0]-t[r][0])+u*(no[1]-t[r][1])<0&&(f=-f,u=-u),s.push([f,u])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),h=l-c,f=t[c],u=t[Math.min(e-1,c+1)],d=s[c],m=s[Math.min(e-1,c+1)],_=d[0]+(m[0]-d[0])*h,p=d[1]+(m[1]-d[1])*h,g=Math.hypot(_,p)||1;return _/=g,p/=g,{x:f[0]+(u[0]-f[0])*h+_*o,z:f[1]+(u[1]-f[1])*h+p*o,nx:_,nz:p,yaw:Math.atan2(_,p)}}}}var rh=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function eo(i){let t=Math.max(0,Math.min(rh.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return rh[e]+(rh[e+1]-rh[e])*n}var BM=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],zM=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function wm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function Tm(i){return i<32.5?wm(BM,i):i>287.22?wm(zM,i):12.05}var kM=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function GM(i){let t=6;for(let[e,n,s]of kM)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function VM(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function HM(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var Am=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],WM=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],XM=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function YM(i){let t={};for(let[U,z]of Object.entries(i.frames||{}))t[U]=OM(z);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new rn;e.rotation.order="YXZ";let n=(U,z,P,nt,gt,X,et,ot,Dt=0)=>{e.position.set(z,P,nt),e.rotation.set(Dt,gt,0),e.scale.set(X,et,ot),e.updateMatrix(),U.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],h=[],f=[],u=[],d=[],m=[],_=[],p=[],g=[],S=[],b=(U,z,P,nt,gt)=>{let X=new Vt(gt),et=p.length/3;for(let ot of[U,z,P,nt])p.push(ot[0],ot[1],ot[2]),g.push(X.r,X.g,X.b);S.push(et,et+1,et+2,et,et+2,et+3)};function M({frame:U,u0:z,u1:P,vFrontFn:nt,vBackFn:gt,yOfV:X,ground:et,soffitThick:ot=.85,rearTopY:Dt,step:q=2,topCol:At="#5a5e66",wallCol:Ft="#4a4e57",fasciaCol:wt="#7d828c"}){let Ht=Math.max(2,Math.ceil((P-z)/q)),kt=[];for(let ie=0;ie<=Ht;ie++){let Kt=z+(P-z)*ie/Ht,$t=nt(Kt),pe=gt(Kt);if($t<=pe+.3){kt.push(null);continue}let ee=U.pose(Kt,$t),fe=U.pose(Kt,pe),ye=X($t)-.16,ge=X(pe)-.16,G=et?0:ye-ot,me=et?0:ge-ot;kt.push({u:Kt,vf:$t,vb:pe,pf:ee,pb:fe,yf:ye,yb:ge,yfBot:G,ybBot:me,ft:[ee.x,ye,ee.z],fb:[ee.x,G,ee.z],bt:[fe.x,ge,fe.z],bb:[fe.x,me,fe.z],rt:[fe.x,Math.max(ge+1.2,Dt||ge+2.4),fe.z]})}for(let ie=0;ie<kt.length-1;ie++){let Kt=kt[ie],$t=kt[ie+1];!Kt||!$t||(b(Kt.ft,$t.ft,$t.bt,Kt.bt,At),et||b(Kt.bb,$t.bb,$t.fb,Kt.fb,"#4e535d"),b(Kt.fb,$t.fb,$t.ft,Kt.ft,et?Ft:wt),b($t.bb,Kt.bb,Kt.rt,$t.rt,Ft),Math.abs($t.vb-Kt.vb)>.6&&b(Kt.bb,$t.bb,$t.rt,Kt.rt,Ft))}let Pt=kt.find(Boolean),Qt=kt.slice().reverse().find(Boolean);Pt&&(b(Pt.fb,Pt.ft,Pt.bt,Pt.bb,Ft),b(Pt.bb,Pt.bt,Pt.rt,[Pt.pb.x,Pt.ybBot,Pt.pb.z],Ft)),Qt&&b(Qt.bt,Qt.ft,Qt.fb,Qt.bb,Ft)}function y({frame:U,u0:z,u1:P,vFrontFn:nt,yOfV:gt,ledgeH:X=.62,topH:et=1.14,bars:ot=4,step:Dt=2.6,withLedge:q=!0,wallDown:At=!1}){let Ft=Math.max(1,Math.ceil((P-z)/Dt)),wt=0;for(let Ht=0;Ht<Ft;Ht++){let kt=z+(P-z)*Ht/Ft,Pt=z+(P-z)*(Ht+1)/Ft,Qt=nt(kt),ie=nt(Pt),Kt=U.pose(kt,Qt),$t=U.pose(Pt,ie),pe=gt(Qt),ee=gt(ie),fe=$t.x-Kt.x,ye=$t.z-Kt.z,ge=ee-pe,G=Math.hypot(fe,ye);if(G<.05)continue;let me=(Kt.x+$t.x)/2,Me=(Kt.z+$t.z)/2,Nt=(pe+ee)/2,Bt=-ye/G,Mt=fe/G;Bt*Kt.nx+Mt*Kt.nz<0&&(Bt=-Bt,Mt=-Mt);let Ot=Math.atan2(Bt,Mt),it=G+.06,T=Math.hypot(G,ge)+.05;if(q)if(At){let v=Nt+X;n(a,me,v/2,Me,Ot,it,v,.28),n(o,me,Nt+X+.04,Me,Ot,it,.08,.32)}else n(r,me,Nt+X/2-.06,Me,Ot,it,X+.12,.22),n(o,me,Nt+X+.03,Me,Ot,it,.06,.25);if(ot>0){let v=X+.12;for(let F=0;F<ot;F++){let st=Nt+v+F*(et-v)/Math.max(1,ot-1),K=F===ot-1?.048:.025;n(h,me,st,Me,Ot,T,K,K)}}else et>X+.05&&n(h,me,Nt+et,Me,Ot,T,.045,.045);if(wt+=G,Ht===0||Ht===Ft-1||wt>=1.8){wt=0;let v=Math.max(.14,et-X+.04);n(f,Kt.x,pe+X+v/2-.02,Kt.z,Ot,.038,v,.038)}}}let w=(U,z,P,nt,gt,X,et,ot,Dt=4.5)=>{let q=Math.max(1,Math.ceil(Math.abs(nt-P)/Dt));for(let At=0;At<q;At++){let Ft=P+(nt-P)*At/q,wt=P+(nt-P)*(At+1)/q,Ht=z.pose(Ft,gt),kt=z.pose(wt,gt),Pt=z.pose((Ft+wt)/2,gt),Qt=Math.hypot(kt.x-Ht.x,kt.z-Ht.z)+.08;n(U,Pt.x,X,Pt.z,Pt.yaw,Qt,et,ot)}},x=U=>.12+(Math.max(1,Math.min(38,38-(U-.35)/.855))-1)/37*(6.53-.12),A=U=>U>=79.8&&U<=128||U>=190.9&&U<=239.9?27.6:U>=128&&U<=140.6||U>=178.8&&U<=190.9?16.5:U>140.6&&U<178.8?28.4:eo(U);M({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:eo,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:eo,vBackFn:()=>-.35,yOfV:x,ground:!0,rearTopY:10.65,step:2});let N=U=>{let z=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(U<=0)return z[0][1];for(let P=0;P<z.length-1;P++)if(U<=z[P+1][0])return z[P][1]+(U-z[P][0])/(z[P+1][0]-z[P][0])*(z[P+1][1]-z[P][1]);return z[z.length-1][1]};for(let U of[1,-1]){let z=[[U*38,29.09],[U*54.91,4.67],[U*72.9,-13.3]],P=[0,29.7033,55.1308];for(let nt=0;nt<2;nt++){let gt=z[nt],X=z[nt+1],et=P[nt],ot=P[nt+1],Dt=10;for(let q=0;q<Dt;q++){let At=q/Dt,Ft=(q+1)/Dt,wt=(At+Ft)/2,Ht=gt[0]+(X[0]-gt[0])*At,kt=gt[1]+(X[1]-gt[1])*At,Pt=gt[0]+(X[0]-gt[0])*Ft,Qt=gt[1]+(X[1]-gt[1])*Ft,ie=et+(ot-et)*wt,Kt=N(ie),$t=Pt-Ht,pe=Qt-kt,ee=Math.hypot($t,pe)+.06,fe=-pe/ee,ye=$t/ee;fe*(no[0]-(Ht+Pt)/2)+ye*(no[1]-(kt+Qt)/2)<0&&(fe=-fe,ye=-ye);let ge=Math.atan2(fe,ye),G=(Ht+Pt)/2,me=(kt+Qt)/2;n(a,G,Kt/2,me,ge,ee,Kt,.34),n(o,G,Kt+.04,me,ge,ee,.08,.38),ie>=20&&(n(h,G,Kt+.24,me,ge,ee,.045,.045),q%2===0&&n(f,Ht,Kt+.14,kt,ge,.036,.22,.036))}}}y({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:eo,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),y({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),y({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),y({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),y({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:x,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),y({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:x,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),y({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:eo,yOfV:x,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let R=U=>11.32+(Math.max(1,Math.min(19,19-(U- -4.005)/.845))-1)/18*(18.35-11.32);M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:Tm,vBackFn:()=>-4.65,yOfV:R,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),y({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:Tm,yOfV:R,ledgeH:.62,topH:1.14,bars:4,step:2.8});let D=U=>15.62+(Math.max(12,Math.min(15,15-U/.845))-12)/3*(16.79-15.62);M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.1,vBackFn:()=>-.55,yOfV:D,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),y({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.1,yOfV:D,ledgeH:.59,topH:1.11,bars:4,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.1,vBackFn:()=>-.55,yOfV:D,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),y({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.1,yOfV:D,ledgeH:.59,topH:1.11,bars:4,step:2});let V=U=>20.64+(Math.max(1,Math.min(8,8-(U- -4.01)/.87))-1)/7*(24.14-20.64);for(let[U,z]of[[61.8,113.4],[206.1,257.6]])M({frame:t.IN,u0:U,u1:z,vFrontFn:()=>2.85,vBackFn:()=>-4.65,yOfV:V,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),y({frame:t.IN,u0:U,u1:z,vFrontFn:()=>2.85,yOfV:V,ledgeH:.62,topH:1.14,bars:4,step:2.8});let $=U=>26.84+(Math.max(1,Math.min(7,7-(U- -9.74)/.87))-1)/6*(30.32-26.84);M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.7,vBackFn:()=>-10.5,yOfV:$,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),y({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.7,yOfV:$,ledgeH:.62,topH:1.14,bars:4,step:2.8});let I=U=>33.11+(Math.max(1,Math.min(18,18-(U- -27.26)/.87))-1)/17*(42.49-33.11);M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.65,vBackFn:GM,yOfV:I,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),y({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.65,yOfV:I,ledgeH:.62,topH:1.14,bars:4,step:2.8});let j=U=>2.83+(Math.max(1,Math.min(14,14-(U-.26)/.87))-1)/13*(6.73-2.83);M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:VM,yOfV:j,ground:!0,rearTopY:9.6,step:2.5}),y({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:j,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let W=U=>9.5+(Math.max(1,Math.min(19,19-(U- -12.33)/.87))-1)/18*(18.77-9.5);M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:HM,yOfV:W,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),y({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:W,ledgeH:.5,topH:1.2,bars:4,step:3});let tt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let U of[1,-1]){let z=U*72.39,P=-19.12;n(s,z,10.325,P,0,.32,20.65,.32);let nt=U>0?Math.PI*.25:-Math.PI*.25,gt=z-U*.28,X=P-.28,et=z-U*.54,ot=P-.54;n(s,et,12.36,ot,nt,.06,16.54,.06);for(let Dt of tt)n(s,gt,Dt,X,nt,.72,.08,.06);n(u,gt,12.36,X,nt,.68,16.4,.02)}let vt=null;for(let U=0;U<Am.length;U++){let z=Am[U],P=eo(z)+.12,nt=t.IN2.pose(z,P);if(n(l,nt.x,3.02,nt.z,nt.yaw,.075,5.15,.075),U%2===0&&n(l,nt.x+nt.nx*.2,5.15,nt.z+nt.nz*.2,nt.yaw,.22,.58,.2),vt&&Math.abs(z-vt.u)<12){let gt=(nt.x+vt.x)/2,X=(nt.z+vt.z)/2,et=Math.hypot(nt.x-vt.x,nt.z-vt.z),ot=Math.atan2(nt.nx+vt.nx,nt.nz+vt.nz);n(l,gt,5.58,X,ot,et,.03,.03),n(_,gt,3.25,X,ot,et,4.6,.02)}vt={u:z,x:nt.x,z:nt.z,nx:nt.nx,nz:nt.nz}}for(let[U,z]of[[79.8,128],[190.9,239.9]])w(a,t.IN2,U,z,32,.78,1.56,.34,4),w(o,t.IN2,U,z,32,1.58,.08,.38,4),w(l,t.IN2,U,z,29.8,.32,.64,4.2,5);for(let U of[128.05,140.55,178.85,190.85])for(let P=0;P<6;P++){let nt=P/6,gt=(P+1)/6,X=32.2-(nt+gt)/2*15.6,et=1.48+(nt+gt)/2*2.15,ot=t.IN2.pose(U,X);n(a,ot.x,et/2,ot.z,ot.yaw,.3,et,15.6/6+.08)}w(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let U=16;U<=304;U+=3.6){let z=t.IN2.pose(U,6.4);n(a,z.x,10.22,z.z,z.yaw,.46,.48,10.8)}for(let U=22;U<=298;U+=9.5){let z=t.IN2.pose(U,11.2);n(l,z.x,9.92,z.z,z.yaw,.5,.45,.95)}w(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),w(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),w(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),w(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),w(h,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),w(u,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),w(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),w(d,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let U=0;U<=18;U++){let z=113.4+92.69999999999999*U/18,P=t.IN.pose(z,-7.25);n(r,P.x,24.15,P.z,P.yaw,.26,4.25,.42);let nt=t.IN.pose(z,-3.28);n(f,nt.x,22.84,nt.z,nt.yaw,.04,.28,.04)}w(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),w(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),w(u,t.OUT,38,197.5,-10,25.8,2.55,.08,6),w(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),w(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let U of WM){let z=t.OUT.pose(U,-15);n(r,z.x,21.75,z.z,z.yaw,.54,5.2,.54);let P=t.OUT.pose(U,-12);n(d,P.x,21.35,P.z,P.yaw,1.4,.14,.28)}for(let U of XM){let z=t.OUT.pose(U,-9.4);n(r,z.x,25.85,z.z,z.yaw,.42,2.85,.95)}for(let U of[1,-1]){let z=U*(50.2*Math.PI/180),P=104.5,nt=no[0]+Math.sin(z)*P,gt=no[1]-Math.cos(z)*P,X=Math.atan2(-Math.sin(z),Math.cos(z));n(r,nt,18.6,gt,X,19.5,17.5,2.2),n(o,nt-Math.sin(z)*1.18,18.35,gt+Math.cos(z)*1.18,X,20,.48,.55),n(o,nt-Math.sin(z)*1.18,23.85,gt+Math.cos(z)*1.18,X,20,.48,.55),n(l,nt,31.1,gt,X,14.2,7.5,1.4);for(let et of[-1,1]){let ot=Math.cos(z)*(et*8.4),Dt=Math.sin(z)*(et*8.4);n(r,nt+ot,31.1,gt+Dt,X,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),w(m,t.IN2,32.3,287,12.16,11.25,.96,.14,5),w(m,t.IN,62,110,2.95,20.68,.88,.14,5),w(m,t.IN,209.5,257.5,2.95,20.68,.88,.14,5),w(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),w(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),w(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),w(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:p,col:g,idx:S},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:h,posts:f,glass:u,warmGlow:d,ribbon:m,netMesh:_}}function Em(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new _n(i,t,s),o=new Vt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let h=0;h<c.length;h++)r.setMatrixAt(a,c[h]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=af,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Pa(i,t,e,n){if(!e.length)return null;let s=new _n(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=af,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function Cm({scene:i,venue:t}){let e=YM(t);if(!e)return null;let n=new dn;n.setAttribute("position",new Be(e.bowl.pos,3)),n.setAttribute("color",new Be(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new se(n,new hn({vertexColors:!0,side:Ge}));s.raycast=af,s.frustumCulled=!1,i.add(s);let r=new Fe(1,1,1),o=new Fe(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let f=0;f<a.count;f++){let u=a.getY(f)>0?1.1:.5;l[f*3]=l[f*3+1]=l[f*3+2]=u}o.setAttribute("color",new Tn(l,3));let c=new hn({vertexColors:!0}),h=[Em(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),Em(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],sh),Pa(r,new hn({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Pa(r,new ke({color:"#5e1c26"}),e.ribbon),Pa(r,new ke({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,sh),Pa(r,new ke({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Ge}),e.glass,sh),Pa(r,new ke({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Ge}),e.netMesh,sh)];for(let f of h)f&&i.add(f);return[s,...h]}var Rm=()=>{};function Ia(i,t,e,n=0){if(!e.length)return null;let s=new _n(i,t,e.length);s.raycast=Rm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function lf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new _n(i,t,s);r.raycast=Rm;let o=new Vt,a=0;for(let[l,c]of e){o.set(l);for(let h of c)r.setMatrixAt(a,h),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function qM(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var ZM=[1.15,1.55],xs=1440;function KM({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(_,p,g,S,b,M)=>M;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(_=>_.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(_=>!r.has(_.block)):e,f=h.length,u=Math.PI*2,d=_=>Math.min(xs-1,Math.floor((_+Math.PI)/u*xs)),m=o.map(([_,p,g])=>{let S=new Uint16Array(f),b=new Uint32Array(xs+1),M=new Uint32Array(f);for(let w=0;w<f;w++)b[(S[w]=d(Math.atan2(h[w].x-_,h[w].z-g)))+1]++;for(let w=0;w<xs;w++)b[w+1]+=b[w];let y=b.slice();for(let w=0;w<f;w++)M[y[S[w]]++]=w;return{x:_,y:p,z:g,start:b,order:M}});return(_,p,g,S,b,M,y)=>{let w=Math.cos(g),x=-Math.sin(g),A=Math.sin(g),N=Math.cos(g),R=y-1.2,D=S+.02,V=b+.02,$=M;for(let I of m){let j=(I.x-_)*w+(I.z-p)*x,W=(I.x-_)*A+(I.z-p)*N,tt=Math.atan2(_-I.x,p-I.z),vt=0,U=0;for(let nt of[-D,D])for(let gt of[-V,V]){let X=Math.atan2(_+w*nt+A*gt-I.x,p+x*nt+N*gt-I.z)-tt;X>Math.PI?X-=u:X<-Math.PI&&(X+=u),X<vt&&(vt=X),X>U&&(U=X)}let z=Math.floor((tt+vt+Math.PI)/u*xs),P=Math.floor((tt+U+Math.PI)/u*xs);for(let nt=z;nt<=P;nt++){let gt=(nt%xs+xs)%xs;for(let X=I.start[gt];X<I.start[gt+1];X++){let et=h[I.order[X]],ot=(et.x-_)*w+(et.z-p)*x-j,Dt=(et.x-_)*A+(et.z-p)*N-W,q=0,At=1;if(Math.abs(ot)>1e-9){let Ft=(-D-j)/ot,wt=(D-j)/ot;q=Math.max(q,Math.min(Ft,wt)),At=Math.min(At,Math.max(Ft,wt))}else if(Math.abs(j)>D)continue;if(Math.abs(Dt)>1e-9){let Ft=(-V-W)/Dt,wt=(V-W)/Dt;q=Math.max(q,Math.min(Ft,wt)),At=Math.min(At,Math.max(Ft,wt))}else if(Math.abs(W)>V)continue;if(!(q>At))for(let Ft of ZM){let wt=et.y+Ft-I.y,Ht=I.y+wt*q,kt=I.y+wt*At;if(!(Math.min(Ht,kt)>y)){for(;Math.max(Ht,kt)>=$;)if($+=.5,$>R)return null}}}}}return $}}function $M({venue:i,prod:t,seats:e,zStage:n,big:s}){let o=(it,T)=>it*65536+T,a=new Map,l=new Map,c=0,h=1/0,f=1/0,u=-1/0,d=!1,m=new Set,_=new Set;for(let it=0;it<e.length;it++){let T=e[it],v=o(Math.floor(T.x/2),Math.floor(T.z/2)),F=a.get(v);if(F||(F=[],a.set(v,F)),F.push(T),T.kind==="floor"){d=!0,T.z<f&&(f=T.z),T.z>u&&(u=T.z),m.add(Math.round(T.x*10)/10),_.add(Math.round(T.z*10)/10);continue}T.y>c&&(c=T.y),T.y<h&&(h=T.y);let st=`${T.block}|${T.yaw.toFixed(2)}`,K=l.get(st);K||(K=new Map,l.set(st,K));let pt=K.get(T.row);if(!pt){let k=T.yaw,at=Math.cos(k),St=-Math.sin(k);pt={rowNum:T.row,y:T.y,yaw:k,ax:at,az:St,nx:Math.sin(k),nz:Math.cos(k),ts:[],sx:0,sz:0,n:0},K.set(T.row,pt)}let Y=T.x*pt.ax+T.z*pt.az;pt.ts.push(Y),pt.sx+=T.x,pt.sz+=T.z,pt.n++}function p(it,T,v,F,st,K,pt){let Y=Math.cos(v),k=-Math.sin(v),at=Math.sin(v),St=Math.cos(v),L=Math.hypot(F,st)+.35,H=Math.floor((it-L)/2),rt=Math.floor((it+L)/2),bt=Math.floor((T-L)/2),Ct=Math.floor((T+L)/2);for(let Ut=H;Ut<=rt;Ut++)for(let Tt=bt;Tt<=Ct;Tt++){let Jt=a.get(o(Ut,Tt));if(Jt)for(let Et=0;Et<Jt.length;Et++){let Zt=Jt[Et];if(Zt.y+2.1<=K||Zt.y>=pt)continue;let Q=Zt.x-it,yt=Zt.z-T,J=Q*Y+yt*k,ut=Q*at+yt*St;if(Math.abs(J)<F+.23&&Math.abs(ut)<st+.22)return!1}}return!0}let g=KM({venue:i,prod:t,seats:e,zStage:n});function S(it){let T=it.px+it.ax*(it.t1-it.mid+.23),v=it.pz+it.az*(it.t1-it.mid+.23),F=T+it.ax*.6,st=v+it.az*.6,K=Math.floor((F-1.6)/2),pt=Math.floor((F+1.6)/2),Y=Math.floor((st-1.6)/2),k=Math.floor((st+1.6)/2),at=.85;for(let St=K;St<=pt;St++)for(let L=Y;L<=k;L++){let H=a.get(o(St,L));if(H)for(let rt=0;rt<H.length;rt++){let bt=H[rt];if(Math.abs(bt.y-it.y)>.8)continue;let Ct=bt.x-T,Ut=bt.z-v,Tt=Ct*it.ax+Ut*it.az,Jt=Ct*it.nx+Ut*it.nz;if(Tt>.05&&Math.abs(Jt)<.65){let Et=Tt-.23;Et<at&&(at=Et)}}}return{eX:T,eZ:v,gap:Math.max(0,at)}}let b=[];for(let it of l.values()){let T=[];for(let v of it.values()){v.ts.sort((at,St)=>at-St);let F=v.ts[0],st=v.ts[v.ts.length-1],K=v.sx/v.n,pt=v.sz/v.n,Y=K*v.ax+pt*v.az,k=(F+st)/2;T.push({rowNum:v.rowNum,y:v.y,yaw:v.yaw,ax:v.ax,az:v.az,nx:v.nx,nz:v.nz,ts:v.ts,t0:F,t1:st,tc:Y,mid:k,width:st-F,px:K+v.ax*(k-Y),pz:pt+v.az*(k-Y)})}if(T.sort((v,F)=>v.y-F.y),T.length){let v=1/0,F=-1/0;for(let st of T)st.t0<v&&(v=st.t0),st.t1>F&&(F=st.t1);b.push({rows:T,partT0:v,partT1:F,partMid:(v+F)/2,partW:F-v})}}let M=new rn;M.rotation.order="YXZ";let y=(it,T,v,F,st,K,pt,Y,k=0)=>{M.position.set(T,v,F),M.rotation.set(k,st,0),M.scale.set(K,pt,Y),M.updateMatrix(),it.push(M.matrix.clone())},w=[],x=[],A=[],N=[],R=[],D=[],V=[],$=[],I=[],j=[],W=[],tt=[],vt=[],U=[],z=[],P=[],nt=[],gt=[],X=[],et=[],ot=[],Dt=[],q=[],At=[],Ft=[],wt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Ht=wt.roof||{y0:25,k:0},kt=(it,T)=>to(i,it,T),Pt=!!Ht.open,Qt=Ht.y0?Ht.y0-3:c+14,ie=Math.min(Qt,c+13),Kt=c<8?0:c*.65,$t=0,pe=wt.canopy||{depth:28,outerY:ie,innerY:ie},ee=2.2,fe=it=>{let T=it.rows[it.rows.length-1];return!b.some(v=>{let F=v.rows[v.rows.length-1];if(F.y<=T.y||F.nx*T.nx+F.nz*T.nz<.9)return!1;let st=F.px-T.px,K=F.pz-T.pz,pt=-(st*T.nx+K*T.nz),Y=Math.abs(st*T.ax+K*T.az);return pt>1&&pt<40&&Y<it.partW/2})},ye=[],ge=i.railStyle==="bars4",G=i.id==="taipei-dome"&&!!i.frames;function me(it,T,v,F,st,K,pt){if(ge){if(pt>=8){if(K<.4||!p(it,T,v,K/2-.02,.12,pt,pt+.72))return;y(x,it,pt+.085,T,v,K,.17,.2);for(let St=0;St<4;St++){let L=pt+.25+St*.44/3;y(N,it,L,T,v,K,St===3?.048:.026,St===3?.048:.026)}let at=Math.max(2,Math.round(K/1.8)+1);for(let St=0;St<at;St++){let L=-K/2+.08+(K-.16)*St/Math.max(1,at-1);y(R,it+F*L,pt+.43,T+st*L,v,.04,.54,.04)}return}if(K<.4||!p(it,T,v,K/2-.02,.12,pt,pt+.65))return;y(w,it,pt+.225,T,v,K,.45,.24),y(N,it,pt+.58,T,v,K,.045,.045);let k=Math.max(2,Math.round(K/2.2)+1);for(let at=0;at<k;at++){let St=-K/2+.08+(K-.16)*at/Math.max(1,k-1);y(R,it+F*St,pt+.515,T+st*St,v,.036,.14,.036)}return}if(K<.4||!p(it,T,v,K/2-.02,.12,pt,pt+.55))return;y(A,it,pt+.23,T,v,K,.46,.03),y(N,it,pt+.47,T,v,K,.05,.05);let Y=Math.max(2,Math.round(K/2.2)+1);for(let k=0;k<Y;k++){let at=-K/2+.08+(K-.16)*k/Math.max(1,Y-1);y(R,it+F*at,pt+.235,T+st*at,v,.045,.47,.045)}}function Me(it,T,v,F,st,K,pt){return st<.34||!p(it,v,F.yaw,st/2,.44,T-K-.1,T+.35)?!1:(y(W,it+F.nx*.2,T-K*.55,v+F.nz*.2,F.yaw,st,.22,.44),y(W,it-F.nx*.2,T-K*.12,v-F.nz*.2,F.yaw,st,.22,.44),pt&&(y(tt,it+F.nx*.41,T-K*.44,v+F.nz*.41,F.yaw,st-.06,.03,.04),y(tt,it+F.nx*.01,T-K*.01,v+F.nz*.01,F.yaw,st-.06,.03,.04)),!0)}let Nt=(it,T,v)=>({x:it.px+it.ax*(v-it.mid),z:it.pz+it.az*(v-it.mid)}),Bt=(it,T,v,F,st,K)=>{let pt=[0];for(let Y=.5;Y<=K-1.2;Y+=.5)pt.push(Y);for(let Y of pt)if(p(it,T,v,F,st,Y+.08,K))return Y;return null};for(let it=0;it<b.length;it++){let T=b[it],{rows:v,partT0:F,partT1:st,partMid:K,partW:pt}=T,Y=v[0],k=v[v.length-1],at=pt+.42,St=(ge?Y.t0:F)-.21,H=(ge?Y.t1:st)+.21-St,rt=Math.max(1,Math.round(H/7.5)),bt=H/rt,Ct=[];for(let J=0;!G&&J<rt;J++){let ut=St+(J+.5)*bt,Rt=Nt(Y,K,ut),It=Rt.x+Y.nx*.5,xt=Rt.z+Y.nz*.5;if(Y.y<=6.5&&p(It,xt,Y.yaw,bt/2-.02,.2,.2,Y.y-.1))y(w,It,(Y.y+.45)/2,xt,Y.yaw,bt,Y.y+.45,.28),p(It,xt,Y.yaw,bt/2-.02,.18,Y.y+.1,Y.y+.55)&&y(x,It,Y.y+.29,xt,Y.yaw,bt,.32,.34),me(It,xt,Y.yaw,Y.ax,Y.az,bt,Y.y+.45),ye.push({x:It,z:xt,nx:Y.nx,nz:Y.nz,hw:bt/2}),Ct.push(null);else{let he=It-Y.nx*1.25,jt=xt-Y.nz*1.25,Wt=Y.y>6.5&&p(It,xt,Y.yaw,bt/2-.02,.14,Y.y+.45-2.2,Y.y+1)&&p(he,jt,Y.yaw,bt/2-.02,1.35,Y.y+.45-2.2,Y.y+.45)?2.2:Y.y>4&&p(It,xt,Y.yaw,bt/2-.02,.14,Y.y-1.05,Y.y+1)&&p(he,jt,Y.yaw,bt/2-.02,1.35,Y.y-1.05,Y.y+.45)?1.5:.65;p(It,xt,Y.yaw,bt/2-.02,.14,Y.y+.45-Wt,Y.y+1)&&(y(x,It,Y.y+.45-Wt/2,xt,Y.yaw,bt,Wt,.24),me(It,xt,Y.yaw,Y.ax,Y.az,bt,Y.y+.45),ye.push({x:It,z:xt,nx:Y.nx,nz:Y.nz,hw:bt/2}));let zt=null;if(Y.y>=4){let de=Rt.x+Y.nx*.14,be=Rt.z+Y.nz*.14,xe=Y.y-.35;zt=Bt(de,be,Y.yaw,bt/2-.05,.24,xe),zt!==null&&(zt=g(de,be,Y.yaw,bt/2,.22,zt,xe)),zt!==null&&xe-zt>=1.2?y(D,de,zt+(xe-zt)/2,be,Y.yaw,bt,xe-zt,.44):zt=null}Ct.push(zt)}}if(!G&&Y.y>=4)for(let J=0;J<=rt;J++){let ut=J>0?Ct[J-1]:null,Rt=J<rt?Ct[J]:null,It=ut!==null&&Rt!==null?Math.max(ut,Rt):ut!==null?ut:Rt;if(It===null)continue;let xt=St+J*bt,Gt=Nt(Y,K,xt),he=Gt.x+Y.nx*.22,jt=Gt.z+Y.nz*.22,Wt=Y.y-.35,zt=g(he,jt,Y.yaw,.26,.25,It,Wt);zt!==null&&Wt-zt>=1.2&&p(he,jt,Y.yaw,.28,.28,zt+.08,Wt)&&y(V,he,zt+(Wt-zt)/2,jt,Y.yaw,.52,Wt-zt,.5)}for(let J=0;J<v.length-1;J++){let ut=v[J],Rt=v[J+1],It=-((Rt.px-ut.px)*ut.nx+(Rt.pz-ut.pz)*ut.nz);if(It<=1.35)continue;let xt=Nt(ut,K,K),Gt=Nt(Rt,K,K),he=It-.65;if(he>.3){let zt=Math.max(1,Math.round((pt+.6)/7.5)),de=(pt+.6)/zt,be=(xt.x+Gt.x)/2,xe=(xt.z+Gt.z)/2;for(let Ie=0;Ie<zt;Ie++){let zn=-(pt+.6)/2+(Ie+.5)*de,Je=be+ut.ax*zn,An=xe+ut.az*zn;if(p(Je,An,ut.yaw,de/2-.04,he/2,ut.y-1.55,ut.y+.3)&&y(I,Je,ut.y+.02-.8,An,ut.yaw,de,1.6,he),J<=2){let jn=-((ut.px-Y.px)*ut.nx+(ut.pz-Y.pz)*ut.nz)+.8;if(jn>.7){let $i=Nt(Y,K,St+(Ie+.5)*de),ze=$i.x-Y.nx*(jn/2-.35),vs=$i.z-Y.nz*(jn/2-.35);p(ze,vs,Y.yaw,de/2-.08,jn/2,Y.y-1.55,Y.y+.4)&&y(I,ze,Y.y+.02-.8,vs,Y.yaw,de,1.6,jn)}}}}let jt=Math.max(1,Math.round((Rt.width+.42)/7.5)),Wt=(Rt.width+.42)/jt;for(let zt=0;zt<jt;zt++){let de=-(Rt.width+.42)/2+(zt+.5)*Wt,be=Rt.px+Rt.ax*de+Rt.nx*.5,xe=Rt.pz+Rt.az*de+Rt.nz*.5;p(be,xe,Rt.yaw,Wt/2-.04,.14,Rt.y-.65,Rt.y+.5)&&y(x,be,Rt.y+.05,xe,Rt.yaw,Wt,.82,.22),me(be,xe,Rt.yaw,Rt.ax,Rt.az,Wt,Rt.y+.45)}}for(let J of G?[]:[-1,1]){let ut=J<0?F-.52:st+.52,Rt=Nt(Y,K,ut),It=Y.y<=6.5?0:Math.max(0,Y.y-2.6),xt=v[Math.floor(v.length/2)],Gt=J<0?xt.t0-2.25:xt.t1+2.25,he=Nt(xt,K,Gt);if(p(he.x,he.z,Y.yaw,1.65,1.5,xt.y-1.2,xt.y+1.4)){for(let jt=0;jt<v.length;jt++){let Wt=v[jt],zt=Nt(Wt,K,ut),de=Bt(zt.x,zt.z,Wt.yaw,.17,.46,Wt.y+.2),be=de!==null?Math.max(It,de):Wt.y-1.6,xe=Wt.y+.25-be;xe>.6&&p(zt.x,zt.z,Wt.yaw,.17,.48,be+.05,Wt.y+.45)&&y($,zt.x,be+xe/2,zt.z,Wt.yaw,.34,xe,.96)}if(Rt&&Y.y>4&&p(Rt.x+Y.nx*.25,Rt.z+Y.nz*.25,Y.yaw,.17,.23,It+.1,Y.y+.45)){let jt=Y.y+.45-It;y($,Rt.x+Y.nx*.25,It+jt/2,Rt.z+Y.nz*.25,Y.yaw,.3,jt,.46)}}}let Ut=at+.6,Tt=Pt?Math.min(4.5,k.y+1.2):Math.min(6,k.y+2.4),Jt=Nt(k,K,K),Et=G?0:Math.max(1,Math.round(Ut/7.5)),Zt=Ut/Et;for(let J=0;J<Et;J++){let ut=-Ut/2+(J+.5)*Zt,Rt=Jt.x+k.ax*ut-k.nx*.85,It=Jt.z+k.az*ut-k.nz*.85;if(p(Rt,It,k.yaw,Zt/2-.04,.25,k.y+1.4-Tt,k.y+1.6)&&y(j,Rt,k.y+1.4-Tt/2,It,k.yaw,Zt,Tt,.35),!Pt&&k.y<c-2){let xt=Jt.x+k.ax*ut-k.nx*2.1,Gt=Jt.z+k.az*ut-k.nz*2.1;p(xt,Gt,k.yaw,Zt/2-.06,1.15,k.y-.8,k.y+.3)&&y(I,xt,k.y-.35,Gt,k.yaw,Zt,.8,2.4)}}let Q=[],yt=[];for(let J=0;J<v.length;J++){let ut=v[J],Rt=J>0?Math.max(.28,Math.min(.65,ut.y-v[J-1].y)):.42,It=[];for(let Wt=0;Wt<ut.ts.length-1;Wt++){let zt=ut.ts[Wt+1]-ut.ts[Wt],de=(ut.ts[Wt]+ut.ts[Wt+1])/2;if(zt>1.15&&zt<3.2){let be=Math.min(.88,zt-.54),xe=ut.px+ut.ax*(de-ut.mid),Ie=ut.pz+ut.az*(de-ut.mid);Me(xe,ut.y,Ie,ut,be,Rt,J%2===0)}else zt>=2.4&&zt<=12&&It.push({ri:J,tMid:de,gap:zt,y:ut.y,r:ut})}for(let Wt of It){let zt=null;for(let de of yt)if(Math.abs(Wt.tMid-de.tMid)<1.2&&Math.abs(Wt.gap-de.gap)<1.8){zt=de;break}if(zt)zt.rows.push(Wt),zt.tMid=(zt.tMid*(zt.rows.length-1)+Wt.tMid)/zt.rows.length;else{let de={tMid:Wt.tMid,gap:Wt.gap,rows:[Wt]};Q.push(de),It._groups=It._groups||[]}Wt._group=zt||Q[Q.length-1]}yt=It.map(Wt=>Wt._group);let{eX:xt,eZ:Gt,gap:he}=S(ut),jt=Math.min(.76,he-.08);if(jt>=.34){let Wt=xt+ut.ax*(he/2),zt=Gt+ut.az*(he/2);if(Me(Wt,ut.y,zt,ut,jt,Rt,J%2===0)&&ge&&ut.y>=26&&jt>=.5&&(J%2===0&&p(Wt,zt,ut.yaw,.05,.05,ut.y,ut.y+.92)&&y(R,Wt,ut.y+.45,zt,ut.yaw,.036,.9,.036),J>0)){let be=v[J-1],xe=Math.max(.7,Math.hypot((ut.px-be.px)*ut.nx+(ut.pz-be.pz)*ut.nz,.01)),Ie=Math.hypot(xe,Rt),zn=Math.atan2(Rt,xe),Je=Wt+ut.nx*(xe/2),An=zt+ut.nz*(xe/2);p(Je,An,ut.yaw,.05,xe/2-.05,ut.y-Rt+.78,ut.y+.95)&&y(N,Je,ut.y-Rt/2+.88,An,ut.yaw,.042,.042,Ie+.06,zn)}}}for(let J of Q){if(J.rows.length<2)continue;let ut=J.rows[0],Rt=J.rows[J.rows.length-1],It=ut.r,xt=Rt.r,Gt=It.px+It.ax*(J.tMid-It.mid),he=It.pz+It.az*(J.tMid-It.mid),jt=xt.px+xt.ax*(J.tMid-xt.mid),Wt=xt.pz+xt.az*(J.tMid-xt.mid);if(J.gap<=5.8){let zt=Math.min(J.gap-.85,2.8);if(zt>=1.2){let de=jt-xt.nx*.25,be=Wt-xt.nz*.25;p(de,be,xt.yaw,zt/2+.25,.7,xt.y-.1,xt.y+2.5)&&(y(vt,de,xt.y+1,be,xt.yaw,zt,2,1),y(x,de,xt.y+2.15,be,xt.yaw,zt+.5,.28,1.15),y(z,de+xt.nx*.62,xt.y+2.15,be+xt.nz*.62,xt.yaw,.52,.15,.06));for(let xe of[-1,1])for(let Ie of J.rows){let zn=Ie.r.px+Ie.r.ax*(J.tMid+xe*(zt/2+.15)-Ie.r.mid),Je=Ie.r.pz+Ie.r.az*(J.tMid+xe*(zt/2+.15)-Ie.r.mid);p(zn,Je,Ie.r.yaw,.08,.42,Ie.y,Ie.y+.95)&&y(R,zn,Ie.y+.42,Je,Ie.r.yaw,.04,.84,.04)}}}else{let zt=Math.min(J.gap-1,8.2),de=(Gt+jt)/2,be=(he+Wt)/2,xe=Math.max(1.8,Math.hypot(jt-Gt,Wt-he)+.5),Ie=Math.max(2.2,xt.y-It.y+2);for(;zt>=3&&g(de,be,xt.yaw,zt/2+.15,xe/2+.125,It.y,It.y+Ie+.28)!==It.y;)zt-=.5;zt>=3&&p(de,be,xt.yaw,zt/2,xe/2,It.y-.1,It.y+Ie+.4)&&(y(D,de,It.y+Ie/2,be,xt.yaw,zt,Ie,xe),y(x,de,It.y+Ie+.14,be,xt.yaw,zt+.3,.28,xe+.25),y(At,de+xt.nx*(xe/2+.02),It.y+Ie*.58,be+xt.nz*(xe/2+.02),xt.yaw,zt*.72,.22,.05))}}if(Y.y>5&&Y.width>9){let J=k.px-k.nx*1.35,ut=k.pz-k.nz*1.35;p(J,ut,k.yaw,1.5,.75,k.y-.2,k.y+2.6)&&(y(vt,J,k.y+1.05,ut,k.yaw,2.4,2.1,1.1),y(U,J,k.y+2.22,ut,k.yaw,2.9,.32,1.3),y(z,k.px-k.nx*.66,k.y+2.22,k.pz-k.nz*.66,k.yaw,.52,.14,.06))}if(Pt&&k.y>=Kt&&fe(T)){let J=Nt(k,K,K),[ut,Rt]=wt.plan&&wt.plan.center||[0,0],It=pe.openDeg||0,xt=Math.abs(Math.atan2(J.x-ut,-(J.z-Rt)))*180/Math.PI;if(It>0&&xt<It)continue;let{depth:Gt,outerY:he,innerY:jt}=pe,Wt=Math.atan2(he-jt,Gt),zt=Math.hypot(Gt,he-jt),de=(he+jt)/2,be=Gt/2-ee,xe=Gt-ee;if(at>15||$t%2===0){let zn=k.px-k.nx*ee,Je=k.pz-k.nz*ee;p(zn,Je,k.yaw,.7,.8,0,he)&&(y(P,zn,he/2,Je,k.yaw,1.15,he,1.35),y(nt,k.px+k.nx*be,de+.35,k.pz+k.nz*be,k.yaw,.55,.75,zt,Wt))}let Ie=at+2.6;y(gt,J.x+k.nx*be,de,J.z+k.nz*be,k.yaw,Ie,1,zt,Wt),y(X,J.x+k.nx*xe,jt-.35,J.z+k.nz*xe,k.yaw,Ie,.9,.45),$t++}}if(!Pt&&isFinite(h)&&h>=3&&h<=7){let it=qM(i),T=t&&t.stage,v=T&&n?n(T.setback)-.6:1e9,F=T&&n?n(T.setback+T.d)+.6:-1e9,st=T?T.w/2+.6:0,K=(pt,Y,k,at)=>{for(let St=0;St<ye.length;St++){let L=ye[St];if(L.nx*k+L.nz*at<.7)continue;let H=pt-L.x,rt=Y-L.z,bt=Math.abs(H*L.nx+rt*L.nz),Ct=Math.abs(H*-L.nz+rt*L.nx);if(bt<1.25&&Ct<L.hw+.3)return!0}return!1};for(let pt=0;pt<it.length;pt++){let Y=it[pt],k=it[(pt+1)%it.length],at=k[0]-Y[0],St=k[1]-Y[1],L=Math.hypot(at,St);if(L<.5)continue;let H=at/L,bt=-(St/L),Ct=H,Ut=(Y[0]+k[0])/2,Tt=(Y[1]+k[1])/2;bt*-Ut+Ct*-Tt<0&&(bt=-bt,Ct=-Ct);let Jt=Math.atan2(bt,Ct),Et=Math.max(1,Math.round(L/5)),Zt=L/Et;for(let Q=0;Q<Et;Q++){let yt=(Q+.5)/Et,J=Y[0]+at*yt-bt*.32,ut=Y[1]+St*yt-Ct*.32;if(Math.abs(J)<st&&ut>v&&ut<F||K(J,ut,bt,Ct)||!p(J,ut,Jt,Zt/2-.04,.24,.1,h+1))continue;let Rt=h+.45;if(y(w,J,Rt/2,ut,Jt,Zt+.25,Rt,.28),y(x,J,h+.29,ut,Jt,Zt+.25,.32,.34),me(J,ut,Jt,Math.cos(Jt),-Math.sin(Jt),Zt+.2,h+.45),Math.abs(bt)>.3&&Math.abs(Ct)>.3){let xt=J-bt*1.4,Gt=ut-Ct*1.4;p(xt,Gt,Jt,Zt/2,1.1,h-.6,h+.4)&&y(I,xt,h-.35,Gt,Jt,Zt+1.2,.8,2.4)}}}}let Mt=!1;if(s>1.2&&c>12&&d){let it=[...m].sort((Tt,Jt)=>Tt-Jt),T=[..._].sort((Tt,Jt)=>Tt-Jt),v=[],F=[];for(let Tt=1;Tt<it.length;Tt++)it[Tt]-it[Tt-1]>=1.4&&v.push((it[Tt]+it[Tt-1])/2);for(let Tt=1;Tt<T.length;Tt++)T[Tt]-T[Tt-1]>=2.2&&F.push((T[Tt]+T[Tt-1])/2);let st=(Tt,Jt)=>Tt.length?Tt.reduce((Et,Zt)=>Math.abs(Et-Jt)<Math.abs(Zt-Jt)?Et:Zt):Jt,K=(i.floor&&i.floor.d||160)/2,pt=st(v,-20),Y=st(v,20),k=st(F,f+(u-f)*.48),at=Math.min(u+3,K-3.5),St=[[pt,k],[Y,k],[pt,at],[Y,at]];for(let[Tt,Jt]of St)if(p(Tt,Jt,0,.55,.55,-.5,5)){for(let Et of[-.36,.36])for(let Zt of[-.36,.36])y(et,Tt+Et,7.25,Jt+Zt,0,.12,14.5,.12);for(let Et of[4.5,9,13.8])y(et,Tt,Et,Jt,0,.92,.11,.92);for(let Et=0;Et<6;Et++)y(ot,Tt,11.2+Et*.46,Jt+.46,0,1,.38,.62,.18+Et*.03);y(Dt,Tt,14.75,Jt,0,.18,.18,.18)}let L=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,H=L?L.at[0]:0,rt=L?n(L.at[1]):Math.min(u+4.5,K-3.5),bt=L?L.w-.6:9,Ct=L?L.d-.4:5,Ut=L&&L.h||3;p(H,rt,0,bt/2+.2,Ct/2+.2,-.5,Ut+1)&&(Mt=!!L,y(q,H,Ut/2,rt,0,bt,Ut,Ct),y(q,H,Ut+.15,rt,0,bt+.6,.24,Ct+.4),y(At,H,Math.min(1.35,Ut*.55),rt-(L?Ct/2-.1:1.6),0,Math.min(5.5,bt*.72),.18,.35))}let Ot=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(Ot&&n&&!Mt){let[it,T]=[Ot.at[0],n(Ot.at[1])],{w:v,d:F}=Ot;if(p(it,T,0,v/2,F/2,-.5,1.4)){y(q,it,.08,T,0,v,.16,F),y(q,it,.56,T-F/2+.45,0,v*.86,.8,.7);for(let st of[-1,1])y(q,it+st*v*.36,.7,T+F/2-.35,0,v*.2,1.08,.55);for(let st of[-.28,0,.28])y(q,it+st*v,1.12,T-F/2+.4,0,.72,.34,.05),y(At,it+st*v,1.12,T-F/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let it=t.stage,T=Array.isArray(t.screens)?t.screens:[],v=16;for(let St of T)Math.abs(St.at[0])-St.w/2<it.w/2+2&&(v=Math.max(v,St.at[1]+St.h/2+1));Pt||(v=Math.min(v,kt(0,n(it.setback+it.d))-2.2));let F=n(it.setback+3),st=n(it.setback+it.d-1.5),K=(F+st)/2,pt=Math.max(2,Math.abs(st-F));y(Ft,0,v+.3,st,0,it.w+2,.45,.45);for(let St of[-1,1]){let L=St*(it.w*.38);if(y(Ft,L,v+.3,K,0,.42,.42,pt),!Pt){let H=Math.max(.5,kt(L,st)-(v+.5));y(Ft,L,v+.5+H/2,st,0,.09,H,.09)}}let Y=Math.min(it.w*.44,(i.floor&&i.floor.w||54)*.36),k=st-.3,at=Math.min(v-.5,14.5*Math.max(1,s*.85));for(let St of[-1,1]){let L=St*Y;if(!p(L,k,0,.85,.85,at-5.2,at+1))continue;y(Ft,L,at,k,0,1.35,.22,.95);let H=Math.max(.3,v-at);y(Ft,L,at+H/2,k,0,.1,H,.1);for(let rt=0;rt<8;rt++)y(ot,L,at-.45-rt*.42,k+Math.pow(rt,1.4)*.03,0,1.25,.34,.72,.08+rt*.055)}}return{parapets:w,fascia:x,glassPanels:A,rails:N,posts:R,underWalls:D,pilasters:V,sideCaps:$,concourses:I,rearWalls:j,stairs:W,strips:tt,vomTunnels:vt,vomHeaders:U,vomSigns:z,cols:P,trusses:nt,canopies:gt,canopyLips:X,darkMetal:et,spkBoxes:ot,beacons:Dt,fohParts:q,fohGlow:At,stageRig:Ft}}var oh=4;function Pm({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null}){let a=$M({venue:t,prod:e,seats:n,zStage:s,big:r}),l=new Fe(1,1,1),c=new Ee(1,1,2,2);c.rotateX(Math.PI/2);{let M=c.attributes.position,y=new Float32Array(M.count*3);for(let w=0;w<M.count;w++){let x=M.getZ(w)+.5,A=Math.abs(M.getX(w))>.25?.9:1,N=(.68+.42*x)*A;y[w*3]=y[w*3+1]=y[w*3+2]=N}c.setAttribute("color",new Tn(y,3))}let h=new Fe(1,1,1),f=h.attributes.position,u=new Float32Array(f.count*3);for(let M=0;M<f.count;M++){let y=f.getY(M)>0?1.12:.42;u[M*3]=u[M*3+1]=u[M*3+2]=y}h.setAttribute("color",new Tn(u,3));let d=new hn({vertexColors:!0}),m=[lf(h,d,[["#585d68",a.parapets],["#8c9099",a.fascia],["#2c303a",a.underWalls],["#707580",a.pilasters],["#4a4f5a",a.sideCaps],["#545964",a.concourses],["#42464f",a.rearWalls],["#606570",a.vomHeaders],["#4c515c",a.cols],["#282c34",a.darkMetal],["#181b22",a.spkBoxes],["#242832",a.fohParts],["#565c68",a.stageRig]]),lf(h,d,[["#7c818c",a.stairs],["#a8adb8",a.rails],["#7e8490",a.posts]],oh),lf(l,new ke({}),[["#0b0d12",a.vomTunnels],["#ef4444",a.beacons]]),Ia(l,new ke({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),a.glassPanels,oh),Ia(l,new ke({color:"#38bdf8",transparent:!0,opacity:.72}),a.fohGlow)];for(let M of m)M&&i.add(M);let _=new ke({color:"#247a58",toneMapped:!1}),p=Ia(l,_,a.vomSigns);p&&i.add(p);let g=new ke({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),S=Ia(l,g,a.strips,oh);S&&i.add(S),o||(o=new mn,i.add(o));let b=[[l,new hn({color:"#5a606c"}),a.trusses],[c,new hn({color:"#505766",vertexColors:!0,side:Gn}),a.canopies],[l,new hn({color:"#3a3f4a"}),a.canopyLips]];for(let[M,y,w]of b){let x=Ia(M,y,w,oh);x&&o.add(x)}return t.id==="taipei-dome"&&t.frames&&Cm({scene:i,venue:t}),{ceilingGroup:o,stripsMat:S?g:null,exitMat:p?_:null}}var hf=1024,uf=1024,JM={half:84.39/2,r:36.5,lane:1.22},jM={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},QM={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},tS={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},eS={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},La=27.43,cf=1.4;function Im({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new kr;l.forEach(([b,M],y)=>y?c.lineTo(b,-M):c.moveTo(b,-M));let h=new oa(c),f=h.attributes.position,u=h.attributes.uv,d=-r,m=r,_=-o,p=o;for(let b=0;b<f.count;b++)d=Math.min(d,f.getX(b)),m=Math.max(m,f.getX(b)),_=Math.min(_,f.getY(b)),p=Math.max(p,f.getY(b));for(let b=0;b<f.count;b++)u.setXY(b,(f.getX(b)-d)/(m-d),(f.getY(b)-_)/(p-_));let g=new Pn({color:"#c4c8d0",map:nS({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:d,x1:m,y0:_,y1:p}),roughness:.88,metalness:.04}),S=new se(h,g);return S.rotation.x=-Math.PI/2,S.raycast=()=>{},{mesh:S}}function nS({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=hf,c.height=uf;let h=c.getContext("2d"),f=hf/(o-r),u=uf/(l-a),d=I=>(I-r)*f,m=I=>(I+l)*u,_=-a,p=(I,j,W,tt,vt)=>{h.fillStyle=I,h.fillRect(d(j),m(W),(tt-j)*f,(vt-W)*u)},g=(I,j,W,tt,vt)=>{let U=Math.max(1,Math.round(vt*f));h.fillStyle=I,h.fillRect(Math.round(d(j)-U/2),m(W),U,(tt-W)*u)},S=(I,j,W,tt,vt)=>{let U=Math.max(1,Math.round(vt*u));h.fillStyle=I,h.fillRect(d(W),Math.round(m(j)-U/2),(tt-W)*f,U)},b=I=>{h.save(),h.setTransform(f,0,0,u,d(0),m(0)),I(),h.restore()},M=(I,j)=>b(()=>{h.beginPath(),s.forEach(([W,tt],vt)=>vt?h.lineTo(W,tt):h.moveTo(W,tt)),h.closePath(),h.lineJoin="round",h.strokeStyle=I,h.lineWidth=j*2,h.stroke()}),y={g:h,x0:r,x1:o,zMin:-l,zMax:_,rect:p,vLine:g,hLine:S,inMetres:b,strokePoly:M},w=i.floor.d/2,x=e&&e.stage,A=x&&n?n(x.setback+x.d):-w,N=x?x.w:24,R=(t||[]).filter(I=>I.kind==="floor"),D=null;if(R.length){D={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let I of R)D.x0=Math.min(D.x0,I.x),D.x1=Math.max(D.x1,I.x),D.z0=Math.min(D.z0,I.z),D.z1=Math.max(D.z1,I.z)}let V=iS(i);if(V==="hall"?oS(y):(V==="track"?aS(y,{...QM,...jM[i.id]}):cS(y,tS[i.id]??w*.78,eS[i.id]),D&&Lm(y,"#3e414a",D.x0-cf,A,D.x1+cf,Math.min(_,D.z1+cf),!0)),rS(h),D){let I=Math.max(A+1.2,D.z0-.5);p("#262932",-N/2,A,N/2,I),S("#5a606e",I,-N/2,N/2,.12);let{x:j,w:W}=sS(R),tt=A+1,vt=Math.min(_,D.z1+3);p("#282b33",j-W/2,tt,j+W/2,vt);for(let U of[-1,1])g("#6e6a56",j+U*(W/2-.06),tt,vt,.1)}let $=new on(c);return $.colorSpace=Ve,$.anisotropy=4,$}function iS(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function sS(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function ff(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function rS(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(ff(t,1)*hf),Math.floor(ff(t,2)*uf),1+(t%3===0),1)}function Lm({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let h="rgba(12,14,20,.34)",f="rgba(12,14,20,.55)";i(n,s,r,o,a);let u=Math.ceil((o-s)/2),d=Math.ceil((a-r)/2);for(let m=0;m<u;m++)for(let _=0;_<d;_++){let p=ff(m+1,_+1)-.5,g=s+m*2,S=r+_*2;i(p>0?`rgba(255,255,255,${(p*.07).toFixed(3)})`:`rgba(0,0,0,${(-p*.2).toFixed(3)})`,g,S,Math.min(o,g+2),Math.min(a,S+2))}for(let m=1;m<u;m++)t(m%4?h:f,s+m*2,r,a,.05);for(let m=1;m<d;m++)e(m%4?h:f,r+m*2,s,o,.05);if(l){for(let m of[s,o])t("#2c2f37",m,r,a,.3);e("#2c2f37",a,s,o,.3)}}function oS(i){Lm(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function aS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:h,outer:f,turf:u}){let{half:d,r:m,lane:_}=JM,p=g=>{i.beginPath(),i.moveTo(-g,-d),i.arc(0,-d,g,Math.PI,Math.PI*2),i.lineTo(g,d),i.arc(0,d,g,0,Math.PI),i.closePath()};r(f,t,n,e,s),o(()=>{p(m+a*_),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let b=0;b<=a;b++)p(m+b*_),i.stroke();p(m-.3),i.clip();let g=26,S=(d+m)*2/g;for(let b=0;b<g;b++)i.fillStyle=u[b%2?0:1],i.fillRect(-m,-d-m+b*S,m*2,S+.1);l&&(i.beginPath(),i.rect(-m,-d-m,m*2,(d+m)*2),lS(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function lS(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function cS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let f=6;for(let u=n,d=0;u<s;u+=f,d++)d%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+f));o(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(La*u,l-La*u),i.lineTo(0,l-La*u*2),i.lineTo(-La*u,l-La*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),a("#322f2c",4.7),a(h,4.5)}var df=192,io=72,hS=.69,Nm=6.5,Dm="system-ui, -apple-system, sans-serif";function uS(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,h,f){let u=Math.cos(a),d=Math.sin(a),m=Math.hypot(l,c)+.35;for(let _=Math.floor((r-m)/2);_<=Math.floor((r+m)/2);_++)for(let p=Math.floor((o-m)/2);p<=Math.floor((o+m)/2);p++)for(let g of e.get(n(_,p))||[]){if(g.y+2.1<=h||g.y>=f)continue;let S=g.x-r,b=g.z-o;if(Math.abs(S*u-b*d)<l+.23&&Math.abs(S*d+b*u)<c+.22)return!1}return!0}}function fS(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,h=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*h,a.pz=c+a.az*h}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function dS({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,f=i.pz+i.az*c+i.nz*.5,u=a/2-.02;if(!(i.y<=Nm&&s(h,f,i.yaw,u,.2,.2,i.y-.1))&&!s(h,f,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function pS({seats:i,behind:t,big:e,openRoof:n}){let s=fS(i),r=uS(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:h}=l,{block:f,y:u,yaw:d,width:m}=h;if(t.has(f)||c<4||!(m>=2.2)||!(u>=.45))continue;let _=`${f}|${h.level}`,p=a.get(_);if(p&&p.width>=m)continue;let g=u<=Nm,S=u+(g?.29:.12),b=Math.min(Math.max(1.15,m*.16),2.2*o),M=Math.min(g?.3:.62,.44*o);if(!dS(l,b,r))continue;let y=hS;for(let{rb:A,t0:N,t1:R}of s){let D=A.nx*h.nx+A.nz*h.nz;if(D<.96)continue;let V=(N+R)/2-A.mid,$=A.px+A.ax*V-A.nx*.675-h.px,I=A.pz+A.az*V-A.nz*.675-h.pz,j=($*A.nx+I*A.nz)/D+Math.sqrt(Math.max(0,1-D*D))/D*b/2;if(j+.02<=y||j>1.2||Math.abs($*A.ax+I*A.az)>(R-N+1.02+b)/2)continue;let W=A.y+1.4,tt=n?Math.min(4.5,A.y+1.2):Math.min(6,A.y+2.4);if(W<=S-M/2||W-tt>=S+M/2)continue;let vt=R-N+1.02,U=Math.max(1,Math.round(vt/7.5)),z=vt/U;for(let P=0;P<U;P++){let nt=(P+.5)*z-vt/2;if(Math.abs(nt+$*A.ax+I*A.az)>=(z+b)/2)continue;let gt=h.px+$+A.ax*nt-A.nx*.175,X=h.pz+I+A.az*nt-A.nz*.175;if(r(gt,X,A.yaw,z/2-.04,.25,W-tt,W+.2)){y=j+.02;break}}}let w=h.px+h.nx*y,x=h.pz+h.nz*y;r(w,x,d,b/2,.02,S-M/2,S+M/2)&&a.set(_,{block:f,yaw:d,width:m,x:w,y:S,z:x,w:b,h:M})}return[...a.values()]}function mS(i,t,e,n){let s=document.createElement("canvas");s.width=e*df,s.height=n*io;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},h)=>{let f=io*l/c;r.setTransform(df/f,0,0,1,h%e*df,Math.floor(h/e)*io),r.fillStyle="#171b24",r.fillRect(0,0,f,io),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,f-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,f-5,io-5);let u=String(t&&t[a]||a),d=f-24,m=46;r.font=`700 ${m}px ${Dm}`;let _=r.measureText(u).width;_>d&&(m=Math.floor(m*d/_),r.font=`700 ${m}px ${Dm}`),r.fillStyle="#eef2f8",r.fillText(u,f/2,io/2+3)});let o=new on(s);return o.colorSpace=Ve,o.anisotropy=4,o}function Um({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=pS({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),h=new Float32Array(a*3),f=new Float32Array(a),u=new Float32Array(a*2),d=new Float32Array(a*2);o.forEach((S,b)=>{h.set([S.x,S.y,S.z],b*3),f[b]=S.yaw,u.set([S.w,S.h],b*2),d.set([b%l,Math.floor(b/l)],b*2)});let m=new Ee(1,1),_=new yi;_.index=m.index,_.setAttribute("position",m.getAttribute("position")),_.setAttribute("uv",m.getAttribute("uv")),_.setAttribute("aPos",new Ye(h,3)),_.setAttribute("aYaw",new Ye(f,1)),_.setAttribute("aSize",new Ye(u,2)),_.setAttribute("aCell",new Ye(d,2)),_.instanceCount=a;let p=new Re({uniforms:{uMap:{value:mS(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Gn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new se(_,p);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var pf=()=>{},Om=4,so=.25,gS=new B(0,1,0),xS=new B(0,0,1);function Bm({scene:i,venue:t,roofY:e=(a,l)=>to(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(vS(n,s)),{lightsMat:null};let c=a.walls.x,h=a.walls.z,f=a.plan||{shape:"rect"},u=a.structure||{type:"none"},d=a.finish||{},m={wx:c,wz:h,roof:l,plan:f,struct:u,finish:d,big:n,center:f.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},_=_S(m,o());_.raycast=pf,i.add(_);let p=[],g=[];u.type==="trusses"?(m.profile==="flat"?ES:AS)(m,p,g):u.type==="trigrid"?CS(m,p,g):u.type==="crossed"?RS(m,p,g):u.type==="rings"?LS(m,p,g):(ro(m,g,12,f.r*.35),ro(m,g,18,f.r*.68));let S=g.length?new ke({color:"#fff4e0",transparent:!0,opacity:.92}):null,b=[MS(m),Fm(TS(),new hn({color:u.color||"#626873"}),p),Fm(new cn(.5,.5,1,12),S,g)];for(let M of b)M&&(M.raycast=pf,M.layers.set(Om),r.add(M));return{lightsMat:S}}function vS(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new dn;s.setAttribute("position",new Be(e,3));let r=new Qs(s,new Br({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=pf,r.layers.set(Om),r}function _S({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:h},f){let u=e.shape==="circle",d=e.r,m;u?m=Math.max(h(o,a),h(o+d,a),h(o,a+d))+1.5:(m=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),f.repeat.set(u?Math.max(12,Math.round(2*Math.PI*d/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let _=new se(u?new cn(d,d,m,64,1,!0):new Fe(i*2,m,t*2),new Pn({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:f,roughness:.9,metalness:.05,side:Vn}));return _.position.set(u?o:0,m/2-.05,u?a:0),_}var yS={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function MS({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let _=yS[s.roof]||"#646874",p=n.type==="rings",g=new hn({color:_,vertexColors:!0,side:p?Ge:Gn}),S=SS(o,e.r+.5,c,p?(b,M,y)=>IS({plan:e,center:o,yAt:c},b,M,y):null);if(s.roof==="membrane"){let{pitch:b,offset:M}=zm(e,n),y=S.attributes.position,w=[];for(let x=0;x<y.count;x++){let A=y.getX(x)-o[0],N=y.getZ(x)-o[1];w.push((A+N)*Math.SQRT1_2/b-M,(N-A)*Math.SQRT1_2/b-M)}S.setAttribute("uv",new Be(w,2)),g.map=bS()}return new se(S,g)}let h=a==="flat",f=h?2:28,u=new Ee(i*2,t*2,f,f);if(u.rotateX(Math.PI/2),h){let _=new se(u,new hn({color:"#42464e",side:Gn}));return _.position.y=r.y0+(n.side==="above"?l:0)+.15,_}let d=u.attributes.position;for(let _=0;_<d.count;_++)d.setY(_,c(d.getX(_),d.getZ(_))+so);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new se(u,new hn({color:"#42464e",side:Gn}));let m=wS();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new se(u,new hn({color:"#c4b4a0",map:m,side:Gn}))}function SS([i,t],e,n,s){let a=[],l=[],c=[],h=(d,m,_)=>{a.push(d,n(d,m)+so,m);let p=1.05-.33*(_/10);l.push(p,p,p)};h(i,t,0);for(let d=1;d<=10;d++)for(let m=0;m<48;m++){let _=m/48*Math.PI*2,p=e*d/10;h(i+Math.cos(_)*p,t+Math.sin(_)*p,d)}let f=(d,m)=>d?1+(d-1)*48+m%48:0;for(let d=0;d<10;d++)for(let m=0;m<48;m++){let _=f(d,m),p=f(d+1,m),g=f(d+1,m+1),S=f(d,m+1);c.push(_,p,g),d&&c.push(_,g,S)}s&&s(a,l,c);let u=new dn;return u.setAttribute("position",new Be(a,3)),u.setAttribute("color",new Be(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function bS(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),h=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,f=Math.round(255*c*h),u=(r*128+o)*4;n.data[u]=f,n.data[u+1]=f,n.data[u+2]=Math.round(f*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new on(t);return s.wrapS=s.wrapT=gi,s.colorSpace=Ve,s.anisotropy=4,s}function wS(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new on(i);return s.wrapS=s.wrapT=gi,s.colorSpace=Ve,s.anisotropy=4,s}function TS(){let i=new Fe(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Fm(i,t,e){if(!e.length)return null;let n=new _n(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function ni(i,t,e,n,s){let r=new B(...t),o=new B(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new we().compose(r.add(o).multiplyScalar(.5),new vn().setFromUnitVectors(xS,a),new B(n,s,l))))}function mf(i,t,e,n,s,r){let a=new B((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new we().compose(new B(e,t(e,n)+s,n),new vn().setFromUnitVectors(gS,a),new B(r,.08,r)))}function ro({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;mf(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function AS({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let h=0;h<a;h++){let f=-t+3+(t*2-6)*h/(a-1),u=(d,m)=>{let _=-c+c*2*d/l;return[_,s(_,f)+m,f]};for(let d=0;d<=l&&(ni(r,u(d,-.25),u(d,.9),.2,.2),d!==l);d++)ni(r,u(d,-.25),u(d+1,-.25),.34,.16),ni(r,u(d,.9),u(d+1,.9),.3,.16);if(h%3===1)for(let d=-2;d<=2;d++)mf(o,s,d/2*i*.74,f,-.32,.9*n)}}function ES({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,h=8,f=i-.5,u=.24,d=e.y0+u/2,m=e.y0+s;for(let _=0;_<c;_++){let p=-t+6+(t*2-12)*_/(c-1),g=(S,b)=>[-f+f*2*S/h,b,p];for(let S=0;S<=h&&(ni(a,g(S,d),g(S,m),.14,.14),S!==h);S++){ni(a,g(S,d),g(S+1,d),u,u),ni(a,g(S,m),g(S+1,m),u,u);let b=S%2===0;ni(a,g(S,b?d:m),g(S+1,b?m:d),.16,.16)}if(_%2===0)for(let S=0;S<6;S++)mf(l,o,i*(-.85+.34*S),p,-.04,1.1*r)}}function CS({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,h=i.r-.4,f=.2,u=(d,m)=>{let _=m/c*Math.PI*2,p=h*d/l,g=e+Math.cos(_)*p,S=n+Math.sin(_)*p;return[g,s(g,S)-.35,S]};for(let d=1;d<=l;d++)for(let m=0;m<c;m++){if(ni(o,u(d,m),u(d,m+1),f,f),ni(o,u(d-1,m),u(d,m),f,f),d===1)continue;let _=(d+m)%2;ni(o,u(d-1,m+_),u(d,m+1-_),f*.8,f*.8)}ro({center:[e,n],yAt:s,big:r},a,8,h*1.5/l),ro({center:[e,n],yAt:s,big:r},a,24,h*(l-1.5)/l)}function zm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function RS({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=zm(i,t),h=i.r-.4,f=t.thick,u=Math.SQRT1_2;for(let d=0;d<l;d++){let m=(d-(l-1)/2)*c,_=Math.sqrt(h*h-m*m),p=[-_];for(let g=0;g<l;g++){let S=(g-(l-1)/2)*c;Math.abs(S)<_-.5&&p.push(S)}p.push(_);for(let g of[1,-1]){let S=b=>{let M=e+(g>0?m-b:b-m)*u,y=n+(m+b)*u;return[M,s(M,y)+so-f/2,y]};for(let b=1;b<p.length;b++)ni(o,S(p[b-1]),S(p[b]),f,f)}}ro({center:[e,n],yAt:(d,m)=>s(d,m)-f,big:r},a,36,i.r*.94)}var PS=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],km=.21,Da=48;function IS({plan:i,center:[t,e],yAt:n},s,r,o){let a=u=>n(t+u,e),l=(u,d,m,_,p,g)=>{let S=s.length/3;for(let b=0;b<Da;b++){let M=b/Da*Math.PI*2,y=Math.cos(M),w=Math.sin(M);s.push(t+y*u,d,e+w*u,t+y*m,_,e+w*m),r.push(p,p,p,g,g,g)}for(let b=0;b<Da;b++){let M=S+b*2,y=M+1,w=(b+1)%Da,x=S+w*2,A=x+1;o.push(M,y,A,M,A,x)}};for(let[u,d]of PS){let m=u*i.r,_=d*i.r,p=a(_)-.45,g=p+(a(m)-a(_))*.45;l(m,g,_,p,2.9*.82,2.9),l(m,a(m)+so,m,g,2.9*.3,2.9*.55),l(_,p,_,a(_)+so,2.9*.6,2.9*.35)}let h=km*i.r,f=a(h)-.45;l(.02,f+1.1,h*.5,f+.8,2.9*.75,2.9*.85),l(h*.5,f+.8,h,f,2.9*.85,2.9),l(h,f,h,a(h)+so,2.9*.6,2.9*.35)}function LS({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=Da,l=(h,f,u)=>{let d=f/a*Math.PI*2,m=t+Math.cos(d)*h*i.r,_=e+Math.sin(d)*h*i.r;return[m,n(m,_)+u,_]};for(let[h,f]of[[km,.24],[.36,.405],[.525,.565]])for(let u=0;u<a;u++)ni(r,l(u%2?h:f,u,-.3),l(u%2?f:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let f=0;f<a;f++){let u=(h+f)%2;ni(r,l(c[h],f,-.45),l(c[h],f+1,-.45),.4,.4),ni(r,l(c[h-1],f+u,-.45),l(c[h],f+1-u,-.45),.36,.36)}ro({center:[t,e],yAt:(h,f)=>n(h,f)-.6,big:s},o,36,i.r*.712)}var Gm=.45,DS=.3,NS=6,US=new Vt("#15171c"),FS=new Vt("#101824"),OS=new Vt("#263850");function BS(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/NS)):1,c=s.w/s.r;for(let h=0;h<l;h++){let f=a*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??DS,single:l===1,yaw:f+Math.PI,x:r+Math.sin(f)*s.r,y:s.y0+s.h/2,z:o+Math.cos(f)*s.r})}}}return n}function zS(i){return new we().compose(new B(i.x,i.y,i.z),new vn().setFromEuler(new xi(0,i.yaw,0)),new B(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Gm))}function Vm({venue:i,ceilingGroup:t}){let e=BS(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(u,d,m)=>{u.applyMatrix4(d);let _=u.attributes.position,p=n.length/3;for(let g=0;g<_.count;g++){let S=m(_.getY(g));n.push(_.getX(g),_.getY(g),_.getZ(g)),s.push(S.r,S.g,S.b)}for(let g of u.index.array)r.push(p+g)},a=new B,l=new Vt;for(let u of e){o(new Fe(1,1,1),zS(u),()=>US),a.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(Gm/2+.03);let d=new we().makeRotationY(u.yaw).setPosition(u.x+a.x,u.y,u.z+a.z);o(new Ee(u.w,u.h),d,m=>l.lerpColors(FS,OS,(m-u.y)/u.h+.5))}let c=new dn;c.setAttribute("position",new Be(n,3)),c.setAttribute("color",new Be(s,3)),c.setIndex(r);let h=new ke({vertexColors:!0}),f=new se(c,h);return f.raycast=()=>{},f.layers.set(4),t.add(f),{boardsMat:h}}function kS(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Hm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,h]]of r){let f=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;o.set(a,e.rules.find(u=>(!u.prefix||a.startsWith(u.prefix))&&(!u.a||f>=u.a[0]&&f<=u.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(kS(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/h)}`)*l.colors.length)]}}var GS=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],VS={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Wm=new Vt("#f59e0b"),zs=60,ah=28,HS=new B(46,52,78),WS=new B(0,4,-6),Xm=()=>{},Na=new rn;function ks(i,t,e,n=1,s=1,r=1,o=0,a=0){return Na.position.set(i,t,e),Na.rotation.set(a,o,0),Na.scale.set(n,s,r),Na.updateMatrix(),Na.matrix.clone()}function oo(i,t,e,n){if(!n.length)return;let s=new _n(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=Xm,i.add(s)}function lA(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:f=!0,canvas:u=null,context:d=null,initialSeat:m=null,initialEye:_=1.55,initialStand:p=!0,initialCompare:g=null,onPick:S,onZoom:b,onContextLost:M=null,onContextRestored:y=null}={}){let w=e.venues&&e.venues[t.id]||{},x=new Set(w.behind||[]),A=a?a.z0:-t.floor.d/2,N=A>-t.floor.d/2+.5,R=C=>A+C,D=((e.venues||{})[t.id]||{}).partition,V=D!=null?R(D):null,$=a?a.z1:t.floor.d/2,I=$-A,j=V!=null||N,W=Math.max(1,t.shell.walls.x/57),tt=!j||W>1,vt=tt?HS.clone().multiplyScalar(W>1?W*1.1:1):new B(t.shell.walls.x*.9,I*.42,$-I*.05),U=tt?WS.clone().multiplyScalar(W):new B(0,0,A+I*.45),z=o||e.screens||[],P=(C,O=0)=>new B(C[0],C[1]+O,R(C[2])),nt={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&d&&(nt.canvas=u,nt.context=d);let gt=new Jc(nt);gt.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let X=Math.min(devicePixelRatio||1,h?1.5:2),et=X;gt.setPixelRatio(et),gt.outputColorSpace=Ve,gt.toneMapping=ga,gt.toneMappingExposure=1.12,gt.domElement.setAttribute("aria-hidden","true"),gt.domElement.tabIndex=-1,i.prepend(gt.domElement);let ot=new Wo,Dt=t.shell.roof.open?"#090f1d":"#15161a";ot.background=new Vt(Dt),ot.fog=new Ho(Dt,90*W,220*W);let q=new Rn(50,1,m?.2:1.5,500*W);q.position.copy(vt),q.lookAt(U);let At=new ca("#fff3e2","#a89f92",1.6);ot.add(At);let Ft=new Wr("#fff6ea",1.4);Ft.position.set(-30,60,40),ot.add(Ft);let wt=new Wr("#7cc8ff",1.2);wt.position.set(0,20,-40),ot.add(wt);let Ht=t.floor,{mesh:kt}=Im({venue:t,seats:n,prod:e,zStage:R});ot.add(kt);let Pt=t.shell.plan||{},[Qt,ie]=Pt.center||[0,0],Kt=Math.max(t.shell.walls.x,(Pt.r||0)+Math.abs(Qt))+4,$t=Math.max(t.shell.walls.z,(Pt.r||0)+Math.abs(ie))+4,pe=new se(new Ee(Kt*2,$t*2),new hn({color:"#1a1c22"}));pe.rotation.x=-Math.PI/2,pe.position.y=-.02,ot.add(pe);let ee=t.shell.walls.x,fe=t.shell.walls.z,ye=t.shell.roof,ge=(C,O)=>to(t,C,O),G=new mn;ot.add(G);let me=Bm({scene:ot,venue:t,roofY:ge,big:W,mobile:h,ceilingGroup:G,wallPanelTexture:tb}),{boardsMat:Me}=Vm({venue:t,ceilingGroup:G});{let C=new hn({color:"#121829"}),O=new hn({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),lt=t.shell.dropWalls;if(lt)for(let ct of lt.z){if(V!=null&&ct>=V-.5||N&&ct<=A+.5)continue;let dt=ge(0,ct),ft=new se(new Fe(ee*2,dt-lt.y,.4),O);ft.position.set(0,(dt+lt.y)/2,ct),ot.add(ft)}if(N){let ct=ye.open||!!Ht.shape,dt=ct?Math.min(e.stage.header?e.stage.header.y:28,ge(0,A)):ge(0,A),ft=new se(new Ee(ct?Math.min(ee*2,e.stage.w):ee*2,dt),new hn({color:"#05070c"}));ft.position.set(0,dt/2,A),ot.add(ft)}if(V!=null){let ct=ge(0,V),dt=new se(new Ee(ee*2,ct),C);dt.rotation.y=Math.PI,dt.position.set(0,ct/2,V),ot.add(dt)}}let Nt=new rn;{let C=new Map;for(let dt of n){if(dt.kind==="floor")continue;let ft=`${dt.block}|${dt.row}|${dt.yaw.toFixed(2)}`;C.has(ft)||C.set(ft,[]),C.get(ft).push(dt)}let O=new Fe(1,1,1);{let dt=O.attributes.position,ft=new Float32Array(dt.count*3);for(let Lt=0;Lt<dt.count;Lt++){let re=dt.getY(Lt)>0?dt.getZ(Lt)>0?1.15:.6:.25;ft[Lt*3]=ft[Lt*3+1]=ft[Lt*3+2]=re}O.setAttribute("color",new Be(ft,3))}let lt=new _n(O,new hn({color:"#6b6e76",vertexColors:!0}),C.size),ct=0;for(let dt of C.values()){let ft=dt[0].yaw,Lt=Math.cos(ft),re=-Math.sin(ft),Te=1/0,Ue=-1/0,Mn=0,ue=0;for(let qs of dt){let Mo=qs.x*Lt+qs.z*re;Te=Math.min(Te,Mo),Ue=Math.max(Ue,Mo),Mn+=qs.x,ue+=qs.z}let sn=Mn/dt.length,We=ue/dt.length,ln=sn*Lt+We*re,Kn=(Te+Ue)/2,es=.95,Ii=2.2,yo=dt[0].y;Nt.position.set(sn+Lt*(Kn-ln)-Math.sin(ft)*.1,yo-Ii/2,We+re*(Kn-ln)-Math.cos(ft)*.1),Nt.rotation.set(0,ft,0),Nt.scale.set(Ue-Te+.7,Ii,es),Nt.updateMatrix(),lt.setMatrixAt(ct++,Nt.matrix)}ot.add(lt)}let{stripsMat:Bt,exitMat:Mt}=Pm({scene:ot,venue:t,prod:e,seats:n,zStage:R,big:W,ceilingGroup:G}),Ot=$S(),it=new hn({color:"#ffffff",vertexColors:!0}),T=[],v=new Array(n.length),F=new Array(n.length),st=new Map,K=F,pt="level",Y=Hm(t,n),k=null;{let C=new Map,O=(ct,dt)=>{let ft=ct+(dt?"|b":""),Lt=C.get(ft);return Lt||(Lt=new Vt(VS[ct]||"#556"),dt&&Lt.multiplyScalar(.45),C.set(ft,Lt)),Lt},lt=Array.from({length:9},()=>[]);for(let ct=0;ct<n.length;ct++){let dt=n[ct];lt[dt.kind==="floor"?0:1+(Math.floor((Math.atan2(dt.x,dt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(ct)}for(let ct of lt){let dt=ct.length;if(!dt)continue;let ft=new _n(Ot,it,dt),Lt=ft.instanceMatrix.array,re=new Uint32Array(dt);for(let Te=0;Te<dt;Te++){let Ue=ct[Te],Mn=n[Ue],ue=Te*16,sn=Math.cos(Mn.yaw),We=Math.sin(Mn.yaw);Lt[ue]=sn,Lt[ue+1]=0,Lt[ue+2]=-We,Lt[ue+3]=0,Lt[ue+4]=0,Lt[ue+5]=1,Lt[ue+6]=0,Lt[ue+7]=0,Lt[ue+8]=We,Lt[ue+9]=0,Lt[ue+10]=sn,Lt[ue+11]=0,Lt[ue+12]=Mn.x,Lt[ue+13]=Mn.y,Lt[ue+14]=Mn.z,Lt[ue+15]=1;let ln=O(Mn.kind==="floor"?"1F":Mn.level,x.has(Mn.block));ft.setColorAt(Te,ln),re[Te]=Ue,v[Ue]={mesh:ft,localIdx:Te},st.set(Mn,Ue),F[Ue]=ln}ft.instanceMatrix.needsUpdate=!0,ft.instanceColor&&(ft.instanceColor.needsUpdate=!0),ft.computeBoundingBox(),ft.computeBoundingSphere(),ft.frustumCulled=!0,ft.layers.set(4),ft.userData.globalIndices=re,ot.add(ft),T.push(ft)}}let at=new mn;at.visible=!1,ot.add(at);let St=!1;function L(){if(St)return;St=!0;let C=new Map;for(let O=0;O<n.length;O++){let lt=n[O],ct=C.get(lt.block);ct||(ct={n:0,x:0,y:0,z:0,floor:lt.kind==="floor"},C.set(lt.block,ct)),ct.n++,ct.x+=lt.x,lt.y>ct.y&&(ct.y=lt.y),ct.z+=lt.z}C.size&&at.add(XS(C,t.names))}let H=e.stage,rt=new mn;ot.add(rt);let bt=QS();bt.repeat.set(Math.max(4,Math.round(H.w/4)),Math.max(2,Math.round(H.d/4)));let Ct=new Pn({color:"#232a3e",map:bt,roughness:.34,metalness:.45}),Ut=new se(new Fe(H.w,H.h,H.d),Ct);Ut.position.set(0,H.h/2,R(H.setback+H.d/2)),rt.add(Ut);let Tt=nm(),Jt=new Ee(1,1),Et={value:new Vt("#5fd4ff")};function Zt(C,O=1,lt=.65){let ct=new Re({uniforms:{...Tt,uMap:{value:C},uRimCol:Et,uOp:{value:O},uRim:{value:lt},uStep:{value:[1/(C.image?C.image.width:160),1/(C.image?C.image.height:180)]}},transparent:!0,depthWrite:!1,side:Ge,vertexShader:`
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
        }`}),dt=new se(Jt,ct);return dt.raycast=Xm,dt.frustumCulled=!1,dt}{let C=new Pn({color:"#10141f",roughness:.65,metalness:.25}),O=new Fe(.95,.36,.55),lt=R(H.setback+H.d-.7),ct=H.w>45?8:6,dt=[];for(let Ue=0;Ue<ct;Ue++)dt.push(ks(((Ue+.5)/ct-.5)*(H.w*.72),H.h+.18,lt,1,1,1,0,.28));oo(rt,O,C,dt);let ft=e.cage&&e.cage.baseH?e.cage:null,Lt=R(H.setback+Math.min(H.d-2,ft?ft.at[2]-H.setback+ft.d/2+1.4:H.riser?(H.riser.z||0)+H.riser.d+2.2:H.d*.55)),re=ft?Math.max(ft.w*.76,8.6):Math.min(H.w*.36,14),Te=[["guitar",-re],["drums",-re*.34],["bass",re*.34],["keys",re]];for(let[Ue,Mn]of Te){let ue=Zt(eb(Ue),.9,.55);ue.scale.set(Ue==="drums"?2.1:1.4,1.95,1),ue.position.set(Mn,H.h+.98,Lt),rt.add(ue)}}let Q=Um({scene:ot,venue:t,seats:n,behind:x,big:W,U:Tt});Tt.uFog.value=.011,Tt.uCen.value=[0,7];let yt=rm(Tt),J=new se(new Fe(H.w,.12,.05),yt);J.position.set(0,H.h-.08,R(H.setback+H.d)+.03),rt.add(J);let ut={front:R(H.setback+H.d),top:H.h,truss:16,back:$,width:t.floor.w,cage:P(e.cage.at)},Rt=fm({renderer:gt,scene:ot,U:Tt,reduce:c,mobile:h,seats:n,stage:ut}),It=H.riser;if(It){let C=H.setback+(It.z||0),O=new se(new Fe(It.w,It.h,It.d),Ct);O.position.set(0,H.h+It.h/2,R(C+It.d/2)),rt.add(O);let lt=new se(new Ee(It.w,It.h));Rt.add(lt,"riser",{w:It.w,h:It.h,x:0,y:H.h+It.h/2}),lt.position.set(0,H.h+It.h/2,R(C+It.d)+.03),rt.add(lt);for(let ct of It.boxes||[]){let dt=C+(ct.z==null?(It.d-ct.d)/2:ct.z)+ct.d/2,ft=H.h+It.h,Lt=new se(new Fe(ct.w,ct.h,ct.d),Ct);Lt.position.set(ct.x,ft+ct.h/2,R(dt)),rt.add(Lt);let re=new se(new Ee(ct.w,ct.h));Rt.add(re,"box",{w:ct.w,h:ct.h,x:ct.x,y:ft+ct.h/2}),re.position.set(ct.x,ft+ct.h/2,R(dt+ct.d/2)+.03),rt.add(re)}}for(let[C,O,lt,ct]of H.hang||[]){let dt=new se(new Fe(lt,ct,1.2),new hn({color:"#07090f"}));dt.position.set(C,O+ct/2,R(H.setback+1)),rt.add(dt)}let xt=e.cage,Gt=P(xt.at),he=new mn;he.position.copy(Gt),rt.add(he);let jt=new Pn({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),Wt=new Hr("#5fd4ff",16,95*W,1.35);Wt.position.set(Gt.x,Gt.y+3.2,Gt.z+5),ot.add(Wt);let zt=Math.min(34,Math.max(18,I*.42)),de={uVidCol:{value:new Vt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},be=new Re({uniforms:{...Tt,...de},transparent:!0,depthWrite:!1,blending:qe,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),xe=new se(new Ee(H.w*1.45,zt),be);xe.rotation.x=-Math.PI/2,xe.position.set(0,.025,R(H.setback+H.d)+zt/2-1),ot.add(xe);{let C=2*(xt.w+xt.d),O=xt.bars,lt=new cn(xt.bar,xt.bar,xt.h,6),ct=[];if(xt.shape==="round")for(let dt=0;dt<O;dt++){let ft=dt/O*Math.PI*2;ct.push(ks(Math.cos(ft)*xt.w/2,xt.h/2,Math.sin(ft)*xt.d/2))}else for(let dt=0;dt<O;dt++){let ft=dt/O*C,Lt,re;ft<xt.w?(Lt=-xt.w/2+ft,re=-xt.d/2):(ft-=xt.w)<xt.d?(Lt=xt.w/2,re=-xt.d/2+ft):(ft-=xt.d)<xt.w?(Lt=xt.w/2-ft,re=xt.d/2):(ft-=xt.w,Lt=-xt.w/2,re=xt.d/2-ft),ct.push(ks(Lt,xt.h/2,re))}if(oo(he,lt,jt,ct),xt.shape==="round"){if(xt.baseH){let Lt=new Re({uniforms:{...Tt},side:Ge,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN;
            uniform vec3 uC1, uC2; uniform float uT, uHit, uRaise, uFireK, uHouse;
            void main() {
              vec3 showCol = mix(uC1, uC2, 0.5 + 0.5 * sin(vUv.x * 12.566 + uT * 0.8));
              showCol = mix(showCol, vec3(1.0, 0.55, 0.25), uFireK * 0.55);
              // \u5E95\u5EA7\u767C\u767D\u4EAE\u5149\u5E36\uFF08\u6771\u4EAC\u5DE8\u86CB\u5EE3\u89D2\u7167\u88E1\u821E\u53F0\u4E2D\u592E\u6700\u6436\u773C\u7684\u767D\u8272\u5713\u5F27\uFF09
              float band = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
              vec3 col = mix(vec3(0.92, 0.96, 1.0), showCol * 1.15, 0.36) * (0.85 + 0.35 * band + uHit * 0.22 + uRaise * 0.14);
              col = mix(col, vec3(0.18, 0.21, 0.28), uHouse * 0.78);
              gl_FragColor = vec4(col, 1.0);
            }`}),re=new se(new cn(xt.w/2,xt.w/2,xt.baseH,48,1,!0),Lt);re.position.y=-xt.baseH/2,he.add(re);let Te=new se(new cn(xt.w/2,xt.w/2,.08,48),Ct);Te.position.y=-.04,he.add(Te)}if(xt.ledMesh){let Lt=new Re({uniforms:{...Tt},transparent:!0,depthWrite:!1,side:Ge,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
            varying vec2 vUv; varying vec3 vN; varying vec3 vV;
            uniform vec3 uC1, uC2; uniform float uT, uHit, uRaise, uFireK, uHouse;
            void main() {
              float gx = smoothstep(0.76, 0.96, abs(cos(vUv.x * 3.14159 * 72.0)));
              float gy = smoothstep(0.78, 0.96, abs(cos(vUv.y * 3.14159 * 28.0)));
              float grid = max(gx, gy);
              float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.35);
              float topGlow = smoothstep(0.18, 0.88, vUv.y);
              vec3 showCol = mix(uC1, uC2, smoothstep(0.15, 0.85, vUv.y) + 0.15 * sin(vUv.x * 6.283 + uT * 0.7));
              showCol = mix(showCol, vec3(1.0, 0.45, 0.18), uFireK * 0.65);
              vec3 col = mix(showCol * 0.85, vec3(0.95, 0.97, 1.0), topGlow * 0.35 * (0.4 + uHit * 0.6));
              col = mix(col, vec3(0.22, 0.26, 0.35), uHouse * 0.82);
              // \u4E2D\u592E\u4E0B\u6BB5\uFF08Ado \u7AD9\u7ACB\u8655\uFF09\u964D\u4F4E\u906E\u7F69\u4E0D\u900F\u660E\u5EA6\uFF0C\u78BA\u4FDD\u526A\u5F71\u6E05\u6670\u92B3\u5229\uFF1B\u4E0A\u6BB5\u8207\u5169\u5074\u8F2A\u5ED3\u8F03\u4EAE
              float centerClear = mix(0.24, 1.0, smoothstep(0.05, 0.42, vUv.y));
              float alpha = (grid * 0.38 + rim * 0.34 + topGlow * 0.16) * centerClear * mix(0.92 + uHit * 0.18 + uRaise * 0.12, 0.32, uHouse);
              gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
            }`}),re=new se(new cn(xt.w/2-.03,xt.w/2-.03,xt.h,48,1,!0),Lt);re.position.y=xt.h/2,re.renderOrder=2,he.add(re)}let dt=Math.max(2,Math.round(xt.h/2.2)+1),ft=xt.ledMesh?Array.from({length:dt},(Lt,re)=>re===0?.04:re===dt-1?xt.h:re/(dt-1)*xt.h):[.04,xt.h];for(let Lt of ft){let re=new se(new cn(xt.w/2,xt.w/2,Lt===xt.h||Lt<.1?.12:.04,40,1,!0),jt);re.position.y=Lt,he.add(re)}}else{let dt=[];for(let ft of[.04,xt.h])for(let[Lt,re,Te,Ue]of[[xt.w,.08,0,-xt.d/2],[xt.w,.08,0,xt.d/2],[.08,xt.d,-xt.w/2,0],[.08,xt.d,xt.w/2,0]])dt.push(ks(Te,ft,Ue,Lt,.08,re));oo(he,new Fe(1,1,1),jt,dt)}if(xt.roof==="flat"){let dt=new se(xt.shape==="round"?new cn(xt.w/2,xt.w/2,.04,32).toNonIndexed():new Ee(xt.w,xt.d),new ke({color:"#101522",transparent:!0,opacity:.6,side:Ge}));xt.shape!=="round"&&(dt.rotation.x=-Math.PI/2),dt.position.y=xt.h,he.add(dt)}var Ie=KS(),zn=ZS(),Je=new _i(new hi({map:Ie,color:"#5fd4ff",transparent:!0,opacity:.55,blending:qe,depthWrite:!1,toneMapped:!1}));Je.scale.set(2.8,3.2,1),Je.position.set(0,1.25,-.05),he.add(Je);var An=Zt(zn,1,.85);An.scale.set(1.25,2.1,1),An.position.set(0,1.05,0),An.renderOrder=1,he.add(An);var jn=new Re({uniforms:{uCol:{value:new Vt("#7cc8ff")},uI:{value:.22}},transparent:!0,depthWrite:!1,blending:qe,side:Ge,vertexShader:`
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
        }`}),$i=new se(new Jo(xt.w*.75,12,24,1,!0),jn);$i.position.set(0,6,0),he.add($i)}let ze=null,vs=[],ar=JS(),ao=new Vt("#3a404c"),E=new Vt("#9aa4b8"),Z=new Vt("#768096"),_t=new er({matcap:ar,color:ao}),ht=new er({matcap:ar,color:E}),mt=new ke({color:"#28324a"}),qt=Ie,ae=[],Xt=[],te=[];for(let C of z){let O=P(C.at),lt=(C.yaw||0)*Math.PI/180,ct=Math.sin(lt),dt=Math.cos(lt);ae.push(ks(O.x-ct*.25,O.y,O.z-dt*.25,C.w+.5,C.h+.5,.42,lt));let ft=new se(new Ee(C.w,C.h),C.feed==="penlight"?new ke({map:YS(C.w/C.h,l),toneMapped:!1}):void 0);C.feed!=="penlight"&&Rt.add(ft,C.role||(C.feed==="cam"?"side":C.w/C.h<.3?"strip":"wall"),{w:C.w,h:C.h,x:O.x,y:O.y}),ft.position.copy(O),ft.rotation.y=lt,ot.add(ft),C.feed==="penlight"&&!ze&&(ze={sc:C,mesh:ft,pos:O,art:ft.material});let Lt=O.y+C.h/2+.38;Xt.push(ks(O.x-ct*.22,Lt,O.z-dt*.22,C.w+.6,.32,.52,lt));let re=Math.max(.55,C.w*.34);for(let Te of[-1,1]){let Ue=O.x+dt*(Te*re)-ct*.24,Mn=O.z-ct*(Te*re)-dt*.24;if(ye.open){let ue=O.y+C.h/2;if(ue>.4){let sn=O.x+dt*(Te*re)-ct*.56,We=O.z-ct*(Te*re)-dt*.56;Xt.push(ks(sn,ue/2,We,.36,ue,.36,lt))}}else{let sn=ge(Ue,Mn)-Lt;sn>.4&&te.push(ks(Ue,Lt+sn/2,Mn,1,sn,1))}}if(C.w>=3&&C.h>=2.5){let Te=new ke({map:qt,color:"#3898e8",transparent:!0,opacity:.06,blending:qe,depthWrite:!1,side:Ge,toneMapped:!1}),Ue=new se(new Ee(C.w*1.48,C.h*1.42),Te);Ue.position.set(O.x-ct*.52,O.y,O.z-dt*.52),Ue.rotation.y=lt,Ue.layers.set(2),ot.add(Ue),vs.push({mat:Te,isMain:C.feed==="penlight"})}}oo(ot,new Fe(1,1,1),_t,ae),oo(ot,new Fe(1,1,1),ht,Xt),oo(ot,new cn(.04,.04,1,5),mt,te);let oe=new mn;oe.visible=!1,ot.add(oe);let ve=R(H.setback+H.d),Le=H.w+4,ce=jS(Le),De=new er({matcap:ar,color:Z,alphaMap:ce,alphaTest:.45,side:Ge}),tn=Math.max(16,...z.filter(C=>Math.abs(C.at[0])-C.w/2<H.w/2+2).map(C=>C.at[1]+C.h/2+1));ut.truss=tn;let je=new se(new Fe(Le,.65,.65),De);if(je.position.set(0,tn+.3,R(H.setback+3)),rt.add(je),H.header){let C=R(H.setback+(H.header.z||1.8)),O=H.header.y||tn-.2,lt=new se(new Fe(H.header.w,.36,.42),ht);lt.position.set(0,O+.22,C),rt.add(lt);let ct=new se(new Fe(H.header.w,.16,.08),yt);ct.position.set(0,O,C+.24),rt.add(ct)}let Qe=h?10:14,bn=new se(new Ee(1,1),om(Tt,Qe,[H.w-2,H.h*.8]));bn.scale.set(H.w-2,H.h*.8,1),bn.position.set(0,H.h/2,ve+.04),oe.add(bn);let le=ze?ze.sc.w:20,En=ze?ze.pos.y+ze.sc.h/2:12.6,He=ze?ze.pos.z:R(1);ze&&(Tt.uCen.value=[ze.pos.x,ze.pos.y]);let Ji=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]],Nn=(C,O,lt,ct,dt)=>n.some(ft=>ft.kind!=="floor"&&ft.y<dt&&ft.x>C-.4&&ft.x<O+.4&&ft.z>lt-.4&&ft.z<ct+.4);for(let C of H.panels===!1?[]:[-1,1]){let O=le/2+.8;for(let[lt,ct,dt]of Ji){let ft=C*(O+lt/2),Lt=He-.4-dt;if(Nn(ft-lt/2,ft+lt/2,Lt-.2,Lt+.2,En+ct))break;let re=ye.open?En+ct:Math.min(En+ct,ge(ft,Lt)-1),Te=new se(new Ee(1,1));Rt.add(Te,"panel",{w:lt,h:re-H.h,x:ft,y:(H.h+re)/2,group:"panels"}),Te.scale.set(lt,re-H.h,1),Te.position.set(ft,(H.h+re)/2,Lt),oe.add(Te),O+=lt+.4}}Rt.finalize();let ki=new Hr("#5fd4ff",0,145*W,1.4);ki.position.set(0,Math.min(20,tn+2),ve+Math.min(18,I*.2)),ot.add(ki);let Gi=[[-(H.w/2-1.5),1],[H.w/2-1.5,1],[-(H.w/2-6),1],[H.w/2-6,1],[-(le/2+1),0],[le/2+1,0]],bi=dm(Tt,Gi.map(([C,O])=>({x:C,y:H.h+(!O&&It&&Math.abs(C)<It.w/2+.5?It.h:0),z:O?ve-1:R(H.setback+1),sx:O?2.2:1.8,sy:O?10:8})));bi.visible=!1,oe.add(bi);let Ne=gm(oe,Tt,h?{truss:6,mh:8,up:6,follow:2}:{truss:12,mh:14,up:10,follow:2},{scale:1.6});Ne.beams.forEach(C=>{let{kind:O,i:lt,n:ct}=C.userData,dt=(lt-(ct-1)/2)/Math.max(1,(ct-1)/2);if(O==="truss")C.position.set(dt*(H.w/2),tn,R(H.setback+3));else if(O==="mh")C.position.set(dt*(H.w/2-2),H.h+.3,R(H.setback+H.d*.35));else if(O==="up")C.position.set(dt*(H.w/2-1),H.h+.1,ve-.3);else{let ft=Math.min($-6,fe-4),Lt=(lt?1:-1)*Math.min(30,ee-8);C.position.set(Lt,Math.min(20,ge(Lt,ft)-2),ft)}}),Ne.placeLenses();let pn=vm({scene:ot,stage:rt,U:Tt,st:H,mainScreen:ze,cagePos:Gt,front:ve,trussY:tn,zBack:$,venue:t,seats:n,fxCfg:w.fx,mobile:h,reduce:c,silhouetteTex:zn,glowTex:Ie}),Sn=_m({scene:ot,camera:q,U:Tt,st:H,front:ve,trussY:tn,zBack:$,venue:t,mobile:h,reduce:c,glowTex:Ie}),en=-99,un=99,ii=0,an=1,gf=1,si=!1,lh=null,ch=-1,hh=h?1:2,ji=0,wi=hh,Gs=null,lo=!1;function xf(C){let O=im(Tt,C&&C.length?C:["#02b4f5","#f8fafc"]);yt.uniforms.uMono.value=new Set(O.map(lt=>lt.toLowerCase())).size<2?1:0,Ne.setColors(O)}xf(["#02b4f5","#f8fafc"]);function Ym(C){let O=c?0:C*2,lt=O-Math.floor(O);return{t:C,swing:O,amp:.42,hit:c?0:Math.exp(-lt*3.2),raise:.35,colIdx:Math.floor(O/2),bright:1,clap:0,clapPulse:0,jump:0}}let qm=new Vt("#fff3e2"),Zm=new Vt("#7f93d8"),Km=new Vt("#a89f92"),$m=new Vt("#1d202b"),Jm=new Vt(ye.open?"#090f1d":"#15161a"),jm=new Vt("#020308"),Qm=new Vt("#c8b078"),t0=new Vt("#f5c86b"),e0=new Vt("#247a58"),n0=new Vt("#34e09e"),i0=new Vt("#ff6b2b"),vf=new Vt("#101c32"),ri=new Vt,Un={active:!1,c1:new Vt("#02b4f5"),c2:new Vt("#5fd4ff"),luma:.6};function s0(C,O,lt){if(!C){Un.active=!1,de.uVidMix.value=0;return}Un.active=!0,Un.c1.setRGB(C[0],C[1],C[2]),O?Un.c2.setRGB(O[0],O[1],O[2]):Un.c2.copy(Un.c1),Un.luma=gn.clamp(lt??.6,0,1),de.uVidCol.value.copy(Un.c1),de.uVidMix.value=1,de.uVidLuma.value=Un.luma}function r0(C,O){an+=(gf-an)*Math.min(1,O*(c?60:2.5)),At.intensity=.18+2.1*an,At.color.copy(Zm).lerp(qm,an),At.groundColor.copy($m).lerp(Km,an),me&&me.lightsMat&&(me.lightsMat.opacity=.05+.87*an),Me&&Me.color.setScalar(.1+.9*an),Bt&&(Bt.color.copy(t0).lerp(Qm,an),Bt.opacity=.72-.47*an),Mt&&Mt.color.copy(n0).lerp(e0,an),Tt.uHouse.value=an,Ft.intensity=1.4*an,ot.background.copy(jm).lerp(Jm,an),ot.fog.color.copy(ot.background);let lt=.32+.68*an;if(_t.color.copy(ao).multiplyScalar(lt),ht.color.copy(E).multiplyScalar(lt),De.color.copy(Z).multiplyScalar(lt),ze){let ue=ch<0?1:Math.min(1,(C-ch)/900),sn=si&&!c&&ue<1?ue<.35?Math.floor(ue*26)%2?.85:.12:.35+.65*(ue-.35)/.65:.22+.78*(1-an),We=si&&ue>=1?Math.max(sn,1-an*.78):sn;ze.art.color.setScalar(We),Rt.setLevel(We)}if(Ms>=0&&gh(O),ph.visible=!(yn==="over"&&pt!=="level"&&!si),oe.visible=fo.visible=si||an<.98,!oe.visible){wt.color.set("#7cc8ff"),wt.intensity=.45,Wt.color.set("#5fd4ff"),Wt.intensity=14,ki.intensity=0,Et.value.set("#5fd4ff"),jt.emissive.copy(vf),jt.emissiveIntensity=.24,jn.uniforms.uCol.value.set("#7cc8ff"),jn.uniforms.uI.value=.22,Je.material.color.set("#5fd4ff"),Je.material.opacity=.45,An.position.set(0,1.05,0),An.scale.set(1.25,2.1,1);let ue=.055*(.4+.6*Rt.level());for(let sn of vs)sn.mat.color.set("#3898e8"),sn.mat.opacity=ue;pn.update(O,si,null,an),Sn.update(O,!1,null,{house:an,mode:yn,cmp:nn,pr:et}),Gs=null,ji=0,lo&&yn==="seat"&&Ke&&!Cn&&!Zn&&(lo=!1,ws()),yn!=="ado"&&(An.visible=!0,Je.visible=!0),Rt.update(C,O,null,!1);return}let ct=C/1e3,dt=lh&&lh(ct)||Ym(ct);if(Gs=dt,sm(Tt,dt),Rt.update(C,O,dt,si),dt.fire?(en=dt.t,un=.02,ji=Math.max(ji,.95)):en>dt.t+.5?(en=-99,un=99):un<3&&(un+=O),ji=Math.max(0,ji-O*1.9),ii=dt.t,bi.visible=pm(Tt,un),pn.update(O,si,dt,an),Sn.update(O,si,dt,{house:an,mode:yn,cmp:nn,pr:et}),yn!=="ado"){let ue=!pn.isRoam();An.visible=ue,Je.visible=ue}let ft=Tt.uFireK.value,Lt=dt.hit||0,re=dt.raise||0,Te=Un.active?.45+Un.luma*.95:1;ri.copy(Tt.uC1.value),Un.active&&ri.lerp(Un.c1,.85),ri.lerp(i0,ft*.78),Et.value.copy(ri);let Ue=1-an;At.groundColor.lerp(ri,Ue*(.24+Lt*.14+ft*.32)),At.color.lerp(ri,Ue*(.16+Lt*.1+ft*.22)),At.intensity+=Ue*(Lt*.08+re*.05+ft*.14)*Te,wt.color.copy(ri),wt.intensity=(.95+Lt*.95+re*.55+ft*1.4)*Te,Wt.color.copy(ri),Wt.intensity=(18+Lt*18+re*10+ft*28)*Te,ki.color.copy(ri),ki.intensity=Ue*(11+Lt*12+re*7+ft*22)*Te,jt.emissive.copy(vf).lerp(ri,.55+Lt*.35+ft*.4),jt.emissiveIntensity=(.42+Lt*.45+re*.22+ft*.75)*Te,jn.uniforms.uCol.value.copy(Un.active?Un.c2:ri),jn.uniforms.uI.value=(.26+Lt*.22+re*.14+ft*.28)*Te,Je.material.color.copy(ri),Je.material.opacity=(.5+Lt*.32+re*.18+ft*.3)*Math.min(1.25,Te);let Mn=Rt.level();for(let ue of vs)ue.mat.color.copy(ue.isMain&&Un.active?Un.c1:ri),ue.mat.opacity=((ue.isMain?.24:.28)*Mn+Lt*.14+re*.07+ft*.12)*Te;if(!c){let ue=Math.sin(dt.swing*Math.PI*.5)*(.06+re*.05),sn=Lt*.055+(dt.jump||0)*Math.abs(Math.sin(dt.swing*Math.PI))*.14;An.position.set(ue,1.05+sn,0),An.scale.set(1.25*(1+Lt*.025),2.1*(1+Lt*.03),1),Je.position.set(ue,1.25+sn,-.05)}Ne.update(dt,{floorY:0,fk:ft,follow:(ue,sn,We)=>We.set(Gt.x+Math.sin(sn.t*.21+ue.userData.ph)*2,Gt.y+1.6,Gt.z+Math.sin(sn.t*.17+ue.userData.ph)*.8)})}let uh=1280,co=new ke({color:0,transparent:!1,opacity:0,blending:fs,fog:!1}),ho="art",Hn=null,_s=null,fh=0,ys=null,_f=new we,yf=new we,Mf=new we,o0=new we,Sf=new B;function a0(){Hn||(Hn=document.createElement("div"),Hn.className="venue-css3d",Hn.setAttribute("aria-hidden","true"),Object.assign(Hn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Hn,gt.domElement))}function l0(C,O={}){if(!ze)return;let{sc:lt,mesh:ct}=ze;if(_s&&(_s.remove(),_s=null),ho=C,C==="video"&&O.el){a0();let dt=O.el;fh=Math.round(uh*lt.h/lt.w),Object.assign(dt.style,{position:"absolute",left:"0",top:"0",width:uh+"px",height:fh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Hn.appendChild(dt),_s=dt,ct.material=co,Hn.hidden=!1}else Hn&&(Hn.hidden=!0),C==="lyrics"?(ys||(ys=qS(lt.w/lt.h)),ys.draw(O),ct.material=ys.material):ct.material=ze.art}function c0(){let{sc:C,mesh:O}=ze,lt=i.clientWidth,ct=i.clientHeight;O.updateMatrixWorld(),q.updateMatrixWorld(),Sf.setFromMatrixPosition(q.matrixWorld).applyMatrix4(o0.copy(O.matrixWorld).invert());let dt=Sf.z>.05;if(O.material=dt?co:ze.art,!dt||!lt||!ct){_s.style.visibility="hidden";return}_f.set(C.w/uh,0,0,-C.w/2,0,-C.h/fh,0,C.h/2,0,0,1,0,0,0,0,1),Mf.set(lt/2,0,0,lt/2,0,-ct/2,0,ct/2,0,0,1,0,0,0,0,1),yf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse).multiply(O.matrixWorld).multiply(_f).premultiply(Mf);let ft=yf.elements;ft[2]=0,ft[6]=0,ft[10]=1,ft[14]=0,_s.style.transform="matrix3d("+ft.map(Lt=>+Lt.toPrecision(9)).join(",")+")",_s.style.visibility="visible"}function h0(C){ho==="lyrics"&&ys&&ys.draw(C)}let Ti=[];for(let C=0;C<n.length;C++)x.has(n[C].block)||Ti.push(C);let dh=h?6e3:3e4,bf=h?14:22,wf=bf*bf,u0=h?16:36,uo=Math.min(dh,Ti.length),Ai=of({aBase:3,aSeed:4,aMeta:2},uo),lr=of({aSeed:4},uo);lr.setAttribute("aBase",Ai.attributes.aBase),lr.setAttribute("aMeta",Ai.attributes.aMeta);let ph=new se(Ai,Sm(Tt,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),fo=new se(lr,bm(Tt,{billboard:!0,near:[1.2,3.5]}));ph.frustumCulled=fo.frustumCulled=!1,fo.renderOrder=2,fo.visible=!1,ot.add(ph,fo);let cr=C=>{let O=Math.imul(C^2654435769,2246822507);return O^=O>>>13,O=Math.imul(O,3266489909),O^=O>>>16,(O>>>0)/4294967296};Ti.sort((C,O)=>cr(C*7+5)-cr(O*7+5));let mh=0,Ms=-1,Tf=!1,po=null,f0=7e3;function gh(C=0){let O=mh;if(Ms>=0&&!c&&!si){Ms+=Math.max(0,C)*1e3;let lt=Math.min(1,Ms/f0);O=Math.round(mh*(1-Math.pow(1-lt,2))),lt>=1&&(Ms=-1)}else Ms=-1;Ai.instanceCount=lr.instanceCount=O}function d0(C,O){let lt=Tt.uSkipA.value,ct=Tt.uSkipB.value;C?(lt[0]=C.x,lt[1]=C.y,lt[2]=C.z):lt[0]=lt[1]=lt[2]=1e9,O?(ct[0]=O.x,ct[1]=O.y,ct[2]=O.z):ct[0]=ct[1]=ct[2]=1e9}function Ua(C,O){d0(C,O);let lt=Ti.length>dh;if(Tf){if(!lt||!C&&!po)return;if(C&&po){let We=C.x-po[0],ln=C.z-po[1];if(We*We+ln*ln<u0)return}}Tf=!0,po=C?[C.x,C.z]:null;let ct=Ai.attributes.aBase.array,dt=Ai.attributes.aSeed.array,ft=Ai.attributes.aMeta.array,Lt=lr.attributes.aSeed.array,Te=Math.max(.05,(dh-(h?600:2800))/Math.max(1,Ti.length)),Ue=C?C.x:0,Mn=C?C.z:0,ue=0,sn=(We,ln)=>{let Kn=r?r[We]:1.65,es=Kn/1.65,Ii=cr(We*3+1),yo=cr(We*3+2),qs=ln.row+ln.num,Mo=ue*2,Th=ue*3,Ts=ue*4;ct[Th]=ln.x,ct[Th+1]=ln.y,ct[Th+2]=ln.z,ft[Mo]=ln.yaw,ft[Mo+1]=Kn,dt[Ts]=Ii,dt[Ts+1]=qs,dt[Ts+2]=yo,dt[Ts+3]=es,Lt[Ts]=Ii,Lt[Ts+1]=qs,Lt[Ts+2]=yo,Lt[Ts+3]=.7+yo*.2,ue++};if(lt&&C){for(let We=0;We<Ti.length&&ue<uo;We++){let ln=Ti[We],Kn=n[ln],es=Kn.x-Ue,Ii=Kn.z-Mn;es*es+Ii*Ii<wf&&sn(ln,Kn)}for(let We=0;We<Ti.length&&ue<uo;We++){let ln=Ti[We],Kn=n[ln],es=Kn.x-Ue,Ii=Kn.z-Mn;es*es+Ii*Ii<wf||cr(ln)<Te&&sn(ln,Kn)}}else for(let We=0;We<Ti.length&&ue<uo;We++){let ln=Ti[We],Kn=n[ln];lt&&cr(ln)>=Te||sn(ln,Kn)}mh=ue,gh(0),Ai.attributes.aBase.needsUpdate=!0,Ai.attributes.aSeed.needsUpdate=!0,Ai.attributes.aMeta.needsUpdate=!0,lr.attributes.aSeed.needsUpdate=!0}f&&(Ms=0);let Ei=new mn,Af=new se(new cn(.25,.25,30,12,1,!0),new ke({color:"#f59e0b",transparent:!0,opacity:.35,blending:qe,depthWrite:!1,toneMapped:!1}));Af.position.y=15,Ei.add(Af);let Ef=new se(new cn(.9,.9,.06,24),new ke({color:"#f59e0b",toneMapped:!1}));Ef.position.y=.05,Ei.add(Ef),Ei.visible=!1,ot.add(Ei);let nn=null,Vi=new Rn(50,1,.2,500*W),Vs=Ei.clone(!0);Vs.traverse(C=>{C.material&&(C.material=C.material.clone(),C.material.color.set("#5fd4ff"))}),Vs.traverse(C=>C.layers.set(1)),q.layers.enable(1),q.layers.enable(2),Vi.layers.enable(2),q.layers.enable(4),Vi.layers.enable(4),ot.add(Vs);let mo=()=>i.clientHeight>i.clientWidth*1.05,Wn=new eh(q,gt.domElement);Wn.target.copy(U),Wn.enableDamping=!0,Wn.dampingFactor=.08,Wn.minDistance=12,Wn.maxDistance=170*W,Wn.maxPolarAngle=Math.PI/2-.04,Wn.update();let yn="over",Ke=null,Hs=-1,hr=1.55,Ws=0,Ss=0,oi=zs,Fa=0,Cn=null,Qi=new B(...s.cage),xh=Gt.clone().add(new B(0,1.5,0)),Cf=80,vh=()=>yn==="ado"?xh.clone():new B(Ke.x,Ke.y+hr,Ke.z),bs=()=>yn==="seat"||yn==="ado",Xs=()=>yn==="ado"?Cf:zs,Oa=()=>bs()?+(Xs()/oi).toFixed(2):1,ts=null,p0=()=>{let C=(nn&&!mo()?i.clientWidth/2:i.clientWidth)*ts.mm;return gn.clamp(gn.radToDeg(2*Math.atan(C/2/ts.dist)),3,Xs())},_h=()=>{ts&&(ts=null,Ba=null)},Ba=null;function di(){ts&&bs()&&(oi=p0());let C=q.aspect||1,O=bs()?oi:62;q.near=yn==="over"?1.5:.2,q.fov=Math.min(80,gn.radToDeg(2*Math.atan(Math.tan(gn.degToRad(O)/2)/C))),q.updateProjectionMatrix();let lt=Oa();b&&lt!==Ba&&(Ba=lt,b(lt,!!ts))}function m0(){return new B(Math.sin(Ws)*Math.cos(Ss),Math.sin(Ss),Math.cos(Ws)*Math.cos(Ss))}function za(C){let O=C.clone().sub(q.position);Ws=Math.atan2(O.x,O.z),Ss=Math.atan2(O.y,Math.hypot(O.x,O.z))}let g0=C=>Math.atan2(Math.sin(C),Math.cos(C));function ka(){let C=g0(Ws-Fa),O=gn.degToRad(150);Ws=Fa+gn.clamp(C,-O,O),Ss=gn.clamp(Ss,-gn.degToRad(60),gn.degToRad(60))}function ws(C=0,O=0,lt=0){let ct=vh();C&&(ct.y+=C),q.position.copy(ct);let dt=Ws+O,ft=Ss+lt;q.lookAt(ct.x+Math.sin(dt)*Math.cos(ft),ct.y+Math.sin(ft),ct.z+Math.cos(dt)*Math.cos(ft))}function yh(C,O,lt){let ct=q.position.clone(),dt=q.position.clone().add(q.getWorldDirection(new B).multiplyScalar(20));if(c){q.position.copy(C),q.lookAt(O),lt();return}let ft=ct.clone().lerp(C,.5),Lt=new B(ft.x*.5,Math.max(ct.y,C.y)+Math.min(30,ct.distanceTo(C)*.35),ft.z*.5);Cn={t0:performance.now(),dur:1200,fromPos:ct,toPos:C,fromLook:dt,toLook:O,ctrl:Lt,done:lt}}function x0(C){let O=Math.min(1,(C-Cn.t0)/Cn.dur),lt=O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2,ct=Cn.fromPos.clone().lerp(Cn.ctrl,lt),dt=Cn.ctrl.clone().lerp(Cn.toPos,lt);if(q.position.copy(ct.lerp(dt,lt)),q.lookAt(Cn.fromLook.clone().lerp(Cn.toLook,lt)),O>=1){let ft=Cn.done;Cn=null,ft()}}function Ga(C){An.visible=C,Je.visible=C,$i.visible=C}function v0(C={}){Zn=null,yn="ado",go(!1),Wn.enabled=!1,at.visible=!1,G&&(G.visible=!0),Q&&Q.mesh&&(Q.mesh.visible=!0),Ei.visible=!!Ke,Ga(!1),Fa=0,oi=Cf;let O=Ke?new B(Ke.x,Ke.y+1,Ke.z):new B(0,6,$),lt=()=>{q.position.copy(xh),za(O),ka(),ws(),di()};C.fly?yh(xh,O,lt):lt()}let Zn=null;function _0(C,O,lt){let ct=C.map(Lt=>new B(Lt.at[0],Lt.at[1]+O,Lt.at[2])),dt=[0];for(let Lt=1;Lt<ct.length;Lt++)dt.push(dt[Lt-1]+ct[Lt].distanceTo(ct[Lt-1]));let ft=dt[dt.length-1];yn="walk",go(!1),Cn=null,Wn.enabled=!1,at.visible=!1,G&&(G.visible=!0),Q&&Q.mesh&&(Q.mesh.visible=!0),Ei.visible=!0,Ga(!0),oi=zs,di(),Zn={P:ct,cum:dt,L:ft,t0:performance.now(),speed:Math.max(3,ft/14),done:lt,look:null},Pf(Zn.t0)}function Rf(C){let{P:O,cum:lt}=Zn,ct=1;for(;ct<O.length-1&&lt[ct]<C;)ct++;let dt=lt[ct]>lt[ct-1]?(C-lt[ct-1])/(lt[ct]-lt[ct-1]):1;return O[ct-1].clone().lerp(O[ct],gn.clamp(dt,0,1))}function Pf(C){let O=Zn,lt;if(c){let re=Math.min(O.P.length-1,Math.floor((C-O.t0)/1200));lt=O.cum[re]}else lt=Math.min(O.L,(C-O.t0)/1e3*O.speed);let ct=Rf(lt),dt=Rf(Math.min(O.L,lt+5)).setY(ct.y),ft=gn.clamp(1-(O.L-lt)/6,0,1),Lt=dt.distanceTo(ct)<.3?Qi.clone():dt.lerp(Qi,ft*ft);O.look=O.look?O.look.lerp(Lt,c?1:.12):Lt,q.position.copy(ct),q.lookAt(O.look),lt>=O.L&&(!c||C-O.t0>=1200*O.P.length)&&If()}function If(){let C=Zn&&Zn.done;Zn=null,Va({fly:!1}),C&&C()}function Va(C={}){Zn=null,Ga(!0),yn="seat",go(!1),Wn.enabled=!1,at.visible=!1,G&&(G.visible=!0),Q&&Q.mesh&&(Q.mesh.visible=!0),Ei.visible=!1,Fa=Ke.yaw;let O=vh(),lt=()=>{q.position.copy(O),za(Qi),ka(),ws(),di()};oi=zs,C.fly?yh(O,Qi,lt):lt()}function y0(C={}){Zn=null,Ga(!0),yn="over",go(!0),L(),at.visible=!0,G&&(G.visible=!1),Q&&Q.mesh&&(Q.mesh.visible=!1),Ei.visible=!!Ke,di();let O=vt.clone(),lt=U.clone();if(Ke){let dt=new B(Ke.x,Ke.y,Ke.z),ft=new B(Ke.x-Qi.x,0,Ke.z-Qi.z).normalize();O=dt.clone().add(ft.multiplyScalar(22)).add(new B(0,24,0)),lt=dt.clone().lerp(Qi,.45)}let ct=()=>{q.position.copy(O),Wn.target.copy(lt),Wn.enabled=!0,Wn.update()};C.fly?(Wn.enabled=!1,yh(O,lt,ct)):ct()}let Lf=new Vt("#ffffff");function Df(C){if(Hs>=0&&v[Hs]){let O=v[Hs];O.mesh.setColorAt(O.localIdx,K[Hs]||F[Hs]),O.mesh.instanceColor.needsUpdate=!0}if(Hs=C,C>=0&&v[C]){let O=v[C];O.mesh.setColorAt(O.localIdx,pt==="level"?Wm:Lf),O.mesh.instanceColor.needsUpdate=!0}}function go(C){pt==="level"&&Nf(C||!Y?F:k=k||M0())}function M0(){let C=new Map;return n.map((O,lt)=>{let ct=Y(O);if(!ct)return F[lt];let dt=x.has(O.block),ft=dt?ct+"|b":ct;return C.has(ft)||C.set(ft,new Vt(ct).multiplyScalar(dt?.45:1)),C.get(ft)})}function Nf(C){if(C!==K){K=C;for(let O=0;O<n.length;O++){let{mesh:lt,localIdx:ct}=v[O];lt.setColorAt(ct,O===Hs?pt==="level"?Wm:Lf:C[O])}for(let O of T)O.instanceColor.needsUpdate=!0}}function S0(C,O){pt=O?C||"custom":"level",O?Nf(O.map((lt,ct)=>lt?new Vt(lt):F[ct])):go(yn==="over")}let Qn=gt.domElement,Ci=new Map,Ri=null,Ha=0,Uf=zs,xo=!1;Qn.addEventListener("pointerdown",C=>{if(Zn){If();return}if(Ci.set(C.pointerId,{x:C.clientX,y:C.clientY}),Ci.size===1&&!xo)Ri={x:C.clientX,y:C.clientY,t:performance.now(),moved:!1};else if(Ci.size>=2){xo=!0,Ri&&(Ri.moved=!0);let[O,lt]=[...Ci.values()];Ha=Math.hypot(O.x-lt.x,O.y-lt.y),Uf=oi}bs()&&Qn.setPointerCapture(C.pointerId)}),Qn.addEventListener("pointermove",C=>{let O=Ci.get(C.pointerId);if(!O)return;let lt=C.clientX-O.x,ct=C.clientY-O.y;if(O.x=C.clientX,O.y=C.clientY,Ri&&Math.hypot(C.clientX-Ri.x,C.clientY-Ri.y)>6&&(Ri.moved=!0),!bs()||Cn)return;if(Ci.size===2){xo=!0;let[ft,Lt]=[...Ci.values()],re=Math.hypot(ft.x-Lt.x,ft.y-Lt.y);Ha>0&&re>0&&(_h(),oi=gn.clamp(Uf*Ha/re,ah,Xs()),di());return}let dt=gn.degToRad(q.fov)/(nn&&mo()?Qn.clientHeight/2:Qn.clientHeight);Ws+=lt*dt,Ss+=ct*dt,ka(),ws()});let Ff=C=>{Ci.delete(C.pointerId),Ci.size<2&&(Ha=0),!xo&&Ci.size===0&&Ri&&!Ri.moved&&performance.now()-Ri.t<500&&C.type==="pointerup"&&b0(C),Ci.size||(Ri=null,xo=!1)};Qn.addEventListener("pointerup",Ff),Qn.addEventListener("pointercancel",Ff),Qn.addEventListener("wheel",C=>{bs()&&(C.preventDefault(),_h(),oi=gn.clamp(oi*Math.exp(C.deltaY*.0015),ah,Xs()),di())},{passive:!1});let Mh=new da,Of=new Yt;Mh.layers.enable(4);function b0(C){let O=Qn.getBoundingClientRect(),lt=(C.clientX-O.left)/O.width,ct=(C.clientY-O.top)/O.height;if(nn)if(mo()){if(ct>.5)return;ct*=2}else{if(lt>.5)return;lt*=2}Of.set(lt*2-1,-ct*2+1),Mh.setFromCamera(Of,q);let dt=Mh.intersectObjects(T,!1)[0],ft=dt&&dt.instanceId!=null?dt.object.userData.globalIndices[dt.instanceId]:-1;ft>=0&&S&&S(n[ft])}function w0(){let C=i.clientWidth,O=i.clientHeight;return mo()?{a:[0,O/2,C,O/2],b:[0,0,C,O/2]}:{a:[0,0,C/2,O],b:[C/2,0,C/2,O]}}function T0(){let{a:C,b:O}=w0();gt.setScissorTest(!0),q.aspect=C[2]/C[3],di(),gt.setViewport(...C),gt.setScissor(...C),gt.render(ot,q),Vi.aspect=O[2]/O[3],Vi.fov=Math.min(80,gn.radToDeg(2*Math.atan(Math.tan(gn.degToRad(zs)/2)/Vi.aspect))),Vi.updateProjectionMatrix(),gt.setViewport(...O),gt.setScissor(...O),gt.render(ot,Vi),gt.setScissorTest(!1),gt.setViewport(0,0,i.clientWidth,i.clientHeight)}function Wa(){nn&&(Vi.position.set(nn.seat.x,nn.seat.y+hr,nn.seat.z),Vi.lookAt(Qi))}function Ys(){let C=i.clientWidth,O=i.clientHeight;!C||!O||(gt.setSize(C,O,!1),q.aspect=C/O,di())}let Bf=new ResizeObserver(Ys);Bf.observe(i),Ys();let Sh=!1,Xa=!1,Ya=!1,qa=!0,Pi=0,bh=0,wh=0,Za=0,vo=performance.now(),zf=new IntersectionObserver(C=>{qa=C[0].isIntersecting,qa&&!Pi&&_o()});zf.observe(i);function _o(){if(Pi=0,!Sh||Xa||Ya||!qa||document.hidden)return;let C=performance.now(),O=C-vo;if(vo=C,r0(C,Math.min(.1,Math.max(0,O)/1e3)),Cn)x0(C);else if(Zn)Pf(C);else if(yn==="over")Wn.update();else if(yn==="seat"&&Ke&&si&&!c&&Gs){let lt=C/1e3,ct=Gs.hit||0,dt=Gs.raise||0,ft=Math.sin(lt*1.15)*.0022+Math.sin(lt*2.7)*9e-4,Lt=Math.sin(lt*1.75)*.014+ct*.012+(Gs.jump||0)*Math.abs(Math.sin(Gs.swing*Math.PI))*.045,re=ji>.01?ji*ji:0,Te=ft+(re?Math.sin(lt*48)*.009*re:0),Ue=Math.cos(lt*.92)*.0016+ct*.0018*(.5+dt*.5)+(re?Math.cos(lt*54)*.008*re:0);ws(Lt,Te,Ue),lo=!0}else lo&&yn==="seat"&&Ke&&!Cn&&!Zn&&(lo=!1,ws());if(Rt.render(q,i.clientHeight*et,Math.min(100,Math.max(0,O)),C),nn){let lt=ho==="video"&&ze;lt&&(ze.mesh.material=ze.art),Hn&&(Hn.style.visibility="hidden"),T0(),lt&&(ze.mesh.material=co)}else Hn&&(Hn.style.visibility=""),_s&&c0(),gt.render(ot,q);if(O>0&&O<=250&&(wh+=Math.min(100,O),++bh===60)){let lt=wh/bh;lt>22?(Za=0,et>1?(et=Math.max(1,et-.25),gt.setPixelRatio(et),Ys()):lt>24&&wi>1?(wi=1,Sn.setTier(wi)):lt>30&&wi>0&&(wi=0,Sn.setTier(wi))):lt<18&&(wi<hh||et<X)?++Za>=3&&(Za=0,wi<hh?(wi++,Sn.setTier(wi)):et<X&&(et=Math.min(X,et+.25),gt.setPixelRatio(et),Ys())):Za=0,bh=0,wh=0}Pi=requestAnimationFrame(_o)}let kf=()=>{!document.hidden&&!Ya&&!Pi&&(vo=performance.now(),_o())};document.addEventListener("visibilitychange",kf);let Gf=C=>{C.preventDefault(),Ya=!0,Pi&&(cancelAnimationFrame(Pi),Pi=0),M&&M(C)},Vf=C=>{Ya=!1,vo=performance.now(),Ys(),y&&y(C),Sh&&!Xa&&qa&&!document.hidden&&!Pi&&_o()};if(Qn.addEventListener("webglcontextlost",Gf,!1),Qn.addEventListener("webglcontextrestored",Vf,!1),g&&(nn={seat:g},Vs.visible=!0,Vs.position.set(g.x,g.y,g.z)),m){Ke=m,hr=_,Tt.uStand.value=p?1:0;let C=st.has(m)?st.get(m):n.indexOf(m);Df(C),Ua(m,nn&&nn.seat),Rt.setSeat(m),Ei.position.set(m.x,m.y,m.z),nn&&Wa(),Va({fly:!1})}else hr=_,Tt.uStand.value=p?1:0,Ua(null,nn&&nn.seat),nn&&Wa(),L(),at.visible=!0,G&&(G.visible=!1),Q&&Q.mesh&&(Q.mesh.visible=!1);function A0(){return gt.getContext().isContextLost()||gt.info.programs.every(C=>C.isReady())}gt.compile(ot,q);let E0=performance.now();return{ready:new Promise((C,O)=>{(function lt(){if(Xa){C(!1);return}if(!A0()&&performance.now()-E0<15e3){setTimeout(lt,10);return}try{Sh=!0,vo=performance.now(),Pi||_o(),C(!0)}catch(ct){O(ct)}})()}),setSeat(C,O,lt={}){Ke=C,hr=O,Tt.uStand.value=lt.stand??O>1.3?1:0,Df(st.has(C)?st.get(C):n.indexOf(C)),Ua(C,nn&&nn.seat),Rt.setSeat(C),Ei.position.set(C.x,C.y,C.z),Va({fly:!!lt.fly})},setEye(C,O=C>1.3){if(hr=C,Wa(),Tt.uStand.value=O?1:0,yn==="seat"&&Ke&&!Cn){let lt=m0();q.position.copy(vh()),za(q.position.clone().add(lt)),ws()}},setMode(C,O={}){C==="seat"&&Ke?Va(O):C==="over"?y0(O):C==="ado"&&v0(O)},getState(){return{mode:yn,flying:!!Cn||!!Zn,crowd:Ai.instanceCount,compare:nn&&`${nn.seat.block}-${nn.seat.row}-${nn.seat.num}`,split:nn?mo()?"v":"h":null,cam2:nn?Vi.position.toArray().map(C=>+C.toFixed(2)):null,seat:Ke&&`${Ke.block}-${Ke.row}-${Ke.num}`,camera:q.position.toArray().map(C=>+C.toFixed(2)),fov:+q.fov.toFixed(1),pixelRatio:et,show:si,house:+an.toFixed(2),fire:Tt.uFireK.value>0,screen:ho,heat:pt,venueFx:pn.state(),immersion:Sn.state(),perf:{tier:wi,pixelRatio:et},videoColor:Un.active,led:Rt.state(),sides:Rt.state().side.map(()=>+Rt.level().toFixed(2)),dir:q.getWorldDirection(new B).toArray().map(C=>+C.toFixed(2))}},setShow(C,O){C&&!si&&(ch=performance.now(),Ms=-1,gh(0)),si=!!C,gf=C?0:1,O!==void 0&&(lh=O)},setCompare(C){nn=C?{seat:C}:null,Vs.visible=!!C,C&&(Vs.position.set(C.x,C.y,C.z),Wa()),Ua(Ke,C),C||Ys()},snapshot(C=1200){let O=ho==="video"&&ze;O&&(ze.mesh.material=ze.art),nn&&(q.aspect=i.clientWidth/i.clientHeight,di()),gt.render(ot,q);let lt=gt.domElement,ct=Math.min(1,C/lt.width),dt=document.createElement("canvas");dt.width=Math.round(lt.width*ct),dt.height=Math.round(lt.height*ct);let ft=dt.getContext("2d");return ft.fillStyle="#020308",ft.fillRect(0,0,dt.width,dt.height),ft.drawImage(lt,0,0,dt.width,dt.height),O&&(ze.mesh.material=co),dt},zoom(C){return _h(),bs()?(oi=gn.clamp(Xs()/Math.max(1,C),ah,Xs()),di(),Oa()):1},zoomMax:()=>+(zs/ah).toFixed(2),lifeSize(C){return ts=C&&C.mm>0&&C.dist>0?{mm:C.mm,dist:C.dist}:null,!ts&&bs()&&(oi=Xs()),Ba=null,di(),Oa()},isLife:()=>!!ts,getZoom:Oa,walk(C,O,lt){Ke&&C&&C.length>1&&_0(C,O,lt)},look(C){yn!=="seat"||!Ke||Cn||(za(C==="screen"&&s.screen?new B(...s.screen):Qi),ka(),oi=zs,ws(),di())},setPen:xf,setVideoColor:s0,setHeat:S0,setRoam:C=>pn.setRoam(C),setLedChart:C=>Rt.setChartMode(C),setScreen:l0,setScreenText:h0,setSideText:C=>Rt.setLine(C),setSideSong:C=>Rt.setSong(C),setSideInfo:C=>Rt.setInfo(C),fire(){en=ii>0?ii:performance.now()/1e3,un=.02,ji=1,pn.triggerWater(),Sn.launchConfetti()},pump:()=>Sn.pump(),confetti:()=>Sn.launchConfetti(),resize:Ys,dispose(){Xa=!0,cancelAnimationFrame(Pi),Pi=0,document.removeEventListener("visibilitychange",kf),Qn.removeEventListener("webglcontextlost",Gf),Qn.removeEventListener("webglcontextrestored",Vf),Bf.disconnect(),zf.disconnect(),Wn.dispose(),Rt.dispose();let C=new Set,O=new Set,lt=new Set,ct=ft=>{ft&&ft instanceof kn&&!lt.has(ft)&&(lt.add(ft),ft.dispose())},dt=ft=>{if(!(!ft||O.has(ft))){O.add(ft);for(let Lt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])ct(ft[Lt]);if(ft.uniforms)for(let Lt of Object.values(ft.uniforms))Lt&&Lt.value&&ct(Lt.value);ft.dispose()}};ot.traverse(ft=>{ft.geometry&&!C.has(ft.geometry)&&(C.add(ft.geometry),ft.geometry.dispose()),Array.isArray(ft.material)?ft.material.forEach(dt):dt(ft.material)}),dt(co),ze&&dt(ze.art),ys&&dt(ys.material),ct(ar),ct(ce),ct(bt),ct(Ie),ct(zn),gt.dispose(),Qn.remove(),Hn&&Hn.remove()}}}function zi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function XS(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=zi(r*s,o*s),c=s/2,h=s*(56/128),f=s*(104/128),u=new Float32Array(n*3),d=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let b=0;b<n;b++){let[M,y]=e[b],w=b%r,x=Math.floor(b/r),A=w*s+c,N=x*s+c,R=t&&t[M]||M;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(A,N,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let D=Math.round(s*(R.length>1?50:64)/128);l.font=`700 ${D}px system-ui, sans-serif`;let V=l.measureText(R).width;V>f&&(D=Math.floor(D*f/V),l.font=`700 ${D}px system-ui, sans-serif`),l.fillText(R,A,N+s*(4/128)),u[b*3]=y.x/y.n,u[b*3+1]=y.y+(y.floor?3:5),u[b*3+2]=y.z/y.n,d[b*3]=w,d[b*3+1]=x,d[b*3+2]=y.floor?2.6:4}let m=new on(a),_=new Ee(1,1),p=new yi;p.index=_.index,p.setAttribute("position",_.getAttribute("position")),p.setAttribute("uv",_.getAttribute("uv")),p.setAttribute("aPos",new Ye(u,3)),p.setAttribute("aCell",new Ye(d,3)),p.instanceCount=n;let g=new Re({uniforms:{uMap:{value:m},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),S=new se(p,g);return S.frustumCulled=!1,S.renderOrder=10,S}function YS(i,t=null){let n=Math.round(1024/i),[s,r]=zi(1024,n),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#04060c"),o.addColorStop(1,"#0b1830"),r.fillStyle=o,r.fillRect(0,0,1024,n);let a=32,l=GS.map(m=>{let[_,p]=zi(a,a),g=p.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return g.addColorStop(0,m),g.addColorStop(1,"transparent"),p.fillStyle=g,p.fillRect(0,0,a,a),_}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let m=0;m<200;m++){let _=h()*1024,p=n*(.45+h()*.6),g=4+h()*h()*26,S=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(S,_-g,p-g,g*2,g*2)}r.globalAlpha=1;let f=r.createLinearGradient(0,n*.3,0,n*.5);f.addColorStop(0,"transparent"),f.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),f.addColorStop(1,"transparent"),r.fillStyle=f,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let m=n*.06,_=n*.12;for(let[p,g,S,b]of[[m,m,1,1],[1024-m,m,-1,1],[m,n-m,1,-1],[1024-m,n-m,-1,-1]])r.beginPath(),r.moveTo(p,g+b*_),r.lineTo(p,g),r.lineTo(p+S*_,g),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let d=new on(s);return d.colorSpace=Ve,d.anisotropy=4,d}function qS(i){let e=Math.round(1024/i),[n,s]=zi(1024,e),r=new on(n);r.colorSpace=Ve,r.anisotropy=4;let o=new ke({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:h=[]}={}){let f=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),f.slice(0,4).forEach((d,m,_)=>{let p=1024*(m+.5)/_.length,g=s.createRadialGradient(p,e*1.05,0,p,e*1.05,e*.9);g.addColorStop(0,d),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=f[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function ZS(){let[i,t]=zi(256,432);nb(t,128,20,400,"#020308");let e=new on(i);return e.colorSpace=Ve,e}function KS(){let[i,t]=zi(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new on(i);return n.colorSpace=Ve,n}function $S(){let i=[],t=[],e=(o,a,l,c,h,f)=>{i.push(...o,...a,...l,...o,...l,...c);for(let u of[h,h,f,h,f,f])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new dn;return r.setAttribute("position",new Be(i,3)),r.setAttribute("color",new Be(t,3)),r.computeVertexNormals(),r}function JS(){let[t,e]=zi(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new on(t);return r.colorSpace=Ve,r}function jS(i){let[t,e]=zi(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new on(t);return n.wrapS=gi,n.wrapT=gi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function QS(){let[i,t]=zi(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new on(i);return e.wrapS=e.wrapT=gi,e.colorSpace=Ve,e.anisotropy=4,e}function tb(){let[i,t]=zi(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new on(i);return e.wrapS=e.wrapT=gi,e.colorSpace=Ve,e}function eb(i){let[t,e]=zi(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new on(t);return s.colorSpace=Ve,s}function nb(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{lA as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
