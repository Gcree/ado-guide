var D0=Object.create;var qf=Object.defineProperty;var N0=Object.getOwnPropertyDescriptor;var U0=Object.getOwnPropertyNames;var F0=Object.getPrototypeOf,O0=Object.prototype.hasOwnProperty;var B0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var z0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of U0(t))!O0.call(i,s)&&s!==e&&qf(i,s,{get:()=>t[s],enumerable:!(n=N0(t,s))||n.enumerable});return i};var k0=(i,t,e)=>(e=i!=null?D0(F0(i)):{},z0(t||!i||!i.__esModule?qf(e,"default",{value:i,enumerable:!0}):e,i));var fm=B0((um,eh)=>{(function(i,t){typeof eh=="object"&&eh.exports?eh.exports=t():i.ADO_DIRECTOR=t()})(typeof globalThis<"u"?globalThis:um,function(){"use strict";var i={call:1,clap:1,offbeat:1,jump:1,wave:1,gesture:1},t={tunnel:0,kaleido:1,lasers:2,burst:3,eq:4},e={m:"flow"},n={m:"crowd"},s={m:"chart"},r={m:"lyric"},o=function(w){return{m:"vj",vj:w}},a={standby:{wall:e,strip:e,panel:e,riser:e,box:e},idle:{wall:e,strip:e,panel:e,riser:o(4),box:e},intro:{wall:o(1),strip:e,panel:o(4),riser:o(0),box:e},lyric:{wall:r,strip:e,panel:e,riser:r,box:e},lyric2:{wall:o(1),strip:e,panel:e,riser:r,box:e},calm:{wall:e,strip:e,panel:e,riser:r,box:e},sing:{wall:n,strip:o(4),panel:o(1),riser:r,box:e},chart:{wall:s,strip:o(4),panel:o(2),riser:s,box:o(3)},climax:{wall:n,strip:o(3),panel:o(3),riser:o(3),box:o(3)},gap:{wall:o(0),strip:o(4),panel:o(2),riser:o(4),box:e},outro:{wall:n,strip:e,panel:o(1),riser:o(4),box:e}},l=["wall","strip","panel","riser","box"],c=function(w,f){return(w%f+f)%f},h=function(w){var f=Math.imul((w|0)^2654435769,2246822507);return f^=f>>>13,f=Math.imul(f,3266489909),(f^f>>>16)>>>0};function d(w){if(!w)return"";if(w.listen)return"listen";var f=w.acts&&w.acts.length?w.acts[0]:"";return f==="clap"&&w.call&&String(w.call).indexOf("\u53CD\u62CD")>=0?"offbeat":f}function u(w,f,v){var y=w.lines[f],L=w.lines[f+1];return y.dur!=null?y.t+y.dur:L?Math.min(L.t,y.t+10):Math.min(v,y.t+6)}function p(w){return w.beat?{P:60/w.beat[0],b0:+w.beat[1]||0,bars:!!w.beat[2]}:null}function m(w){return function(f){if(!w)return f;var v=Math.round((f-w.b0)/w.P),y=w.b0+v*w.P;if(w.bars){var L=Math.round((f-w.b0)/(4*w.P))*4,E=w.b0+L*w.P;Math.abs(E-f)<=.75*w.P&&(y=E)}return Math.max(0,y)}}function _(w,f){var v=p(w),y=[];return f=f||1e9,w.lines.forEach(function(L,E){var D=d(L);if(i[D]){var O=u(w,E,f),q=y.length;if(v&&(D==="clap"||D==="offbeat"||D==="jump"||D==="wave"))for(var N=Math.ceil((L.t-v.b0)/v.P-.3),X=Math.floor((O-.05-v.b0)/v.P),z=N;z<=X&&y.length-q<64;z++)D==="offbeat"&&c(z,2)!==1||D==="wave"&&c(z,2)!==0||y.push({t:v.b0+z*v.P,kind:D,len:0,label:"",line:E,first:y.length===q});y.length===q&&y.push({t:L.t,kind:D,len:Math.max(0,Math.min(O-L.t,6)),label:D==="call"?String(L.call||""):"",line:E,first:!0})}}),y.sort(function(L,E){return L.t-E.t})}function x(w,f){f=f||{};var v=w.lines||[],y=v.length,L=p(w),E=m(L),D=y?u(w,y-1,1/0):0,O=f.dur>0?f.dur:y?D+6:60,q=function(At){return L?At*L.P:At*.5},N=L?Math.min(3,Math.max(1.5,q(4))):2,X=L?Math.max(3,q(8)):3.5,z=L?Math.max(6,q(16)):8,$=[];v.forEach(function(At,Ht){var Kt=d(At),I=u(w,Ht,O);i[Kt]?$.push({t0:Math.max(0,At.t-N),t1:I+.3,type:"chart",pri:3,line:Ht}):$.push({t0:At.t,t1:I,type:Kt==="sing"?"sing":Kt==="listen"||w.ballad?"calm":"lyric",pri:Kt==="sing"?2:1,line:Ht})}),w.climax!=null&&w.climax<O&&$.push({t0:w.climax,t1:Math.min(O,w.climax+Math.max(4,q(8))),type:"climax",pri:4,line:-1});var gt=[0,O];$.forEach(function(At){gt.push(Math.min(O,Math.max(0,At.t0)),Math.min(O,Math.max(0,At.t1)))}),gt.sort(function(At,Ht){return At-Ht});for(var et=y?v[0].t:O,B=[],C=0;C<gt.length-1;C++){var lt=gt[C],ht=gt[C+1];if(!(ht-lt<.001)){var j=(lt+ht)/2,tt=null;$.forEach(function(At){j>=At.t0&&j<At.t1&&(!tt||At.pri>tt.pri||At.pri===tt.pri&&At.t0>tt.t0)&&(tt=At)});var st=tt?tt.type:j<et?"intro":j>=D?"outro":"gap";B.push({t0:lt,t1:ht,type:st,line:tt?tt.line:-1,starts:tt&&tt.type!=="chart"&&tt.type!=="climax"&&Math.abs(lt-v[tt.line].t)<.001?[lt]:[]})}}var Tt=Math.max(2.5,q(4)),K=[];B.forEach(function(At){var Ht=K[K.length-1];if(Ht&&Ht.type===At.type){Ht.t1=At.t1,Ht.starts=Ht.starts.concat(At.starts);return}K.push({t0:At.t0,t1:At.t1,type:At.type,line:At.line,starts:At.starts.slice()})});var Ct=function(At){return At.type==="chart"||At.type==="climax"};for(C=1;C<K.length-1;C++)!Ct(K[C])&&K[C-1].type==="chart"&&K[C+1].type==="chart"&&K[C].t1-K[C].t0<Tt&&(K[C-1].t1=K[C+1].t1,K.splice(C,2),C--);var Ft=function(At){return At&&(At.type==="lyric"||At.type==="calm"||At.type==="sing")};for(C=0;C<K.length;C++){var yt=K[C];yt.type!=="gap"||yt.t1-yt.t0>=X||(Ft(K[C-1])?(K[C-1].t1=yt.t1,K.splice(C,1),C--):Ft(K[C+1])&&(K[C+1].t0=yt.t0,K.splice(C,1),C--))}for(C=1;C<K.length;C++)K[C].type===K[C-1].type&&K[C].type!=="climax"&&(K[C-1].t1=K[C].t1,K[C-1].starts=K[C-1].starts.concat(K[C].starts),K.splice(C,1),C--);for(var Wt=0,Xt=!0;Xt&&Wt<200;Wt++){for(Xt=!1,C=0;C<K.length;C++){var Nt=K[C];if(!(Ct(Nt)||Nt.t1-Nt.t0>=X||K.length===1)){var qt=K[C-1],ae=K[C+1];qt&&!Ct(qt)?(qt.t1=Nt.t1,qt.starts=qt.starts.concat(Nt.starts)):ae&&!Ct(ae)?(ae.t0=Nt.t0,ae.starts=Nt.starts.concat(ae.starts)):qt?qt.t1=Nt.t1:ae.t0=Nt.t0,K.splice(C,1),Xt=!0;break}}for(C=1;C<K.length;C++)K[C].type===K[C-1].type&&K[C].type!=="climax"&&(K[C-1].t1=K[C].t1,K[C-1].starts=K[C-1].starts.concat(K[C].starts),K.splice(C,1),C--,Xt=!0)}for(C=1;C<K.length;C++){var _e=E(K[C].t0);_e>K[C-1].t0+.2&&_e<K[C].t1-.2?(K[C-1].t1=_e,K[C].t0=_e):K[C].t0=K[C-1].t1}var Qt=[];K.forEach(function(At){if(Ct(At)||At.t1-At.t0<=z){Qt.push(ue(At,At.t0,At.t1,0));return}for(var Ht=At.starts.map(E).filter(function(Rt){return Rt>At.t0+X-.001&&Rt<At.t1-X+.001}),Kt=At.t0,I=0;At.t1-Kt>z;){var T=Ht.filter(function(Rt){return Rt>=Kt+X-.001&&Rt<=Kt+z+.001}),it=T.length?T[T.length-1]:E(Kt+z);if(it<=Kt+.5||At.t1-it<X*.75)break;Qt.push(ue(At,Kt,it,I++)),Kt=it}Qt.push(ue(At,Kt,At.t1,I))});function ue(At,Ht,Kt,I){return{t0:Ht,t1:Kt,type:At.type,line:At.line,part:I}}var ce=0,ye="",Ce=["pan","push","low"],Ae=[t.tunnel,t.lasers,t.eq,t.kaleido];Qt.forEach(function(At,Ht){var Kt,I,T="",it=(ce>>1)%2,Rt;if(At.type==="chart")Kt=I={m:"chart"};else if(At.type==="climax"){var Pt=$.some(function(Et){return Et.type==="chart"&&Et.t0<At.t1&&Et.t1>At.t0});Kt={m:"crowd"},I=Pt?{m:"chart"}:{m:"vj",vj:t.burst},T="crane"}else if(At.type==="sing")Rt={m:"crowd"},T=At.part%2?"pan":"crane",Kt=it?Rt:{m:"lyric"},I=it?{m:"lyric"}:Rt,ce++;else if(At.type==="lyric"||At.type==="calm")Rt=ce%2?{m:"vj",vj:At.type==="calm"?t.kaleido:Ae[(ce>>1)%4]}:{m:"crowd"},Kt=it?Rt:{m:"lyric"},I=it?{m:"lyric"}:Rt,ce++;else if(At.type==="outro")Kt={m:"crowd"},I={m:"vj",vj:t.eq},T="crane",At.part%2&&(Kt={m:"vj",vj:t.kaleido},I={m:"crowd"},T="pan");else{var Gt=At.type==="intro"?At.part%2?t.tunnel:t.kaleido:At.part%2?t.lasers:t.eq;Kt=At.part%2?{m:"crowd"}:{m:"vj",vj:Gt},I=At.part%2?{m:"vj",vj:Gt}:{m:"crowd"}}(Kt.m==="crowd"||I.m==="crowd")&&!T&&(T=Ce[h(Ht*31+ce)%3],T===ye&&(T=Ce[(Ce.indexOf(T)+1)%3])),T&&(ye=T);var Vt=Qt[Ht-1];At.tr=Vt?At.type==="climax"?"flash":At.type==="chart"?"glitch":Vt.type==="chart"||Vt.type==="climax"?"wipe":At.type==="calm"||w.ballad?"fade":ce%4===3?"wipe":"cut":"cut",At.L=Kt,At.R=I,At.cam=T,At.looks=a[At.type==="lyric"&&(ce>>1)%2?"lyric2":At.type]||a.idle});var Z=[],Se=Math.min(20,O*.15),Me=function(At){var Ht={sing:3,outro:2,gap:1.5,lyric:1,calm:1,intro:.5}[At.type]||0,Kt=(At.t0+At.t1)/2/O;return Ht+(Kt>.3&&Kt<.75?1:0)+Math.min(1,(At.t1-At.t0)/z)*.5},kt=Qt.map(function(At,Ht){return{s:At,idx:Ht}}).filter(function(At){var Ht=At.s;return Ht.type!=="climax"&&(Ht.L.m==="crowd"||Ht.R.m==="crowd")&&Ht.t1-Ht.t0>=Math.min(X,4)&&Ht.t0>=Se}).sort(function(At,Ht){return Me(Ht.s)-Me(At.s)||At.s.t0-Ht.s.t0});if(kt[0]&&Z.push(kt[0].idx),O>150){var Bt=kt.filter(function(At){return Math.abs(At.s.t0-kt[0].s.t0)>=60})[0];Bt&&Z.push(Bt.idx)}return Z.forEach(function(At){Qt[At].cam="you"}),{dur:O,segs:Qt,you:Z.sort(function(At,Ht){return At-Ht})}}function g(w,f){var v=w.segs,y=0,L=v.length-1;if(!v.length)return-1;if(f<v[0].t0)return 0;for(;y<L;){var E=y+L+1>>1;v[E].t0<=f?y=E:L=E-1}return y}var S=[{L:{m:"crowd"},R:{m:"vj",vj:t.kaleido},cam:"pan",tr:"cut"},{L:{m:"vj",vj:t.lasers},R:{m:"crowd"},cam:"low",tr:"wipe"},{L:{m:"crowd"},R:{m:"vj",vj:t.tunnel},cam:"crane",tr:"cut"},{L:{m:"vj",vj:t.eq},R:{m:"crowd"},cam:"push",tr:"glitch"}];function b(w){var f=Math.floor(w/8),v=S[c(f,S.length)];return{key:f,t0:f*8,t1:f*8+8,type:"idle",L:v.L,R:v.R,cam:v.cam,tr:v.tr,line:-1,looks:a.idle}}function M(){return{key:"standby",t0:0,t1:1/0,type:"standby",L:o(1),R:o(1),cam:"",tr:"fade",line:-1,looks:a.standby}}return{POP:i,VJ:t,LOOK:a,ROLES:l,lineEnd:u,kindOf:d,notes:_,plan:x,at:g,idle:b,standby:M}})});var Us={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nd=0,uu=1,Ud=2;var da=1,Fd=2,Zr=3,Xn=0,Yn=1,Xe=2,fs=0,Kr=1,tn=2,fu=3,du=4,Od=5;var nr=100,Bd=101,zd=102,kd=103,Gd=104,Vd=200,Hd=201,Wd=202,Xd=203,pu=204,mu=205,Yd=206,qd=207,Zd=208,Kd=209,$d=210,Jd=211,jd=212,Qd=213,tp=214,wl=0,Tl=1,Al=2,Lr=3,El=4,Cl=5,Rl=6,Pl=7,rc=0,ep=1,np=2,Zi=0,gu=1,xu=2,vu=3,pa=4,_u=5,yu=6,Mu=7;var Su=300,ir=301,$r=302,oc=303,ac=304,Mi=1e3,Xi=1001,Il=1002,Vn=1003,ip=1004;var ma=1005;var Hn=1006,lc=1007;var ds=1008;var ri=1009,bu=1010,wu=1011,Jr=1012,cc=1013,zi=1014,Ai=1015,ki=1016,hc=1017,uc=1018,sr=1020,Tu=35902,Au=35899,Eu=1021,Cu=1022,Gi=1023,cs=1026,ps=1027,fc=1028,dc=1029,Os=1030,pc=1031;var mc=1033,ga=33776,xa=33777,va=33778,_a=33779,gc=35840,xc=35841,vc=35842,_c=35843,yc=36196,Mc=37492,Sc=37496,bc=37488,wc=37489,ya=37490,Tc=37491,Ac=37808,Ec=37809,Cc=37810,Rc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,Oc=37819,Bc=37820,zc=37821,kc=36492,Gc=36494,Vc=36495,Hc=36283,Wc=36284,Ma=36285,Xc=36286;var Uo=2300,Ll=2301,Sl=2302,jh=2303,Qh=2400,tu=2401,eu=2402;var sp=3200;var jr=0,rp=1,ms="",Ze="srgb",Fo="srgb-linear",Oo="linear",rn="srgb";var bl=7680;var op=519,ap=512,lp=513,cp=514,Ru=515,hp=516,up=517,Pu=518,Iu=519,Lu=35044;var Du="300 es",yi=2e3,Dr=2001;function G0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=Bo("canvas");return i.style.display="block",i}var Zf={},Nr=null;function zo(...i){let t="THREE."+i.shift();Nr?Nr("log",t,...i):console.log(t,...i)}function dp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=dp(i);let t="THREE."+i.shift();if(Nr)Nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Re(...i){i=dp(i);let t="THREE."+i.shift();if(Nr)Nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Po(...i){let t=i.join(" ");t in Zf||(Zf[t]=!0,Ee(...i))}function pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mp={[wl]:wl,[Al]:Rl,[El]:El,[Lr]:Cl,[Tl]:Tl,[Rl]:Al,[Pl]:Pl,[Cl]:Lr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kf=1234567,Io=Math.PI/180,Ur=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Nu(i,t){return(i%t+t)%t}function H0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function W0(i,t,e){return i!==t?(e-i)/(t-i):0}function Lo(i,t,e){return(1-e)*i+e*t}function X0(i,t,e,n){return Lo(i,t,1-Math.exp(-e*n))}function Y0(i,t=1){return t-Math.abs(Nu(i,t*2)-t)}function q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Z0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function K0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $0(i,t){return i+Math.random()*(t-i)}function J0(i){return i*(.5-Math.random())}function j0(i){i!==void 0&&(Kf=i);let t=Kf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Q0(i){return i*Io}function tg(i){return i*Ur}function eg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ig(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(i,t){if(t.constructor===Float32Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ou(i,t){if(t.constructor===Float32Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gn={DEG2RAD:Io,RAD2DEG:Ur,generateUUID:gs,clamp:Ue,euclideanModulo:Nu,mapLinear:H0,inverseLerp:W0,lerp:Lo,damp:X0,pingpong:Y0,smoothstep:q0,smootherstep:Z0,randInt:K0,randFloat:$0,randFloatSpread:J0,seededRandom:j0,degToRad:Q0,radToDeg:tg,isPowerOfTwo:eg,ceilPowerOfTwo:ng,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:ig,normalize:Ou,denormalize:Fu},Hu=class Hu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hu.prototype.isVector2=!0;var te=Hu,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==p||h!==m){let x=l*u+c*p+h*m+d*_;x<0&&(u=-u,p=-p,m=-m,_=-_,x=-x);let g=1-a;if(x<.9995){let S=Math.acos(x),b=Math.sin(S);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b,l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,d=d*g+_*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+m*a,d=d*g+_*a;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*p-c*u,t[e+1]=l*m+h*u+c*d-a*p,t[e+2]=c*m+h*p+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wu=class Wu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ch.copy(this).projectOnVector(t),this.sub(Ch)}reflect(t){return this.sub(Ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wu.prototype.isVector3=!0;var H=Wu,Ch=new H,$f=new Sn,Xu=class Xu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],_=s[0],x=s[3],g=s[6],S=s[1],b=s[4],M=s[7],w=s[2],f=s[5],v=s[8];return r[0]=o*_+a*S+l*w,r[3]=o*x+a*b+l*f,r[6]=o*g+a*M+l*v,r[1]=c*_+h*S+d*w,r[4]=c*x+h*b+d*f,r[7]=c*g+h*M+d*v,r[2]=u*_+p*S+m*w,r[5]=u*x+p*b+m*f,r[8]=u*g+p*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rh.makeScale(t,e)),this}rotate(t){return Po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rh.makeRotation(-t)),this}translate(t,e){return Po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var Ie=Xu,Rh=new Ie,Jf=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:rn,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Ge=sg();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Bo("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rg=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var og=0,Ih=new H,Wn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=Hn,o=ds,a=Gi,l=ri,c=i.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=gs(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Su;Wn.DEFAULT_ANISOTROPY=1;var Yu=class Yu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],_=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+x)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(p+1)/2,w=(g+1)/2,f=(h+u)/4,v=(d+_)/4,y=(m+x)/4;return b>M&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=f/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=f/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-m)*(x-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yu.prototype.isVector4=!0;var je=Yu,Nl=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sc=class sc{constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,m,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,m,_,x)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,m,_,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=m,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,m=c*h,_=c*d;e[0]=u+_*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,m=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ag,t,lg)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),As.crossVectors(n,ui),As.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),As.crossVectors(n,ui)),As.normalize(),Za.crossVectors(ui,As),s[0]=As.x,s[4]=Za.x,s[8]=ui.x,s[1]=As.y,s[5]=Za.y,s[9]=ui.y,s[2]=As.z,s[6]=Za.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],_=n[6],x=n[10],g=n[14],S=n[3],b=n[7],M=n[11],w=n[15],f=s[0],v=s[4],y=s[8],L=s[12],E=s[1],D=s[5],O=s[9],q=s[13],N=s[2],X=s[6],z=s[10],$=s[14],gt=s[3],et=s[7],B=s[11],C=s[15];return r[0]=o*f+a*E+l*N+c*gt,r[4]=o*v+a*D+l*X+c*et,r[8]=o*y+a*O+l*z+c*B,r[12]=o*L+a*q+l*$+c*C,r[1]=h*f+d*E+u*N+p*gt,r[5]=h*v+d*D+u*X+p*et,r[9]=h*y+d*O+u*z+p*B,r[13]=h*L+d*q+u*$+p*C,r[2]=m*f+_*E+x*N+g*gt,r[6]=m*v+_*D+x*X+g*et,r[10]=m*y+_*O+x*z+g*B,r[14]=m*L+_*q+x*$+g*C,r[3]=S*f+b*E+M*N+w*gt,r[7]=S*v+b*D+M*X+w*et,r[11]=S*y+b*O+M*z+w*B,r[15]=S*L+b*q+M*$+w*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],m=t[3],_=t[7],x=t[11],g=t[15],S=l*p-c*u,b=a*p-c*d,M=a*u-l*d,w=o*p-c*h,f=o*u-l*h,v=o*d-a*h;return e*(_*S-x*b+g*M)-n*(m*S-x*w+g*f)+s*(m*b-_*w+g*v)-r*(m*M-_*f+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],m=t[12],_=t[13],x=t[14],g=t[15],S=e*a-n*o,b=e*l-s*o,M=e*c-r*o,w=n*l-s*a,f=n*c-r*a,v=s*c-r*l,y=h*_-d*m,L=h*x-u*m,E=h*g-p*m,D=d*x-u*_,O=d*g-p*_,q=u*g-p*x,N=S*q-b*O+M*D+w*E-f*L+v*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return t[0]=(a*q-l*O+c*D)*X,t[1]=(s*O-n*q-r*D)*X,t[2]=(_*v-x*f+g*w)*X,t[3]=(u*f-d*v-p*w)*X,t[4]=(l*E-o*q-c*L)*X,t[5]=(e*q-s*E+r*L)*X,t[6]=(x*M-m*v-g*b)*X,t[7]=(h*v-u*M+p*b)*X,t[8]=(o*O-a*E+c*y)*X,t[9]=(n*E-e*O-r*y)*X,t[10]=(m*f-_*M+g*S)*X,t[11]=(d*M-h*f-p*S)*X,t[12]=(a*L-o*D-l*y)*X,t[13]=(e*D-n*L+s*y)*X,t[14]=(_*b-m*w-x*S)*X,t[15]=(h*w-d*b+u*S)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,m=r*d,_=o*h,x=o*d,g=a*d,S=l*c,b=l*h,M=l*d,w=n.x,f=n.y,v=n.z;return s[0]=(1-(_+g))*w,s[1]=(p+M)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(p-M)*f,s[5]=(1-(u+g))*f,s[6]=(x+S)*f,s[7]=0,s[8]=(m+b)*v,s[9]=(x-S)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,h=1/a,d=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,e.setFromRotationMatrix(Ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===yi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Dr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===yi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Dr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sc.prototype.isMatrix4=!0;var Pe=sc,dr=new H,Ui=new Pe,ag=new H(0,0,0),lg=new H(1,1,1),As=new H,Za=new H,ui=new H,Qf=new Pe,td=new Sn,Si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cg=0,ed=new H,pr=new Sn,ns=new Pe,Ka=new H,yo=new H,hg=new H,ug=new Sn,nd=new H(1,0,0),id=new H(0,1,0),sd=new H(0,0,1),rd={type:"added"},fg={type:"removed"},mr={type:"childadded",child:null},Lh={type:"childremoved",child:null},ln=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Si,n=new Sn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ie}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(id,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(id,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(yo,Ka,this.up):ns.lookAt(Ka,yo,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(ns),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),mr.child=t,this.dispatchEvent(mr),mr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fg),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new H(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),g=this._getHandJoint(c,_);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=Nu(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dh(o,r,t+1/3),this.g=Dh(o,r,t),this.b=Dh(o,r,t-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ge.workingToColorSpace(jn.copy(this),t),Math.round(Ue(jn.r*255,0,255))*65536+Math.round(Ue(jn.g*255,0,255))*256+Math.round(Ue(jn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(jn.copy(this),e);let n=jn.r,s=jn.g,r=jn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(jn.copy(this),e),t.r=jn.r,t.g=jn.g,t.b=jn.b,t}getStyle(t=Ze){Ge.workingToColorSpace(jn.copy(this),t);let e=jn.r,n=jn.g,s=jn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL($a);let n=Lo(Es.h,$a.h,e),s=Lo(Es.s,$a.s,e),r=Lo(Es.l,$a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Zt;Zt.NAMES=gp;var Go=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new H,is=new H,Nh=new H,ss=new H,gr=new H,xr=new H,od=new H,Uh=new H,Fh=new H,Oh=new H,Bh=new je,zh=new je,kh=new je,as=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),is.subVectors(n,e),Nh.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(is),l=Fi.dot(Nh),c=is.dot(is),h=is.dot(Nh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bh.setScalar(0),zh.setScalar(0),kh.setScalar(0),Bh.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(zh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),is.subVectors(t,e),Fi.cross(is).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Fi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Uh.subVectors(t,n);let l=gr.dot(Uh),c=xr.dot(Uh);if(l<=0&&c<=0)return e.copy(n);Fh.subVectors(t,s);let h=gr.dot(Fh),d=xr.dot(Fh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(gr,o);Oh.subVectors(t,r);let p=gr.dot(Oh),m=xr.dot(Oh);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(xr,a);let x=h*m-p*d;if(x<=0&&d-h>=0&&p-m>=0)return od.subVectors(r,s),a=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(od,a);let g=1/(x+_+u);return o=_*g,a=u*g,e.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mo),ja.subVectors(this.max,Mo),vr.subVectors(t.a,Mo),_r.subVectors(t.b,Mo),yr.subVectors(t.c,Mo),Cs.subVectors(_r,vr),Rs.subVectors(yr,_r),Zs.subVectors(vr,yr);let e=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-Zs.z,Zs.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,Zs.z,0,-Zs.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-Zs.y,Zs.x,0];return!Gh(e,vr,_r,yr,ja)||(e=[1,0,0,0,1,0,0,0,1],!Gh(e,vr,_r,yr,ja))?!1:(Qa.crossVectors(Cs,Rs),e=[Qa.x,Qa.y,Qa.z],Gh(e,vr,_r,yr,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new H,new H,new H,new H,new H,new H,new H,new H],Oi=new H,Ja=new Yi,vr=new H,_r=new H,yr=new H,Cs=new H,Rs=new H,Zs=new H,Mo=new H,ja=new H,Qa=new H,Ks=new H;function Gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var En=new H,tl=new te,pg=0,Cn=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?Yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var Ho=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},mg=new Yi,So=new H,Vh=new H,hs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(Vh)),this.expandByPoint(So.copy(t.center).sub(Vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gg=0,_i=new Pe,Hh=new ln,Mr=new H,fi=new Yi,bo=new Yi,Gn=new H,dn=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Wo:Ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Gn.addVectors(fi.min,bo.min),fi.expandByPoint(Gn),Gn.addVectors(fi.max,bo.max),fi.expandByPoint(Gn)):(fi.expandByPoint(bo.min),fi.expandByPoint(bo.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gn.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),Gn.add(Mr)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new H,l[L]=new H;let h=new H,d=new H,u=new H,p=new te,m=new te,_=new te,x=new H,g=new H;function S(L,E,D){c[L]=c[E]=c[D]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,D),d.sub(h),u.sub(h),m.sub(p),_.sub(p);let O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(x.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(O),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(O),a[L].add(x),a[E].add(x),a[D].add(x),l[L].add(g),l[E].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,E=b.length;L<E;++L){let D=b[L],O=D.start,q=D.count;for(let N=O,X=O+q;N<X;N+=3)S(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new H,w=new H,f=new H,v=new H;function y(L){f.fromBufferAttribute(s,L),v.copy(f);let E=a[L];M.copy(E),M.sub(f.multiplyScalar(f.dot(E))).normalize(),w.crossVectors(v,E);let O=w.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,O)}for(let L=0,E=n.count;L<E;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new Cn(u,h,d)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ad(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ei=new H,Xo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyMatrix4(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.applyNormalMatrix(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ei.fromBufferAttribute(this,e),ei.transformDirection(t),this.setXYZ(e,ei.x,ei.y,ei.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.data.array)}},Wh=new H,xg=new H,vg=new Ie,di=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wh.subVectors(n,e).cross(xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vg.getNormalMatrix(t),s=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_g=0,bi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Kr,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pi=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sr,wo=new H,br=new H,wr=new H,Tr=new te,To=new te,xp=new Pe,el=new H,Ao=new H,nl=new H,ld=new te,Xh=new te,cd=new te,wi=class extends ln{constructor(t=new pi){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fl(e,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Xo(n,3,0,!1)),Sr.setAttribute("uv",new Xo(n,2,3,!1))}this.geometry=Sr,this.material=t,this.center=new te(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),xp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;il(el.set(-.5,-.5,0),wr,o,br,s,r),il(Ao.set(.5,-.5,0),wr,o,br,s,r),il(nl.set(.5,.5,0),wr,o,br,s,r),ld.set(0,0),Xh.set(1,0),cd.set(1,1);let a=t.ray.intersectTriangle(el,Ao,nl,!1,wo);if(a===null&&(il(Ao.set(-.5,.5,0),wr,o,br,s,r),Xh.set(0,1),a=t.ray.intersectTriangle(el,nl,Ao,!1,wo),a===null))return;let l=t.ray.origin.distanceTo(wo);l<t.near||l>t.far||e.push({distance:l,point:wo.clone(),uv:as.getInterpolation(wo,el,Ao,nl,ld,Xh,cd,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function il(i,t,e,n,s,r){Tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(To.x=r*Tr.x-s*Tr.y,To.y=s*Tr.x+r*Tr.y):To.copy(Tr),i.copy(t),i.x+=To.x,i.y+=To.y,i.applyMatrix4(xp)}var os=new H,Yh=new H,sl=new H,rl=new H,Is=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yh.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),rl.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sl),a=rl.dot(this.direction),l=-rl.dot(sl),c=rl.lengthSq(),h=Math.abs(1-o*o),d,u,p,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yh).addScaledVector(sl,u),p}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,_=e.y-o.y,x=e.z-o.z,g=n.x-o.x,S=n.y-o.y,b=n.z-o.z,M=Math.abs(l),w=Math.abs(c),f=Math.abs(h),v,y,L,E,D,O,q,N,X,z,$,gt;if(M>=w&&M>=f?(L=l,O=d,X=m,gt=g,l>=0?(v=c,y=h,E=u,D=p,q=_,N=x,z=S,$=b):(v=h,y=c,E=p,D=u,q=x,N=_,z=b,$=S)):w>=f?(L=c,O=u,X=_,gt=S,c>=0?(v=h,y=l,E=p,D=d,q=x,N=m,z=b,$=g):(v=l,y=h,E=d,D=p,q=m,N=x,z=g,$=b)):(L=h,O=p,X=x,gt=b,h>=0?(v=l,y=c,E=d,D=u,q=m,N=_,z=g,$=S):(v=c,y=l,E=u,D=d,q=_,N=m,z=S,$=g)),L===0)return null;let et=v/L,B=y/L,C=1/L,lt=E-et*O,ht=D-B*O,j=q-et*X,tt=N-B*X,st=z-et*gt,Tt=$-B*gt,K=st*tt-Tt*j,Ct=lt*Tt-ht*st,Ft=j*ht-tt*lt;if(s){if(K<0||Ct<0||Ft<0)return null}else if((K<0||Ct<0||Ft<0)&&(K>0||Ct>0||Ft>0))return null;let yt=K+Ct+Ft;if(yt===0)return null;let Wt=C*(K*O+Ct*X+Ft*gt);return(yt>0?Wt<0:Wt>0)?null:this.at(Wt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hd=new Pe,$s=new Is,ol=new hs,ud=new H,al=new H,ll=new H,cl=new H,qh=new H,hl=new H,fd=new H,ul=new H,oe=class extends ln{constructor(t=new dn,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(qh.fromBufferAttribute(d,t),o?hl.addScaledVector(qh,h):hl.addScaledVector(qh.sub(e),h))}e.add(hl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!(ol.containsPoint($s.origin)===!1&&($s.intersectSphere(ol,ud)===null||$s.origin.distanceToSquared(ud)>(t.far-t.near)**2))&&(hd.copy(r).invert(),$s.copy(t.ray).applyMatrix4(hd),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let x=u[m],g=o[x.materialIndex],S=Math.max(x.start,p.start),b=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let M=S,w=b;M<w;M+=3){let f=a.getX(M),v=a.getX(M+1),y=a.getX(M+2);s=fl(this,g,t,n,c,h,d,f,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=m,g=_;x<g;x+=3){let S=a.getX(x),b=a.getX(x+1),M=a.getX(x+2);s=fl(this,o,t,n,c,h,d,S,b,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let x=u[m],g=o[x.materialIndex],S=Math.max(x.start,p.start),b=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let M=S,w=b;M<w;M+=3){let f=M,v=M+1,y=M+2;s=fl(this,g,t,n,c,h,d,f,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=m,g=_;x<g;x+=3){let S=x,b=x+1,M=x+2;s=fl(this,o,t,n,c,h,d,S,b,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function yg(i,t,e,n,s,r,o,a){let l;if(t.side===Yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xn,a),l===null)return null;ul.copy(a),ul.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ul);return c<e.near||c>e.far?null:{distance:c,point:ul.clone(),object:i}}function fl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,al),i.getVertexPosition(l,ll),i.getVertexPosition(c,cl);let h=yg(i,t,e,n,al,ll,cl,fd);if(h){let d=new H;as.getBarycoord(fd,al,ll,cl,d),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,d,new te)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,d,new te)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};as.getNormal(al,ll,cl,u.normal),h.face=u,h.barycoord=d}return h}var js=class extends Wn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Vn,h=Vn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class extends Cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new Pe,dd=new Pe,dl=[],pd=new Yi,Mg=new Pe,Eo=new oe,Co=new hs,bn=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),pd.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Co.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),dd.multiplyMatrices(n,Ar),Eo.matrixWorld=dd,Eo.raycast(t,dl);for(let o=0,a=dl.length;o<a;o++){let l=dl[o];l.instanceId=r,l.object=this,e.push(l)}dl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,fc,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new hs,Sg=new te(.5,.5),pl=new H,qi=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],_=r[9],x=r[10],g=r[11],S=r[12],b=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,g-m,w-S).normalize(),s[1].setComponents(c+o,p+h,g+m,w+S).normalize(),s[2].setComponents(c+a,p+d,g+_,w+b).normalize(),s[3].setComponents(c-a,p-d,g-_,w-b).normalize(),n)s[4].setComponents(l,u,x,M).normalize(),s[5].setComponents(c-l,p-u,g-x,w-M).normalize();else if(s[4].setComponents(c-l,p-u,g-x,w-M).normalize(),e===yi)s[5].setComponents(c+l,p+u,g+x,w+M).normalize();else if(e===Dr)s[5].setComponents(l,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=Sg.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new Pe,Ol=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zr=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new Pe,nu=new Is,ml=new hs,gl=new H,Qs=class extends ln{constructor(t=new dn,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;gd.copy(s).invert(),nu.copy(t.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,_=p;m<_;m++){let x=c.getX(m);gl.fromBufferAttribute(d,x),xd(gl,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=u,_=p;m<_;m++)gl.fromBufferAttribute(d,m),xd(gl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xd(i,t,e,n,s,r,o){let a=nu.distanceSqToPoint(i);if(a<e){let l=new H;nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends Wn{constructor(t=[],e=ir,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cn=class extends Wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Wn{constructor(t,e,n=zi,s,r,o,a=Vn,l=Vn,c,h=cs,d=1){if(h!==cs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends us{constructor(t,e=zi,n=ir,s,r,o=Vn,a=Vn,l,c=cs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function m(_,x,g,S,b,M,w,f,v,y,L){let E=M/v,D=w/y,O=M/2,q=w/2,N=f/2,X=v+1,z=y+1,$=0,gt=0,et=new H;for(let B=0;B<z;B++){let C=B*D-q;for(let lt=0;lt<X;lt++){let ht=lt*E-O;et[_]=ht*S,et[x]=C*b,et[g]=N,c.push(et.x,et.y,et.z),et[_]=0,et[x]=0,et[g]=f>0?1:-1,h.push(et.x,et.y,et.z),d.push(lt/v),d.push(1-B/y),$+=1}}for(let B=0;B<y;B++)for(let C=0;C<v;C++){let lt=u+C+X*B,ht=u+C+X*(B+1),j=u+(C+1)+X*(B+1),tt=u+(C+1)+X*B;l.push(lt,ht,tt),l.push(ht,j,tt),gt+=6}a.addGroup(p,gt,L),p+=gt,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hn=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,_=[],x=n/2,g=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(p,2));function S(){let M=new H,w=new H,f=0,v=(e-t)/n;for(let y=0;y<=r;y++){let L=[],E=y/r,D=E*(e-t)+t;for(let O=0;O<=s;O++){let q=O/s,N=q*l+a,X=Math.sin(N),z=Math.cos(N);w.x=D*X,w.y=-E*n+x,w.z=D*z,d.push(w.x,w.y,w.z),M.set(X,v,z).normalize(),u.push(M.x,M.y,M.z),p.push(q,1-E),L.push(m++)}_.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){let E=_[L][y],D=_[L+1][y],O=_[L+1][y+1],q=_[L][y+1];(t>0||L!==0)&&(h.push(E,D,q),f+=3),(e>0||L!==r-1)&&(h.push(D,O,q),f+=3)}c.addGroup(g,f,0),g+=f}function b(M){let w=m,f=new te,v=new H,y=0,L=M===!0?t:e,E=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,x*E,0),u.push(0,E,0),p.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let N=O/s*l+a,X=Math.cos(N),z=Math.sin(N);v.x=L*z,v.y=x*E,v.z=L*X,d.push(v.x,v.y,v.z),u.push(0,E,0),f.x=X*.5+.5,f.y=z*.5*E+.5,p.push(f.x,f.y),m++}for(let O=0;O<s;O++){let q=w+O,N=D+O;M===!0?h.push(N,N+1,q):h.push(N+1,N,q),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ko=class i extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new te:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Pe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new te){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vd=new H,_d=new H,Zh=new Bu,Kh=new Bu,$h=new Bu,zl=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),c=_d);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),x<1e-4&&(x=_),Zh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,_,x),Kh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,_,x),$h.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,_,x)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Kh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),$h.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Zh.calc(l),Kh.calc(l),$h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function bg(i,t){let e=1-i;return e*e*t}function wg(i,t){return 2*(1-i)*i*t}function Tg(i,t){return i*i*t}function Do(i,t,e,n){return bg(i,t)+wg(i,e)+Tg(i,n)}function Ag(i,t){let e=1-i;return e*e*e*t}function Eg(i,t){let e=1-i;return 3*e*e*i*t}function Cg(i,t){return 3*(1-i)*i*i*t}function Rg(i,t){return i*i*i*t}function No(i,t,e,n,s){return Ag(i,t)+Eg(i,e)+Cg(i,n)+Rg(i,s)}var $o=class extends mi{constructor(t=new te,e=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends mi{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y),No(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends mi{constructor(t=new te,e=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new te){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends mi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends mi{constructor(t=new te,e=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new te){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends mi{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y),Do(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new te){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(yd(a,l.x,c.x,h.x,d.x),yd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new te().fromArray(s))}return this}},Md=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:zl,CubicBezierCurve:$o,CubicBezierCurve3:kl,EllipseCurve:kr,LineCurve:Jo,LineCurve3:Gl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Vl,SplineCurve:Qo}),Hl=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Md[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Md[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ta=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new te,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jo(this.currentPoint.clone(),new te(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new te(t,e),new te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new $o(this.currentPoint.clone(),new te(t,e),new te(n,s),new te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new kr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gr=class extends ta{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};function Pg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ug(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let p=i[u],m=i[u+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ea(r,o,e,a,l,c,0),o}function vp(i,t,e,n,s){let r;if(s===Yg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Sd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Sd(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(ia(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||Mn(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lg(i,n,s,r):Ig(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dg(tr(i),t),ea(i,t,e,n,s,r,2)):o===2&&Ng(i,t,e,n,s,r):ea(tr(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(Mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Ro(s,a,r,l,o,c,m.x,m.y)&&Mn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,p=Math.min(a,l,c),m=Math.min(h,d,u),_=Math.max(a,l,c),x=Math.max(h,d,u),g=iu(p,m,t,e,n),S=iu(_,x,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=g&&M&&M.z<=S;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&Ro(a,h,l,d,c,u,b.x,b.y)&&Mn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=_&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&Ro(a,h,l,d,c,u,M.x,M.y)&&Mn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&Ro(a,h,l,d,c,u,b.x,b.y)&&Mn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=S;){if(M.x>=p&&M.x<=_&&M.y>=m&&M.y<=x&&M!==s&&M!==o&&Ro(a,h,l,d,c,u,M.x,M.y)&&Mn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Dg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&yp(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function Ng(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hg(o,a)){let l=Mp(o,a);o=tr(o,o.next),l=tr(l,l.next),ea(o,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ug(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Vg(c))}s.sort(Fg);for(let r=0;r<s.length;r++)e=Og(s[r],e);return e}function Fg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Og(i,t){let e=Bg(i,t);if(!e)return t;let n=Mp(e,i);return tr(n,n.next),tr(e,e.next)}function Bg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&_p(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&zg(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function zg(i,t){return Mn(i.prev,i,t.prev)<0&&Mn(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gg(s)}function Gg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _p(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&_p(i,t,e,n,s,r,o,a)}function Hg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wg(i,t)&&(na(i,t)&&na(t,i)&&Xg(i,t)&&(Mn(i.prev,i,t.prev)||Mn(i,t.prev,t))||Vr(i,t)&&Mn(i.prev,i,i.next)>0&&Mn(t.prev,t,t.next)>0)}function Mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function yp(i,t,e,n){let s=vl(Mn(i,t,e)),r=vl(Mn(i,t,n)),o=vl(Mn(e,n,i)),a=vl(Mn(e,n,t));return!!(s!==r&&o!==a||s===0&&xl(i,e,t)||r===0&&xl(i,n,t)||o===0&&xl(e,i,n)||a===0&&xl(e,t,n))}function xl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vl(i){return i>0?1:i<0?-1:0}function Wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return Mn(i.prev,i,i.next)<0?Mn(i,t,i.next)>=0&&Mn(i,i.prev,t)>=0:Mn(i,t,i.prev)<0||Mn(i,i.next,t)<0}function Xg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mp(i,t){let e=su(i.i,i.x,i.y),n=su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sd(i,t,e,n){let s=su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function su(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ru=class{static triangulate(t,e,n=2){return Pg(t,e,n)}},Ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bd(t),wd(n,t);let o=t.length;e.forEach(bd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,wd(n,e[l]);let a=ru.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ne=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],m=[],_=[],x=[];for(let g=0;g<h;g++){let S=g*u-o;for(let b=0;b<c;b++){let M=b*d-r;m.push(M,-S,0),_.push(0,0,1),x.push(b/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let b=S+c*g,M=S+c*(g+1),w=S+1+c*(g+1),f=S+1+c*g;p.push(b,M,f),p.push(M,w,f)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var sa=class i extends dn{constructor(t=new Gr([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,m=u.holes;Ir.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,g=m.length;x<g;x++){let S=m[x];Ir.isClockWise(S)===!0&&(m[x]=S.reverse())}let _=Ir.triangulateShape(p,m);for(let x=0,g=m.length;x<g;x++){let S=m[x];p=p.concat(S)}for(let x=0,g=p.length;x<g;x++){let S=p[x];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let x=0,g=_.length;x<g;x++){let S=_[x],b=S[0]+d,M=S[1]+d,w=S[2]+d;n.push(b,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function qg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ra=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new H,u=new H,p=[],m=[],_=[],x=[];for(let g=0;g<=n;g++){let S=[],b=g/n,M=o+b*a,w=t*Math.cos(M),f=Math.sqrt(t*t-w*w),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let L=y/e,E=s+L*r;d.x=-f*Math.cos(E),d.y=w,d.z=f*Math.sin(E),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),x.push(L+v,1-b),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let b=h[g][S+1],M=h[g][S],w=h[g+1][S],f=h[g+1][S+1];(g!==0||o>0)&&p.push(b,M,f),(g!==n-1||l<Math.PI)&&p.push(M,w,f)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Td(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function Td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var Sp={clone:rr,merge:Qn},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wl=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dn=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var un=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xl=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},er=class extends bi{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Zt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-n;break;case eu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,l=2*n-e;break;case eu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,x=_*m,g=-u*x+2*u*_-u*m,S=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-p)*x+(1.5+p)*_+.5*m,M=p*x-p*_;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+S*o[c+w]+b*o[l+w]+M*o[d+w];return r}},Zl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Kl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$l=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),_=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*_+o[l+x]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let _=o[c+m],x=o[l+m],g=p*u+m*2,S=d[g],b=d[g+1],M=t*u+m*2,w=h[M],f=h[M+1],v=jg(n,e,S,w,s);r[m]=bp(v,_,b,f,x)}return r}};function bp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=bp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Jg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_l(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break;case jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Sl;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_l(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_l(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&V0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ll;var Ds=class extends gi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Uo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="color";var jl=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="number";var Ql=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},oa=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends gi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Uo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new ec,nc=class{constructor(t){this.manager=t!==void 0?t:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jh=new Pe,Cd=new H,Rd=new H,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yl=new H,Ml=new Sn,Wi=new H,ca=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yl,Ml,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yl,Ml,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Ml,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new H,Pd=new te,Id=new te,Ln=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Id),e.subVectors(Id,Pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ou=class extends la{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ha=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends la{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ti=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Rr=1,Yr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new Ln(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new Ln(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new Ln(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ic=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",Qg=new RegExp("["+ku+"]","g"),Gu="[^"+ku+"]",tx="[^"+ku.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",Gu),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ox=["material","materials","bones","map"],lu=class{constructor(t,e,n){let s=n||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=lu;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ub=new Float32Array(1);var Ld=new Pe,ua=class{constructor(t,e,n=0,s=1/0){this.ray=new Is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(t,e=!0,n=[]){return cu(t,this,n,e),n.sort(Dd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,n,e);return n.sort(Dd),n}};function Dd(i,t){return i.distance-t.distance}function cu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)cu(r[o],t,e,!0)}}var qr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qu=class qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var hu=qu;var fa=class extends Bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Vu(i,t,e,n){let s=ax(n);switch(e){case Eu:return i*t;case fc:return i*t/s.components*s.byteLength;case dc:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case Cu:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case mc:return i*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:case _c:return Math.max(i,16)*Math.max(t,8)/4;case gc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case Mc:case bc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:case ya:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kc:case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(i){switch(i){case ri:case bu:return{byteLength:1,components:1};case Jr:case wu:case ki:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case zi:case cc:case Ai:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<d.length;p++){let m=d[u],_=d[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,m=d.length;p<m;p++){let _=d[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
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
#endif`,fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ev=`#ifdef USE_ENVMAP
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,lv=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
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
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`#ifdef USE_MORPHTARGETS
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
#endif`,Av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform float backgroundBlurriness;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,E_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,D_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,F_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:hx,alphahash_pars_fragment:ux,alphamap_fragment:fx,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:vx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:bx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Cx,color_fragment:Rx,color_pars_fragment:Px,color_pars_vertex:Ix,color_vertex:Lx,common:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Fx,emissivemap_fragment:Ox,emissivemap_pars_fragment:Bx,colorspace_fragment:zx,colorspace_pars_fragment:kx,envmap_fragment:Gx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Hx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:ev,envmap_vertex:Xx,fog_vertex:Yx,fog_pars_vertex:qx,fog_fragment:Zx,fog_pars_fragment:Kx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Jx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Qx,lights_pars_begin:tv,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,lightprobes_pars_fragment:uv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:xv,map_particle_fragment:vv,map_particle_pars_fragment:_v,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Mv,morphinstance_vertex:Sv,morphcolor_vertex:bv,morphnormal_vertex:wv,morphtarget_pars_vertex:Tv,morphtarget_vertex:Av,normal_fragment_begin:Ev,normal_fragment_maps:Cv,normal_pars_fragment:Rv,normal_pars_vertex:Pv,normal_vertex:Iv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Fv,opaque_fragment:Ov,packing:Bv,premultiplied_alpha_fragment:zv,project_vertex:kv,dithering_fragment:Gv,dithering_pars_fragment:Vv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:Yv,shadowmap_vertex:qv,shadowmask_pars_fragment:Zv,skinbase_vertex:Kv,skinning_pars_vertex:$v,skinning_vertex:Jv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:f_,cube_vert:d_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:x_,distance_frag:v_,equirect_vert:__,equirect_frag:y_,linedashed_vert:M_,linedashed_frag:S_,meshbasic_vert:b_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:E_,meshmatcap_frag:C_,meshnormal_vert:R_,meshnormal_frag:P_,meshphong_vert:I_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:O_,points_frag:B_,shadow_vert:z_,shadow_frag:k_,sprite_vert:G_,sprite_frag:V_},re={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},$i={basic:{uniforms:Qn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Qn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Qn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Qn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Qn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Qn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Qn([re.points,re.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Qn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Qn([re.common,re.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Qn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Qn([re.sprite,re.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Qn([re.common,re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Qn([re.lights,re.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};$i.physical={uniforms:Qn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var qc={r:0,b:0,g:0},H_=new Pe,qp=new Ie;qp.set(-1,0,0,0,1,0,0,0,1);function W_(i,t,e,n,s,r){let o=new Zt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let M=S.backgroundBlurriness>0;b=t.get(b,M)}return b}function m(S){let b=!1,M=p(S);M===null?x(o,a):M&&M.isColor&&(x(M,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,b){let M=p(b);M&&M.isCubeTexture?(c===void 0&&(c=new oe(new ke(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:rr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,f,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qp),c.material.toneMapped=Ge.getTransfer(M.colorSpace)!==rn,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new Ne(2,2),new Fe({name:"BackgroundMaterial",uniforms:rr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(M.colorSpace)!==rn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,b){S.getRGB(qc,zu(i)),e.buffers.color.setClear(qc.r,qc.g,qc.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,x(o,a)},render:m,addToRenderList:_,dispose:g}}function X_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,O,q,N,X){let z=!1,$=d(D,N,q,O);r!==$&&(r=$,c(r.object)),z=p(D,N,q,X),z&&m(D,N,q,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(D,O,q,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,O,q,N){let X=N.wireframe===!0,z=n[O.id];z===void 0&&(z={},n[O.id]=z);let $=D.isInstancedMesh===!0?D.id:0,gt=z[$];gt===void 0&&(gt={},z[$]=gt);let et=gt[q.id];et===void 0&&(et={},gt[q.id]=et);let B=et[X];return B===void 0&&(B=u(l()),et[X]=B),B}function u(D){let O=[],q=[],N=[];for(let X=0;X<e;X++)O[X]=0,q[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:N,object:D,attributes:{},index:null}}function p(D,O,q,N){let X=r.attributes,z=O.attributes,$=0,gt=q.getAttributes();for(let et in gt)if(gt[et].location>=0){let C=X[et],lt=z[et];if(lt===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor)),C===void 0||C.attribute!==lt||lt&&C.data!==lt.data)return!0;$++}return r.attributesNum!==$||r.index!==N}function m(D,O,q,N){let X={},z=O.attributes,$=0,gt=q.getAttributes();for(let et in gt)if(gt[et].location>=0){let C=z[et];C===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(C=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(C=D.instanceColor));let lt={};lt.attribute=C,C&&C.data&&(lt.data=C.data),X[et]=lt,$++}r.attributes=X,r.attributesNum=$,r.index=N}function _(){let D=r.newAttributes;for(let O=0,q=D.length;O<q;O++)D[O]=0}function x(D){g(D,0)}function g(D,O){let q=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;q[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),X[D]!==O&&(i.vertexAttribDivisor(D,O),X[D]=O)}function S(){let D=r.newAttributes,O=r.enabledAttributes;for(let q=0,N=O.length;q<N;q++)O[q]!==D[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function b(D,O,q,N,X,z,$){$===!0?i.vertexAttribIPointer(D,O,q,X,z):i.vertexAttribPointer(D,O,q,N,X,z)}function M(D,O,q,N){_();let X=N.attributes,z=q.getAttributes(),$=O.defaultAttributeValues;for(let gt in z){let et=z[gt];if(et.location>=0){let B=X[gt];if(B===void 0&&(gt==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),gt==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let C=B.normalized,lt=B.itemSize,ht=t.get(B);if(ht===void 0)continue;let j=ht.buffer,tt=ht.type,st=ht.bytesPerElement,Tt=tt===i.INT||tt===i.UNSIGNED_INT||B.gpuType===cc;if(B.isInterleavedBufferAttribute){let K=B.data,Ct=K.isInterleavedBuffer===!0?K.stride:K.itemSize,Ft=B.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let yt=0;yt<et.locationSize;yt++)g(et.location+yt,K.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let yt=0;yt<et.locationSize;yt++)x(et.location+yt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let yt=0;yt<et.locationSize;yt++)b(et.location+yt,lt/et.locationSize,tt,C,Ct*st,(Ft+lt/et.locationSize*yt)*st,Tt)}else{if(B.isInstancedBufferAttribute){for(let K=0;K<et.locationSize;K++)g(et.location+K,B.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let K=0;K<et.locationSize;K++)x(et.location+K);i.bindBuffer(i.ARRAY_BUFFER,j);for(let K=0;K<et.locationSize;K++)b(et.location+K,lt/et.locationSize,tt,C,lt*st,lt/et.locationSize*K*st,Tt)}}else if($!==void 0){let C=$[gt];if(C!==void 0)switch(C.length){case 2:i.vertexAttrib2fv(et.location,C);break;case 3:i.vertexAttrib3fv(et.location,C);break;case 4:i.vertexAttrib4fv(et.location,C);break;default:i.vertexAttrib1fv(et.location,C)}}}}S()}function w(){L();for(let D in n){let O=n[D];for(let q in O){let N=O[q];for(let X in N){let z=N[X];for(let $ in z)h(z[$].object),delete z[$];delete N[X]}}delete n[D]}}function f(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let q in O){let N=O[q];for(let X in N){let z=N[X];for(let $ in z)h(z[$].object),delete z[$];delete N[X]}}delete n[D.id]}function v(D){for(let O in n){let q=n[O];for(let N in q){let X=q[N];if(X[D.id]===void 0)continue;let z=X[D.id];for(let $ in z)h(z[$].object),delete z[$];delete X[D.id]}}}function y(D){for(let O in n){let q=n[O],N=D.isInstancedMesh===!0?D.id:0,X=q[N];if(X!==void 0){for(let z in X){let $=X[z];for(let gt in $)h($[gt].object),delete $[gt];delete X[z]}delete q[N],Object.keys(q).length===0&&delete n[O]}}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:f,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:x,disableUnusedAttributes:S}}function Y_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Gi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ri&&v!==Ai&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),f=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:f}}function Z_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,_=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let S=r?0:n,b=S*4,M=g.clippingState||null;l.value=M,M=h(m,u,b,p);for(let w=0;w!==b;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,m){let _=d!==null?d.length:0,x=null;if(_!==0){if(x=l.value,m!==!0||x===null){let g=p+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,M=p;b!==_;++b,M+=4)o.copy(d[b]).applyMatrix4(S,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var wa=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:fs});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=Hn),new Yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tp=256,K_=3,$_=20,Zp=256,Kp=16,J_=3,j_=new H,Q_=new Zt,Kc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new oe(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=j_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Q_));let x=new Yr(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tp,Uu(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===$r?this._setSize(t.image.length===0?Tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ap(t,!1,!1),n=Math.log2(t)-K_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ap(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ep()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ty(),this._integrationMaterial=ey());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-J_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Zp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ap(i,t,e){return new wa(i,{minFilter:ds,generateMipmaps:t,type:ki,colorSpace:Fo,depthBuffer:e})}function Ta(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:Yn,blending:fs,depthTest:!1,depthWrite:!1})}function ty(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function ey(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function ny(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function Ep(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cp(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===oc||p===ac)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new wa(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===oc||p===ac,_=p===ir||p===$r;if(m||_){let x=e.get(u),g=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Kc(i)),x=m?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let S=u.image;return m&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new Kc(i)),x=m?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,p){return p===oc?u.mapping=ir:p===ac&&(u.mapping=$r),u}function l(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function sy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Po("WebGLRenderer: "+n+" extension not supported."),s}}}function ry(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function d(m){let _=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let S=_!==null?_.array.length:x.array.length/3-1,b=x.count>=65535?Wo:Ho,M=new b(Math.ceil(S/3)*6,1),w=M.array;if(_!==null){let v=_.array;g=_.version;for(let y=0,L=0;y<S;y+=3){let E=v[y+0],D=v[y+1],O=v[y+2];w[L++]=E,w[L++]=D,w[L++]=D,w[L++]=O,w[L++]=O,w[L++]=E}}else{g=x.version;for(let v=0,y=0;v<S;v+=3){let L=v+0,E=v+1,D=v+2;w[y++]=L,w[y++]=E,w[y++]=E,w[y++]=D,w[y++]=D,w[y++]=L}}M.version=g;let f=r.get(m);f&&t.remove(f),r.set(m,M)}function u(m){let _=r.get(m);if(_){let x=m.index;x!==null&&_.version<x.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function oy(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ay(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ly(i,t,e){let n=new WeakMap,s=new je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let f=new Float32Array(M*w*4*d),v=new ko(f,M,w,d);v.type=Ai,v.needsUpdate=!0;let y=b*4;for(let E=0;E<d;E++){let D=x[E],O=g[E],q=S[E],N=M*w*4*E;for(let X=0;X<D.count;X++){let z=X*y;p===!0&&(s.fromBufferAttribute(D,X),f[N+z+0]=s.x,f[N+z+1]=s.y,f[N+z+2]=s.z,f[N+z+3]=0),m===!0&&(s.fromBufferAttribute(O,X),f[N+z+4]=s.x,f[N+z+5]=s.y,f[N+z+6]=s.z,f[N+z+7]=0),_===!0&&(s.fromBufferAttribute(q,X),f[N+z+8]=s.x,f[N+z+9]=s.y,f[N+z+10]=s.z,f[N+z+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new te(M,w)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function cy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var hy={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function uy(i,t,e,n,s,r){let o=new ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dn;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,d),p=new ha(-1,1,1,-1,0,1),m=null,_=null,x=!1,g,S=null,b=[],M=!1;this.setSize=function(w,f){o.setSize(w,f),a!==null&&a.setSize(w,f),l!==null&&l.setSize(w,f);for(let v=0;v<b.length;v++){let y=b[v];y.setSize&&y.setSize(w,f)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;let f=o.width,v=o.height;b.length>0&&a===null&&(a=new ni(f,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new ni(f,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&b.some(L=>L.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new us(f,v),r===!0&&(c.format=ps,c.type=sr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let L=0;L<b.length;L++){let E=b[L];E.setSize&&E.setSize(f,v),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,f){if(x||w.toneMapping===Zi&&b.length===0)return!1;if(S=f,f!==null){let v=f.width,y=f.height;(o.width!==v||o.height!==y)&&this.setSize(v,y)}return M===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Zi,!0},this.hasRenderPass=function(){return M},this.end=function(w,f){w.toneMapping=g,x=!0;let v=o,y=a;for(let L=0;L<b.length;L++){let E=b[L];E.enabled!==!1&&(E.render(w,y,v,f),E.needsSwap!==!1&&(v=y,y=y===a?l:a))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,d.defines={},Ge.getTransfer(m)===rn&&(d.defines.SRGB_TRANSFER="");let L=hy[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(S),w.render(u,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var $p=new Wn,Jp=new us(1,1),jp=new qo(1),Qp=new ko,tm=new Ul,em=new Yo,Rp=[],Pp=[],Ip=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jc(i,t){let e=Pp[t];e===void 0&&(e=new Int32Array(t),Pp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Nn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function gy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Dp.set(n),i.uniformMatrix2fv(this.addr,!1,Dp),Un(e,n)}}function xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Lp.set(n),i.uniformMatrix3fv(this.addr,!1,Lp),Un(e,n)}}function vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Nn(e,n))return;Ip.set(n),i.uniformMatrix4fv(this.addr,!1,Ip),Un(e,n)}}function _y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function by(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Nn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Nn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Nn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function jc(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function Ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jc(Jp):r=$p,e.setTexture2D(t||r,s)}function Cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tm,s)}function Ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jc(jp):r=em,e.setTextureCube(t||r,s)}function Py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qp,s)}function Iy(i){switch(i){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return vy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return by;case 36294:return wy;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(i,t){i.uniform1fv(this.addr,t)}function Dy(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function Ny(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function Uy(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function Fy(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Oy(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function By(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zy(i,t){i.uniform1iv(this.addr,t)}function ky(i,t){i.uniform2iv(this.addr,t)}function Gy(i,t){i.uniform3iv(this.addr,t)}function Vy(i,t){i.uniform4iv(this.addr,t)}function Hy(i,t){i.uniform1uiv(this.addr,t)}function Wy(i,t){i.uniform2uiv(this.addr,t)}function Xy(i,t){i.uniform3uiv(this.addr,t)}function Yy(i,t){i.uniform4uiv(this.addr,t)}function qy(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jc(Jp):o=$p;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Zy(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tm,r[o])}function Ky(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jc(jp):o=em;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function $y(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qp,r[o])}function Jy(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Fy;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return ky;case 35668:case 35672:return Gy;case 35669:case 35673:return Vy;case 5125:return Hy;case 36294:return Wy;case 36295:return Xy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return $y}}var $u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iy(e.type)}},Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Np(i,t){i.seq.push(t),i.map[t.id]=t}function jy(i,t,e){let n=i.name,s=n.length;for(Zu.lastIndex=0;;){let r=Zu.exec(n),o=Zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Np(e,c===void 0?new $u(a,i,t):new Ju(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ju(a),Np(e,d)),e=d}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);jy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qy=37297,t1=0;function e1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Fp=new Ie;function n1(i){Ge._getMatrix(Fp,Ge.workingColorSpace,i);let t=`mat3( ${Fp.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Oo:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Op(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e1(i.getShaderSource(t),a)}else return r}function i1(i,t){let e=n1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s1={[gu]:"Linear",[xu]:"Reinhard",[vu]:"Cineon",[pa]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[_u]:"Custom"};function r1(i,t){let e=s1[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zc=new H;function o1(){Ge.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),t=Zc.y.toFixed(4),e=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function l1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ba(i){return i!==""}function Bp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(i){return i.replace(h1,u1)}function u1(i,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qu(e)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(f1,d1)}function d1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var p1={[da]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function m1(i){return p1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g1={[$r]:"ENVMAP_MODE_REFRACTION"};function x1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[rc]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};function _1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x1(e),d=_1(e),u=a1(e),p=l1(r),m=s.createProgram(),_,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),x.length>0&&(x+=`
`)):(_=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),x=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Zi?r1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,i1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=Qu(o),o=Bp(o,e),o=zp(o,e),a=Qu(a),a=Bp(a,e),a=zp(a,e),o=kp(o),a=kp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=g+_+o,b=g+x+a,M=Up(s,s.VERTEX_SHADER,S),w=Up(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function f(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(w)||"",N=D.trim(),X=O.trim(),z=q.trim(),$=!0,gt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,w);else{let et=Op(s,M,"vertex"),B=Op(s,w,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+et+`
`+B)}else N!==""?Ee("WebGLProgram: Program Info Log:",N):(X===""||z==="")&&(gt=!1);gt&&(E.diagnostics={runnable:$,programLog:N,vertexShader:{log:X,prefix:_},fragmentShader:{log:z,prefix:x}})}s.deleteShader(M),s.deleteShader(w),v=new Qr(s,m),y=c1(s,m)}let v;this.getUniforms=function(){return v===void 0&&f(this),v};let y;this.getAttributes=function(){return y===void 0&&f(this),y};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,Qy)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var M1=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ef(t),e.set(t,n)),n}},ef=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function S1(i){return i===Os||i===ya||i===Ma}function b1(i,t,e,n,s,r){let o=new Or,a=new tf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,L,E,D,O){let q=E.fog,N=D.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=t.get(v.envMap||X,z),gt=u[v.type],et=n.precision;v.precision!==null&&(et=n.getMaxPrecision(v.precision),et!==v.precision&&Ee("WebGLProgram.getParameters:",v.precision,"not supported, using",et,"instead."));let B=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,C=B!==void 0?B.length:0,lt=0;N.morphAttributes.position!==void 0&&(lt=1),N.morphAttributes.normal!==void 0&&(lt=2),N.morphAttributes.color!==void 0&&(lt=3);let ht,j,tt,st;if(gt){let k=$i[gt];ht=k.vertexShader,j=k.fragmentShader}else{ht=v.vertexShader,j=v.fragmentShader;let k=a.getVertexShaderStage(v),ut=a.getFragmentShaderStage(v);a.update(v,k,ut),tt=k.id,st=ut.id}let Tt=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Ct=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,yt=!!v.map,Wt=!!v.matcap,Xt=!!$,Nt=Xt&&$.isPMREMTexture===!0,qt=!!v.aoMap,ae=!!v.lightMap,_e=!!v.bumpMap&&v.wireframe===!1,Qt=!!v.normalMap,ue=!!v.displacementMap,ce=!!v.emissiveMap,ye=!!v.metalnessMap,Ce=!!v.roughnessMap,Ae=v.anisotropy>0,Z=v.clearcoat>0,Se=v.diffuseRoughness>0,Me=v.dispersion>0,kt=v.retroreflectivity>0,Bt=v.iridescence>0,At=v.sheen>0,Ht=v.transmission>0,Kt=Ae&&!!v.anisotropyMap,I=Z&&!!v.clearcoatMap,T=Z&&!!v.clearcoatNormalMap,it=Z&&!!v.clearcoatRoughnessMap,Rt=Se&&!!v.diffuseRoughnessMap,Pt=Bt&&!!v.iridescenceMap,Gt=Bt&&!!v.iridescenceThicknessMap,Vt=At&&!!v.sheenColorMap,Et=At&&!!v.sheenRoughnessMap,It=!!v.specularMap,Yt=!!v.specularColorMap,Y=!!v.specularIntensityMap,Lt=Ht&&!!v.transmissionMap,Q=Ht&&!!v.thicknessMap,P=!!v.gradientMap,F=!!v.alphaMap,W=v.alphaTest>0,pt=!!v.alphaHash,at=!!v.extensions,ot=Zi;v.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let xt=Nt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,G={shaderID:gt,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:j,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:et,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&D.instanceColor!==null,instancingMorph:Ct&&D.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:yt,matcap:Wt,envMap:Xt,envMapMode:Xt&&$.mapping,envMapPMREM:Nt,envMapMaxLod:Nt?xt.length-1:null,envMapSize:Nt?xt[0].width:null,aoMap:qt,lightMap:ae,bumpMap:_e,normalMap:Qt,displacementMap:ue,emissiveMap:ce,normalMapObjectSpace:Qt&&v.normalMapType===rp,normalMapTangentSpace:Qt&&v.normalMapType===jr,packedNormalMap:Qt&&v.normalMapType===jr&&S1(v.normalMap.format),metalnessMap:ye,roughnessMap:Ce,anisotropy:Ae,anisotropyMap:Kt,clearcoat:Z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:it,diffuseRoughness:Se,diffuseRoughnessMap:Rt,dispersion:Me,retroreflection:kt,iridescence:Bt,iridescenceMap:Pt,iridescenceThicknessMap:Gt,sheen:At,sheenColorMap:Vt,sheenRoughnessMap:Et,specularMap:It,specularColorMap:Yt,specularIntensityMap:Y,transmission:Ht,transmissionMap:Lt,thicknessMap:Q,gradientMap:P,opaque:v.transparent===!1&&v.blending===Kr&&v.alphaToCoverage===!1,alphaMap:F,alphaTest:W,alphaHash:pt,combine:v.combine,mapUv:yt&&p(v.map.channel),aoMapUv:qt&&p(v.aoMap.channel),lightMapUv:ae&&p(v.lightMap.channel),bumpMapUv:_e&&p(v.bumpMap.channel),normalMapUv:Qt&&p(v.normalMap.channel),displacementMapUv:ue&&p(v.displacementMap.channel),emissiveMapUv:ce&&p(v.emissiveMap.channel),metalnessMapUv:ye&&p(v.metalnessMap.channel),roughnessMapUv:Ce&&p(v.roughnessMap.channel),anisotropyMapUv:Kt&&p(v.anisotropyMap.channel),clearcoatMapUv:I&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:Pt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Et&&p(v.sheenRoughnessMap.channel),specularMapUv:It&&p(v.specularMap.channel),specularColorMapUv:Yt&&p(v.specularColorMap.channel),specularIntensityMapUv:Y&&p(v.specularIntensityMap.channel),transmissionMapUv:Lt&&p(v.transmissionMap.channel),thicknessMapUv:Q&&p(v.thicknessMap.channel),alphaMapUv:F&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Qt||Ae),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(yt||F),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Qt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:lt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:O.filter(k=>k.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:yt&&v.map.isVideoTexture===!0&&Ge.getTransfer(v.map.colorSpace)===rn,decodeVideoTextureEmissive:ce&&v.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(v.emissiveMap.colorSpace)===rn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xe,flipSided:v.side===Yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:at&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&v.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return G.vertexUv1s=l.has(1),G.vertexUv2s=l.has(2),G.vertexUv3s=l.has(3),l.clear(),G}function _(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)y.push(L),y.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(x(y,v),g(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function x(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){let y=u[v.type],L;if(y){let E=$i[y];L=Sp.clone(E.uniforms)}else L=v.uniforms;return L}function b(v,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new y1(i,y,v,s),c.push(L),h.set(y,L)),L}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function f(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:f}}function w1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,_,x,g){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},i[t]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=m,S.materialVariant=o(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=x,S.group=g),t++,S}function l(u,p,m,_,x,g,S){S.reversedDepth===!0&&(x=-x);let b=a(u,p,m,_,x,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,p,m,_,x,g){let S=a(u,p,m,_,x,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,p){e.length>1&&e.sort(u||T1),n.length>1&&n.sort(p||Vp),s.length>1&&s.sort(p||Vp)}function d(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function A1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hp,i.set(n,[o])):s>=r.length?(o=new Hp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function E1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Zt};break;case"SpotLight":e={position:new H,direction:new H,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R1=0;function P1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I1(i){let t=new E1,e=C1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Pe,o=new Pe;function a(c){let h=0,d=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let p=0,m=0,_=0,x=0,g=0,S=0,b=0,M=0,w=0,f=0,v=0,y=0,L=0,E=0;c.sort(P1);for(let O=0,q=c.length;O<q;O++){let N=c[O],X=N.color,z=N.intensity,$=N.distance,gt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Os?gt=N.shadow.map.texture:gt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=X.r*z,d+=X.g*z,u+=X.b*z;else if(N.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(N.sh.coefficients[et],z);E++}else if(N.isSunLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,C=e.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[m]=C,n.sunShadowMap[m]=gt;let lt=B.getViewportCount();for(let ht=0;ht<lt;ht++)n.sunShadowMatrix[_+ht]=B.getMatrix(ht),n.sunShadowCascade[_+ht]=B._cascadeData[ht];_+=lt,m++}n.sun[p]=et,p++}else if(N.isDirectionalLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,C=e.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize=B.mapSize,n.directionalShadow[x]=C,n.directionalShadowMap[x]=gt,n.directionalShadowMatrix[x]=N.shadow.matrix,w++}n.directional[x]=et,x++}else if(N.isSpotLight){let et=t.get(N);et.position.setFromMatrixPosition(N.matrixWorld),et.color.copy(X).multiplyScalar(z),et.distance=$,et.coneCos=Math.cos(N.angle),et.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),et.decay=N.decay,n.spot[S]=et;let B=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,B.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[S]=B.matrix,N.castShadow){let C=e.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize=B.mapSize,n.spotShadow[S]=C,n.spotShadowMap[S]=gt,v++}S++}else if(N.isRectAreaLight){let et=t.get(N);et.color.copy(X).multiplyScalar(z),et.halfWidth.set(N.width*.5,0,0),et.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=et,b++}else if(N.isPointLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),et.distance=N.distance,et.decay=N.decay,N.castShadow){let B=N.shadow,C=e.get(N);C.shadowIntensity=B.intensity,C.shadowBias=B.bias,C.shadowNormalBias=B.normalBias,C.shadowRadius=B.radius,C.shadowMapSize=B.mapSize,C.shadowCameraNear=B.camera.near,C.shadowCameraFar=B.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=gt,n.pointShadowMatrix[g]=N.shadow.matrix,f++}n.point[g]=et,g++}else if(N.isHemisphereLight){let et=t.get(N);et.skyColor.copy(N.color).multiplyScalar(z),et.groundColor.copy(N.groundColor).multiplyScalar(z),n.hemi[M]=et,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==p||D.directionalLength!==x||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==b||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==w||D.numPointShadows!==f||D.numSpotShadows!==v||D.numSpotMaps!==y||D.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=x,n.spot.length=S,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=f,n.pointShadowMap.length=f,n.pointShadowMatrix.length=f,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=E,D.sunLength=p,D.directionalLength=x,D.pointLength=g,D.spotLength=S,D.rectAreaLength=b,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=w,D.numPointShadows=f,D.numSpotShadows=v,D.numSpotMaps=y,D.numLightProbes=E,n.version=R1++)}function l(c,h){let d=0,u=0,p=0,m=0,_=0,x=0,g=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let M=c[S];if(M.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Wp(i){let t=new I1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function L1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wp(i),t.set(s,[a])):r>=o.length?(a=new Wp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`,U1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],F1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Xp=new Pe,Sa=new H,Ku=new H;function O1(i,t,e){let n=new qi,s=new te,r=new te,o=new je,a=new Xl,l=new Yl,c={},h=e.maxTextureSize,d={[Xn]:Yn,[Yn]:Xn,[Xe]:Xe},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:D1,fragmentShader:N1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oe(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let g=this.type;this.render=function(f,v,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||f.length===0)return;this.type===Fd&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let L=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(fs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=g!==this.type;q&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=f.length;N<X;N++){let z=f[N],$=z.shadow;if($===void 0){Ee("WebGLShadowMap:",z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let gt=$.getFrameExtents();s.multiply(gt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,$.mapSize.y=r.y));let et=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=et,$.map===null||q===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Zr){if(z.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ni(s.x,s.y,{format:Os,type:ki,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),$.map.texture.name=z.name+".shadowMap",$.map.depthTexture=new us(s.x,s.y,Ai),$.map.depthTexture.name=z.name+".shadowMapDepth",$.map.depthTexture.format=cs,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Vn,$.map.depthTexture.magFilter=Vn}else z.isPointLight?($.map=new wa(s.x),$.map.depthTexture=new qo(s.x,zi)):($.map=new ni(s.x,s.y),$.map.depthTexture=new us(s.x,s.y,zi)),$.map.depthTexture.name=z.name+".shadowMap",$.map.depthTexture.format=cs,this.type===da?($.map.depthTexture.compareFunction=et?Pu:Ru,$.map.depthTexture.minFilter=Hn,$.map.depthTexture.magFilter=Hn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Vn,$.map.depthTexture.magFilter=Vn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let B=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();z.isPointLight!==!0&&$.updateMatrices(z,y);let C=($.camera.layers.mask&4294967294)!==0?$.camera.layers:y.layers;for(let lt=0;lt<B;lt++){let ht=$.getCamera(lt);if(z.isPointLight){let j=$.camera,tt=$.matrix,st=z.distance||j.far;st!==j.far&&(j.far=st,j.updateProjectionMatrix()),Sa.setFromMatrixPosition(z.matrixWorld),j.position.copy(Sa),Ku.copy(j.position),Ku.add(U1[lt]),j.up.copy(F1[lt]),j.lookAt(Ku),j.updateMatrixWorld(),tt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Xp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Xp,j.coordinateSystem,j.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,lt),i.clear();else{lt===0&&(i.setRenderTarget($.map),i.clear());let j=$.getViewport(lt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(o)}n=$.getFrustum(lt),M(v,y,ht,z,C,this.type)}$.isPointLightShadow!==!0&&this.type===Zr&&S($,y),$.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(L,E,D)};function S(f,v){let y=t.update(_);u.defines.VSM_SAMPLES!==f.blurSamples&&(u.defines.VSM_SAMPLES=f.blurSamples,p.defines.VSM_SAMPLES=f.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),f.mapPass===null?f.mapPass=new ni(s.x,s.y,{format:Os,type:ki}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),u.uniforms.shadow_pass.value=f.map.depthTexture,u.uniforms.resolution.value.set(f.map.width,f.map.height),u.uniforms.radius.value=f.radius,i.setRenderTarget(f.mapPass),i.clear(),i.renderBufferDirect(v,null,y,u,_,null),p.uniforms.shadow_pass.value=f.mapPass.texture,p.uniforms.resolution.value.set(f.map.width,f.map.height),p.uniforms.radius.value=f.radius,i.setRenderTarget(f.map),i.clear(),i.renderBufferDirect(v,null,y,p,_,null)}function b(f,v,y,L){let E=null,D=y.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(D!==void 0)E=D;else if(E=y.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=E.uuid,q=v.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let X=N[q];X===void 0&&(X=E.clone(),N[q]=X,v.addEventListener("dispose",w)),E=X}if(E.visible=v.visible,E.wireframe=v.wireframe,L===Zr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:d[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=y}return E}function M(f,v,y,L,E,D){if(f.visible===!1)return;if(f.layers.test(E)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&D===Zr)&&(!f.frustumCulled||f.intersectsFrustum(n))){f.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,f.matrixWorld);let N=t.update(f),X=f.material;if(Array.isArray(X)){let z=N.groups;for(let $=0,gt=z.length;$<gt;$++){let et=z[$],B=X[et.materialIndex];if(B&&B.visible){let C=b(f,B,L,D);f.onBeforeShadow(i,f,v,y,N,C,et),i.renderBufferDirect(y,null,N,C,f,et),f.onAfterShadow(i,f,v,y,N,C,et)}}}else if(X.visible){let z=b(f,X,L,D);f.onBeforeShadow(i,f,v,y,N,z,null),i.renderBufferDirect(y,null,N,z,f,null),f.onAfterShadow(i,f,v,y,N,z,null)}}let q=f.children;for(let N=0,X=q.length;N<X;N++)M(q[N],v,y,L,E,D)}function w(f){f.target.removeEventListener("dispose",w);for(let y in c){let L=c[y],E=f.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function B1(i,t){function e(){let Y=!1,Lt=new je,Q=null,P=new je(0,0,0,0);return{setMask:function(F){Q!==F&&!Y&&(i.colorMask(F,F,F,F),Q=F)},setLocked:function(F){Y=F},setClear:function(F,W,pt,at,ot){ot===!0&&(F*=at,W*=at,pt*=at),Lt.set(F,W,pt,at),P.equals(Lt)===!1&&(i.clearColor(F,W,pt,at),P.copy(Lt))},reset:function(){Y=!1,Q=null,P.set(-1,0,0,0)}}}function n(){let Y=!1,Lt=!1,Q=null,P=null,F=null;return{setReversed:function(W){if(Lt!==W){let pt=t.get("EXT_clip_control");W?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),Lt=W;let at=F;F=null,this.setClear(at)}},getReversed:function(){return Lt},setTest:function(W){W?K(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(W){Q!==W&&!Y&&(i.depthMask(W),Q=W)},setFunc:function(W){if(Lt&&(W=mp[W]),P!==W){switch(W){case wl:i.depthFunc(i.NEVER);break;case Tl:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}P=W}},setLocked:function(W){Y=W},setClear:function(W){F!==W&&(F=W,Lt&&(W=1-W),i.clearDepth(W))},reset:function(){Y=!1,Q=null,P=null,F=null,Lt=!1}}}function s(){let Y=!1,Lt=null,Q=null,P=null,F=null,W=null,pt=null,at=null,ot=null;return{setTest:function(xt){Y||(xt?K(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(xt){Lt!==xt&&!Y&&(i.stencilMask(xt),Lt=xt)},setFunc:function(xt,G,k){(Q!==xt||P!==G||F!==k)&&(i.stencilFunc(xt,G,k),Q=xt,P=G,F=k)},setOp:function(xt,G,k){(W!==xt||pt!==G||at!==k)&&(i.stencilOp(xt,G,k),W=xt,pt=G,at=k)},setLocked:function(xt){Y=xt},setClear:function(xt){ot!==xt&&(i.clearStencil(xt),ot=xt)},reset:function(){Y=!1,Lt=null,Q=null,P=null,F=null,W=null,pt=null,at=null,ot=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],_=null,x=!1,g=null,S=null,b=null,M=null,w=null,f=null,v=null,y=new Zt(0,0,0),L=0,E=!1,D=null,O=null,q=null,N=null,X=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,gt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(et)[1]),$=gt>=1):et.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),$=gt>=2);let B=null,C={},lt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),j=new je().fromArray(lt),tt=new je().fromArray(ht);function st(Y,Lt,Q,P){let F=new Uint8Array(4),W=i.createTexture();i.bindTexture(Y,W),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Q;pt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,P,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Lt+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return W}let Tt={};Tt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Lr),_e(!1),Qt(uu),K(i.CULL_FACE),qt(fs);function K(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function Ct(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Ft(Y,Lt){return u[Y]!==Lt?(i.bindFramebuffer(Y,Lt),u[Y]=Lt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Lt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function yt(Y,Lt){let Q=m,P=!1;if(Y){Q=p.get(Lt),Q===void 0&&(Q=[],p.set(Lt,Q));let F=Y.textures;if(Q.length!==F.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let W=0,pt=F.length;W<pt;W++)Q[W]=i.COLOR_ATTACHMENT0+W;Q.length=F.length,P=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,P=!0);P&&i.drawBuffers(Q)}function Wt(Y){return _!==Y?(i.useProgram(Y),_=Y,!0):!1}let Xt={[nr]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};Xt[kd]=i.MIN,Xt[Gd]=i.MAX;let Nt={[Vd]:i.ZERO,[Hd]:i.ONE,[Wd]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[$d]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(Y,Lt,Q,P,F,W,pt,at,ot,xt){if(Y===fs){x===!0&&(Ct(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),Y!==Od){if(Y!==g||xt!==E){if((S!==nr||w!==nr)&&(i.blendEquation(i.FUNC_ADD),S=nr,w=nr),xt)switch(Y){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Re("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",Y);break}b=null,M=null,f=null,v=null,y.set(0,0,0),L=0,g=Y,E=xt}return}F=F||Lt,W=W||Q,pt=pt||P,(Lt!==S||F!==w)&&(i.blendEquationSeparate(Xt[Lt],Xt[F]),S=Lt,w=F),(Q!==b||P!==M||W!==f||pt!==v)&&(i.blendFuncSeparate(Nt[Q],Nt[P],Nt[W],Nt[pt]),b=Q,M=P,f=W,v=pt),(at.equals(y)===!1||ot!==L)&&(i.blendColor(at.r,at.g,at.b,ot),y.copy(at),L=ot),g=Y,E=!1}function ae(Y,Lt){Y.side===Xe?Ct(i.CULL_FACE):K(i.CULL_FACE);let Q=Y.side===Yn;Lt&&(Q=!Q),_e(Q),Y.blending===Kr&&Y.transparent===!1?qt(fs):qt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let P=Y.stencilWrite;a.setTest(P),P&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ce(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(Y){D!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),D=Y)}function Qt(Y){Y!==Nd?(K(i.CULL_FACE),Y!==O&&(Y===uu?i.cullFace(i.BACK):Y===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),O=Y}function ue(Y){Y!==q&&($&&i.lineWidth(Y),q=Y)}function ce(Y,Lt,Q){Y?(K(i.POLYGON_OFFSET_FILL),(N!==Lt||X!==Q)&&(N=Lt,X=Q,o.getReversed()&&(Lt=-Lt,Q=-Q),i.polygonOffset(Lt,Q))):Ct(i.POLYGON_OFFSET_FILL)}function ye(Y){Y?K(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function Ce(Y){Y===void 0&&(Y=i.TEXTURE0+z-1),B!==Y&&(i.activeTexture(Y),B=Y)}function Ae(Y,Lt,Q){Q===void 0&&(B===null?Q=i.TEXTURE0+z-1:Q=B);let P=C[Q];P===void 0&&(P={type:void 0,texture:void 0},C[Q]=P),(P.type!==Y||P.texture!==Lt)&&(B!==Q&&(i.activeTexture(Q),B=Q),i.bindTexture(Y,Lt||Tt[Y]),P.type=Y,P.texture=Lt)}function Z(){let Y=C[B];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function kt(){try{i.texSubImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Kt(){try{i.texStorage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function I(){try{i.texStorage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function T(){try{i.texImage2D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function it(){try{i.texImage3D(...arguments)}catch(Y){Re("WebGLState:",Y)}}function Rt(Y){return d[Y]!==void 0?d[Y]:i.getParameter(Y)}function Pt(Y,Lt){d[Y]!==Lt&&(i.pixelStorei(Y,Lt),d[Y]=Lt)}function Gt(Y){j.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function Vt(Y){tt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function Et(Y,Lt){let Q=c.get(Lt);Q===void 0&&(Q=new WeakMap,c.set(Lt,Q));let P=Q.get(Y);P===void 0&&(P=i.getUniformBlockIndex(Lt,Y.name),i.uniformBlockBinding(Lt,P,P),Q.set(Y,P))}function It(Y,Lt,Q){let F=c.get(Lt).get(Y);l[F]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,Q),l[F]=Q)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,C={},u={},l={},p=new WeakMap,m=[],_=null,x=!1,g=null,S=null,b=null,M=null,w=null,f=null,v=null,y=new Zt(0,0,0),L=0,E=!1,D=null,O=null,q=null,N=null,X=null,j.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:Ct,bindFramebuffer:Ft,drawBuffers:yt,useProgram:Wt,setBlending:qt,setMaterial:ae,setFlipSided:_e,setCullFace:Qt,setLineWidth:ue,setPolygonOffset:ce,setScissorTest:ye,activeTexture:Ce,bindTexture:Ae,unbindTexture:Z,compressedTexImage2D:Se,compressedTexImage3D:Me,texImage2D:T,texImage3D:it,pixelStorei:Pt,getParameter:Rt,updateUBOMapping:Et,uniformBlockBinding:It,texStorage2D:Kt,texStorage3D:I,texSubImage2D:kt,texSubImage3D:Bt,compressedTexSubImage2D:At,compressedTexSubImage3D:Ht,scissor:Gt,viewport:Vt,reset:Yt}}function z1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(I=>m.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return x?new OffscreenCanvas(I,T):Bo("canvas")}function S(I,T,it){let Rt=1,Pt=Kt(I);if((Pt.width>it||Pt.height>it)&&(Rt=it/Math.max(Pt.width,Pt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Gt=Math.floor(Rt*Pt.width),Vt=Math.floor(Rt*Pt.height);u===void 0&&(u=g(Gt,Vt));let Et=T?g(Gt,Vt):u;return Et.width=Gt,Et.height=Vt,Et.getContext("2d").drawImage(I,0,0,Gt,Vt),Ee("WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+Gt+"x"+Vt+")."),Et}else return"data"in I&&Ee("WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),I;return I}function b(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(I,T,it,Rt,Pt,Gt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Vt;Rt&&(Vt=t.get("EXT_texture_norm16"),Vt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=T;if(T===i.RED&&(it===i.FLOAT&&(Et=i.R32F),it===i.HALF_FLOAT&&(Et=i.R16F),it===i.UNSIGNED_BYTE&&(Et=i.R8),it===i.UNSIGNED_SHORT&&Vt&&(Et=Vt.R16_EXT),it===i.SHORT&&Vt&&(Et=Vt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(Et=i.R8UI),it===i.UNSIGNED_SHORT&&(Et=i.R16UI),it===i.UNSIGNED_INT&&(Et=i.R32UI),it===i.BYTE&&(Et=i.R8I),it===i.SHORT&&(Et=i.R16I),it===i.INT&&(Et=i.R32I)),T===i.RG&&(it===i.FLOAT&&(Et=i.RG32F),it===i.HALF_FLOAT&&(Et=i.RG16F),it===i.UNSIGNED_BYTE&&(Et=i.RG8),it===i.UNSIGNED_SHORT&&Vt&&(Et=Vt.RG16_EXT),it===i.SHORT&&Vt&&(Et=Vt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(Et=i.RG8UI),it===i.UNSIGNED_SHORT&&(Et=i.RG16UI),it===i.UNSIGNED_INT&&(Et=i.RG32UI),it===i.BYTE&&(Et=i.RG8I),it===i.SHORT&&(Et=i.RG16I),it===i.INT&&(Et=i.RG32I)),T===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(Et=i.RGB8UI),it===i.UNSIGNED_SHORT&&(Et=i.RGB16UI),it===i.UNSIGNED_INT&&(Et=i.RGB32UI),it===i.BYTE&&(Et=i.RGB8I),it===i.SHORT&&(Et=i.RGB16I),it===i.INT&&(Et=i.RGB32I)),T===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(Et=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(Et=i.RGBA16UI),it===i.UNSIGNED_INT&&(Et=i.RGBA32UI),it===i.BYTE&&(Et=i.RGBA8I),it===i.SHORT&&(Et=i.RGBA16I),it===i.INT&&(Et=i.RGBA32I)),T===i.RGB&&(it===i.UNSIGNED_SHORT&&Vt&&(Et=Vt.RGB16_EXT),it===i.SHORT&&Vt&&(Et=Vt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(Et=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(Et=i.R11F_G11F_B10F)),T===i.RGBA){let It=Gt?Oo:Ge.getTransfer(Pt);it===i.FLOAT&&(Et=i.RGBA32F),it===i.HALF_FLOAT&&(Et=i.RGBA16F),it===i.UNSIGNED_BYTE&&(Et=It===rn?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Vt&&(Et=Vt.RGBA16_EXT),it===i.SHORT&&Vt&&(Et=Vt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(Et=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(Et=i.RGB5_A1)}return(Et===i.R16F||Et===i.R32F||Et===i.RG16F||Et===i.RG32F||Et===i.RGBA16F||Et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function v(I,T){let it;return I?T===null||T===zi||T===sr?it=i.DEPTH24_STENCIL8:T===Ai?it=i.DEPTH32F_STENCIL8:T===Jr&&(it=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zi||T===sr?it=i.DEPTH_COMPONENT24:T===Ai?it=i.DEPTH_COMPONENT32F:T===Jr&&(it=i.DEPTH_COMPONENT16),it}function y(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Vn&&I.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function L(I){let T=new WeakRef(I);n.get(I).__ref=T,m.add(T),_.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function D(I){q(I.target)}function O(I){N(I.target)}function q(I){I.removeEventListener("dispose",D),E(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function N(I){I.removeEventListener("dispose",O),E(I),gt(I)}function X(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):q(T))}m.clear(),d.clear()}function z(I){let T=n.get(I);if(T.__webglInit===void 0)return;let it=I.source,Rt=p.get(it);if(Rt){let Pt=Rt[T.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&$(I),Object.keys(Rt).length===0&&p.delete(it)}n.remove(I)}function $(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let it=I.source,Rt=p.get(it);delete Rt[T.__cacheKey],o.memory.textures--}function gt(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let it=I.depthTexture;if(it&&it.renderTarget===I&&q(it),I.isWebGLCubeRenderTarget)for(let Pt=0;Pt<6;Pt++){if(Array.isArray(T.__webglFramebuffer[Pt]))for(let Gt=0;Gt<T.__webglFramebuffer[Pt].length;Gt++)i.deleteFramebuffer(T.__webglFramebuffer[Pt][Gt]);else i.deleteFramebuffer(T.__webglFramebuffer[Pt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let Pt=0;Pt<T.__webglFramebuffer.length;Pt++)i.deleteFramebuffer(T.__webglFramebuffer[Pt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Pt=0;Pt<T.__webglColorRenderbuffer.length;Pt++)T.__webglColorRenderbuffer[Pt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Pt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Rt=I.textures;for(let Pt=0,Gt=Rt.length;Pt<Gt;Pt++){let Vt=n.get(Rt[Pt]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),o.memory.textures--),n.remove(Rt[Pt])}n.remove(I)}let et=0;function B(){et=0}function C(){return et}function lt(I){et=I}function ht(){let I=et;return I>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,I}function j(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function tt(I,T){let it=n.get(I);if(I.isVideoTexture&&At(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&it.__version!==I.version){let Rt=I.image;if(Rt===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(it,I,T);return}}else I.isExternalTexture&&(it.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+T)}function st(I,T){let it=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&it.__version!==I.version){ae(it,I,T);return}else I.isExternalTexture&&(it.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+T)}function Tt(I,T){let it=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&it.__version!==I.version){ae(it,I,T);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+T)}function K(I,T){let it=n.get(I);if(I.version>0&&it.__version!==I.version){_e(it,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+T)}let Ct={[Mi]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},Ft={[Vn]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[lc]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},yt={[ap]:i.NEVER,[Iu]:i.ALWAYS,[lp]:i.LESS,[Ru]:i.LEQUAL,[cp]:i.EQUAL,[Pu]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function Wt(I,T){if(T.type===Ai&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===lc||T.magFilter===ma||T.magFilter===ds||T.minFilter===Hn||T.minFilter===lc||T.minFilter===ma||T.minFilter===ds)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ct[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ct[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ct[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ft[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ft[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vn||T.minFilter!==ma&&T.minFilter!==ds||T.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Xt(I,T){let it=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",D),L(T));let Rt=T.source,Pt=p.get(Rt);Pt===void 0&&(Pt={},p.set(Rt,Pt));let Gt=j(T);if(Gt!==I.__cacheKey){Pt[Gt]===void 0&&(Pt[Gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),Pt[Gt].usedTimes++;let Vt=Pt[I.__cacheKey];Vt!==void 0&&(Pt[I.__cacheKey].usedTimes--,Vt.usedTimes===0&&$(T)),I.__cacheKey=Gt,I.__webglTexture=Pt[Gt].texture}return it}function Nt(I,T,it){return Math.floor(Math.floor(I/it)/T)}function qt(I,T,it,Rt){let Gt=I.updateRanges;if(Gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,it,Rt,T.data);else{Gt.sort((Y,Lt)=>Y.start-Lt.start);let Vt=0;for(let Y=1;Y<Gt.length;Y++){let Lt=Gt[Vt],Q=Gt[Y],P=Lt.start+Lt.count,F=Nt(Q.start,T.width,4),W=Nt(Lt.start,T.width,4);Q.start<=P+1&&F===W&&Nt(Q.start+Q.count-1,T.width,4)===F?Lt.count=Math.max(Lt.count,Q.start+Q.count-Lt.start):(++Vt,Gt[Vt]=Q)}Gt.length=Vt+1;let Et=e.getParameter(i.UNPACK_ROW_LENGTH),It=e.getParameter(i.UNPACK_SKIP_PIXELS),Yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Y=0,Lt=Gt.length;Y<Lt;Y++){let Q=Gt[Y],P=Math.floor(Q.start/4),F=Math.ceil(Q.count/4),W=P%T.width,pt=Math.floor(P/T.width),at=F,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,W,pt,at,ot,it,Rt,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Yt)}}function ae(I,T,it){let Rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Rt=i.TEXTURE_3D);let Pt=Xt(I,T),Gt=T.source;e.bindTexture(Rt,I.__webglTexture,i.TEXTURE0+it);let Vt=n.get(Gt);if(Gt.version!==Vt.__version||Pt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=Ge.getPrimaries(Ge.workingColorSpace),xt=T.colorSpace===ms?null:Ge.getPrimaries(T.colorSpace),G=T.colorSpace===ms||ot===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let It=S(T.image,!1,s.maxTextureSize);It=Ht(T,It);let Yt=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),Lt=f(T.internalFormat,Yt,Y,T.normalized,T.colorSpace,T.isVideoTexture);Wt(Rt,T);let Q,P=T.mipmaps,F=T.isVideoTexture!==!0,W=Vt.__version===void 0||Pt===!0,pt=Gt.dataReady,at=y(T,It);if(T.isDepthTexture)Lt=v(T.format===ps,T.type),W&&(F?e.texStorage2D(i.TEXTURE_2D,1,Lt,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,Lt,It.width,It.height,0,Yt,Y,null));else if(T.isDataTexture)if(P.length>0){F&&W&&e.texStorage2D(i.TEXTURE_2D,at,Lt,P[0].width,P[0].height);for(let ot=0,xt=P.length;ot<xt;ot++)Q=P[ot],F?pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,Yt,Y,Q.data):e.texImage2D(i.TEXTURE_2D,ot,Lt,Q.width,Q.height,0,Yt,Y,Q.data);T.generateMipmaps=!1}else F?(W&&e.texStorage2D(i.TEXTURE_2D,at,Lt,It.width,It.height),pt&&qt(T,It,Yt,Y)):e.texImage2D(i.TEXTURE_2D,0,Lt,It.width,It.height,0,Yt,Y,It.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Lt,P[0].width,P[0].height,It.depth);for(let ot=0,xt=P.length;ot<xt;ot++)if(Q=P[ot],T.format!==Gi)if(Yt!==null)if(F){if(pt)if(T.layerUpdates.size>0){let G=Vu(Q.width,Q.height,T.format,T.type);for(let k of T.layerUpdates){let ut=Q.data.subarray(k*G/Q.data.BYTES_PER_ELEMENT,(k+1)*G/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,k,Q.width,Q.height,1,Yt,ut)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,It.depth,Yt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Lt,Q.width,Q.height,It.depth,0,Q.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,It.depth,Yt,Y,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Lt,Q.width,Q.height,It.depth,0,Yt,Y,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{F&&W&&e.texStorage2D(i.TEXTURE_2D,at,Lt,P[0].width,P[0].height);for(let ot=0,xt=P.length;ot<xt;ot++)Q=P[ot],T.format!==Gi?Yt!==null?F?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,Yt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Lt,Q.width,Q.height,0,Q.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,Yt,Y,Q.data):e.texImage2D(i.TEXTURE_2D,ot,Lt,Q.width,Q.height,0,Yt,Y,Q.data)}else if(T.isDataArrayTexture)if(F){if(W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Lt,It.width,It.height,It.depth),pt)if(T.layerUpdates.size>0){let ot=Vu(It.width,It.height,T.format,T.type);for(let xt of T.layerUpdates){let G=It.data.subarray(xt*ot/It.data.BYTES_PER_ELEMENT,(xt+1)*ot/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,It.width,It.height,1,Yt,Y,G)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,Yt,Y,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,It.width,It.height,It.depth,0,Yt,Y,It.data);else if(T.isData3DTexture)F?(W&&e.texStorage3D(i.TEXTURE_3D,at,Lt,It.width,It.height,It.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,Yt,Y,It.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,It.width,It.height,It.depth,0,Yt,Y,It.data);else if(T.isFramebufferTexture){if(W)if(F)e.texStorage2D(i.TEXTURE_2D,at,Lt,It.width,It.height);else{let ot=It.width,xt=It.height;for(let G=0;G<at;G++)e.texImage2D(i.TEXTURE_2D,G,Lt,ot,xt,0,Yt,Y,null),ot>>=1,xt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),It.parentNode!==ot){ot.appendChild(It),d.add(T),ot.onpaint=xt=>{let G=xt.changedElements;for(let k of d)G.includes(k.image)&&(k.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,It);else{let G=i.RGBA,k=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,G,k,ut,It)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(P.length>0){if(F&&W){let ot=Kt(P[0]);e.texStorage2D(i.TEXTURE_2D,at,Lt,ot.width,ot.height)}for(let ot=0,xt=P.length;ot<xt;ot++)Q=P[ot],F?pt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Yt,Y,Q):e.texImage2D(i.TEXTURE_2D,ot,Lt,Yt,Y,Q);T.generateMipmaps=!1}else if(F){if(W){let ot=Kt(It);e.texStorage2D(i.TEXTURE_2D,at,Lt,ot.width,ot.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,Y,It)}else e.texImage2D(i.TEXTURE_2D,0,Lt,Yt,Y,It);b(T)&&T.mipmapsAutoUpdate===!0&&M(Rt),Vt.__version=Gt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _e(I,T,it){if(T.image.length!==6)return;let Rt=Xt(I,T),Pt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+it);let Gt=n.get(Pt);if(Pt.version!==Gt.__version||Rt===!0){e.activeTexture(i.TEXTURE0+it);let Vt=Ge.getPrimaries(Ge.workingColorSpace),Et=T.colorSpace===ms?null:Ge.getPrimaries(T.colorSpace),It=T.colorSpace===ms||Vt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,Y=T.image[0]&&T.image[0].isDataTexture,Lt=[];for(let k=0;k<6;k++)!Yt&&!Y?Lt[k]=S(T.image[k],!0,s.maxCubemapSize):Lt[k]=Y?T.image[k].image:T.image[k],Lt[k]=Ht(T,Lt[k]);let Q=Lt[0],P=r.convert(T.format,T.colorSpace),F=r.convert(T.type),W=f(T.internalFormat,P,F,T.normalized,T.colorSpace),pt=T.isVideoTexture!==!0,at=Gt.__version===void 0||Rt===!0,ot=Pt.dataReady,xt=y(T,Q);Wt(i.TEXTURE_CUBE_MAP,T);let G;if(T.isDepthTexture){if(W=v(T.format===ps,T.type),at)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,Q.width,Q.height);else for(let k=0;k<6;k++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,W,Q.width,Q.height,0,P,F,null)}else if(Yt){pt&&at&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,W,Q.width,Q.height);for(let k=0;k<6;k++){G=Lt[k].mipmaps;for(let ut=0;ut<G.length;ut++){let wt=G[ut];T.format!==Gi?P!==null?pt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut,0,0,wt.width,wt.height,P,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut,W,wt.width,wt.height,0,wt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut,0,0,wt.width,wt.height,P,F,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut,W,wt.width,wt.height,0,P,F,wt.data)}}}else{if(G=T.mipmaps,pt&&at){G.length>0&&xt++;let k=Kt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,W,k.width,k.height)}for(let k=0;k<6;k++)if(Y){pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Lt[k].width,Lt[k].height,P,F,Lt[k].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,W,Lt[k].width,Lt[k].height,0,P,F,Lt[k].data);for(let ut=0;ut<G.length;ut++){let Dt=G[ut].image[k].image;pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut+1,0,0,Dt.width,Dt.height,P,F,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut+1,W,Dt.width,Dt.height,0,P,F,Dt.data)}}else{pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,P,F,Lt[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,W,P,F,Lt[k]);for(let ut=0;ut<G.length;ut++){let wt=G[ut];pt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut+1,0,0,P,F,wt.image[k]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+k,ut+1,W,P,F,wt.image[k])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Gt.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Qt(I,T,it,Rt,Pt,Gt){let Vt=r.convert(it.format,it.colorSpace),Et=r.convert(it.type),It=f(it.internalFormat,Vt,Et,it.normalized,it.colorSpace),Yt=n.get(T),Y=n.get(it);if(Y.__renderTarget=T,!Yt.__hasExternalTextures){let Lt=Math.max(1,T.width>>Gt),Q=Math.max(1,T.height>>Gt);Pt===i.TEXTURE_3D||Pt===i.TEXTURE_2D_ARRAY?e.texImage3D(Pt,Gt,It,Lt,Q,T.depth,0,Vt,Et,null):e.texImage2D(Pt,Gt,It,Lt,Q,0,Vt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,Pt,Y.__webglTexture,0,kt(T)):(Pt===i.TEXTURE_2D||Pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,Pt,Y.__webglTexture,Gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,T,it){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let Rt=T.depthTexture,Pt=Rt&&Rt.isDepthTexture?Rt.type:null,Gt=v(T.stencilBuffer,Pt),Vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(T),Gt,T.width,T.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(T),Gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,I)}else{let Rt=T.textures;for(let Pt=0;Pt<Rt.length;Pt++){let Gt=Rt[Pt],Vt=r.convert(Gt.format,Gt.colorSpace),Et=r.convert(Gt.type),It=f(Gt.internalFormat,Vt,Et,Gt.normalized,Gt.colorSpace);Bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(T),It,T.width,T.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(T),It,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,It,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(I,T,it){let Rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Pt=n.get(T.depthTexture);Pt.__renderTarget=T;let Gt=Rt?T.depthTexture.image[0]:T.depthTexture.image;(!Pt.__webglTexture||Gt.width!==T.width||Gt.height!==T.height)&&(Gt.width=T.width,Gt.height=T.height,T.depthTexture.needsUpdate=!0),Rt?K(T.depthTexture,0):tt(T.depthTexture,0);let Vt=Pt.__webglTexture,Et=kt(T),It=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Yt=T.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Yt,It,Vt,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,Yt,It,Vt,0);else if(T.depthTexture.format===ps)Bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Yt,It,Vt,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,Yt,It,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(I){let T=n.get(I),it=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Rt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Rt){let Pt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Rt.removeEventListener("dispose",Pt)};Rt.addEventListener("dispose",Pt),T.__depthDisposeCallback=Pt}T.__boundDepthTexture=Rt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(it)for(let Rt=0;Rt<6;Rt++)ce(T.__webglFramebuffer[Rt],I,Rt);else I.texture.mipmaps.length>0?ce(T.__webglFramebuffer[0],I,0):ce(T.__webglFramebuffer,I,0);else if(it){T.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Rt]),T.__webglDepthbuffer[Rt]===void 0)T.__webglDepthbuffer[Rt]=i.createRenderbuffer(),ue(T.__webglDepthbuffer[Rt],I,!1);else{let Pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=T.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Gt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ue(T.__webglDepthbuffer,I,!1);else{let Pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,Gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(I,T,it){let Rt=n.get(I);T!==void 0&&Qt(Rt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&ye(I)}function Ae(I){let T=I.texture,it=n.get(I),Rt=n.get(T);I.addEventListener("dispose",O),L(I);let Pt=I.textures,Gt=I.isWebGLCubeRenderTarget===!0,Vt=Pt.length>1;if(Vt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=T.version,o.memory.textures++),Gt){it.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(T.mipmaps.length>0){it.__webglFramebuffer[Et]=[];for(let It=0;It<T.mipmaps.length;It++)it.__webglFramebuffer[Et][It]=i.createFramebuffer()}else it.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(T.mipmaps.length>0){it.__webglFramebuffer=[];for(let Et=0;Et<T.mipmaps.length;Et++)it.__webglFramebuffer[Et]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let Et=0,It=Pt.length;Et<It;Et++){let Yt=n.get(Pt[Et]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Bt(I)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Et=0;Et<Pt.length;Et++){let It=Pt[Et];it.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[Et]);let Yt=r.convert(It.format,It.colorSpace),Y=r.convert(It.type),Lt=f(It.internalFormat,Yt,Y,It.normalized,It.colorSpace,I.isXRRenderTarget===!0),Q=kt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,it.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(it.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Gt){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,T);for(let Et=0;Et<6;Et++)if(T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)Qt(it.__webglFramebuffer[Et][It],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,It);else Qt(it.__webglFramebuffer[Et],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);b(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Vt){for(let Et=0,It=Pt.length;Et<It;Et++){let Yt=Pt[Et],Y=n.get(Yt),Lt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Lt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Y.__webglTexture),Wt(Lt,Yt),Qt(it.__webglFramebuffer,I,Yt,i.COLOR_ATTACHMENT0+Et,Lt,0),b(Yt)&&M(Lt)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,Rt.__webglTexture),Wt(Et,T),T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)Qt(it.__webglFramebuffer[It],I,T,i.COLOR_ATTACHMENT0,Et,It);else Qt(it.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Et,0);b(T)?M(Et):T.mipmaps.length>0&&i.texParameteri(Et,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ye(I)}function Z(I){let T=I.textures;for(let it=0,Rt=T.length;it<Rt;it++){let Pt=T[it];if(b(Pt)&&Pt.mipmapsAutoUpdate===!0){let Gt=w(I),Vt=n.get(Pt).__webglTexture;e.bindTexture(Gt,Vt),M(Gt),e.unbindTexture()}}}let Se=[];function Me(I){if(I.samples>0){if(Bt(I)===!1){let T=I.textures,it=I.width,Rt=I.height,Pt=i.COLOR_BUFFER_BIT,Gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(I),Et=T.length>1;if(Et)for(let Yt=0;Yt<T.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Pt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Pt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Yt]);let Y=n.get(T[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,it,Rt,0,0,it,Rt,Pt,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+Yt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Se.push(Gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Yt=0;Yt<T.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Yt]);let Y=n.get(T[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function kt(I){return Math.min(s.maxSamples,I.samples)}function Bt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function At(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ht(I,T){let it=I.colorSpace,Rt=I.format,Pt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||it!==Fo&&it!==ms&&(Ge.getTransfer(it)===rn?(Rt!==Gi||Pt!==ri)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",it)),T}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=B,this.getTextureUnits=C,this.setTextureUnits=lt,this.setTexture2D=tt,this.setTexture2DArray=st,this.setTexture3D=Tt,this.setTextureCube=K,this.rebindTextures=Ce,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=Bt,this.dispose=X}function k1(i,t){function e(n,s=ms){let r,o=Ge.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===wu)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===ki)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Cu)return i.RGB;if(n===Gi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===ga||n===xa||n===va||n===_a)if(o===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===vc||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Mc||n===Sc||n===bc||n===wc||n===ya||n===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===Mc)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bc)return r.COMPRESSED_R11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Gc||n===Vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Wc||n===Ma||n===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",x=new nf,g={},S=e.getContextAttributes(),b=null,M=null,w=[],f=[],v=new te,y=null,L=null,E=new Ln;E.viewport=new je;let D=new Ln;D.viewport=new je;let O=[E,D],q=new ic,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let tt=w[j];return tt===void 0&&(tt=new Br,w[j]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(j){let tt=w[j];return tt===void 0&&(tt=new Br,w[j]=tt),tt.getGripSpace()},this.getHand=function(j){let tt=w[j];return tt===void 0&&(tt=new Br,w[j]=tt),tt.getHandSpace()};function z(j){let tt=f.indexOf(j.inputSource);if(tt===-1)return;let st=w[tt];st!==void 0&&(st.update(j.inputSource,j.frame,c||o),st.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",gt);for(let j=0;j<w.length;j++){let tt=f[j];tt!==null&&(f[j]=null,w[j].disconnect(tt))}N=null,X=null,x.reset();for(let j in g)delete g[j];if(t.setRenderTarget(b),p=null,u=null,d=null,s=null,M=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",gt),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,Tt=null,K=null;S.depth&&(K=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=S.stencil?ps:cs,Tt=S.stencil?sr:zi);let Ct={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ni(u.textureWidth,u.textureHeight,{format:Gi,type:ri,depthTexture:new us(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let st={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ni(p.framebufferWidth,p.framebufferHeight,{format:Gi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function gt(j){for(let tt=0;tt<j.removed.length;tt++){let st=j.removed[tt],Tt=f.indexOf(st);Tt>=0&&(f[Tt]=null,w[Tt].disconnect(st))}for(let tt=0;tt<j.added.length;tt++){let st=j.added[tt],Tt=f.indexOf(st);if(Tt===-1){for(let Ct=0;Ct<w.length;Ct++)if(Ct>=f.length){f.push(st),Tt=Ct;break}else if(f[Ct]===null){f[Ct]=st,Tt=Ct;break}if(Tt===-1)break}let K=w[Tt];K&&K.connect(st)}}function et(j,tt){tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let tt=j.near,st=j.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(st=x.depthFar)),q.near=D.near=E.near=tt,q.far=D.far=E.far=st,(N!==q.near||X!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,X=q.far),q.layers.mask=j.layers.mask|6,E.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let Tt=j.parent,K=q.cameras;et(q,Tt);for(let Ct=0;Ct<K.length;Ct++)et(K[Ct],Tt);q.projectionMatrix.copy(E.projectionMatrix),q.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),B(j,q,Tt)};function B(j,tt,st){st===null?j.matrix.copy(tt.matrixWorld):(j.matrix.copy(st.matrixWorld),j.matrix.invert(),j.matrix.multiply(tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ur*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(q)},this.getCameraTexture=function(j){return g[j]};let C=null;function lt(j,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let st=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Tt=!1;st.length!==q.cameras.length&&(q.cameras.length=0,Tt=!0);for(let yt=0;yt<st.length;yt++){let Wt=st[yt],Xt=null;if(p!==null)Xt=p.getViewport(Wt);else{let qt=d.getViewSubImage(u,Wt);Xt=qt.viewport,yt===0&&(t.setRenderTargetTextures(M,qt.colorTexture,qt.depthStencilTexture),t.setRenderTarget(M))}let Nt=O[yt];Nt===void 0&&(Nt=new Ln,Nt.layers.enable(yt),Nt.viewport=new je,O[yt]=Nt),Nt.matrix.fromArray(Wt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Wt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),yt===0&&(q.matrix.copy(Nt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Tt===!0&&q.cameras.push(Nt)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let yt=d.getDepthInformation(st[0]);yt&&yt.isValid&&yt.texture&&x.init(yt,s.renderState)}if(K&&K.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let yt=0;yt<st.length;yt++){let Wt=st[yt].camera;if(Wt){let Xt=g[Wt];Xt||(Xt=new Zo,g[Wt]=Xt);let Nt=d.getCameraImage(Wt);Xt.sourceTexture=Nt}}}}for(let st=0;st<w.length;st++){let Tt=f[st],K=w[st];Tt!==null&&K!==void 0&&K.update(Tt,tt,c||o)}C&&C(j,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let ht=new Yp;ht.setAnimationLoop(lt),this.setAnimationLoop=function(j){C=j},this.dispose=function(){}}},H1=new Pe,nm=new Ie;nm.set(-1,0,0,0,1,0,0,0,1);function W1(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,zu(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,S,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),d(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),u(x,g),g.isMeshPhysicalMaterial&&p(x,g,M)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),_(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,S,b):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Yn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Yn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,M=S.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(nm),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,S,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*S,x.scale.value=b*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function u(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function p(x,g,S){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function _(x,g){let S=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,t,e,n){let s={},r={};function o(S,b){let M=b.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,b){let M=s[S.id];M===void 0&&(m(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",x));let w=b.program;n.updateUBOMapping(S,w);let f=t.render.frame;r[S.id]!==f&&(c(S),r[S.id]=f)}function l(S){let b=i.createBuffer(),M=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],M=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let f=0,v=M.length;f<v;f++){let y=M[f];if(Array.isArray(y))for(let L=0,E=y.length;L<E;L++)h(y[L],f,L,w);else h(y,f,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,b,M,w){if(u(S,b,M,w)===!0){let f=S.__offset,v=S.value;if(Array.isArray(v)){let y=0;for(let L=0;L<v.length;L++){let E=v[L],D=_(E,!0);d(E,S.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,f,S.__data)}}function d(S,b,M){typeof S=="number"||typeof S=="boolean"?b[M]=S:S.isMatrix3?(b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-M),M):S.toArray(b,M)}function u(S,b,M,w){let f=S.value,v=b+"_"+M;if(Array.isArray(f)){w[v]===void 0&&(w[v]=[]);let y=w[v],L=!1;for(let E=0;E<f.length;E++)p(f[E],y,E)===!0&&(L=!0);return L}return p(f,w,v)}function p(S,b,M){if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:ArrayBuffer.isView(S)?b[M]=S.slice():b[M]=S.clone(),!0;{let w=b[M];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return b[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function m(S){let b=S.uniforms,M=0,w=16;for(let v=0,y=b.length;v<y;v++){let L=Array.isArray(b[v])?b[v]:[b[v]];for(let E=0,D=L.length;E<D;E++){let O=L[E],q=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(b[v])||Array.isArray(O.value),X=M;for(let $=0,gt=q.length;$<gt;$++){let et=q[$],B=_(et,N),C=M%w,lt=C%B.boundary,ht=C+lt;M+=lt,ht!==0&&w-ht<B.storage&&(M+=w-ht),$===0&&(X=M),M+=B.storage}let z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((M-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let f=M%w;return f>0&&(M+=w-f),S.__size=M,S.__cache={},this}function _(S,b){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(S){let b=S.target;b.removeEventListener("dispose",x),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function q1(){return Ki===null&&(Ki=new js(Y1,16,16,Os,ki),Ki.name="DFG_LUT",Ki.minFilter=Hn,Ki.magFilter=Hn,Ki.wrapS=Xi,Ki.wrapT=Xi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var $c=class{constructor(t={}){let{canvas:e=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ri}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=p,x=new Set([mc,pc,dc]),g=new Set([ri,zi,Jr,sr,hc,uc]),S=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,f=null,v=[],y=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,O=null,q=null,N=null,X=null;this._outputColorSpace=Ze;let z=0,$=0,gt=null,et=-1,B=null,C=new je,lt=new je,ht=null,j=new Zt(0),tt=0,st=e.width,Tt=e.height,K=1,Ct=null,Ft=null,yt=new je(0,0,st,Tt),Wt=new je(0,0,st,Tt),Xt=!1,Nt=new qi,qt=new Ol,ae=!1,_e=!1,Qt=new Pe,ue=new H,ce=new je,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ae(){return gt===null?K:1}let Z=n;function Se(A,J){return e.getContext(A,J)}let Me,kt,Bt,At,Ht,Kt,I,T,it,Rt,Pt,Gt,Vt,Et,It,Yt,Y,Lt,Q,P,F,W,pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",k,!1),Z===null){let J="webgl2";if(Z=Se(J,A),Z===null)throw Se(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(A){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",k,!1),Re("WebGLRenderer: "+A.message),A}function at(){Me=new sy(Z),Me.init(),F=new k1(Z,Me),kt=new q_(Z,Me,t,F),Bt=new B1(Z,Me),kt.reversedDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),q=Z.createFramebuffer(),N=Z.createFramebuffer(),X=Z.createFramebuffer(),At=new ay(Z),Ht=new w1,Kt=new z1(Z,Me,Bt,Ht,kt,F,At),I=new iy(E),T=new cx(Z),W=new X_(Z,T),it=new ry(Z,T,At,W),Rt=new cy(Z,it,T,W,At),Lt=new ly(Z,kt,Kt),It=new Z_(Ht),Pt=new b1(E,I,Me,kt,W,It),Gt=new W1(E,Ht),Vt=new A1,Et=new L1(Me),Y=new W_(E,I,Bt,Rt,m,l),Yt=new O1(E,Rt,kt),pt=new X1(Z,At,kt,Bt),Q=new Y_(Z,Me,At),P=new oy(Z,Me,At),At.programs=Pt.programs,E.capabilities=kt,E.extensions=Me,E.properties=Ht,E.renderLists=Vt,E.shadowMap=Yt,E.state=Bt,E.info=At}_!==ri&&(L=new uy(_,e.width,e.height,a,s,r));let ot=new sf(E,Z);this.xr=ot,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(st,Tt,!1))},this.getSize=function(A){return A.set(st,Tt)},this.setSize=function(A,J,_t=!0){if(ot.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}st=A,Tt=J,e.width=Math.floor(A*K),e.height=Math.floor(J*K),_t===!0&&(e.style.width=A+"px",e.style.height=J+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(st*K,Tt*K).floor()},this.setDrawingBufferSize=function(A,J,_t){st=A,Tt=J,K=_t,e.width=Math.floor(A*_t),e.height=Math.floor(J*_t),this.setViewport(0,0,A,J)},this.setEffects=function(A){if(_===ri){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let J=0;J<A.length;J++)if(A[J].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,J,_t,dt){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,J,_t,dt),Bt.viewport(C.copy(yt).multiplyScalar(Ae()).round())},this.getScissor=function(A){return A.copy(Wt)},this.setScissor=function(A,J,_t,dt){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,J,_t,dt),Bt.scissor(lt.copy(Wt).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(A){Bt.setScissorTest(Xt=A)},this.setOpaqueSort=function(A){Ct=A},this.setTransparentSort=function(A){Ft=A},this.getClearColor=function(A){return A.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,_t=!0){let dt=0;if(A){let mt=!1;if(gt!==null){let $t=gt.texture.format;mt=x.has($t)}if(mt){let $t=gt.texture.type,he=g.has($t),Jt=Y.getClearColor(),se=Y.getClearAlpha(),ve=Jt.r,Te=Jt.g,Le=Jt.b;he?(S[0]=ve,S[1]=Te,S[2]=Le,S[3]=se,Z.clearBufferuiv(Z.COLOR,0,S)):(b[0]=ve,b[1]=Te,b[2]=Le,b[3]=se,Z.clearBufferiv(Z.COLOR,0,b))}else dt|=Z.COLOR_BUFFER_BIT}J&&(dt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(dt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&Z.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",k,!1),Y.dispose(),Vt.dispose(),Et.dispose(),Kt.dispose(),Ht.dispose(),I.dispose(),Rt.dispose(),it.dispose(),W.dispose(),pt.dispose(),Pt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",St),ot.removeEventListener("sessionend",bt),nt.stop()};function xt(A){A.preventDefault(),zo("WebGLRenderer: Context Lost."),D=!0}function G(){zo("WebGLRenderer: Context Restored."),D=!1;let A=At.autoReset,J=Yt.enabled,_t=Yt.autoUpdate,dt=Yt.needsUpdate,mt=Yt.type;at(),At.autoReset=A,Yt.enabled=J,Yt.autoUpdate=_t,Yt.needsUpdate=dt,Yt.type=mt}function k(A){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ut(A){let J=A.target;J.removeEventListener("dispose",ut),wt(J)}function wt(A){Dt(A),Ht.remove(A)}function Dt(A){let J=Ht.get(A).programs;J!==void 0&&(J.forEach(function(_t){Pt.releaseProgram(_t)}),A.isShaderMaterial&&Pt.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,_t,dt,mt,$t){J===null&&(J=ye);let he=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Jt=Je(A,J,_t,dt,mt);Bt.setMaterial(dt,he);let se=_t.index,ve=1;if(dt.wireframe===!0){if(se=it.getWireframeAttribute(_t),se===void 0)return;ve=2}let Te=_t.drawRange,Le=_t.attributes.position,me=Te.start*ve,Be=(Te.start+Te.count)*ve;$t!==null&&(me=Math.max(me,$t.start*ve),Be=Math.min(Be,($t.start+$t.count)*ve)),se!==null?(me=Math.max(me,0),Be=Math.min(Be,se.count)):Le!=null&&(me=Math.max(me,0),Be=Math.min(Be,Le.count));let xn=Be-me;if(xn<0||xn===1/0)return;W.setup(mt,dt,Jt,_t,se);let qe,nn=Q;if(se!==null&&(qe=T.get(se),nn=P,nn.setIndex(qe)),mt.isMesh)dt.wireframe===!0?(Bt.setLineWidth(dt.wireframeLinewidth*Ae()),nn.setMode(Z.LINES)):nn.setMode(Z.TRIANGLES);else if(mt.isLine){let On=dt.linewidth;On===void 0&&(On=1),Bt.setLineWidth(On*Ae()),mt.isLineSegments?nn.setMode(Z.LINES):mt.isLineLoop?nn.setMode(Z.LINE_LOOP):nn.setMode(Z.LINE_STRIP)}else mt.isPoints?nn.setMode(Z.POINTS):mt.isSprite&&nn.setMode(Z.TRIANGLES);if(mt.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))nn.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let On=mt._multiDrawStarts,pe=mt._multiDrawCounts,Rn=mt._multiDrawCount,He=se?T.get(se).bytesPerElement:1,Ji=Ht.get(dt).currentProgram.getUniforms();for(let Bn=0;Bn<Rn;Bn++)Ji.setValue(Z,"_gl_DrawID",Bn),nn.render(On[Bn]/He,pe[Bn])}else if(mt.isInstancedMesh)nn.renderInstances(me,xn,mt.count);else if(_t.isInstancedBufferGeometry){let On=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,pe=Math.min(_t.instanceCount,On);nn.renderInstances(me,xn,pe)}else nn.render(me,xn)};function Ut(A,J,_t,dt){O!==null&&A.isNodeMaterial&&O.setObject(dt,A),ae===!0&&It.setState(A,_t,!1),A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,de(A,J,dt),A.side=Xn,A.needsUpdate=!0,de(A,J,dt),A.side=Xe):de(A,J,dt)}this.compile=function(A,J,_t=null){_t===null&&(_t=A),O!==null&&O.renderStart(A,J,_t),f=Et.get(_t),f.init(J),y.push(f),_t.traverseVisible(function(mt){mt.isLight&&mt.layers.test(J.layers)&&(f.pushLight(mt),mt.castShadow&&f.pushShadow(mt))}),A!==_t&&A.traverseVisible(function(mt){mt.isLight&&mt.layers.test(J.layers)&&(f.pushLight(mt),mt.castShadow&&f.pushShadow(mt))}),f.setupLights(),O!==null&&O.updateLights(f.state.lightsArray),_e=this.localClippingEnabled,ae=It.init(this.clippingPlanes,_e),ae===!0&&It.setGlobalState(this.clippingPlanes,J),O!==null&&Yt.render(f.state.shadowsArray,_t,J);let dt=new Set;return A.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let $t=mt.material;if($t)if(Array.isArray($t))for(let he=0;he<$t.length;he++){let Jt=$t[he];Ut(Jt,_t,J,mt),dt.add(Jt)}else Ut($t,_t,J,mt),dt.add($t)}),f=y.pop(),O!==null&&O.renderEnd(),dt},this.compileAsync=function(A,J,_t=null){let dt=this.compile(A,J,_t);return new Promise(mt=>{function $t(){if(dt.forEach(function(he){let se=Ht.get(he).currentProgram;(se===void 0||se.isReady())&&dt.delete(he)}),dt.size===0){mt(A);return}setTimeout($t,10)}Me.get("KHR_parallel_shader_compile")!==null?$t():setTimeout($t,10)})};let rt=null;function U(A){rt&&rt(A)}function St(){nt.stop()}function bt(){nt.start()}let nt=new Yp;nt.setAnimationLoop(U),typeof self<"u"&&nt.setContext(self),this.setAnimationLoop=function(A){rt=A,ot.setAnimationLoop(A),A===null?nt.stop():nt.start()},ot.addEventListener("sessionstart",St),ot.addEventListener("sessionend",bt),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,J);let _t=ot.enabled===!0&&ot.isPresenting===!0,dt=L!==null&&(gt===null||_t)&&L.begin(E,gt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(J),J=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,J,gt),f=Et.get(A,y.length),f.init(J),f.state.textureUnits=Kt.getTextureUnits(),y.push(f),Qt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?qt.setFromArrayCamera(J):Nt.setFromProjectionMatrix(Qt,yi,J.reversedDepth),_e=this.localClippingEnabled,ae=It.init(this.clippingPlanes,_e),w=Vt.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let he=E.xr.getDepthSensingMesh();he!==null&&Ot(he,J,-1/0,E.sortObjects)}Ot(A,J,0,E.sortObjects),w.finish(),O!==null&&O.updateLights(f.state.lightsArray),E.sortObjects===!0&&w.sort(Ct,Ft),Ce=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ce&&Y.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ae===!0&&It.beginShadows();let mt=f.state.shadowsArray;if(Yt.render(mt,A,J),ae===!0&&It.endShadows(),(dt&&L.hasRenderPass())===!1){let he=w.opaque,Jt=w.transmissive;if(f.setupLights(),J.isArrayCamera){let se=J.cameras;if(Jt.length>0)for(let ve=0,Te=se.length;ve<Te;ve++){let Le=se[ve];le(he,Jt,A,Le)}Ce&&Y.render(A);for(let ve=0,Te=se.length;ve<Te;ve++){let Le=se[ve];ee(w,A,Le,Le.viewport)}}else Jt.length>0&&le(he,Jt,A,J),Ce&&Y.render(A),ee(w,A,J)}gt!==null&&$===0&&(Kt.updateMultisampleRenderTarget(gt),Kt.updateRenderTargetMipmap(gt)),dt&&L.end(E),A.isScene===!0&&A.onAfterRender(E,A,J),W.resetDefaultState(),et=-1,B=null,y.pop(),y.length>0?(f=y[y.length-1],Kt.setTextureUnits(f.state.textureUnits),ae===!0&&It.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,O!==null&&O.renderEnd()};function Ot(A,J,_t,dt){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)_t=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){let he=J.isArrayCamera?qt:Nt;if(!A.frustumCulled||A.intersectsFrustum(he)){dt&&ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Qt);let Jt=Rt.update(A),se=A.material;se.visible&&w.push(A,Jt,se,_t,ce.z,null,J)}}else if(A.isMesh||A.isLine||A.isPoints){let he=J.isArrayCamera?qt:Nt;if(!A.frustumCulled||A.intersectsFrustum(he)){let Jt=Rt.update(A),se=A.material;if(dt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ce.copy(A.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),ce.copy(Jt.boundingSphere.center)),ce.applyMatrix4(A.matrixWorld).applyMatrix4(Qt)),Array.isArray(se)){let ve=Jt.groups;for(let Te=0,Le=ve.length;Te<Le;Te++){let me=ve[Te],Be=se[me.materialIndex];Be&&Be.visible&&w.push(A,Jt,Be,_t,ce.z,me,J)}}else se.visible&&w.push(A,Jt,se,_t,ce.z,null,J)}}}let $t=A.children;for(let he=0,Jt=$t.length;he<Jt;he++)Ot($t[he],J,_t,dt)}function ee(A,J,_t,dt){let{opaque:mt,transmissive:$t,transparent:he}=A;f.setupLightsView(_t),ae===!0&&It.setGlobalState(E.clippingPlanes,_t),dt&&Bt.viewport(C.copy(dt)),mt.length>0&&ne(mt,J,_t),$t.length>0&&ne($t,J,_t),he.length>0&&ne(he,J,_t),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function le(A,J,_t,dt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[dt.id]===void 0){let me=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[dt.id]=new ni(1,1,{generateMipmaps:!0,type:me?ki:ri,minFilter:ds,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let $t=f.state.transmissionRenderTarget[dt.id],he=dt.viewport||C;$t.setSize(he.z*E.transmissionResolutionScale,he.w*E.transmissionResolutionScale);let Jt=E.getRenderTarget(),se=E.getActiveCubeFace(),ve=E.getActiveMipmapLevel();E.setRenderTarget($t),E.getClearColor(j),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),Ce&&Y.render(_t);let Te=E.toneMapping;E.toneMapping=Zi;let Le=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),f.setupLightsView(dt),ae===!0&&It.setGlobalState(E.clippingPlanes,dt),ne(A,_t,dt),Kt.updateMultisampleRenderTarget($t),Kt.updateRenderTargetMipmap($t),Me.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Be=0,xn=J.length;Be<xn;Be++){let qe=J[Be],{object:nn,geometry:On,material:pe,group:Rn}=qe;if(pe.side===Xe&&nn.layers.test(dt.layers)){let He=pe.side;pe.side=Yn,pe.needsUpdate=!0,jt(nn,_t,dt,On,pe,Rn),pe.side=He,pe.needsUpdate=!0,me=!0}}me===!0&&(Kt.updateMultisampleRenderTarget($t),Kt.updateRenderTargetMipmap($t))}E.setRenderTarget(Jt,se,ve),E.setClearColor(j,tt),Le!==void 0&&(dt.viewport=Le),E.toneMapping=Te}function ne(A,J,_t){let dt=J.isScene===!0?J.overrideMaterial:null;for(let mt=0,$t=A.length;mt<$t;mt++){let he=A[mt],{object:Jt,geometry:se,group:ve}=he,Te=he.material;Te.allowOverride===!0&&dt!==null&&(Te=dt),Jt.layers.test(_t.layers)&&jt(Jt,J,_t,se,Te,ve)}}function jt(A,J,_t,dt,mt,$t){O!==null&&mt.isNodeMaterial&&O.setObject(A,mt),A.onBeforeRender(E,J,_t,dt,mt,$t),A.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),mt.onBeforeRender(E,J,_t,dt,A,$t),mt.transparent===!0&&mt.side===Xe&&mt.forceSinglePass===!1?(mt.side=Yn,mt.needsUpdate=!0,E.renderBufferDirect(_t,J,dt,mt,A,$t),mt.side=Xn,mt.needsUpdate=!0,E.renderBufferDirect(_t,J,dt,mt,A,$t),mt.side=Xe):E.renderBufferDirect(_t,J,dt,mt,A,$t),A.onAfterRender(E,J,_t,dt,mt,$t)}function ie(A){let J=0;for(let _t of A)_t.texture!==null&&J++;return J}function de(A,J,_t){J.isScene!==!0&&(J=ye);let dt=Ht.get(A),mt=f.state.lights,$t=f.state.shadowsArray,he=mt.state.version,Jt=Pt.getParameters(A,mt.state,$t,J,_t,f.state.lightProbeGridArray),se=Pt.getProgramCacheKey(Jt),ve=dt.programs;dt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?J.environment:null,dt.fog=J.fog;let Te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;dt.envMap=I.get(A.envMap||dt.environment,Te),dt.envMapRotation=dt.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,ve===void 0&&(A.addEventListener("dispose",ut),ve=new Map,dt.programs=ve,dt.programVariants=new Map);let Le=ve.get(se);if(Le!==void 0){if(dt.currentProgram===Le&&dt.lightsStateVersion===he)return Ye(A,Jt),Le}else Jt.uniforms=Pt.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,_t,Jt),A.onBeforeCompile(Jt,E),Le=Pt.acquireProgram(Jt,se),ve.set(se,Le),dt.uniforms=Jt.uniforms;let me=dt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(me.clippingPlanes=It.uniform),Ye(A,Jt),dt.needsLights=wn(A),dt.lightsStateVersion=he,dt.needsLights&&(me.ambientLightColor.value=mt.state.ambient,me.lightProbe.value=mt.state.probe,me.sunLights.value=mt.state.sun,me.sunLightShadows.value=mt.state.sunShadow,me.directionalLights.value=mt.state.directional,me.directionalLightShadows.value=mt.state.directionalShadow,me.spotLights.value=mt.state.spot,me.spotLightShadows.value=mt.state.spotShadow,me.rectAreaLights.value=mt.state.rectArea,me.ltc_1.value=mt.state.rectAreaLTC1,me.ltc_2.value=mt.state.rectAreaLTC2,me.pointLights.value=mt.state.point,me.pointLightShadows.value=mt.state.pointShadow,me.hemisphereLights.value=mt.state.hemi,me.sunShadowMatrix.value=mt.state.sunShadowMatrix,me.sunShadowCascade.value=mt.state.sunShadowCascade,me.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,me.spotLightMatrix.value=mt.state.spotLightMatrix,me.spotLightMap.value=mt.state.spotLightMap,me.pointShadowMatrix.value=mt.state.pointShadowMatrix),dt.numLightProbeGrids=ie(f.state.lightProbeGridArray),dt.currentProgram=Le,dt.uniformsList=null,Le}function fe(A,J,_t,dt,mt){let $t=Ht.get(A),he=$t.currentProgram.id+","+dt+","+mt,Jt=$t.programVariants.get(he);return Jt===void 0?(Jt=de(A,J,_t),$t.programVariants.set(he,Jt)):($t.currentProgram=Jt,$t.uniformsList=null,$t.outputColorSpace=dt,$t.toneMapping=mt),Jt}function ge(A){if(A.uniformsList===null){let J=A.currentProgram.getUniforms();A.uniformsList=Qr.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function Ye(A,J){let _t=Ht.get(A);_t.outputColorSpace=J.outputColorSpace,_t.batching=J.batching,_t.batchingColor=J.batchingColor,_t.instancing=J.instancing,_t.instancingColor=J.instancingColor,_t.instancingMorph=J.instancingMorph,_t.skinning=J.skinning,_t.morphTargets=J.morphTargets,_t.morphNormals=J.morphNormals,_t.morphColors=J.morphColors,_t.morphTargetsCount=J.morphTargetsCount,_t.numClippingPlanes=J.numClippingPlanes,_t.numIntersection=J.numClipIntersection,_t.vertexAlphas=J.vertexAlphas,_t.vertexTangents=J.vertexTangents,_t.toneMapping=J.toneMapping}function Je(A,J,_t,dt,mt){J.isScene!==!0&&(J=ye),Kt.resetTextureUnits();let $t=J.fog,he=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?J.environment:null,Jt=gt===null?E.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ge.workingColorSpace,se=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,ve=I.get(dt.envMap||he,se),Te=dt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Le=!!_t.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),me=!!_t.morphAttributes.position,Be=!!_t.morphAttributes.normal,xn=!!_t.morphAttributes.color,qe=Zi;dt.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(qe=E.toneMapping);let nn=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,On=nn!==void 0?nn.length:0,pe=Ht.get(dt),Rn=f.state.lights;if(ae===!0&&(_e===!0||A!==B)){let Ke=A===B&&dt.id===et;It.setState(dt,A,Ke)}let He=!1,Ji=!1;dt.version===pe.__version?pe.needsLights&&pe.lightsStateVersion!==Rn.state.version||mt.isBatchedMesh&&pe.batching===!1||!mt.isBatchedMesh&&pe.batching===!0||mt.isBatchedMesh&&pe.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&pe.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&pe.instancing===!1||!mt.isInstancedMesh&&pe.instancing===!0||mt.isSkinnedMesh&&pe.skinning===!1||!mt.isSkinnedMesh&&pe.skinning===!0||mt.isInstancedMesh&&pe.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&pe.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&pe.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&pe.instancingMorph===!1&&mt.morphTexture!==null||pe.envMap!==ve||dt.fog===!0&&pe.fog!==$t||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==It.numPlanes||pe.numIntersection!==It.numIntersection)||pe.vertexAlphas!==Te||pe.vertexTangents!==Le||pe.morphTargets!==me||pe.morphNormals!==Be||pe.morphColors!==xn||pe.morphTargetsCount!==On||pe.numLightProbeGrids!==ie(f.state.lightProbeGridArray)?He=!0:(pe.outputColorSpace!==Jt||pe.toneMapping!==qe)&&(Ji=!0):(He=!0,pe.__version=dt.version);let Bn=pe.currentProgram;(He===!0||Ji===!0)&&(Bn=Ji===!0?fe(dt,J,mt,Jt,qe):de(dt,J,mt),O&&dt.isNodeMaterial&&O.onUpdateProgram(dt,Bn,pe));let ar=!1,ii=!1,ji=!1,ze=Bn.getUniforms(),Tn=pe.uniforms;if(Bt.useProgram(Bn.program)&&(ar=!0,ii=!0,ji=!0),dt.id!==et&&(et=dt.id,ii=!0),ar||B!==A){Bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ze.setValue(Z,"projectionMatrix",A.projectionMatrix),ze.setValue(Z,"viewMatrix",A.matrixWorldInverse);let vn=ze.map.cameraPosition;vn!==void 0&&vn.setValue(Z,ue.setFromMatrixPosition(A.matrixWorld)),kt.logarithmicDepthBuffer&&ze.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&ze.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,ii=!0,ji=!0)}if(pe.needsLights&&(Rn.state.sunShadowMap.length>0&&ze.setValue(Z,"sunShadowMap",Rn.state.sunShadowMap,Kt),Rn.state.directionalShadowMap.length>0&&ze.setValue(Z,"directionalShadowMap",Rn.state.directionalShadowMap,Kt),Rn.state.spotShadowMap.length>0&&ze.setValue(Z,"spotShadowMap",Rn.state.spotShadowMap,Kt),Rn.state.pointShadowMap.length>0&&ze.setValue(Z,"pointShadowMap",Rn.state.pointShadowMap,Kt)),mt.isSkinnedMesh){ze.setOptional(Z,mt,"bindMatrix"),ze.setOptional(Z,mt,"bindMatrixInverse");let Ke=mt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ze.setValue(Z,"boneTexture",Ke.boneTexture,Kt))}mt.isBatchedMesh&&(ze.setOptional(Z,mt,"batchingTexture"),ze.setValue(Z,"batchingTexture",mt._matricesTexture,Kt),ze.setOptional(Z,mt,"batchingIdTexture"),ze.setValue(Z,"batchingIdTexture",mt._indirectTexture,Kt),ze.setOptional(Z,mt,"batchingColorTexture"),mt._colorsTexture!==null&&ze.setValue(Z,"batchingColorTexture",mt._colorsTexture,Kt));let zn=_t.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Lt.update(mt,_t,Bn),(ii||pe.receiveShadow!==mt.receiveShadow)&&(pe.receiveShadow=mt.receiveShadow,ze.setValue(Z,"receiveShadow",mt.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&J.environment!==null&&(Tn.envMapIntensity.value=J.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=q1()),ii){if(ze.setValue(Z,"toneMappingExposure",E.toneMappingExposure),pe.needsLights&&be(Tn,ji),$t&&dt.fog===!0&&Gt.refreshFogUniforms(Tn,$t),Gt.refreshMaterialUniforms(Tn,dt,K,Tt,f.state.transmissionRenderTarget[A.id]),pe.needsLights&&pe.numLightProbeGrids>0){let Ke=M,vn=0;for(let Zn of f.state.lightProbeGridArray)Zn.texture!==null&&(Ke.textures[vn]=Zn.texture,Ke.min[vn]=Zn.boundingBox.min,Ke.max[vn]=Zn.boundingBox.max,Ke.resolution[vn]=Zn.resolution,vn++);for(let Zn in Ke)Ke[Zn].length=vn;Tn.probesSH.value=Ke.textures,Tn.probesMin.value=Ke.min,Tn.probesMax.value=Ke.max,Tn.probesResolution.value=Ke.resolution}Qr.upload(Z,ge(pe),Tn,Kt)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Qr.upload(Z,ge(pe),Tn,Kt),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&ze.setValue(Z,"center",mt.center),ze.setValue(Z,"modelViewMatrix",mt.modelViewMatrix),ze.setValue(Z,"normalMatrix",mt.normalMatrix),ze.setValue(Z,"modelMatrix",mt.matrixWorld),dt.uniformsGroups!==void 0){let Ke=dt.uniformsGroups;for(let vn=0,Zn=Ke.length;vn<Zn;vn++){let lr=Ke[vn];pt.update(lr,Bn),pt.bind(lr,Bn)}}return Bn}function be(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.sunLights.needsUpdate=J,A.sunLightShadows.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function wn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(A,J,_t){let dt=Ht.get(A);dt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=J,Ht.get(A.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:_t,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){let _t=Ht.get(A);_t.__webglFramebuffer=J,_t.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(A,J=0,_t=0){gt=A,z=J,$=_t;let dt=null,mt=!1,$t=!1;if(A){let Jt=Ht.get(A);if(Jt.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(Z.FRAMEBUFFER,Jt.__webglFramebuffer),C.copy(A.viewport),lt.copy(A.scissor),ht=A.scissorTest,Bt.viewport(C),Bt.scissor(lt),Bt.setScissorTest(ht),et=-1;return}else if(Jt.__webglFramebuffer===void 0)Kt.setupRenderTarget(A);else if(Jt.__hasExternalTextures)Kt.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Te=A.depthTexture;if(Jt.__boundDepthTexture!==Te){if(Te!==null&&Ht.has(Te)&&(A.width!==Te.image.width||A.height!==Te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(A)}}let se=A.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&($t=!0);let ve=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ve[J])?dt=ve[J][_t]:dt=ve[J],mt=!0):A.samples>0&&Kt.useMultisampledRTT(A)===!1?dt=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(ve)?dt=ve[_t]:dt=ve,C.copy(A.viewport),lt.copy(A.scissor),ht=A.scissorTest}else C.copy(yt).multiplyScalar(K).floor(),lt.copy(Wt).multiplyScalar(K).floor(),ht=Xt;if(_t!==0&&(dt=q),Bt.bindFramebuffer(Z.FRAMEBUFFER,dt)&&Bt.drawBuffers(A,dt),Bt.viewport(C),Bt.scissor(lt),Bt.setScissorTest(ht),mt){let Jt=Ht.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Jt.__webglTexture,_t)}else if($t){let Jt=J;for(let se=0;se<A.textures.length;se++){let ve=Ht.get(A.textures[se]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+se,ve.__webglTexture,_t,Jt)}}else if(A!==null&&_t!==0){let Jt=Ht.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Jt.__webglTexture,_t)}et=-1};function qn(A){let J=Ht.get(A);return(J.__readFormat!==A.format||J.__readType!==A.type)&&(J.__readFormat=A.format,J.__readType=A.type,J.__formatReadable=kt.textureFormatReadable(A.format),J.__typeReadable=kt.textureTypeReadable(A.type)),J}this.readRenderTargetPixels=function(A,J,_t,dt,mt,$t,he,Jt=0){if(!(A&&A.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(se=se[he],Array.isArray(se)&&(se=se[0])),se){Bt.bindFramebuffer(Z.FRAMEBUFFER,se);try{let ve=A.textures[Jt],Te=ve.format,Le=ve.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Jt);let me=qn(ve);if(me.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-dt&&_t>=0&&_t<=A.height-mt&&Z.readPixels(J,_t,dt,mt,F.convert(Te),F.convert(Le),$t)}finally{let ve=gt!==null?Ht.get(gt).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(A,J,_t,dt,mt,$t,he,Jt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&he!==void 0&&(se=se[he],Array.isArray(se)&&(se=se[0])),se)if(J>=0&&J<=A.width-dt&&_t>=0&&_t<=A.height-mt){Bt.bindFramebuffer(Z.FRAMEBUFFER,se);let ve=A.textures[Jt],Te=ve.format,Le=ve.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Jt);let me=qn(ve);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Be),Z.bufferData(Z.PIXEL_PACK_BUFFER,$t.byteLength,Z.STREAM_READ),Z.readPixels(J,_t,dt,mt,F.convert(Te),F.convert(Le),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let xn=gt!==null?Ht.get(gt).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,xn);let qe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await pp(Z,qe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Be),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,$t),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Be),Z.deleteSync(qe),$t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,_t=0){let dt=Math.pow(2,-_t),mt=Math.floor(A.image.width*dt),$t=Math.floor(A.image.height*dt),he=J!==null?J.x:0,Jt=J!==null?J.y:0;Kt.setTexture2D(A,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,_t,0,0,he,Jt,mt,$t),Bt.unbindTexture()},this.copyTextureToTexture=function(A,J,_t=null,dt=null,mt=0,$t=0){let he,Jt,se,ve,Te,Le,me,Be,xn,qe=A.isCompressedTexture?A.mipmaps[$t]:A.image;if(_t!==null)he=_t.max.x-_t.min.x,Jt=_t.max.y-_t.min.y,se=_t.isBox3?_t.max.z-_t.min.z:1,ve=_t.min.x,Te=_t.min.y,Le=_t.isBox3?_t.min.z:0;else{let ze=Math.pow(2,-mt);he=Math.floor(qe.width*ze),Jt=Math.floor(qe.height*ze),A.isDataArrayTexture?se=qe.depth:A.isData3DTexture?se=Math.floor(qe.depth*ze):se=1,ve=0,Te=0,Le=0}dt!==null?(me=dt.x,Be=dt.y,xn=dt.z):(me=0,Be=0,xn=0);let nn=F.convert(J.format),On=F.convert(J.type),pe;J.isData3DTexture?(Kt.setTexture3D(J,0),pe=Z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Kt.setTexture2DArray(J,0),pe=Z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(J,0),pe=Z.TEXTURE_2D),Bt.activeTexture(Z.TEXTURE0),Bt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,J.flipY),Bt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Bt.pixelStorei(Z.UNPACK_ALIGNMENT,J.unpackAlignment);let Rn=Bt.getParameter(Z.UNPACK_ROW_LENGTH),He=Bt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ji=Bt.getParameter(Z.UNPACK_SKIP_PIXELS),Bn=Bt.getParameter(Z.UNPACK_SKIP_ROWS),ar=Bt.getParameter(Z.UNPACK_SKIP_IMAGES);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,qe.width),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,qe.height),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,ve),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,Te),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Le);let ii=A.isDataArrayTexture||A.isData3DTexture,ji=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){let ze=Ht.get(A),Tn=Ht.get(J),zn=Ht.get(ze.__renderTarget),Ke=Ht.get(Tn.__renderTarget);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,zn.__webglFramebuffer),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let vn=0;vn<se;vn++)ii&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,mt,Le+vn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ht.get(J).__webglTexture,$t,xn+vn)),Z.blitFramebuffer(ve,Te,ve+he,Te+Jt,me,Be,me+he,Be+Jt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(mt!==0||A.isRenderTargetTexture||Ht.has(A)){let ze=Ht.get(A),Tn=Ht.get(J);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,N),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,X);for(let zn=0;zn<se;zn++)ii?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ze.__webglTexture,mt,Le+zn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ze.__webglTexture,mt),ji?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Tn.__webglTexture,$t,xn+zn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Tn.__webglTexture,$t),mt!==0?Z.blitFramebuffer(ve,Te,ve+he,Te+Jt,me,Be,me+he,Be+Jt,Z.COLOR_BUFFER_BIT,Z.NEAREST):ji?Z.copyTexSubImage3D(pe,$t,me,Be,xn+zn,ve,Te,he,Jt):Z.copyTexSubImage2D(pe,$t,me,Be,ve,Te,he,Jt);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ji?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(pe,$t,me,Be,xn,he,Jt,se,nn,On,qe.data):J.isCompressedArrayTexture?Z.compressedTexSubImage3D(pe,$t,me,Be,xn,he,Jt,se,nn,qe.data):Z.texSubImage3D(pe,$t,me,Be,xn,he,Jt,se,nn,On,qe):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,$t,me,Be,he,Jt,nn,On,qe.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,$t,me,Be,qe.width,qe.height,nn,qe.data):Z.texSubImage2D(Z.TEXTURE_2D,$t,me,Be,he,Jt,nn,On,qe);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,Rn),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,He),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ji),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,Bn),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,ar),$t===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Z.generateMipmap(pe),Bt.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&Kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Kt.setTextureCube(A,0):A.isData3DTexture?Kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Kt.setTexture2DArray(A,0):Kt.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){z=0,$=0,gt=null,Bt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var im={type:"change"},of={type:"start"},rm={type:"end"},Qc=new Is,sm=new di,Z1=Math.cos(70*gn.DEG2RAD),Fn=new H,oi=2*Math.PI,en={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rf=1e-6,th=class extends fa{constructor(t,e=null){super(t,e),this.state=en.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:Fs.ROTATE,TWO:Fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Sn,this._lastTargetPosition=new H,this._quat=new Sn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new H,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new H,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$1.bind(this),this._onPointerDown=K1.bind(this),this._onPointerUp=J1.bind(this),this._onContextMenu=sM.bind(this),this._onMouseWheel=tM.bind(this),this._onKeyDown=eM.bind(this),this._onTouchStart=nM.bind(this),this._onTouchMove=iM.bind(this),this._onMouseDown=j1.bind(this),this._onMouseMove=Q1.bind(this),this._interceptControlDown=rM.bind(this),this._interceptControlUp=oM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=en.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(im),this.update(),this.state=en.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Fn.copy(e).sub(this.target),Fn.applyQuaternion(this._quat),this._spherical.setFromVector3(Fn),this.autoRotate&&this.state===en.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),s<-Math.PI?s+=oi:s>Math.PI&&(s-=oi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fn.setFromSpherical(this._spherical),Fn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Fn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qc.origin.copy(this.object.position),Qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qc.direction))<Z1?this.object.lookAt(this.target):(sm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qc.intersectPlane(sm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>rf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rf||this._lastTargetPosition.distanceToSquared(this.target)>rf?(this.dispatchEvent(im),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fn.setFromMatrixColumn(e,0),Fn.multiplyScalar(-t),this._panOffset.add(Fn)}_panUp(t,e){this.screenSpacePanning===!0?Fn.setFromMatrixColumn(e,1):(Fn.setFromMatrixColumn(e,0),Fn.crossVectors(this.object.up,Fn)),Fn.multiplyScalar(t),this._panOffset.add(Fn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fn.copy(s).sub(this.target);let r=Fn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function K1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function J1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rm),this.state=en.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function j1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=en.DOLLY;break;case Us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=en.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=en.ROTATE}break;case Us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=en.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=en.PAN}break;default:this.state=en.NONE}this.state!==en.NONE&&this.dispatchEvent(of)}function Q1(i){switch(this.state){case en.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case en.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case en.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function tM(i){this.enabled===!1||this.enableZoom===!1||this.state!==en.NONE||(i.preventDefault(),this.dispatchEvent(of),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(rm))}function eM(i){this.enabled!==!1&&this._handleKeyDown(i)}function nM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fs.ROTATE:if(this.enableRotate===!1){this.state=en.NONE;break}this._handleTouchStartRotate(i),this.state=en.TOUCH_ROTATE;break;case Fs.PAN:if(this.enablePan===!1){this.state=en.NONE;break}this._handleTouchStartPan(i),this.state=en.TOUCH_PAN;break;default:this.state=en.NONE}break;case 2:switch(this.touches.TWO){case Fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=en.TOUCH_DOLLY_PAN;break;case Fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=en.TOUCH_DOLLY_ROTATE;break;default:this.state=en.NONE}break;default:this.state=en.NONE}this.state!==en.NONE&&this.dispatchEvent(of)}function iM(i){switch(this._trackPointer(i),this.state){case en.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case en.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case en.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case en.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=en.NONE}}function sM(i){this.enabled!==!1&&i.preventDefault()}function rM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ei=`
  uniform float uFog;
  float fogK(float d) { return exp(-uFog * uFog * d * d); }
`;function om(){return{uTime:{value:0},uSwing:{value:0},uAmp:{value:.08},uHit:{value:0},uRaise:{value:0},uFog:{value:.018},uC1:{value:new Zt("#02b4f5")},uC2:{value:new Zt("#f8fafc")},uC3:{value:new Zt("#02b4f5")},uPal:{value:Array.from({length:8},()=>new Zt("#5d9dfe"))},uNCol:{value:1},uColIdx:{value:0},uBright:{value:1},uClap:{value:0},uClapPulse:{value:0},uJump:{value:0},uFireT:{value:-99},uFireK:{value:0},uCen:{value:[0,0]},uStand:{value:1},uHouse:{value:0},uSkipA:{value:[1e9,1e9,1e9]},uSkipB:{value:[1e9,1e9,1e9]}}}function am(i,t){let e=t&&t.length?t:["#02b4f5","#f8fafc"];return i.uC1.value.set(e[0]),i.uC2.value.set(e[1]||e[0]),i.uC3.value.set(e[2]||e[0]),i.uPal.value.forEach((n,s)=>n.set(e[s%e.length])),i.uNCol.value=Math.min(8,e.length),e}function lm(i,t){i.uTime.value=t.t,i.uSwing.value=t.swing,i.uAmp.value=t.amp,i.uHit.value=t.hit,i.uRaise.value=t.raise,i.uColIdx.value=t.colIdx||0,i.uBright.value=t.bright==null?1:t.bright,i.uClap.value=t.clap||0,i.uClapPulse.value=t.clapPulse||0,i.uJump.value=t.jump||0}function cm(i){return new Fe({uniforms:{...i,uMono:{value:0}},vertexShader:"varying float vX; void main() { vX = position.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}function hm(i,t,e){return new Fe({uniforms:{...i,uN:{value:t},uSize:{value:e}},transparent:!0,depthWrite:!1,blending:tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`})}var Bs=k0(fm(),1),dm={flow:0,crowd:1,chart:2,lyric:3,vj:4},aM=["flow","crowd","chart","lyric","vj"],pm={cut:0,glitch:1,flash:2,wipe:3,fade:4},lM=[0,280,420,480,700],cM={call:0,clap:1,offbeat:2,jump:3,wave:4,gesture:5},nh=16,or='"Hiragino Sans", "Noto Sans JP", "PingFang TC", "Noto Sans TC", system-ui, sans-serif',hM=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Aa=i=>{let t=Math.imul((i|0)^2654435769,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),((t^t>>>16)>>>0)/4294967296};function gm({renderer:i,scene:t,U:e,reduce:n=!1,mobile:s=!1,seats:r=[],stage:o}){let a=[],l=new js(new Uint8Array(4),1,1);l.needsUpdate=!0;let c={uLvl:{value:.22},uReduce:{value:n?1:0},uCrowd:{value:l},uCrowdAsp:{value:.56},uYou:{value:new je(.5,.5,0,0)},uYouTex:{value:l},uYouAsp:{value:3.2},uPopTex:{value:l},uPop:{value:0},uPopDim:{value:1},uNotes:{value:Array.from({length:nh},()=>new je(99,0,0,0))},uNoteN:{value:0},uSpan:{value:2.5},uBeatX:{value:-1},uBeatP:{value:.5},uIcons:{value:l}},h=mm(.6,!0,l),d=mm(5,!1,l),u=dM(G=>{c.uPopTex.value=G}),p=pM(G=>{c.uYouTex.value=G}),m=!1,_=!1;function x(){m||(m=!0,c.uIcons.value=mM())}function g(G,k,ut){let wt=ut.w/ut.h,Dt=wt<1?h:d,Ut=new Fe({uniforms:{...e,...c,uLyTex:Dt.u.tex,uLyG:Dt.u.g,uLyN:Dt.u.n,uLyS:Dt.u.s,uLyT:Dt.u.t,uFrame:{value:new je(0,0,1,1)},uGAsp:{value:wt},uAsp:{value:wt},uMirror:{value:0},uModeA:{value:0},uModeB:{value:0},uVjA:{value:0},uVjB:{value:0},uTr:{value:1},uTrType:{value:0},uScreen:{value:k==="side"||k==="wall"?1:0},uDots:{value:k==="side"?0:1},uSeed:{value:a.length*1.7}},vertexShader:xM,fragmentShader:vM});G.material=Ut,G.layers.set(2);let rt={mesh:G,mat:Ut,role:k,typo:Dt,side:ut.side||(ut.x>.5?"R":"L"),w:ut.w,h:ut.h,x:ut.x,y:ut.y,group:ut.group||null,cur:{m:"flow"},from:{m:"flow"},trAt:-1e9,trDur:0,delay:0};return a.push(rt),Ut}function S(){let G=new Map;for(let ut of a)ut.group&&(G.has(ut.group)||G.set(ut.group,[]),G.get(ut.group).push(ut));for(let ut of G.values()){let wt=Math.min(...ut.map(U=>U.x-U.w/2)),Dt=Math.max(...ut.map(U=>U.x+U.w/2)),Ut=Math.min(...ut.map(U=>U.y-U.h/2)),rt=Math.max(...ut.map(U=>U.y+U.h/2));for(let U of ut)U.mat.uniforms.uFrame.value.set((U.x-U.w/2-wt)/(Dt-wt),(U.y-U.h/2-Ut)/(rt-Ut),U.w/(Dt-wt),U.h/(rt-Ut)),U.mat.uniforms.uGAsp.value=(Dt-wt)/(rt-Ut)}for(let ut of a)ut.mat.uniforms.uMirror.value=!ut.group&&ut.x>.5?1:0,ut.delay=ut.role==="side"?0:Math.min(260,Math.abs(ut.x)*5);let k=a.find(ut=>ut.role==="side");c.uCrowdAsp.value=tt.aspect=k?k.w/k.h:.6,tt.updateProjectionMatrix()}let b=null,M=[],w=null,f={},v="",y="";function L(G){if(!G||!G.lines){b=null,M=[],w=null,Rt=null;return}w={lines:G.lines,beat:G.beat||null,climax:G.climax!=null?+G.climax:null,ballad:!!G.ballad},b=Bs.default.plan(w,{dur:G.dur}),M=Bs.default.notes(w,b.dur);let k=w.beat?60/w.beat[0]:0;c.uSpan.value=k?Math.min(3.2,Math.max(1.6,4*k)):2.5,Rt=null}function E(G){G=G||{},G.cues&&(f=G.cues),G.youTitle!=null&&(v=G.youTitle,_=!0),G.you!=null&&(y=G.you,_=!0),c.uYouAsp.value=p.asp,gt=""}let D="",O=0,q=4,N="",X=null,z=!1,$=!1,gt="",et=!1,B="",C=-1e9;function lt(){if(!X||!z&&!$)return;let G=!1,k=!1;for(let ut=0;ut<a.length;ut++){let wt=a[ut];(wt.cur.m==="lyric"||wt.trDur&&wt.from.m==="lyric")&&(wt.typo===h?G=!0:k=!0)}z&&G&&(h.draw(X.text,X.sub,X.style),z=!1),$&&k&&(d.draw(X.text,X.sub,X.style),$=!1)}function ht(G){if(G&&G.line){let k=(G.idx!=null?G.idx:"")+"|"+G.line+"|"+(G.sub||"");if(k!==D){D=k,N=G.line.replace(/[(（][ぁ-ゖァ-ヺー・]+[)）]/g,"");let ut=w&&G.idx!=null&&w.lines[G.idx];O=ut?ut.t:0,q=ut?Math.max(.8,Bs.default.lineEnd(w,G.idx,b?b.dur:1e9)-ut.t):4;let wt=w&&(w.ballad||Bs.default.kindOf(ut)==="listen"),Dt=n||wt?3:Math.floor(Aa((G.idx||0)*13+5)*3);X={text:N,sub:G.sub||"",style:Dt},z=!0,$=!0,lt()}}et=!!(G&&G.pop),et&&j(G.pop,G.popLabel||"",1)}function j(G,k,ut){let wt=G+"|"+k+"|"+ut;wt!==gt&&(gt=wt,B=G,u.draw(G,k),c.uPopDim.value=ut,ut>=1&&(C=performance.now()))}let tt=new Ln(60,.6,.5,900);tt.layers.set(0),tt.layers.enable(3);let st=null,Tt=0,K=0,Ct=0,Ft=-1e9,yt=0,Wt=0,Xt=16.7,Nt="",qt=0,ae=8,_e=0,Qt=!1,ue=!1,ce=new H,ye=new H,Ce=new H,Ae=new H,Z=new H,Se=o&&o.cage?new H(o.cage.x,o.cage.y,o.cage.z):new H(0,5,(o?o.front:-20)-8),Me=null,kt=null;function Bt(){return kt||(kt=new wi(new pi({map:gM(),color:"#ffd27a",transparent:!0,depthWrite:!1,blending:tn})),kt.layers.set(3),kt.visible=!!Me,kt.scale.set(2.2,2.2,1),Me&&kt.position.copy(Ae),t.add(kt),kt)}function At(G){Me=G||null,G&&Ae.set(G.x,G.y+1.25,G.z),kt&&(kt.visible=!!G,G&&kt.position.copy(Ae))}let Ht=r.length?Array.from({length:6},(G,k)=>r[Math.floor(Aa(k*97+11)*r.length)]):[];function Kt(G,k,ut){let wt=o,Dt=(wt.front+wt.back)/2,Ut=wt.back-wt.front,rt=wt.width,U=bt=>hM(Math.min(1,Math.max(0,bt))),St=60;if(G==="cageLow"){let bt=_e>.5?1:-1,nt=U(k/Math.max(3.5,ut));ce.set(Se.x+bt*(3.2-nt*1.4),Se.y-.6+nt*.4,Se.z+6.5-nt*1.2),ye.set(Se.x,Se.y+1.65,Se.z),St=40-6*nt}else if(G==="cageOrbit"){let bt=_e>.5?1:-1,nt=bt*(.42+k*.09),Ot=7.4;ce.set(Se.x+Math.sin(nt)*Ot,Se.y+1.4+Math.sin(k*.25)*.35,Se.z+Math.cos(nt)*Ot),ye.set(Se.x,Se.y+1.55,Se.z),St=38}else if(G==="bandLow"){let bt=_e>.5?1:-1,nt=U(k/Math.max(4,ut));ce.set(bt*(8.5-nt*5),wt.top+1.35,wt.front-.6),ye.set(-bt*3.5,wt.top+1.9,Se.z+2.5),St=44}else if(G==="crane"){let bt=U(k/3.5);ce.set(Math.sin(k*.12)*4,wt.top+3+(wt.truss+6-wt.top-3)*bt,wt.front-1-4*bt),ye.set(0,0,wt.front+Ut*(.35+.15*bt)),St=72-8*bt}else if(G==="low"){let bt=_e>.5?1:-1;ce.set(bt*(5+k*.4),1.25,wt.front+1.2),ye.set(-bt*(2+k*.6),2.4,wt.front+Math.min(28,Ut*.4)),St=74}else if(G==="push"&&Ht.length){let bt=Ht[Math.floor(_e*Ht.length)],nt=U(k/Math.max(4,ut));ce.set(bt.x*.15,wt.top+2.6+nt*.5,wt.front+.5+3*nt),ye.set(bt.x,bt.y+1.2,bt.z),St=46-18*nt}else{let bt=Math.sin(_e*6.28+k*.16);ce.set(0,wt.top+2.4,wt.front+.6),ye.set(bt*rt*.32,2.5+Ut*.04,Dt),St=58}if(G==="you"&&Me){Kt("pan",k,ut),Z.copy(ye);let bt=U((k-.6)/1.1),nt=U((k-1.2)/1.8),Ot=ce.distanceTo(Ae);return ye.lerpVectors(Z,Ae,bt),St=58+(2*Math.atan(3.5/Ot)*180/Math.PI-58)*nt,I=nt,St}return St}let I=0;function T(G,k,ut){let wt=Math.max(0,k-qt);I=0;let Dt=Kt(Nt,n?4:wt,ae);if(n||(ce.x+=Math.sin(G*.0011)*.05,ce.y+=Math.sin(G*.0017)*.04+ut*.04,ye.x+=Math.sin(G*7e-4)*.15),tt.position.copy(ce),tt.fov=Dt,tt.updateProjectionMatrix(),tt.lookAt(ye),Nt==="you"&&Me&&I>.05){(_||!p.ready())&&(_=!1,p.draw(v,y)),Ce.copy(Ae).project(tt);let Ut=Ce.z<1&&Math.abs(Ce.x)<1.2&&Math.abs(Ce.y)<1.2;c.uYou.value.set((Ce.x+1)/2,(Ce.y+1)/2,I,Ut?1:0)}else c.uYou.value.w=0}let it=["cageLow","cageOrbit","bandLow"],Rt=null,Pt=null,Gt=-1;function Vt(G,k){let ut=G.role==="side"?G.side==="R"?k.R:k.L:k.looks&&k.looks[G.role]||{m:"flow"};return!ue&&ut.m==="chart"&&(G.role==="side"?ut=G.side==="L"?{m:"crowd"}:{m:"vj",vj:0}:G.role==="wall"?ut={m:"vj",vj:2}:G.role==="riser"?ut={m:"vj",vj:0}:ut={m:"flow"}),ut}function Et(G){if(!G)return"";if(!ue&&G.type==="chart")return it[Math.floor(Aa(Math.round(G.t0*10)+17)*it.length)];if(!ue&&G.cam&&G.cam!=="you"&&G.cam!=="crane"){let k=Aa(Math.round(G.t0*10)+29);if(k<.55)return it[Math.floor(k/.55*it.length)]}return G.cam||""}function It(G,k,ut){Pt=G;let wt=Et(G);wt&&(Nt!==wt||qt!==G.t0)&&(Nt=wt,qt=G.t0,ae=G.t1-G.t0,_e=Aa(Math.round(G.t0*10)+3)),wt||(Nt="");let Dt=pm[G.tr]||0;n&&Dt&&(Dt=pm.fade);for(let Ut of a){let rt=Vt(Ut,G);if(rt.m===Ut.cur.m&&(rt.vj||0)===(Ut.cur.vj||0))continue;Ut.from=Ut.cur,Ut.cur=rt;let U=Ut.mat.uniforms;U.uModeA.value=dm[Ut.from.m],U.uVjA.value=Ut.from.vj||0,U.uModeB.value=dm[rt.m],U.uVjB.value=rt.vj||0,U.uTrType.value=Dt,Ut.trAt=k,Ut.trDur=lM[Dt],U.uTr.value=Ut.trDur?0:1}}function Yt(G){ue=!!G,ue&&x(),Rt=null}function Y(G,k,ut,wt){let Dt=ut&&ut.t!=null?ut.t:G/1e3,Ut,rt;wt?b&&ut?(Gt=Bs.default.at(b,Dt),Ut=b.segs[Gt],rt="b"+Gt):(Ut=Bs.default.idle(G/1e3),rt="i"+Ut.key,Gt=-1):(Ut=Bs.default.standby(),rt="standby"),rt!==Rt&&(Rt=rt,It(Ut,G,Dt));for(let Ot of a){if(!Ot.trDur)continue;let ee=(G-Ot.trAt-Ot.delay)/Ot.trDur;Ot.mat.uniforms.uTr.value=Math.min(1,Math.max(0,ee)),ee>=1&&(Ot.trDur=0)}Qt=a.some(Ot=>Ot.cur.m==="crowd"||Ot.trDur&&Ot.from.m==="crowd"),Qt?(Bt(),T(G,b&&ut?Dt:G/1e3,ut&&ut.hit||0)):c.uYou.value.w=0;let U=w&&w.beat;c.uBeatX.value=U?(Dt-U[1])/(60/U[0]):-1,c.uBeatP.value=U?60/U[0]:.5;let St=0,bt=null;if(M.length&&b&&ut){let Ot=0,ee=M.length;for(;Ot<ee;){let le=Ot+ee>>1;M[le].t+M[le].len<Dt-.35?Ot=le+1:ee=le}for(let le=Ot;le<M.length&&St<nh;le++){let ne=M[le];if(ne.t>Dt+c.uSpan.value*1.05)break;c.uNotes.value[St++].set(ne.t-Dt,cM[ne.kind]||0,ne.len,ne.first?1:0),!bt&&ne.t>Dt&&(bt=ne)}}c.uNoteN.value=St,!et&&bt&&f[bt.kind]&&j(bt.kind==="call"&&bt.label?bt.label:f[bt.kind],"NEXT",.55);let nt=et?1:bt?.85:0;c.uPop.value+=(nt-c.uPop.value)*Math.min(1,k*(nt>c.uPop.value?12:5)),!n&&et&&(c.uPop.value=Math.max(c.uPop.value,1+.25*Math.max(0,1-(G-C)/300))),lt(),h.u.t.value.x=d.u.t.value.x=b&&ut?Dt-O:99,h.u.t.value.y=d.u.t.value.y=q}let Lt=new qi,Q=new Pe,P=new H,F=s?[160,240,360]:[160,240,360,480,640];function W(G,k,ut,wt){if(Xt+=((ut||16.7)-Xt)*.08,!Qt)return;Q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Lt.setFromProjectionMatrix(Q);let Dt=0;for(let U of a){if(U.cur.m!=="crowd"&&!(U.trDur&&U.from.m==="crowd"))continue;U.mesh.getWorldPosition(P),U.mesh.geometry.boundingSphere||U.mesh.geometry.computeBoundingSphere();let St=U.mesh.geometry.boundingSphere.radius*Math.max(U.mesh.scale.x,U.mesh.scale.y);if(!Lt.intersectsSphere({center:P,radius:St}))continue;let bt=Math.max(1,G.position.distanceTo(P));Dt=Math.max(Dt,U.h/(2*bt*Math.tan(G.fov*Math.PI/360))*k)}if(Dt<24)return;let Ut=F.find(U=>U>=Dt*1.1)||F[F.length-1];if(Ut!==K&&(K=Ut,Ct=wt),!st||Ut!==Tt&&wt-Ct>1e3){Tt=Ut;let U=Math.round(Tt*c.uCrowdAsp.value);st?st.setSize(U,Tt):(st=new ni(U,Tt,{minFilter:Hn,magFilter:Hn,depthBuffer:!0}),c.uCrowd.value=st.texture)}if(Wt=Xt<18?s?20:30:Xt<24?s?15:24:Xt<33?12:8,Dt<140&&(Wt=Math.min(Wt,15)),wt-Ft<1e3/Wt-2)return;Ft=wt;let rt=i.getRenderTarget();i.setRenderTarget(st),i.render(t,tt),i.setRenderTarget(rt),yt++}function pt(G){c.uLvl.value=G}let at=()=>c.uLvl.value;function ot(){let G=ut=>a.filter(wt=>wt.role===ut),k={};for(let ut of a)ut.role!=="side"&&!(ut.role in k)&&(k[ut.role]=ut.cur.m+(ut.cur.m==="vj"?ut.cur.vj:""));return{seg:Gt,type:Pt?Pt.type:"",cam:Nt,chartMode:ue,side:G("side").map(ut=>ut.cur.m+(ut.cur.m==="vj"?ut.cur.vj:"")),roles:k,count:a.length,tr:a.map(ut=>+ut.mat.uniforms.uTr.value.toFixed(2)),you:c.uYou.value.w>0?+c.uYou.value.z.toFixed(2):0,crowd:{renders:yt,hz:Wt,res:st?[st.width,st.height]:null},notes:c.uNoteN.value,pop:B,popLvl:+c.uPop.value.toFixed(2),lyric:N,segs:b?b.segs.length:0,board:b?b.segs.map(ut=>[+ut.t0.toFixed(2),ut.type,ut.cam]):null}}function xt(){st&&(st.dispose(),st=null),h.dispose(),d.dispose(),u.dispose(),p.dispose(),m&&c.uIcons.value&&c.uIcons.value!==l&&(c.uIcons.value.dispose(),c.uIcons.value=l),l.dispose(),kt&&(kt.material.map&&kt.material.map.dispose(),kt.material.dispose(),t.remove(kt),kt=null);for(let G of a)G.mat.dispose()}return{add:g,finalize:S,setSong:L,setInfo:E,setLine:ht,setSeat:At,setLevel:pt,level:at,setChartMode:Yt,update:Y,render:W,state:ot,dispose:xt,MODE_NAME:aM}}function Ea(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}var uM=new Set(Array.from("\u30FC\uFF0D\u2014\u2015\u301C\uFF5E\u2026\u2025\uFF08\uFF09()\u300C\u300D\u300E\u300F\u3010\u3011[]\u3008\u3009<>-~=\uFF1D")),fM=new Set(Array.from("\u3001\u3002\uFF0C\uFF0E,."));function mm(i,t,e){let n=t?600:1600,s=Math.round(n/i),r=null,o=null,a=null,l={tex:{value:e},g:{value:new je(1,1,0,0)},n:{value:new je(0,0,0,0)},s:{value:new H(n,s,t?1:0)},t:{value:new je(99,4,0,0)}};function c(){a||([r,o]=Ea(n,s),a=new cn(r),a.anisotropy=4,l.tex.value=a)}function h(p){let m=p.trim().split(/\s+/).filter(Boolean),_=Array.from(m.join("")),x=_.length;if(t){if(m.length>=2&&m.length<=4&&Math.max(...m.map(v=>Array.from(v).length))<=11)return m.map(v=>Array.from(v));let M=x<=7?1:x<=16?2:x<=27?3:4,w=Math.ceil(x/M),f=[];for(let v=0;v<x;v+=w)f.push(_.slice(v,v+w));return f}if(x<=12||m.length<2&&x<=16)return[_];let g=Math.ceil(x/2),S=0,b=1e9;for(let M=0;M<m.length-1;M++)S+=Array.from(m[M]).length,Math.abs(S-x/2)<b&&(b=Math.abs(S-x/2),g=S);return b>x*.25&&(g=Math.ceil(x/2)),[_.slice(0,g),_.slice(g)]}function d(p,m,_){c(),o.clearRect(0,0,n,s);let x=h(p).slice(0,4),g=x.reduce((f,v)=>f+v.length,0),S=Math.max(1,...x.map(f=>f.length)),b,M,w;if(t?(b=Math.min(s*.8/S,n*.9/(x.length*1.16),n*.42),M=b*1.16,w=s*.06):(b=Math.min(s*.66/x.length/1.1,n*.94/S),M=b*1.1,w=Math.max(s*.04,(s*.8-x.length*M)/2+(M-b)/2)),o.textAlign="center",o.textBaseline="middle",o.font=`800 ${Math.round(b*.86)}px ${or}`,o.fillStyle="#fff",x.forEach((f,v)=>f.forEach((y,L)=>{let E,D;t?(E=n/2+(x.length-1)/2*M-v*M,D=w+(L+.5)*b):(E=(n-f.length*b)/2+(L+.5)*b,D=w+v*M+b/2),o.save(),o.translate(E,D),t&&uM.has(y)&&o.rotate(Math.PI/2),t&&fM.has(y)&&o.translate(b*.3,-b*.3),o.fillText(y,0,b*.04),o.restore()})),m){let f=Math.round(t?n*.06:s*.11);for(;o.font=`700 ${f}px ${or}`,!(o.measureText(m).width<=n*.92||f<=14);)f-=2;o.fillStyle="rgba(226,232,240,.92)",o.fillText(m,n/2,t?s*.93:s*.91,n*.94)}l.g.value.set(b,M,w,x.length),l.n.value.set(x[0]?x[0].length:0,x[1]?x[1].length:0,x[2]?x[2].length:0,x[3]?x[3].length:0),l.t.value.z=_,l.t.value.w=g,a.needsUpdate=!0}function u(){a&&(a.dispose(),a=null)}return{u:l,draw:d,dispose:u}}function dM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ea(1024,256),r=new cn(n),i&&i(r)),s.clearRect(0,0,1024,256),s.textAlign="center",s.textBaseline="middle";let h=150;for(;s.font=`900 ${h}px ${or}`,!(s.measureText(l).width<=1024*.94||h<=40);)h-=6;s.lineJoin="round",s.shadowColor="rgba(0,0,0,.9)",s.shadowBlur=18,s.lineWidth=h*.09,s.strokeStyle="rgba(2,3,8,.8)",s.strokeText(l,1024/2,256*.62),s.fillStyle="#fff",s.fillText(l,1024/2,256*.62),c&&(s.font=`800 46px ${or}`,s.fillStyle="#ffe08a",s.fillText(c,1024/2,256*.15)),s.shadowBlur=0,r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{tex:r,draw:o,dispose:a}}function pM(i){let n=null,s=null,r=null;function o(l,c){r||([n,s]=Ea(640,200),r=new cn(n),r.colorSpace=Ze,i&&i(r)),s.clearRect(0,0,640,200),s.fillStyle="rgba(255,196,64,.95)";let h=40;s.beginPath(),s.moveTo(h,8),s.arcTo(632,8,632,192,h),s.arcTo(632,192,8,192,h),s.arcTo(8,192,8,8,h),s.arcTo(8,8,632,8,h),s.fill(),s.fillStyle="#1a1200",s.textAlign="center",s.textBaseline="middle",s.font=`900 78px ${or}`,s.fillText(l||"YOU",640/2,c?200*.38:200/2,640*.9),c&&(s.font=`700 44px ${or}`,s.fillText(c,640/2,200*.74,640*.9)),r.needsUpdate=!0}function a(){r&&(r.dispose(),r=null)}return{draw:o,ready:()=>!!r,asp:640/200,dispose:a}}function mM(){let[t,e]=Ea(768,128);e.textAlign="center",e.textBaseline="middle";let n=(r,o,a=78)=>{e.font=`${a}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,e.fillText(r,o*128+128/2,128/2+4)};n("\u{1F4E3}",0),n("\u{1F44F}",1),n("\u{1F44F}",2,64),e.font=`900 30px ${or}`,e.fillStyle="#fff",e.fillText("2\xB74",256+128/2,128*.86),e.strokeStyle="#fff",e.lineWidth=13,e.lineCap="round",e.lineJoin="round";for(let r of[12,-18])e.beginPath(),e.moveTo(416,128/2+r+14),e.lineTo(448,128/2+r-14),e.lineTo(480,128/2+r+14),e.stroke();e.save(),e.translate(512+128/2,128/2+6),e.rotate(-.5),e.fillStyle="#fff",e.fillRect(-9,-44,18,62),e.fillStyle="#9aa3b2",e.fillRect(-11,18,22,26),e.restore(),e.lineWidth=7,e.beginPath(),e.arc(512+128/2,128*.95,52,Math.PI*1.2,Math.PI*1.8),e.stroke(),n("\u{1F64C}",5);let s=new cn(t);return s.colorSpace=Ze,s}function gM(){let[i,t]=Ea(128,128),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,220,140,.95)"),e.addColorStop(.5,"rgba(255,170,60,.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new cn(i);return n.colorSpace=Ze,n}var xM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }`,vM=`
  varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vV;
  uniform vec3 uPal[8], uC1, uC2, uC3; uniform float uNCol, uColIdx, uTime, uSwing, uHit, uRaise, uFireK; uniform vec2 uCen;
  uniform vec4 uFrame; uniform float uGAsp, uAsp, uMirror, uModeA, uModeB, uVjA, uVjB, uTr, uTrType, uScreen, uDots, uSeed;
  uniform float uLvl, uReduce, uHouse;
  uniform sampler2D uCrowd; uniform float uCrowdAsp; uniform vec4 uYou; uniform sampler2D uYouTex; uniform float uYouAsp;
  uniform sampler2D uPopTex; uniform float uPop, uPopDim;
  uniform vec4 uNotes[${nh}]; uniform float uNoteN, uSpan, uBeatX, uBeatP; uniform sampler2D uIcons;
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
    for (int i = 0; i < ${nh}; i++) {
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
  }`;var _M=()=>{};function xm(i,t){let e=typeof t=="number"?Array.from({length:t},()=>({x:0,y:0,z:0,sx:1,sy:1})):t,n=e.length,s=new Ne(1,1);s.translate(0,.5,0);let r=new Float32Array(n);for(let u=0;u<n;u++)r[u]=u;s.setAttribute("aSeed",new Qe(r,1));let o=new Fe({uniforms:{...i},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:`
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
      }`}),a=new bn(s,o,Math.max(1,n));a.count=n;let l=new Pe,c=new H,h=new Sn,d=new H;for(let u=0;u<n;u++){let p=e[u];l.compose(c.set(p.x,p.y,p.z),h,d.set(p.sx,p.sy,1)),a.setMatrixAt(u,l)}return a.instanceMatrix.needsUpdate=!0,a.renderOrder=3,a.frustumCulled=!1,a.raycast=_M,a}function vm(i,t){let e=t>=0&&t<2.4?Math.min(1,t*6)*(1-Math.min(1,Math.max(0,(t-1)/1.3))):0;return i.uFireT.value=t,i.uFireK.value=e,t>=0&&t<2.4}var yM={truss:24,mh:30,up:22,follow:40},MM={truss:.3,mh:.4,up:.24,follow:.32},SM={truss:[.1,2.2],mh:[.04,.55],up:[.05,.9],follow:[.12,1.3]},bM={truss:.55,mh:.6,up:.4},wM=new Zt("#fff3df"),TM=new Zt("#eef2ff"),_m=()=>{};function ym(i,t,e,{scale:n=1}={}){let s=Object.fromEntries(Object.entries(yM).map(([C,lt])=>[C,lt*n])),r=[],o=[];for(let C of["truss","mh","up","follow"]){let lt=e[C]||0;for(let ht=0;ht<lt;ht++){let j=r.length,tt=C!=="follow"?o.length:-1;tt>=0&&o.push(j),r.push({position:new H,userData:{kind:C,i:ht,n:lt,side:ht%2?1:-1,ph:ht*1.7,col:ht%3,idx:j,lensIdx:tt}})}}let a=r.length,l=o.length,c=new hn(1,1,1,28,1,!0);c.translate(0,-.5,0);let h=new Float32Array(a*4),d=new Float32Array(a*3),u=new Float32Array(a*2);for(let C=0;C<a;C++){let{kind:lt}=r[C].userData,[ht,j]=SM[lt];h[C*4]=ht,h[C*4+1]=j*n,h[C*4+2]=s[lt],h[C*4+3]=MM[lt],u[C*2]=s[lt],u[C*2+1]=.5}let p=new Qe(d,3),m=new Qe(u,2);c.setAttribute("aGeom",new Qe(h,4)),c.setAttribute("aCol",p),c.setAttribute("aDyn",m);let _=new Fe({uniforms:{...t},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:`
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
      ${Ei}
      void main() {
        float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.8);
        float a = vI * vK * f * pow(1.0 - vT, 1.3) * smoothstep(0.0, .03, vT) * mix(.45, 1.0, fogK(vD));
        gl_FragColor = vec4(vCol, a);
      }`}),x=new bn(c,_,Math.max(1,a));x.count=a,x.frustumCulled=!1,x.raycast=_m,a>0&&i.add(x);let g=new Ne(1,1),S=new Float32Array(Math.max(1,l)*3),b=new Float32Array(Math.max(1,l)),M=new Qe(S,3),w=new Qe(b,1);g.setAttribute("aCol",M),g.setAttribute("aI",w);let f=new Fe({transparent:!0,depthWrite:!1,blending:tn,vertexShader:`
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
      }`}),v=new bn(g,f,Math.max(1,l));v.count=l,v.renderOrder=3,v.frustumCulled=!1,v.raycast=_m,l>0&&i.add(v);let y=new H,L=new H,E=new Pe,D=new Sn,O=new H(1,1,1),q=new Zt;function N(){let C=Math.sqrt(n);for(let lt=0;lt<l;lt++){let ht=r[o[lt]],{kind:j}=ht.userData,tt=bM[j]*C;y.copy(ht.position).add(L.set(0,j==="truss"?-.3:0,.3)),E.compose(y,D,L.set(tt,tt,tt)),v.setMatrixAt(lt,E)}l>0&&(v.instanceMatrix.needsUpdate=!0)}function X(C){for(let lt=0;lt<a;lt++){let{kind:ht,i:j,col:tt,lensIdx:st}=r[lt].userData;ht==="follow"?q.copy(wM):ht==="mh"&&j%3!==1?q.copy(TM):q.set(C[tt%C.length]),d[lt*3]=q.r,d[lt*3+1]=q.g,d[lt*3+2]=q.b,st>=0&&(S[st*3]=q.r,S[st*3+1]=q.g,S[st*3+2]=q.b)}p.needsUpdate=!0,l>0&&(M.needsUpdate=!0)}let z=new H,$=new Sn,gt=new H(0,-1,0),et=new H;function B(C,{floorY:lt,follow:ht,fk:j=0}){for(let tt=0;tt<a;tt++){let st=r[tt],{kind:Tt,side:K,ph:Ct,i:Ft,n:yt,lensIdx:Wt}=st.userData,Xt=s[Tt],Nt=.5;if(Tt==="truss"){let qt=K*(.15+.25*Math.sin(C.t*.31+Ct))+Math.sin(C.swing*Math.PI*.5+Ct)*.06,ae=.35+.35*(.5+.5*Math.sin(C.t*.23+Ct*1.3))+C.raise*.2;z.set(Math.sin(qt)*Math.sin(ae),-Math.cos(ae),Math.cos(qt)*Math.sin(ae)).normalize(),Xt=Math.min(1.4,(st.position.y-lt)/-z.y/s.truss)*s.truss,Nt=.55+C.hit*.6+C.raise*.5}else if(Tt==="mh"){let qt=(Ft-(yt-1)/2)/((yt-1)/2),ae=Ft%2?1:-1,_e=.5+.5*Math.sin(C.t*.45+Math.floor(Ft/2)*.7),Qt=ae*(.16+.34*_e)+qt*.12+Math.sin(C.swing*Math.PI+Ft)*.04,ue=.08+.14*(.5+.5*Math.sin(C.t*.3+Ct))+C.raise*.45;z.set(Math.sin(Qt),Math.cos(Qt)*Math.cos(ue),Math.sin(ue)).normalize(),Nt=.35+C.hit*1+C.raise*.45+j*.3}else if(Tt==="up"){let ae=(Ft-(yt-1)/2)/((yt-1)/2)*(.32+.18*Math.sin(C.t*.4))+Math.sin(C.swing*Math.PI+Ft*.4)*.1,_e=.12+C.raise*.4+.06*Math.sin(C.t*.5+Ct);z.set(Math.sin(ae),Math.cos(ae)*Math.cos(_e),Math.sin(_e)).normalize(),Nt=.45+C.hit*.9+C.raise*.4}else ht(st,C,et),z.subVectors(et,st.position),Xt=z.length(),z.normalize(),Nt=.7+C.raise*.3;$.setFromUnitVectors(gt,z),E.compose(st.position,$,O),x.setMatrixAt(tt,E),u[tt*2]=Xt,u[tt*2+1]=Nt,Wt>=0&&(b[Wt]=Nt*(.3+.7*Math.max(0,z.z)))}x.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,l>0&&(w.needsUpdate=!0)}return{beams:r,beamMesh:x,lensMesh:v,placeLenses:N,setColors:X,update:B}}var Mm=()=>{},AM=`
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
  }`,EM=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uWater, uHit;
  ${Ei}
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
  }`,CM=`
  attribute float aAlt;
  varying float vT; varying float vD; varying float vAlt;
  void main() {
    vT = clamp(-position.y / 140.0, 0.0, 1.0);
    vAlt = aAlt;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,RM=`
  varying float vT; varying float vD; varying float vAlt;
  uniform vec3 uC1, uC2; uniform float uI;
  ${Ei}
  void main() {
    vec3 col = mix(uC1, uC2, vAlt);
    float a = uI * pow(1.0 - vT, 1.15) * smoothstep(0.0, 0.02, vT) * mix(0.4, 1.0, fogK(vD));
    gl_FragColor = vec4(col, a);
  }`;function PM({venue:i,seats:t=[],front:e,zBack:n}){let s=i&&i.floor&&i.floor.w?i.floor.w/2:48,r=i&&i.floor&&i.floor.d?i.floor.d/2:Math.abs(n||90),o=Math.max(0,r-s),a=1/0,l=0,c=!1;for(let M=0;M<t.length;M++){let w=t[M];if(w.kind!=="floor")continue;c=!0,w.z<a&&(a=w.z);let f=Math.max(-o,Math.min(o,w.z)),v=Math.hypot(w.x,w.z-f);v>l&&(l=v)}c||(l=s*.84,a=e+5);let h=Math.min(s-1.5,Math.max(l+1.5,(l+s)/2)),d=Math.min(a-2.2,(e+a)/2),u=Math.max(0,-o-d),p=Math.sqrt(Math.max(1,h*h-u*u)),m=Math.asin(Math.min(.95,u/h)),_=[],x=(M,w,f,v,y,L)=>{for(let E=0;E<L;E++){let D=v+(y-v)*(E/L);_.push([M+Math.cos(D)*f,w+Math.sin(D)*f])}};for(let M=0;M<24;M++)_.push([-p+2*p*M/24,d]);m>.01&&x(0,-o,h,-m,0,10);for(let M=0;M<24;M++)_.push([h,-o+2*o*M/24]);x(0,o,h,0,Math.PI,48);for(let M=0;M<24;M++)_.push([-h,o-2*o*M/24]);m>.01&&x(0,-o,h,Math.PI,Math.PI+m,10);let g=[0];for(let M=0;M<_.length;M++){let w=_[M],f=_[(M+1)%_.length];g.push(g[M]+Math.hypot(f[0]-w[0],f[1]-w[1]))}let S=g[_.length]||1;function b(M){let w=(M%1+1)%1*S,f=0,v=_.length;for(;v-f>1;){let O=f+v>>1;g[O]<=w?f=O:v=O}let y=_[f],L=_[(f+1)%_.length],E=g[f+1]-g[f]||1,D=(w-g[f])/E;return{x:y[0]+(L[0]-y[0])*D,z:y[1]+(L[1]-y[1])*D,yaw:Math.atan2(L[0]-y[0],L[1]-y[1])}}return{rx:h,zFront:d,total:S,at:b}}function IM({venue:i,front:t,zBack:e}){let n=Math.min(48,i.floor.w*.42),s=Math.min(54,(e-t)*.42),r=t+s+8;return{rx:n,rz:s,cz:r,at(o){let a=o*Math.PI*2;return{x:Math.sin(a)*n,y:22+Math.sin(a*2)*1.8,z:r-Math.cos(a)*s}}}}function Sm({scene:i,stage:t,U:e,st:n,mainScreen:s,cagePos:r,front:o,trussY:a,zBack:l,venue:c,seats:h=[],fxCfg:d={},mobile:u=!1,reduce:p=!1,silhouetteTex:m,glowTex:_}){let x=d||{},g=new mn;i.add(g);let S=new ln,b=null,M=0;if(x.splitScreen&&s){let{sc:Ct,pos:Ft}=s,yt=Ct.w/2+.15,Wt=new Dn({color:"#0b101d",roughness:.42,metalness:.55,emissive:"#152544",emissiveIntensity:.5}),Xt=new We({color:"#5fd4ff",transparent:!0,opacity:.8,blending:tn}),Nt=qt=>{let ae=new mn,_e=new oe(new ke(yt,Ct.h+.2,.14),Wt);ae.add(_e);let Qt=new oe(new Ne(.18,Ct.h),Xt);return Qt.position.set(-qt*(yt/2-.09),0,.09),ae.add(Qt),ae.position.set(Ft.x+qt*(yt/2),Ft.y,Ft.z+.12),t.add(ae),{g:ae,side:qt,x0:Ft.x+qt*(yt/2),travel:yt+1.4}};b={list:[Nt(-1),Nt(1)],seamMat:Xt,doorMat:Wt}}let w={uWater:{value:0}},f=null,v=!1,y=0,L=0;function E(){if(v||!x.water)return;v=!0;let Ct=new Fe({uniforms:{...e,...w},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:AM,fragmentShader:EM}),Ft=new Ne(1,1);Ft.translate(0,.5,0);let yt=u?4:6;f=new bn(Ft,Ct,yt);for(let Wt=0;Wt<yt;Wt++){let Xt=(Wt+.5)/yt-.5;S.position.set(Xt*(n.w*.78),n.h,o-.45),S.rotation.set(0,0,0),S.scale.set(2.8,12.5,1),S.updateMatrix(),f.setMatrixAt(Wt,S.matrix)}f.instanceMatrix.needsUpdate=!0,f.visible=!1,f.frustumCulled=!1,f.raycast=Mm,g.add(f)}let D={uI:{value:0}},O=null,q=[],N=!1;function X(){if(N||!x.lasers)return;N=!0;let Ct=u?12:20,Ft=new hn(.035,.18,140,6,1,!0);Ft.translate(0,-70,0);let yt=new Float32Array(Ct);for(let Xt=0;Xt<Ct;Xt++){let Nt=Xt/(Ct-1)*2-1;yt[Xt]=Xt%2?1:0,q.push({k:Nt,x:Nt*(n.w*.44),y:a-.2,z:r.z+1.5})}Ft.setAttribute("aAlt",new Qe(yt,1));let Wt=new Fe({uniforms:{...e,...D},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:CM,fragmentShader:RM});O=new bn(Ft,Wt,Ct),O.visible=!1,O.frustumCulled=!1,O.raycast=Mm,g.add(O)}let z=null,$=!1,gt=!1,et=0,B=null,C=null,lt=null,ht=null,j=x.roam||"";function tt(){if(!($||!j)){if($=!0,j==="balloon"){z=new mn,C=new Dn({color:"#dbeafe",emissive:"#38c6ff",emissiveIntensity:.7,roughness:.35,metalness:.15,transparent:!0,opacity:.92});let Ct=new oe(new ra(4.2,20,14),C);Ct.position.y=6.2,z.add(Ct),B=new wi(new pi({map:_,color:"#5fd4ff",transparent:!0,opacity:.5,blending:tn,depthWrite:!1})),B.scale.set(14,14,1),B.position.y=6.2,z.add(B);let Ft=new We({color:"#cbd5e1"});for(let[Xt,Nt]of[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]){let qt=new oe(new hn(.03,.03,3.2,4),Ft);qt.position.set(Xt,2.5,Nt),z.add(qt)}let yt=new oe(new ke(2.1,1.1,2.1),new Dn({color:"#1e293b",emissive:"#1e3a5f",emissiveIntensity:.5,roughness:.5}));yt.position.y=.55,z.add(yt);let Wt=new wi(new pi({map:m,transparent:!0,depthWrite:!1}));Wt.scale.set(1.25,2.1,1),Wt.position.set(0,1.55,0),z.add(Wt),z.visible=!1,i.add(z)}else if(j==="cart"){lt=PM({venue:c,seats:h,front:o,zBack:l}),z=new mn,C=new Dn({color:"#172033",emissive:"#38c6ff",emissiveIntensity:.55,roughness:.4,metalness:.5});let Ct=new oe(new ke(2.2,1.4,3.4),C);Ct.position.y=.7,z.add(Ct);let Ft=new oe(new ke(2.35,.16,3.55),new We({color:"#7dd3fc"}));Ft.position.y=1.42,z.add(Ft),B=new wi(new pi({map:_,color:"#5fd4ff",transparent:!0,opacity:.45,blending:tn,depthWrite:!1})),B.scale.set(8,8,1),B.position.y=2.4,z.add(B);let yt=new wi(new pi({map:m,transparent:!0,depthWrite:!1}));yt.scale.set(1.25,2.1,1),yt.position.set(0,2.45,0),z.add(yt),z.visible=!1,i.add(z)}}}function st(Ct){if(z){if(j==="balloon"){ht=ht||IM({venue:c,front:o,zBack:l});let Ft=ht.at(Ct);z.position.set(Ft.x,Ft.y,Ft.z)}else if(j==="cart"&&lt){let Ft=lt.at(Ct);z.position.set(Ft.x,.05,Ft.z),z.rotation.y=Ft.yaw}}}function Tt(Ct){return j?(gt=!!Ct,gt&&(tt(),st(et)),gt):!1}function K(Ct,Ft,yt,Wt){if(b){M+=((Ft?1:0)-M)*Math.min(1,Ct*(p?40:1.8));let qt=M<.5?2*M*M:1-Math.pow(-2*M+2,2)/2;b.list.forEach(ae=>{ae.g.position.x=ae.x0+ae.side*ae.travel*qt,ae.g.visible=M<.995}),b.seamMat.color.copy(e.uC1.value),b.seamMat.opacity=(1-qt)*(.45+.45*(1-Wt))}let Xt=Ft||Wt<.98;if(x.water&&(Xt||y>.02)){E(),Xt&&e.uFireK.value>.1&&(L=Math.max(L,2.4)),L>0&&(L=Math.max(0,L-Ct));let Nt=Xt&&yt?Math.max(e.uFireK.value,L>0?Math.min(1,L*.8):0,yt.raise>.65?(yt.raise-.55)*1.6:0):0;y+=(Nt-y)*Math.min(1,Ct*(Nt>y?7:2.6)),w.uWater.value=y,f&&(f.visible=y>.02)}if(x.lasers&&(Xt||N)){Xt&&X();let Nt=Xt&&yt,qt=yt&&yt.t||0,ae=yt&&yt.hit||0,_e=yt&&yt.raise||0,Qt=e.uFireK.value,ue=Nt?gn.clamp(.16+ae*.34+_e*.36+Qt*.45,0,.95):0;if(O&&(O.visible=ue>.04,D.uI.value=ue,O.visible)){S.scale.set(1,1,1);for(let ce=0;ce<q.length;ce++){let ye=q[ce],Ce=p?0:Math.sin(qt*.9+ye.k*2.2)*.28,Ae=-Math.PI*.68-Math.cos(qt*.55+Math.abs(ye.k)*1.6)*.16;S.position.set(ye.x,ye.y,ye.z),S.rotation.set(Ae,ye.k*.55+Ce,ye.k*.38),S.updateMatrix(),O.setMatrixAt(ce,S.matrix)}O.instanceMatrix.needsUpdate=!0}}if(j&&(gt||$)){let Nt=gt&&Xt;if(Nt&&tt(),z&&(z.visible=Nt,Nt)){p||(et=(et+Ct/46)%1),st(et);let qt=e.uC1.value;C&&C.emissive.copy(qt),B&&B.material.color.copy(qt)}}}return{update:K,setRoam:Tt,triggerWater(){x.water&&(E(),L=2.4)},isRoam:()=>gt&&!!j,roamKind:()=>j,state:()=>({doors:b?+M.toFixed(2):null,water:x.water?+y.toFixed(2):null,lasers:O&&O.visible?q.length:0,roam:gt&&j?j:null})}}var LM=`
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
  }`,DM=`
  uniform vec3 uC1; uniform float uFireK;
  varying float vAlpha; varying float vD;
  ${Ei}
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0) discard;
    float g = exp(-r * r * 3.8);
    vec3 col = mix(mix(uC1, vec3(0.82, 0.94, 1.0), 0.55), vec3(1.0, 0.55, 0.22), uFireK * 0.65);
    gl_FragColor = vec4(col, g * vAlpha * fogK(vD));
  }`,NM=`
  varying vec2 vUv; varying float vD;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vD = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`,UM=`
  varying vec2 vUv; varying float vD;
  uniform vec3 uC1, uC2; uniform float uTime, uHit, uRaise, uFireK, uHouse, uLayer;
  ${Ei}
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
  }`,FM=`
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
  }`,OM=`
  uniform vec3 uC1;
  varying float vGlint; varying float vAlpha; varying float vHue;
  void main() {
    if (vAlpha <= 0.01) discard;
    // \u9280\u8272\u91D1\u5C6C\u57FA\u5E95\uFF0B\u90E8\u5206 Ado \u51B7\u85CD\u5F69\u5E36\uFF0C\u7FFB\u8F49\u5230\u53D7\u5149\u89D2\u6642\u9583\u767D\u5149
    vec3 silver = vec3(0.82, 0.90, 1.0);
    vec3 tint = mix(silver, mix(uC1, vec3(0.45, 0.88, 1.0), 0.45), step(0.55, vHue));
    vec3 col = mix(tint * 0.65, vec3(1.0, 1.0, 1.0), 0.35 + vGlint * 0.65);
    gl_FragColor = vec4(col, vAlpha * (0.65 + vGlint * 0.35));
  }`,BM=`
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
  }`,zM=`
  varying vec2 vUv; varying float vPhase; varying float vD;
  uniform vec3 uC1; uniform float uTime, uHit, uRaise, uFireK, uHouse;
  ${Ei}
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
  }`;function bm({scene:i,camera:t,U:e,st:n,front:s,trussY:r,zBack:o,venue:a,mobile:l=!1,reduce:c=!1,glowTex:h}){let d=l?180:380,u=l?140:280,p=!1,m=null,_=null,x=null,g=[],S=null,b=null,M=null,w=null,f=null,v=null,y=null,L=l?1:2,E=99,D=0,O=-99,q=new Zt,N=new Zt("#ffffff");function X(){p&&(m.visible=!c&&L>=1,_.setDrawRange(0,L>=2?d:Math.round(d*.55)),g[0].visible=L>=1,g[1].visible=L>=2,S.instanceCount=L>=2?u:Math.round(u*.6))}function z(){if(p)return;p=!0;let B=new mn;i.add(B);let C=a.floor.w,lt=Math.min(95,Math.abs(o-s)+18),ht=Math.max(16,r+4);_=new dn;let j=new Float32Array(d*3),tt=new Float32Array(d*3),st=1337,Tt=()=>(st=st*16807%2147483647)/2147483647;for(let kt=0;kt<d;kt++)j[kt*3]=(Tt()-.5)*C*1.15,j[kt*3+1]=Tt()*ht,j[kt*3+2]=s-6+Tt()*lt,tt[kt*3]=Tt(),tt[kt*3+1]=Tt(),tt[kt*3+2]=Tt();_.setAttribute("position",new Cn(j,3)),_.setAttribute("aSeed",new Cn(tt,3)),x={uPR:{value:1},uSpan:{value:[C,ht]}};let K=new Fe({uniforms:{...e,...x},transparent:!0,depthWrite:!1,blending:tn,vertexShader:LM,fragmentShader:DM});m=new Qs(_,K),m.frustumCulled=!1,m.layers.set(2),B.add(m);let Ct=Math.min(C*.95,n.w*1.85),Ft=Math.min(36,Math.max(20,lt*.42)),yt=new Ne(Ct,Ft);for(let kt=0;kt<2;kt++){let Bt=new Fe({uniforms:{...e,uLayer:{value:kt}},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:NM,fragmentShader:UM}),At=new oe(yt,Bt);At.rotation.x=-Math.PI/2,At.position.set(0,n.h+.35+kt*1.75,s+Ft*.32-4),At.layers.set(2),B.add(At),g.push(At)}let Wt=new Ne(1,1);S=new Ti,S.index=Wt.index,S.attributes.position=Wt.attributes.position;let Xt=new Float32Array(u*3),Nt=new Float32Array(u*3),qt=new Float32Array(u*4);for(let kt=0;kt<u;kt++){let Bt=kt%4-1.5;Xt[kt*3]=Bt*(n.w*.24)+(Tt()-.5)*1.4,Xt[kt*3+1]=n.h+.3,Xt[kt*3+2]=s-.3,Nt[kt*3]=Bt*3.8+(Tt()-.5)*14,Nt[kt*3+1]=14+Tt()*13,Nt[kt*3+2]=9+Tt()*24,qt[kt*4]=Tt()*Math.PI*2,qt[kt*4+1]=3.2+Tt()*5.5,qt[kt*4+2]=Tt(),qt[kt*4+3]=Tt()*.28}S.setAttribute("aOrigin",new Qe(Xt,3)),S.setAttribute("aVel",new Qe(Nt,3)),S.setAttribute("aMisc",new Qe(qt,4)),S.instanceCount=u,b={uAge:{value:99}};let ae=new Fe({uniforms:{...e,...b},transparent:!0,depthWrite:!1,side:Xe,vertexShader:FM,fragmentShader:OM});M=new oe(S,ae),M.frustumCulled=!1,M.visible=!1,B.add(M);let _e=l?6:8,Qt=new Ne(2,2),ue=new Ti;ue.index=Qt.index,ue.attributes.position=Qt.attributes.position,ue.attributes.uv=Qt.attributes.uv;let ce=new Float32Array(_e*3),ye=new Float32Array(_e);for(let kt=0;kt<_e;kt++){let Bt=(kt+.5)/_e-.5;ce[kt*3]=Bt*(n.w*.88),ce[kt*3+1]=r-.45,ce[kt*3+2]=s-1.2,ye[kt]=kt*1.15}ue.setAttribute("aPos",new Qe(ce,3)),ue.setAttribute("aPhase",new Qe(ye,1)),ue.instanceCount=_e;let Ce=new Fe({uniforms:{...e,uSize:{value:Math.max(2,Math.min(3.6,n.w*.075))}},transparent:!0,depthWrite:!1,blending:tn,vertexShader:BM,fragmentShader:zM});w=new oe(ue,Ce),w.frustumCulled=!1,w.renderOrder=4,w.layers.set(2),B.add(w),f=new mn,f.visible=!1,f.layers.set(2);let Ae=new oe(new hn(.017,.015,.13,10),new Dn({color:"#151926",roughness:.55,metalness:.35}));Ae.position.y=.065;let Z=new oe(new hn(.021,.018,.024,10),new Dn({color:"#94a3b8",roughness:.3,metalness:.8}));Z.position.y=.135,v=new We({color:"#02b4f5",toneMapped:!1});let Se=new oe(new hn(.019,.018,.22,12),v);Se.position.y=.255,y=new We({map:h,color:"#02b4f5",transparent:!0,opacity:.52,blending:tn,depthWrite:!1,side:Xe});let Me=new oe(new Ne(.32,.44),y);Me.position.set(0,.255,-.01),f.add(Ae,Z,Se,Me),f.traverse(kt=>{kt.layers.set(2),kt.renderOrder=8}),t.add(f),t.parent||i.add(t),X()}function $(){c||(z(),E=0,b.uAge.value=0,M.visible=!0)}function gt(){D=Math.min(1,D+.85)}function et(B,C,lt,{house:ht,mode:j,cmp:tt,pr:st}){let Tt=C&&ht<.92;if(!p){if(!Tt&&E>=11)return;z()}x.uPR.value=st||1,D=Math.max(0,D-B*3.4),E<11?(E+=B,b.uAge.value=E,M.visible=E<10.6):M.visible=!1,w.visible=Tt&&!c,L>=1&&(g[0].visible=Tt,g[1].visible=Tt&&L>=2),m.visible=Tt&&!c&&L>=1,Tt&&lt&&(lt.fire||lt.raise>.88&&lt.hit>.72)&&(lt.t-O>15||E>10.5)&&(O=lt.t,$());let K=Tt&&j==="seat"&&!tt;if(f.visible=K,K&&lt){let Ct=c?0:Math.sin(lt.swing*Math.PI),Ft=lt.hit||0,yt=lt.raise||0,Wt=D*.11+yt*.04;f.position.set(.24-Ct*.018,-.34+Math.abs(Ct)*.038+Ft*.016+Wt,-.52),f.rotation.set(.18-Ct*.34-D*.45-yt*.14,-.14,.24-Ct*.18),q.copy(e.uC1.value),v.color.copy(q).lerp(N,.22+Ft*.25+D*.3),y.color.copy(q),y.opacity=.42+Ft*.24+yt*.16+D*.28}}return{update:et,launchConfetti:$,pump:gt,setTier(B){L=Math.max(0,Math.min(2,B)),X()},state(){return{tier:L,confetti:p?M.visible:!1,blinders:p?w.visible:!1,penlight:p?f.visible:!1,haze:p?g.filter(B=>B.visible).length:0}}}}var af=new Ne(1,1);function lf(i,t){let e=new Ti;return e.index=af.index,e.setAttribute("position",af.getAttribute("position")),e.setAttribute("uv",af.getAttribute("uv")),e.instanceCount=0,Object.entries(i).forEach(([n,s])=>e.setAttribute(n,new Qe(new Float32Array(t*s),s))),e}var wm=`
  uniform vec3 uPal[8];
  uniform float uNCol, uColIdx, uSwing, uJump, uClap, uClapPulse, uStand;
  vec3 palAt(float i) {
    int k = int(mod(i + .5, uNCol));
    vec3 c = uPal[0];
    for (int j = 1; j < 8; j++) if (j == k) c = uPal[j];
    return c;
  }
  float bounce(float ph) { return uJump * abs(sin((uSwing + ph * .12) * 3.14159265)); }
`,Tm=`
  attribute vec2 aMeta;
  uniform vec3 uSkipA, uSkipB;
  vec3 billR(vec3 p) { vec3 to = cameraPosition - p; vec2 h = normalize(vec2(to.z, -to.x) + 1e-5); return vec3(h.x, 0.0, h.y); }
  vec3 faceF() { return vec3(sin(aMeta.x), 0.0, cos(aMeta.x)); }
  float headTop() { return aMeta.y * mix(.74, 1.0, uStand); }   // \u5750\u8457\u982D\u9802\u7D04\u662F\u8EAB\u9AD8\u7684 74%
  bool isSkipped(vec3 p) { vec3 dA = p - uSkipA, dB = p - uSkipB; return dot(dA, dA) < 0.04 || dot(dB, dB) < 0.04; }
`,kM=`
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
`,GM=`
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
`;function Am(i,{billboard:t=!1,base:e=[.012,.014,.022],lit:n=null}={}){let s=o=>`vec3(${o.map(a=>a.toFixed(3)).join(", ")})`,r=t?`
        vec2 o = vec2(position.x * .62, position.y * .78 + .39) * aSeed.w;
        vec3 b = aBase + vec3(0.0, headTop() - .69 * aSeed.w, 0.0);
        vec3 w = b + billR(b) * o.x + vec3(0.0, o.y, 0.0);`:`
        vec3 w = aBase + vec3(position.x * .62, position.y * .78 + .39, 0.0) * aSeed.w;`;return new Fe({uniforms:i,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      varying vec2 vP; varying float vD; varying vec3 vCol; varying float vSeed; varying float vLit;
      ${wm}
      ${t?Tm:""}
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
      ${Ei}
      ${kM}
      ${n?GM:""}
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
      }`})}function Em(i,{billboard:t=!1,near:e=[9,16]}={}){let n=t?`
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
        w.y += uRaise * (.3 + aSeed.z * .25) + uClap * (.1 + open * .02) + bounce(aSeed.x);`,s=t?" varying float vFar;":"";return new Fe({uniforms:i,transparent:!0,depthWrite:!1,blending:tn,vertexShader:`
      attribute vec3 aBase; attribute vec4 aSeed;
      uniform float uAmp, uRaise, uBright;
      varying vec2 vM; varying vec3 vCol; varying float vA;${s}
      const vec2 SIZE = vec2(.3, .36);
      ${Ei}
      ${wm}
      ${t?Tm:""}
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
      }`})}function eo(i,t,e){let n=i.shell.roof;if(n.open||n.profile==="flat")return n.y0;let s=i.shell.plan&&i.shell.plan.center||[0,0],r=t-s[0],o=e-s[1],a=r*r+o*o;if(n.profile==="cap"){let l=n.y0-n.edgeY;if(l>0&&n.edgeR>0){let c=(n.edgeR*n.edgeR+l*l)/(2*l);return n.y0-c+Math.sqrt(Math.max(0,c*c-Math.min(a,c*c)))}}return n.y0+(n.k||0)*a}var Ca=(i,t)=>i*65536+t;function ih(){let i=new Map;return{map:i,add(t,e,n){let s=Ca(Math.floor(t/4),Math.floor(e/4)),r=i.get(s);r?(r.list.push(n),n.y<r.minY&&(r.minY=n.y),n.y>r.maxY&&(r.maxY=n.y)):i.set(s,{list:[n],minY:n.y,maxY:n.y})},near(t,e,n,s){let r=Math.floor((t-n)/4),o=Math.floor((t+n)/4),a=Math.floor((e-n)/4),l=Math.floor((e+n)/4);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){let d=i.get(Ca(c,h));if(d){let u=d.list;for(let p=0;p<u.length;p++)if(s(u[p]))return!0}}return!1}}}var Cm=i=>`${i.block}|${i.yaw.toFixed(2)}`;function sh(i){let t=ih(),e=new Map;for(let f=0;f<i.length;f++){let v=i[f];if(t.add(v.x,v.z,v),v.kind==="floor")continue;let y=Cm(v),L=e.get(y);L||e.set(y,L=new Map);let E=L.get(v.row);E||L.set(v.row,E={block:v.block,row:v.row,y:v.y,yaw:v.yaw,ax:Math.cos(v.yaw),az:-Math.sin(v.yaw),nx:Math.sin(v.yaw),nz:Math.cos(v.yaw),t0:1/0,t1:-1/0,v:0,n:0});let D=v.x*E.ax+v.z*E.az;D<E.t0&&(E.t0=D),D>E.t1&&(E.t1=D),E.v+=v.x*E.nx+v.z*E.nz,E.n++}let n=[],s=[];for(let[f,v]of e){let y=[...v.values()].sort((E,D)=>E.y-D.y),L={key:f,rows:y};y.forEach((E,D)=>{E.v/=E.n,E.i=D,E.part=L,E.link=[null,null],E.grounded=!1,s.push(E)}),n.push(L)}let r=new Map;for(let f of s){let v=`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`,y=r.get(v);y?y.push(f):r.set(v,[f])}for(let f of s)f.inside=r.get(`${f.yaw.toFixed(2)}|${f.y.toFixed(1)}`).some(v=>v.part!==f.part&&Math.abs(v.v-f.v)<.25&&v.t0<f.t0&&v.t1>f.t1);for(let f of n)f.inside=f.rows.every(v=>v.inside);let o=(f,v,y=0)=>[f.ax*v+f.nx*(f.v+y),f.az*v+f.nz*(f.v+y)];function a(f,v,y,L,E,D){let O=Math.cos(y),q=-Math.sin(y),N=Math.sin(y),X=Math.cos(y),z=Math.hypot(L,E)+.3,$=D-.4,gt=Math.floor((f-z)/4),et=Math.floor((f+z)/4),B=Math.floor((v-z)/4),C=Math.floor((v+z)/4),lt=t.map,ht=L+.25,j=E+.25,tt=-1/0;for(let st=gt;st<=et;st++)for(let Tt=B;Tt<=C;Tt++){let K=lt.get(Ca(st,Tt));if(!K||K.minY>$||K.maxY<=tt)continue;let Ct=K.list;for(let Ft=0;Ft<Ct.length;Ft++){let yt=Ct[Ft];if(yt.y>$||yt.y<=tt)continue;let Wt=yt.x-f,Xt=yt.z-v;Math.abs(Wt*O+Xt*q)<ht&&Math.abs(Wt*N+Xt*X)<j&&(tt=yt.y)}}return tt}function l(f,v,y,L,E,D,O){let q=Math.cos(y),N=-Math.sin(y),X=Math.sin(y),z=Math.cos(y),$=Math.hypot(L,E)+.3,gt=Math.floor((f-$)/4),et=Math.floor((f+$)/4),B=Math.floor((v-$)/4),C=Math.floor((v+$)/4),lt=t.map,ht=L+.23,j=E+.2;for(let tt=gt;tt<=et;tt++)for(let st=B;st<=C;st++){let Tt=lt.get(Ca(tt,st));if(!Tt||Tt.maxY+2.1<=D||Tt.minY>=O)continue;let K=Tt.list;for(let Ct=0;Ct<K.length;Ct++){let Ft=K[Ct];if(Ft.y+2.1<=D||Ft.y>=O)continue;let yt=Ft.x-f,Wt=Ft.z-v;if(Math.abs(yt*q+Wt*N)<ht&&Math.abs(yt*X+Wt*z)<j)return!0}}return!1}let c=ih(),h=1/0;for(let f of s){f.y<h&&(h=f.y);let v=Math.max(1,Math.ceil((f.t1-f.t0)/2));for(let y=0;y<=v;y++){let[L,E]=o(f,f.t0+(f.t1-f.t0)*y/v);c.add(L,E,{x:L,z:E,y:f.y})}}function d(f,v,y,L,E){let D=E-.4;if(h>D)return!1;let O=Math.cos(y),q=-Math.sin(y),N=Math.sin(y),X=Math.cos(y),z=36,$=z/2,gt=f-N*$,et=v-X*$,B=Math.abs(O)*L+Math.abs(N)*$,C=Math.abs(q)*L+Math.abs(X)*$,lt=Math.floor((gt-B)/4),ht=Math.floor((gt+B)/4),j=Math.floor((et-C)/4),tt=Math.floor((et+C)/4),st=c.map;for(let Tt=lt;Tt<=ht;Tt++)for(let K=j;K<=tt;K++){let Ct=st.get(Ca(Tt,K));if(!Ct||Ct.minY>D)continue;let Ft=Ct.list;for(let yt=0;yt<Ft.length;yt++){let Wt=Ft[yt];if(Wt.y>D)continue;let Xt=Wt.x-f,Nt=Wt.z-v,qt=-(Xt*N+Nt*X);if(qt>.3&&qt<z&&Math.abs(Xt*O+Nt*q)<L)return!0}}return!1}let u=f=>f.part.rows[0].y>=9;function p(f,v,y,L,E,D,O,q,N=!0){if(N&&a(f,v,y,L,E,D)===-1/0&&!d(f,v,y,L+(q?2.5:0),D))return{grounded:!0,h:D+.05};let X=a(f-Math.sin(y)*3,v-Math.cos(y)*3,y,L,E+3,D);return{grounded:!1,h:Math.min(D+.05,X===-1/0?2.2:Math.max(.35,O+.08,Math.min(2.2,D-X-2.1)))}}let m=[ih(),ih()];for(let f of s)f.end=[o(f,f.t0),o(f,f.t1)],m[0].add(f.end[0][0],f.end[0][1],f),m[1].add(f.end[1][0],f.end[1][1],f);function _(f,v){let[y,L]=f.end[v],E=v?1:-1,D=null,O=1/0;return m[1-v].near(y,L,11,q=>{if(q.part===f.part||Math.abs(q.y-f.y)>.36||q.nx*f.nx+q.nz*f.nz<.45)return!1;let N=q.end[1-v][0]-y,X=q.end[1-v][1]-L,z=Math.hypot(N,X),$=E*(N*f.ax+X*f.az),gt=Math.abs(N*f.nx+X*f.nz);if(z>11||$<.25||gt>.5+$*.6||z>9&&q.nx*f.nx+q.nz*f.nz>.995)return!1;let et=z+Math.abs(q.y-f.y)*3;return et<O&&(O=et,D=q),!1}),D}let x=[],g=new Map;for(let f of s)g.set(f,_(f,0));for(let f of s){let v=_(f,1);if(!v||g.get(v)!==f)continue;let[y,L]=f.end[1],[E,D]=v.end[0],O=E-y,q=D-L,N=Math.hypot(O,q),X=Math.atan2(-q,O),z=Math.min(f.y,v.y),$={a:f,b:v,x:(y+E)/2,z:(L+D)/2,yaw:X,ax:Math.cos(X),az:-Math.sin(X),nx:Math.sin(X),nz:Math.cos(X),dist:N,y:z,grounded:!1,next:null,prev:null};N>.7&&l($.x,$.z,X,N/2-.3,.2,z-.3,z-.01)||(f.link[1]=v.link[0]=$,x.push($))}for(let f of x){let v=f.a.part.rows[f.a.i+1],y=f.b.part.rows[f.b.i+1],L=v&&v.link[1]||null;L&&L.b.part===f.b.part?(f.next=L,L.prev=f):y&&y.link[0]&&y.link[0].a.part===f.a.part&&(f.next=y.link[0],y.link[0].prev=f)}let S=(f,v)=>f.i===0&&f.y>v.y+.1;for(let f of s)f.open=[0,1].map(v=>{if(f.link[v])return!1;let[y,L]=f.end[v],E=v?1:-1;return!m.some(D=>D.near(y,L,2.2,O=>O.part!==f.part&&Math.abs(O.y-f.y)<=1.2&&!S(O,f)&&O.end.some(q=>{let N=q[0]-y,X=q[1]-L,z=E*(N*f.ax+X*f.az);return z>.3&&z<2.05&&Math.abs(N*f.nx+X*f.nz)<.65})))});function b(f,v){let[y,L]=f.end[v],E=v?1:-1,D=1/0;for(let X of m)X.near(y,L,2.6,z=>{if(z.part===f.part||Math.abs(z.y-f.y)>7||S(z,f))return!1;for(let $ of z.end){let gt=$[0]-y,et=$[1]-L,B=E*(gt*f.ax+et*f.az);B>.2&&B<2.6&&Math.abs(gt*f.nx+et*f.nz)<.7&&B<D&&(D=B)}return!1});let O=D<2.6?Math.max(0,D/2+.12-.35):0;if(O<.05)return 0;let[q,N]=o(f,v?f.hi+O/2:f.lo-O/2);return l(q,N,f.yaw,O/2,.3,f.y-.35,f.y-.01)?0:O}let M=[],w=(f,v,y,L,E,D,O)=>{let q=.375+E,N=(.375-E)/2;M.push({x:v+f.nx*N,y:D-O.h/2,z:y+f.nz*N,yaw:f.yaw,w:L,h:O.h,d:q,grounded:O.grounded})};for(let f of s){let v=f.part.rows,y=v[f.i-1],L=v[f.i+1];f.lo=f.t0-.35,f.hi=f.t1+.35;let E=L?f.v-L.v:0,D=E>.575+.375-.03&&E<=1.35?E-.375+.03:.575;if(y&&y.v-f.v<1.35)for(let[z,$,gt]of[[0,f.t0,y.t0],[1,f.t1,y.t1]]){let et=z?gt-$:$-gt;if(et<.3||et>4)continue;let B=($+gt)/2+(z?.4:-.4),[C,lt]=o(f,B);l(C,lt,f.yaw,Math.max(.05,et/2-.1),.4,f.y-.5,f.y-.01)||l(C,lt,f.yaw,et/2,.25,f.y-.01,f.y+.05)||(z?f.hi=gt+.35:f.lo=gt-.35)}f.link[0]||(f.lo-=b(f,0)),f.link[1]||(f.hi+=b(f,1));let O=f.hi-f.lo,[q,N]=o(f,(f.lo+f.hi)/2),X=p(q,N,f.yaw,O/2,.45,f.y,L?L.y-f.y:0,u(f));f.grounded=X.grounded,f.bottom=f.y-X.h,w(f,q,N,O,D,f.y,X)}for(let f of x){if(f.dist<.72){f.grounded=f.a.grounded&&f.b.grounded,f.bottom=Math.max(f.a.bottom,f.b.bottom);continue}let v=.575;f.next&&(v=Math.max(v,Math.min(9,-((f.next.x-f.x)*f.nx+(f.next.z-f.z)*f.nz)-.375+.06)));let y=f.dist-.2,L=(.375-v)/2,E=(.375+v)/2;for(;y>.3&&l(f.x+f.nx*L,f.z+f.nz*L,f.yaw,y/2,E-.2,f.y-.35,f.y-.01);)y-=.2;if(y<=.3)continue;let D=f.a.grounded&&f.b.grounded,O=p(f.x,f.z,f.yaw,y/2,.45,f.y,f.next?f.next.y-f.y:0,u(f.a),D);D||(O.h=Math.min(O.h,Math.max(.35,f.y-Math.max(f.a.bottom,f.b.bottom)))),f.grounded=O.grounded,f.bottom=f.y-O.h,w(f,f.x,f.z,y,v,f.y-.004,O)}return{rows:s,parts:n,links:x,treads:M,at:o,rowOf:new Map(s.map(f=>[`${f.part.key}|${f.row}`,f]))}}function Rm(i){let t=new Map,e=[];for(let n of i){if(n.kind==="floor")continue;let s=`${Cm(n)}|${n.row}`,r=t.get(s);r?r.push(n):t.set(s,[n])}for(let n of t.values()){let s=n[0].yaw,r=Math.cos(s),o=-Math.sin(s),a=1/0,l=-1/0,c=0,h=0;for(let m of n){let _=m.x*r+m.z*o;a=Math.min(a,_),l=Math.max(l,_),c+=m.x,h+=m.z}let d=c/n.length,u=h/n.length,p=(a+l)/2-(d*r+u*o);e.push({x:d+r*p-Math.sin(s)*.1,y:n[0].y-2.2/2,z:u+o*p-Math.cos(s)*.1,yaw:s,w:l-a+.7,h:2.2,d:.95})}return e}var io=[0,23.5],rh=4,cf=()=>{};function VM(i){let t=i.pts,e=t.length,n=i.step,s=[];for(let r=0;r<e;r++){let o=t[Math.max(0,r-1)],a=t[Math.min(e-1,r+1)],l=a[0]-o[0],c=a[1]-o[1],h=Math.hypot(l,c)||1;l/=h,c/=h;let d=-c,u=l;d*(io[0]-t[r][0])+u*(io[1]-t[r][1])<0&&(d=-d,u=-u),s.push([d,u])}return{len:i.len,pose(r,o){let a=Math.max(0,Math.min(i.len,r)),l=Math.min(e-1.000001,a/n),c=Math.floor(l),h=l-c,d=t[c],u=t[Math.min(e-1,c+1)],p=s[c],m=s[Math.min(e-1,c+1)],_=p[0]+(m[0]-p[0])*h,x=p[1]+(m[1]-p[1])*h,g=Math.hypot(_,x)||1;return _/=g,x/=g,{x:d[0]+(u[0]-d[0])*h+_*o,z:d[1]+(u[1]-d[1])*h+x*o,nx:_,nz:x,yaw:Math.atan2(_,x)}}}}var oh=[4.89,4.89,6.62,10.29,13.45,16.55,19.62,22.09,23.96,26.15,27.17,28.21,30.1,30.58,31.83,32.7,32.55,32.55,32.55,32.64,32.45,32.35,32.35,32.33,32.4,32.3,32.34,32.38,32.41,32.45,32.45,32.52,32.58,31.9,31.32,30.8,30.41,29.9,29.1,29.4,29.45,29.4,29.22,30.05,30.47,30.88,31.39,32.04,32.57,32.46,32.45,32.44,32.39,32.33,32.28,32.3,32.38,32.38,32.35,32.35,32.42,32.48,32.55,32.55,32.55,32.68,31.72,30.53,29.99,28.07,27.12,26.03,23.8,22,19.38,16.33,13.23,10.03,6.33,4.88];function no(i){let t=Math.max(0,Math.min(oh.length-1.0001,i/4)),e=Math.floor(t),n=t-e;return oh[e]+(oh[e+1]-oh[e])*n}var HM=[[5.3,3.34],[6.46,3.34],[9,5.78],[12.46,8.83],[18.5,10.12],[25.5,11.44],[32.5,12.15]],WM=[[287.22,12.15],[294.5,11.39],[301,10.12],[307.24,8.83],[310.5,5.96],[313.24,3.34],[314.4,3.34]];function Pm(i,t){if(t<=i[0][0])return i[0][1];for(let e=0;e<i.length-1;e++){let[n,s]=i[e],[r,o]=i[e+1];if(t<=r)return s+(t-n)/(r-n)*(o-s)}return i[i.length-1][1]}function XM(i){return i<32.5?Pm(HM,i):i>287.22?Pm(WM,i):12.05}var YM=[[76.17,90.5,6],[90.5,104.4,10],[104.4,116.7,13],[116.7,129.4,15],[129.4,141.8,17],[141.8,178.1,18],[178.1,190.4,17],[190.4,203.1,15],[203.1,215.4,13],[215.4,229.3,10],[229.3,243.78,6]];function qM(i){let t=6;for(let[e,n,s]of YM)if(i>=e&&i<=n){t=s;break}return-27.26+(18-t)*.87-.65}function ZM(i){let t=Math.min(i-4.35,230.84-i);return t<12.8?5.8-t/12.8*3.8:t<22?2-(t-12.8)/9.2*2.2:-.25}function KM(i){let t=Math.min(i-37.95,197.57-i);return t<8.2?-8.2-t/8.2*4.6:-12.85}var Im=[24.62,28.51,31.61,33.88,37,42.78,45.32,47.84,53.84,56.34,62.03,65.48,67.92,70.87,75.22,77.37,242.29,244.42,248.83,251.78,254.21,257.59,263.35,265.86,271.84,274.4,276.94,282.68,285.85,288.11,291.93],$M=[53.35,60.45,67.55,74.65,81.75,88.85,95.95,103.05,110.15,117.25,124.35,131.45,138.55,145.65,152.75,159.85,166.95,174.05,181.15],JM=[53.6,61,68.1,75.7,82.2,89.4,96.6,103.4,110.7,117.2,123.7,131,138.1,145.4,152.4,159.4,165.9,173.3,180.9];function jM(i){let t={};for(let[B,C]of Object.entries(i.frames||{}))t[B]=VM(C);if(!t.IN2||!t.IN||!t.OUT||!t.OUTB||!t.C201||!t.C225)return null;let e=new ln;e.rotation.order="YXZ";let n=(B,C,lt,ht,j,tt,st,Tt,K=0)=>{e.position.set(C,lt,ht),e.rotation.set(K,j,0),e.scale.set(tt,st,Tt),e.updateMatrix(),B.push(e.matrix.clone())},s=[],r=[],o=[],a=[],l=[],c=[],h=[],d=[],u=[],p=[],m=[],_=[],x=[],g=[],S=[],b=(B,C,lt,ht,j)=>{let tt=new Zt(j),st=x.length/3;for(let Tt of[B,C,lt,ht])x.push(Tt[0],Tt[1],Tt[2]),g.push(tt.r,tt.g,tt.b);S.push(st,st+1,st+2,st,st+2,st+3)};function M({frame:B,u0:C,u1:lt,vFrontFn:ht,vBackFn:j,yOfV:tt,ground:st,soffitThick:Tt=.85,rearTopY:K,step:Ct=2,topCol:Ft="#5a5e66",wallCol:yt="#4a4e57",fasciaCol:Wt="#7d828c"}){let Xt=Math.max(2,Math.ceil((lt-C)/Ct)),Nt=[];for(let _e=0;_e<=Xt;_e++){let Qt=C+(lt-C)*_e/Xt,ue=ht(Qt),ce=j(Qt);if(ue<=ce+.3){Nt.push(null);continue}let ye=B.pose(Qt,ue),Ce=B.pose(Qt,ce),Ae=tt(ue)-.16,Z=tt(ce)-.16,Se=st?0:Ae-Tt,Me=st?0:Z-Tt;Nt.push({u:Qt,vf:ue,vb:ce,pf:ye,pb:Ce,yf:Ae,yb:Z,yfBot:Se,ybBot:Me,ft:[ye.x,Ae,ye.z],fb:[ye.x,Se,ye.z],bt:[Ce.x,Z,Ce.z],bb:[Ce.x,Me,Ce.z],rt:[Ce.x,Math.max(Z+1.2,K||Z+2.4),Ce.z]})}for(let _e=0;_e<Nt.length-1;_e++){let Qt=Nt[_e],ue=Nt[_e+1];!Qt||!ue||(b(Qt.ft,ue.ft,ue.bt,Qt.bt,Ft),st||b(Qt.bb,ue.bb,ue.fb,Qt.fb,"#4e535d"),b(Qt.fb,ue.fb,ue.ft,Qt.ft,st?yt:Wt),b(ue.bb,Qt.bb,Qt.rt,ue.rt,yt),Math.abs(ue.vb-Qt.vb)>.6&&b(Qt.bb,ue.bb,ue.rt,Qt.rt,yt))}let qt=Nt.find(Boolean),ae=Nt.slice().reverse().find(Boolean);qt&&(b(qt.fb,qt.ft,qt.bt,qt.bb,yt),b(qt.bb,qt.bt,qt.rt,[qt.pb.x,qt.ybBot,qt.pb.z],yt)),ae&&b(ae.bt,ae.ft,ae.fb,ae.bb,yt)}function w({frame:B,u0:C,u1:lt,vFrontFn:ht,yOfV:j,ledgeH:tt=.62,topH:st=1.14,bars:Tt=4,step:K=2.6,withLedge:Ct=!0,wallDown:Ft=!1}){let yt=Math.max(1,Math.ceil((lt-C)/K)),Wt=0;for(let Xt=0;Xt<yt;Xt++){let Nt=C+(lt-C)*Xt/yt,qt=C+(lt-C)*(Xt+1)/yt,ae=ht(Nt),_e=ht(qt),Qt=B.pose(Nt,ae),ue=B.pose(qt,_e),ce=j(ae),ye=j(_e),Ce=ue.x-Qt.x,Ae=ue.z-Qt.z,Z=ye-ce,Se=Math.hypot(Ce,Ae);if(Se<.05)continue;let Me=(Qt.x+ue.x)/2,kt=(Qt.z+ue.z)/2,Bt=(ce+ye)/2,At=-Ae/Se,Ht=Ce/Se;At*Qt.nx+Ht*Qt.nz<0&&(At=-At,Ht=-Ht);let Kt=Math.atan2(At,Ht),I=Se+.06,T=Math.hypot(Se,Z)+.05;if(Ct)if(Ft){let it=Bt+tt;n(a,Me,it/2,kt,Kt,I,it,.28),n(o,Me,Bt+tt+.04,kt,Kt,I,.08,.32)}else n(r,Me,Bt+tt/2-.06,kt,Kt,I,tt+.12,.22),n(o,Me,Bt+tt+.03,kt,Kt,I,.06,.25);if(Tt>0){let it=tt+.11;for(let Rt=0;Rt<Tt;Rt++){let Pt=Bt+it+Rt*(st-it)/Math.max(1,Tt-1),Gt=Rt===Tt-1?.032:.016;n(h,Me,Pt,kt,Kt,T,Gt,Gt)}}else st>tt+.05&&n(h,Me,Bt+st,kt,Kt,T,.034,.034);if(Wt+=Se,Xt===0||Xt===yt-1||Wt>=1.8){Wt=0;let it=Math.max(.14,st-tt+.04);n(d,Qt.x,ce+tt+it/2-.02,Qt.z,Kt,.038,it,.038)}}}let f=(B,C,lt,ht,j,tt,st,Tt,K=4.5)=>{let Ct=Math.max(1,Math.ceil(Math.abs(ht-lt)/K));for(let Ft=0;Ft<Ct;Ft++){let yt=lt+(ht-lt)*Ft/Ct,Wt=lt+(ht-lt)*(Ft+1)/Ct,Xt=C.pose(yt,j),Nt=C.pose(Wt,j),qt=C.pose((yt+Wt)/2,j),ae=Math.hypot(Nt.x-Xt.x,Nt.z-Xt.z)+.08;n(B,qt.x,tt,qt.z,qt.yaw,ae,st,Tt)}},v=B=>.12+(Math.max(1,Math.min(38,38-(B-.35)/.855))-1)/37*(6.53-.12),y=B=>B>=79.8&&B<=128||B>=190.9&&B<=239.9?27.6:B>=128&&B<=140.6||B>=178.8&&B<=190.9?16.5:B>140.6&&B<178.8?28.4:no(B);M({frame:t.IN2,u0:6.26,u1:79.8,vFrontFn:no,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2}),M({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2.5}),M({frame:t.IN2,u0:239.9,u1:313.44,vFrontFn:no,vBackFn:()=>-.35,yOfV:v,ground:!0,rearTopY:10.65,step:2});let L=B=>{let C=[[0,1.3],[4.37,1.42],[11.06,1.59],[22.09,2.39],[29.7,2.91],[55.13,6.55]];if(B<=0)return C[0][1];for(let lt=0;lt<C.length-1;lt++)if(B<=C[lt+1][0])return C[lt][1]+(B-C[lt][0])/(C[lt+1][0]-C[lt][0])*(C[lt+1][1]-C[lt][1]);return C[C.length-1][1]};for(let B of[1,-1]){let C=[[B*38,29.09],[B*54.91,4.67],[B*72.9,-13.3]],lt=[0,29.7033,55.1308];for(let ht=0;ht<2;ht++){let j=C[ht],tt=C[ht+1],st=lt[ht],Tt=lt[ht+1],K=10;for(let Ct=0;Ct<K;Ct++){let Ft=Ct/K,yt=(Ct+1)/K,Wt=(Ft+yt)/2,Xt=j[0]+(tt[0]-j[0])*Ft,Nt=j[1]+(tt[1]-j[1])*Ft,qt=j[0]+(tt[0]-j[0])*yt,ae=j[1]+(tt[1]-j[1])*yt,_e=st+(Tt-st)*Wt,Qt=L(_e),ue=qt-Xt,ce=ae-Nt,ye=Math.hypot(ue,ce)+.06,Ce=-ce/ye,Ae=ue/ye;Ce*(io[0]-(Xt+qt)/2)+Ae*(io[1]-(Nt+ae)/2)<0&&(Ce=-Ce,Ae=-Ae);let Z=Math.atan2(Ce,Ae),Se=(Xt+qt)/2,Me=(Nt+ae)/2;n(a,Se,Qt/2,Me,Z,ye,Qt,.34),n(o,Se,Qt+.04,Me,Z,ye,.08,.38),_e>=20&&(n(h,Se,Qt+.24,Me,Z,ye,.045,.045),Ct%2===0&&n(d,Xt,Qt+.14,Nt,Z,.036,.22,.036))}}}w({frame:t.IN2,u0:62.1,u1:79.8,vFrontFn:no,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),w({frame:t.IN2,u0:79.8,u1:128,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),w({frame:t.IN2,u0:128,u1:140.6,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),w({frame:t.IN2,u0:140.6,u1:178.8,vFrontFn:()=>28.4,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0}),w({frame:t.IN2,u0:178.8,u1:190.9,vFrontFn:()=>16.5,yOfV:v,ledgeH:.9,topH:1.12,bars:0,wallDown:!0}),w({frame:t.IN2,u0:190.9,u1:239.9,vFrontFn:()=>27.6,yOfV:v,ledgeH:.85,topH:1.05,bars:0,wallDown:!0}),w({frame:t.IN2,u0:239.9,u1:257.5,vFrontFn:no,yOfV:v,ledgeH:.9,topH:1.08,bars:0,wallDown:!0});let E=B=>11.32+(Math.max(1,Math.min(19,19-(B- -4.005)/.845))-1)/18*(18.35-11.32),D=B=>XM(B)+.3;M({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:D,vBackFn:()=>-4.65,yOfV:E,ground:!1,soffitThick:.88,rearTopY:20.6,step:2.2}),w({frame:t.IN2,u0:5.31,u1:314.39,vFrontFn:D,yOfV:E,ledgeH:.56,topH:1.08,bars:4,step:2.8});let O=B=>15.62+(Math.max(12,Math.min(15,15-B/.845))-12)/3*(16.79-15.62);M({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),w({frame:t.C201,u0:.8,u1:8.9,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2}),M({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,vBackFn:()=>-.55,yOfV:O,ground:!1,soffitThick:.85,rearTopY:18.2,step:2}),w({frame:t.C225,u0:2.1,u1:10.2,vFrontFn:()=>3.35,yOfV:O,ledgeH:.56,topH:1.08,bars:4,step:2});let q=B=>20.64+(Math.max(1,Math.min(8,8-(B- -4.01)/.87))-1)/7*(24.14-20.64);for(let[B,C]of[[61.8,113.4],[206.1,257.6]])M({frame:t.IN,u0:B,u1:C,vFrontFn:()=>3.12,vBackFn:()=>-4.65,yOfV:q,ground:!1,soffitThick:.6,rearTopY:26.8,step:2.5}),w({frame:t.IN,u0:B,u1:C,vFrontFn:()=>3.12,yOfV:q,ledgeH:.56,topH:1.08,bars:4,step:2.8});let N=B=>26.84+(Math.max(1,Math.min(7,7-(B- -9.74)/.87))-1)/6*(30.32-26.84);M({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,vBackFn:()=>-10.5,yOfV:N,ground:!1,soffitThick:.85,rearTopY:32.8,step:2.5}),w({frame:t.IN,u0:59.58,u1:259.93,vFrontFn:()=>-3.38,yOfV:N,ledgeH:.56,topH:1.08,bars:4,step:2.8});let X=B=>33.11+(Math.max(1,Math.min(18,18-(B- -27.26)/.87))-1)/17*(42.49-33.11);M({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,vBackFn:qM,yOfV:X,ground:!1,soffitThick:.9,rearTopY:48,step:2.4}),w({frame:t.IN,u0:76.17,u1:243.78,vFrontFn:()=>-11.2,yOfV:X,ledgeH:.56,topH:1.08,bars:4,step:2.8});let z=B=>2.83+(Math.max(1,Math.min(14,14-(B-.26)/.87))-1)/13*(6.73-2.83);M({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,vBackFn:ZM,yOfV:z,ground:!0,rearTopY:9.6,step:2.5}),w({frame:t.OUTB,u0:4.35,u1:230.84,vFrontFn:()=>11.75,yOfV:z,ledgeH:.9,topH:1.14,bars:0,step:3,wallDown:!0});let $=B=>9.5+(Math.max(1,Math.min(19,19-(B- -12.33)/.87))-1)/18*(18.77-9.5);M({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,vBackFn:KM,yOfV:$,ground:!1,soffitThick:.85,rearTopY:24.1,step:2.5}),w({frame:t.OUT,u0:37.95,u1:197.57,vFrontFn:()=>4.05,yOfV:$,ledgeH:.5,topH:1.2,bars:4,step:3});let gt=[4.09,5.36,8.42,11.48,14.54,17.6,20.63];for(let B of[1,-1]){let C=B*72.39,lt=-19.12;n(s,C,10.325,lt,0,.32,20.65,.32);let ht=B>0?Math.PI*.25:-Math.PI*.25,j=C-B*.28,tt=lt-.28,st=C-B*.54,Tt=lt-.54;n(s,st,12.36,Tt,ht,.06,16.54,.06);for(let K of gt)n(s,j,K,tt,ht,.72,.08,.06);n(u,j,12.36,tt,ht,.68,16.4,.02)}let et=null;for(let B=0;B<Im.length;B++){let C=Im[B],lt=no(C)+.12,ht=t.IN2.pose(C,lt);if(n(l,ht.x,3.02,ht.z,ht.yaw,.075,5.15,.075),B%2===0&&n(l,ht.x+ht.nx*.2,5.15,ht.z+ht.nz*.2,ht.yaw,.22,.58,.2),et&&Math.abs(C-et.u)<12){let j=(ht.x+et.x)/2,tt=(ht.z+et.z)/2,st=Math.hypot(ht.x-et.x,ht.z-et.z),Tt=Math.atan2(ht.nx+et.nx,ht.nz+et.nz);n(l,j,5.58,tt,Tt,st,.03,.03),n(_,j,3.25,tt,Tt,st,4.6,.02)}et={u:C,x:ht.x,z:ht.z,nx:ht.nx,nz:ht.nz}}for(let[B,C]of[[79.8,128],[190.9,239.9]])f(a,t.IN2,B,C,32,.78,1.56,.34,4),f(o,t.IN2,B,C,32,1.58,.08,.38,4),f(l,t.IN2,B,C,29.8,.32,.64,4.2,5);for(let B of[128.05,140.55,178.85,190.85])for(let lt=0;lt<6;lt++){let ht=lt/6,j=(lt+1)/6,tt=32.2-(ht+j)/2*15.6,st=1.48+(ht+j)/2*2.15,Tt=t.IN2.pose(B,tt);n(a,Tt.x,st/2,Tt.z,Tt.yaw,.3,st,15.6/6+.08)}f(a,t.IN2,14,306,6.2,10.6,.28,12,5.5);for(let B=16;B<=304;B+=3.6){let C=t.IN2.pose(B,6.4);n(a,C.x,10.22,C.z,C.yaw,.46,.48,10.8)}for(let B=22;B<=298;B+=9.5){let C=t.IN2.pose(B,11.2);n(l,C.x,9.92,C.z,C.yaw,.5,.45,.95)}f(r,t.IN,113.4,206.1,-6.8,21.82,.34,7.1,5),f(r,t.IN,113.4,206.1,-6.8,26.42,.38,7.1,5),f(r,t.IN,113.4,206.1,-3.28,22.34,.68,.22,4.5),f(o,t.IN,113.4,206.1,-3.28,22.72,.08,.26,4.5),f(h,t.IN,113.4,206.1,-3.28,22.98,.05,.05,4.5),f(u,t.IN,113.4,206.1,-7.25,24.15,4.1,.08,4.5),f(l,t.IN,113.4,206.1,-10.3,24.15,4.3,.32,5.5),f(p,t.IN,115,204.5,-5.8,26.18,.12,.38,5);for(let B=0;B<=18;B++){let C=113.4+92.69999999999999*B/18,lt=t.IN.pose(C,-7.25);n(r,lt.x,24.15,lt.z,lt.yaw,.26,4.25,.42);let ht=t.IN.pose(C,-3.28);n(d,ht.x,22.84,ht.z,ht.yaw,.04,.28,.04)}f(r,t.OUT,22,212.5,-12.6,24.12,.72,9.6,6),f(l,t.OUT,38,197.5,-17.4,25.3,12.2,.45,7),f(u,t.OUT,38,197.5,-10,25.8,2.55,.08,6),f(r,t.OUT,37,191,-8.2,29.35,4.25,.65,6),f(o,t.OUT,37,191,-7.85,31.42,.24,.78,6);for(let B of $M){let C=t.OUT.pose(B,-15);n(r,C.x,21.75,C.z,C.yaw,.54,5.2,.54);let lt=t.OUT.pose(B,-12);n(p,lt.x,21.35,lt.z,lt.yaw,1.4,.14,.28)}for(let B of JM){let C=t.OUT.pose(B,-9.4);n(r,C.x,25.85,C.z,C.yaw,.42,2.85,.95)}for(let B of[1,-1]){let C=B*(50.2*Math.PI/180),lt=104.5,ht=io[0]+Math.sin(C)*lt,j=io[1]-Math.cos(C)*lt,tt=Math.atan2(-Math.sin(C),Math.cos(C));n(r,ht,18.6,j,tt,19.5,17.5,2.2),n(o,ht-Math.sin(C)*1.18,18.35,j+Math.cos(C)*1.18,tt,20,.48,.55),n(o,ht-Math.sin(C)*1.18,23.85,j+Math.cos(C)*1.18,tt,20,.48,.55),n(l,ht,31.1,j,tt,14.2,7.5,1.4);for(let st of[-1,1]){let Tt=Math.cos(C)*(st*8.4),K=Math.sin(C)*(st*8.4);n(r,ht+Tt,31.1,j+K,tt,2.8,7.5,2.2)}}return n(l,-71.39,20.1,-46.25,Math.atan2(.917,.4),5.9,19.3,4.5),f(m,t.IN2,32.3,287,12.46,11.25,.96,.14,5),f(m,t.IN,62,110,3.22,20.68,.88,.14,5),f(m,t.IN,209.5,257.5,3.22,20.68,.88,.14,5),f(m,t.IN,116.3,203.4,-3.12,22.34,.58,.12,5),f(c,t.OUTB,6,230,12.15,1.61,3.22,.36,5),f(s,t.OUTB,6,230,12.15,3.31,.18,.4,5),f(l,t.OUTB,103,133,.1,8.9,4.4,.42,6),{bowl:{pos:x,col:g,idx:S},yellow:s,concrete:r,ledge:o,soffit:a,darkMetal:l,greenPad:c,rails:h,posts:d,glass:u,warmGlow:p,ribbon:m,netMesh:_}}function Lm(i,t,e,n){let s=0;for(let l=0;l<e.length;l++)s+=e[l][1].length;if(!s)return null;let r=new bn(i,t,s),o=new Zt,a=0;for(let l=0;l<e.length;l++){o.set(e[l][0]);let c=e[l][1];for(let h=0;h<c.length;h++)r.setMatrixAt(a,c[h]),r.setColorAt(a,o),a++}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.raycast=cf,r.frustumCulled=!1,n!=null&&r.layers.set(n),r}function Ra(i,t,e,n){if(!e.length)return null;let s=new bn(i,t,e.length);for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.raycast=cf,s.frustumCulled=!1,n!=null&&s.layers.set(n),s}function Dm({scene:i,venue:t}){let e=jM(t);if(!e)return null;let n=new dn;n.setAttribute("position",new Ve(e.bowl.pos,3)),n.setAttribute("color",new Ve(e.bowl.col,3)),n.setIndex(e.bowl.idx),n.computeVertexNormals();let s=new oe(n,new un({vertexColors:!0,side:Xe}));s.raycast=cf,s.frustumCulled=!1,i.add(s);let r=new ke(1,1,1),o=new ke(1,1,1),a=o.attributes.position,l=new Float32Array(a.count*3);for(let d=0;d<a.count;d++){let u=a.getY(d)>0?1.1:.5;l[d*3]=l[d*3+1]=l[d*3+2]=u}o.setAttribute("color",new Cn(l,3));let c=new un({vertexColors:!0}),h=[Lm(o,c,[["#d4cec0",e.concrete],["#ebe7de",e.ledge],["#6d7178",e.soffit],["#32363e",e.darkMetal],["#24362b",e.greenPad]]),Lm(o,c,[["#a8adb8",e.rails],["#7e8490",e.posts]],rh),Ra(r,new un({color:"#f2c21a",emissive:"#523e04",emissiveIntensity:.28}),e.yellow),Ra(r,new We({color:"#5e1c26"}),e.ribbon),Ra(r,new We({color:"#ffe3b8",transparent:!0,opacity:.65}),e.warmGlow,rh),Ra(r,new We({color:"#1c2a3d",transparent:!0,opacity:.52,depthWrite:!1,side:Xe}),e.glass,rh),Ra(r,new We({color:"#14181e",transparent:!0,opacity:.08,depthWrite:!1,side:Xe}),e.netMesh,rh)];for(let d of h)d&&i.add(d);return[s,...h]}var Nm=()=>{};function Pa(i,t,e,n=0){if(!e.length)return null;let s=new bn(i,t,e.length);s.raycast=Nm;for(let r=0;r<e.length;r++)s.setMatrixAt(r,e[r]);return s.instanceMatrix.needsUpdate=!0,s.layers.set(n),s}function hf(i,t,e,n=0){let s=e.reduce((l,[,c])=>l+c.length,0);if(!s)return null;let r=new bn(i,t,s);r.raycast=Nm;let o=new Zt,a=0;for(let[l,c]of e){o.set(l);for(let h of c)r.setMatrixAt(a,h),r.setColorAt(a++,o)}return r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.layers.set(n),r}function QM(i){let t=i.floor||{w:54,d:76,chamfer:0};if(t.shape&&t.shape.length>=3)return t.shape;let e=t.w/2,n=t.d/2,s=t.chamfer||0;return s>.1?[[-e+s,-n],[e-s,-n],[e,-n+s],[e,n-s],[e-s,n],[-e+s,n],[-e,n-s],[-e,-n+s]]:[[-e,-n],[e,-n],[e,n],[-e,n]]}var tS=[1.15,1.55],xs=1440;function eS({venue:i,prod:t,seats:e,zStage:n}){if(!t||!n)return(_,x,g,S,b,M)=>M;let s=t.venues&&t.venues[i.id]||{},r=new Set(s.behind||[]),o=[],a=t.cage;a&&o.push([a.at[0],a.at[1]+1.5,n(a.at[2])]);let l=(Array.isArray(t.screens)?t.screens:[]).find(_=>_.feed==="penlight"),c=l?(s.screens&&s.screens[l.id]||{}).at||l.at:[0,10,1];o.push([c[0],c[1],n(c[2])]);let h=r.size?e.filter(_=>!r.has(_.block)):e,d=h.length,u=Math.PI*2,p=_=>Math.min(xs-1,Math.floor((_+Math.PI)/u*xs)),m=o.map(([_,x,g])=>{let S=new Uint16Array(d),b=new Uint32Array(xs+1),M=new Uint32Array(d);for(let f=0;f<d;f++)b[(S[f]=p(Math.atan2(h[f].x-_,h[f].z-g)))+1]++;for(let f=0;f<xs;f++)b[f+1]+=b[f];let w=b.slice();for(let f=0;f<d;f++)M[w[S[f]]++]=f;return{x:_,y:x,z:g,start:b,order:M}});return(_,x,g,S,b,M,w,f=1.2)=>{let v=Math.cos(g),y=-Math.sin(g),L=Math.sin(g),E=Math.cos(g),D=w-f,O=S+.02,q=b+.02,N=M;for(let X of m){let z=(X.x-_)*v+(X.z-x)*y,$=(X.x-_)*L+(X.z-x)*E,gt=Math.atan2(_-X.x,x-X.z),et=0,B=0;for(let ht of[-O,O])for(let j of[-q,q]){let tt=Math.atan2(_+v*ht+L*j-X.x,x+y*ht+E*j-X.z)-gt;tt>Math.PI?tt-=u:tt<-Math.PI&&(tt+=u),tt<et&&(et=tt),tt>B&&(B=tt)}let C=Math.floor((gt+et+Math.PI)/u*xs),lt=Math.floor((gt+B+Math.PI)/u*xs);for(let ht=C;ht<=lt;ht++){let j=(ht%xs+xs)%xs;for(let tt=X.start[j];tt<X.start[j+1];tt++){let st=h[X.order[tt]],Tt=(st.x-_)*v+(st.z-x)*y-z,K=(st.x-_)*L+(st.z-x)*E-$,Ct=0,Ft=1;if(Math.abs(Tt)>1e-9){let yt=(-O-z)/Tt,Wt=(O-z)/Tt;Ct=Math.max(Ct,Math.min(yt,Wt)),Ft=Math.min(Ft,Math.max(yt,Wt))}else if(Math.abs(z)>O)continue;if(Math.abs(K)>1e-9){let yt=(-q-$)/K,Wt=(q-$)/K;Ct=Math.max(Ct,Math.min(yt,Wt)),Ft=Math.min(Ft,Math.max(yt,Wt))}else if(Math.abs($)>q)continue;if(!(Ct>Ft))for(let yt of tS){let Wt=st.y+yt-X.y,Xt=X.y+Wt*Ct,Nt=X.y+Wt*Ft;if(!(Math.min(Xt,Nt)>w)){for(;Math.max(Xt,Nt)>=N;)if(N+=.5,N>D)return null}}}}}return N}}function nS({venue:i,prod:t,seats:e,zStage:n,big:s,bowl:r=null}){let a=(P,F)=>P*65536+F,l=new Map,c=new Map,h=0,d=1/0,u=1/0,p=-1/0,m=!1,_=new Set,x=new Set;for(let P=0;P<e.length;P++){let F=e[P],W=a(Math.floor(F.x/2),Math.floor(F.z/2)),pt=l.get(W);if(pt||(pt=[],l.set(W,pt)),pt.push(F),F.kind==="floor"){m=!0,F.z<u&&(u=F.z),F.z>p&&(p=F.z),_.add(Math.round(F.x*10)/10),x.add(Math.round(F.z*10)/10);continue}F.y>h&&(h=F.y),F.y<d&&(d=F.y);let at=`${F.block}|${F.yaw.toFixed(2)}`,ot=c.get(at);ot||(ot=new Map,c.set(at,ot));let xt=ot.get(F.row);if(!xt){let k=F.yaw,ut=Math.cos(k),wt=-Math.sin(k);xt={rowNum:F.row,y:F.y,yaw:k,ax:ut,az:wt,nx:Math.sin(k),nz:Math.cos(k),ts:[],sx:0,sz:0,n:0},ot.set(F.row,xt)}let G=F.x*xt.ax+F.z*xt.az;xt.ts.push(G),xt.sx+=F.x,xt.sz+=F.z,xt.n++}function g(P,F,W,pt,at,ot,xt){let G=Math.cos(W),k=-Math.sin(W),ut=Math.sin(W),wt=Math.cos(W),Dt=Math.hypot(pt,at)+.35,Ut=Math.floor((P-Dt)/2),rt=Math.floor((P+Dt)/2),U=Math.floor((F-Dt)/2),St=Math.floor((F+Dt)/2);for(let bt=Ut;bt<=rt;bt++)for(let nt=U;nt<=St;nt++){let Ot=l.get(a(bt,nt));if(Ot)for(let ee=0;ee<Ot.length;ee++){let le=Ot[ee];if(le.y+2.1<=ot||le.y>=xt)continue;let ne=le.x-P,jt=le.z-F,ie=ne*G+jt*k,de=ne*ut+jt*wt;if(Math.abs(ie)<pt+.23&&Math.abs(de)<at+.22)return!1}}return!0}let S=eS({venue:i,prod:t,seats:e,zStage:n});function b(P){let F=P.px+P.ax*(P.t1-P.mid+.23),W=P.pz+P.az*(P.t1-P.mid+.23),pt=F+P.ax*.6,at=W+P.az*.6,ot=Math.floor((pt-1.6)/2),xt=Math.floor((pt+1.6)/2),G=Math.floor((at-1.6)/2),k=Math.floor((at+1.6)/2),ut=.85;for(let wt=ot;wt<=xt;wt++)for(let Dt=G;Dt<=k;Dt++){let Ut=l.get(a(wt,Dt));if(Ut)for(let rt=0;rt<Ut.length;rt++){let U=Ut[rt];if(Math.abs(U.y-P.y)>.8)continue;let St=U.x-F,bt=U.z-W,nt=St*P.ax+bt*P.az,Ot=St*P.nx+bt*P.nz;if(nt>.05&&Math.abs(Ot)<.65){let ee=nt-.23;ee<ut&&(ut=ee)}}}return{eX:F,eZ:W,gap:Math.max(0,ut)}}let M=[];for(let P of c.values()){let F=[];for(let W of P.values()){W.ts.sort((ut,wt)=>ut-wt);let pt=W.ts[0],at=W.ts[W.ts.length-1],ot=W.sx/W.n,xt=W.sz/W.n,G=ot*W.ax+xt*W.az,k=(pt+at)/2;F.push({rowNum:W.rowNum,y:W.y,yaw:W.yaw,ax:W.ax,az:W.az,nx:W.nx,nz:W.nz,ts:W.ts,t0:pt,t1:at,tc:G,mid:k,width:at-pt,px:ot+W.ax*(k-G),pz:xt+W.az*(k-G)})}if(F.sort((W,pt)=>W.y-pt.y),F.length){let W=1/0,pt=-1/0;for(let at of F)at.t0<W&&(W=at.t0),at.t1>pt&&(pt=at.t1);M.push({rows:F,partT0:W,partT1:pt,partMid:(W+pt)/2,partW:pt-W})}}let w=new ln;w.rotation.order="YXZ";let f=(P,F,W,pt,at,ot,xt,G,k=0)=>{w.position.set(F,W,pt),w.rotation.set(k,at,0),w.scale.set(ot,xt,G),w.updateMatrix(),P.push(w.matrix.clone())},v=[],y=[],L=[],E=[],D=[],O=[],q=[],N=[],X=[],z=[],$=[],gt=[],et=[],B=[],C=[],lt=[],ht=[],j=[],tt=[],st=[],Tt=[],K=[],Ct=[],Ft=[],yt=[],Wt=i.shell||{walls:{x:57,z:62},roof:{y0:25,k:0}},Xt=Wt.roof||{y0:25,k:0},Nt=(P,F)=>eo(i,P,F),qt=!!Xt.open,ae=Xt.y0?Xt.y0-3:h+14,_e=Math.min(ae,h+13),Qt=h<8?0:h*.65,ue=0,ce=Wt.canopy||{depth:28,outerY:_e,innerY:_e},ye=2.2,Ce=P=>{let F=P.rows[P.rows.length-1];return!M.some(W=>{let pt=W.rows[W.rows.length-1];if(pt.y<=F.y||pt.nx*F.nx+pt.nz*F.nz<.9)return!1;let at=pt.px-F.px,ot=pt.pz-F.pz,xt=-(at*F.nx+ot*F.nz),G=Math.abs(at*F.ax+ot*F.az);return xt>1&&xt<40&&G<P.partW/2})},Ae=[],Z=i.railStyle==="bars4",Se=i.id==="taipei-dome"&&!!i.frames;!Se&&!r&&(r=sh(e));function Me(P,F,W,pt,at,ot,xt){if(Z){if(xt>=8){if(ot<.4||!g(P,F,W,ot/2-.02,.12,xt,xt+.72))return;f(y,P,xt+.085,F,W,ot,.17,.2);for(let wt=0;wt<4;wt++){let Dt=xt+.25+wt*.44/3;f(E,P,Dt,F,W,ot,wt===3?.048:.026,wt===3?.048:.026)}let ut=Math.max(2,Math.round(ot/1.8)+1);for(let wt=0;wt<ut;wt++){let Dt=-ot/2+.08+(ot-.16)*wt/Math.max(1,ut-1);f(D,P+pt*Dt,xt+.43,F+at*Dt,W,.04,.54,.04)}return}if(ot<.4||!g(P,F,W,ot/2-.02,.12,xt,xt+.65))return;f(v,P,xt+.225,F,W,ot,.45,.24),f(E,P,xt+.58,F,W,ot,.045,.045);let k=Math.max(2,Math.round(ot/2.2)+1);for(let ut=0;ut<k;ut++){let wt=-ot/2+.08+(ot-.16)*ut/Math.max(1,k-1);f(D,P+pt*wt,xt+.515,F+at*wt,W,.036,.14,.036)}return}if(ot<.4||!g(P,F,W,ot/2-.02,.12,xt,xt+.55))return;f(L,P,xt+.23,F,W,ot,.46,.03),f(E,P,xt+.47,F,W,ot,.05,.05);let G=Math.max(2,Math.round(ot/2.2)+1);for(let k=0;k<G;k++){let ut=-ot/2+.08+(ot-.16)*k/Math.max(1,G-1);f(D,P+pt*ut,xt+.235,F+at*ut,W,.045,.47,.045)}}function kt(P,F,W,pt,at,ot,xt,G=!0){return Se?at<.34||!g(P,W,pt.yaw,at/2,.44,F-ot-.1,F+.35)?!1:(f($,P+pt.nx*.2,F-ot*.55,W+pt.nz*.2,pt.yaw,at,.22,.44),f($,P-pt.nx*.2,F-ot*.12,W-pt.nz*.2,pt.yaw,at,.22,.44),xt&&(f(gt,P+pt.nx*.41,F-ot*.44,W+pt.nz*.41,pt.yaw,at-.06,.03,.04),f(gt,P+pt.nx*.01,F-ot*.01,W+pt.nz*.01,pt.yaw,at-.06,.03,.04)),!0):at<.34||!g(P,W,pt.yaw,at/2,.38,F-ot-.1,F+.35)?!1:(G&&(G=g(P+pt.nx*.55,W+pt.nz*.55,pt.yaw,at/2,.18,F-ot-.1,F)),f($,P,F-.045,W,pt.yaw,at,.12,.77),G&&f($,P+pt.nx*.55,F-ot*.75-.03,W+pt.nz*.55,pt.yaw,at,ot*.5+.06,.36),xt&&(f(gt,P+pt.nx*.37,F+.005,W+pt.nz*.37,pt.yaw,at-.06,.03,.04),G&&f(gt,P+pt.nx*.72,F-ot*.5-.01,W+pt.nz*.72,pt.yaw,at-.06,.03,.04)),!0)}let Bt=(P,F,W)=>({x:P.px+P.ax*(W-P.mid),z:P.pz+P.az*(W-P.mid)}),At=(P,F,W,pt,at,ot)=>{let xt=[0];for(let G=.5;G<=ot-1.2;G+=.5)xt.push(G);for(let G of xt)if(g(P,F,W,pt,at,G+.08,ot))return G;return null},Ht=i.floor||{w:54,d:76},Kt=!Se&&!qt&&d>=5&&d<=7?Ht.w/2+Ht.d/2-(Ht.chamfer||0):null,I=[];for(let P=0;P<=4;P++)for(let F=0;F<=4;F++)I.push([P*.25,F*.25]);I.sort((P,F)=>P[0]+P[1]-F[0]-F[1]||Math.max(...P)-Math.max(...F));function T(P,F,W,pt,at){for(let[ot,xt]of I){let G=pt-ot-xt;if(G<.4)continue;let k=(ot-xt)/2,ut=F+P.ax*k,wt=W+P.az*k;if(at(ut,wt,G))return{x:ut,z:wt,w:G}}return null}function it(P,F,W,pt,at,ot,xt=0,G=0,k=0){let wt=T(P,F,W,pt,(Ot,ee,le)=>g(Ot+P.nx*.5,ee+P.nz*.5,P.yaw,le/2-.02,.14,at-.2,at+1));if(!wt)return null;let{x:Dt,z:Ut,w:rt}=wt,U=Dt+P.nx*.5,St=Ut+P.nz*.5,bt=rt/2,nt=null;if(at<=6.5&&g(U,St,P.yaw,bt-.02,.2,.2,at-.1))f(v,U,(at+.44)/2,St,P.yaw,rt,at+.44,.28),g(U,St,P.yaw,bt-.02,.18,at+.1,at+.55)&&f(y,U,at+.29,St,P.yaw,rt,.32,.34);else{let Ot=U-P.nx*1.25,ee=St-P.nz*1.25,le=(jt,ie)=>g(U,St,P.yaw,bt-.02,.14,ie,at+1)&&g(Ot,ee,P.yaw,bt-.02,1.35,ie,at+.45)?jt:0,ne=at>6.5&&le(2.2,at-1.75)||at>4&&le(1.5,at-1.05)||.65;if(f(y,U,at+.45-ne/2,St,P.yaw,rt,ne,.24),at>=4&&G!==null&&k!==null){let jt=ot?.26:.14,ie=Dt+P.nx*jt,de=Ut+P.nz*jt,fe=at-.35;nt=At(ie,de,P.yaw,bt-.05+xt,.24,fe),nt!==null&&(nt=Math.max(nt,G,k)),nt!==null&&(nt=S(ie,de,P.yaw,bt,.22,nt,fe)),nt!==null&&fe-nt>=1.2?f(O,ie,nt+(fe-nt)/2,de,P.yaw,rt,fe-nt,.44):nt=null}}return Me(U,St,P.yaw,P.ax,P.az,rt,at+.45),Ae.push({x:U,z:St,nx:P.nx,nz:P.nz,hw:bt}),nt}function Rt(P,F,W,pt,at,ot,xt,G){for(let k=ot;k-at>=.2;k-=Math.max(.3,(ot-at)*.25)){let ut=(at+k)/2,wt=(k-at)/2,Dt=xt-G,Ut=T(P,F-P.nx*ut,W-P.nz*ut,pt,(rt,U,St)=>g(rt,U,P.yaw,St/2-.06,Math.max(.05,wt-.12),Dt+.05,xt+.25));if(Ut)return S(Ut.x,Ut.z,P.yaw,Ut.w/2,wt,Dt,xt,0)!==Dt?!1:(f(X,Ut.x,xt-G/2,Ut.z,P.yaw,Ut.w,G,wt*2),!0)}return!1}function Pt(P,F,W,pt,at){let ot=1/0,xt=0,G=9,k=Math.hypot(pt/2,G/2),ut=F-P.nx*G/2,wt=W-P.nz*G/2;for(let Dt=Math.floor((ut-k)/2);Dt<=Math.floor((ut+k)/2);Dt++)for(let Ut=Math.floor((wt-k)/2);Ut<=Math.floor((wt+k)/2);Ut++){let rt=l.get(a(Dt,Ut));if(rt)for(let U=0;U<rt.length;U++){let St=rt[U];if(St.y<at-.6||St.y>at+7)continue;let bt=St.x-F,nt=St.z-W,Ot=-(bt*P.nx+nt*P.nz);Ot>.7&&Ot<ot&&Math.abs(bt*P.ax+nt*P.az)<pt/2&&(ot=Ot,xt=St.y)}}return ot<G?{g:ot,y:xt}:null}function Gt(P,F,W,pt,at,ot=0){let xt=Math.max(0,at+1.4-(qt?4.5:6)),G=.8,k=Pt(P,F,W,pt,at),ut=k&&k.y>at-.1?Math.max(at+.15,k.y+.44):1/0,wt=(Ut,rt,U)=>{for(let St of[1.4,.9,.45,.15]){let bt=Math.min(at+St,ut),nt=xt;for(;nt<bt-.6&&!(g(Ut,rt,P.yaw,U/2-.04,.25,nt+.08,bt+.2)&&(!ot||g(Ut,rt,P.yaw,U/2+ot,.25,nt+.08,at-1)));)nt+=.5;if(!(nt>=bt-.6)&&(nt=S(Ut,rt,P.yaw,U/2,.23,nt,bt,.6),nt!==null))return f(z,Ut,(bt+nt)/2,rt,P.yaw,U,bt-nt,.46),!0}return!1},Dt=!!T(P,F-P.nx*G,W-P.nz*G,pt,wt);return k?k.g>1.1&&Rt(P,F,W,pt,.55,k.g-.38,at+.05,.8):at<h-1&&!Rt(P,F,W,pt,.55,3.3,at+.05,at+.05)&&Rt(P,F,W,pt,.55,3.3,at+.05,.8),Dt}let Vt=(P,F,W,pt)=>{let at=Math.max(1,Math.round((W-F)/7.5)),ot=(W-F)/at;for(let xt=0;xt<at;xt++){let[G,k]=r.at(P,F+(xt+.5)*ot);pt(G,k,ot,xt,at)}return at},Et=(P,F)=>P.open[F],It=(P,F)=>F>0&&Math.abs((P[F].px-P[F-1].px)*P[F].nx+(P[F].pz-P[F-1].pz)*P[F].nz)<=1.35;function Yt(P){let F=P[0],W=P[P.length-1],pt=rt=>P[rt-1].v-P[rt].v,at=(rt,U)=>U?rt.hi-.35:rt.lo+.35,ot=(rt,U,St)=>St?rt-U:U-rt,xt=[F.t0,F.t1],G=[0,0];for(let rt of[0,1]){let U=!1;for(let St=1;St<=Math.min(3,P.length-1);St++){U=U||pt(St)>1.35;let bt=rt?P[St].t1:P[St].t0;if(!U||F.link[rt]||ot(bt,xt[rt],rt)<2.5)continue;let nt=Math.min(bt,xt[rt]),Ot=Math.max(bt,xt[rt]),ee=F.v-P[St].v,le=!0;Vt(F,nt,Ot,(ne,jt,ie)=>{let de=ee/2-.1;le=le&&g(ne-F.nx*de,jt-F.nz*de,F.yaw,ie/2-.3,ee/2-.3,F.y-1.5,F.y+.4)}),le&&(Vt(F,nt,Ot,(ne,jt,ie)=>Rt(F,ne,jt,ie+.04,-.4,ee-.35,F.y+.01,F.grounded?F.y:1.6)),xt[rt]=bt,G[rt]=St);break}}if(Kt)for(let rt of[0,1]){let U=rt?F.t1:F.t0,St=rt?-.25:.25,bt=jt=>{let[ie,de]=r.at(F,jt,.5);return Math.abs(ie)+Math.abs(de)>Kt+.1};if(G[rt]){for(;ot(xt[rt],U,rt)>.3&&bt(xt[rt]-St);)xt[rt]+=St;continue}let nt=U;for(;Math.abs(nt-U)<1.6&&!bt(nt);)nt-=St;if(nt===U||!bt(nt))continue;let Ot=Math.min(nt,U)+(rt?.44:-.21),ee=Math.max(nt,U)+(rt?.21:-.44),[le,ne]=r.at(F,(Ot+ee)/2);ee-Ot>.3&&Rt(F,le,ne,ee-Ot,-.4,3,F.y-.02,.8),xt[rt]=nt}let k=xt[0]-.21,ut=xt[1]+.21,wt=[],Dt=Vt(F,k,ut,(rt,U,St)=>wt.push(it(F,rt,U,St,F.y,F.grounded))),Ut=wt.filter(rt=>rt!==null);F.part.wallBot=F.y<4||!Ut.length?null:Math.max(...Ut);for(let rt=0;rt<=Dt;rt++){if(rt===Dt&&F.link[1]&&F.link[1].dist<4)continue;let U=[wt[rt-1],wt[rt]].filter(ee=>ee!=null);if(!U.length)continue;let[St,bt]=r.at(F,k+(ut-k)*rt/Dt,F.grounded?.32:.22),nt=F.y-.35,Ot=S(St,bt,F.yaw,.26,.25,Math.max(...U),nt);Ot!==null&&nt-Ot>=1.2&&g(St,bt,F.yaw,.28,.28,Ot+.08,nt)&&f(q,St,Ot+(nt-Ot)/2,bt,F.yaw,.52,nt-Ot,.5)}for(let rt=1;rt<P.length;rt++){let U=P[rt],St=P[rt-1],bt=pt(rt);if(bt>1.35){let nt=Math.min(St.lo,U.lo),Ot=Math.max(St.hi,U.hi);Vt(St,nt,Ot,(ee,le,ne)=>Rt(St,ee,le,ne+.04,.5,bt-.33,St.y+.01,St.grounded?St.y:1.6)),Vt(U,U.t0-.21,U.t1+.21,(ee,le,ne)=>{let jt=T(U,ee,le,ne,(ge,Ye,Je)=>g(ge+U.nx*.5,Ye+U.nz*.5,U.yaw,Je/2-.04,.14,U.y-.65,U.y+.95));if(!jt)return;let ie=jt.x+U.nx*.5,de=jt.z+U.nz*.5,fe=Math.min(U.y-.36,St.y);f(y,ie,(U.y+.46+fe)/2,de,U.yaw,jt.w,U.y+.46-fe,.22),Me(ie,de,U.yaw,U.ax,U.az,jt.w,U.y+.45)})}for(let nt of[0,1]){let Ot=nt?U.t1:U.t0,ee=at(St,nt),le=ot(Ot,ee,nt),ne=nt?1:-1;if(le<=.35||St.link[nt]||bt>1.35)continue;if(le<=1.3&&Et(U,nt)&&Et(St,nt)){let[fe,ge]=r.at(St,ee+ne*.42,.42),[Ye,Je]=r.at(U,Ot+ne*.42,.42),be=Math.hypot(Ye-fe,Je-ge),wn=ne*(ge-Je)/be,qn=ne*(Ye-fe)/be,A=Math.atan2(wn,qn),J=(fe+Ye)/2,_t=(ge+Je)/2,dt=U.y+.45,mt=At(J,_t,A,be/2-.1,.1,dt),$t=mt===null?U.y-.65:Math.max(mt,St.bottom);if(g(J,_t,A,be/2-.12,.08,$t+.08,dt+.5)){f(v,J,(dt+$t)/2,_t,A,be+.12,dt-$t,.2),Me(J,_t,A,Math.cos(A),-Math.sin(A),be,dt);let[he,Jt]=[J-wn*.28,_t-qn*.28],se=Math.max(.4,St.y-$t);g(he,Jt,A,be/2-.25,.05,St.y-se,St.y)&&f(X,he,St.y-.01-se/2,Jt,A,be,se,.44)}continue}let jt=nt?ee+.21:Ot-.21,ie=nt?Ot+.21:ee-.21;if(ie-jt<.4)continue;Vt(U,jt,ie,(fe,ge,Ye)=>it(U,fe,ge,Ye,U.y,U.grounded));let de=rt-1;for(;de>=0&&ot(Ot,at(P[de],nt),nt)>.6;)de--;if(!(de<0&&!G[nt])&&de>=0){let fe=P[de],ge=fe.v-U.v;ge>1.35&&Vt(fe,jt,ie,(Ye,Je,be)=>Rt(fe,Ye,Je,be,.5,ge-.33,fe.y+.01,fe.grounded?fe.y:1.6))}}}for(let rt of[0,1]){let U=rt?1:-1,St=null;for(let bt=0;bt<P.length;bt++){let nt=P[bt];if(!Et(nt,rt)){St=null;continue}let Ot=bt+1<P.length&&pt(bt+1)<=1.35?Math.max(.48,pt(bt+1)-.42):.56,ee=rt?nt.hi+.09:nt.lo-.09,le=(.46-Ot)/2,ne=(.46+Ot)/2,[jt,ie]=r.at(nt,ee,le),de=At(jt,ie,nt.yaw,.17,ne-.02,nt.y+.2),fe=de===null?nt.y-1:Math.max(de,nt.bottom),ge=be=>S(jt,ie,nt.yaw,.17,ne,fe,nt.y+be,0)===fe,Ye=ge(.25)?.25:ge(.01)?.01:-9,Je=nt.y+Ye-fe;if(Je<.3||!g(jt,ie,nt.yaw,.17,ne-.02,fe+.08,nt.y+.45)){St=null;continue}if(f(N,jt,fe+Je/2,ie,nt.yaw,.34,Je,ne*2),St&&Math.abs(St.t-ee)<.3&&St.i===bt-1&&pt(bt)<=1.35){let be=pt(bt),wn=nt.y-St.r.y,[qn,A]=r.at(nt,ee,be/2);if(g(qn,A,nt.yaw,.03,be/2,nt.y-wn+.7,nt.y+.95)&&(f(E,qn,nt.y-wn/2+.88,A,nt.yaw,.045,.045,Math.hypot(be,wn)+.05,Math.atan2(wn,be)),bt%2===0)){let[J,_t]=r.at(nt,ee);f(D,J,nt.y+.56,_t,nt.yaw,.04,.64,.04)}}St={t:ee,i:bt,r:nt}}for(let bt=1;bt<P.length;bt++){let nt=P[bt-1];if(ot(at(nt,rt),at(P[bt],rt),rt)<2||nt.link[rt])continue;let ee=at(nt,rt),le=at(P[bt],rt);Vt(nt,Math.min(ee,le)+(rt?.4:-.35),Math.max(ee,le)+(rt?.35:-.4),(ne,jt,ie)=>Gt(nt,ne,jt,ie,nt.y))}}Vt(W,W.lo-.15,W.hi+.15,(rt,U,St)=>Gt(W,rt,U,St,W.y))}for(let P=0;P<M.length;P++){let F=M[P],{rows:W,partT0:pt,partT1:at,partMid:ot,partW:xt}=F,G=W[0],k=W[W.length-1],ut=xt+.42,wt=Se?null:r.parts[P].rows;if(!Se)r.parts[P].inside||Yt(wt);else for(let rt=0;rt<W.length-1;rt++){let U=W[rt],St=W[rt+1],bt=-((St.px-U.px)*U.nx+(St.pz-U.pz)*U.nz);if(bt<=1.35)continue;let nt=Bt(U,ot,ot),Ot=Bt(St,ot,ot),ee=bt-.65;if(ee>.3){let jt=Math.max(1,Math.round((xt+.6)/7.5)),ie=(xt+.6)/jt,de=(nt.x+Ot.x)/2,fe=(nt.z+Ot.z)/2;for(let ge=0;ge<jt;ge++){let Ye=-(xt+.6)/2+(ge+.5)*ie,Je=de+U.ax*Ye,be=fe+U.az*Ye;if(g(Je,be,U.yaw,ie/2-.04,ee/2,U.y-1.55,U.y+.3)&&f(X,Je,U.y+.02-.8,be,U.yaw,ie,1.6,ee),rt<=2){let wn=-((U.px-G.px)*U.nx+(U.pz-G.pz)*U.nz)+.8;if(wn>.7){let qn=Bt(G,ot,G.t0-.21+(ge+.5)*ie),A=qn.x-G.nx*(wn/2-.35),J=qn.z-G.nz*(wn/2-.35);g(A,J,G.yaw,ie/2-.08,wn/2,G.y-1.55,G.y+.4)&&f(X,A,G.y+.02-.8,J,G.yaw,ie,1.6,wn)}}}}let le=Math.max(1,Math.round((St.width+.42)/7.5)),ne=(St.width+.42)/le;for(let jt=0;jt<le;jt++){let ie=-(St.width+.42)/2+(jt+.5)*ne,de=St.px+St.ax*ie+St.nx*.5,fe=St.pz+St.az*ie+St.nz*.5;g(de,fe,St.yaw,ne/2-.04,.14,St.y-.65,St.y+.5)&&f(y,de,St.y+.05,fe,St.yaw,ne,.82,.22),Me(de,fe,St.yaw,St.ax,St.az,ne,St.y+.45)}}let Dt=[],Ut=[];for(let rt=0;rt<W.length;rt++){let U=W[rt],St=rt>0?Math.max(.28,Math.min(.65,U.y-W[rt-1].y)):.42,bt=[];for(let ne=0;ne<U.ts.length-1;ne++){let jt=U.ts[ne+1]-U.ts[ne],ie=(U.ts[ne]+U.ts[ne+1])/2;if(jt>1.15&&jt<3.2){let de=Math.min(.88,jt-.54),fe=U.px+U.ax*(ie-U.mid),ge=U.pz+U.az*(ie-U.mid);kt(fe,U.y,ge,U,de,St,rt%2===0,It(W,rt))}else jt>=2.4&&jt<=12&&bt.push({ri:rt,tMid:ie,gap:jt,y:U.y,r:U})}for(let ne of bt){let jt=null;for(let ie of Ut)if(Math.abs(ne.tMid-ie.tMid)<1.2&&Math.abs(ne.gap-ie.gap)<1.8){jt=ie;break}if(jt)jt.rows.push(ne),jt.tMid=(jt.tMid*(jt.rows.length-1)+ne.tMid)/jt.rows.length;else{let ie={tMid:ne.tMid,gap:ne.gap,rows:[ne]};Dt.push(ie),bt._groups=bt._groups||[]}ne._group=jt||Dt[Dt.length-1]}Ut=bt.map(ne=>ne._group);let{eX:nt,eZ:Ot,gap:ee}=b(U),le=!Se&&Et(wt[rt],1)?0:Math.min(.76,ee-.08);if(le>=.34){let ne=nt+U.ax*(ee/2),jt=Ot+U.az*(ee/2),ie=It(W,rt)&&(Se||!wt[rt].link[1]||!!wt[rt].link[1].prev);if(kt(ne,U.y,jt,U,le,St,rt%2===0,ie)&&Z&&U.y>=26&&le>=.5&&(rt%2===0&&g(ne,jt,U.yaw,.05,.05,U.y,U.y+.92)&&f(D,ne,U.y+.45,jt,U.yaw,.036,.9,.036),rt>0)){let fe=W[rt-1],ge=Math.max(.7,Math.hypot((U.px-fe.px)*U.nx+(U.pz-fe.pz)*U.nz,.01)),Ye=Math.hypot(ge,St),Je=Math.atan2(St,ge),be=ne+U.nx*(ge/2),wn=jt+U.nz*(ge/2);g(be,wn,U.yaw,.05,ge/2-.05,U.y-St+.78,U.y+.95)&&f(E,be,U.y-St/2+.88,wn,U.yaw,.042,.042,Ye+.06,Je)}}}for(let rt of Dt){if(rt.rows.length<2)continue;let U=rt.rows[0],St=rt.rows[rt.rows.length-1],bt=U.r,nt=St.r,Ot=bt.px+bt.ax*(rt.tMid-bt.mid),ee=bt.pz+bt.az*(rt.tMid-bt.mid),le=nt.px+nt.ax*(rt.tMid-nt.mid),ne=nt.pz+nt.az*(rt.tMid-nt.mid);if(rt.gap<=5.8){let jt=Math.min(rt.gap-.85,2.8);if(jt>=1.2){let ie=le-nt.nx*.25,de=ne-nt.nz*.25;g(ie,de,nt.yaw,jt/2+.25,.7,nt.y-.1,nt.y+2.5)&&(f(et,ie,nt.y+1,de,nt.yaw,jt,2,1),f(y,ie,nt.y+2.15,de,nt.yaw,jt+.5,.28,1.15),f(C,ie+nt.nx*.62,nt.y+2.15,de+nt.nz*.62,nt.yaw,.52,.15,.06));for(let fe of[-1,1])for(let ge of rt.rows){let Ye=ge.r.px+ge.r.ax*(rt.tMid+fe*(jt/2+.15)-ge.r.mid),Je=ge.r.pz+ge.r.az*(rt.tMid+fe*(jt/2+.15)-ge.r.mid);g(Ye,Je,ge.r.yaw,.08,.42,ge.y,ge.y+.95)&&f(D,Ye,ge.y+.42,Je,ge.r.yaw,.04,.84,.04)}}}else{let jt=Math.min(rt.gap-1,8.2),ie=(Ot+le)/2,de=(ee+ne)/2,fe=Math.max(1.8,Math.hypot(le-Ot,ne-ee)+.5),ge=Math.max(2.2,nt.y-bt.y+2);for(;jt>=3&&S(ie,de,nt.yaw,jt/2+.15,fe/2+.125,bt.y,bt.y+ge+.28)!==bt.y;)jt-=.5;jt>=3&&g(ie,de,nt.yaw,jt/2,fe/2,bt.y-.1,bt.y+ge+.4)&&(f(O,ie,bt.y+ge/2,de,nt.yaw,jt,ge,fe),f(y,ie,bt.y+ge+.14,de,nt.yaw,jt+.3,.28,fe+.25),f(Ft,ie+nt.nx*(fe/2+.02),bt.y+ge*.58,de+nt.nz*(fe/2+.02),nt.yaw,jt*.72,.22,.05))}}if(G.y>5&&G.width>9){let rt=k.px-k.nx*1.35,U=k.pz-k.nz*1.35;g(rt,U,k.yaw,1.5,.75,k.y-.2,k.y+2.6)&&(f(et,rt,k.y+1.05,U,k.yaw,2.4,2.1,1.1),f(B,rt,k.y+2.22,U,k.yaw,2.9,.32,1.3),f(C,k.px-k.nx*.66,k.y+2.22,k.pz-k.nz*.66,k.yaw,.52,.14,.06))}if(qt&&k.y>=Qt&&Ce(F)){let rt=Bt(k,ot,ot),[U,St]=Wt.plan&&Wt.plan.center||[0,0],bt=ce.openDeg||0,nt=Math.abs(Math.atan2(rt.x-U,-(rt.z-St)))*180/Math.PI;if(bt>0&&nt<bt)continue;let{depth:Ot,outerY:ee,innerY:le}=ce,ne=Math.atan2(ee-le,Ot),jt=Math.hypot(Ot,ee-le),ie=(ee+le)/2,de=Ot/2-ye,fe=Ot-ye;if(ut>15||ue%2===0){let Ye=k.px-k.nx*ye,Je=k.pz-k.nz*ye;g(Ye,Je,k.yaw,.7,.8,0,ee)&&(f(lt,Ye,ee/2,Je,k.yaw,1.15,ee,1.35),f(ht,k.px+k.nx*de,ie+.35,k.pz+k.nz*de,k.yaw,.55,.75,jt,ne))}let ge=ut+2.6;f(j,rt.x+k.nx*de,ie,rt.z+k.nz*de,k.yaw,ge,1,jt,ne),f(tt,rt.x+k.nx*fe,le-.35,rt.z+k.nz*fe,k.yaw,ge,.9,.45),ue++}}let Y=P=>P.i>0?0:P.part.wallBot;if(!Se)for(let P of r.links)P.dist<.76||(P.prev||it(P,P.x,P.z,P.dist-.36,P.y,P.grounded,1.5,Y(P.a),Y(P.b)),P.next||Gt(P,P.x,P.z,P.dist-.5,P.y,1.5));if(!qt&&isFinite(d)&&d>=3&&d<=7){let P=QM(i),F=t&&t.stage,W=F&&n?n(F.setback)-.6:1e9,pt=F&&n?n(F.setback+F.d)+.6:-1e9,at=F?F.w/2+.6:0,ot=(xt,G,k,ut)=>{for(let wt=0;wt<Ae.length;wt++){let Dt=Ae[wt];if(Dt.nx*k+Dt.nz*ut<.7)continue;let Ut=xt-Dt.x,rt=G-Dt.z,U=Math.abs(Ut*Dt.nx+rt*Dt.nz),St=Math.abs(Ut*-Dt.nz+rt*Dt.nx);if(U<1.25&&St<Dt.hw+.3)return!0}return!1};for(let xt=0;xt<P.length;xt++){let G=P[xt],k=P[(xt+1)%P.length],ut=k[0]-G[0],wt=k[1]-G[1],Dt=Math.hypot(ut,wt);if(Dt<.5)continue;let Ut=ut/Dt,U=-(wt/Dt),St=Ut,bt=(G[0]+k[0])/2,nt=(G[1]+k[1])/2;U*-bt+St*-nt<0&&(U=-U,St=-St);let Ot=Math.atan2(U,St),ee=Math.max(1,Math.round(Dt/5)),le=Dt/ee;for(let ne=0;ne<ee;ne++){let jt=(ne+.5)/ee,ie=G[0]+ut*jt-U*.32,de=G[1]+wt*jt-St*.32;if(Math.abs(ie)<at&&de>W&&de<pt||ot(ie,de,U,St)||!g(ie,de,Ot,le/2-.04,.24,.1,d+1))continue;let fe=d+.44;if(f(v,ie,fe/2,de,Ot,le+.25,fe,.28),f(y,ie,d+.29,de,Ot,le+.25,.32,.34),Me(ie,de,Ot,Math.cos(Ot),-Math.sin(Ot),le+.2,d+.45),Math.abs(U)>.3&&Math.abs(St)>.3){let Ye=ie-U*1.4,Je=de-St*1.4;g(Ye,Je,Ot,le/2,1.1,d-.6,d+.4)&&f(X,Ye,d-.35,Je,Ot,le+1.2,.8,2.4)}}}}if(Kt){let P=Ht,F=Wt.walls,W=3,pt=P.chamfer||0,at=Math.floor((F.x-P.w/2+pt)/W),ot=Math.floor((F.z-P.d/2+pt)/W),xt=d-.02;for(let G of[-1,1])for(let k of[-1,1])for(let ut=0;ut<at;ut++)for(let wt=0;wt<ot;wt++){let Dt=F.x-(ut+.5)*W,Ut=F.z-(wt+.5)*W;Dt-W/2+Ut-W/2<Kt+.6||g(G*Dt,k*Ut,0,W/2-.02,W/2-.02,xt-.7,xt+.2)&&f(X,G*Dt,xt-.4,k*Ut,0,W,.8,W)}}let Lt=!1;if(s>1.2&&h>12&&m){let P=[..._].sort((nt,Ot)=>nt-Ot),F=[...x].sort((nt,Ot)=>nt-Ot),W=[],pt=[];for(let nt=1;nt<P.length;nt++)P[nt]-P[nt-1]>=1.4&&W.push((P[nt]+P[nt-1])/2);for(let nt=1;nt<F.length;nt++)F[nt]-F[nt-1]>=2.2&&pt.push((F[nt]+F[nt-1])/2);let at=(nt,Ot)=>nt.length?nt.reduce((ee,le)=>Math.abs(ee-Ot)<Math.abs(le-Ot)?ee:le):Ot,ot=(i.floor&&i.floor.d||160)/2,xt=at(W,-20),G=at(W,20),k=at(pt,u+(p-u)*.48),ut=Math.min(p+3,ot-3.5),wt=[[xt,k],[G,k],[xt,ut],[G,ut]];for(let[nt,Ot]of wt)if(g(nt,Ot,0,.55,.55,-.5,5)){for(let ee of[-.36,.36])for(let le of[-.36,.36])f(st,nt+ee,7.25,Ot+le,0,.12,14.5,.12);for(let ee of[4.5,9,13.8])f(st,nt,ee,Ot,0,.92,.11,.92);for(let ee=0;ee<6;ee++)f(Tt,nt,11.2+ee*.46,Ot+.46,0,1,.38,.62,.18+ee*.03);f(K,nt,14.75,Ot,0,.18,.18,.18)}let Dt=n&&t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh,Ut=Dt?Dt.at[0]:0,rt=Dt?n(Dt.at[1]):Math.min(p+4.5,ot-3.5),U=Dt?Dt.w-.6:9,St=Dt?Dt.d-.4:5,bt=Dt&&Dt.h||3;g(Ut,rt,0,U/2+.2,St/2+.2,-.5,bt+1)&&(Lt=!!Dt,f(Ct,Ut,bt/2,rt,0,U,bt,St),f(Ct,Ut,bt+.15,rt,0,U+.6,.24,St+.4),f(Ft,Ut,Math.min(1.35,bt*.55),rt-(Dt?St/2-.1:1.6),0,Math.min(5.5,U*.72),.18,.35))}let Q=t&&t.venues&&t.venues[i.id]&&t.venues[i.id].foh;if(Q&&n&&!Lt){let[P,F]=[Q.at[0],n(Q.at[1])],{w:W,d:pt}=Q;if(g(P,F,0,W/2,pt/2,-.5,1.4)){f(Ct,P,.08,F,0,W,.16,pt),f(Ct,P,.56,F-pt/2+.45,0,W*.86,.8,.7);for(let at of[-1,1])f(Ct,P+at*W*.36,.7,F+pt/2-.35,0,W*.2,1.08,.55);for(let at of[-.28,0,.28])f(Ct,P+at*W,1.12,F-pt/2+.4,0,.72,.34,.05),f(Ft,P+at*W,1.12,F-pt/2+.44,0,.62,.26,.03)}}if(t&&t.stage&&!(t.stage.hang&&t.stage.hang.length)&&n){let P=t.stage,F=Array.isArray(t.screens)?t.screens:[],W=16;for(let wt of F)Math.abs(wt.at[0])-wt.w/2<P.w/2+2&&(W=Math.max(W,wt.at[1]+wt.h/2+1));qt||(W=Math.min(W,Nt(0,n(P.setback+P.d))-2.2));let pt=n(P.setback+3),at=n(P.setback+P.d-1.5),ot=(pt+at)/2,xt=Math.max(2,Math.abs(at-pt));f(yt,0,W+.3,at,0,P.w+2,.45,.45);for(let wt of[-1,1]){let Dt=wt*(P.w*.38);if(f(yt,Dt,W+.3,ot,0,.42,.42,xt),!qt){let Ut=Math.max(.5,Nt(Dt,at)-(W+.5));f(yt,Dt,W+.5+Ut/2,at,0,.09,Ut,.09)}}let G=Math.min(P.w*.44,(i.floor&&i.floor.w||54)*.36),k=at-.3,ut=Math.min(W-.5,14.5*Math.max(1,s*.85));for(let wt of[-1,1]){let Dt=wt*G;if(!g(Dt,k,0,.85,.85,ut-5.2,ut+1))continue;f(yt,Dt,ut,k,0,1.35,.22,.95);let Ut=Math.max(.3,W-ut);f(yt,Dt,ut+Ut/2,k,0,.1,Ut,.1);for(let rt=0;rt<8;rt++)f(Tt,Dt,ut-.45-rt*.42,k+Math.pow(rt,1.4)*.03,0,1.25,.34,.72,.08+rt*.055)}}return{parapets:v,fascia:y,glassPanels:L,rails:E,posts:D,underWalls:O,pilasters:q,sideCaps:N,concourses:X,rearWalls:z,stairs:$,strips:gt,vomTunnels:et,vomHeaders:B,vomSigns:C,cols:lt,trusses:ht,canopies:j,canopyLips:tt,darkMetal:st,spkBoxes:Tt,beacons:K,fohParts:Ct,fohGlow:Ft,stageRig:yt}}var ah=4;function Um({scene:i,venue:t,prod:e,seats:n,zStage:s,big:r,ceilingGroup:o=null,bowl:a=null}){let l=nS({venue:t,prod:e,seats:n,zStage:s,big:r,bowl:a}),c=new ke(1,1,1),h=new Ne(1,1,2,2);h.rotateX(Math.PI/2);{let w=h.attributes.position,f=new Float32Array(w.count*3);for(let v=0;v<w.count;v++){let y=w.getZ(v)+.5,L=Math.abs(w.getX(v))>.25?.9:1,E=(.68+.42*y)*L;f[v*3]=f[v*3+1]=f[v*3+2]=E}h.setAttribute("color",new Cn(f,3))}let d=new ke(1,1,1),u=d.attributes.position,p=new Float32Array(u.count*3);for(let w=0;w<u.count;w++){let f=u.getY(w)>0?1.12:.42;p[w*3]=p[w*3+1]=p[w*3+2]=f}d.setAttribute("color",new Cn(p,3));let m=new un({vertexColors:!0}),_=[hf(d,m,[["#585d68",l.parapets],["#8c9099",l.fascia],["#2c303a",l.underWalls],["#707580",l.pilasters],["#4a4f5a",l.sideCaps],["#545964",l.concourses],["#42464f",l.rearWalls],["#606570",l.vomHeaders],["#4c515c",l.cols],["#282c34",l.darkMetal],["#181b22",l.spkBoxes],["#242832",l.fohParts],["#565c68",l.stageRig]]),hf(d,m,[["#7c818c",l.stairs],["#a8adb8",l.rails],["#7e8490",l.posts]],ah),hf(c,new We({}),[["#0b0d12",l.vomTunnels],["#ef4444",l.beacons]]),Pa(c,new We({color:"#cfe0f2",transparent:!0,opacity:.2,depthWrite:!1}),l.glassPanels,ah),Pa(c,new We({color:"#38bdf8",transparent:!0,opacity:.72}),l.fohGlow)];for(let w of _)w&&i.add(w);let x=new We({color:"#247a58",toneMapped:!1}),g=Pa(c,x,l.vomSigns);g&&i.add(g);let S=new We({color:"#c8b078",transparent:!0,opacity:.25,toneMapped:!1}),b=Pa(c,S,l.strips,ah);b&&i.add(b),o||(o=new mn,i.add(o));let M=[[c,new un({color:"#5a606c"}),l.trusses],[h,new un({color:"#505766",vertexColors:!0,side:Xn}),l.canopies],[c,new un({color:"#3a3f4a"}),l.canopyLips]];for(let[w,f,v]of M){let y=Pa(w,f,v,ah);y&&o.add(y)}return t.id==="taipei-dome"&&t.frames&&Dm({scene:i,venue:t}),{ceilingGroup:o,stripsMat:b?S:null,exitMat:g?x:null}}var ff=1024,df=1024,iS={half:84.39/2,r:36.5,lane:1.22},sS={"nissan-stadium":{lanes:9,pitch:[72,107],track:"#613b37",line:"#8c7673",outer:"#39443f",turf:["#27382a","#314633"]},"kaohsiung-national-stadium":{lanes:8,track:"#43566c",line:"#7b8b9d",outer:"#593d38",turf:["#2a3a25","#35482d"]}},rS={lanes:8,track:"#3d434e",line:"#525a68",outer:"#393e48",turf:["#25332a","#2f4035"]},oS={"tokyo-dome":53.5,"taipei-dome":53.5,"kyocera-dome-osaka":43.75},aS={"tokyo-dome":{turf:"#2a4434",warn:"#4c362d"},"taipei-dome":{turf:"#384327",warn:"#623f31"},"kyocera-dome-osaka":{turf:"#313f29",warn:"#5b322b"}},Ia=27.43,uf=1.4;function Fm({venue:i,seats:t,prod:e,zStage:n}){let s=i.floor,r=s.w/2,o=s.d/2,a=s.chamfer||0,l=s.shape||[[-r+a,-o],[r-a,-o],[r,-o+a],[r,o-a],[r-a,o],[-r+a,o],[-r,o-a],[-r,-o+a]],c=new Gr;l.forEach(([b,M],w)=>w?c.lineTo(b,-M):c.moveTo(b,-M));let h=new sa(c),d=h.attributes.position,u=h.attributes.uv,p=-r,m=r,_=-o,x=o;for(let b=0;b<d.count;b++)p=Math.min(p,d.getX(b)),m=Math.max(m,d.getX(b)),_=Math.min(_,d.getY(b)),x=Math.max(x,d.getY(b));for(let b=0;b<d.count;b++)u.setXY(b,(d.getX(b)-p)/(m-p),(d.getY(b)-_)/(x-_));let g=new Dn({color:"#c4c8d0",map:lS({venue:i,seats:t,prod:e,zStage:n,poly:l,x0:p,x1:m,y0:_,y1:x}),roughness:.88,metalness:.04}),S=new oe(h,g);return S.rotation.x=-Math.PI/2,S.raycast=()=>{},{mesh:S}}function lS({venue:i,seats:t,prod:e,zStage:n,poly:s,x0:r,x1:o,y0:a,y1:l}){let c=document.createElement("canvas");c.width=ff,c.height=df;let h=c.getContext("2d"),d=ff/(o-r),u=df/(l-a),p=N=>(N-r)*d,m=N=>(N+l)*u,_=-a,x=(N,X,z,$,gt)=>{h.fillStyle=N,h.fillRect(p(X),m(z),($-X)*d,(gt-z)*u)},g=(N,X,z,$,gt)=>{let et=Math.max(1,Math.round(gt*d));h.fillStyle=N,h.fillRect(Math.round(p(X)-et/2),m(z),et,($-z)*u)},S=(N,X,z,$,gt)=>{let et=Math.max(1,Math.round(gt*u));h.fillStyle=N,h.fillRect(p(z),Math.round(m(X)-et/2),($-z)*d,et)},b=N=>{h.save(),h.setTransform(d,0,0,u,p(0),m(0)),N(),h.restore()},M=(N,X)=>b(()=>{h.beginPath(),s.forEach(([z,$],gt)=>gt?h.lineTo(z,$):h.moveTo(z,$)),h.closePath(),h.lineJoin="round",h.strokeStyle=N,h.lineWidth=X*2,h.stroke()}),w={g:h,x0:r,x1:o,zMin:-l,zMax:_,rect:x,vLine:g,hLine:S,inMetres:b,strokePoly:M},f=i.floor.d/2,v=e&&e.stage,y=v&&n?n(v.setback+v.d):-f,L=v?v.w:24,E=(t||[]).filter(N=>N.kind==="floor"),D=null;if(E.length){D={x0:1/0,x1:-1/0,z0:1/0,z1:-1/0};for(let N of E)D.x0=Math.min(D.x0,N.x),D.x1=Math.max(D.x1,N.x),D.z0=Math.min(D.z0,N.z),D.z1=Math.max(D.z1,N.z)}let O=cS(i);if(O==="hall"?fS(w):(O==="track"?dS(w,{...rS,...sS[i.id]}):mS(w,oS[i.id]??f*.78,aS[i.id]),D&&Om(w,"#3e414a",D.x0-uf,y,D.x1+uf,Math.min(_,D.z1+uf),!0)),uS(h),D){let N=Math.max(y+1.2,D.z0-.5);x("#262932",-L/2,y,L/2,N),S("#5a606e",N,-L/2,L/2,.12);let{x:X,w:z}=hS(E),$=y+1,gt=Math.min(_,D.z1+3);x("#282b33",X-z/2,$,X+z/2,gt);for(let et of[-1,1])g("#6e6a56",X+et*(z/2-.06),$,gt,.1)}let q=new cn(c);return q.colorSpace=Ze,q.anisotropy=4,q}function cS(i){let{plan:t,kind:e}=i.shell;return t?.shape==="track"?"track":i.id.includes("dome")||e==="dome"&&i.floor.w>110?"baseball":"hall"}function hS(i){let t=[...new Set(i.map(n=>n.x))].sort((n,s)=>n-s),e=null;for(let n=1;n<t.length;n++){let s=t[n]-t[n-1],r=(t[n]+t[n-1])/2;s>.9&&(!e||Math.abs(r)<Math.abs(e.x)-.01)&&(e={x:r,w:Math.min(.9,s-.5)})}return e||{x:0,w:.9}}function pf(i,t){let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function uS(i){for(let t=0;t<9e3;t++)i.fillStyle=t%2?"rgba(255,255,255,.022)":"rgba(0,0,0,.06)",i.fillRect(Math.floor(pf(t,1)*ff),Math.floor(pf(t,2)*df),1+(t%3===0),1)}function Om({rect:i,vLine:t,hLine:e},n,s,r,o,a,l){let h="rgba(12,14,20,.34)",d="rgba(12,14,20,.55)";i(n,s,r,o,a);let u=Math.ceil((o-s)/2),p=Math.ceil((a-r)/2);for(let m=0;m<u;m++)for(let _=0;_<p;_++){let x=pf(m+1,_+1)-.5,g=s+m*2,S=r+_*2;i(x>0?`rgba(255,255,255,${(x*.07).toFixed(3)})`:`rgba(0,0,0,${(-x*.2).toFixed(3)})`,g,S,Math.min(o,g+2),Math.min(a,S+2))}for(let m=1;m<u;m++)t(m%4?h:d,s+m*2,r,a,.05);for(let m=1;m<p;m++)e(m%4?h:d,r+m*2,s,o,.05);if(l){for(let m of[s,o])t("#2c2f37",m,r,a,.3);e("#2c2f37",a,s,o,.3)}}function fS(i){Om(i,"#484b54",i.x0,i.zMin,i.x1,i.zMax,!1),i.strokePoly("#2e3139",.85),i.strokePoly("#42454e",.65)}function dS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o},{lanes:a,pitch:l,track:c,line:h,outer:d,turf:u}){let{half:p,r:m,lane:_}=iS,x=g=>{i.beginPath(),i.moveTo(-g,-p),i.arc(0,-p,g,Math.PI,Math.PI*2),i.lineTo(g,p),i.arc(0,p,g,0,Math.PI),i.closePath()};r(d,t,n,e,s),o(()=>{x(m+a*_),i.fillStyle=c,i.fill(),i.strokeStyle=h,i.lineWidth=.14;for(let b=0;b<=a;b++)x(m+b*_),i.stroke();x(m-.3),i.clip();let g=26,S=(p+m)*2/g;for(let b=0;b<g;b++)i.fillStyle=u[b%2?0:1],i.fillRect(-m,-p-m+b*S,m*2,S+.1);l&&(i.beginPath(),i.rect(-m,-p-m,m*2,(p+m)*2),pS(i,-l[0]/2,-l[1]/2,l[0],l[1],4),i.globalAlpha=.45,i.fillStyle="#2a392f",i.fill("evenodd"))})}function pS(i,t,e,n,s,r){i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function mS({g:i,x0:t,x1:e,zMin:n,zMax:s,rect:r,inMetres:o,strokePoly:a},l,{turf:c="#293832",warn:h="#3c3834"}={}){r(c,t,n,e,s);let d=6;for(let u=n,p=0;u<s;u+=d,p++)p%2&&r("rgba(0,0,0,.13)",t,u,e,Math.min(s,u+d));o(()=>{let u=Math.SQRT1_2;i.lineJoin="round",i.strokeStyle="rgba(195,205,215,0.10)",i.lineWidth=.3,i.beginPath(),i.moveTo(0,l),i.lineTo(Ia*u,l-Ia*u),i.lineTo(0,l-Ia*u*2),i.lineTo(-Ia*u,l-Ia*u),i.closePath(),i.stroke(),i.strokeStyle="rgba(195,205,215,0.22)",i.lineWidth=.22,i.beginPath(),i.moveTo(-130*u,l-130*u),i.lineTo(0,l),i.lineTo(130*u,l-130*u),i.stroke()}),a("#322f2c",4.7),a(h,4.5)}var mf=192,so=72,gS=.69,zm=6.5,Bm="system-ui, -apple-system, sans-serif";function xS(i){let e=new Map,n=(s,r)=>s*65536+r;for(let s of i){let r=n(Math.floor(s.x/2),Math.floor(s.z/2)),o=e.get(r);o?o.push(s):e.set(r,[s])}return function(r,o,a,l,c,h,d){let u=Math.cos(a),p=Math.sin(a),m=Math.hypot(l,c)+.35;for(let _=Math.floor((r-m)/2);_<=Math.floor((r+m)/2);_++)for(let x=Math.floor((o-m)/2);x<=Math.floor((o+m)/2);x++)for(let g of e.get(n(_,x))||[]){if(g.y+2.1<=h||g.y>=d)continue;let S=g.x-r,b=g.z-o;if(Math.abs(S*u-b*p)<l+.23&&Math.abs(S*p+b*u)<c+.22)return!1}return!0}}function vS(i){let t=new Map;for(let e of i){if(e.kind==="floor")continue;let n=`${e.block}|${e.yaw.toFixed(2)}`,s=t.get(n);s||(s={n:0,t0:1/0,t1:-1/0,rows:new Map},t.set(n,s));let r=s.rows.get(e.row);if(!r){let a=Math.sin(e.yaw),l=Math.cos(e.yaw);r={block:e.block,level:e.level,y:e.y,yaw:e.yaw,ax:l,az:-a,nx:a,nz:l,t0:1/0,t1:-1/0,sx:0,sz:0,n:0},s.rows.set(e.row,r)}let o=e.x*r.ax+e.z*r.az;r.t0=Math.min(r.t0,o),r.t1=Math.max(r.t1,o),r.sx+=e.x,r.sz+=e.z,r.n++,s.n++}return[...t.values()].map(({n:e,rows:n})=>{let s=[...n.values()].sort((a,l)=>a.y-l.y),r=1/0,o=-1/0;for(let a of s){r=Math.min(r,a.t0),o=Math.max(o,a.t1),a.width=a.t1-a.t0,a.mid=(a.t0+a.t1)/2;let l=a.sx/a.n,c=a.sz/a.n,h=a.mid-(l*a.ax+c*a.az);a.px=l+a.ax*h,a.pz=c+a.az*h}return{n:e,t0:r,t1:o,r0:s[0],rb:s[s.length-1]}})}function _S({r0:i,t0:t,t1:e},n,s){let r=e-t+.42,o=Math.max(1,Math.round(r/7.5)),a=r/o;for(let l=0;l<o;l++){let c=t-.21+(l+.5)*a-i.mid;if(Math.abs(c)>=(a+n)/2)continue;let h=i.px+i.ax*c+i.nx*.5,d=i.pz+i.az*c+i.nz*.5,u=a/2-.02;if(!(i.y<=zm&&s(h,d,i.yaw,u,.2,.2,i.y-.1))&&!s(h,d,i.yaw,u,.14,i.y-.2,i.y+1))return!1}return!0}function yS({seats:i,behind:t,big:e,openRoof:n}){let s=vS(i),r=xS(i),o=Math.sqrt(e),a=new Map;for(let l of s){let{n:c,r0:h}=l,{block:d,y:u,yaw:p,width:m}=h;if(t.has(d)||c<4||!(m>=2.2)||!(u>=.45))continue;let _=`${d}|${h.level}`,x=a.get(_);if(x&&x.width>=m)continue;let g=u<=zm,S=u+(g?.29:.12),b=Math.min(Math.max(1.15,m*.16),2.2*o),M=Math.min(g?.3:.62,.44*o);if(!_S(l,b,r))continue;let w=gS;for(let{rb:y,t0:L,t1:E}of s){let D=y.nx*h.nx+y.nz*h.nz;if(D<.96)continue;let O=(L+E)/2-y.mid,q=y.px+y.ax*O-y.nx*.675-h.px,N=y.pz+y.az*O-y.nz*.675-h.pz,X=(q*y.nx+N*y.nz)/D+Math.sqrt(Math.max(0,1-D*D))/D*b/2;if(X+.02<=w||X>1.2||Math.abs(q*y.ax+N*y.az)>(E-L+1.02+b)/2)continue;let z=y.y+1.4,$=n?Math.min(4.5,y.y+1.2):Math.min(6,y.y+2.4);if(z<=S-M/2||z-$>=S+M/2)continue;let gt=E-L+1.02,et=Math.max(1,Math.round(gt/7.5)),B=gt/et;for(let C=0;C<et;C++){let lt=(C+.5)*B-gt/2;if(Math.abs(lt+q*y.ax+N*y.az)>=(B+b)/2)continue;let ht=h.px+q+y.ax*lt-y.nx*.175,j=h.pz+N+y.az*lt-y.nz*.175;if(r(ht,j,y.yaw,B/2-.04,.25,z-$,z+.2)){w=X+.02;break}}}let f=h.px+h.nx*w,v=h.pz+h.nz*w;r(f,v,p,b/2,.02,S-M/2,S+M/2)&&a.set(_,{block:d,yaw:p,width:m,x:f,y:S,z:v,w:b,h:M})}return[...a.values()]}function MS(i,t,e,n){let s=document.createElement("canvas");s.width=e*mf,s.height=n*so;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",i.forEach(({block:a,w:l,h:c},h)=>{let d=so*l/c;r.setTransform(mf/d,0,0,1,h%e*mf,Math.floor(h/e)*so),r.fillStyle="#171b24",r.fillRect(0,0,d,so),r.fillStyle="rgba(220,232,248,0.16)",r.fillRect(4,4,d-8,4),r.strokeStyle="#626c7e",r.lineWidth=3,r.strokeRect(2.5,2.5,d-5,so-5);let u=String(t&&t[a]||a),p=d-24,m=46;r.font=`700 ${m}px ${Bm}`;let _=r.measureText(u).width;_>p&&(m=Math.floor(m*p/_),r.font=`700 ${m}px ${Bm}`),r.fillStyle="#eef2f8",r.fillText(u,d/2,so/2+3)});let o=new cn(s);return o.colorSpace=Ze,o.anisotropy=4,o}function km({scene:i,venue:t,seats:e,behind:n=new Set,big:s=1,U:r}){let o=yS({seats:e,behind:n,big:s,openRoof:!!(t.shell&&t.shell.roof&&t.shell.roof.open)}),a=o.length;if(!a)return{mesh:null};let l=Math.ceil(Math.sqrt(a)),c=Math.ceil(a/l),h=new Float32Array(a*3),d=new Float32Array(a),u=new Float32Array(a*2),p=new Float32Array(a*2);o.forEach((S,b)=>{h.set([S.x,S.y,S.z],b*3),d[b]=S.yaw,u.set([S.w,S.h],b*2),p.set([b%l,Math.floor(b/l)],b*2)});let m=new Ne(1,1),_=new Ti;_.index=m.index,_.setAttribute("position",m.getAttribute("position")),_.setAttribute("uv",m.getAttribute("uv")),_.setAttribute("aPos",new Qe(h,3)),_.setAttribute("aYaw",new Qe(d,1)),_.setAttribute("aSize",new Qe(u,2)),_.setAttribute("aCell",new Qe(p,2)),_.instanceCount=a;let x=new Fe({uniforms:{uMap:{value:MS(o,t.names,l,c)},uGrid:{value:[l,c]},uHouse:r.uHouse},side:Xn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),g=new oe(_,x);return g.layers.set(4),g.raycast=()=>{},g.frustumCulled=!1,i.add(g),{mesh:g}}var gf=()=>{},Vm=4,ro=.25,SS=new H(0,1,0),bS=new H(0,0,1);function Hm({scene:i,venue:t,roofY:e=(a,l)=>eo(t,a,l),big:n=1,mobile:s=!1,ceilingGroup:r,wallPanelTexture:o}){let a=t.shell||{},l=a.roof||{};if(l.open)return i.add(wS(n,s)),{lightsMat:null};let c=a.walls.x,h=a.walls.z,d=a.plan||{shape:"rect"},u=a.structure||{type:"none"},p=a.finish||{},m={wx:c,wz:h,roof:l,plan:d,struct:u,finish:p,big:n,center:d.center||[0,0],profile:l.profile||(l.k?"paraboloid":"flat"),depth:u.depth||2.4,yAt:e},_=TS(m,o());_.raycast=gf,i.add(_);let x=[],g=[];u.type==="trusses"?(m.profile==="flat"?DS:LS)(m,x,g):u.type==="trigrid"?NS(m,x,g):u.type==="crossed"?US(m,x,g):u.type==="rings"?BS(m,x,g):(oo(m,g,12,d.r*.35),oo(m,g,18,d.r*.68));let S=g.length?new We({color:"#fff4e0",transparent:!0,opacity:.92}):null,b=[ES(m),Gm(IS(),new un({color:u.color||"#626873"}),x),Gm(new hn(.5,.5,1,12),S,g)];for(let M of b)M&&(M.raycast=gf,M.layers.set(Vm),r.add(M));return{lightsMat:S}}function wS(i,t){let e=[],n=210*i;for(let o=0;o<(t?180:320);o++){let a=Math.sin(o*12.9898)*43758.5453,l=Math.sin(o*78.233)*43758.5453,c=(a-Math.floor(a))*Math.PI*2,h=.14+(l-Math.floor(l))*.42;e.push(Math.cos(c)*Math.cos(h)*n,Math.sin(h)*n+20,Math.sin(c)*Math.cos(h)*n)}let s=new dn;s.setAttribute("position",new Ve(e,3));let r=new Qs(s,new zr({color:"#cfdcf5",size:1.4*i,transparent:!0,opacity:.55,fog:!1}));return r.raycast=gf,r.layers.set(Vm),r}function TS({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:[o,a],profile:l,depth:c,yAt:h},d){let u=e.shape==="circle",p=e.r,m;u?m=Math.max(h(o,a),h(o+p,a),h(o,a+p))+1.5:(m=Math.max(h(i,t),h(0,0),h(i,0),h(0,t))+1.2,n.side==="above"&&(n.depth||l==="flat")&&(m=Math.max(m,r.y0+c+1.2))),d.repeat.set(u?Math.max(12,Math.round(2*Math.PI*p/14)):Math.max(6,Math.round(i/6)),Math.max(3,Math.round(m/8)));let _=new oe(u?new hn(p,p,m,64,1,!0):new ke(i*2,m,t*2),new Dn({color:u&&s.wall==="concrete"?"#56585e":"#4a4c52",map:d,roughness:.9,metalness:.05,side:Yn}));return _.position.set(u?o:0,m/2-.05,u?a:0),_}var AS={concrete:"#7a7e86",steel:"#454a54",membrane:"#d3dae4","super-ring":"#666b72",lattice:"#2b2e34"};function ES({wx:i,wz:t,plan:e,struct:n,finish:s,roof:r,center:o,profile:a,depth:l,yAt:c}){if(a==="cap"){let _=AS[s.roof]||"#646874",x=n.type==="rings",g=new un({color:_,vertexColors:!0,side:x?Xe:Xn}),S=CS(o,e.r+.5,c,x?(b,M,w)=>OS({plan:e,center:o,yAt:c},b,M,w):null);if(s.roof==="membrane"){let{pitch:b,offset:M}=Wm(e,n),w=S.attributes.position,f=[];for(let v=0;v<w.count;v++){let y=w.getX(v)-o[0],L=w.getZ(v)-o[1];f.push((y+L)*Math.SQRT1_2/b-M,(L-y)*Math.SQRT1_2/b-M)}S.setAttribute("uv",new Ve(f,2)),g.map=RS()}return new oe(S,g)}let h=a==="flat",d=h?2:28,u=new Ne(i*2,t*2,d,d);if(u.rotateX(Math.PI/2),h){let _=new oe(u,new un({color:"#42464e",side:Xn}));return _.position.y=r.y0+(n.side==="above"?l:0)+.15,_}let p=u.attributes.position;for(let _=0;_<p.count;_++)p.setY(_,c(p.getX(_),p.getZ(_))+ro);if(u.computeVertexNormals(),s.roof!=="timber-louver")return new oe(u,new un({color:"#42464e",side:Xn}));let m=PS();return m.repeat.set(Math.max(4,Math.round(i/14)),Math.max(4,Math.round(t/10))),new oe(u,new un({color:"#c4b4a0",map:m,side:Xn}))}function CS([i,t],e,n,s){let a=[],l=[],c=[],h=(p,m,_)=>{a.push(p,n(p,m)+ro,m);let x=1.05-.33*(_/10);l.push(x,x,x)};h(i,t,0);for(let p=1;p<=10;p++)for(let m=0;m<48;m++){let _=m/48*Math.PI*2,x=e*p/10;h(i+Math.cos(_)*x,t+Math.sin(_)*x,p)}let d=(p,m)=>p?1+(p-1)*48+m%48:0;for(let p=0;p<10;p++)for(let m=0;m<48;m++){let _=d(p,m),x=d(p+1,m),g=d(p+1,m+1),S=d(p,m+1);c.push(_,x,g),p&&c.push(_,g,S)}s&&s(a,l,c);let u=new dn;return u.setAttribute("position",new Ve(a,3)),u.setAttribute("color",new Ve(l,3)),u.setIndex(c),u.computeVertexNormals(),u}function RS(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=Math.min(o,127-o)/64,l=Math.min(r,127-r)/(128/2),c=1-.17*Math.pow(1-a,4)-.17*Math.pow(1-l,4),h=Math.abs(o-128/2)<1||Math.abs(r-128/2)<1?.95:1,d=Math.round(255*c*h),u=(r*128+o)*4;n.data[u]=d,n.data[u+1]=d,n.data[u+2]=Math.round(d*.985),n.data[u+3]=255}e.putImageData(n,0,0);let s=new cn(t);return s.wrapS=s.wrapT=Mi,s.colorSpace=Ze,s.anisotropy=4,s}function PS(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#2d2722",t.fillRect(0,0,256,256);let e=[140,114,88],n=[164,136,106];for(let r=0;r<32;r++){let o=Math.sin((r+1)*12.9898)*43758.5453,a=o-Math.floor(o);t.fillStyle=`rgb(${e.map((l,c)=>Math.round(l+(n[c]-l)*a)).join(",")})`,t.fillRect(0,r*8+1,256,6)}t.fillStyle="#1e2026",t.globalAlpha=.5;for(let r of[0,126,254])t.fillRect(r,0,r===126?4:2,256);t.globalAlpha=1;let s=new cn(i);return s.wrapS=s.wrapT=Mi,s.colorSpace=Ze,s.anisotropy=4,s}function IS(){let i=new ke(1,1,1);return i.setIndex(Array.from(i.index.array).slice(0,24)),i.clearGroups(),i}function Gm(i,t,e){if(!e.length)return null;let n=new bn(i,t,e.length);return e.forEach((s,r)=>n.setMatrixAt(r,s)),n}function ai(i,t,e,n,s){let r=new H(...t),o=new H(...e),a=o.clone().sub(r),l=a.length();l<1e-4||(a.divideScalar(l),a.z<0&&a.negate(),i.push(new Pe().compose(r.add(o).multiplyScalar(.5),new Sn().setFromUnitVectors(bS,a),new H(n,s,l))))}function xf(i,t,e,n,s,r){let a=new H((t(e-.5,n)-t(e+.5,n))/1,1,(t(e,n-.5)-t(e,n+.5))/1).normalize();i.push(new Pe().compose(new H(e,t(e,n)+s,n),new Sn().setFromUnitVectors(SS,a),new H(r,.08,r)))}function oo({center:[i,t],yAt:e,big:n},s,r,o){for(let a=0;a<r;a++){let l=(a+.5)/r*Math.PI*2;xf(s,e,i+Math.cos(l)*o,t+Math.sin(l)*o,-.15,.9*n)}}function LS({wx:i,wz:t,struct:e,big:n,yAt:s},r,o){let a=e.count||22,l=8,c=i-.6;for(let h=0;h<a;h++){let d=-t+3+(t*2-6)*h/(a-1),u=(p,m)=>{let _=-c+c*2*p/l;return[_,s(_,d)+m,d]};for(let p=0;p<=l&&(ai(r,u(p,-.25),u(p,.9),.2,.2),p!==l);p++)ai(r,u(p,-.25),u(p+1,-.25),.34,.16),ai(r,u(p,.9),u(p+1,.9),.3,.16);if(h%3===1)for(let p=-2;p<=2;p++)xf(o,s,p/2*i*.74,d,-.32,.9*n)}}function DS({wx:i,wz:t,roof:e,struct:n,depth:s,big:r,yAt:o},a,l){let c=n.count||16,h=8,d=i-.5,u=.24,p=e.y0+u/2,m=e.y0+s;for(let _=0;_<c;_++){let x=-t+6+(t*2-12)*_/(c-1),g=(S,b)=>[-d+d*2*S/h,b,x];for(let S=0;S<=h&&(ai(a,g(S,p),g(S,m),.14,.14),S!==h);S++){ai(a,g(S,p),g(S+1,p),u,u),ai(a,g(S,m),g(S+1,m),u,u);let b=S%2===0;ai(a,g(S,b?p:m),g(S+1,b?m:p),.16,.16)}if(_%2===0)for(let S=0;S<6;S++)xf(l,o,i*(-.85+.34*S),x,-.04,1.1*r)}}function NS({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let l=t.rings||5,c=t.segments||24,h=i.r-.4,d=.2,u=(p,m)=>{let _=m/c*Math.PI*2,x=h*p/l,g=e+Math.cos(_)*x,S=n+Math.sin(_)*x;return[g,s(g,S)-.35,S]};for(let p=1;p<=l;p++)for(let m=0;m<c;m++){if(ai(o,u(p,m),u(p,m+1),d,d),ai(o,u(p-1,m),u(p,m),d,d),p===1)continue;let _=(p+m)%2;ai(o,u(p-1,m+_),u(p,m+1-_),d*.8,d*.8)}oo({center:[e,n],yAt:s,big:r},a,8,h*1.5/l),oo({center:[e,n],yAt:s,big:r},a,24,h*(l-1.5)/l)}function Wm(i,t){let e=Math.round(t.count/2),n=i.r*2/(e+1);return{n:e,pitch:n,offset:(e-1)/2%1}}function US({plan:i,struct:t,center:[e,n],yAt:s,big:r},o,a){let{n:l,pitch:c}=Wm(i,t),h=i.r-.4,d=t.thick,u=Math.SQRT1_2;for(let p=0;p<l;p++){let m=(p-(l-1)/2)*c,_=Math.sqrt(h*h-m*m),x=[-_];for(let g=0;g<l;g++){let S=(g-(l-1)/2)*c;Math.abs(S)<_-.5&&x.push(S)}x.push(_);for(let g of[1,-1]){let S=b=>{let M=e+(g>0?m-b:b-m)*u,w=n+(m+b)*u;return[M,s(M,w)+ro-d/2,w]};for(let b=1;b<x.length;b++)ai(o,S(x[b-1]),S(x[b]),d,d)}}oo({center:[e,n],yAt:(p,m)=>s(p,m)-d,big:r},a,36,i.r*.94)}var FS=[[.24,.3],[.3,.36],[.405,.465],[.465,.525],[.565,.63],[.63,.695]],Xm=.21,La=48;function OS({plan:i,center:[t,e],yAt:n},s,r,o){let a=u=>n(t+u,e),l=(u,p,m,_,x,g)=>{let S=s.length/3;for(let b=0;b<La;b++){let M=b/La*Math.PI*2,w=Math.cos(M),f=Math.sin(M);s.push(t+w*u,p,e+f*u,t+w*m,_,e+f*m),r.push(x,x,x,g,g,g)}for(let b=0;b<La;b++){let M=S+b*2,w=M+1,f=(b+1)%La,v=S+f*2,y=v+1;o.push(M,w,y,M,y,v)}};for(let[u,p]of FS){let m=u*i.r,_=p*i.r,x=a(_)-.45,g=x+(a(m)-a(_))*.45;l(m,g,_,x,2.9*.82,2.9),l(m,a(m)+ro,m,g,2.9*.3,2.9*.55),l(_,x,_,a(_)+ro,2.9*.6,2.9*.35)}let h=Xm*i.r,d=a(h)-.45;l(.02,d+1.1,h*.5,d+.8,2.9*.75,2.9*.85),l(h*.5,d+.8,h,d,2.9*.85,2.9),l(h,d,h,a(h)+ro,2.9*.6,2.9*.35)}function BS({plan:i,center:[t,e],yAt:n,big:s},r,o){let a=La,l=(h,d,u)=>{let p=d/a*Math.PI*2,m=t+Math.cos(p)*h*i.r,_=e+Math.sin(p)*h*i.r;return[m,n(m,_)+u,_]};for(let[h,d]of[[Xm,.24],[.36,.405],[.525,.565]])for(let u=0;u<a;u++)ai(r,l(u%2?h:d,u,-.3),l(u%2?d:h,u+1,-.3),.22,.22);let c=[.7,.845,.99];for(let h=1;h<c.length;h++)for(let d=0;d<a;d++){let u=(h+d)%2;ai(r,l(c[h],d,-.45),l(c[h],d+1,-.45),.4,.4),ai(r,l(c[h-1],d+u,-.45),l(c[h],d+1-u,-.45),.36,.36)}oo({center:[t,e],yAt:(h,d)=>n(h,d)-.6,big:s},o,36,i.r*.712)}var Ym=.45,zS=.3,kS=6,GS=new Zt("#15171c"),VS=new Zt("#101824"),HS=new Zt("#263850");function WS(i){let t=i.shell||{},e=t.plan&&t.plan.center||[0,0],n=[];for(let s of t.boards||[]){let[r,o]=s.c||e;for(let a of s.mirror?[1,-1]:[1]){let l=s.curve?Math.max(1,Math.round(s.w/kS)):1,c=s.w/s.r;for(let h=0;h<l;h++){let d=a*(s.a*Math.PI/180)+(s.curve?((h+.5)/l-.5)*c:0),u=l>1?2*s.r*Math.tan(c/l/2):s.w;n.push({id:s.id,w:u,h:s.h,pad:s.pad??zS,single:l===1,yaw:d+Math.PI,x:r+Math.sin(d)*s.r,y:s.y0+s.h/2,z:o+Math.cos(d)*s.r})}}}return n}function XS(i){return new Pe().compose(new H(i.x,i.y,i.z),new Sn().setFromEuler(new Si(0,i.yaw,0)),new H(i.w+(i.single?i.pad*2:0),i.h+i.pad*2,Ym))}function qm({venue:i,ceilingGroup:t}){let e=WS(i);if(!e.length)return{boardsMat:null};let n=[],s=[],r=[],o=(u,p,m)=>{u.applyMatrix4(p);let _=u.attributes.position,x=n.length/3;for(let g=0;g<_.count;g++){let S=m(_.getY(g));n.push(_.getX(g),_.getY(g),_.getZ(g)),s.push(S.r,S.g,S.b)}for(let g of u.index.array)r.push(x+g)},a=new H,l=new Zt;for(let u of e){o(new ke(1,1,1),XS(u),()=>GS),a.set(Math.sin(u.yaw),0,Math.cos(u.yaw)).multiplyScalar(Ym/2+.03);let p=new Pe().makeRotationY(u.yaw).setPosition(u.x+a.x,u.y,u.z+a.z);o(new Ne(u.w,u.h),p,m=>l.lerpColors(VS,HS,(m-u.y)/u.h+.5))}let c=new dn;c.setAttribute("position",new Ve(n,3)),c.setAttribute("color",new Ve(s,3)),c.setIndex(r);let h=new We({vertexColors:!0}),d=new oe(c,h);return d.raycast=()=>{},d.layers.set(4),t.add(d),{boardsMat:h}}function YS(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t^=t>>>15,t=Math.imul(t,2246822519),t^=t>>>13,(t>>>0)/4294967296}function Zm(i,t){let e=i.seatColors;if(!e||!e.rules||!e.rules.length)return null;let[n,s]=i.shell.plan&&i.shell.plan.center||[0,0],r=new Map,o=new Map;for(let a of t){if(a.kind==="floor")continue;let l=r.get(a.block);l?(l[0]+=a.x,l[1]+=a.z,l[2]++):r.set(a.block,[a.x,a.z,1])}for(let[a,[l,c,h]]of r){let d=Math.abs(Math.atan2(l/h-n,c/h-s))*180/Math.PI;o.set(a,e.rules.find(u=>(!u.prefix||a.startsWith(u.prefix))&&(!u.a||d>=u.a[0]&&d<=u.a[1])))}return a=>{if(a.kind==="floor")return null;let l=o.get(a.block);if(!l)return null;if(l.colors.length===1)return l.colors[0];let[c,h]=l.patch||[1,1];return l.colors[Math.floor(YS(`${a.block}|${Math.floor(a.row/c)}|${Math.floor(a.num/h)}`)*l.colors.length)]}}var qS=["#5d9dfe","#5fd4ff","#f2efe8","#ff4a5a","#ff7ab8","#a374ff","#ffd84a","#4ee08a"],ZS={"1F":"#59647d","2F":"#3f5f9e","3F":"#4b4f93","4F":"#5a4a8c","5F":"#4b4f93","6F":"#7a5288",BAL:"#7a5288",B1:"#59647d",L2:"#3f5f9e",L3:"#7a5288",L4:"#4b4f93",L5:"#5a4a8c"},Km=new Zt("#f59e0b"),zs=60,lh=28,KS=new H(46,52,78),$S=new H(0,4,-6),$m=()=>{},Da=new ln;function ks(i,t,e,n=1,s=1,r=1,o=0,a=0){return Da.position.set(i,t,e),Da.rotation.set(a,o,0),Da.scale.set(n,s,r),Da.updateMatrix(),Da.matrix.clone()}function ao(i,t,e,n){if(!n.length)return;let s=new bn(t,e,n.length);n.forEach((r,o)=>s.setMatrixAt(o,r)),s.raycast=$m,i.add(s)}function xA(i,{venue:t,prod:e,seats:n,targets:s,heights:r,screens:o,area:a,screenText:l=null,reduce:c=!1,mobile:h=!1,arrive:d=!0,canvas:u=null,context:p=null,initialSeat:m=null,initialEye:_=1.55,initialStand:x=!0,initialCompare:g=null,onPick:S,onZoom:b,onContextLost:M=null,onContextRestored:w=null}={}){let f=e.venues&&e.venues[t.id]||{},v=new Set(f.behind||[]),y=a?a.z0:-t.floor.d/2,L=y>-t.floor.d/2+.5,E=R=>y+R,D=((e.venues||{})[t.id]||{}).partition,O=D!=null?E(D):null,q=a?a.z1:t.floor.d/2,N=q-y,X=O!=null||L,z=Math.max(1,t.shell.walls.x/57),$=!X||z>1,gt=$?KS.clone().multiplyScalar(z>1?z*1.1:1):new H(t.shell.walls.x*.9,N*.42,q-N*.05),et=$?$S.clone().multiplyScalar(z):new H(0,0,y+N*.45),B=o||e.screens||[],C=(R,V=0)=>new H(R[0],R[1]+V,E(R[2])),lt={antialias:!h,alpha:!0,powerPreference:"high-performance"};u&&p&&(lt.canvas=u,lt.context=p);let ht=new $c(lt);ht.debug.checkShaderErrors=/[?&]debug(3d)?(=|&|$)/.test(location.search);let j=Math.min(devicePixelRatio||1,h?1.5:2),tt=j;ht.setPixelRatio(tt),ht.outputColorSpace=Ze,ht.toneMapping=pa,ht.toneMappingExposure=1.12,ht.domElement.setAttribute("aria-hidden","true"),ht.domElement.tabIndex=-1,i.prepend(ht.domElement);let st=new Vo,Tt=t.shell.roof.open?"#090f1d":"#15161a";st.background=new Zt(Tt),st.fog=new Go(Tt,90*z,220*z);let K=new Ln(50,1,m?.2:1.5,500*z);K.position.copy(gt),K.lookAt(et);let Ct=new aa("#fff3e2","#a89f92",1.6);st.add(Ct);let Ft=new Xr("#fff6ea",1.4);Ft.position.set(-30,60,40),st.add(Ft);let yt=new Xr("#7cc8ff",1.2);yt.position.set(0,20,-40),st.add(yt);let Wt=t.floor,{mesh:Xt}=Fm({venue:t,seats:n,prod:e,zStage:E});st.add(Xt);let Nt=t.shell.plan||{},[qt,ae]=Nt.center||[0,0],_e=Math.max(t.shell.walls.x,(Nt.r||0)+Math.abs(qt))+4,Qt=Math.max(t.shell.walls.z,(Nt.r||0)+Math.abs(ae))+4,ue=new oe(new Ne(_e*2,Qt*2),new un({color:t.id==="taipei-dome"?"#1a1c22":"#34373e"}));ue.rotation.x=-Math.PI/2,ue.position.y=-.02,st.add(ue);let ce=t.shell.walls.x,ye=t.shell.walls.z,Ce=t.shell.roof,Ae=(R,V)=>eo(t,R,V),Z=new mn;st.add(Z);let Se=Hm({scene:st,venue:t,roofY:Ae,big:z,mobile:h,ceilingGroup:Z,wallPanelTexture:ob}),{boardsMat:Me}=qm({venue:t,ceilingGroup:Z});{let R=new un({color:"#121829"}),V=new un({color:"#1a2238",transparent:!0,opacity:.45,depthWrite:!1}),ft=t.shell.dropWalls;if(ft)for(let ct of ft.z){if(O!=null&&ct>=O-.5||L&&ct<=y+.5)continue;let Mt=Ae(0,ct),vt=new oe(new ke(ce*2,Mt-ft.y,.4),V);vt.position.set(0,(Mt+ft.y)/2,ct),st.add(vt)}if(L){let ct=Ce.open||!!Wt.shape,Mt=ct?Math.min(e.stage.header?e.stage.header.y:28,Ae(0,y)):Ae(0,y),vt=new oe(new Ne(ct?Math.min(ce*2,e.stage.w):ce*2,Mt),new un({color:"#05070c"}));vt.position.set(0,Mt/2,y),st.add(vt)}if(O!=null){let ct=Ae(0,O),Mt=new oe(new Ne(ce*2,ct),R);Mt.rotation.y=Math.PI,Mt.position.set(0,ct/2,O),st.add(Mt)}}let kt=new ln,Bt=t.id==="taipei-dome"&&t.frames?null:sh(n);{let R=Bt?Bt.treads:Rm(n),V=new ke(1,1,1);{let ct=V.attributes.position,Mt=new Float32Array(ct.count*3);for(let vt=0;vt<ct.count;vt++){let zt=ct.getY(vt)>0?ct.getZ(vt)>0?1.15:.6:.25;Mt[vt*3]=Mt[vt*3+1]=Mt[vt*3+2]=zt}V.setAttribute("color",new Ve(Mt,3))}let ft=new bn(V,new un({color:"#6b6e76",vertexColors:!0}),R.length);R.forEach((ct,Mt)=>{kt.position.set(ct.x,ct.y,ct.z),kt.rotation.set(0,ct.yaw,0),kt.scale.set(ct.w,ct.h,ct.d),kt.updateMatrix(),ft.setMatrixAt(Mt,kt.matrix)}),st.add(ft)}let{stripsMat:At,exitMat:Ht}=Um({scene:st,venue:t,prod:e,seats:n,zStage:E,big:z,ceilingGroup:Z,bowl:Bt}),Kt=nb(),I=new un({color:"#ffffff",vertexColors:!0}),T=[],it=new Array(n.length),Rt=new Array(n.length),Pt=new Map,Gt=Rt,Vt="level",Et=Zm(t,n),It=null;{let R=new Map,V=(ct,Mt)=>{let vt=ct+(Mt?"|b":""),zt=R.get(vt);return zt||(zt=new Zt(ZS[ct]||"#556"),Mt&&zt.multiplyScalar(.45),R.set(vt,zt)),zt},ft=Array.from({length:9},()=>[]);for(let ct=0;ct<n.length;ct++){let Mt=n[ct];ft[Mt.kind==="floor"?0:1+(Math.floor((Math.atan2(Mt.x,Mt.z)+Math.PI)/(Math.PI*2)*8)&7)].push(ct)}for(let ct of ft){let Mt=ct.length;if(!Mt)continue;let vt=new bn(Kt,I,Mt),zt=vt.instanceMatrix.array,xe=new Uint32Array(Mt);for(let De=0;De<Mt;De++){let $e=ct[De],In=n[$e],we=De*16,pn=Math.cos(In.yaw),on=Math.sin(In.yaw);zt[we]=pn,zt[we+1]=0,zt[we+2]=-on,zt[we+3]=0,zt[we+4]=0,zt[we+5]=1,zt[we+6]=0,zt[we+7]=0,zt[we+8]=on,zt[we+9]=0,zt[we+10]=pn,zt[we+11]=0,zt[we+12]=In.x,zt[we+13]=In.y,zt[we+14]=In.z,zt[we+15]=1;let yn=V(In.kind==="floor"?"1F":In.level,v.has(In.block));vt.setColorAt(De,yn),xe[De]=$e,it[$e]={mesh:vt,localIdx:De},Pt.set(In,$e),Rt[$e]=yn}vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0),vt.computeBoundingBox(),vt.computeBoundingSphere(),vt.frustumCulled=!0,vt.layers.set(4),vt.userData.globalIndices=xe,st.add(vt),T.push(vt)}}let Yt=new mn;Yt.visible=!1,st.add(Yt);let Y=!1;function Lt(){if(Y)return;Y=!0;let R=new Map;for(let V=0;V<n.length;V++){let ft=n[V],ct=R.get(ft.block);ct||(ct={n:0,x:0,y:0,z:0,floor:ft.kind==="floor"},R.set(ft.block,ct)),ct.n++,ct.x+=ft.x,ft.y>ct.y&&(ct.y=ft.y),ct.z+=ft.z}R.size&&Yt.add(JS(R,t.names))}let Q=e.stage,P=new mn;st.add(P);let F=rb();F.repeat.set(Math.max(4,Math.round(Q.w/4)),Math.max(2,Math.round(Q.d/4)));let W=new Dn({color:"#232a3e",map:F,roughness:.34,metalness:.45}),pt=new oe(new ke(Q.w,Q.h,Q.d),W);pt.position.set(0,Q.h/2,E(Q.setback+Q.d/2)),P.add(pt);let at=om(),ot=new Ne(1,1),xt={value:new Zt("#5fd4ff")};function G(R,V=1,ft=.65){let ct=new Fe({uniforms:{...at,uMap:{value:R},uRimCol:xt,uOp:{value:V},uRim:{value:ft},uStep:{value:[1/(R.image?R.image.width:160),1/(R.image?R.image.height:180)]}},transparent:!0,depthWrite:!1,side:Xe,vertexShader:`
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
        }`}),Mt=new oe(ot,ct);return Mt.raycast=$m,Mt.frustumCulled=!1,Mt}{let R=new Dn({color:"#10141f",roughness:.65,metalness:.25}),V=new ke(.95,.36,.55),ft=E(Q.setback+Q.d-.7),ct=Q.w>45?8:6,Mt=[];for(let $e=0;$e<ct;$e++)Mt.push(ks((($e+.5)/ct-.5)*(Q.w*.72),Q.h+.18,ft,1,1,1,0,.28));ao(P,V,R,Mt);let vt=e.cage&&e.cage.baseH?e.cage:null,zt=E(Q.setback+Math.min(Q.d-2,vt?vt.at[2]-Q.setback+vt.d/2+1.4:Q.riser?(Q.riser.z||0)+Q.riser.d+2.2:Q.d*.55)),xe=vt?Math.max(vt.w*.76,8.6):Math.min(Q.w*.36,14),De=[["guitar",-xe],["drums",-xe*.34],["bass",xe*.34],["keys",xe]];for(let[$e,In]of De){let we=G(ab($e),.9,.55);we.scale.set($e==="drums"?2.1:1.4,1.95,1),we.position.set(In,Q.h+.98,zt),P.add(we)}}let k=km({scene:st,venue:t,seats:n,behind:v,big:z,U:at});at.uFog.value=.011,at.uCen.value=[0,7];let ut=cm(at),wt=new oe(new ke(Q.w,.12,.05),ut);wt.position.set(0,Q.h-.08,E(Q.setback+Q.d)+.03),P.add(wt);let Dt={front:E(Q.setback+Q.d),top:Q.h,truss:16,back:q,width:t.floor.w,cage:C(e.cage.at)},Ut=gm({renderer:ht,scene:st,U:at,reduce:c,mobile:h,seats:n,stage:Dt}),rt=Q.riser;if(rt){let R=Q.setback+(rt.z||0),V=new oe(new ke(rt.w,rt.h,rt.d),W);V.position.set(0,Q.h+rt.h/2,E(R+rt.d/2)),P.add(V);let ft=new oe(new Ne(rt.w,rt.h));Ut.add(ft,"riser",{w:rt.w,h:rt.h,x:0,y:Q.h+rt.h/2}),ft.position.set(0,Q.h+rt.h/2,E(R+rt.d)+.03),P.add(ft);for(let ct of rt.boxes||[]){let Mt=R+(ct.z==null?(rt.d-ct.d)/2:ct.z)+ct.d/2,vt=Q.h+rt.h,zt=new oe(new ke(ct.w,ct.h,ct.d),W);zt.position.set(ct.x,vt+ct.h/2,E(Mt)),P.add(zt);let xe=new oe(new Ne(ct.w,ct.h));Ut.add(xe,"box",{w:ct.w,h:ct.h,x:ct.x,y:vt+ct.h/2}),xe.position.set(ct.x,vt+ct.h/2,E(Mt+ct.d/2)+.03),P.add(xe)}}for(let[R,V,ft,ct]of Q.hang||[]){let Mt=new oe(new ke(ft,ct,1.2),new un({color:"#07090f"}));Mt.position.set(R,V+ct/2,E(Q.setback+1)),P.add(Mt)}let U=e.cage,St=C(U.at),bt=new mn;bt.position.copy(St),P.add(bt);let nt=new Dn({color:"#4a5366",metalness:.78,roughness:.28,emissive:"#101c32",emissiveIntensity:.24}),Ot=new Wr("#5fd4ff",16,95*z,1.35);Ot.position.set(St.x,St.y+3.2,St.z+5),st.add(Ot);let ee=Math.min(34,Math.max(18,N*.42)),le={uVidCol:{value:new Zt("#02b4f5")},uVidMix:{value:0},uVidLuma:{value:.6}},ne=new Fe({uniforms:{...at,...le},transparent:!0,depthWrite:!1,blending:tn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}),jt=new oe(new Ne(Q.w*1.45,ee),ne);jt.rotation.x=-Math.PI/2,jt.position.set(0,.025,E(Q.setback+Q.d)+ee/2-1),st.add(jt);{let R=2*(U.w+U.d),V=U.bars,ft=new hn(U.bar,U.bar,U.h,6),ct=[];if(U.shape==="round")for(let Mt=0;Mt<V;Mt++){let vt=Mt/V*Math.PI*2;ct.push(ks(Math.cos(vt)*U.w/2,U.h/2,Math.sin(vt)*U.d/2))}else for(let Mt=0;Mt<V;Mt++){let vt=Mt/V*R,zt,xe;vt<U.w?(zt=-U.w/2+vt,xe=-U.d/2):(vt-=U.w)<U.d?(zt=U.w/2,xe=-U.d/2+vt):(vt-=U.d)<U.w?(zt=U.w/2-vt,xe=U.d/2):(vt-=U.w,zt=-U.w/2,xe=U.d/2-vt),ct.push(ks(zt,U.h/2,xe))}if(ao(bt,ft,nt,ct),U.shape==="round"){if(U.baseH){let zt=new Fe({uniforms:{...at},side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
            }`}),xe=new oe(new hn(U.w/2,U.w/2,U.baseH,48,1,!0),zt);xe.position.y=-U.baseH/2,bt.add(xe);let De=new oe(new hn(U.w/2,U.w/2,.08,48),W);De.position.y=-.04,bt.add(De)}if(U.ledMesh){let zt=new Fe({uniforms:{...at},transparent:!0,depthWrite:!1,side:Xe,vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
            }`}),xe=new oe(new hn(U.w/2-.03,U.w/2-.03,U.h,48,1,!0),zt);xe.position.y=U.h/2,xe.renderOrder=2,bt.add(xe)}let Mt=Math.max(2,Math.round(U.h/2.2)+1),vt=U.ledMesh?Array.from({length:Mt},(zt,xe)=>xe===0?.04:xe===Mt-1?U.h:xe/(Mt-1)*U.h):[.04,U.h];for(let zt of vt){let xe=new oe(new hn(U.w/2,U.w/2,zt===U.h||zt<.1?.12:.04,40,1,!0),nt);xe.position.y=zt,bt.add(xe)}}else{let Mt=[];for(let vt of[.04,U.h])for(let[zt,xe,De,$e]of[[U.w,.08,0,-U.d/2],[U.w,.08,0,U.d/2],[.08,U.d,-U.w/2,0],[.08,U.d,U.w/2,0]])Mt.push(ks(De,vt,$e,zt,.08,xe));ao(bt,new ke(1,1,1),nt,Mt)}if(U.roof==="flat"){let Mt=new oe(U.shape==="round"?new hn(U.w/2,U.w/2,.04,32).toNonIndexed():new Ne(U.w,U.d),new We({color:"#101522",transparent:!0,opacity:.6,side:Xe}));U.shape!=="round"&&(Mt.rotation.x=-Math.PI/2),Mt.position.y=U.h,bt.add(Mt)}var ie=eb(),de=tb(),fe=new wi(new pi({map:ie,color:"#5fd4ff",transparent:!0,opacity:.55,blending:tn,depthWrite:!1,toneMapped:!1}));fe.scale.set(2.8,3.2,1),fe.position.set(0,1.25,-.05),bt.add(fe);var ge=G(de,1,.85);ge.scale.set(1.25,2.1,1),ge.position.set(0,1.05,0),ge.renderOrder=1,bt.add(ge);var Ye=new Fe({uniforms:{uCol:{value:new Zt("#7cc8ff")},uI:{value:.22}},transparent:!0,depthWrite:!1,blending:tn,side:Xe,vertexShader:`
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
        }`}),Je=new oe(new Ko(U.w*.75,12,24,1,!0),Ye);Je.position.set(0,6,0),bt.add(Je)}let be=null,wn=[],qn=ib(),A=new Zt("#3a404c"),J=new Zt("#9aa4b8"),_t=new Zt("#768096"),dt=new er({matcap:qn,color:A}),mt=new er({matcap:qn,color:J}),$t=new We({color:"#28324a"}),he=ie,Jt=[],se=[],ve=[];for(let R of B){let V=C(R.at),ft=(R.yaw||0)*Math.PI/180,ct=Math.sin(ft),Mt=Math.cos(ft);Jt.push(ks(V.x-ct*.25,V.y,V.z-Mt*.25,R.w+.5,R.h+.5,.42,ft));let vt=new oe(new Ne(R.w,R.h),R.feed==="penlight"?new We({map:jS(R.w/R.h,l),toneMapped:!1}):void 0);R.feed!=="penlight"&&Ut.add(vt,R.role||(R.feed==="cam"?"side":R.w/R.h<.3?"strip":"wall"),{w:R.w,h:R.h,x:V.x,y:V.y}),vt.position.copy(V),vt.rotation.y=ft,st.add(vt),R.feed==="penlight"&&!be&&(be={sc:R,mesh:vt,pos:V,art:vt.material});let zt=V.y+R.h/2+.38;se.push(ks(V.x-ct*.22,zt,V.z-Mt*.22,R.w+.6,.32,.52,ft));let xe=Math.max(.55,R.w*.34);for(let De of[-1,1]){let $e=V.x+Mt*(De*xe)-ct*.24,In=V.z-ct*(De*xe)-Mt*.24;if(Ce.open){let we=V.y+R.h/2;if(we>.4){let pn=V.x+Mt*(De*xe)-ct*.56,on=V.z-ct*(De*xe)-Mt*.56;se.push(ks(pn,we/2,on,.36,we,.36,ft))}}else{let pn=Ae($e,In)-zt;pn>.4&&ve.push(ks($e,zt+pn/2,In,1,pn,1))}}if(R.w>=3&&R.h>=2.5){let De=new We({map:he,color:"#3898e8",transparent:!0,opacity:.06,blending:tn,depthWrite:!1,side:Xe,toneMapped:!1}),$e=new oe(new Ne(R.w*1.48,R.h*1.42),De);$e.position.set(V.x-ct*.52,V.y,V.z-Mt*.52),$e.rotation.y=ft,$e.layers.set(2),st.add($e),wn.push({mat:De,isMain:R.feed==="penlight"})}}ao(st,new ke(1,1,1),dt,Jt),ao(st,new ke(1,1,1),mt,se),ao(st,new hn(.04,.04,1,5),$t,ve);let Te=new mn;Te.visible=!1,st.add(Te);let Le=E(Q.setback+Q.d),me=Q.w+4,Be=sb(me),xn=new er({matcap:qn,color:_t,alphaMap:Be,alphaTest:.45,side:Xe}),qe=Math.max(16,...B.filter(R=>Math.abs(R.at[0])-R.w/2<Q.w/2+2).map(R=>R.at[1]+R.h/2+1));Dt.truss=qe;let nn=new oe(new ke(me,.65,.65),xn);if(nn.position.set(0,qe+.3,E(Q.setback+3)),P.add(nn),Q.header){let R=E(Q.setback+(Q.header.z||1.8)),V=Q.header.y||qe-.2,ft=new oe(new ke(Q.header.w,.36,.42),mt);ft.position.set(0,V+.22,R),P.add(ft);let ct=new oe(new ke(Q.header.w,.16,.08),ut);ct.position.set(0,V,R+.24),P.add(ct)}let On=h?10:14,pe=new oe(new Ne(1,1),hm(at,On,[Q.w-2,Q.h*.8]));pe.scale.set(Q.w-2,Q.h*.8,1),pe.position.set(0,Q.h/2,Le+.04),Te.add(pe);let Rn=be?be.sc.w:20,He=be?be.pos.y+be.sc.h/2:12.6,Ji=be?be.pos.z:E(1);be&&(at.uCen.value=[be.pos.x,be.pos.y]);let Bn=[[2,1.5,0],[2.8,4,.6],[1.4,.6,.3]],ar=(R,V,ft,ct,Mt)=>n.some(vt=>vt.kind!=="floor"&&vt.y<Mt&&vt.x>R-.4&&vt.x<V+.4&&vt.z>ft-.4&&vt.z<ct+.4);for(let R of Q.panels===!1?[]:[-1,1]){let V=Rn/2+.8;for(let[ft,ct,Mt]of Bn){let vt=R*(V+ft/2),zt=Ji-.4-Mt;if(ar(vt-ft/2,vt+ft/2,zt-.2,zt+.2,He+ct))break;let xe=Ce.open?He+ct:Math.min(He+ct,Ae(vt,zt)-1),De=new oe(new Ne(1,1));Ut.add(De,"panel",{w:ft,h:xe-Q.h,x:vt,y:(Q.h+xe)/2,group:"panels"}),De.scale.set(ft,xe-Q.h,1),De.position.set(vt,(Q.h+xe)/2,zt),Te.add(De),V+=ft+.4}}Ut.finalize();let ii=new Wr("#5fd4ff",0,145*z,1.4);ii.position.set(0,Math.min(20,qe+2),Le+Math.min(18,N*.2)),st.add(ii);let ji=[[-(Q.w/2-1.5),1],[Q.w/2-1.5,1],[-(Q.w/2-6),1],[Q.w/2-6,1],[-(Rn/2+1),0],[Rn/2+1,0]],ze=xm(at,ji.map(([R,V])=>({x:R,y:Q.h+(!V&&rt&&Math.abs(R)<rt.w/2+.5?rt.h:0),z:V?Le-1:E(Q.setback+1),sx:V?2.2:1.8,sy:V?10:8})));ze.visible=!1,Te.add(ze);let Tn=ym(Te,at,h?{truss:6,mh:8,up:6,follow:2}:{truss:12,mh:14,up:10,follow:2},{scale:1.6});Tn.beams.forEach(R=>{let{kind:V,i:ft,n:ct}=R.userData,Mt=(ft-(ct-1)/2)/Math.max(1,(ct-1)/2);if(V==="truss")R.position.set(Mt*(Q.w/2),qe,E(Q.setback+3));else if(V==="mh")R.position.set(Mt*(Q.w/2-2),Q.h+.3,E(Q.setback+Q.d*.35));else if(V==="up")R.position.set(Mt*(Q.w/2-1),Q.h+.1,Le-.3);else{let vt=Math.min(q-6,ye-4),zt=(ft?1:-1)*Math.min(30,ce-8);R.position.set(zt,Math.min(20,Ae(zt,vt)-2),vt)}}),Tn.placeLenses();let zn=Sm({scene:st,stage:P,U:at,st:Q,mainScreen:be,cagePos:St,front:Le,trussY:qe,zBack:q,venue:t,seats:n,fxCfg:f.fx,mobile:h,reduce:c,silhouetteTex:de,glowTex:ie}),Ke=bm({scene:st,camera:K,U:at,st:Q,front:Le,trussY:qe,zBack:q,venue:t,mobile:h,reduce:c,glowTex:ie}),vn=-99,Zn=99,lr=0,_n=1,vf=1,li=!1,ch=null,hh=-1,uh=h?1:2,Qi=0,Ci=uh,Gs=null,lo=!1;function _f(R){let V=am(at,R&&R.length?R:["#02b4f5","#f8fafc"]);ut.uniforms.uMono.value=new Set(V.map(ft=>ft.toLowerCase())).size<2?1:0,Tn.setColors(V)}_f(["#02b4f5","#f8fafc"]);function Jm(R){let V=c?0:R*2,ft=V-Math.floor(V);return{t:R,swing:V,amp:.42,hit:c?0:Math.exp(-ft*3.2),raise:.35,colIdx:Math.floor(V/2),bright:1,clap:0,clapPulse:0,jump:0}}let jm=new Zt("#fff3e2"),Qm=new Zt("#7f93d8"),t0=new Zt("#a89f92"),e0=new Zt("#1d202b"),n0=new Zt(Ce.open?"#090f1d":"#15161a"),i0=new Zt("#020308"),s0=new Zt("#c8b078"),r0=new Zt("#f5c86b"),o0=new Zt("#247a58"),a0=new Zt("#34e09e"),l0=new Zt("#ff6b2b"),yf=new Zt("#101c32"),ci=new Zt,kn={active:!1,c1:new Zt("#02b4f5"),c2:new Zt("#5fd4ff"),luma:.6};function c0(R,V,ft){if(!R){kn.active=!1,le.uVidMix.value=0;return}kn.active=!0,kn.c1.setRGB(R[0],R[1],R[2]),V?kn.c2.setRGB(V[0],V[1],V[2]):kn.c2.copy(kn.c1),kn.luma=gn.clamp(ft??.6,0,1),le.uVidCol.value.copy(kn.c1),le.uVidMix.value=1,le.uVidLuma.value=kn.luma}function h0(R,V){_n+=(vf-_n)*Math.min(1,V*(c?60:2.5)),Ct.intensity=.18+2.1*_n,Ct.color.copy(Qm).lerp(jm,_n),Ct.groundColor.copy(e0).lerp(t0,_n),Se&&Se.lightsMat&&(Se.lightsMat.opacity=.05+.87*_n),Me&&Me.color.setScalar(.1+.9*_n),At&&(At.color.copy(r0).lerp(s0,_n),At.opacity=.72-.47*_n),Ht&&Ht.color.copy(a0).lerp(o0,_n),at.uHouse.value=_n,Ft.intensity=1.4*_n,st.background.copy(i0).lerp(n0,_n),st.fog.color.copy(st.background);let ft=.32+.68*_n;if(dt.color.copy(A).multiplyScalar(ft),mt.color.copy(J).multiplyScalar(ft),xn.color.copy(_t).multiplyScalar(ft),be){let we=hh<0?1:Math.min(1,(R-hh)/900),pn=li&&!c&&we<1?we<.35?Math.floor(we*26)%2?.85:.12:.35+.65*(we-.35)/.65:.22+.78*(1-_n),on=li&&we>=1?Math.max(pn,1-_n*.78):pn;be.art.color.setScalar(on),Ut.setLevel(on)}if(ys>=0&&xh(V),mh.visible=!(An==="over"&&Vt!=="level"&&!li),Te.visible=fo.visible=li||_n<.98,!Te.visible){yt.color.set("#7cc8ff"),yt.intensity=.45,Ot.color.set("#5fd4ff"),Ot.intensity=14,ii.intensity=0,xt.value.set("#5fd4ff"),nt.emissive.copy(yf),nt.emissiveIntensity=.24,Ye.uniforms.uCol.value.set("#7cc8ff"),Ye.uniforms.uI.value=.22,fe.material.color.set("#5fd4ff"),fe.material.opacity=.45,ge.position.set(0,1.05,0),ge.scale.set(1.25,2.1,1);let we=.055*(.4+.6*Ut.level());for(let pn of wn)pn.mat.color.set("#3898e8"),pn.mat.opacity=we;zn.update(V,li,null,_n),Ke.update(V,!1,null,{house:_n,mode:An,cmp:an,pr:tt}),Gs=null,Qi=0,lo&&An==="seat"&&sn&&!Pn&&!ti&&(lo=!1,bs()),An!=="ado"&&(ge.visible=!0,fe.visible=!0),Ut.update(R,V,null,!1);return}let ct=R/1e3,Mt=ch&&ch(ct)||Jm(ct);if(Gs=Mt,lm(at,Mt),Ut.update(R,V,Mt,li),Mt.fire?(vn=Mt.t,Zn=.02,Qi=Math.max(Qi,.95)):vn>Mt.t+.5?(vn=-99,Zn=99):Zn<3&&(Zn+=V),Qi=Math.max(0,Qi-V*1.9),lr=Mt.t,ze.visible=vm(at,Zn),zn.update(V,li,Mt,_n),Ke.update(V,li,Mt,{house:_n,mode:An,cmp:an,pr:tt}),An!=="ado"){let we=!zn.isRoam();ge.visible=we,fe.visible=we}let vt=at.uFireK.value,zt=Mt.hit||0,xe=Mt.raise||0,De=kn.active?.45+kn.luma*.95:1;ci.copy(at.uC1.value),kn.active&&ci.lerp(kn.c1,.85),ci.lerp(l0,vt*.78),xt.value.copy(ci);let $e=1-_n;Ct.groundColor.lerp(ci,$e*(.24+zt*.14+vt*.32)),Ct.color.lerp(ci,$e*(.16+zt*.1+vt*.22)),Ct.intensity+=$e*(zt*.08+xe*.05+vt*.14)*De,yt.color.copy(ci),yt.intensity=(.95+zt*.95+xe*.55+vt*1.4)*De,Ot.color.copy(ci),Ot.intensity=(18+zt*18+xe*10+vt*28)*De,ii.color.copy(ci),ii.intensity=$e*(11+zt*12+xe*7+vt*22)*De,nt.emissive.copy(yf).lerp(ci,.55+zt*.35+vt*.4),nt.emissiveIntensity=(.42+zt*.45+xe*.22+vt*.75)*De,Ye.uniforms.uCol.value.copy(kn.active?kn.c2:ci),Ye.uniforms.uI.value=(.26+zt*.22+xe*.14+vt*.28)*De,fe.material.color.copy(ci),fe.material.opacity=(.5+zt*.32+xe*.18+vt*.3)*Math.min(1.25,De);let In=Ut.level();for(let we of wn)we.mat.color.copy(we.isMain&&kn.active?kn.c1:ci),we.mat.opacity=((we.isMain?.24:.28)*In+zt*.14+xe*.07+vt*.12)*De;if(!c){let we=Math.sin(Mt.swing*Math.PI*.5)*(.06+xe*.05),pn=zt*.055+(Mt.jump||0)*Math.abs(Math.sin(Mt.swing*Math.PI))*.14;ge.position.set(we,1.05+pn,0),ge.scale.set(1.25*(1+zt*.025),2.1*(1+zt*.03),1),fe.position.set(we,1.25+pn,-.05)}Tn.update(Mt,{floorY:0,fk:vt,follow:(we,pn,on)=>on.set(St.x+Math.sin(pn.t*.21+we.userData.ph)*2,St.y+1.6,St.z+Math.sin(pn.t*.17+we.userData.ph)*.8)})}let fh=1280,co=new We({color:0,transparent:!1,opacity:0,blending:fs,fog:!1}),ho="art",Kn=null,vs=null,dh=0,_s=null,Mf=new Pe,Sf=new Pe,bf=new Pe,u0=new Pe,wf=new H;function f0(){Kn||(Kn=document.createElement("div"),Kn.className="venue-css3d",Kn.setAttribute("aria-hidden","true"),Object.assign(Kn.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden"}),i.insertBefore(Kn,ht.domElement))}function d0(R,V={}){if(!be)return;let{sc:ft,mesh:ct}=be;if(vs&&(vs.remove(),vs=null),ho=R,R==="video"&&V.el){f0();let Mt=V.el;dh=Math.round(fh*ft.h/ft.w),Object.assign(Mt.style,{position:"absolute",left:"0",top:"0",width:fh+"px",height:dh+"px",background:"#000",transformOrigin:"0 0",visibility:"hidden"}),Kn.appendChild(Mt),vs=Mt,ct.material=co,Kn.hidden=!1}else Kn&&(Kn.hidden=!0),R==="lyrics"?(_s||(_s=QS(ft.w/ft.h)),_s.draw(V),ct.material=_s.material):ct.material=be.art}function p0(){let{sc:R,mesh:V}=be,ft=i.clientWidth,ct=i.clientHeight;V.updateMatrixWorld(),K.updateMatrixWorld(),wf.setFromMatrixPosition(K.matrixWorld).applyMatrix4(u0.copy(V.matrixWorld).invert());let Mt=wf.z>.05;if(V.material=Mt?co:be.art,!Mt||!ft||!ct){vs.style.visibility="hidden";return}Mf.set(R.w/fh,0,0,-R.w/2,0,-R.h/dh,0,R.h/2,0,0,1,0,0,0,0,1),bf.set(ft/2,0,0,ft/2,0,-ct/2,0,ct/2,0,0,1,0,0,0,0,1),Sf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse).multiply(V.matrixWorld).multiply(Mf).premultiply(bf);let vt=Sf.elements;vt[2]=0,vt[6]=0,vt[10]=1,vt[14]=0,vs.style.transform="matrix3d("+vt.map(zt=>+zt.toPrecision(9)).join(",")+")",vs.style.visibility="visible"}function m0(R){ho==="lyrics"&&_s&&_s.draw(R)}let Ri=[];for(let R=0;R<n.length;R++)v.has(n[R].block)||Ri.push(R);let ph=h?6e3:3e4,Tf=h?14:22,Af=Tf*Tf,g0=h?16:36,uo=Math.min(ph,Ri.length),Pi=lf({aBase:3,aSeed:4,aMeta:2},uo),cr=lf({aSeed:4},uo);cr.setAttribute("aBase",Pi.attributes.aBase),cr.setAttribute("aMeta",Pi.attributes.aMeta);let mh=new oe(Pi,Am(at,{billboard:!0,base:[.03,.035,.05],lit:[.2,.22,.3]})),fo=new oe(cr,Em(at,{billboard:!0,near:[1.2,3.5]}));mh.frustumCulled=fo.frustumCulled=!1,fo.renderOrder=2,fo.visible=!1,st.add(mh,fo);let hr=R=>{let V=Math.imul(R^2654435769,2246822507);return V^=V>>>13,V=Math.imul(V,3266489909),V^=V>>>16,(V>>>0)/4294967296};Ri.sort((R,V)=>hr(R*7+5)-hr(V*7+5));let gh=0,ys=-1,Ef=!1,po=null,x0=7e3;function xh(R=0){let V=gh;if(ys>=0&&!c&&!li){ys+=Math.max(0,R)*1e3;let ft=Math.min(1,ys/x0);V=Math.round(gh*(1-Math.pow(1-ft,2))),ft>=1&&(ys=-1)}else ys=-1;Pi.instanceCount=cr.instanceCount=V}function v0(R,V){let ft=at.uSkipA.value,ct=at.uSkipB.value;R?(ft[0]=R.x,ft[1]=R.y,ft[2]=R.z):ft[0]=ft[1]=ft[2]=1e9,V?(ct[0]=V.x,ct[1]=V.y,ct[2]=V.z):ct[0]=ct[1]=ct[2]=1e9}function Na(R,V){v0(R,V);let ft=Ri.length>ph;if(Ef){if(!ft||!R&&!po)return;if(R&&po){let on=R.x-po[0],yn=R.z-po[1];if(on*on+yn*yn<g0)return}}Ef=!0,po=R?[R.x,R.z]:null;let ct=Pi.attributes.aBase.array,Mt=Pi.attributes.aSeed.array,vt=Pi.attributes.aMeta.array,zt=cr.attributes.aSeed.array,De=Math.max(.05,(ph-(h?600:2800))/Math.max(1,Ri.length)),$e=R?R.x:0,In=R?R.z:0,we=0,pn=(on,yn)=>{let vi=r?r[on]:1.65,qs=vi/1.65,ws=hr(on*3+1),Ah=hr(on*3+2),Xf=yn.row+yn.num,Yf=we*2,Eh=we*3,Ts=we*4;ct[Eh]=yn.x,ct[Eh+1]=yn.y,ct[Eh+2]=yn.z,vt[Yf]=yn.yaw,vt[Yf+1]=vi,Mt[Ts]=ws,Mt[Ts+1]=Xf,Mt[Ts+2]=Ah,Mt[Ts+3]=qs,zt[Ts]=ws,zt[Ts+1]=Xf,zt[Ts+2]=Ah,zt[Ts+3]=.7+Ah*.2,we++};if(ft&&R){for(let on=0;on<Ri.length&&we<uo;on++){let yn=Ri[on],vi=n[yn],qs=vi.x-$e,ws=vi.z-In;qs*qs+ws*ws<Af&&pn(yn,vi)}for(let on=0;on<Ri.length&&we<uo;on++){let yn=Ri[on],vi=n[yn],qs=vi.x-$e,ws=vi.z-In;qs*qs+ws*ws<Af||hr(yn)<De&&pn(yn,vi)}}else for(let on=0;on<Ri.length&&we<uo;on++){let yn=Ri[on],vi=n[yn];ft&&hr(yn)>=De||pn(yn,vi)}gh=we,xh(0),Pi.attributes.aBase.needsUpdate=!0,Pi.attributes.aSeed.needsUpdate=!0,Pi.attributes.aMeta.needsUpdate=!0,cr.attributes.aSeed.needsUpdate=!0}d&&(ys=0);let Ii=new mn,Cf=new oe(new hn(.25,.25,30,12,1,!0),new We({color:"#f59e0b",transparent:!0,opacity:.35,blending:tn,depthWrite:!1,toneMapped:!1}));Cf.position.y=15,Ii.add(Cf);let Rf=new oe(new hn(.9,.9,.06,24),new We({color:"#f59e0b",toneMapped:!1}));Rf.position.y=.05,Ii.add(Rf),Ii.visible=!1,st.add(Ii);let an=null,Hi=new Ln(50,1,.2,500*z),Vs=Ii.clone(!0);Vs.traverse(R=>{R.material&&(R.material=R.material.clone(),R.material.color.set("#5fd4ff"))}),Vs.traverse(R=>R.layers.set(1)),K.layers.enable(1),K.layers.enable(2),Hi.layers.enable(2),K.layers.enable(4),Hi.layers.enable(4),st.add(Vs);let mo=()=>i.clientHeight>i.clientWidth*1.05,$n=new th(K,ht.domElement);$n.target.copy(et),$n.enableDamping=!0,$n.dampingFactor=.08,$n.minDistance=12,$n.maxDistance=170*z,$n.maxPolarAngle=Math.PI/2-.04,$n.update();let An="over",sn=null,Hs=-1,ur=1.55,Ws=0,Ms=0,hi=zs,Ua=0,Pn=null,ts=new H(...s.cage),vh=St.clone().add(new H(0,1.5,0)),Pf=80,_h=()=>An==="ado"?vh.clone():new H(sn.x,sn.y+ur,sn.z),Ss=()=>An==="seat"||An==="ado",Xs=()=>An==="ado"?Pf:zs,Fa=()=>Ss()?+(Xs()/hi).toFixed(2):1,es=null,_0=()=>{let R=(an&&!mo()?i.clientWidth/2:i.clientWidth)*es.mm;return gn.clamp(gn.radToDeg(2*Math.atan(R/2/es.dist)),3,Xs())},yh=()=>{es&&(es=null,Oa=null)},Oa=null;function xi(){es&&Ss()&&(hi=_0());let R=K.aspect||1,V=Ss()?hi:62;K.near=An==="over"?1.5:.2,K.fov=Math.min(80,gn.radToDeg(2*Math.atan(Math.tan(gn.degToRad(V)/2)/R))),K.updateProjectionMatrix();let ft=Fa();b&&ft!==Oa&&(Oa=ft,b(ft,!!es))}function y0(){return new H(Math.sin(Ws)*Math.cos(Ms),Math.sin(Ms),Math.cos(Ws)*Math.cos(Ms))}function Ba(R){let V=R.clone().sub(K.position);Ws=Math.atan2(V.x,V.z),Ms=Math.atan2(V.y,Math.hypot(V.x,V.z))}let M0=R=>Math.atan2(Math.sin(R),Math.cos(R));function za(){let R=M0(Ws-Ua),V=gn.degToRad(150);Ws=Ua+gn.clamp(R,-V,V),Ms=gn.clamp(Ms,-gn.degToRad(60),gn.degToRad(60))}function bs(R=0,V=0,ft=0){let ct=_h();R&&(ct.y+=R),K.position.copy(ct);let Mt=Ws+V,vt=Ms+ft;K.lookAt(ct.x+Math.sin(Mt)*Math.cos(vt),ct.y+Math.sin(vt),ct.z+Math.cos(Mt)*Math.cos(vt))}function Mh(R,V,ft){let ct=K.position.clone(),Mt=K.position.clone().add(K.getWorldDirection(new H).multiplyScalar(20));if(c){K.position.copy(R),K.lookAt(V),ft();return}let vt=ct.clone().lerp(R,.5),zt=new H(vt.x*.5,Math.max(ct.y,R.y)+Math.min(30,ct.distanceTo(R)*.35),vt.z*.5);Pn={t0:performance.now(),dur:1200,fromPos:ct,toPos:R,fromLook:Mt,toLook:V,ctrl:zt,done:ft}}function S0(R){let V=Math.min(1,(R-Pn.t0)/Pn.dur),ft=V<.5?4*V*V*V:1-Math.pow(-2*V+2,3)/2,ct=Pn.fromPos.clone().lerp(Pn.ctrl,ft),Mt=Pn.ctrl.clone().lerp(Pn.toPos,ft);if(K.position.copy(ct.lerp(Mt,ft)),K.lookAt(Pn.fromLook.clone().lerp(Pn.toLook,ft)),V>=1){let vt=Pn.done;Pn=null,vt()}}function ka(R){ge.visible=R,fe.visible=R,Je.visible=R}function b0(R={}){ti=null,An="ado",go(!1),$n.enabled=!1,Yt.visible=!1,Z&&(Z.visible=!0),k&&k.mesh&&(k.mesh.visible=!0),Ii.visible=!!sn,ka(!1),Ua=0,hi=Pf;let V=sn?new H(sn.x,sn.y+1,sn.z):new H(0,6,q),ft=()=>{K.position.copy(vh),Ba(V),za(),bs(),xi()};R.fly?Mh(vh,V,ft):ft()}let ti=null;function w0(R,V,ft){let ct=R.map(zt=>new H(zt.at[0],zt.at[1]+V,zt.at[2])),Mt=[0];for(let zt=1;zt<ct.length;zt++)Mt.push(Mt[zt-1]+ct[zt].distanceTo(ct[zt-1]));let vt=Mt[Mt.length-1];An="walk",go(!1),Pn=null,$n.enabled=!1,Yt.visible=!1,Z&&(Z.visible=!0),k&&k.mesh&&(k.mesh.visible=!0),Ii.visible=!0,ka(!0),hi=zs,xi(),ti={P:ct,cum:Mt,L:vt,t0:performance.now(),speed:Math.max(3,vt/14),done:ft,look:null},Lf(ti.t0)}function If(R){let{P:V,cum:ft}=ti,ct=1;for(;ct<V.length-1&&ft[ct]<R;)ct++;let Mt=ft[ct]>ft[ct-1]?(R-ft[ct-1])/(ft[ct]-ft[ct-1]):1;return V[ct-1].clone().lerp(V[ct],gn.clamp(Mt,0,1))}function Lf(R){let V=ti,ft;if(c){let xe=Math.min(V.P.length-1,Math.floor((R-V.t0)/1200));ft=V.cum[xe]}else ft=Math.min(V.L,(R-V.t0)/1e3*V.speed);let ct=If(ft),Mt=If(Math.min(V.L,ft+5)).setY(ct.y),vt=gn.clamp(1-(V.L-ft)/6,0,1),zt=Mt.distanceTo(ct)<.3?ts.clone():Mt.lerp(ts,vt*vt);V.look=V.look?V.look.lerp(zt,c?1:.12):zt,K.position.copy(ct),K.lookAt(V.look),ft>=V.L&&(!c||R-V.t0>=1200*V.P.length)&&Df()}function Df(){let R=ti&&ti.done;ti=null,Ga({fly:!1}),R&&R()}function Ga(R={}){ti=null,ka(!0),An="seat",go(!1),$n.enabled=!1,Yt.visible=!1,Z&&(Z.visible=!0),k&&k.mesh&&(k.mesh.visible=!0),Ii.visible=!1,Ua=sn.yaw;let V=_h(),ft=()=>{K.position.copy(V),Ba(ts),za(),bs(),xi()};hi=zs,R.fly?Mh(V,ts,ft):ft()}function T0(R={}){ti=null,ka(!0),An="over",go(!0),Lt(),Yt.visible=!0,Z&&(Z.visible=!1),k&&k.mesh&&(k.mesh.visible=!1),Ii.visible=!!sn,xi();let V=gt.clone(),ft=et.clone();if(sn){let Mt=new H(sn.x,sn.y,sn.z),vt=new H(sn.x-ts.x,0,sn.z-ts.z).normalize();V=Mt.clone().add(vt.multiplyScalar(22)).add(new H(0,24,0)),ft=Mt.clone().lerp(ts,.45)}let ct=()=>{K.position.copy(V),$n.target.copy(ft),$n.enabled=!0,$n.update()};R.fly?($n.enabled=!1,Mh(V,ft,ct)):ct()}let Nf=new Zt("#ffffff");function Uf(R){if(Hs>=0&&it[Hs]){let V=it[Hs];V.mesh.setColorAt(V.localIdx,Gt[Hs]||Rt[Hs]),V.mesh.instanceColor.needsUpdate=!0}if(Hs=R,R>=0&&it[R]){let V=it[R];V.mesh.setColorAt(V.localIdx,Vt==="level"?Km:Nf),V.mesh.instanceColor.needsUpdate=!0}}function go(R){Vt==="level"&&Ff(R||!Et?Rt:It=It||A0())}function A0(){let R=new Map;return n.map((V,ft)=>{let ct=Et(V);if(!ct)return Rt[ft];let Mt=v.has(V.block),vt=Mt?ct+"|b":ct;return R.has(vt)||R.set(vt,new Zt(ct).multiplyScalar(Mt?.45:1)),R.get(vt)})}function Ff(R){if(R!==Gt){Gt=R;for(let V=0;V<n.length;V++){let{mesh:ft,localIdx:ct}=it[V];ft.setColorAt(ct,V===Hs?Vt==="level"?Km:Nf:R[V])}for(let V of T)V.instanceColor.needsUpdate=!0}}function E0(R,V){Vt=V?R||"custom":"level",V?Ff(V.map((ft,ct)=>ft?new Zt(ft):Rt[ct])):go(An==="over")}let si=ht.domElement,Li=new Map,Di=null,Va=0,Of=zs,xo=!1;si.addEventListener("pointerdown",R=>{if(ti){Df();return}if(Li.set(R.pointerId,{x:R.clientX,y:R.clientY}),Li.size===1&&!xo)Di={x:R.clientX,y:R.clientY,t:performance.now(),moved:!1};else if(Li.size>=2){xo=!0,Di&&(Di.moved=!0);let[V,ft]=[...Li.values()];Va=Math.hypot(V.x-ft.x,V.y-ft.y),Of=hi}Ss()&&si.setPointerCapture(R.pointerId)}),si.addEventListener("pointermove",R=>{let V=Li.get(R.pointerId);if(!V)return;let ft=R.clientX-V.x,ct=R.clientY-V.y;if(V.x=R.clientX,V.y=R.clientY,Di&&Math.hypot(R.clientX-Di.x,R.clientY-Di.y)>6&&(Di.moved=!0),!Ss()||Pn)return;if(Li.size===2){xo=!0;let[vt,zt]=[...Li.values()],xe=Math.hypot(vt.x-zt.x,vt.y-zt.y);Va>0&&xe>0&&(yh(),hi=gn.clamp(Of*Va/xe,lh,Xs()),xi());return}let Mt=gn.degToRad(K.fov)/(an&&mo()?si.clientHeight/2:si.clientHeight);Ws+=ft*Mt,Ms+=ct*Mt,za(),bs()});let Bf=R=>{Li.delete(R.pointerId),Li.size<2&&(Va=0),!xo&&Li.size===0&&Di&&!Di.moved&&performance.now()-Di.t<500&&R.type==="pointerup"&&C0(R),Li.size||(Di=null,xo=!1)};si.addEventListener("pointerup",Bf),si.addEventListener("pointercancel",Bf),si.addEventListener("wheel",R=>{Ss()&&(R.preventDefault(),yh(),hi=gn.clamp(hi*Math.exp(R.deltaY*.0015),lh,Xs()),xi())},{passive:!1});let Sh=new ua,zf=new te;Sh.layers.enable(4);function C0(R){let V=si.getBoundingClientRect(),ft=(R.clientX-V.left)/V.width,ct=(R.clientY-V.top)/V.height;if(an)if(mo()){if(ct>.5)return;ct*=2}else{if(ft>.5)return;ft*=2}zf.set(ft*2-1,-ct*2+1),Sh.setFromCamera(zf,K);let Mt=Sh.intersectObjects(T,!1)[0],vt=Mt&&Mt.instanceId!=null?Mt.object.userData.globalIndices[Mt.instanceId]:-1;vt>=0&&S&&S(n[vt])}function R0(){let R=i.clientWidth,V=i.clientHeight;return mo()?{a:[0,V/2,R,V/2],b:[0,0,R,V/2]}:{a:[0,0,R/2,V],b:[R/2,0,R/2,V]}}function P0(){let{a:R,b:V}=R0();ht.setScissorTest(!0),K.aspect=R[2]/R[3],xi(),ht.setViewport(...R),ht.setScissor(...R),ht.render(st,K),Hi.aspect=V[2]/V[3],Hi.fov=Math.min(80,gn.radToDeg(2*Math.atan(Math.tan(gn.degToRad(zs)/2)/Hi.aspect))),Hi.updateProjectionMatrix(),ht.setViewport(...V),ht.setScissor(...V),ht.render(st,Hi),ht.setScissorTest(!1),ht.setViewport(0,0,i.clientWidth,i.clientHeight)}function Ha(){an&&(Hi.position.set(an.seat.x,an.seat.y+ur,an.seat.z),Hi.lookAt(ts))}function Ys(){let R=i.clientWidth,V=i.clientHeight;!R||!V||(ht.setSize(R,V,!1),K.aspect=R/V,xi())}let kf=new ResizeObserver(Ys);kf.observe(i),Ys();let bh=!1,Wa=!1,Xa=!1,Ya=!0,Ni=0,wh=0,Th=0,qa=0,vo=performance.now(),Gf=new IntersectionObserver(R=>{Ya=R[0].isIntersecting,Ya&&!Ni&&_o()});Gf.observe(i);function _o(){if(Ni=0,!bh||Wa||Xa||!Ya||document.hidden)return;let R=performance.now(),V=R-vo;if(vo=R,h0(R,Math.min(.1,Math.max(0,V)/1e3)),Pn)S0(R);else if(ti)Lf(R);else if(An==="over")$n.update();else if(An==="seat"&&sn&&li&&!c&&Gs){let ft=R/1e3,ct=Gs.hit||0,Mt=Gs.raise||0,vt=Math.sin(ft*1.15)*.0022+Math.sin(ft*2.7)*9e-4,zt=Math.sin(ft*1.75)*.014+ct*.012+(Gs.jump||0)*Math.abs(Math.sin(Gs.swing*Math.PI))*.045,xe=Qi>.01?Qi*Qi:0,De=vt+(xe?Math.sin(ft*48)*.009*xe:0),$e=Math.cos(ft*.92)*.0016+ct*.0018*(.5+Mt*.5)+(xe?Math.cos(ft*54)*.008*xe:0);bs(zt,De,$e),lo=!0}else lo&&An==="seat"&&sn&&!Pn&&!ti&&(lo=!1,bs());if(Ut.render(K,i.clientHeight*tt,Math.min(100,Math.max(0,V)),R),an){let ft=ho==="video"&&be;ft&&(be.mesh.material=be.art),Kn&&(Kn.style.visibility="hidden"),P0(),ft&&(be.mesh.material=co)}else Kn&&(Kn.style.visibility=""),vs&&p0(),ht.render(st,K);if(V>0&&V<=250&&(Th+=Math.min(100,V),++wh===60)){let ft=Th/wh;ft>22?(qa=0,tt>1?(tt=Math.max(1,tt-.25),ht.setPixelRatio(tt),Ys()):ft>24&&Ci>1?(Ci=1,Ke.setTier(Ci)):ft>30&&Ci>0&&(Ci=0,Ke.setTier(Ci))):ft<18&&(Ci<uh||tt<j)?++qa>=3&&(qa=0,Ci<uh?(Ci++,Ke.setTier(Ci)):tt<j&&(tt=Math.min(j,tt+.25),ht.setPixelRatio(tt),Ys())):qa=0,wh=0,Th=0}Ni=requestAnimationFrame(_o)}let Vf=()=>{!document.hidden&&!Xa&&!Ni&&(vo=performance.now(),_o())};document.addEventListener("visibilitychange",Vf);let Hf=R=>{R.preventDefault(),Xa=!0,Ni&&(cancelAnimationFrame(Ni),Ni=0),M&&M(R)},Wf=R=>{Xa=!1,vo=performance.now(),Ys(),w&&w(R),bh&&!Wa&&Ya&&!document.hidden&&!Ni&&_o()};if(si.addEventListener("webglcontextlost",Hf,!1),si.addEventListener("webglcontextrestored",Wf,!1),g&&(an={seat:g},Vs.visible=!0,Vs.position.set(g.x,g.y,g.z)),m){sn=m,ur=_,at.uStand.value=x?1:0;let R=Pt.has(m)?Pt.get(m):n.indexOf(m);Uf(R),Na(m,an&&an.seat),Ut.setSeat(m),Ii.position.set(m.x,m.y,m.z),an&&Ha(),Ga({fly:!1})}else ur=_,at.uStand.value=x?1:0,Na(null,an&&an.seat),an&&Ha(),Lt(),Yt.visible=!0,Z&&(Z.visible=!1),k&&k.mesh&&(k.mesh.visible=!1);function I0(){return ht.getContext().isContextLost()||ht.info.programs.every(R=>R.isReady())}ht.compile(st,K);let L0=performance.now();return{ready:new Promise((R,V)=>{(function ft(){if(Wa){R(!1);return}if(!I0()&&performance.now()-L0<15e3){setTimeout(ft,10);return}try{bh=!0,vo=performance.now(),Ni||_o(),R(!0)}catch(ct){V(ct)}})()}),setSeat(R,V,ft={}){sn=R,ur=V,at.uStand.value=ft.stand??V>1.3?1:0,Uf(Pt.has(R)?Pt.get(R):n.indexOf(R)),Na(R,an&&an.seat),Ut.setSeat(R),Ii.position.set(R.x,R.y,R.z),Ga({fly:!!ft.fly})},setEye(R,V=R>1.3){if(ur=R,Ha(),at.uStand.value=V?1:0,An==="seat"&&sn&&!Pn){let ft=y0();K.position.copy(_h()),Ba(K.position.clone().add(ft)),bs()}},setMode(R,V={}){R==="seat"&&sn?Ga(V):R==="over"?T0(V):R==="ado"&&b0(V)},getState(){return{mode:An,flying:!!Pn||!!ti,crowd:Pi.instanceCount,compare:an&&`${an.seat.block}-${an.seat.row}-${an.seat.num}`,split:an?mo()?"v":"h":null,cam2:an?Hi.position.toArray().map(R=>+R.toFixed(2)):null,seat:sn&&`${sn.block}-${sn.row}-${sn.num}`,camera:K.position.toArray().map(R=>+R.toFixed(2)),fov:+K.fov.toFixed(1),pixelRatio:tt,show:li,house:+_n.toFixed(2),fire:at.uFireK.value>0,screen:ho,heat:Vt,venueFx:zn.state(),immersion:Ke.state(),perf:{tier:Ci,pixelRatio:tt},videoColor:kn.active,led:Ut.state(),sides:Ut.state().side.map(()=>+Ut.level().toFixed(2)),dir:K.getWorldDirection(new H).toArray().map(R=>+R.toFixed(2))}},setShow(R,V){R&&!li&&(hh=performance.now(),ys=-1,xh(0)),li=!!R,vf=R?0:1,V!==void 0&&(ch=V)},setCompare(R){an=R?{seat:R}:null,Vs.visible=!!R,R&&(Vs.position.set(R.x,R.y,R.z),Ha()),Na(sn,R),R||Ys()},snapshot(R=1200){let V=ho==="video"&&be;V&&(be.mesh.material=be.art),an&&(K.aspect=i.clientWidth/i.clientHeight,xi()),ht.render(st,K);let ft=ht.domElement,ct=Math.min(1,R/ft.width),Mt=document.createElement("canvas");Mt.width=Math.round(ft.width*ct),Mt.height=Math.round(ft.height*ct);let vt=Mt.getContext("2d");return vt.fillStyle="#020308",vt.fillRect(0,0,Mt.width,Mt.height),vt.drawImage(ft,0,0,Mt.width,Mt.height),V&&(be.mesh.material=co),Mt},zoom(R){return yh(),Ss()?(hi=gn.clamp(Xs()/Math.max(1,R),lh,Xs()),xi(),Fa()):1},zoomMax:()=>+(zs/lh).toFixed(2),lifeSize(R){return es=R&&R.mm>0&&R.dist>0?{mm:R.mm,dist:R.dist}:null,!es&&Ss()&&(hi=Xs()),Oa=null,xi(),Fa()},isLife:()=>!!es,getZoom:Fa,walk(R,V,ft){sn&&R&&R.length>1&&w0(R,V,ft)},look(R){An!=="seat"||!sn||Pn||(Ba(R==="screen"&&s.screen?new H(...s.screen):ts),za(),hi=zs,bs(),xi())},setPen:_f,setVideoColor:c0,setHeat:E0,setRoam:R=>zn.setRoam(R),setLedChart:R=>Ut.setChartMode(R),setScreen:d0,setScreenText:m0,setSideText:R=>Ut.setLine(R),setSideSong:R=>Ut.setSong(R),setSideInfo:R=>Ut.setInfo(R),fire(){vn=lr>0?lr:performance.now()/1e3,Zn=.02,Qi=1,zn.triggerWater(),Ke.launchConfetti()},pump:()=>Ke.pump(),confetti:()=>Ke.launchConfetti(),resize:Ys,dispose(){Wa=!0,cancelAnimationFrame(Ni),Ni=0,document.removeEventListener("visibilitychange",Vf),si.removeEventListener("webglcontextlost",Hf),si.removeEventListener("webglcontextrestored",Wf),kf.disconnect(),Gf.disconnect(),$n.dispose(),Ut.dispose();let R=new Set,V=new Set,ft=new Set,ct=vt=>{vt&&vt instanceof Wn&&!ft.has(vt)&&(ft.add(vt),vt.dispose())},Mt=vt=>{if(!(!vt||V.has(vt))){V.add(vt);for(let zt of["map","alphaMap","matcap","emissiveMap","normalMap","roughnessMap","metalnessMap","aoMap","envMap"])ct(vt[zt]);if(vt.uniforms)for(let zt of Object.values(vt.uniforms))zt&&zt.value&&ct(zt.value);vt.dispose()}};st.traverse(vt=>{vt.geometry&&!R.has(vt.geometry)&&(R.add(vt.geometry),vt.geometry.dispose()),Array.isArray(vt.material)?vt.material.forEach(Mt):Mt(vt.material)}),Mt(co),be&&Mt(be.art),_s&&Mt(_s.material),ct(qn),ct(Be),ct(F),ct(ie),ct(de),ht.dispose(),si.remove(),Kn&&Kn.remove()}}}function Vi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function JS(i,t){let e=[...i.entries()],n=e.length,s=n>64?96:128,r=Math.ceil(Math.sqrt(n)),o=Math.ceil(n/r),[a,l]=Vi(r*s,o*s),c=s/2,h=s*(56/128),d=s*(104/128),u=new Float32Array(n*3),p=new Float32Array(n*3);l.textAlign="center",l.textBaseline="middle";for(let b=0;b<n;b++){let[M,w]=e[b],f=b%r,v=Math.floor(b/r),y=f*s+c,L=v*s+c,E=t&&t[M]||M;l.fillStyle="rgba(5,7,13,.72)",l.beginPath(),l.arc(y,L,h,0,Math.PI*2),l.fill(),l.fillStyle="#f8fafc";let D=Math.round(s*(E.length>1?50:64)/128);l.font=`700 ${D}px system-ui, sans-serif`;let O=l.measureText(E).width;O>d&&(D=Math.floor(D*d/O),l.font=`700 ${D}px system-ui, sans-serif`),l.fillText(E,y,L+s*(4/128)),u[b*3]=w.x/w.n,u[b*3+1]=w.y+(w.floor?3:5),u[b*3+2]=w.z/w.n,p[b*3]=f,p[b*3+1]=v,p[b*3+2]=w.floor?2.6:4}let m=new cn(a),_=new Ne(1,1),x=new Ti;x.index=_.index,x.setAttribute("position",_.getAttribute("position")),x.setAttribute("uv",_.getAttribute("uv")),x.setAttribute("aPos",new Qe(u,3)),x.setAttribute("aCell",new Qe(p,3)),x.instanceCount=n;let g=new Fe({uniforms:{uMap:{value:m},uGrid:{value:[r,o]}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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
      }`}),S=new oe(x,g);return S.frustumCulled=!1,S.renderOrder=10,S}function jS(i,t=null){let n=Math.round(1024/i),[s,r]=Vi(1024,n),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#04060c"),o.addColorStop(1,"#0b1830"),r.fillStyle=o,r.fillRect(0,0,1024,n);let a=32,l=qS.map(m=>{let[_,x]=Vi(a,a),g=x.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);return g.addColorStop(0,m),g.addColorStop(1,"transparent"),x.fillStyle=g,x.fillRect(0,0,a,a),_}),c=7,h=()=>(c=c*16807%2147483647)/2147483647;r.globalCompositeOperation="lighter";for(let m=0;m<200;m++){let _=h()*1024,x=n*(.45+h()*.6),g=4+h()*h()*26,S=l[Math.floor(h()*l.length)];r.globalAlpha=.35+h()*.5,r.drawImage(S,_-g,x-g,g*2,g*2)}r.globalAlpha=1;let d=r.createLinearGradient(0,n*.3,0,n*.5);d.addColorStop(0,"transparent"),d.addColorStop(.5,t?"rgba(244,114,182,.55)":"rgba(2,180,245,.55)"),d.addColorStop(1,"transparent"),r.fillStyle=d,r.fillRect(0,n*.3,1024,n*.2),r.globalCompositeOperation="source-over",r.fillStyle="#f8fafc",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${Math.round(n*.14)}px system-ui, sans-serif`,r.fillText("Ado",1024/2,n*.36);let u='"Hiragino Sans", "PingFang TC", "Noto Sans CJK TC", system-ui, sans-serif';if(t){r.font=`700 ${Math.round(n*.06)}px ${u}`,r.fillStyle="#fbcfe8",r.fillText(t.title,1024/2,n*.48),r.font=`500 ${Math.round(n*.036)}px ${u}`,r.fillStyle="rgba(248,250,252,.72)",r.fillText(t.sub,1024/2,n*.56),r.strokeStyle="rgba(251,207,232,.55)",r.lineWidth=Math.max(3,n*.008);let m=n*.06,_=n*.12;for(let[x,g,S,b]of[[m,m,1,1],[1024-m,m,-1,1],[m,n-m,1,-1],[1024-m,n-m,-1,-1]])r.beginPath(),r.moveTo(x,g+b*_),r.lineTo(x,g),r.lineTo(x+S*_,g),r.stroke()}else r.font=`600 ${Math.round(n*.05)}px system-ui, sans-serif`,r.fillStyle="rgba(248,250,252,.8)",r.fillText("UTATTEMITA TOUR 2027",1024/2,n*.47);let p=new cn(s);return p.colorSpace=Ze,p.anisotropy=4,p}function QS(i){let e=Math.round(1024/i),[n,s]=Vi(1024,e),r=new cn(n);r.colorSpace=Ze,r.anisotropy=4;let o=new We({map:r,toneMapped:!1,fog:!1});function a({line:l="",cue:c="",pen:h=[]}={}){let d=h&&h.length?h:["#02b4f5","#f8fafc"];s.globalCompositeOperation="source-over",s.fillStyle="#04060c",s.fillRect(0,0,1024,e),d.slice(0,4).forEach((p,m,_)=>{let x=1024*(m+.5)/_.length,g=s.createRadialGradient(x,e*1.05,0,x,e*1.05,e*.9);g.addColorStop(0,p),g.addColorStop(1,"transparent"),s.globalAlpha=.55,s.fillStyle=g,s.fillRect(0,0,1024,e)}),s.globalAlpha=1,s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(248,250,252,.55)",s.font=`700 ${Math.round(e*.06)}px system-ui, sans-serif`,s.fillText("Ado",1024/2,e*.12),c&&(s.font=`800 ${Math.round(e*.08)}px system-ui, sans-serif`,s.fillStyle=d[0],s.fillText(c,1024/2,e*.32)),s.fillStyle="#f8fafc";let u=Math.round(e*.11);for(s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;u>24&&s.measureText(l).width>1024*.9;)u-=4,s.font=`700 ${u}px "Hiragino Sans", "Noto Sans JP", system-ui, sans-serif`;s.fillText(l,1024/2,e*.55),r.needsUpdate=!0}return{material:o,draw:a}}function tb(){let[i,t]=Vi(256,432);lb(t,128,20,400,"#020308");let e=new cn(i);return e.colorSpace=Ze,e}function eb(){let[i,t]=Vi(128,128),e=t.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new cn(i);return n.colorSpace=Ze,n}function nb(){let i=[],t=[],e=(o,a,l,c,h,d)=>{i.push(...o,...a,...l,...o,...l,...c);for(let u of[h,h,d,h,d,d])t.push(u,u,u)};e([-.225,.43,.2],[.225,.43,.2],[.225,.4,-.14],[-.225,.4,-.14],1.1,.5),e([-.225,.33,.2],[.225,.33,.2],[.225,.43,.2],[-.225,.43,.2],.5,1),e([-.225,.42,-.12],[.225,.42,-.12],[.2,.84,-.2],[-.2,.84,-.2],.5,1.1),e([.225,.3,-.18],[-.225,.3,-.18],[-.2,.84,-.25],[.2,.84,-.25],.4,.9),e([-.2,.84,-.2],[.2,.84,-.2],[.2,.84,-.25],[-.2,.84,-.25],1.25,1.25);let r=new dn;return r.setAttribute("position",new Ve(i,3)),r.setAttribute("color",new Ve(t,3)),r.computeVertexNormals(),r}function ib(){let[t,e]=Vi(128,128);e.fillStyle="#1e232c",e.fillRect(0,0,128,128);let n=e.createRadialGradient(48,42,0,48,42,92);n.addColorStop(0,"#e8ecf4"),n.addColorStop(.42,"#6a7382"),n.addColorStop(1,"#181d26"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=e.createRadialGradient(98,102,0,98,102,40);s.addColorStop(0,"rgba(110,145,195,.25)"),s.addColorStop(1,"rgba(110,145,195,0)"),e.fillStyle=s,e.fillRect(0,0,128,128);for(let o=0;o<128;o+=2){let a=Math.sin(o*12.9898)*43758.5453;e.fillStyle=a-Math.floor(a)>.5?"rgba(255,255,255,.04)":"rgba(0,0,0,.04)",e.fillRect(0,o,128,1)}let r=new cn(t);return r.colorSpace=Ze,r}function sb(i){let[t,e]=Vi(256,128);e.fillStyle="#000000",e.fillRect(0,0,256,128),e.fillStyle="#ffffff",e.fillRect(0,0,256,16),e.fillRect(0,112,256,16),e.fillRect(0,0,12,128),e.fillRect(122,0,12,128),e.fillRect(244,0,12,128),e.strokeStyle="#ffffff",e.lineWidth=10,e.beginPath(),e.moveTo(6,12),e.lineTo(128,116),e.lineTo(250,12),e.moveTo(6,116),e.lineTo(128,12),e.lineTo(250,116),e.stroke();let n=new cn(t);return n.wrapS=Mi,n.wrapT=Mi,n.repeat.set(Math.max(8,Math.round(i/1.1)),1),n.anisotropy=4,n}function rb(){let[i,t]=Vi(256,256);t.fillStyle="#b2bdd4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=32)t.fillStyle=n/32%2?"rgba(255,255,255,.04)":"rgba(0,0,0,.05)",t.fillRect(0,n,256,32);t.strokeStyle="rgba(6,8,16,.45)",t.lineWidth=2;for(let n=0;n<256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();let e=new cn(i);return e.wrapS=e.wrapT=Mi,e.colorSpace=Ze,e.anisotropy=4,e}function ob(){let[i,t]=Vi(128,128);t.fillStyle="#b8c2d8",t.fillRect(0,0,128,128),t.fillStyle="rgba(0,0,0,.16)";for(let n=0;n<128;n+=16)t.fillRect(n,0,3,128);t.fillStyle="rgba(255,255,255,.05)",t.fillRect(0,62,128,3);let e=new cn(i);return e.wrapS=e.wrapT=Mi,e.colorSpace=Ze,e}function ab(i){let[t,e]=Vi(160,180),n=e.createRadialGradient(80,110,8,80,110,74);if(n.addColorStop(0,"rgba(110,180,255,.28)"),n.addColorStop(1,"rgba(110,180,255,0)"),e.fillStyle=n,e.fillRect(0,0,160,180),e.fillStyle="#060912",e.strokeStyle="#060912",e.lineCap="round",i==="drums")e.beginPath(),e.arc(80,140,26,0,Math.PI*2),e.fill(),e.fillRect(42,118,22,44),e.fillRect(96,118,22,44),e.lineWidth=5,e.beginPath(),e.moveTo(32,92),e.lineTo(54,96),e.moveTo(106,94),e.lineTo(128,90),e.stroke(),e.beginPath(),e.arc(80,78,11,0,Math.PI*2),e.fill(),e.fillRect(66,92,28,30);else if(i==="keys")e.beginPath(),e.arc(80,56,11,0,Math.PI*2),e.fill(),e.fillRect(66,70,28,52),e.fillRect(36,106,88,12),e.lineWidth=6,e.beginPath(),e.moveTo(46,118),e.lineTo(66,168),e.moveTo(114,118),e.lineTo(94,168),e.stroke();else{e.beginPath(),e.arc(80,48,11,0,Math.PI*2),e.fill(),e.fillRect(67,62,26,54),e.lineWidth=9,e.beginPath(),e.moveTo(73,116),e.lineTo(66,168),e.moveTo(87,116),e.lineTo(96,168),e.stroke(),e.lineWidth=6;let r=i==="guitar"?1:-1;e.beginPath(),e.moveTo(80-r*18,98),e.lineTo(80+r*34,72),e.stroke()}let s=new cn(t);return s.colorSpace=Ze,s}function lb(i,t,e,n,s){let r=n/100;i.fillStyle=s,i.beginPath(),i.ellipse(t,e+9*r,6.5*r,8*r,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(t-7*r,e+8*r),i.quadraticCurveTo(t-10*r,e+26*r,t-8*r,e+30*r),i.lineTo(t+8*r,e+30*r),i.quadraticCurveTo(t+10*r,e+26*r,t+7*r,e+8*r),i.fill(),i.beginPath(),i.moveTo(t-12*r,e+22*r),i.lineTo(t+12*r,e+22*r),i.lineTo(t+9*r,e+52*r),i.lineTo(t+19*r,e+98*r),i.lineTo(t-19*r,e+98*r),i.lineTo(t-9*r,e+52*r),i.closePath(),i.fill(),i.lineWidth=5*r,i.lineCap="round",i.strokeStyle=s,i.beginPath(),i.moveTo(t-11*r,e+24*r),i.lineTo(t-15*r,e+42*r),i.lineTo(t-13*r,e+58*r),i.stroke(),i.beginPath(),i.moveTo(t+11*r,e+24*r),i.lineTo(t+15*r,e+34*r),i.lineTo(t+7*r,e+15*r),i.stroke(),i.lineWidth=3*r,i.beginPath(),i.moveTo(t+7*r,e+15*r),i.lineTo(t+4*r,e+11*r),i.stroke()}export{xA as createVenue3D};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
